import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT, THEMES, PAGES, bootServer, launchBrowser, open } from './helpers.mjs';

let server;
let browser;

before(async () => {
  server = await bootServer();
  browser = await launchBrowser();
});

after(async () => {
  await browser?.close();
  await server?.close();
});

const VIEWPORTS = [
  { name: 'xs-320', width: 320, height: 568 },
  { name: 'phone-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'landscape-844', width: 844, height: 390 },
];

test('news ticker pauses, resumes and respects reduced motion', async () => {
  const { context, page, errors } = await open(browser, `${server.base}/themes/luxury-gold/login.html`, {
    base: server.base,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    const bar = page.locator('.newsbar');
    const toggle = page.locator('#tickerToggle');
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await bar.count(), 1, 'one news ticker');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    assert.equal(await toggle.getAttribute('aria-label'), 'إيقاف حركة الأخبار');
    assert.equal(await page.locator('.newsbar-track').evaluate((element) => getComputedStyle(element).direction), 'rtl');
    assert.equal(await page.locator('.newsbar-track').evaluate((element) => getComputedStyle(element).animationPlayState), 'running');
    await toggle.click();
    await page.mouse.move(0, 500);
    await page.evaluate(() => document.activeElement.blur());
    assert.equal(await bar.evaluate((element) => element.classList.contains('is-paused')), true, 'paused class');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(await toggle.getAttribute('aria-label'), 'تشغيل حركة الأخبار');
    assert.equal(await page.locator('.newsbar-track').evaluate((element) => getComputedStyle(element).animationPlayState), 'paused');
    await toggle.click();
    await page.mouse.move(0, 500);
    await page.evaluate(() => document.activeElement.blur());
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('.newsbar-track').evaluate((element) => getComputedStyle(element).animationPlayState), 'running');
    assert.deepEqual(errors, [], 'ticker: console errors');
  } finally {
    await context.close();
  }

  const reduced = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const reducedPage = await reduced.newPage();
  try {
    await reducedPage.goto(`${server.base}/themes/luxury-gold/login.html`, { waitUntil: 'load' });
    assert.equal(await reducedPage.locator('.newsbar-track').evaluate((element) => getComputedStyle(element).animationName), 'none');
    assert.equal(await reducedPage.locator('#tickerToggle').evaluate((element) => getComputedStyle(element).display), 'none');
    assert.equal(await reducedPage.locator('.newsbar-dup').first().evaluate((element) => getComputedStyle(element).display), 'none');
    assert.equal(await reducedPage.locator('.newsbar').evaluate((element) => getComputedStyle(element).position), 'static');
    assert.ok((await reducedPage.locator('.newsbar').boundingBox()).height <= 60, 'reduced-motion bar stays compact');
    assert.ok((await reducedPage.locator('.newsbar-item').count()) > 0, 'news items remain readable');
  } finally {
    await reduced.close();
  }
});

for (const theme of THEMES) {
  test(`theme ${theme}: layout, fonts, accessibility and offline behavior`, async (t) => {
    for (const pageName of PAGES) {
      await t.test(pageName, async () => {
        for (const viewport of VIEWPORTS) {
          const { context, page, errors, failed, requests } = await open(
            browser,
            `${server.base}/themes/${theme}/${pageName}.html`,
            {
              base: server.base,
              viewport: { width: viewport.width, height: viewport.height },
              isMobile: viewport.width < 820,
              hasTouch: viewport.width < 820,
            },
          );
          try {
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(80);
            const metrics = await page.evaluate(() => {
              const de = document.documentElement;
              const focusables = [...document.querySelectorAll('button,input:not([type=hidden]),a.submit,a.action,a.call,.plan')]
                .filter((element) => !element.hidden && element.offsetParent !== null);
              const small = focusables
                .filter((element) => {
                  const box = element.getBoundingClientRect();
                  return box.width < 40 || box.height < 40;
                })
                .map((element) => `${element.id || element.className || element.tagName}:${Math.round(element.getBoundingClientRect().width)}x${Math.round(element.getBoundingClientRect().height)}`);
              const unnamed = [...document.querySelectorAll('input:not([type=hidden]),button')]
                .filter((element) => !element.hidden && element.offsetParent !== null)
                .filter((element) => {
                  if (element.getAttribute('aria-label') || element.getAttribute('aria-labelledby')) return false;
                  if (element.id && document.querySelector(`label[for="${CSS.escape(element.id)}"]`)) return false;
                  if (element.closest('label')) return false;
                  return !(element.textContent || '').trim();
                })
                .map((element) => element.id || element.className || element.tagName);
              const input = document.getElementById('voucherCode');
              return {
                scrollW: de.scrollWidth,
                clientW: de.clientWidth,
                bodyH: document.body.scrollHeight,
                loaded: [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family),
                small,
                unnamed,
                h1: document.querySelectorAll('h1').length,
                lang: de.lang,
                dir: de.dir,
                title: document.title.trim(),
                inputAttrs: input ? {
                  maxlength: input.maxLength,
                  autocomplete: input.autocomplete,
                  inputmode: input.inputMode,
                  pattern: input.pattern,
                } : null,
                placeholderLeak: (document.body.innerText.match(/\$\([a-z-]+\)/gi) || []).slice(0, 5),
                who: [...document.querySelectorAll('.who')].map((element) => element.textContent.trim()).slice(0, 2),
              };
            });
            const label = `${theme}/${pageName}@${viewport.name}`;
            assert.deepEqual(errors, [], `${label}: console errors`);
            assert.deepEqual(failed, [], `${label}: failed requests`);
            assert.deepEqual(requests.filter((url) => !url.startsWith(server.base)), [], `${label}: external request`);
            assert.ok(metrics.scrollW <= metrics.clientW + 1, `${label}: horizontal overflow ${metrics.scrollW} > ${metrics.clientW}`);
            assert.equal(metrics.h1, 1, `${label}: exactly one h1`);
            assert.equal(metrics.lang, 'ar', `${label}: lang`);
            assert.equal(metrics.dir, 'rtl', `${label}: dir`);
            assert.ok(metrics.title.length > 0, `${label}: title`);
            assert.ok(metrics.bodyH > 200, `${label}: page did not render`);
            assert.ok(metrics.loaded.length > 0, `${label}: no web font loaded`);
            assert.deepEqual(metrics.small, [], `${label}: touch target below 40px`);
            assert.deepEqual(metrics.unnamed, [], `${label}: control without accessible name`);
            assert.deepEqual(metrics.placeholderLeak, [], `${label}: unresolved RouterOS placeholder leaked`);
            if (pageName === 'login') {
              assert.deepEqual(metrics.inputAttrs, {
                maxlength: 40,
                autocomplete: 'one-time-code',
                inputmode: 'numeric',
                pattern: '[0-9A-Za-z_-]{4,32}',
              }, `${label}: voucher input attributes`);
            }
            if (pageName === 'status') {
              assert.ok(metrics.who.some((value) => value.includes('1234567890')), `${label}: status username`);
            }
          } finally {
            await context.close();
          }
        }
      });
    }
  });
}

