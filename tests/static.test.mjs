import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { ROOT, THEMES, PAGES } from './helpers.mjs';

const read = (relative) => readFile(path.join(ROOT, relative), 'utf8');
const exists = (relative) => existsSync(path.join(ROOT, relative));

const DEV_LINKS = [
  'https://zeidexlink.zeidexsoft.com/',
  'https://github.com/zeiad6',
  'https://wa.me/',
  'https://t.me/',
  'https://www.tiktok.com/@zeidexsoft'
];
const isDeveloperLink = (url) => DEV_LINKS.some((prefix) => url.startsWith(prefix));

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

test('theme inventory is exactly the documented 13 themes', async () => {
  const dirs = (await readdir(path.join(ROOT, 'themes'), { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && entry.name !== 'fonts')
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(dirs, [...THEMES].sort());
  for (const theme of THEMES) {
    for (const page of PAGES) assert.ok(exists(`themes/${theme}/${page}.html`), `missing ${theme}/${page}.html`);
    assert.ok(exists(`themes/${theme}/assets/logo.svg`), `missing ${theme}/assets/logo.svg`);
    assert.ok((await stat(path.join(ROOT, 'themes', theme, 'assets', 'logo.svg'))).size > 100);
  }
});

test('every theme page is offline-first, RTL, accessible and RouterOS-safe', async () => {
  for (const theme of THEMES) {
    for (const page of PAGES) {
      const file = `themes/${theme}/${page}.html`;
      const html = await read(file);
      assert.match(html, /^<!DOCTYPE html>/i, `${file}: doctype`);
      assert.match(html, /<html[^>]*\blang="ar"[^>]*\bdir="rtl"/i, `${file}: Arabic RTL`);
      assert.match(html, /<meta\s+charset="UTF-8"/i, `${file}: charset`);
      assert.match(html, /<meta\s+name="viewport"[^>]*width=device-width/i, `${file}: viewport`);
      assert.match(html, /<meta\s+http-equiv="Content-Security-Policy"/i, `${file}: CSP`);
      assert.match(html, /default-src 'none'/, `${file}: CSP default deny`);
      assert.doesNotMatch(html, /frame-ancestors/i, `${file}: frame-ancestors is ignored in meta CSP`);
      assert.match(html, /rel="icon"/i, `${file}: favicon`);
      assert.match(html, /data-ros/, `${file}: data-ros fallback`);
      assert.match(html, /url\(\.\.\/\.\.\/fonts\//, `${file}: shared font path`);
      assert.doesNotMatch(html, /\$\(id\)/, `${file}: RouterOS collision $(id)`);
      assert.doesNotMatch(html, /\son[a-z]+\s*=/i, `${file}: inline event handler`);
      assert.doesNotMatch(html, /\beval\s*\(/, `${file}: eval`);
      assert.doesNotMatch(html, /\bnew\s+Function\b/, `${file}: new Function`);
      assert.doesNotMatch(html, /\bdocument\.write\s*\(/, `${file}: document.write`);
      assert.doesNotMatch(html, /\binnerHTML\b/, `${file}: innerHTML`);
      assert.doesNotMatch(html, /\b(?:localStorage|sessionStorage)\b/, `${file}: storage in theme page`);
      assert.doesNotMatch(html, /\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(/, `${file}: network API`);
      assert.doesNotMatch(html, /javascript:/i, `${file}: javascript: URL`);
      assert.deepEqual(externalResources(html), [], `${file}: external resource`);
      assert.match(html, /prefers-reduced-motion:reduce/, `${file}: reduced motion`);
      assert.match(html, /:focus-visible/, `${file}: visible focus`);
      assert.match(html, /script-src-attr 'none'/, `${file}: inline event handlers must be blocked`);
    }
  }
});

test('login pages implement CHAP, PAP fallback and safe QR parsing', async () => {
  for (const theme of THEMES) {
    const file = `themes/${theme}/login.html`;
    const html = await read(file);
    assert.match(html, /<form[^>]*action="\$\(link-login-only\)"[^>]*method="post"/i, `${file}: POST form`);
    assert.match(html, /name="username"/, `${file}: username`);
    assert.match(html, /name="password"/, `${file}: password`);
    assert.match(html, /id="voucherCode"/, `${file}: voucher input`);
    assert.match(html, /autocomplete="one-time-code"/, `${file}: one-time-code`);
    assert.match(html, /inputmode="numeric"/, `${file}: numeric keyboard`);
    assert.match(html, /maxlength="\d+"/, `${file}: length limit`);
    assert.match(html, /pattern="\[0-9A-Za-z_-\]\{4,32\}"/, `${file}: charset pattern`);
    for (const token of ['$(chap-id)', '$(chap-challenge)', '$(error)', '$(link-orig)']) {
      assert.ok(html.includes(token), `${file}: missing ${token}`);
    }
    assert.match(html, /function hexMD5/, `${file}: MD5 helper`);
    assert.match(html, /chapId\s*\+\s*r\.value\s*\+\s*chapChallenge|chapId\+r\.value\+chapChallenge/, `${file}: CHAP hash order`);
    assert.match(html, /location\.hash/, `${file}: QR hash`);
    assert.match(html, /\(\?:\^\|&\)\(\?:v\|code\)=/, `${file}: QR v/code parser`);
    assert.match(html, /history\.replaceState/, `${file}: remove QR secret from URL`);
    assert.match(html, /useChap\s*\?\s*hexMD5\([^)]*\)\s*:\s*r\.value/, `${file}: PAP fallback`);
    assert.match(html, /serverErrorBanner/, `${file}: RouterOS error banner`);
    assert.match(html, /<textarea[^>]*id="rosErrorValue"[^>]*>\$\(error\)<\/textarea>/, `${file}: inert RouterOS error source`);
    assert.match(html, /<p id="errorMsgText"><\/p>/, `${file}: empty error target`);
    assert.match(html, /btnSubmit/, `${file}: submit button`);
    assert.match(html, /is-busy/, `${file}: loading state`);
  }
});

test('status, logout and alogin pages expose only real RouterOS values', async () => {
  for (const theme of THEMES) {
    const status = await read(`themes/${theme}/status.html`);
    for (const token of ['$(username)', '$(link-logout)', '$(session-time-left)', '$(uptime)', '$(bytes-out-nice)', '$(bytes-in-nice)', '$(ip)']) {
      assert.ok(status.includes(token), `${theme}/status.html: missing ${token}`);
    }
    assert.match(status, /<form[^>]*action="\$\(link-logout\)"/, `${theme}/status.html: logout form`);
    assert.doesNotMatch(status, /10\.5\.50\.42|120\.5 MiB|1234567890/, `${theme}/status.html: fake data`);

    const logout = await read(`themes/${theme}/logout.html`);
    for (const token of ['$(link-login)', '$(username)', '$(uptime)', '$(bytes-out-nice)']) {
      assert.ok(logout.includes(token), `${theme}/logout.html: missing ${token}`);
    }

    const alogin = await read(`themes/${theme}/alogin.html`);
    for (const token of ['$(link-redirect)', '$(link-status)']) {
      assert.ok(alogin.includes(token), `${theme}/alogin.html: missing ${token}`);
    }
  }
});

test('root pages and gallery are consistent with the theme set', async () => {
  for (const page of PAGES) {
    const html = await read(`${page}.html`);
    assert.match(html, /^<!DOCTYPE html>/i, `${page}.html: doctype`);
    assert.match(html, /<html[^>]*lang="ar"[^>]*dir="rtl"/i, `${page}.html: RTL`);
    assert.match(html, /data-ros/, `${page}.html: data-ros`);
    assert.match(html, /url\(fonts\//, `${page}.html: root font path`);
    assert.deepEqual(externalResources(html), [], `${page}.html: external resource`);
  }
  const index = await read('index.html');
  assert.match(index, /http-equiv="refresh"[^>]*url=login\.html/i);
  assert.match(index, /href="login\.html"/);

  const gallery = await read('gallery.html');
  for (const theme of THEMES) {
    assert.ok(gallery.includes(`themes/${theme}/login.html`), `gallery: live preview for ${theme}`);
    for (const page of PAGES) assert.ok(gallery.includes(`themes/${theme}/${page}`), `gallery: link ${theme}/${page}`);
  }
  assert.equal((gallery.match(/class="spec"/g) || []).length, THEMES.length);
  assert.deepEqual(externalResources(gallery), [], 'gallery: external resource');
});

test('real Playwright previews exist for every theme in PNG and WebP', async () => {
  for (const theme of THEMES) {
    for (const extension of ['png', 'webp']) {
      const file = `previews/${theme}.${extension}`;
      assert.ok(exists(file), `missing ${file}`);
      const info = await stat(path.join(ROOT, file));
      assert.ok(info.size > 8 * 1024, `${file} is suspiciously small (${info.size} bytes)`);
      const bytes = await readFile(path.join(ROOT, file));
      if (extension === 'png') assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${file}: PNG signature`);
      else assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF', `${file}: RIFF signature`);
    }
  }
});

test('voucher studio is local-only and uses secure randomness and allow-lists', async () => {
  const html = await read('vouchers/vouchers.html');
  assert.ok(exists('vouchers/qrcode.min.js'));
  assert.match(html, /<script\s+src="qrcode\.min\.js"><\/script>/);
  assert.match(html, /default-src 'none'/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /crypto\.getRandomValues/);
  assert.doesNotMatch(html, /Math\.random\s*\(/);
  assert.doesNotMatch(html, /\balert\s*\(/);
  assert.doesNotMatch(html, /\bprompt\s*\(/);
  assert.doesNotMatch(html, /\beval\s*\(/);
  assert.doesNotMatch(html, /\bnew\s+Function\b/);
  assert.match(html, /MAX_IMPORT=512\*1024/);
  assert.match(html, /MAX_RENDER=2000/);
  assert.match(html, /MAX_TOTAL=10000/);
  assert.match(html, /MAX_PRESET_BYTES=256\*1024/);
  assert.match(html, /function validUptime/);
  assert.match(html, /function validIdent/);
  assert.match(html, /function validHost/);
  assert.match(html, /function validColor/);
  assert.match(html, /function normalizeConfig/);
  assert.match(html, /function esc\(/);
  assert.match(html, /@page\{size:A4/);
  assert.deepEqual(externalResources(html), [], 'voucher studio: external resource');
});

test('build, CI, docs and scripts all reference the same theme set', async () => {
  const build = await read('scripts/build.mjs');
  const switchScript = await read('scripts/switch-theme.mjs');
  const rsc = await read('scripts/elbasha_turnkey.rsc');
  const readme = await read('README.md');
  const install = await read('docs/INSTALL-MikroTik.md');
  for (const theme of THEMES) {
    assert.ok(build.includes(`'${theme}'`), `build.mjs: missing ${theme}`);
    assert.ok(switchScript.includes(theme), `switch-theme.mjs: missing ${theme}`);
    assert.ok(rsc.includes(`"${theme}"`), `turnkey.rsc: missing ${theme}`);
    assert.ok(readme.includes(`\`${theme}\``), `README: missing ${theme}`);
    assert.ok(install.includes(`\`${theme}\``), `INSTALL: missing ${theme}`);
  }
  assert.match(readme, /npm run test/);
  assert.match(readme, /npm run build:check/);
  assert.match(install, /admin.*password|كلمة سر.*admin/i);
});

test('dist manifest is present, sorted and covers every theme page', async () => {
  const manifest = JSON.parse(await read('dist/manifest.json'));
  assert.equal(manifest.themes.length, THEMES.length);
  assert.deepEqual(manifest.themes, [...THEMES].sort());
  const files = manifest.files.map((entry) => entry.path);
  assert.deepEqual(files, [...files].sort());
  for (const theme of THEMES) {
    for (const page of PAGES) assert.ok(files.includes(`themes/${theme}/${page}.html`), `manifest: ${theme}/${page}`);
    assert.ok(files.includes(`themes/${theme}/assets/logo.svg`), `manifest: ${theme}/logo`);
  }
  for (const font of ['eb-kufi-400.woff2', 'eb-kufi-600.woff2', 'eb-kufi-800.woff2', 'eb-naskh-400.woff2', 'eb-naskh-700.woff2']) {
    assert.ok(files.includes(`fonts/${font}`), `manifest: ${font}`);
  }
  assert.ok(files.includes('vouchers/vouchers.html'));
  assert.ok(files.includes('vouchers/qrcode.min.js'));
  for (const entry of manifest.files) {
    assert.match(entry.sha256, /^[a-f0-9]{64}$/);
    assert.ok(entry.bytes > 0);
  }
});

test('minified pages never contain invalid NaNs CSS values', async () => {
  for (const theme of THEMES) {
    for (const page of PAGES) {
      const html = await read(`dist/themes/${theme}/${page}.html`);
      assert.doesNotMatch(html, /\bNaNs\b/, `${theme}/${page}: invalid minified CSS`);
    }
  }
  assert.doesNotMatch(await read('dist/vouchers/vouchers.html'), /\bNaNs\b/, 'vouchers: invalid minified CSS');
});

test('no committed secrets, weak default credentials or external scripts', async () => {
  const candidates = [
    'scripts/elbasha_turnkey.rsc',
    'vouchers/vouchers.html',
    'README.md',
    'docs/INSTALL-MikroTik.md',
    'SECURITY.md',
  ];
  for (const file of candidates) {
    const text = await read(file);
    assert.doesNotMatch(text, /(?:ghp_|github_pat_|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})/, `${file}: secret-like token`);
    assert.doesNotMatch(text, /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, `${file}: private key`);
  }
  const rsc = await read('scripts/elbasha_turnkey.rsc');
  assert.match(rsc, /:global ebApiPass ""/);
  assert.match(rsc, /:global ebAllowPap false/);
  assert.match(rsc, /:global ebAdminAllow ""/);
  assert.match(rsc, /:global ebAdminLan ""/);
  assert.doesNotMatch(rsc, /:global ebApiPass "[^"]+"/);
  assert.match(rsc, /policy=api,read,write/);
  assert.doesNotMatch(rsc, /policy=full/);
  assert.match(rsc, /SECURITY CHECK: make sure the admin account has a strong unique password/);
});

test('scripts and docs do not claim unsupported platforms or fake features', async () => {
  const readme = await read('README.md');
  const install = await read('docs/INSTALL-MikroTik.md');
  assert.match(readme, /RouterOS v7/);
  assert.doesNotMatch(readme, /RouterOS v6 is supported/i);
  assert.match(install, /RouterOS v7/);
  assert.match(install, /PAP/);
  assert.match(install, /API-SSL/);
  assert.match(install, /WAN/);
  assert.match(readme, /PAP/);
  assert.match(readme, /API-SSL/);
});

test('inline CSS is balanced, self-hosted and free of imports', async () => {
  const files = [];
  for (const theme of THEMES) for (const page of PAGES) files.push(`themes/${theme}/${page}.html`);
  for (const page of PAGES) files.push(`${page}.html`);
  files.push('gallery.html', 'vouchers/vouchers.html');
  for (const file of files) {
    const html = await read(file);
    const styles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((match) => match[1]);
    assert.ok(styles.length > 0, `${file}: no inline CSS`);
    for (const css of styles) {
      const stripped = css
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/"(?:\\.|[^"\\])*"/g, '""')
        .replace(/'(?:\\.|[^'\\])*'/g, "''");
      assert.doesNotMatch(stripped, /\/\*/, `${file}: unclosed CSS comment`);
      let depth = 0;
      for (const character of stripped) {
        if (character === '{') depth += 1;
        if (character === '}') depth -= 1;
        assert.ok(depth >= 0, `${file}: CSS closes more blocks than it opens`);
      }
      assert.equal(depth, 0, `${file}: CSS has ${depth} unclosed block(s)`);
      assert.doesNotMatch(css, /@import/i, `${file}: CSS @import`);
      for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
        assert.doesNotMatch(match[1], /^(?:https?:)?\/\//i, `${file}: external CSS resource ${match[1]}`);
      }
    }
  }
});

test('every page has unique element ids and resolvable in-page anchors', async () => {
  const files = [];
  for (const theme of THEMES) for (const page of PAGES) files.push(`themes/${theme}/${page}.html`);
  for (const page of PAGES) files.push(`${page}.html`);
  files.push('gallery.html', 'vouchers/vouchers.html');
  for (const file of files) {
    const html = await read(file);
    const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    assert.deepEqual([...new Set(duplicates)], [], `${file}: duplicate id(s)`);
    const anchors = [...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map((match) => match[1]);
    for (const anchor of anchors) {
      assert.ok(ids.includes(anchor) || ['main', 'top'].includes(anchor), `${file}: anchor #${anchor} has no target`);
    }
  }
});

test('AI discovery files stay aligned with the real project', async () => {
  const llms = await read('llms.txt');
  const agents = await read('AGENTS.md');
  const seo = await read('docs/AI-DISCOVERY.md');
  const readme = await read('README.md');

  assert.match(llms, /13 Arabic RTL themes/);
  assert.match(llms, /RouterOS v7/);
  assert.match(llms, /github\.com\/zeiad6\/login-wifi-page/);
  assert.match(llms, /CHAP/);
  assert.match(agents, /npm run build:check/);
  assert.match(agents, /script-src-attr 'none'/);
  assert.match(seo, /gh repo edit/);
  assert.match(seo, /llms\.txt/);
  for (const link of ['llms.txt', 'AGENTS.md', 'docs/AI-DISCOVERY.md']) {
    assert.ok(readme.includes(link), `README must link to ${link}`);
  }
});

test('developer identity, WhatsApp contact and the custom license are present on every portal page', async () => {
  const files = [];
  for (const theme of THEMES) for (const page of PAGES) files.push(`themes/${theme}/${page}.html`);
  for (const page of PAGES) files.push(`${page}.html`);
  files.push('gallery.html', 'vouchers/vouchers.html');
  for (const file of files) {
    const html = await read(file);
    assert.match(html, /class="dev-credit-v2/, `${file}: developer credit card`);
    assert.match(html, /ZEIDEXSOFT/, `${file}: developer brand`);
    assert.doesNotMatch(html, /المهندس زياد/, `${file}: personal name removed`);
    assert.match(html, /class="newsbar"/, `${file}: news ticker`);
    assert.match(html, /id="tickerToggle"/, `${file}: news ticker pause control`);
    assert.match(html, /aria-label="أخبار الشبكة"/, `${file}: news ticker label`);
    assert.match(html, /class="dev-wa"/, `${file}: floating WhatsApp button`);
    assert.match(html, /https:\/\/wa\.me\/message\/RKVSFWSR5GI2A1/, `${file}: WhatsApp link`);
    assert.match(html, /https:\/\/github\.com\/zeiad6/, `${file}: GitHub link`);
    assert.match(html, /rel="noopener noreferrer"/, `${file}: safe external link`);
    assert.match(html, /referrerpolicy="no-referrer"/, `${file}: no referrer leak`);
  }

  const license = await read('LICENSE');
  assert.match(license, /personal and commercial/i);
  assert.match(license, /No standalone resale/i);
  assert.match(license, /All rights reserved/i);
  const pkg = JSON.parse(await read('package.json'));
  assert.equal(pkg.license, 'SEE LICENSE IN LICENSE');
  assert.match(pkg.author, /ZeidexSoft/);

  const readme = await read('README.md');
  assert.match(readme, /El Basha Net License 1\.0/);
  assert.match(readme, /https:\/\/zeiad6\.github\.io\/login-wifi-page\//);
  assert.match(readme, /wa\.me\/message\/RKVSFWSR5GI2A1/);
});

test('the live demo build is isolated, documented and has no unresolved RouterOS placeholders', async () => {
  const pkg = JSON.parse(await read('package.json'));
  assert.equal(pkg.scripts['build:demo'], 'node scripts/build-demo.mjs');
  const workflow = await read('.github/workflows/pages.yml');
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /node scripts\/build-demo\.mjs/);
  assert.match(await read('.gitignore'), /_site\//);
  const demo = await read('scripts/build-demo.mjs');
  assert.match(demo, /DEMO_SUBS/);
  assert.match(demo, /eb-demo-banner/);
  assert.match(demo, /stopImmediatePropagation/);

  execFileSync(process.execPath, ['scripts/build-demo.mjs'], { cwd: ROOT, stdio: 'pipe' });
  for (const file of ['_site/index.html', '_site/gallery.html', '_site/vouchers/vouchers.html', '_site/LICENSE']) {
    assert.ok(exists(file), `demo build missing ${file}`);
  }
  for (const theme of THEMES) {
    for (const page of PAGES) assert.ok(exists(`_site/themes/${theme}/${page}.html`), `demo build missing ${theme}/${page}`);
    assert.equal(exists(`_site/themes/${theme}/fonts`), false, `demo build must not ship symlinked fonts for ${theme}`);
  }
  const login = await read('_site/themes/luxury-gold/login.html');
  assert.match(login, /eb-demo-banner/);
  assert.match(login, /demo-chap-id/);
  assert.doesNotMatch(login, /\$\([a-z][a-z0-9-]*\)/);
  const landing = await read('_site/index.html');
  assert.match(landing, /13 قالباً/);
  assert.match(landing, /wa\.me\/message\/RKVSFWSR5GI2A1/);
  assert.match(landing, /Content-Security-Policy/);
  assert.match(landing, /script-src 'none'/);
  assert.match(await read('_site/gallery.html'), /\$\(error\)/, 'demo gallery must keep its explanatory RouterOS token');

  const demoBase = 'https://zeiad6.github.io/login-wifi-page/';
  const demoLastMod = '2026-11-27';

  const robots = await read('_site/robots.txt');
  assert.match(robots, /^User-agent: \*$/m, 'robots.txt: wildcard group');
  assert.match(robots, /^Allow: \/$/m, 'robots.txt: allow all');
  assert.doesNotMatch(robots, /^Disallow:\s*\//m, 'robots.txt: must not block paths');
  assert.ok(robots.includes(`Sitemap: ${demoBase}sitemap.xml`), 'robots.txt: sitemap reference');

  const sitemap = await read('_site/sitemap.xml');
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(sitemap, /<\/urlset>\s*$/);
  assert.doesNotMatch(sitemap, /&(?!amp;|lt;|gt;|quot;|apos;)/, 'sitemap.xml: unescaped ampersand');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(locs.length, 55, 'sitemap.xml: exactly 55 URLs');
  assert.equal(new Set(locs).size, 55, 'sitemap.xml: duplicate URL');
  for (const loc of locs) {
    assert.ok(loc.startsWith(demoBase), `sitemap.xml: absolute URL ${loc}`);
    const relative = loc.slice(demoBase.length);
    assert.ok(relative.length > 0, `sitemap.xml: empty path ${loc}`);
    assert.ok(exists(`_site/${relative}`), `sitemap.xml: missing file ${relative}`);
  }
  for (const relative of ['index.html', 'gallery.html', 'vouchers/vouchers.html']) {
    assert.ok(locs.includes(`${demoBase}${relative}`), `sitemap.xml: missing ${relative}`);
  }
  for (const theme of THEMES) {
    for (const page of PAGES) {
      assert.ok(locs.includes(`${demoBase}themes/${theme}/${page}.html`), `sitemap.xml: missing ${theme}/${page}`);
    }
  }
  assert.equal(
    (sitemap.match(new RegExp(`<lastmod>${demoLastMod}</lastmod>`, 'g')) || []).length,
    55,
    'sitemap.xml: lastmod on every URL'
  );

  const demoLlms = await read('_site/llms.txt');
  const pricing = await read('_site/pricing.md');
  for (const [file, text] of [['_site/llms.txt', demoLlms], ['_site/pricing.md', pricing]]) {
    assert.doesNotMatch(text, /\$\([a-z][a-z0-9-]*\)/, `${file}: RouterOS placeholder`);
  }
  assert.match(demoLlms, /## Machine-readable/);
  for (const endpoint of ['sitemap.xml', 'robots.txt', 'pricing.md', 'llms.txt']) {
    assert.ok(demoLlms.includes(`${demoBase}${endpoint}`), `llms.txt: missing ${endpoint}`);
  }
  assert.match(demoLlms, /All crawlers are allowed/i);
  for (const match of demoLlms.matchAll(/\]\(([^)]+)\)/g)) {
    assert.match(match[1], /^https?:\/\//, `llms.txt: relative link ${match[1]}`);
  }
  assert.match(pricing, /El Basha Net License 1\.0/);
  assert.match(pricing, /no paid tiers/i);

  const metaPages = [
    ['_site/index.html', `${demoBase}index.html`],
    ['_site/gallery.html', `${demoBase}gallery.html`],
    ['_site/themes/luxury-gold/login.html', `${demoBase}themes/luxury-gold/login.html`],
    ['_site/vouchers/vouchers.html', `${demoBase}vouchers/vouchers.html`]
  ];
  for (const [file, expectedCanonical] of metaPages) {
    const html = await read(file);
    const canonicals = [...html.matchAll(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi)];
    assert.equal(canonicals.length, 1, `${file}: exactly one canonical`);
    const href = canonicals[0][0].match(/\bhref=["']([^"']+)["']/i);
    assert.ok(href, `${file}: canonical href`);
    assert.equal(href[1], expectedCanonical, `${file}: canonical URL`);
    assert.match(html, /<meta\s+property=["']og:title["']\s+content=["'][^"']+["']/i, `${file}: og:title`);
    const ogImage = html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i);
    assert.ok(ogImage, `${file}: og:image`);
    assert.ok(ogImage[1].startsWith(demoBase), `${file}: absolute og:image`);
    assert.ok(exists(`_site/${ogImage[1].slice(demoBase.length)}`), `${file}: og:image target`);
    assert.match(html, /<meta\s+name=["']twitter:card["']\s+content=["']summary_large_image["']/i, `${file}: twitter:card`);
  }
  assert.match(login, /<title>[^<]*شامبانيا فاخر[^<]*<\/title>/, 'theme page title includes the Arabic theme name');
  assert.match(login, /<meta\s+name=["']description["']\s+content=["'][^"']*شامبانيا فاخر/i, 'theme page description includes the Arabic theme name');
  assert.doesNotMatch(login, /<meta\s+name=["']robots["'][^>]*noindex/i, 'demo theme page must be indexable');
});
