#!/usr/bin/env node
// Builds the static GitHub Pages demo in _site/.
//
// The portal pages are copied and their RouterOS placeholders are replaced with
// clearly fake demo values. Forms are intercepted by a small demo script so a
// visitor can explore the UI without a router. Nothing here is used by the
// production hotspot pages.
import { cp, mkdir, readFile, writeFile, rm, lstat, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEV_CREDIT_CSS,
  DEV_WHATSAPP_HTML,
  DEV_SITE,
  DEV_GITHUB,
  DEV_WHATSAPP,
  DEV_TELEGRAM,
  devCreditHTML
} from './theme-kit/base.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_site');
const DEMO_BASE_URL = 'https://zeiad6.github.io/login-wifi-page/';
const DEMO_LAST_MOD = '2026-11-27';

const PAGES = ['login', 'status', 'alogin', 'logout'];
const PAGE_LABELS = {
  login: 'تسجيل الدخول',
  status: 'الحالة',
  alogin: 'بعد الاتصال',
  logout: 'الخروج'
};
const PAGE_PRIORITY = { login: '0.8', status: '0.6', alogin: '0.5', logout: '0.4' };

const THEMES = [
  { id: 'oled-matrix', ar: 'طرفية OLED', en: 'OLED Matrix', desc: 'أسود مطلق، نافذة طرفية، ومطر أرقام عربية خافت.' },
  { id: 'cyberpunk', ar: 'نيون سيبراني', en: 'Cyberpunk Neon', desc: 'أفق نيون، شمس مخططة، وأرضية شبكية متحركة.' },
  { id: 'swiss-minimal', ar: 'سويسري', en: 'Swiss Minimal', desc: 'ورق فاتح، حبر أسود، وشبكة صارمة بلا زخرفة.' },
  { id: 'aurora-glass', ar: 'زجاج الشفق', en: 'Aurora Glass', desc: 'شفق قطبي متحرك خلف لوحة زجاجية متجمدة.' },
  { id: 'neo-brutalist', ar: 'نيو-بروتالي', en: 'Neo-Brutalist', desc: 'أصفر صارخ، حدود سوداء عريضة، وظلال صلبة.' },
  { id: 'luxury-gold', ar: 'شامبانيا فاخر', en: 'Luxury Champagne', desc: 'عاجي وذهب مسطح بخط نسخ وقائمة أسعار فندقية.' },
  { id: 'spatial-glass', ar: 'زجاج مكاني', en: 'Spatial Glass', desc: 'زجاج عميق ولوحة تميل مع المؤشر وشريط Dock.' },
  { id: 'nordic-studio', ar: 'استوديو نوردي', en: 'Nordic Studio', desc: 'بازلت داكن ولمسة برتقالية وعنوان معماري كبير.' },
  { id: 'obsidian-pro', ar: 'أوبسيديان برو', en: 'Obsidian Pro', desc: 'أسود عميق وذهبي شمبانيا وإطار مزدوج فاخر.' },
  { id: 'ocean-pulse', ar: 'نبض المحيط', en: 'Ocean Pulse', desc: 'كحلي وفيروزي وأمواج متحركة وبطاقة زجاجية.' },
  { id: 'riyadh-vision', ar: 'رؤية الرياض', en: 'Riyadh Vision', desc: 'رمال وزمردي وأقواس معمارية عربية معاصرة.' },
  { id: 'apple-clean', ar: 'كليك كونكت', en: 'Apple Clean Connect', desc: 'أبيض هادئ ومساحات مفتوحة وحقل كبير وزر واحد.' },
  { id: 'holographic-future', ar: 'هولوغرافيك فيوتشر', en: 'Holographic Future', desc: 'بنفسجي كهربائي وشبكة ضوئية وبطاقة هولوغرافية.' }
];