test('login: QR hash auto-submits a CHAP MD5 response', async () => {
  const { context, page, posts } = await open(browser, `${server.base}/themes/obsidian-pro/login.html#v=1234567890`, { base: server.base });
  try {
    await page.waitForTimeout(500);
    const request = posts.find((candidate) => candidate.url.endsWith('/login'));
    assert.ok(request, 'no POST request was made');
    const params = new URLSearchParams(request.data);
    const expected = createHash('md5').update('chapid123' + '1234567890' + 'challenge456').digest('hex');
    assert.equal(params.get('username'), '1234567890');
    assert.equal(params.get('password'), expected);
    assert.equal(await page.evaluate(() => location.hash), '', 'QR code must be removed from the URL');
  } finally {
    await context.close();
  }
});

test('login: invalid QR code is rejected locally with a clear message', async () => {
  const { context, page } = await open(browser, `${server.base}/themes/ocean-pulse/login.html#v=abc`, { base: server.base });
  try {
    await page.waitForTimeout(300);
    assert.equal(await page.locator('#clientErrorBanner').isVisible(), true);
    assert.match((await page.locator('#clientErrorMsg').textContent()) || '', /قصير/);
  } finally {
    await context.close();
  }
});

test('login: PAP fallback is used only when CHAP values are absent', async () => {
  const { context, page } = await open(browser, `${server.base}/themes/luxury-gold/login.html?nochap=1`, { base: server.base });
  try {
    await page.fill('#voucherCode', '1234567890');
    const requestPromise = page.waitForRequest(
      (candidate) => candidate.method() === 'POST' && candidate.url().endsWith('/login'),
      { timeout: 8000 },
    );
    await page.click('#btnSubmit');
    const request = await requestPromise;
    const params = new URLSearchParams(request.postData() || '');
    assert.equal(params.get('username'), '1234567890');
    assert.equal(params.get('password'), '1234567890');
  } finally {
    await context.close();
  }
});

test('login: Arabic-Indic digits are normalized and grouped', async () => {
  const { context, page } = await open(browser, `${server.base}/themes/riyadh-vision/login.html`, { base: server.base });
  try {
    await page.fill('#voucherCode', '١٢٣٤٥٦٧٨٩٠');
    assert.equal(await page.inputValue('#voucherCode'), '1234 5678 90');
    assert.match((await page.textContent('#charCount')) || '', /10/);
  } finally {
    await context.close();
  }
});

test('login: empty and short codes show client-side errors without submitting', async () => {
  const { context, page } = await open(browser, `${server.base}/themes/apple-clean/login.html`, { base: server.base });
  try {
    let posted = false;
    page.on('request', (request) => {
      if (request.method() === 'POST' && request.url().endsWith('/login')) posted = true;
    });
    await page.click('#btnSubmit');
    assert.equal(await page.locator('#clientErrorBanner').isVisible(), true);
    assert.match((await page.locator('#clientErrorMsg').textContent()) || '', /اكتب رقم الكرت/);
    await page.fill('#voucherCode', '12');
    await page.click('#btnSubmit');
    assert.match((await page.locator('#clientErrorMsg').textContent()) || '', /قصير/);
    assert.equal(posted, false);
  } finally {
    await context.close();
  }
});

