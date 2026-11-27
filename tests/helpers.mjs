import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from './serve.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PAGES = ['login', 'status', 'alogin', 'logout'];
export const THEMES = [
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

export async function bootServer() {
  return startServer(ROOT);
}

// Prefer an explicitly configured browser, then the distro Chromium. Falling
// back to Playwright's bundled browser keeps the suite usable in CI after
// `npx playwright install chromium`.
export async function launchBrowser() {
  const candidates = [
    process.env.CHROMIUM_PATH,
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
  ].filter(Boolean);
  for (const executablePath of candidates) {
    if (existsSync(executablePath)) {
      return chromium.launch({ executablePath, args: ['--no-sandbox'] });
    }
  }
  return chromium.launch({ args: ['--no-sandbox'] });
}

export function watch(page, base) {
  const errors = [];
  const failed = [];
  const requests = [];
  const posts = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('requestfailed', (request) => {
    failed.push(`${request.url().replace(base, '')} :: ${request.failure()?.errorText || 'failed'}`);
  });
  page.on('request', (request) => {
    if (/^https?:/i.test(request.url())) requests.push(request.url());
    if (request.method() === 'POST') posts.push({ url: request.url(), data: request.postData() || '' });
  });
  return { errors, failed, requests, posts };
}

export async function open(browser, url, options = {}) {
  const context = await browser.newContext({
    viewport: options.viewport || { width: 390, height: 844 },
    isMobile: options.isMobile ?? false,
    hasTouch: options.hasTouch ?? false,
    reducedMotion: options.reducedMotion,
    locale: 'ar',
  });
  const page = await context.newPage();
  const diagnostics = watch(page, options.base || '');
  if (options.dialog !== false) page.on('dialog', (dialog) => dialog.accept());
  await page.goto(url, { waitUntil: 'load' });
  return { context, page, ...diagnostics };
}

export async function close(context) {
  await context.close();
}