const DEMO_SUBS = new Map([
  ['$(link-login)', 'login.html'],
  ['$(link-login-only)', '#demo-login'],
  ['$(link-orig)', 'https://example.com/'],
  ['$(link-redirect)', 'status.html'],
  ['$(link-status)', 'status.html'],
  ['$(link-logout)', 'logout.html'],
  ['$(username)', 'DEMO-1234'],
  ['$(session-time-left)', '45m'],
  ['$(uptime)', '1h 15m'],
  ['$(bytes-out-nice)', '120.5 MiB'],
  ['$(bytes-in-nice)', '12.1 MiB'],
  ['$(ip)', '10.5.50.42'],
  ['$(mac)', 'AA:BB:CC:DD:EE:FF'],
  ['$(interface-name)', 'eb-hotspot'],
  ['$(chap-id)', 'demo-chap-id'],
  ['$(chap-challenge)', 'demo-challenge'],
  ['$(error)', '']
]);

const substitute = (html) => html.replace(/\$\(([a-z0-9-]+)\)/g, (_match, key) => DEMO_SUBS.get(`$(${key})`) ?? '');

const escapeHTML = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeAttr = (value) => escapeHTML(value).replace(/"/g, '&quot;');

function socialMeta({ url, title, description, image, imageAlt, type = 'website' }) {
  return `<link rel="canonical" href="${escapeAttr(url)}">
<meta property="og:type" content="${escapeAttr(type)}">
<meta property="og:site_name" content="El Basha Net — الباشا نت">
<meta property="og:title" content="${escapeAttr(title)}">
<meta property="og:description" content="${escapeAttr(description)}">
<meta property="og:url" content="${escapeAttr(url)}">
<meta property="og:image" content="${escapeAttr(image)}">
<meta property="og:image:alt" content="${escapeAttr(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeAttr(title)}">
<meta name="twitter:description" content="${escapeAttr(description)}">
<meta name="twitter:image" content="${escapeAttr(image)}">
<meta name="twitter:image:alt" content="${escapeAttr(imageAlt)}">`;
}

// Canonical, Open Graph and Twitter tags are injected into the generated demo
// copies only. Source theme pages stay untouched and offline-first.
function withSocialMeta(html, meta) {
  let out = html.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\s*/gi, '');
  if (!/<meta\s+name=["']description["']/i.test(out)) {
    out = out.replace('</head>', `<meta name="description" content="${escapeAttr(meta.description)}">\n</head>`);
  }
  return out.replace('</head>', `${socialMeta(meta)}\n</head>`);
}

function withTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHTML(title)}</title>`);
}

function themeMeta(theme, page) {
  const title = `${theme.ar} — ${PAGE_LABELS[page]} | الباشا نت`;
  return {
    url: `${DEMO_BASE_URL}themes/${theme.id}/${page}.html`,
    title,
    description: `قالب ${theme.ar} (${theme.en}) لبوابة هوتسبوت عربية RTL على MikroTik RouterOS v7. ${theme.desc} صفحة ${PAGE_LABELS[page]} في نسخة تجريبية ببيانات وهمية.`,
    image: `${DEMO_BASE_URL}previews/${theme.id}.png`,
    imageAlt: `معاينة قالب ${theme.ar} — ${theme.en}`
  };
}

const LANDING_META = {
  url: `${DEMO_BASE_URL}index.html`,
  title: 'الباشا نت — التجربة الحية',
  description: 'تجربة حية لـ 13 قالب هوتسبوت عربي RTL لـ MikroTik RouterOS v7، مع استوديو كروت محلي.',
  image: `${DEMO_BASE_URL}previews/luxury-gold.png`,
  imageAlt: 'معاينة قالب شامبانيا فاخر — Luxury Champagne'
};

const GALLERY_META = {
  url: `${DEMO_BASE_URL}gallery.html`,
  title: 'قوالب الباشا نت',
  description: 'معرض حي لـ 13 قالب هوتسبوت عربي RTL لـ MikroTik RouterOS v7: صفحات الدخول والحالة وما بعد الاتصال والخروج، مع معاينات حقيقية.',
  image: `${DEMO_BASE_URL}previews/luxury-gold.png`,
  imageAlt: 'معاينة قالب شامبانيا فاخر — Luxury Champagne'
};

const VOUCHERS_META = {
  url: `${DEMO_BASE_URL}vouchers/vouchers.html`,
  title: 'استوديو كروت الباشا نت',
  description: 'استوديو كروت محلي لبوابة الباشا نت: توليد أكواد آمنة وطباعة كروت QR دون إنترنت أو اتصال براوتر.',
  image: `${DEMO_BASE_URL}previews/luxury-gold.png`,
  imageAlt: 'معاينة قالب شامبانيا فاخر — Luxury Champagne'
};

const SITEMAP_ENTRIES = [
  { path: 'index.html', changefreq: 'weekly', priority: '1.0' },
  { path: 'gallery.html', changefreq: 'weekly', priority: '0.9' },
  { path: 'vouchers/vouchers.html', changefreq: 'monthly', priority: '0.8' },
  ...THEMES.flatMap((theme) =>
    PAGES.map((page) => ({
      path: `themes/${theme.id}/${page}.html`,
      changefreq: 'monthly',
      priority: PAGE_PRIORITY[page]
    }))
  )
];

function sitemapXML() {
  const urls = SITEMAP_ENTRIES.map((entry) => `  <url>
    <loc>${escapeHTML(`${DEMO_BASE_URL}${entry.path}`)}</loc>
    <lastmod>${DEMO_LAST_MOD}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const ROBOTS_TXT = `# All crawlers, including AI search and training crawlers, are allowed.
User-agent: *
Allow: /

Sitemap: ${DEMO_BASE_URL}sitemap.xml
`;

