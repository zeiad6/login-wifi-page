// Regenerates previews/<theme>.png (still) and previews/<theme>.webp (animated) for every theme.
//
// Requirements (run once):
//   npm i --no-save playwright && npx playwright install chromium
//   ffmpeg in PATH (with libwebp)
// Usage:
//   node scripts/make-previews.mjs            # all themes
//   node scripts/make-previews.mjs luxury-gold oled-matrix
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, readdir, mkdtemp, rm, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'previews');
const VIEWPORT = { width: 390, height: 844 };
const TYPES = { '.html': 'text/html; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.js': 'text/javascript' };
await mkdir(OUT, { recursive: true });

// Local static server: the pages load fonts with relative URLs, exactly as on the router.
const server = createServer(async (req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://local').pathname));
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const base = `http://127.0.0.1:${server.address().port}`;

const all = (await readdir(path.join(ROOT, 'themes'), { withFileTypes: true }))
  .filter((d) => d.isDirectory() && d.name !== 'fonts').map((d) => d.name);
const themes = process.argv.length > 2 ? process.argv.slice(2) : all;
for (const t of themes) if (!all.includes(t)) throw new Error(`Unknown theme: ${t}`);

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
});
try {
  for (const theme of themes) {
    const url = `${base}/themes/${theme}/login.html`;

    // Still image: the settled first screen.
    const still = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1 });
    const sp = await still.newPage();
    await sp.goto(url, { waitUntil: 'load' });
    await sp.evaluate(() => document.fonts.ready);
    await sp.waitForTimeout(1800);
    await sp.screenshot({ path: path.join(OUT, `${theme}.png`) });
    await still.close();

    // Animated: real Playwright frames for the empty-submit error, typing with
    // 4-digit grouping, and the sales-points sheet with search. Using screenshots
    // instead of Playwright video keeps this script independent of its ffmpeg build.
    const dir = await mkdtemp(path.join(tmpdir(), `preview-${theme}-`));
    const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    let frame = 0;
    const shot = async () => {
      frame++;
      await page.screenshot({ path: path.join(dir, `frame-${String(frame).padStart(2, '0')}.png`) });
    };
    try {
      await page.goto(url, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1600);
      await shot();
      await page.click('#btnSubmit');
      await page.waitForTimeout(1200);
      await shot();
      await page.click('#voucherCode');
      await page.keyboard.type('4821930571', { delay: 100 });
      await page.waitForTimeout(500);
      await shot();
      await page.waitForTimeout(500);
      await shot();
      const pos = page.locator('[data-open="posModal"]:visible').first();
      if (await pos.count()) {
        await pos.click();
        await page.waitForTimeout(1000);
        await shot();
        const search = page.locator('#posSearch');
        if (await search.count()) {
          await search.pressSequentially('صيدلية', { delay: 110 });
          await page.waitForTimeout(900);
          await shot();
        }
        await page.keyboard.press('Escape');
        await page.waitForTimeout(700);
        await shot();
      }
    } catch (err) {
      console.error(`  ${theme}: preview interaction warning: ${err.message}`);
      if (frame === 0) await shot();
    }
    await ctx.close();

    if (!existsSync(path.join(dir, 'frame-01.png'))) throw new Error(`${theme}: no preview frames captured`);
    // 1 fps keeps the file small and the sequence readable; all frames are 390x844.
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1',
      '-i', path.join(dir, 'frame-%02d.png'), '-vf', 'scale=390:-1:flags=lanczos',
      '-loop', '0', '-c:v', 'libwebp', '-q:v', '62', '-compression_level', '6',
      path.join(OUT, `${theme}.webp`)]);
    await rm(dir, { recursive: true, force: true });
    console.log(`✓ ${theme} (${frame} frames)`);
  }
} finally {
  await browser.close();
  server.close();
}
