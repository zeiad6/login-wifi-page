#!/usr/bin/env node
// Generates the five 2026 premium themes from the shared accessible page kit.
// Run: node scripts/generate-themes.mjs
// The output is committed so the router can serve it without a build step.
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { THEMES } from './theme-kit/themes.mjs';
import { shell, LOGIN_JS, UI_JS, STATUS_JS, ALOGIN_JS, BACK_JS, esc, devCreditHTML } from './theme-kit/base.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

const PLANS = [
  { name: 'ساعتان', meta: 'رصيد مفتوح بالسرعة الكاملة', price: '100', rate: '' },
  { name: 'يوم كامل', meta: '24 ساعة وتحميل غير محدود', price: '300', rate: '' },
  { name: 'أسبوع', meta: '7 أيام باستقرار مناسب للألعاب', price: '1,000', rate: '≈ 143 ريال لليوم' },
  { name: 'شهر', meta: '30 يوماً متواصلة', price: '3,500', rate: '≈ 117 ريال لليوم' }
];

const POS = [
  { name: 'مركز الباشا نت الرئيسي', address: 'الشارع العام، جوار بنك اليمن والكويت', hours: 'الدوام: 24 ساعة', phone: '777000111' },
  { name: 'سوبرماركت البركة', address: 'جولة الصقر، مقابل الحديقة العامة', hours: 'الدوام: 7 ص – 12 م', phone: '777000222' },
  { name: 'كافيه الأندلس', address: 'شارع الجامعة، عمارة التكنولوجيا', hours: 'الدوام: 8 ص – 2 ص', phone: '777000333' },
  { name: 'صيدلية النور الحديثة', address: 'التقاطع الشرقي، عمارة السلام', hours: 'الدوام: 24 ساعة', phone: '777000444' }
];

const phoneIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
const pinIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>';
const supportIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-3.8-.9L3 21l1.9-5.2a8.4 8.4 0 0 1-.9-3.8 8.4 8.4 0 0 1 8.4-8.4h.5A8.4 8.4 0 0 1 21 11.5z"/></svg>';
const arrowIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const closeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const alertIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 16.5v.01"/></svg>';
const checkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="check-path" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';


function header(t) {
  return `<header class="topbar rise" style="--i:0">
  <a class="brand" href="$(link-login)" aria-label="الباشا نت — صفحة الدخول">${t.logo}<span class="brand-text"><span class="brand-name">الباشا نت</span><span class="brand-sub">${esc(t.brandSub)}</span></span></a>
  <div class="net-pill"><span class="dot" aria-hidden="true"></span><span>الشبكة متاحة</span><span class="net-ms" id="netMs" hidden></span></div>
</header>`;
}

function footer() {
  return `<footer class="foot rise" style="--i:6"><span>الباشا نت · إنترنت لاسلكي بالكروت</span><span>الدعم: <a href="tel:777000000" dir="ltr">777 000 000</a></span></footer>
${devCreditHTML(7)}`;
}

function plans(t) {
  return `<aside class="plans rise" style="--i:4" aria-labelledby="plansTitle">
  <div class="plans-head"><div><h2 id="plansTitle">${esc(t.plansTitle)}</h2><p class="plans-note">${esc(t.plansNote)}</p></div></div>
  <ul class="plan-list">
    ${PLANS.map(p => `<li><button type="button" class="plan" data-open="posModal" aria-label="${esc(p.name)} بسعر ${esc(p.price)} ريال، اعرض نقاط البيع"><span class="plan-main"><span class="plan-name">${esc(p.name)}</span><span class="plan-meta">${esc(p.meta)}</span></span><span class="plan-end"><span class="plan-price">${esc(p.price)}<small>ريال</small></span>${p.rate ? `<span class="plan-rate">${esc(p.rate)}</span>` : ''}</span></button></li>`).join('\n    ')}
  </ul>
</aside>`;
}

