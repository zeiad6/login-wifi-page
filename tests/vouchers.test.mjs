import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { bootServer, launchBrowser } from './helpers.mjs';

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

async function studio(initScript) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 1000 },
    acceptDownloads: true,
    locale: 'ar',
  });
  if (initScript) await context.addInitScript(initScript);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('dialog', (dialog) => dialog.accept());
  await page.goto(`${server.base}/vouchers/vouchers.html`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return { context, page, errors };
}

const status = async (page) => (await page.locator('#status').textContent()) || '';
const sheetCount = (page) => page.locator('#out .sheet').count();
const cardCount = (page) => page.locator('#out .card').count();
const rscLines = async (page) => (await page.inputValue('#rsc')).split('\n').filter(Boolean);

async function generate(page, expected = 63) {
  await page.click('#btnGen');
  if (expected > 0) {
    await page.waitForFunction(
      (count) => document.querySelectorAll('#out .card').length === count,
      expected,
      { timeout: 20000 },
    );
  } else {
    await page.waitForTimeout(300);
  }
}

async function importConfig(page, config, name = 'elbasha-config.json', type = 'application/json') {
  await page.setInputFiles('#importFile', {
    name,
    mimeType: type,
    buffer: Buffer.from(typeof config === 'string' ? config : JSON.stringify(config), 'utf8'),
  });
  await page.waitForTimeout(250);
}

function baseConfig(overrides = {}) {
  return {
    cats: [{ label: 'باقة', speed: '1 ميجا', price: '100', validity: 'يوم', uptime: '1d', profile: 'eb-1M', qty: 21, color: '#8a8f98' }],
    host: 'elbasha.net',
    len: 10,
    showSpeed: true,
    mix: false,
    design: 'classic',
    perSheet: 21,
    pageMargin: 8,
    ...overrides,
  };
}

test('voucher studio loads offline with CSP, local QR library and safe defaults', async () => {
  const { context, page, errors } = await studio();
  try {
    assert.deepEqual(errors, []);
    assert.equal(await page.evaluate(() => typeof window.qrcode), 'function');
    assert.equal(await page.locator('#catRows tr').count(), 3);
    assert.match(await status(page), /^$/);
    assert.equal(await page.locator('#emptyState').isVisible(), true);
    assert.deepEqual(await page.locator('#perSheet option').evaluateAll((options) => options.map((option) => option.value)), ['12', '15', '18', '21']);
    assert.match((await page.textContent('#count')) || '', /63/);
    assert.match((await page.textContent('#count')) || '', /3 صفحة A4/);
  } finally {
    await context.close();
  }
});