const DEMO_CSS = `
.eb-demo-banner{position:fixed;inset-inline:0;top:0;z-index:9999;display:flex;align-items:center;justify-content:center;gap:8px;padding:8px 12px;background:linear-gradient(90deg,#0b0a08,#1c1913,#0b0a08);color:#f6f0e4;font:600 12px/1.3 system-ui,Tahoma,sans-serif;text-decoration:none;border-bottom:1px solid rgba(214,171,74,.35);text-align:center}
.eb-demo-banner span{color:#d6ab4a;font-weight:900;letter-spacing:.08em}
.eb-demo-banner b{color:#fff}
body{padding-top:38px!important}
#eb-demo-toast{position:fixed;inset-inline:16px;bottom:84px;z-index:9998;margin:auto;max-width:440px;padding:12px 16px;border-radius:12px;background:#0b0a08;color:#fff;font:600 13px/1.5 system-ui,Tahoma,sans-serif;text-align:center;box-shadow:0 18px 40px -12px rgba(0,0,0,.6);border:1px solid rgba(214,171,74,.4)}
#eb-demo-toast[hidden]{display:none!important}
@media (max-width:520px){.eb-demo-banner{font-size:11px;padding:7px 10px}body{padding-top:34px!important}}
.eb-embedded .eb-demo-banner,.eb-embedded .dev-wa,.eb-embedded .newsbar{display:none!important}
.eb-embedded body{padding-top:0!important}
@media print{.eb-demo-banner,#eb-demo-toast{display:none!important}body{padding-top:0!important}}
`;

const DEMO_BANNER = `<script>if(window.self!==window.top)document.documentElement.classList.add('eb-embedded');</script><a class="eb-demo-banner" href="../../gallery.html"><span>LIVE DEMO</span><b>نسخة تجريبية</b> — البيانات وهمية، والعودة إلى المعرض</a><div id="eb-demo-toast" role="status" aria-live="polite" hidden></div>`;

const DEMO_SCRIPT = `<script>(function(){
  document.addEventListener('submit', function(event){
    var form = event.target;
    if (!form || form.tagName !== 'FORM') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var toast = document.getElementById('eb-demo-toast');
    if (!toast) return;
    toast.textContent = 'هذه نسخة تجريبية: لا يوجد اتصال براوتر. استخدم المعرض لاستكشاف الصفحات.';
    toast.hidden = false;
    clearTimeout(window.__ebDemoTimer);
    window.__ebDemoTimer = setTimeout(function(){ toast.hidden = true; }, 3600);
  }, true);
})();</script>`;