function modals() {
  return `<div class="modal" id="posModal" role="dialog" aria-modal="true" aria-labelledby="posTitle" hidden>
  <div class="modal-backdrop" data-close></div>
  <div class="sheet">
    <div class="sheet-head"><h2 id="posTitle">نقاط بيع الكروت</h2><button type="button" class="close" data-close aria-label="إغلاق">${closeIcon}</button></div>
    <input type="search" class="search" id="posSearch" placeholder="ابحث باسم المحل أو الشارع" aria-label="ابحث عن نقطة بيع" autocomplete="off">
    <ul class="pos-list" id="posList">
      ${POS.map(p => `<li class="pos" data-q="${esc((p.name + ' ' + p.address).replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه'))}"><div><h3>${esc(p.name)}</h3><p>${esc(p.address)}</p><p class="hours">${esc(p.hours)}</p></div><a class="call" href="tel:${esc(p.phone)}" aria-label="اتصال بـ ${esc(p.name)}">${phoneIcon}</a></li>`).join('\n      ')}
    </ul>
    <p class="empty" id="posEmpty" hidden>لا توجد نقطة بيع بهذا الاسم. جرّب اسم الشارع.</p>
  </div>
</div>
<div class="modal" id="supportModal" role="dialog" aria-modal="true" aria-labelledby="supportTitle" hidden>
  <div class="modal-backdrop" data-close></div>
  <div class="sheet">
    <div class="sheet-head"><h2 id="supportTitle">الدعم الفني</h2><button type="button" class="close" data-close aria-label="إغلاق">${closeIcon}</button></div>
    <ul class="pos-list"><li class="pos"><div><h3>خدمة العملاء</h3><p>الكروت والباقات والأعطال</p><p class="hours" dir="ltr">777 000 000</p></div><a class="call" href="tel:777000000" aria-label="اتصال بخدمة العملاء">${phoneIcon}</a></li></ul>
    <div class="faq">
      <h3>الكرت لا يعمل؟</h3>
      <ul>
        <li><b>امسح رمز QR</b> على الكرت بالكاميرا. إن لم تفتح الصفحة، اكتب <b dir="ltr">elbasha.net</b> في المتصفح.</li>
        <li><b>اكتب الرقم كما هو</b> بلا حروف زائدة. المسافات تُحذف تلقائياً.</li>
        <li><b>الكرت مستخدم على جهاز آخر:</b> افصل ذلك الجهاز ثم أعد المحاولة.</li>
        <li><b>انتهت الباقة:</b> اشترِ كرتاً جديداً من أقرب نقطة بيع.</li>
      </ul>
    </div>
  </div>
</div>
<form name="sendin" action="$(link-login-only)" method="post" hidden>
  <input type="hidden" name="username">
  <input type="hidden" name="password">
  <input type="hidden" name="dst" value="$(link-orig)">
  <input type="hidden" name="popup" value="true">
</form>`;
}

function loginPage(t) {
  const content = `${header(t)}
<main class="stage" id="main">
  <section class="hero rise" style="--i:1">
    <span class="hero-kicker">${esc(t.kicker)}</span>
    <h1>${esc(t.heroTitle)}</h1>
    <p class="lede">${esc(t.heroText)}</p>
  </section>
  <section class="panel rise" style="--i:2" aria-labelledby="loginTitle">
    <div class="panel-in">
      <h2 id="loginTitle" class="sr-only">تسجيل الدخول برقم الكرت</h2>
      <div class="alert" id="serverErrorBanner" role="alert" hidden>${alertIcon}<textarea id="rosErrorValue" hidden>$(error)</textarea><p id="errorMsgText"></p></div>
      <div class="alert" id="clientErrorBanner" role="alert" hidden>${alertIcon}<p id="clientErrorMsg"></p></div>
      <form id="loginForm" name="login" action="$(link-login-only)" method="post" novalidate>
        <input type="hidden" name="dst" value="$(link-orig)">
        <input type="hidden" name="popup" value="true">
        <label class="field-label" for="voucherCode"><span>رقم الكرت</span><span class="count" id="charCount" aria-live="polite"></span></label>
        <div class="field" id="fieldWrap">
          <input type="text" id="voucherCode" name="username" class="field-input" placeholder="•••• ••••" autocomplete="one-time-code" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="numeric" enterkeyhint="go" maxlength="40" pattern="[0-9A-Za-z_-]{4,32}" aria-required="true" aria-describedby="fieldHint charCount">
          <button type="button" class="paste" id="btnPaste" hidden>لصق</button>
        </div>
        <p class="hint" id="fieldHint">الرقم تحت الطبقة الفضية في ظهر الكرت. تُحذف المسافات تلقائياً.</p>
        <button type="submit" class="submit" id="btnSubmit"><span id="btnSubmitText">${esc(t.loginCta)}</span>${arrowIcon}<span class="spin" aria-hidden="true"></span></button>
        <noscript><p class="hint" role="note">JavaScript مطلوب لإتمام الدخول المشفّر (CHAP). فعّله ثم أعد تحميل الصفحة.</p></noscript>
      </form>
    </div>
  </section>
  <nav class="actions rise" style="--i:3" aria-label="خدمات الشبكة">
    <button type="button" class="action" data-open="posModal">${pinIcon}<span>نقاط البيع</span></button>
    <button type="button" class="action" data-open="supportModal">${supportIcon}<span>الدعم الفني</span></button>
  </nav>
  ${plans(t)}
</main>
${footer()}`;
  return shell({ id: t.id, title: t.title, themeColor: t.themeColor, css: t.css, logo: t.logo, bg: t.bg, content, newsCta: true, scripts: `<script>${LOGIN_JS}\n${UI_JS}</script>\n${modals()}` });
}

