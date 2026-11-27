#!/usr/bin/env node
// Performance report for the hotspot pages and Voucher Studio.
//
// Usage:
//   node scripts/perf.mjs                 # all 13 themes x 4 pages
//   node scripts/perf.mjs obsidian-pro    # one theme
//   node scripts/perf.mjs --json out.json # custom report path
//
// Measures real Chromium loads through the same local server used by the test
// suite, so RouterOS placeholders resolve and self-hosted fonts are served.
// The output is evidence, not a benchmark gate: CI uploads it as an artifact.
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import { stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from '../tests/serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = ['login', 'status', 'alogin', 'logout'];
const ALL_THEMES = [
  'apple-clean', 'aurora-glass', 'cyberpunk', 'holographic-future', 'luxury-gold',
  'neo-brutalist', 'nordic-studio', 'obsidian-pro', 'ocean-pulse', 'oled-matrix',
  'riyadh-vision', 'spatial-glass', 'swiss-minimal',
];

const args = process.argv.slice(2);
const jsonIndex = args.indexOf('--json');
const jsonPath = jsonIndex >= 0 ? args[jsonIndex + 1] : path.join(ROOT, 'perf-report.json');
const selected = [];
for (let index = 0; index < args.length; index++) {
  if (args[index] === '--json') {
    index += 1;
    continue;
  }
  if (!args[index].startsWith('--')) selected.push(args[index]);
}
const themes = selected.length ? selected : ALL_THEMES;
const unknown = themes.filter((theme) => !ALL_THEMES.includes(theme));
if (unknown.length) {
  console.error(`unknown theme(s): ${unknown.join(', ')}`);
  process.exit(2);
}

function executable() {
  return process.env.PLAYWRIGHT_CHROMIUM ||
    ['/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable']
      .find((candidate) => existsSync(candidate));
}

const server = await startServer(ROOT);
const browser = await chromium.launch({
  executablePath: executable(),
  args: ['--no-sandbox', '--enable-precise-memory-info'],
});

const rows = [];
// Playwright 1.65 removed page.metrics(). Use Chromium's performance.memory
// after a CDP garbage collection so the heap numbers are comparable.
async function heapOf(context, page) {
  try {
    const cdp = await context.newCDPSession(page);
    await cdp.send('HeapProfiler.collectGarbage');
    const bytes = await page.evaluate(() => (performance.memory ? performance.memory.usedJSHeapSize : 0));
    await cdp.detach();
    return bytes;
  } catch {
    return page.evaluate(() => (performance.memory ? performance.memory.usedJSHeapSize : 0));
  }
}
const pageSize = async (relative) => {
  try {
    return (await stat(path.join(ROOT, relative))).size;
  } catch {
    return 0;
  }
};

try {
  for (const theme of themes) {
    for (const pageName of PAGES) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        locale: 'ar',
      });
      const page = await context.newPage();
      try {
        await page.goto(`${server.base}/themes/${theme}/${pageName}.html`, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(50);
        const measured = await page.evaluate(() => {
          const nav = performance.getEntriesByType('navigation')[0] || {};
          const resources = performance.getEntriesByType('resource');
          const paints = performance.getEntriesByType('paint');
          const fcp = paints.find((entry) => entry.name === 'first-contentful-paint');
          return {
            domNodes: document.getElementsByTagName('*').length,
            loadMs: Math.round(nav.loadEventEnd || performance.now()),
            domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd || 0),
            fcpMs: fcp ? Math.round(fcp.startTime) : null,
            requests: 1 + resources.length,
            transferBytes: Math.round(
              (nav.transferSize || 0) + resources.reduce((total, entry) => total + (entry.transferSize || 0), 0),
            ),
            longTasks: performance.getEntriesByType('longtask').length,
          };
        });
        rows.push({
          theme,
          page: pageName,
          sourceBytes: await pageSize(`themes/${theme}/${pageName}.html`),
          distBytes: await pageSize(`dist/themes/${theme}/${pageName}.html`),
          ...measured,
          jsHeapBytes: await heapOf(context, page),
        });
      } finally {
        await context.close();
      }
    }
  }

  // Voucher Studio: generation cost for the default 63-card batch.
  const studioContext = await browser.newContext({ viewport: { width: 1280, height: 1000 }, locale: 'ar' });
  const studio = await studioContext.newPage();
  let studioReport = null;
  try {
    await studio.goto(`${server.base}/vouchers/vouchers.html`, { waitUntil: 'load' });
    await studio.evaluate(() => document.fonts.ready);
    const heap = () => heapOf(studioContext, studio);
    const before = await heap();
    const started = Date.now();
    await studio.click('#btnGen');
    await studio.waitForFunction(() => document.querySelectorAll('#out .card').length === 63, null, { timeout: 20000 });
    const generationMs = Date.now() - started;
    const after = await heap();
    const rendered = await studio.evaluate(() => ({
      cards: document.querySelectorAll('#out .card').length,
      qr: document.querySelectorAll('#out .qr svg').length,
      sheets: document.querySelectorAll('#out .sheet').length,
      nodes: document.getElementsByTagName('*').length,
      status: document.getElementById('status')?.textContent?.trim() || '',
    }));
    await studio.click('#btnReset');
    await studio.waitForTimeout(150);
    const reset = await heap();
    studioReport = {
      generationMs,
      ...rendered,
      heapBeforeBytes: before,
      heapAfterBytes: after,
      heapAfterResetBytes: reset,
      bytesPerCard: Math.round((after - before) / Math.max(1, rendered.cards)),
    };
  } finally {
    await studioContext.close();
  }

  const byTheme = themes.map((theme) => {
    const login = rows.find((row) => row.theme === theme && row.page === 'login');
    const pages = rows.filter((row) => row.theme === theme);
    return {
      theme,
      sourceKB: Math.round(login.sourceBytes / 1024 * 10) / 10,
      distKB: Math.round(login.distBytes / 1024 * 10) / 10,
      loadMs: login.loadMs,
      fcpMs: login.fcpMs,
      dclMs: login.domContentLoadedMs,
      domNodes: login.domNodes,
      requests: login.requests,
      jsHeapKB: Math.round(login.jsHeapBytes / 1024),
      avgLoadMs: Math.round(pages.reduce((total, row) => total + row.loadMs, 0) / pages.length),
    };
  });

  const report = {
    generatedAt: new Date().toISOString(),
    environment: {
      node: process.version,
      browser: browser.version(),
      viewport: '390x844 mobile',
    },
    themes: byTheme,
    pages: rows,
    voucherStudio: studioReport,
  };
  await writeFile(jsonPath, `${JSON.stringify(report, null, 2)}\n`);

  console.log('\nEl Basha Net — performance report (mobile 390x844, local HTTP)\n');
  console.log('| Theme | Login src | Login dist | Load ms | DCL ms | DOM | Req | JS heap KB | Avg load ms |');
  console.log('| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const row of byTheme) {
    console.log(`| ${row.theme} | ${row.sourceKB} KB | ${row.distKB} KB | ${row.loadMs} | ${row.dclMs} | ${row.domNodes} | ${row.requests} | ${row.jsHeapKB} | ${row.avgLoadMs} |`);
  }
  console.log('\nNote: headless Chromium does not expose paint timing entries here, so DOMContentLoaded is reported instead of FCP.');
  if (studioReport) {
    console.log('\nVoucher Studio (63 cards):');
    console.log(`- generation: ${studioReport.generationMs} ms`);
    console.log(`- cards / QR / sheets: ${studioReport.cards} / ${studioReport.qr} / ${studioReport.sheets}`);
    console.log(`- DOM nodes after render: ${studioReport.nodes}`);
    console.log(`- JS heap before / after / after reset: ${Math.round(studioReport.heapBeforeBytes / 1024)} KB / ${Math.round(studioReport.heapAfterBytes / 1024)} KB / ${Math.round(studioReport.heapAfterResetBytes / 1024)} KB`);
    console.log(`- approximate heap per card: ${Math.round(studioReport.bytesPerCard / 1024)} KB`);
  }
  console.log(`\nJSON report: ${path.relative(ROOT, jsonPath)}`);
} finally {
  await browser.close();
  await server.close();
}