test('login: RouterOS error message is displayed and translated', async () => {
  const { context, page } = await open(
    browser,
    `${server.base}/themes/swiss-minimal/login.html?rosError=invalid%20username%20or%20password`,
    { base: server.base },
  );
  try {
    await page.waitForTimeout(100);
    assert.equal(await page.locator('#serverErrorBanner').isVisible(), true);
    const text = (await page.locator('#errorMsgText').textContent()) || '';
    assert.ok(text.trim().length > 0);
    assert.doesNotMatch(text, /\$\(/);
  } finally {
    await context.close();
  }
});

test('login: RouterOS error text cannot inject markup or script', async () => {
  const payload = '<img src=x onerror="window.__xss=1"><script>window.__xss=2</script>';
  const { context, page } = await open(
    browser,
    `${server.base}/themes/obsidian-pro/login.html?rosError=${encodeURIComponent(payload)}`,
    { base: server.base },
  );
  try {
    await page.waitForTimeout(150);
    assert.equal(await page.evaluate(() => window.__xss), undefined);
    assert.equal(await page.locator('#serverErrorBanner img').count(), 0);
    assert.equal(await page.locator('#serverErrorBanner script').count(), 0);
    assert.equal(await page.locator('#serverErrorBanner').isVisible(), true);
    assert.ok(((await page.locator('#errorMsgText').textContent()) || '').includes('<img'));
  } finally {
    await context.close();
  }
});

test('status: unresolved RouterOS values are hidden, not leaked', async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  try {
    const raw = await readFile(path.join(ROOT, 'themes', 'holographic-future', 'status.html'), 'utf8');
    await page.route('**/themes/holographic-future/status.html', (route) => route.fulfill({
      status: 200,
      contentType: 'text/html; charset=utf-8',
      body: raw,
    }));
    await page.goto(`${server.base}/themes/holographic-future/status.html`, { waitUntil: 'load' });
    await page.waitForTimeout(200);
    const leak = await page.evaluate(() => (document.body.innerText.match(/\$\([a-z-]+\)/gi) || []));
    assert.deepEqual(leak, []);
    assert.ok(await page.locator('.is-na').count() >= 5);
  } finally {
    await context.close();
  }
});

test('reduced motion removes long animations on every login page', async () => {
  for (const theme of THEMES) {
    const { context, page } = await open(browser, `${server.base}/themes/${theme}/login.html`, {
      base: server.base,
      reducedMotion: 'reduce',
    });
    try {
      const durations = await page.evaluate(() => {
        const targets = [...document.querySelectorAll('.rise, .panel, .card, .submit, .brand')].slice(0, 6);
        return targets.map((element) => {
          const style = getComputedStyle(element);
          return `${style.animationDuration} / ${style.transitionDuration}`;
        });
      });
      for (const duration of durations) {
        // Parse real seconds instead of regex-matching the string: Chromium
        // reports tiny values as "1e-05s", which contains "5s" but is 0.00001s.
        const seconds = duration
          .split('/')
          .flatMap((part) => part.split(','))
          .map((part) => parseFloat(part))
          .filter((value) => Number.isFinite(value));
        assert.ok(
          seconds.every((value) => value < 2),
          `${theme}: reduced motion still animates (${duration})`,
        );
      }
    } finally {
      await context.close();
    }
  }
});

test('root pages, gallery and live iframes load without errors', async () => {
  for (const pageName of ['login', 'status', 'alogin', 'logout']) {
    const { context, page, errors, failed } = await open(browser, `${server.base}/${pageName}.html`, { base: server.base });
    try {
      await page.evaluate(() => document.fonts.ready);
      assert.deepEqual(errors, [], `${pageName}.html: console errors`);
      assert.deepEqual(failed, [], `${pageName}.html: failed requests`);
      assert.equal(await page.locator('h1').count(), 1);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    } finally {
      await context.close();
    }
  }

  const { context, page, errors } = await open(browser, `${server.base}/gallery.html`, {
    base: server.base,
    viewport: { width: 1280, height: 900 },
  });
  try {
    assert.equal(await page.locator('iframe').count(), THEMES.length);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    assert.deepEqual(errors.filter((error) => !/favicon/i.test(error)), []);
    const sources = await page.locator('iframe').evaluateAll((frames) => frames.map((frame) => frame.getAttribute('src')));
    assert.deepEqual(sources.sort(), THEMES.map((theme) => `themes/${theme}/login.html`).sort());
  } finally {
    await context.close();
  }
});

test('index.html redirects to login.html', async () => {
  const { context, page } = await open(browser, `${server.base}/index.html`, { base: server.base });
  try {
    await page.waitForURL(/\/login\.html$/, { timeout: 5000 });
    assert.match(page.url(), /\/login\.html$/);
  } finally {
    await context.close();
  }
});
