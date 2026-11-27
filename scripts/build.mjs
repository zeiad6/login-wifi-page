#!/usr/bin/env node
// Reproducible build for small MikroTik routers.
//
// - Minifies every theme page (inline CSS + JS) into dist/
// - Copies fonts, the voucher studio and its local QR library
// - Validates structure, CSP, offline-only assets, RouterOS placeholders,
//   local references and inline JavaScript before writing anything
// - Writes dist/manifest.json with SHA-256 hashes for supply-chain checks
//
// Usage:
//   node scripts/build.mjs          # rebuild dist/
//   node scripts/build.mjs --check  # rebuild in a temp dir and compare with dist/
import { minify } from 'html-minifier-terser';
import { readFile, writeFile, mkdir, copyFile, readdir, rm, stat, mkdtemp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { Script } from 'node:vm';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const PAGES = ['login.html', 'status.html', 'alogin.html', 'logout.html'];
const THEMES = [
  'apple-clean',
  'aurora-glass',
  'cyberpunk',
  'holographic-future',
  'luxury-gold',
  'neo-brutalist',
  'nordic-studio',
  'obsidian-pro',
  'ocean-pulse',
  'oled-matrix',
  'riyadh-vision',
  'spatial-glass',
  'swiss-minimal',
];
const FONTS = [
  'eb-kufi-400.woff2',
  'eb-kufi-600.woff2',
  'eb-kufi-800.woff2',
  'eb-naskh-400.woff2',
  'eb-naskh-700.woff2',
  'OFL.txt',
];
const DEV_LINKS = [
  'https://zeidexlink.zeidexsoft.com/',
  'https://github.com/zeiad6',
  'https://wa.me/',
  'https://t.me/',
  'https://www.tiktok.com/@zeidexsoft'
];
const isDeveloperLink = (url) => DEV_LINKS.some((prefix) => url.startsWith(prefix));
const PLACEHOLDER = /\$\([a-z][a-z0-9-]*\)/g;

const HTML_OPTS = {
  collapseWhitespace: true,
  conservativeCollapse: false,
  removeComments: true,
  removeAttributeQuotes: false,
  minifyURLs: false,
  minifyCSS: true,
  minifyJS: { compress: true, mangle: true },
  removeOptionalTags: false,
};

const failures = [];
function check(condition, message) {
  if (!condition) failures.push(message);
}
function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}
async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, base)));
    else if (entry.isFile()) out.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return out.sort();
}
function placeholders(html) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, '');
  const counts = Object.create(null);
  for (const match of clean.matchAll(PLACEHOLDER)) counts[match[0]] = (counts[match[0]] || 0) + 1;
  return counts;
}
function inlineScripts(html) {
  return [...html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
}
function validateScripts(html, label) {
  for (const [index, js] of inlineScripts(html).entries()) {
    if (!js.trim()) continue;
    try {
      new Script(js, { filename: `${label}#script-${index + 1}` });
    } catch (error) {
      check(false, `${label}: inline script ${index + 1} is invalid: ${error.message}`);
    }
  }
}
function cspOf(html) {
  const match = html.match(/<meta\s+http-equiv=["']Content-Security-Policy["']\s+content="([^"]*)"/i) ||
    html.match(/<meta\s+http-equiv=["']Content-Security-Policy["']\s+content='([^']*)'/i) ||
    html.match(/<meta\s+content="([^"]*)"\s+http-equiv=["']Content-Security-Policy["']/i);
  return match ? match[1] : '';
}
function validateCsp(html, label, required) {
  const csp = cspOf(html);
  check(!!csp, `${label}: missing Content-Security-Policy meta`);
  if (!csp) return;
  check(!/frame-ancestors/i.test(csp), `${label}: frame-ancestors is ignored in a meta CSP`);
  for (const token of required) check(csp.includes(token), `${label}: CSP is missing ${token}`);
}
function externalResources(html) {
  const bad = [];
  for (const match of html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) {
    const url = match[1].trim();
    if (/^(?:https?:)?\/\//i.test(url) && !isDeveloperLink(url)) bad.push(url);
  }
  for (const match of html.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    const url = match[1].trim();
    if (/^(?:https?:)?\/\//i.test(url)) bad.push(url);
  }
  return bad;
}
function validateLocalAssets(html, baseUrl, outDir, label) {
  const refs = new Set();
  for (const match of html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) refs.add(match[1].trim());
  // Only CSS url() values; inline JS may legitimately contain URL(...) and
  // URL.createObjectURL(...), which are not asset references.
  const css = [
    ...[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]),
    ...[...html.matchAll(/\bstyle=["']([^"']*)["']/gi)].map((m) => m[1]),
  ].join('\n');
  for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) refs.add(match[1].trim());
  for (const ref of refs) {
    if (!ref || ref.startsWith('#') || ref.startsWith('data:') || ref.startsWith('blob:') ||
        ref.startsWith('mailto:') || ref.startsWith('tel:') || ref.startsWith('var(') ||
        /^(?:https?:)?\/\//i.test(ref) || ref.includes('$(')) continue;
    const clean = ref.split(/[?#]/)[0];
    if (!clean) continue;
    let resolved;
    try {
      resolved = decodeURIComponent(new URL(clean, baseUrl).pathname);
    } catch {
      check(false, `${label}: invalid local reference ${ref}`);
      continue;
    }
    const file = path.join(outDir, resolved);
    check(file.startsWith(outDir + path.sep), `${label}: local reference escapes the output directory: ${ref}`);
    check(existsSync(file), `${label}: missing local asset ${ref}`);
  }
}

function validatePage(theme, page, html) {
  const label = `${theme}/${page}`;
  check(/^<!DOCTYPE html>/i.test(html.trimStart()), `${label}: missing <!DOCTYPE html>`);
  check(/<html[^>]*\blang=["']ar["']/i.test(html), `${label}: missing lang="ar"`);
  check(/<html[^>]*\bdir=["']rtl["']/i.test(html), `${label}: missing dir="rtl"`);
  check(/<meta\s+charset=["']UTF-8["']/i.test(html), `${label}: missing UTF-8 charset`);
  check(/<meta\s+name=["']viewport["'][^>]*width=device-width/i.test(html), `${label}: missing responsive viewport`);
  check(/<link\s+rel=["']icon["']/i.test(html), `${label}: missing favicon`);
  validateCsp(html, label, [
    "default-src 'none'",
    "img-src 'self' data:",
    "font-src 'self'",
    "style-src 'unsafe-inline'",
    "script-src 'unsafe-inline'",
    "script-src-attr 'none'",
    "form-action 'self'",
    "object-src 'none'",
    "base-uri 'none'",
  ]);
  check(!/<script\b[^>]*\bsrc=/i.test(html), `${label}: theme pages must not load external scripts`);
  check(!/@import/i.test(html), `${label}: CSS @import is not allowed`);
  check(!/\beval\s*\(/.test(html), `${label}: eval() is not allowed`);
  check(!/\bnew\s+Function\b/.test(html), `${label}: new Function() is not allowed`);
  check(!/\bdocument\.write\s*\(/.test(html), `${label}: document.write() is not allowed`);
  check(!/\binnerHTML\b/.test(html), `${label}: innerHTML is not allowed in theme pages`);
  check(!/\b(?:localStorage|sessionStorage)\b/.test(html), `${label}: browser storage is not used in theme pages`);
  check(!/\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(/.test(html), `${label}: network APIs are not allowed in offline theme pages`);
  check(!/javascript:/i.test(html), `${label}: javascript: URLs are not allowed`);
  check(!/\$\(id\)/.test(html), `${label}: $(id) collides with RouterOS placeholders; use document.getElementById`);
  const external = externalResources(html);
  check(external.length === 0, `${label}: external resources are not allowed: ${external.join(', ')}`);
  check(/data-ros/.test(html), `${label}: missing data-ros fallback markers`);

  if (page === 'login.html') {
    check(/<textarea[^>]*\bid=["']rosErrorValue["'][^>]*>\$\(error\)<\/textarea>/i.test(html),
      `${label}: RouterOS error must be sourced from an inert textarea, not injected as live HTML`);
    check(/<form[^>]*\baction=["']\$\(link-login-only\)["']/i.test(html) || /<form[^>]*\bmethod=["']post["'][^>]*\baction=["']\$\(link-login-only\)["']/i.test(html),
      `${label}: login form must post to $(link-login-only)`);
    check(/<form[^>]*\bmethod=["']post["']/i.test(html), `${label}: login form must use method="post"`);
    check(/\bname=["']username["']/i.test(html), `${label}: missing username field`);
    check(/\bname=["']password["']/i.test(html), `${label}: missing password field`);
    check(/autocomplete=["']one-time-code["']/i.test(html), `${label}: username must use autocomplete="one-time-code"`);
    check(/inputmode=["']numeric["']/i.test(html), `${label}: username must use inputmode="numeric"`);
    check(/maxlength=["']\d+["']/i.test(html), `${label}: username must be length-limited`);
    for (const token of ['$(chap-id)', '$(chap-challenge)', '$(error)', '$(link-orig)']) {
      check(html.includes(token), `${label}: missing RouterOS placeholder ${token}`);
    }
  } else if (page === 'status.html') {
    for (const token of ['$(username)', '$(link-logout)', '$(session-time-left)', '$(uptime)', '$(bytes-out-nice)', '$(bytes-in-nice)', '$(ip)']) {
      check(html.includes(token), `${label}: missing RouterOS placeholder ${token}`);
    }
    check(/<form[^>]*\baction=["']\$\(link-logout\)["']/i.test(html), `${label}: missing logout form`);
  } else if (page === 'alogin.html') {
    for (const token of ['$(link-redirect)', '$(link-status)']) {
      check(html.includes(token), `${label}: missing RouterOS placeholder ${token}`);
    }
  } else if (page === 'logout.html') {
    for (const token of ['$(link-login)', '$(username)', '$(uptime)', '$(bytes-out-nice)']) {
      check(html.includes(token), `${label}: missing RouterOS placeholder ${token}`);
    }
  }
  validateScripts(html, label);
  return placeholders(html);
}

function validateMinified(theme, page, sourceCounts, output) {
  const label = `${theme}/${page} (minified)`;
  const outputCounts = placeholders(output);
  for (const [token, count] of Object.entries(sourceCounts)) {
    check((outputCounts[token] || 0) >= count, `${label}: lost RouterOS placeholder ${token} (${count} -> ${outputCounts[token] || 0})`);
  }
  check(/<html[^>]*\blang=["']ar["']/i.test(output), `${label}: lang="ar" was lost`);
  check(/<html[^>]*\bdir=["']rtl["']/i.test(output), `${label}: dir="rtl" was lost`);
  check(!/frame-ancestors/i.test(output), `${label}: frame-ancestors is still present`);
  check(!/\$\(id\)/.test(output), `${label}: $(id) is still present`);
  if (page === 'login.html') {
    for (const token of ['$(chap-id)', '$(chap-challenge)', '$(link-login-only)']) {
      check(output.includes(token), `${label}: critical login placeholder ${token} was lost`);
    }
  }
  if (page === 'alogin.html') check(output.includes('$(link-redirect)'), `${label}: $(link-redirect) was lost`);
  if (page === 'status.html') check(output.includes('$(link-logout)'), `${label}: $(link-logout) was lost`);
  validateScripts(output, label);
  return outputCounts;
}

function validateVoucherStudio(html, label) {
  check(/^<!DOCTYPE html>/i.test(html.trimStart()), `${label}: missing <!DOCTYPE html>`);
  check(/<html[^>]*\blang=["']ar["']/i.test(html), `${label}: missing lang="ar"`);
  check(/<html[^>]*\bdir=["']rtl["']/i.test(html), `${label}: missing dir="rtl"`);
  validateCsp(html, label, [
    "default-src 'none'",
    "script-src 'self' 'unsafe-inline'",
    "script-src-attr 'none'",
    "connect-src 'none'",
    "form-action 'none'",
    "object-src 'none'",
    "base-uri 'none'",
  ]);
  check(/<script\s+src=["']qrcode\.min\.js["']/i.test(html), `${label}: local QR library is not loaded`);
  check(!/\beval\s*\(/.test(html), `${label}: eval() is not allowed`);
  check(!/\bnew\s+Function\b/.test(html), `${label}: new Function() is not allowed`);
  check(!/\bdocument\.write\s*\(/.test(html), `${label}: document.write() is not allowed`);
  check(!/\balert\s*\(/.test(html), `${label}: alert() is not allowed`);
  check(!/\bprompt\s*\(/.test(html), `${label}: prompt() is not allowed`);
  check(/crypto\.getRandomValues/.test(html), `${label}: secure randomness is required`);
  check(!/Math\.random\s*\(/.test(html), `${label}: Math.random must not be used for vouchers`);
  check(/MAX_IMPORT/.test(html) && /MAX_CATS/.test(html) && /MAX_TOTAL/.test(html) && /MAX_PRESETS/.test(html),
    `${label}: missing import/schema limits`);
  check(/normalizeConfig/.test(html) && /normalizeCat/.test(html), `${label}: missing import normalizers`);
  check(/validHost/.test(html) && /validColor/.test(html) && /validIdent/.test(html) && /validUptime/.test(html),
    `${label}: missing allow-list validators`);
  check(/localStorage/.test(html) && /try\s*\{/.test(html), `${label}: localStorage must be guarded`);
  check(/FileReader/.test(html), `${label}: JSON import is missing`);
  check(/@page\{size:A4/.test(html), `${label}: missing A4 print rules`);
  check(/window\.print\s*\(/.test(html), `${label}: missing print action`);
  check(/setStatus/.test(html), `${label}: missing non-blocking status UI`);
  const external = externalResources(html);
  check(external.length === 0, `${label}: external resources are not allowed: ${external.join(', ')}`);
  validateScripts(html, label);
}

async function validateGallery() {
  const label = 'gallery.html';
  const html = await readFile(path.join(ROOT, 'gallery.html'), 'utf8');
  check(/^<!DOCTYPE html>/i.test(html.trimStart()), `${label}: missing <!DOCTYPE html>`);
  check(/<html[^>]*\blang=["']ar["']/i.test(html), `${label}: missing lang="ar"`);
  check(/<html[^>]*\bdir=["']rtl["']/i.test(html), `${label}: missing dir="rtl"`);
  check(/<meta\s+name=["']viewport["'][^>]*width=device-width/i.test(html), `${label}: missing responsive viewport`);
  check(!/@import/i.test(html), `${label}: CSS @import is not allowed`);
  for (const theme of THEMES) {
    check(html.includes(`themes/${theme}/login.html`), `${label}: missing live preview for ${theme}`);
    for (const page of PAGES) {
      check(html.includes(`themes/${theme}/${page}`), `${label}: missing link to ${theme}/${page}`);
      check(existsSync(path.join(ROOT, 'themes', theme, page)), `${label}: missing theme page ${theme}/${page}`);
    }
    for (const ext of ['png', 'webp']) {
      check(existsSync(path.join(ROOT, 'previews', `${theme}.${ext}`)), `${label}: missing preview file ${theme}.${ext}`);
    }
  }
  check((html.match(/class=["']spec["']/g) || []).length === THEMES.length, `${label}: expected ${THEMES.length} theme cards`);
  const external = externalResources(html);
  check(external.length === 0, `${label}: external resources are not allowed: ${external.join(', ')}`);
  validateScripts(html, label);
}

async function build(outDir, { writeManifest = true } = {}) {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const themeDirs = (await readdir(path.join(ROOT, 'themes'), { withFileTypes: true }))
    .filter((d) => d.isDirectory() && d.name !== 'fonts')
    .map((d) => d.name)
    .sort();
  check(JSON.stringify(themeDirs) === JSON.stringify(THEMES), `themes/ must contain exactly: ${THEMES.join(', ')}`);

  // Fonts are already optimized; keep the OFL license with them. Copy them
  // before validating pages so relative ../../fonts/ references resolve.
  // Fonts are already optimized; keep the OFL license with them.
  await mkdir(path.join(outDir, 'fonts'), { recursive: true });
  const fontFiles = (await readdir(path.join(ROOT, 'fonts'))).sort();
  check(JSON.stringify(fontFiles) === JSON.stringify([...FONTS].sort()), `fonts/ must contain exactly: ${FONTS.join(', ')}`);
  for (const file of fontFiles) {
    if (file.endsWith('.woff2')) {
      const info = await stat(path.join(ROOT, 'fonts', file));
      check(info.size > 10000, `fonts/${file} is suspiciously small`);
    }
    await copyFile(path.join(ROOT, 'fonts', file), path.join(outDir, 'fonts', file));
  }

  let totalBefore = 0;
  let totalAfter = 0;
  const sizes = [];

  for (const theme of THEMES) {
    const srcDir = path.join(ROOT, 'themes', theme);
    const dstDir = path.join(outDir, 'themes', theme);
    await mkdir(path.join(dstDir, 'assets'), { recursive: true });
    const logoSrc = path.join(srcDir, 'assets', 'logo.svg');
    check(existsSync(logoSrc), `missing logo for ${theme}`);
    if (existsSync(logoSrc)) {
      const logo = await readFile(logoSrc);
      check(logo.length > 100, `${theme}: logo.svg is suspiciously small`);
      check(/<svg\b/i.test(logo.toString('utf8')), `${theme}: logo.svg is not an SVG`);
      await copyFile(logoSrc, path.join(dstDir, 'assets', 'logo.svg'));
    }

    for (const page of PAGES) {
      const srcFile = path.join(srcDir, page);
      check(existsSync(srcFile), `missing theme page ${theme}/${page}`);
      if (!existsSync(srcFile)) continue;
      const html = await readFile(srcFile, 'utf8');
      const sourceCounts = validatePage(theme, page, html);
      const output = await minify(html, HTML_OPTS);
      validateMinified(theme, page, sourceCounts, output);
      validateLocalAssets(output, `http://local/themes/${theme}/${page}`, outDir, `${theme}/${page}`);
      await writeFile(path.join(dstDir, page), output);
      const before = Buffer.byteLength(html);
      const after = Buffer.byteLength(output);
      totalBefore += before;
      totalAfter += after;
      sizes.push({ theme, page, before, after, gzip: gzipSync(output).length });
    }

  }

  // The voucher studio is a local print tool, not a router page: keep it readable.
  const voucherDir = path.join(outDir, 'vouchers');
  await mkdir(voucherDir, { recursive: true });
  const voucherHtml = await readFile(path.join(ROOT, 'vouchers', 'vouchers.html'), 'utf8');
  validateVoucherStudio(voucherHtml, 'vouchers/vouchers.html');
  const qrFile = path.join(ROOT, 'vouchers', 'qrcode.min.js');
  check(existsSync(qrFile), 'vouchers/qrcode.min.js is missing');
  if (existsSync(qrFile)) {
    const qr = await readFile(qrFile);
    check(qr.length > 10000, 'vouchers/qrcode.min.js is suspiciously small');
    await copyFile(qrFile, path.join(voucherDir, 'qrcode.min.js'));
  }
  validateLocalAssets(voucherHtml, 'http://local/vouchers/vouchers.html', outDir, 'vouchers/vouchers.html');
  await copyFile(path.join(ROOT, 'vouchers', 'vouchers.html'), path.join(voucherDir, 'vouchers.html'));

  // Validate the root-level convenience pages too, even though dist/ only ships
  // themes/ (the RouterOS script downloads a theme by name).
  for (const page of PAGES) {
    const file = path.join(ROOT, page);
    check(existsSync(file), `missing root convenience page ${page}`);
    if (!existsSync(file)) continue;
    const html = await readFile(file, 'utf8');
    validatePage('root', page, html);
    validateLocalAssets(html, `http://local/${page}`, ROOT, `root/${page}`);
  }
  await validateGallery();

  if (writeManifest) {
    const files = [];
    for (const relative of await walk(outDir)) {
      const bytes = await readFile(path.join(outDir, relative));
      files.push({ path: relative, bytes: bytes.length, sha256: sha256(bytes) });
    }
    const pkg = JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8'));
    const manifest = {
      name: pkg.name,
      version: pkg.version,
      themes: THEMES,
      files,
      totals: { files: files.length, bytes: files.reduce((sum, file) => sum + file.bytes, 0) },
    };
    await writeFile(path.join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  }

  return { totalBefore, totalAfter, sizes };
}

async function snapshot(dir) {
  const map = new Map();
  for (const relative of await walk(dir)) {
    map.set(relative, sha256(await readFile(path.join(dir, relative))));
  }
  return map;
}

function report({ totalBefore, totalAfter, sizes }, outDir) {
  const pct = totalBefore ? ((1 - totalAfter / totalBefore) * 100).toFixed(1) : '0.0';
  const byTheme = new Map();
  for (const row of sizes) {
    const item = byTheme.get(row.theme) || { before: 0, after: 0, gzip: 0, pages: 0 };
    item.before += row.before;
    item.after += row.after;
    item.gzip += row.gzip;
    item.pages++;
    byTheme.set(row.theme, item);
  }
  console.log('Theme                 pages   before      after     gzip');
  for (const theme of THEMES) {
    const item = byTheme.get(theme);
    if (!item) continue;
    console.log(
      `${theme.padEnd(21)} ${String(item.pages).padStart(5)} ${(item.before / 1024).toFixed(1).padStart(9)}KB ` +
      `${(item.after / 1024).toFixed(1).padStart(9)}KB ${(item.gzip / 1024).toFixed(1).padStart(7)}KB`,
    );
  }
  console.log('');
  console.log(`Pages: ${(totalBefore / 1024).toFixed(1)}KB -> ${(totalAfter / 1024).toFixed(1)}KB (-${pct}%)`);
  console.log(`Output: ${path.relative(ROOT, outDir)}/`);
  console.log('Largest pages:');
  for (const row of [...sizes].sort((a, b) => b.after - a.after).slice(0, 5)) {
    console.log(`  ${row.theme}/${row.page}: ${(row.after / 1024).toFixed(1)}KB (gzip ${(row.gzip / 1024).toFixed(1)}KB)`);
  }
}

const isCheck = process.argv.includes('--check');
const outDir = isCheck ? await mkdtemp(path.join(tmpdir(), 'elbasha-build-')) : DIST;
try {
  const stats = await build(outDir);
  if (isCheck) {
    if (!existsSync(DIST)) {
      check(false, 'dist/ does not exist; run npm run build first');
    } else {
      const expected = await snapshot(DIST);
      const actual = await snapshot(outDir);
      const names = [...new Set([...expected.keys(), ...actual.keys()])].sort();
      for (const name of names) {
        if (!expected.has(name)) check(false, `dist/ is missing ${name}`);
        else if (!actual.has(name)) check(false, `dist/ has an unexpected file ${name}`);
        else if (expected.get(name) !== actual.get(name)) check(false, `dist/${name} is not reproducible`);
      }
    }
  }
  if (failures.length) {
    console.error('Build validation failed:');
    for (const failure of failures) console.error(`  ✗ ${failure}`);
    process.exitCode = 1;
  } else {
    report(stats, outDir);
    if (isCheck) console.log('✓ dist/ is reproducible and matches the manifest inputs');
    else console.log('✓ build validation passed');
  }
} finally {
  if (isCheck) await rm(outDir, { recursive: true, force: true });
}