test('default generation creates 63 unique cards, 3 A4 sheets, QR codes and RouterOS commands', async () => {
  const { context, page, errors } = await studio();
  try {
    await generate(page);
    assert.deepEqual(errors, []);
    assert.match(await status(page), /تم توليد 63/);
    assert.equal(await sheetCount(page), 3);
    assert.equal(await cardCount(page), 63);
    assert.equal(await page.locator('#out .qr svg').count(), 63);
    assert.equal(await page.locator('#emptyState').isVisible(), false);
    const lines = await rscLines(page);
    assert.equal(lines.length, 63);
    const codes = lines.map((line) => line.match(/name="(\d+)"/)?.[1]).filter(Boolean);
    assert.equal(codes.length, 63);
    assert.equal(new Set(codes).size, 63);
    for (const code of codes) assert.match(code, /^\d{10}$/);
    for (const line of lines) {
      assert.match(line, /^\/ip hotspot user add name="\d+" password="\d+" profile="[A-Za-z0-9_-]+" limit-uptime=(?:1d|3d|1w) comment="eb-batch-\d{4}-\d{2}-\d{2}"$/);
    }
    assert.equal(new Set(lines.map((line) => line.match(/profile="([^"]+)"/)?.[1])).size, 3);
  } finally {
    await context.close();
  }
});

test('generated cards warn before leaving and reset clears the warning', async () => {
  const { context, page, errors } = await studio();
  try {
    const before = await page.evaluate(() => {
      const event = new window.Event('beforeunload', { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    });
    assert.equal(before, false, 'no warning before cards exist');

    await generate(page);
    const after = await page.evaluate(() => {
      const event = new window.Event('beforeunload', { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    });
    assert.equal(after, true, 'generated cards must warn before unload');

    await page.click('#btnReset');
    await page.waitForFunction(() => document.querySelectorAll('#out .card').length === 0);
    const reset = await page.evaluate(() => {
      const event = new window.Event('beforeunload', { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    });
    assert.equal(reset, false, 'reset clears the warning');
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});

test('A4 page counts and margins follow the selected sheet size', async () => {
  const { context, page } = await studio();
  try {
    // Mixed sheets pack all 63 cards, so the page count is ceil(63/per).
    await page.check('#mixSheet');
    for (const [per, sheets] of [[12, 6], [15, 5], [18, 4], [21, 3]]) {
      await page.selectOption('#perSheet', String(per));
      await generate(page);
      assert.equal(await sheetCount(page), sheets, `perSheet=${per}`);
      assert.equal(await cardCount(page), 63);
      assert.match((await page.textContent('#count')) || '', new RegExp(`${sheets} صفحة A4`));
    }
    // Non-mixed mode starts each category on a fresh sheet. The reported count
    // must equal the real DOM sheet count (3 categories x 21 cards / 15).
    await page.uncheck('#mixSheet');
    await page.selectOption('#perSheet', '15');
    await generate(page);
    assert.equal(await sheetCount(page), 6);
    assert.match(await status(page), /6 صفحة A4/);
    assert.match((await page.textContent('#count')) || '', /6 صفحة A4/);
    await page.fill('#pageMargin', '10');
    await page.dispatchEvent('#pageMargin', 'input');
    assert.match(await page.locator('#pageStyle').textContent(), /margin:10mm/);
    await page.fill('#pageMargin', '99');
    await page.dispatchEvent('#pageMargin', 'input');
    assert.match(await page.locator('#pageStyle').textContent(), /margin:20mm/);
  } finally {
    await context.close();
  }
});

test('Arabic-Indic digits work for code length and quantities', async () => {
  const { context, page } = await studio();
  try {
    await page.fill('#genLen', '١٢');
    await page.dispatchEvent('#genLen', 'input');
    const qty = page.locator('#catRows tr').first().locator('td.qty input');
    await qty.fill('١٢');
    await qty.dispatchEvent('input');
    assert.equal(await qty.inputValue(), '12');
    await generate(page, 54);
    const lines = await rscLines(page);
    assert.equal(lines.length, 12 + 21 + 21);
    for (const code of lines.map((line) => line.match(/name="(\d+)"/)?.[1])) assert.match(code, /^\d{12}$/);
  } finally {
    await context.close();
  }
});

test('uptime validation rejects zero and out-of-order units, accepts canonical durations', async () => {
  const { context, page } = await studio();
  try {
    await importConfig(page, baseConfig({ cats: [{ ...baseConfig().cats[0], uptime: '2h1d', qty: 1 }] }));
    await generate(page, 0);
    assert.match(await status(page), /مدة الاستخدام/);
    assert.equal(await rscLines(page).then((lines) => lines.length), 0);

    await importConfig(page, baseConfig({ cats: [{ ...baseConfig().cats[0], uptime: '0s', qty: 1 }] }));
    await generate(page, 0);
    assert.match(await status(page), /مدة الاستخدام/);

    await importConfig(page, baseConfig({ cats: [{ ...baseConfig().cats[0], uptime: '1d2h', qty: 1 }] }));
    await generate(page, 1);
    const lines = await rscLines(page);
    assert.equal(lines.length, 1);
    assert.match(lines[0], /limit-uptime=1d2h/);
  } finally {
    await context.close();
  }
});

test('imported HTML, CSS and RouterOS injection payloads are neutralized', async () => {
  const { context, page, errors } = await studio();
  try {
    await importConfig(page, baseConfig({
      host: 'http://evil.example/<script>',
      design: '"><script>window.__xss=3</script>',
      cats: [{
        label: '<img src=x onerror="window.__xss=1">',
        speed: '</style><script>window.__xss=2</script>',
        price: '" onmouseover="window.__xss=4"',
        validity: '</div><svg onload="window.__xss=5">',
        uptime: '1d',
        profile: 'eb-safe',
        qty: 2,
        color: '#fff;}</style><script>window.__xss=6</script>',
      }],
    }));
    assert.equal(await page.inputValue('#host'), 'elbasha.net');
    await generate(page, 2);
    assert.deepEqual(errors, []);
    assert.equal(await page.evaluate(() => window.__xss), undefined);
    assert.equal(await page.locator('#out img').count(), 0);
    assert.equal(await page.locator('#out script').count(), 0);
    assert.equal(await page.locator('#out svg').count() > 0, true);
    const html = await page.locator('#out').innerHTML();
    assert.ok(html.includes('&lt;img'));
    assert.ok(!html.includes('<img'));
    assert.ok(!html.includes('evil.example'));
    assert.ok(!html.includes('<script'));
    // innerHTML serialization leaves quotes unescaped inside text nodes, so the
    // real proof is that no element gained an event-handler attribute.
    assert.equal(await page.locator('#out [onerror], #out [onmouseover], #out [onload]').count(), 0);
    assert.match(html, /--a:#b8892c/);
    const lines = await rscLines(page);
    assert.equal(lines.length, 2);
    for (const line of lines) assert.match(line, /profile="eb-safe"/);
    assert.ok(!lines.join('\n').includes('system reboot'));
  } finally {
    await context.close();
  }
});

test('profile allow-list blocks RouterOS command injection before generation', async () => {
  const { context, page } = await studio();
  try {
    await importConfig(page, baseConfig({
      cats: [{ ...baseConfig().cats[0], profile: 'x" ; /system reboot', qty: 1 }],
    }));
    await generate(page, 0);
    assert.match(await status(page), /بروفايل/);
    assert.equal((await rscLines(page)).length, 0);
  } finally {
    await context.close();
  }
});

test('import rejects oversized, malformed, wrong-schema and over-limit files', async () => {
  const { context, page } = await studio();
  try {
    const before = await page.locator('#catRows tr').count();

    await importConfig(page, 'x'.repeat(512 * 1024 + 1));
    assert.match(await status(page), /512KB/);
    assert.equal(await page.locator('#catRows tr').count(), before);

    await importConfig(page, '{not json');
    assert.match(await status(page), /غير صالح/);

    await importConfig(page, { cats: [] });
    assert.match(await status(page), /cats/);

    await importConfig(page, { cats: Array.from({ length: 51 }, () => baseConfig().cats[0]) });
    assert.match(await status(page), /50/);

    await importConfig(page, {
      cats: Array.from({ length: 6 }, () => ({ ...baseConfig().cats[0], qty: 2000 })),
    });
    assert.match(await status(page), /10000/);

    await importConfig(page, baseConfig(), 'config.txt', 'text/plain');
    assert.match(await status(page), /JSON/);

    await importConfig(page, baseConfig({ cats: [{ ...baseConfig().cats[0], qty: 21 }, { ...baseConfig().cats[0], qty: 0 }] }));
    assert.match(await status(page), /تم استيراد/);
    assert.equal(await page.locator('#catRows tr').count(), 2);
  } finally {
    await context.close();
  }
});

test('corrupt or blocked localStorage never breaks the studio', async () => {
  const corrupt = await studio(() => {
    localStorage.setItem('elbasha-vouchers-v5', '{broken');
    localStorage.setItem('elbasha-voucher-presets-v1', '{broken');
  });
  try {
    assert.deepEqual(corrupt.errors, []);
    assert.equal(await corrupt.page.locator('#catRows tr').count(), 3);
    assert.match(await status(corrupt.page), /تالفة/);
  } finally {
    await corrupt.context.close();
  }

  const blocked = await studio(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('storage blocked');
      },
    });
  });
  try {
    assert.deepEqual(blocked.errors, []);
    assert.equal(await blocked.page.locator('#catRows tr').count(), 3);
    await generate(blocked.page);
    assert.equal(await cardCount(blocked.page), 63);
  } finally {
    await blocked.context.close();
  }
});

test('presets can be saved, loaded and deleted; the 20-preset limit is enforced', async () => {
  const { context, page } = await studio();
  try {
    await page.fill('#presetName', 'حملة رمضان');
    await page.click('#btnPresetSave');
    assert.match(await status(page), /تم حفظ/);
    assert.equal(await page.locator('#presetSel option').count(), 2);
    await page.fill('#host', 'other.example');
    await page.dispatchEvent('#host', 'input');
    await page.selectOption('#presetSel', 'حملة رمضان');
    await page.click('#btnPresetLoad');
    assert.equal(await page.inputValue('#host'), 'elbasha.net');
    await page.click('#btnPresetDelete');
    assert.equal(await page.locator('#presetSel option').count(), 1);

    for (let index = 1; index <= 20; index++) {
      await page.fill('#presetName', `preset-${index}`);
      await page.click('#btnPresetSave');
    }
    assert.equal(await page.locator('#presetSel option').count(), 21);
    await page.fill('#presetName', 'preset-21');
    await page.click('#btnPresetSave');
    assert.match(await status(page), /20/);
    assert.equal(await page.locator('#presetSel option').count(), 21);
  } finally {
    await context.close();
  }
});

test('oversized preset storage is rejected instead of exceeding the quota', async () => {
  const hugeCat = {
    label: 'ب'.repeat(40),
    speed: 'س'.repeat(40),
    price: 'ع'.repeat(40),
    validity: 'ص'.repeat(40),
    uptime: '1d',
    profile: 'eb-x',
    qty: 0,
    color: '#123456',
  };
  const huge = {};
  // 19 presets stay below MAX_PRESETS, so the write must be rejected by the
  // byte limit rather than by the count limit.
  for (let index = 0; index < 19; index++) {
    huge[`preset-${index}`] = baseConfig({ cats: Array.from({ length: 50 }, () => ({ ...hugeCat })) });
  }
  const second = await studio();
  try {
    await second.page.evaluate((payload) => localStorage.setItem('elbasha-voucher-presets-v1', JSON.stringify(payload)), huge);
    await importConfig(second.page, baseConfig({ cats: Array.from({ length: 50 }, () => ({ ...hugeCat, qty: 0 })) }));
    await second.page.fill('#presetName', 'new');
    await second.page.click('#btnPresetSave');
    assert.match(await status(second.page), /حجم الإعدادات/);
  } finally {
    await second.context.close();
  }
});

test('QR failure falls back to a visible placeholder without failing generation', async () => {
  const { context, page, errors } = await studio();
  try {
    await page.evaluate(() => { window.qrcode = null; });
    await generate(page);
    assert.deepEqual(errors, []);
    assert.match(await status(page), /تم توليد 63/);
    assert.equal(await cardCount(page), 63);
    assert.equal(await page.locator('#out .qr .na').count(), 63);
  } finally {
    await context.close();
  }
});

test('print readiness waits for fonts and print-current guards empty output', async () => {
  const { context, page } = await studio();
  try {
    await page.evaluate(() => {
      window.__printed = 0;
      window.print = () => { window.__printed += 1; };
    });
    await page.click('#btnPrint');
    assert.match(await status(page), /ولّد الكروت أولاً/);
    assert.equal(await page.evaluate(() => window.__printed), 0);

    await page.click('#btnGenPrint');
    await page.waitForFunction(() => window.__printed === 1, null, { timeout: 5000 });
    assert.equal(await page.evaluate(() => window.__printed), 1);
    assert.equal(await sheetCount(page), 3);

    await page.click('#btnPrint');
    await page.waitForFunction(() => window.__printed === 2, null, { timeout: 5000 });
  } finally {
    await context.close();
  }
});

test('batch render limit and invalid host fail clearly without building DOM', async () => {
  const { context, page } = await studio();
  try {
    const quantities = page.locator('#catRows td.qty input');
    await quantities.nth(0).fill('2000');
    await quantities.nth(0).dispatchEvent('input');
    await quantities.nth(1).fill('2000');
    await quantities.nth(1).dispatchEvent('input');
    await generate(page, 0);
    assert.match(await status(page), /2000/);
    assert.equal(await cardCount(page), 0);

    await page.fill('#host', 'http://evil.example/path');
    await page.dispatchEvent('#host', 'input');
    await generate(page, 0);
    assert.match(await status(page), /عنوان الهوتسبوت/);
    assert.equal(await cardCount(page), 0);
  } finally {
    await context.close();
  }
});

test('preview, export, reset and mixed-sheet mode work', async () => {
  const { context, page } = await studio();
  try {
    await page.click('#btnPreview');
    assert.equal(await page.locator('#previewWrap').isVisible(), true);
    assert.equal(await page.locator('#preview .preview-card').count(), 3);
    assert.equal(await page.locator('#preview .qr svg').count(), 3);

    const downloadPromise = page.waitForEvent('download');
    await page.click('#btnExport');
    const download = await downloadPromise;
    assert.match(download.suggestedFilename(), /^elbasha-vouchers-\d{4}-\d{2}-\d{2}\.json$/);
    const stream = await download.createReadStream();
    let exported = '';
    for await (const chunk of stream) exported += chunk;
    const parsed = JSON.parse(exported);
    assert.equal(parsed.cats.length, 3);
    assert.equal(parsed.host, 'elbasha.net');

    await page.check('#mixSheet');
    await generate(page);
    assert.equal(await sheetCount(page), 3);
    const firstSheet = await page.locator('#out .sheet').first().textContent();
    for (const label of ['باقة 1M', 'باقة 2M', 'باقة 4M']) assert.ok(firstSheet.includes(label), `mixed sheet missing ${label}`);

    await page.fill('#host', 'changed.example');
    await page.dispatchEvent('#host', 'input');
    await page.click('#btnReset');
    assert.equal(await page.inputValue('#host'), 'elbasha.net');
    assert.equal(await page.locator('#emptyState').isVisible(), true);
    assert.equal(await cardCount(page), 0);
  } finally {
    await context.close();
  }
});

test('code length boundaries 8 and 16 are honored', async () => {
  const { context, page } = await studio();
  try {
    for (const length of ['8', '16']) {
      await page.fill('#genLen', length);
      await page.dispatchEvent('#genLen', 'input');
      await generate(page);
      const lines = await rscLines(page);
      assert.equal(lines.length, 63);
      for (const code of lines.map((line) => line.match(/name="(\d+)"/)?.[1])) {
        assert.equal(code.length, Number(length));
      }
    }
  } finally {
    await context.close();
  }
});