function statusPage(t) {
  const content = `${header(t)}
<main class="stage is-solo" id="main">
  <section class="hero rise" style="--i:1">
    <span class="hero-kicker">${esc(t.statusTitle)}</span>
    <h1>${esc(t.statusTitle)}</h1>
    <p class="lede">${esc(t.statusText)}</p>
  </section>
  <section class="panel solo rise" style="--i:2" aria-labelledby="statusHeading">
    <div class="panel-in">
      <h2 id="statusHeading" class="sr-only">تفاصيل الجلسة</h2>
      <p class="lede">الكرت <span class="who" data-ros>$(username)</span> يعمل الآن على هذا الجهاز.</p>
      <dl class="stats" aria-live="polite">
        <div class="stat wide hero"><dt>الوقت المتبقي</dt><dd id="timeLeft" data-ros>$(session-time-left)</dd></div>
        <div class="stat"><dt>مدة الجلسة</dt><dd data-ros>$(uptime)</dd></div>
        <div class="stat"><dt>استهلاك التنزيل</dt><dd data-ros>$(bytes-out-nice)</dd></div>
        <div class="stat"><dt>استهلاك الرفع</dt><dd data-ros>$(bytes-in-nice)</dd></div>
        <div class="stat"><dt>عنوان IP</dt><dd data-ros>$(ip)</dd></div>
        <div class="stat ok"><dt>حالة الخدمة</dt><dd>متصل</dd></div>
      </dl>
      <p class="hint">السرعة محددة من باقة الكرت. تُحدّث الأرقام عند إعادة تحميل الصفحة.</p>
      <button type="button" class="btn-ghost" id="btnRefresh">تحديث الحالة الآن</button>
      <form action="$(link-logout)" name="logout" method="post">
        <input type="hidden" name="erase-cookie" value="on">
        <button type="submit" class="btn-ghost">تسجيل الخروج وفصل الجهاز</button>
      </form>
    </div>
  </section>
</main>
${footer()}`;
  return shell({ id: t.id, title: `${t.statusTitle} | الباشا نت`, themeColor: t.themeColor, css: t.css, logo: t.logo, bg: t.bg, content, bodyClass: 'is-solo', scripts: `<script>${UI_JS}\n${STATUS_JS}</script>` });
}