function injectDemo(html, meta) {
  let out = substitute(html);
  // Demo copies are public landing pages, so a source-only noindex must not
  // keep them out of search indexes.
  out = out.replace(/<meta\s+name=["']robots["'][^>]*>\s*/gi, '');
  out = withSocialMeta(out, meta);
  out = out.replace('</head>', `<style>${DEMO_CSS}</style>\n</head>`);
  out = out.replace(/<body([^>]*)>/, `<body$1>${DEMO_BANNER}`);
  out = out.replace('</body>', `${DEMO_SCRIPT}\n</body>`);
  return out;
}

function card(theme, index) {
  return `<article class="theme-card" style="--i:${index}">
  <a class="theme-preview" href="themes/${theme.id}/login.html" aria-label="افتح قالب ${theme.ar}">
    <img src="previews/${theme.id}.webp" alt="معاينة قالب ${theme.ar} — ${theme.en}" loading="lazy" width="390" height="844">
    <span class="theme-open">فتح التجربة</span>
  </a>
  <div class="theme-body">
    <h2>${theme.ar} <span lang="en">${theme.en}</span></h2>
    <p>${theme.desc}</p>
    <nav class="theme-links" aria-label="صفحات قالب ${theme.ar}">
      <a href="themes/${theme.id}/login.html">الدخول</a>
      <a href="themes/${theme.id}/status.html">الحالة</a>
      <a href="themes/${theme.id}/alogin.html">بعد الاتصال</a>
      <a href="themes/${theme.id}/logout.html">الخروج</a>
    </nav>
  </div>
</article>`;
}

function landingHTML() {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="description" content="تجربة حية لـ 13 قالب هوتسبوت عربي RTL لـ MikroTik RouterOS v7، مع استوديو كروت محلي.">
<meta name="theme-color" content="#0b0a08">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data:; font-src 'self'; style-src 'unsafe-inline'; script-src 'none'; connect-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230b0a08'/%3E%3Cpath d='M15 28a24 24 0 0 1 34 0M22 36a14 14 0 0 1 20 0' fill='none' stroke='%23d6ab4a' stroke-width='3' stroke-linecap='round'/%3E%3Ccircle cx='32' cy='45' r='3' fill='%23d6ab4a'/%3E%3C/svg%3E">
<title>الباشا نت — التجربة الحية</title>
<style>
@font-face{font-family:"EB Kufi";src:url(fonts/eb-kufi-400.woff2) format("woff2");font-weight:300 500;font-display:swap}
@font-face{font-family:"EB Kufi";src:url(fonts/eb-kufi-800.woff2) format("woff2");font-weight:600 900;font-display:swap}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#0b0a08;--ink:#f6f0e4;--muted:#b9ad99;--surface:#14120e;--surface-2:#1d1913;--line:#332c21;--accent:#d6ab4a;--accent-2:#f0d9a5;--accent-ink:#171207;--font:"EB Kufi",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;--font-num:ui-monospace,"SF Mono",Menlo,Consolas,monospace;--ease:cubic-bezier(.22,1,.36,1);--radius:22px;--max:1280px}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{font-family:var(--font);background:radial-gradient(70% 45% at 50% 0%,rgba(214,171,74,.16),transparent 65%),var(--bg);color:var(--ink);line-height:1.65;min-height:100vh;padding:clamp(16px,4vw,42px)}
a{color:inherit}
.wrap{max-width:var(--max);margin-inline:auto}
.hero{display:grid;gap:18px;justify-items:center;text-align:center;padding-block:clamp(20px,5vw,64px) clamp(34px,6vw,72px)}
.hero img{width:min(420px,78vw);height:auto}
.kicker{font:800 .72rem/1 var(--font-num);letter-spacing:.28em;color:var(--accent);direction:ltr;text-transform:uppercase}
h1{font-size:clamp(2.3rem,7vw,5.6rem);line-height:1.02;letter-spacing:-.04em;font-weight:900;max-width:15ch}
h1 span{color:var(--accent)}
.lede{max-width:62ch;color:var(--muted);font-size:clamp(1rem,2.2vw,1.2rem)}
.cta{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:6px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 22px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-weight:800;text-decoration:none;transition:transform .2s var(--ease),border-color .2s,background-color .2s}
.btn:hover,.btn:focus-visible{transform:translateY(-2px);border-color:var(--accent)}
.btn.primary{background:linear-gradient(135deg,var(--accent),var(--accent-2));color:var(--accent-ink);border-color:transparent}
.btn.ghost{background:transparent}
.note{font-size:.82rem;color:var(--muted);max-width:70ch}
.section-head{display:flex;align-items:end;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-block:clamp(28px,5vw,56px) 18px;border-top:1px solid var(--line);padding-top:24px}
.section-head h2{font-size:clamp(1.5rem,3.5vw,2.4rem);letter-spacing:-.02em}
.section-head p{color:var(--muted);font-size:.9rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:clamp(16px,2.5vw,28px)}
.theme-card{background:linear-gradient(180deg,var(--surface),#0f0e0b);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;animation:rise .6s var(--ease) both;animation-delay:calc(var(--i) * 45ms);display:flex;flex-direction:column}
.theme-card:hover{border-color:color-mix(in srgb,var(--accent) 55%,var(--line))}
.theme-preview{position:relative;display:block;aspect-ratio:390/560;overflow:hidden;background:#000}
.theme-preview img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;transition:transform .5s var(--ease)}
.theme-card:hover .theme-preview img{transform:scale(1.03)}
.theme-open{position:absolute;inset-inline:12px;bottom:12px;display:flex;align-items:center;justify-content:center;min-height:42px;border-radius:12px;background:rgba(11,10,8,.82);border:1px solid rgba(214,171,74,.4);color:#fff;font-size:.82rem;font-weight:800;backdrop-filter:blur(8px)}
.theme-body{padding:16px 16px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
.theme-body h2{font-size:1.08rem;line-height:1.25}
.theme-body h2 span{display:block;font:700 .7rem/1.4 var(--font-num);letter-spacing:.08em;color:var(--accent);direction:ltr}
.theme-body p{font-size:.85rem;color:var(--muted);flex:1}
.theme-links{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.78rem;font-weight:700}
.theme-links a{text-decoration:underline;text-underline-offset:3px;text-decoration-color:rgba(214,171,74,.5)}
.theme-links a:hover{color:var(--accent)}
.license{margin-top:clamp(34px,6vw,72px);padding:20px;border:1px solid var(--line);border-radius:18px;background:var(--surface);color:var(--muted);font-size:.88rem}
.license b{color:var(--ink)}
.license a{color:var(--accent)}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
${DEV_CREDIT_CSS}
</style>
</head>
<body>
<div class="wrap">
<header class="hero">
  <img src="assets/logo.svg" alt="شعار الباشا نت">
  <p class="kicker">EL BASHA NET · LIVE DEMO</p>
  <h1>13 قالباً عربياً.<br><span>تجربة حية بلا تثبيت.</span></h1>
  <p class="lede">استكشف صفحات الدخول والحالة وما بعد الاتصال والخروج، وجرّب استوديو الكروت. كل الصفحات RTL، مكتفية ذاتياً، وتعمل دون إنترنت. هذه نسخة عرض فقط ولا تتصل براوتر حقيقي.</p>
  <div class="cta">
    <a class="btn primary" href="gallery.html">افتح المعرض الكامل</a>
    <a class="btn" href="vouchers/vouchers.html">استوديو الكروت</a>
    <a class="btn ghost" href="https://github.com/zeiad6/login-wifi-page">GitHub</a>
  </div>
  <p class="note">الدخول الفعلي وCHAP يحتاجان RouterOS. لا تُدخل كلمة سر أو رقم كرت حقيقياً في النسخة المنشورة.</p>
</header>

<div class="section-head">
  <h2>القوالب الثلاثة عشر</h2>
  <p>اضغط أي معاينة لفتح صفحة الدخول، أو استخدم روابط الصفحات الأربع أسفلها.</p>
</div>
<main class="grid">
${THEMES.map(card).join('\n')}
</main>

<section class="license">
  <p><b>الترخيص:</b> El Basha Net License 1.0 — الاستخدام الشخصي والتجاري مسموح مع حفظ حقوق المؤلف وروابط المطور. إعادة بيع القالب/حزمة الثيمات كمنتج مستقل غير مسموحة بدون إذن كتابي. <a href="LICENSE">النص الكامل</a>.</p>
  <p style="margin-top:8px"><b>المطور:</b> <a href="${DEV_SITE}">ZeidexSoft</a> · <a href="${DEV_GITHUB}">GitHub</a> · <a href="${DEV_WHATSAPP}">واتساب</a> · <a href="${DEV_TELEGRAM}">تيليجرام</a></p>
</section>

${devCreditHTML(13)}
</div>
${DEV_WHATSAPP_HTML}
</body>
</html>`;
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
for (const entry of ['themes', 'fonts', 'vouchers', 'previews', 'assets']) {
  await cp(path.join(ROOT, entry), path.join(OUT, entry), { recursive: true });
}
await cp(path.join(ROOT, 'gallery.html'), path.join(OUT, 'gallery.html'));
await cp(path.join(ROOT, 'LICENSE'), path.join(OUT, 'LICENSE'));
await cp(path.join(ROOT, 'llms.txt'), path.join(OUT, 'llms.txt'));
await cp(path.join(ROOT, 'pricing.md'), path.join(OUT, 'pricing.md'));
await writeFile(path.join(OUT, '.nojekyll'), '');
await writeFile(path.join(OUT, 'robots.txt'), ROBOTS_TXT);
await writeFile(path.join(OUT, 'sitemap.xml'), sitemapXML());

// Symlinks are not portable on GitHub Pages; the pages use ../../fonts/ anyway.
for (const theme of THEMES) {
  const link = path.join(OUT, 'themes', theme.id, 'fonts');
  if (existsSync(link) && (await lstat(link)).isSymbolicLink()) await unlink(link);
}

for (const theme of THEMES) {
  for (const page of PAGES) {
    const file = path.join(OUT, 'themes', theme.id, `${page}.html`);
    const html = await readFile(file, 'utf8');
    const meta = themeMeta(theme, page);
    await writeFile(file, injectDemo(withTitle(html, meta.title), meta));
  }
}

// Keep the gallery text untouched: it deliberately shows the literal "$(error)"
// token to explain what visitors see when a RouterOS placeholder is unresolved.
const gallery = await readFile(path.join(OUT, 'gallery.html'), 'utf8');
await writeFile(
  path.join(OUT, 'gallery.html'),
  withSocialMeta(
    gallery
      .replace('</style>', '.demo-back{margin-top:16px;font-size:.85rem}.demo-back a{color:var(--ink)}\n</style>')
      .replace('</footer>', '</footer>\n<p class="demo-back"><a href="index.html">← العودة إلى صفحة التجربة الحية</a></p>'),
    GALLERY_META
  )
);

const vouchersPath = path.join(OUT, 'vouchers', 'vouchers.html');
const vouchers = await readFile(vouchersPath, 'utf8');
await writeFile(vouchersPath, withSocialMeta(vouchers, VOUCHERS_META));

await writeFile(path.join(OUT, 'index.html'), withSocialMeta(landingHTML(), LANDING_META));
console.log(`✓ demo built in ${path.relative(ROOT, OUT)}/ (${THEMES.length} themes, ${SITEMAP_ENTRIES.length} sitemap URLs)`);