function aloginPage(t) {
  const content = `${header(t)}
<main class="stage is-solo" id="main">
  <section class="panel solo rise" style="--i:1" aria-labelledby="aloginTitle">
    <div class="panel-in">
      <div class="done-mark" aria-hidden="true">${checkIcon}</div>
      <h1 id="aloginTitle">${esc(t.aloginTitle)}</h1>
      <p class="lede">${esc(t.aloginText)}</p>
      <div class="progress" aria-hidden="true"><i></i></div>
      <a href="$(link-redirect)" id="continueLink" class="submit"><span>المتابعة الآن</span>${arrowIcon}</a>
      <p class="hint" id="autoNote" hidden>الانتقال تلقائياً بعد <b id="autoCount">4</b> ثوانٍ. <button type="button" class="link-btn" id="cancelAuto">إلغاء</button></p>
      <p class="hint"><a href="$(link-status)">عرض الوقت المتبقي والاستهلاك</a></p>
    </div>
  </section>
</main>
${footer()}`;
  return shell({ id: t.id, title: `${t.aloginTitle} | الباشا نت`, themeColor: t.themeColor, css: t.css, logo: t.logo, bg: t.bg, content, bodyClass: 'is-solo', scripts: `<script>${UI_JS}\n${ALOGIN_JS}</script>` });
}

function logoutPage(t) {
  const content = `${header(t)}
<main class="stage is-solo" id="main">
  <section class="panel solo rise" style="--i:1" aria-labelledby="logoutTitle">
    <div class="panel-in">
      <div class="done-mark" aria-hidden="true">${checkIcon}</div>
      <h1 id="logoutTitle">${esc(t.logoutTitle)}</h1>
      <p class="lede">${esc(t.logoutText)} الكرت <span class="who" data-ros>$(username)</span>.</p>
      <dl class="stats">
        <div class="stat"><dt>مدة الجلسة</dt><dd data-ros>$(uptime)</dd></div>
        <div class="stat"><dt>استهلاك التنزيل</dt><dd data-ros>$(bytes-out-nice)</dd></div>
        <div class="stat"><dt>استهلاك الرفع</dt><dd data-ros>$(bytes-in-nice)</dd></div>
        <div class="stat"><dt>حالة الخدمة</dt><dd>غير متصل</dd></div>
      </dl>
      <a href="$(link-login)" class="submit"><span>الدخول مرة أخرى</span>${arrowIcon}</a>
      <button type="button" class="btn-ghost" id="btnBack">العودة</button>
    </div>
  </section>
</main>
${footer()}`;
  return shell({ id: t.id, title: `${t.logoutTitle} | الباشا نت`, themeColor: t.themeColor, css: t.css, logo: t.logo, bg: t.bg, content, bodyClass: 'is-solo', scripts: `<script>${UI_JS}\n${BACK_JS}</script>` });
}

// Screen-reader-only helper used by the generated pages.
const SR_CSS = '.sr-only{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.link-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;padding:8px;background:none;border:0;color:var(--accent);font:inherit;text-decoration:underline;cursor:pointer}';
const PAGES = { 'login.html': loginPage, 'status.html': statusPage, 'alogin.html': aloginPage, 'logout.html': logoutPage };

let changed = 0;
for (const t of THEMES) {
  t.css += SR_CSS;
  const dir = path.join(ROOT, 'themes', t.id);
  await mkdir(dir, { recursive: true });
  for (const [file, build] of Object.entries(PAGES)) {
    const out = build(t);
    const dest = path.join(dir, file);
    let old = null;
    try { old = await readFile(dest, 'utf8'); } catch { /* new */ }
    if (old === out) continue;
    if (CHECK) {
      console.error(`✗ ${path.relative(ROOT, dest)} is out of date; run node scripts/generate-themes.mjs`);
      process.exitCode = 1;
    } else {
      await writeFile(dest, out);
      changed++;
    }
  }
  // Keep the source tree's logo asset in sync for galleries and README embeds.
  await mkdir(path.join(dir, 'assets'), { recursive: true });
  const logoFile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="El Basha Net"><title>El Basha Net — ${esc(t.name)}</title><g color="${t.dark ? '#d8b46a' : '#0f3d33'}">${t.logo.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>\n`;
  const logoDest = path.join(dir, 'assets', 'logo.svg');
  let oldLogo = null;
  try { oldLogo = await readFile(logoDest, 'utf8'); } catch { /* new */ }
  if (oldLogo !== logoFile) {
    if (CHECK) { console.error(`✗ ${path.relative(ROOT, logoDest)} is out of date`); process.exitCode = 1; }
    else { await writeFile(logoDest, logoFile); changed++; }
  }
}
if (!CHECK) console.log(`Generated ${THEMES.length} premium themes (${changed} files changed).`);
