// Shared, dependency-free page kit for the El Basha Net hotspot themes.
// Everything is inlined so a page works before the client has internet access.
// RouterOS placeholders such as $(chap-id) are kept verbatim.

export const CSP = "default-src 'none'; img-src 'self' data:; font-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; script-src-attr 'none'; connect-src 'self'; form-action 'self'; base-uri 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'";
const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230b0a08'/%3E%3Cpath d='M15 28a24 24 0 0 1 34 0M22 36a14 14 0 0 1 20 0' fill='none' stroke='%23d6ab4a' stroke-width='3' stroke-linecap='round'/%3E%3Ccircle cx='32' cy='45' r='3' fill='%23d6ab4a'/%3E%3C/svg%3E";

export const FONTS = `
@font-face{font-family:"EB Kufi";src:url(../../fonts/eb-kufi-400.woff2) format("woff2");font-weight:300 500;font-display:swap}
@font-face{font-family:"EB Kufi";src:url(../../fonts/eb-kufi-600.woff2) format("woff2");font-weight:600 700;font-display:swap}
@font-face{font-family:"EB Kufi";src:url(../../fonts/eb-kufi-800.woff2) format("woff2");font-weight:800 900;font-display:swap}
@font-face{font-family:"EB Naskh";src:url(../../fonts/eb-naskh-400.woff2) format("woff2");font-weight:300 500;font-display:swap}
@font-face{font-family:"EB Naskh";src:url(../../fonts/eb-naskh-700.woff2) format("woff2");font-weight:600 900;font-display:swap}`;

// Developer identity and contact links. Keep these in one place so every
// generated page and the hand-maintained themes stay consistent.
export const DEV_SITE = 'https://zeidexlink.zeidexsoft.com/zeidex';
export const DEV_GITHUB = 'https://github.com/zeiad6';
export const DEV_WHATSAPP = 'https://wa.me/message/RKVSFWSR5GI2A1';
export const DEV_TELEGRAM = 'https://t.me/Zeidexlink_bot';

const WA_PATH = 'M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.2-.2.2-.3.3-.5.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z';
const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WA_PATH}"/></svg>`;

export const DEV_CREDIT_CSS = `
/* == Developer credit v2 == */
.dev-credit-v2{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:16px;padding:13px 14px 13px 18px;border:1px solid color-mix(in srgb,var(--accent,#d6ab4a) 26%,transparent);border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--accent,#d6ab4a) 10%,transparent),transparent 55%),color-mix(in srgb,var(--surface,#fff) 78%,transparent);box-shadow:0 18px 42px -32px rgba(0,0,0,.7);overflow:hidden}
.dev-credit-v2::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;width:3px;background:linear-gradient(180deg,var(--accent,#d6ab4a),var(--accent-2,var(--accent,#d6ab4a)))}
.dev-brand{display:flex;align-items:center;gap:11px;min-width:0;flex:1 1 230px;text-decoration:none;color:inherit}
.dev-avatar{width:46px;height:46px;flex:none;border-radius:14px;display:grid;place-items:center;background:linear-gradient(135deg,var(--accent,#d6ab4a),var(--accent-2,var(--accent,#d6ab4a)));color:var(--accent-ink,#111);font:900 1.3rem/1 var(--font-num,ui-monospace,monospace);letter-spacing:-.08em;box-shadow:0 8px 18px -10px color-mix(in srgb,var(--accent,#d6ab4a) 70%,transparent)}
.dev-meta{display:flex;flex-direction:column;min-width:0;line-height:1.25}
.dev-meta small{font-size:.68rem;font-weight:700;letter-spacing:.08em;color:var(--muted,#777)}
.dev-meta strong{font-size:.94rem;font-weight:800;color:var(--ink,#111);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dev-meta em{font-style:normal;font-family:var(--font-num,ui-monospace,monospace);font-size:.68rem;font-weight:700;letter-spacing:.08em;color:var(--accent,#d6ab4a);direction:ltr;unicode-bidi:isolate}
.dev-links{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dev-links a{width:40px;height:40px;display:grid;place-items:center;border-radius:11px;color:var(--muted,#777);border:1px solid color-mix(in srgb,var(--accent,#d6ab4a) 22%,transparent);background:color-mix(in srgb,var(--surface-2,#f5f5f5) 60%,transparent);transition:transform .2s var(--ease,ease),color .2s,border-color .2s,background-color .2s}
.dev-links a:hover,.dev-links a:focus-visible{color:var(--ink,#111);border-color:var(--accent,#d6ab4a);background:color-mix(in srgb,var(--accent,#d6ab4a) 13%,transparent);transform:translateY(-2px)}
.dev-links svg{width:18px;height:18px}
.dev-links a.is-wa{color:#25d366;border-color:rgba(37,211,102,.35);background:rgba(37,211,102,.09)}
.dev-wa{position:fixed;inset-inline-start:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));z-index:90;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#31e475,#128c4a);color:#fff;text-decoration:none;box-shadow:0 14px 30px -8px rgba(18,140,74,.7),inset 0 1px 0 rgba(255,255,255,.28);transition:transform .2s var(--ease,ease),box-shadow .2s}
.dev-wa:hover,.dev-wa:focus-visible{transform:translateY(-3px) scale(1.04);box-shadow:0 18px 36px -8px rgba(18,140,74,.8),inset 0 1px 0 rgba(255,255,255,.28)}
.dev-wa::before{content:"";position:absolute;inset:-5px;border-radius:inherit;border:1px solid rgba(37,211,102,.5);animation:dev-wa-pulse 2.8s ease-out infinite}
.dev-wa svg{width:29px;height:29px;position:relative;z-index:1}
.dev-wa-tip{position:absolute;inset-inline-start:calc(100% + 10px);top:50%;transform:translateY(-50%) translateX(-4px);white-space:nowrap;background:var(--ink,#111);color:var(--bg,#fff);font-size:.72rem;font-weight:700;padding:7px 10px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.dev-wa:hover .dev-wa-tip,.dev-wa:focus-visible .dev-wa-tip{opacity:1;transform:translateY(-50%)}
@keyframes dev-wa-pulse{0%{transform:scale(.88);opacity:.8}70%{transform:scale(1.35);opacity:0}100%{opacity:0}}
@media (max-width:560px){.dev-credit-v2{padding:12px}.dev-links a{width:38px;height:38px}.dev-wa{width:50px;height:50px}.dev-wa-tip{display:none}body{padding-bottom:calc(64px + env(safe-area-inset-bottom))}}
@media (prefers-reduced-motion:reduce){.dev-wa::before{animation:none}.dev-links a,.dev-wa{transition:none}}
@media print{.dev-credit-v2,.dev-wa{display:none!important}}
/* == /Developer credit v2 == */
`;

export function devCreditHTML(index = 5) {
  return `<div class="dev-credit-v2 rise" style="--i:${index}" role="group" aria-label="معلومات المطور">
  <a class="dev-brand" href="${DEV_SITE}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" aria-label="موقع ZeidexSoft">
    <span class="dev-avatar" aria-hidden="true">Z</span>
    <span class="dev-meta"><small>تم التطوير بواسطة</small><strong>ZEIDEXSOFT</strong><em>DIGITAL SOLUTIONS</em></span>
  </a>
  <nav class="dev-links" aria-label="روابط المطور">
    <a href="${DEV_SITE}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" aria-label="موقع المطور" title="موقع المطور"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg></a>
    <a href="${DEV_GITHUB}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.9 10.9c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg></a>
    <a class="is-wa" href="${DEV_WHATSAPP}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" aria-label="واتساب المطور" title="واتساب المطور">${WA_ICON}</a>
    <a href="${DEV_TELEGRAM}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" aria-label="تيليجرام" title="تيليجرام"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.6 20c-.2 1.1-.9 1.4-1.8.9l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-4.9 9-8.1c.4-.3-.1-.5-.6-.2L6.1 13.3 1.3 11.8c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg></a>
  </nav>
</div>`;
}

export const DEV_WHATSAPP_HTML = `<a class="dev-wa" href="${DEV_WHATSAPP}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" aria-label="تواصل مع المطور على واتساب" title="تواصل مع المطور على واتساب">${WA_ICON}<span class="dev-wa-tip">تواصل مع المطور</span></a>`;

// Network news ticker. It is intentionally dependency-free and self-contained
// so every theme can use it without adding a request or a second stylesheet.
const NEWS_ITEMS = [
  'شبكة الباشا نت — إنترنت لاسلكي بالكروت',
  'باقات تبدأ من <b>100 ريال</b>',
  'الدعم الفني <b dir="ltr">777 000 000</b>',
  'لا تشارك رقم كرتك مع الآخرين',
  'اشترِ كرتك من أقرب نقطة بيع',
  'الكرت يعمل على جهاز واحد حتى نهاية الباقة'
];
const TICKET_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9a2 2 0 0 0 0 6v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a2 2 0 0 1 0-6V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M13 5v2M13 11v2M13 17v2"/></svg>';
const PAUSE_ICON = '<svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
const PLAY_ICON = '<svg class="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

export const NEWS_TICKER_CSS = `
/* == Network news ticker == */
:root{--newsbar-h:48px}
html{scroll-padding-top:calc(var(--newsbar-h) + 14px)}
.newsbar{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:9px;min-height:var(--newsbar-h);padding:0 max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));background:var(--surface-solid,var(--surface,#fff));background:color-mix(in srgb,var(--surface-solid,var(--surface,#fff)) 88%,transparent);color:var(--ink,#111);border-bottom:1px solid var(--accent,#d6ab4a);border-bottom-color:color-mix(in srgb,var(--accent,#d6ab4a) 30%,transparent);box-shadow:0 12px 34px -28px rgba(0,0,0,.65);backdrop-filter:blur(18px) saturate(1.25);-webkit-backdrop-filter:blur(18px) saturate(1.25);isolation:isolate}
.newsbar::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--accent,#d6ab4a) 9%,transparent) 50%,transparent);pointer-events:none}
.newsbar::after{content:"";position:absolute;inset-inline:0;bottom:-1px;height:1px;background:linear-gradient(90deg,transparent,var(--accent,#d6ab4a),transparent);opacity:.6;pointer-events:none}
.newsbar-label{display:inline-flex;align-items:center;gap:7px;flex:none;padding:5px 9px;border-radius:7px;background:var(--accent,#d6ab4a);color:var(--accent-ink,#111);font-size:.68rem;font-weight:900;letter-spacing:.03em;white-space:nowrap;box-shadow:0 5px 14px -8px color-mix(in srgb,var(--accent,#d6ab4a) 75%,transparent)}
.newsbar-live{width:6px;height:6px;flex:none;border-radius:50%;background:currentColor;animation:news-live 1.9s ease-out infinite}
.newsbar-viewport{flex:1;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 18px,#000 calc(100% - 18px),transparent);mask-image:linear-gradient(90deg,transparent,#000 18px,#000 calc(100% - 18px),transparent)}
.newsbar-track{display:flex;align-items:center;width:max-content;direction:rtl;animation:news-scroll 46s linear infinite;will-change:transform}
.newsbar-item{display:inline-flex;align-items:center;gap:8px;direction:rtl;unicode-bidi:isolate;padding-inline:15px;font-size:.82rem;font-weight:700;white-space:nowrap;color:var(--ink,#111)}
.newsbar-item::after{content:"◆";font-size:.55rem;color:var(--accent,#d6ab4a);opacity:.9}
.newsbar-item b{font-family:var(--font-num,ui-monospace,monospace);font-variant-numeric:tabular-nums;color:var(--accent,#d6ab4a)}
.newsbar-toggle{flex:none;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--line,#ccc);border-color:color-mix(in srgb,var(--accent,#d6ab4a) 26%,transparent);background:var(--surface-2,rgba(0,0,0,.04));background:color-mix(in srgb,var(--ink,#111) 5%,transparent);color:var(--ink,#111);transition:background-color .2s,border-color .2s,transform .2s}
.newsbar-toggle:hover,.newsbar-toggle:focus-visible{border-color:var(--accent,#d6ab4a);background:color-mix(in srgb,var(--accent,#d6ab4a) 14%,transparent)}
.newsbar-toggle:active{transform:scale(.94)}
.newsbar-toggle svg{width:15px;height:15px}
.newsbar-toggle .icon-play{display:none}
.newsbar.is-paused .newsbar-toggle .icon-pause{display:none}
.newsbar.is-paused .newsbar-toggle .icon-play{display:block}
.newsbar-cta{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 13px;border-radius:9px;background:var(--accent,#d6ab4a);color:var(--accent-ink,#111);font-size:.78rem;font-weight:900;text-decoration:none;box-shadow:0 8px 20px -12px color-mix(in srgb,var(--accent,#d6ab4a) 80%,transparent);transition:filter .2s,transform .2s}
.newsbar-cta:hover{filter:brightness(1.08)}
.newsbar-cta:active{transform:scale(.97)}
.newsbar-cta svg{width:15px;height:15px}
.newsbar.is-paused .newsbar-track{animation-play-state:paused}
.newsbar:hover .newsbar-track,.newsbar:focus-within .newsbar-track{animation-play-state:paused}
@keyframes news-scroll{to{transform:translate3d(50%,0,0)}}
@keyframes news-live{0%{box-shadow:0 0 0 0 color-mix(in srgb,currentColor 55%,transparent)}70%{box-shadow:0 0 0 7px transparent}100%{box-shadow:0 0 0 0 transparent}}
@media (max-width:640px){.newsbar{gap:7px;padding-inline:max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-left))}.newsbar-cta{display:none}.newsbar-label{padding:5px 7px;font-size:.64rem}.newsbar-item{font-size:.78rem;padding-inline:12px}}
@media (max-width:380px){.newsbar-label span{display:none}.newsbar-label{padding:6px;border-radius:50%}}
@media (prefers-reduced-motion:reduce){.newsbar{position:static}.newsbar-track{animation:none;width:max-content;direction:rtl;padding-block:0}.newsbar-item{padding-inline:0 14px}.newsbar-item::after{content:none}.newsbar-dup{display:none}.newsbar-live{animation:none}.newsbar-toggle{display:none}.newsbar-viewport{-webkit-mask-image:linear-gradient(90deg,transparent,#000 18px);mask-image:linear-gradient(90deg,transparent,#000 18px);overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;-webkit-overflow-scrolling:touch}}
@media print{.newsbar{display:none!important}}
/* == /Network news ticker == */
`;

export function newsTickerHTML({ cta = false } = {}) {
  const items = NEWS_ITEMS.map((text) => `<span class="newsbar-item">${text}</span>`).join('');
  const duplicate = NEWS_ITEMS.map((text) => `<span class="newsbar-item newsbar-dup" aria-hidden="true">${text}</span>`).join('');
  return `<section class="newsbar" aria-label="أخبار الشبكة">
  <span class="newsbar-label"><i class="newsbar-live" aria-hidden="true"></i><span>أخبار الشبكة</span></span>
  <div class="newsbar-viewport"><div class="newsbar-track">${items}${duplicate}</div></div>
  ${cta ? `<button type="button" class="newsbar-cta" data-open="posModal" aria-label="اشترِ كرتاً من نقاط البيع">${TICKET_ICON}<span>اشترِ كرتاً</span></button>` : ''}
  <button type="button" class="newsbar-toggle" id="tickerToggle" aria-pressed="false" aria-label="إيقاف حركة الأخبار">${PAUSE_ICON}${PLAY_ICON}</button>
</section>`.replace(/[ \t]+$/gm, '');
}

export const NEWS_JS = String.raw`(function(){var b=document.getElementById('tickerToggle');if(!b||b.getAttribute('data-news-ready')==='1')return;b.setAttribute('data-news-ready','1');b.addEventListener('click',function(){var bar=b.closest('.newsbar')||b.parentNode;if(!bar)return;var on=bar.classList.toggle('is-paused');b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-label',on?'تشغيل حركة الأخبار':'إيقاف حركة الأخبار')})})();`;

export const POLISH_CSS = `
/* == 2026 visual polish == */
.skip{position:absolute;inset-inline-start:12px;top:-80px;z-index:100;padding:12px 18px;border-radius:10px;background:var(--ink,#111);color:var(--bg,#fff);font-weight:700;transition:top .15s}
.skip:focus{top:12px}
h1,h2,h3{text-wrap:balance}
p{text-wrap:pretty}
::selection{background:color-mix(in srgb,var(--accent,#d6ab4a) 82%,#000);color:var(--accent-ink,#fff)}
.submit{position:relative;overflow:hidden;isolation:isolate}
.submit::before{content:"";position:absolute;inset:-1px;z-index:-1;background:linear-gradient(110deg,transparent 32%,rgba(255,255,255,.32) 48%,transparent 64%);transform:translateX(-130%);transition:transform .7s var(--ease,ease);pointer-events:none}
.submit:hover::before,.submit:focus-visible::before{transform:translateX(130%)}
.dev-credit-v2::after{content:"";position:absolute;inset-inline:0;top:0;height:1px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--accent,#d6ab4a) 70%,transparent),transparent);opacity:.7;pointer-events:none}
@media (hover:hover){
  .panel{transition:box-shadow .35s var(--ease,ease),border-color .35s var(--ease,ease)}
  .panel:hover{box-shadow:0 28px 70px -42px color-mix(in srgb,var(--accent,#d6ab4a) 55%,transparent);border-color:color-mix(in srgb,var(--accent,#d6ab4a) 38%,var(--line,#888))}
  .plan{position:relative}
  .plan::after{content:"";position:absolute;inset-inline:14px;bottom:0;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--accent,#d6ab4a),transparent);transform:scaleX(0);transform-origin:center;transition:transform .3s var(--ease,ease)}
  .plan:hover::after,.plan:focus-visible::after{transform:scaleX(1)}
  .action svg{transition:transform .2s var(--ease,ease)}
  .action:hover svg{transform:translateY(-1px) scale(1.06)}
  .dev-credit-v2{transition:transform .3s var(--ease,ease),box-shadow .3s var(--ease,ease)}
  .dev-credit-v2:hover{transform:translateY(-2px);box-shadow:0 24px 50px -36px color-mix(in srgb,var(--accent,#d6ab4a) 55%,transparent)}
}
@media (prefers-reduced-motion:reduce){.submit::before{display:none}.panel,.plan::after,.action svg,.dev-credit-v2{transition:none}}
/* == /2026 visual polish == */
`;

export const BASE_CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%;-webkit-tap-highlight-color:transparent;scroll-behavior:smooth}
:root{--font:"EB Kufi",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;--font-display:"EB Naskh","EB Kufi",serif;--font-num:ui-monospace,"SF Mono","Cascadia Mono",Menlo,Consolas,monospace;--ease:cubic-bezier(.22,1,.36,1);--radius:20px;--radius-sm:14px;--pad:clamp(16px,4vw,32px);--page-max:1120px;--h1:clamp(1.9rem,5.2vw,3.1rem);--field-h:64px;--btn-h:56px;--focus:var(--accent,#6aa9ff)}
body{font-family:var(--font);background:var(--bg);color:var(--ink);min-height:100vh;min-height:100dvh;line-height:1.6;overflow-x:hidden;text-rendering:optimizeLegibility}
[hidden]{display:none!important}
button,input{font:inherit;color:inherit}
button{cursor:pointer;background:none;border:0}
a{color:inherit}
img,svg{max-width:100%}
:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
.bg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.page{position:relative;z-index:1;width:100%;max-width:var(--page-max);margin-inline:auto;padding:var(--pad);min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;gap:clamp(16px,3vw,28px)}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;min-height:52px}
.brand{display:inline-flex;align-items:center;gap:12px;text-decoration:none;min-height:48px}
.brand-mark{width:48px;height:48px;flex:none;display:block}
.brand-text{display:flex;flex-direction:column;line-height:1.15}
.brand-name{font-family:var(--font-display);font-weight:800;font-size:1.35rem;letter-spacing:-.01em}
.brand-sub{font-family:var(--font-num);font-size:.62rem;letter-spacing:.22em;color:var(--muted);text-transform:uppercase;direction:ltr;margin-inline-start:1px}
.net-pill{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:6px 12px;border-radius:999px;background:var(--chip-bg);color:var(--chip-ink);font-size:.8125rem;font-weight:600}
.dot{width:8px;height:8px;border-radius:50%;background:var(--ok);flex:none;animation:pulse 2.6s var(--ease) infinite}
.net-ms{font-family:var(--font-num);font-variant-numeric:tabular-nums;direction:ltr;unicode-bidi:isolate;font-size:.72rem;opacity:.85}
.stage{flex:1;display:grid;gap:clamp(18px,3vw,30px);align-content:start;grid-template-columns:minmax(0,1fr)}
.hero{display:flex;flex-direction:column;gap:12px;max-width:44rem}
.hero-kicker{display:inline-flex;align-items:center;gap:8px;font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);direction:ltr;align-self:flex-start}
.hero-kicker::before{content:"";width:24px;height:2px;background:currentColor;border-radius:2px}
h1{font-family:var(--font-display);font-size:var(--h1);line-height:1.12;font-weight:800;letter-spacing:var(--h1-track,0)}
.lede{color:var(--muted);font-size:clamp(1rem,2.4vw,1.125rem);max-width:46ch}
.panel{position:relative;background:var(--surface);border:var(--panel-border,1px solid var(--line));border-radius:var(--radius);box-shadow:var(--panel-shadow,none);min-width:0}
.panel-in{padding:clamp(22px,5vw,38px);border-radius:inherit}
.alert{display:flex;gap:10px;align-items:flex-start;margin-top:18px;padding:12px 14px;border-radius:var(--radius-sm);background:var(--danger-bg);color:var(--danger-ink);font-size:.9375rem;border:1px solid var(--danger-line);animation:rise .3s var(--ease) both}
.alert svg{width:19px;height:19px;flex:none;margin-top:2px;color:var(--danger)}
#loginForm{margin-top:22px;display:flex;flex-direction:column}
.field-label{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:.9375rem;font-weight:700;margin-bottom:10px}
.count{font-size:.78rem;font-weight:600;color:var(--muted);font-variant-numeric:tabular-nums}
.field{position:relative;display:flex;align-items:center}
.field-input{width:100%;height:var(--field-h);background:var(--field-bg);color:var(--field-ink,var(--ink));border:var(--field-bw,1.5px) solid var(--field-line);border-radius:var(--radius-sm);padding:0 18px;font-family:var(--font-num);font-size:clamp(1.35rem,4vw,1.7rem);font-weight:700;letter-spacing:.14em;direction:ltr;text-align:center;font-variant-numeric:tabular-nums;-webkit-appearance:none;appearance:none;transition:border-color .15s ease-out,box-shadow .2s var(--ease),background-color .2s}
.field-input::placeholder{color:var(--muted);opacity:.5;letter-spacing:.26em;font-weight:500}
.field-input:focus{outline:none;border-color:var(--accent);box-shadow:var(--focus-ring,0 0 0 4px rgba(106,169,255,.2))}
.field-input.is-error{border-color:var(--danger)}
.field-input.is-shaking{animation:shake .26s linear}
.field.has-paste .field-input{padding-inline-end:86px}
.paste{position:absolute;inset-inline-end:8px;min-height:44px;padding:0 14px;border-radius:calc(var(--radius-sm) - 4px);background:var(--chip-bg);color:var(--chip-ink);font-size:.8125rem;font-weight:700;transition:transform .15s var(--ease),background-color .15s}
.paste:active{transform:scale(.95)}
.hint{margin-top:10px;font-size:.875rem;color:var(--muted)}
.hint a{text-underline-offset:3px}
.submit{margin-top:22px;min-height:var(--btn-h);width:100%;display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:0 20px;background:var(--accent);color:var(--accent-ink);font-weight:800;font-size:1.0625rem;border-radius:var(--btn-radius,var(--radius-sm));text-decoration:none;border:0;transition:transform .18s var(--ease),background-color .18s,box-shadow .18s,color .18s}
.submit svg{width:20px;height:20px;flex:none;transition:transform .25s var(--ease)}
.submit:hover:not(:disabled) svg{transform:translateX(-4px)}
.submit:active:not(:disabled){transform:scale(.985)}
.submit:disabled{cursor:progress;background:var(--busy-bg);color:var(--busy-ink);box-shadow:none}
.submit .spin{display:none;width:18px;height:18px;border:2.5px solid currentColor;border-top-color:transparent;border-radius:50%;animation:spin .8s linear infinite}
.submit.is-busy .spin{display:block}
.submit.is-busy svg{display:none}
.actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.action{display:flex;align-items:center;justify-content:center;gap:9px;min-height:52px;padding:0 12px;border-radius:var(--radius-sm);background:var(--surface-2);border:1px solid var(--line);font-weight:700;font-size:.9375rem;transition:transform .18s var(--ease),background-color .18s,box-shadow .18s}
.action svg{width:18px;height:18px;color:var(--accent);flex:none}
.action:hover{background:var(--surface-3)}
.action:active{transform:scale(.97)}
.plans{min-width:0}
.plans-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap}
.plans h2{font-family:var(--font-display);font-size:1.35rem;font-weight:800;letter-spacing:-.01em}
.plans-note{color:var(--muted);font-size:.875rem;margin-top:4px}
.plan-list{list-style:none;display:grid;gap:var(--plan-gap,10px);margin-top:14px}
.plan{width:100%;display:flex;align-items:center;justify-content:space-between;gap:14px;text-align:start;padding:14px 16px;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius-sm);transition:transform .2s var(--ease),background-color .18s,border-color .18s}
.plan:hover{background:var(--surface-3);border-color:var(--accent)}
.plan:active{transform:scale(.988)}
.plan-main{display:flex;flex-direction:column;min-width:0}
.plan-name{font-weight:800;font-size:1rem}
.plan-meta{font-size:.82rem;color:var(--muted)}
.plan-end{display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex:none}
.plan-price{font-family:var(--font-num);font-weight:800;font-size:1.15rem;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--price,var(--ink))}
.plan-price small{font-family:var(--font);font-size:.72rem;font-weight:600;color:var(--muted);margin-inline-start:3px}
.plan-rate{font-size:.72rem;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}
.foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px 18px;font-size:.8125rem;color:var(--muted);padding-block:4px}
.foot a{text-underline-offset:3px}
.dev-credit{display:flex;justify-content:center;margin-top:2px}
.dev-credit a{display:inline-flex;align-items:center;gap:.5em;min-height:44px;padding:6px 14px;border-radius:999px;font-size:.76rem;line-height:1.4;color:var(--muted);text-decoration:none;border:1px solid color-mix(in srgb,var(--accent) 36%,transparent);background:color-mix(in srgb,var(--accent) 7%,transparent);transition:transform .25s var(--ease),border-color .25s,background-color .25s}
.dev-credit a:hover,.dev-credit a:focus-visible{transform:translateY(-2px);border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent)}
.dev-credit svg{width:15px;height:15px;flex:none;color:var(--accent)}
.dev-credit b{font-family:var(--font-num);font-weight:700;letter-spacing:.02em;color:var(--ink)}
.modal{position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;padding:12px}
.modal-backdrop{position:absolute;inset:0;background:var(--scrim,rgba(0,0,0,.62));opacity:0;transition:opacity .2s var(--ease)}
.sheet{position:relative;width:100%;max-width:480px;max-height:86vh;max-height:86dvh;overflow:auto;overscroll-behavior:contain;background:var(--surface-solid);color:var(--ink);border-radius:var(--radius);border:1px solid var(--line);box-shadow:0 30px 80px rgba(0,0,0,.4);padding:20px;transform:scale(.97) translateY(10px);opacity:0;transition:transform .2s var(--ease),opacity .2s var(--ease)}
.modal.is-open .modal-backdrop{opacity:1}
.modal.is-open .sheet{transform:none;opacity:1}
.modal.is-closing .sheet,.modal.is-closing .modal-backdrop{transition-duration:.14s}
.sheet-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
.sheet-head h2{font-family:var(--font-display);font-size:1.3rem;font-weight:800}
.close{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:var(--radius-sm);background:var(--surface-2);transition:background-color .15s,transform .15s var(--ease)}
.close:hover{background:var(--surface-3)}
.close:active{transform:scale(.94)}
.close svg{width:18px;height:18px}
.search{width:100%;height:48px;margin-bottom:12px;padding:0 14px;background:var(--field-bg);border:1.5px solid var(--field-line);border-radius:var(--radius-sm);color:var(--ink);font-size:1rem}
.search:focus{outline:none;border-color:var(--accent);box-shadow:var(--focus-ring,0 0 0 4px rgba(106,169,255,.2))}
.pos-list{list-style:none;display:flex;flex-direction:column;gap:8px}
.pos{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius-sm)}
.pos h3{font-size:1rem;font-weight:800}
.pos p{font-size:.84rem;color:var(--muted)}
.pos .hours{color:var(--ink);opacity:.82}
.call{width:46px;height:46px;flex:none;display:grid;place-items:center;border-radius:var(--radius-sm);background:var(--accent);color:var(--accent-ink);transition:transform .15s var(--ease),filter .15s}
.call:hover{filter:brightness(1.08)}
.call:active{transform:scale(.94)}
.call svg{width:19px;height:19px}
.empty{padding:18px;text-align:center;color:var(--muted);font-size:.9375rem}
.faq{margin-top:16px}
.faq h3{font-size:1rem;font-weight:800;margin-bottom:8px}
.faq ul{list-style:none;display:flex;flex-direction:column;gap:8px}
.faq li{font-size:.9rem;color:var(--muted);padding-inline-start:14px;position:relative}
.faq li::before{content:"";position:absolute;inset-inline-start:0;top:.7em;width:5px;height:5px;border-radius:50%;background:var(--accent)}
.faq b{color:var(--ink)}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:20px}
.stat{padding:13px 15px;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius-sm);min-width:0}
.stat dt{font-size:.78rem;color:var(--muted)}
.stat dd{font-family:var(--font-num);font-weight:800;font-size:1rem;font-variant-numeric:tabular-nums;direction:ltr;text-align:right;overflow-wrap:anywhere;margin-top:2px}
.stat.wide{grid-column:1/-1}
.stat.hero dd{font-size:clamp(1.9rem,6vw,2.6rem);line-height:1.15;color:var(--price,var(--ink))}
.stat.ok dd{color:var(--ok)}
.who{direction:ltr;unicode-bidi:isolate;font-family:var(--font-num);font-weight:800;color:var(--ink);overflow-wrap:anywhere}
.is-na{color:var(--muted)!important;font-weight:600!important;font-family:var(--font)!important;font-size:.9rem!important;direction:rtl!important}
.btn-ghost{margin-top:10px;min-height:52px;width:100%;display:inline-flex;align-items:center;justify-content:center;border-radius:var(--btn-radius,var(--radius-sm));border:1.5px solid var(--line);background:transparent;color:var(--ink);font-weight:700;font-size:1rem;transition:background-color .18s,transform .18s var(--ease),border-color .18s}
.btn-ghost:hover{background:var(--surface-2);border-color:var(--accent)}
.btn-ghost:active{transform:scale(.985)}
.progress{height:4px;margin-top:20px;border-radius:4px;background:var(--surface-2);overflow:hidden}
.progress i{display:block;height:100%;background:var(--accent);transform-origin:right;animation:fill 1.6s linear both}
.done-mark{width:58px;height:58px;margin-bottom:16px;display:grid;place-items:center;border-radius:var(--radius-sm);background:var(--accent);color:var(--accent-ink)}
.done-mark svg{width:30px;height:30px}
.check-path{stroke-dasharray:24;stroke-dashoffset:24;animation:draw .45s .15s var(--ease) forwards}
.solo{max-width:600px;width:100%;margin-inline:auto}
.is-solo .stage{grid-template-columns:minmax(0,1fr)}
.rise{animation:rise .5s var(--ease) backwards;animation-delay:calc(var(--i,0) * 70ms)}
@keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes shake{0%,100%{transform:translateX(0)}30%{transform:translateX(5px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes draw{to{stroke-dashoffset:0}}
@media (min-width:820px){.stage{grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);align-items:start}.hero{grid-column:1/-1}.panel{grid-column:2;grid-row:2/4}.actions{grid-column:1;grid-row:2;align-self:start}.plans{grid-column:1/-1}}
@media (min-width:600px){.modal{align-items:center;padding:24px}.plan-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:0.01ms!important;animation-iteration-count:1!important;animation-delay:0s!important;transition-duration:0.01ms!important;scroll-behavior:auto!important}}
@media print{.bg,.actions,.dev-credit,.foot{display:none!important}body{background:#fff;color:#000}.page{max-width:none;padding:0}.panel{box-shadow:none;border:1px solid #999}}
`;

export const LOGIN_JS = String.raw`(function(){
"use strict";
function hexMD5(str){
  function safe_add(x,y){var lsw=(x&0xFFFF)+(y&0xFFFF);var msw=(x>>16)+(y>>16)+(lsw>>16);return (msw<<16)|(lsw&0xFFFF)}
  function rol(num,cnt){return (num<<cnt)|(num>>>(32-cnt))}
  function cmn(q,a,b,x,s,t){return safe_add(rol(safe_add(safe_add(a,q),safe_add(x,t)),s),b)}
  function ff(a,b,c,d,x,s,t){return cmn((b&c)|((~b)&d),a,b,x,s,t)}
  function gg(a,b,c,d,x,s,t){return cmn((b&d)|(c&(~d)),a,b,x,s,t)}
  function hh(a,b,c,d,x,s,t){return cmn(b^c^d,a,b,x,s,t)}
  function ii(a,b,c,d,x,s,t){return cmn(c^(b|(~d)),a,b,x,s,t)}
  function core(x,len){
    x[len>>5]|=0x80<<((len)%32);x[(((len+64)>>>9)<<4)+14]=len;
    var a=1732584193,b=-271733879,c=-1732584194,d=271733878;
    for(var i=0;i<x.length;i+=16){
      var oa=a,ob=b,oc=c,od=d;
      a=ff(a,b,c,d,x[i+0],7,-680876936);d=ff(d,a,b,c,x[i+1],12,-389564586);
      c=ff(c,d,a,b,x[i+2],17,606105819);b=ff(b,c,d,a,x[i+3],22,-1044525330);
      a=ff(a,b,c,d,x[i+4],7,-176418897);d=ff(d,a,b,c,x[i+5],12,1200080426);
      c=ff(c,d,a,b,x[i+6],17,-1473231341);b=ff(b,c,d,a,x[i+7],22,-45705983);
      a=ff(a,b,c,d,x[i+8],7,1770035416);d=ff(d,a,b,c,x[i+9],12,-1958414417);
      c=ff(c,d,a,b,x[i+10],17,-42063);b=ff(b,c,d,a,x[i+11],22,-1990404162);
      a=ff(a,b,c,d,x[i+12],7,1804603682);d=ff(d,a,b,c,x[i+13],12,-40341101);
      c=ff(c,d,a,b,x[i+14],17,-1502002290);b=ff(b,c,d,a,x[i+15],22,1236535329);
      a=gg(a,b,c,d,x[i+1],5,-165796510);d=gg(d,a,b,c,x[i+6],9,-1069501632);
      c=gg(c,d,a,b,x[i+11],14,643717713);b=gg(b,c,d,a,x[i+0],20,-373897302);
      a=gg(a,b,c,d,x[i+5],5,-701558691);d=gg(d,a,b,c,x[i+10],9,38016083);
      c=gg(c,d,a,b,x[i+15],14,-660478335);b=gg(b,c,d,a,x[i+4],20,-405537848);
      a=gg(a,b,c,d,x[i+9],5,568446438);d=gg(d,a,b,c,x[i+14],9,-1019803690);
      c=gg(c,d,a,b,x[i+3],14,-187363961);b=gg(b,c,d,a,x[i+8],20,1163531501);
      a=gg(a,b,c,d,x[i+13],5,-1444681467);d=gg(d,a,b,c,x[i+2],9,-51403784);
      c=gg(c,d,a,b,x[i+7],14,1735328473);b=gg(b,c,d,a,x[i+12],20,-1926607734);
      a=hh(a,b,c,d,x[i+5],4,-378558);d=hh(d,a,b,c,x[i+8],11,-2022574463);
      c=hh(c,d,a,b,x[i+11],16,1839030562);b=hh(b,c,d,a,x[i+14],23,-35309556);
      a=hh(a,b,c,d,x[i+1],4,-1530992060);d=hh(d,a,b,c,x[i+4],11,1272893353);
      c=hh(c,d,a,b,x[i+7],16,-155497632);b=hh(b,c,d,a,x[i+10],23,-1094730640);
      a=hh(a,b,c,d,x[i+13],4,681279174);d=hh(d,a,b,c,x[i+0],11,-358537222);
      c=hh(c,d,a,b,x[i+3],16,-722521979);b=hh(b,c,d,a,x[i+6],23,76029189);
      a=hh(a,b,c,d,x[i+9],4,-640364487);d=hh(d,a,b,c,x[i+12],11,-421815835);
      c=hh(c,d,a,b,x[i+15],16,530742520);b=hh(b,c,d,a,x[i+2],23,-995338651);
      a=ii(a,b,c,d,x[i+0],6,-198630844);d=ii(d,a,b,c,x[i+7],10,1126891415);
      c=ii(c,d,a,b,x[i+14],15,-1416354905);b=ii(b,c,d,a,x[i+5],21,-57434055);
      a=ii(a,b,c,d,x[i+12],6,1700485571);d=ii(d,a,b,c,x[i+3],10,-1894986606);
      c=ii(c,d,a,b,x[i+10],15,-1051523);b=ii(b,c,d,a,x[i+1],21,-2054922799);
      a=ii(a,b,c,d,x[i+8],6,1873313359);d=ii(d,a,b,c,x[i+15],10,-30611744);
      c=ii(c,d,a,b,x[i+6],15,-1560198380);b=ii(b,c,d,a,x[i+13],21,1309151649);
      a=ii(a,b,c,d,x[i+4],6,-145523070);d=ii(d,a,b,c,x[i+11],10,-1120210379);
      c=ii(c,d,a,b,x[i+2],15,718787259);b=ii(b,c,d,a,x[i+9],21,-343485551);
      a=safe_add(a,oa);b=safe_add(b,ob);c=safe_add(c,oc);d=safe_add(d,od);
    }
    return [a,b,c,d];
  }
  function str2binl(str){var bin=[],mask=(1<<8)-1;for(var i=0;i<str.length*8;i+=8)bin[i>>5]|=(str.charCodeAt(i/8)&mask)<<(i%32);return bin}
  function binl2hex(bin){var h="0123456789abcdef",s="";for(var i=0;i<bin.length*4;i++)s+=h.charAt((bin[i>>2]>>((i%4)*8+4))&0xF)+h.charAt((bin[i>>2]>>((i%4)*8))&0xF);return s}
  return binl2hex(core(str2binl(str),str.length*8));
}
var $=function(id){return document.getElementById(id)};
var input=$('voucherCode'),form=$('loginForm'),btn=$('btnSubmit'),btnText=$('btnSubmitText'),count=$('charCount'),wrap=$('fieldWrap'),clientBanner=$('clientErrorBanner'),clientMsg=$('clientErrorMsg');
if(!input||!form||!btn||!btnText)return;
var LABEL=btnText.textContent,COOLDOWN_MS=2500,busy=false,busyTimer=0;
var MIN_LEN=4,MAX_LEN=32,ALLOWED=/^[0-9A-Za-z_-]+$/;
var ERRORS=[
  ['invalid username or password','رقم الكرت غير صحيح. راجع الرقم وحاول مرة أخرى.'],
  ['uptime limit','انتهى وقت هذا الكرت. اشترِ كرتاً جديداً من أقرب نقطة بيع.'],
  ['traffic limit','انتهت بيانات هذا الكرت. اشترِ كرتاً جديداً من أقرب نقطة بيع.'],
  ['disabled','انتهت صلاحية هذا الكرت. اشترِ كرتاً جديداً من أقرب نقطة بيع.'],
  ['no more sessions','هذا الكرت مستخدم الآن على جهاز آخر. افصله هناك ثم حاول.'],
  ['already authorizing','طلبك السابق قيد المعالجة. انتظر لحظات ثم حاول.'],
  ['not responding','الخادم لا يستجيب الآن. حاول بعد قليل.'],
  ['session timeout','انتهت جلسة الدخول. أعد إدخال رقم الكرت.'],
  ['hotspot user not found','رقم الكرت غير موجود. راجع الرقم أو اطلب كرتاً جديداً.']
];
function toAsciiDigits(v){
  return v.replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-0x0660)})
          .replace(/[\u06F0-\u06F9]/g,function(d){return String(d.charCodeAt(0)-0x06F0)});
}
function clean(v){return toAsciiDigits(String(v||'')).replace(/[\s\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g,'')}
function group(v){return clean(v).replace(/(.{4})(?=.)/g,'$1 ')}
function plural(n){if(n===1)return 'خانة واحدة';if(n===2)return 'خانتان';return n+(n>=3&&n<=10?' خانات':' خانة')}
function updateCount(){var n=clean(input.value).length;count.textContent=n?plural(n):''}
function swapText(el,txt){if(el.textContent===txt)return;el.textContent=txt;el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap')}
function showClientError(msg){
  if(!clientBanner||!clientMsg)return;
  clientMsg.textContent=msg;clientBanner.hidden=false;input.classList.add('is-error');input.setAttribute('aria-invalid','true');
  input.classList.remove('is-shaking');void input.offsetWidth;input.classList.add('is-shaking');
  try{input.focus()}catch(e){}
}
function clearClientError(){if(clientBanner)clientBanner.hidden=true;input.classList.remove('is-error');input.removeAttribute('aria-invalid')}
function setBusy(on){
  busy=on;btn.disabled=on;btn.classList.toggle('is-busy',on);btn.setAttribute('aria-busy',on?'true':'false');
  swapText(btnText,on?'جارٍ التحقق من الكرت…':LABEL);
  if(busyTimer){clearTimeout(busyTimer);busyTimer=0}
  if(on)busyTimer=setTimeout(function(){setBusy(false)},COOLDOWN_MS);
}
function validate(raw){
  var v=clean(raw);
  if(!v)return {ok:false,msg:'اكتب رقم الكرت أولاً.'};
  if(v.length<MIN_LEN)return {ok:false,msg:'رقم الكرت قصير جداً. راجع الرقم المطبوع على الكرت.'};
  if(v.length>MAX_LEN)return {ok:false,msg:'رقم الكرت أطول من المسموح. راجع الرقم.'};
  if(!ALLOWED.test(v))return {ok:false,msg:'رقم الكرت يحتوي رموزاً غير مسموحة. استخدم الأرقام فقط.'};
  return {ok:true,value:v};
}
input.addEventListener('input',function(){
  var before=input.value,ascii=toAsciiDigits(before),v=ascii.replace(/[\s\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g,'');
  if(v.length>MAX_LEN)v=v.slice(0,MAX_LEN);
  var g=v?group(v):'';
  if(g!==before){
    var atEnd=input.selectionStart===before.length;
    input.value=g;
    if(atEnd){try{input.setSelectionRange(g.length,g.length)}catch(e){}}
  }
  updateCount();
  if(clientBanner&&!clientBanner.hidden)clearClientError();
});
input.addEventListener('animationend',function(){input.classList.remove('is-shaking')});
form.addEventListener('submit',function(e){
  e.preventDefault();
  if(busy)return;
  var r=validate(input.value);
  if(!r.ok){showClientError(r.msg);return}
  clearClientError();setBusy(true);
  var chapId='$(chap-id)',chapChallenge='$(chap-challenge)',s=document.sendin;
  if(!s){showClientError('تعذّر إرسال النموذج. أعد تحميل الصفحة.');setBusy(false);return}
  var useChap=chapId&&chapId.indexOf('$(')<0&&chapChallenge&&chapChallenge.indexOf('$(')<0;
  s.username.value=r.value;
  s.password.value=useChap?hexMD5(chapId+r.value+chapChallenge):r.value;
  try{s.submit()}catch(err){showClientError('تعذّر الاتصال بالخادم. حاول مرة أخرى.');setBusy(false)}
});
window.addEventListener('pageshow',function(e){if(e.persisted)setBusy(false)});
var errSrc=$('rosErrorValue'),errEl=$('errorMsgText'),raw=errSrc?(errSrc.value||'').replace(/^\s+|\s+$/g,''):'';
if(errSrc&&errSrc.parentNode)errSrc.parentNode.removeChild(errSrc);
if(raw&&raw.indexOf('$(')<0&&errEl){
  var low=raw.toLowerCase(),translated='';
  for(var i=0;i<ERRORS.length;i++){if(low.indexOf(ERRORS[i][0])>-1){translated=ERRORS[i][1];break}}
  errEl.textContent=translated||raw;
  if($('serverErrorBanner'))$('serverErrorBanner').hidden=false;
  input.classList.add('is-error');
}
// QR on a printed voucher opens /login#v=CODE (or legacy ?v=CODE). The code is
// read locally, removed from the URL, validated, then submitted through CHAP.
function readQr(){
  var q='',h='';
  try{q=location.search?location.search.slice(1):''}catch(e){}
  try{h=location.hash?location.hash.slice(1):''}catch(e){}
  var src=q+'&'+h;
  var m=/(?:^|&)(?:v|code)=([^&]*)/i.exec(src);
  if(!m)return '';
  try{return decodeURIComponent(m[1])}catch(e){return ''}
}
var qv=readQr();
if(qv){
  try{history.replaceState(null,'',location.pathname)}catch(e){}
  var qr=validate(qv);
  if(qr.ok&&$('serverErrorBanner')&&$('serverErrorBanner').hidden){
    input.value=group(qr.value);updateCount();
    setTimeout(function(){if(!busy)btn.click()},60);
  }else if(!qr.ok){showClientError(qr.msg)}
}
var pb=$('btnPaste');
if(pb){
  if(navigator.clipboard&&navigator.clipboard.readText&&window.isSecureContext){
    pb.hidden=false;
    if(wrap)wrap.classList.add('has-paste');
    pb.addEventListener('click',function(){
      navigator.clipboard.readText().then(function(t){
        var r=validate(t);if(!r.ok){showClientError(r.msg);return}
        input.value=group(r.value);updateCount();clearClientError();input.focus();
      }).catch(function(){showClientError('لم نتمكن من قراءة الحافظة. الصق الرقم يدوياً.')});
    });
  }
}
var ps=$('posSearch');
function norm(s){return s.replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/\u0649/g,'\u064a').toLowerCase()}
if(ps)ps.addEventListener('input',function(){
  var q=norm(ps.value.replace(/^\s+|\s+$/g,'')),items=document.querySelectorAll('#posList .pos'),shown=0;
  for(var i=0;i<items.length;i++){var hit=norm(items[i].getAttribute('data-q')||'').indexOf(q)>-1;items[i].hidden=!hit;if(hit)shown++}
  var empty=$('posEmpty');if(empty)empty.hidden=shown>0;
});
if(!qv&&!raw&&window.self===window.top&&window.matchMedia&&window.matchMedia('(pointer:fine)').matches){try{input.focus()}catch(e){}}
updateCount();
})();`;

export const UI_JS = String.raw`(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
var newsToggle=$('tickerToggle');
if(newsToggle)newsToggle.addEventListener('click',function(){
  var bar=newsToggle.closest('.newsbar')||newsToggle.parentNode;if(!bar)return;
  var paused=bar.classList.toggle('is-paused');
  newsToggle.setAttribute('aria-pressed',paused?'true':'false');
  newsToggle.setAttribute('aria-label',paused?'تشغيل حركة الأخبار':'إيقاف حركة الأخبار');
});
var openEl=null,lastFocus=null;
function focusables(m){return m.querySelectorAll('a[href],button:not([disabled]),input:not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"])')}
function pageEl(){return document.querySelector('.page')}
function setBackgroundInert(on){
  var p=pageEl();if(!p)return;
  try{if(on)p.setAttribute('inert','');else p.removeAttribute('inert')}catch(e){}
  if(on)p.setAttribute('aria-hidden','true');else p.removeAttribute('aria-hidden');
}
function openModal(id){
  var m=document.getElementById(id);if(!m)return;
  lastFocus=document.activeElement;m.hidden=false;void m.offsetWidth;m.classList.add('is-open');
  document.body.classList.add('modal-open');openEl=m;setBackgroundInert(true);
  var c=m.querySelector('.close');setTimeout(function(){if(c)try{c.focus()}catch(e){}},50);
}
function closeModal(){
  if(!openEl)return;var m=openEl;openEl=null;m.classList.remove('is-open');m.classList.add('is-closing');
  document.body.classList.remove('modal-open');setBackgroundInert(false);
  setTimeout(function(){m.classList.remove('is-closing');m.hidden=true},140);
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-open],[data-close]');if(!t)return;
  if(t.hasAttribute('data-open'))openModal(t.getAttribute('data-open'));else closeModal();
});
document.addEventListener('keydown',function(e){
  if(!openEl)return;
  if(e.key==='Escape'||e.key==='Esc'){closeModal();return}
  if(e.key!=='Tab')return;
  var f=focusables(openEl);if(!f.length)return;
  var first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});
var opens=document.querySelectorAll('[data-open]');
for(var i=0;i<opens.length;i++){opens[i].setAttribute('aria-haspopup','dialog')}
// RouterOS substitutes values raw. Flatten any markup and replace placeholders
// that were not resolved (for example on a standalone preview) with a neutral
// label instead of leaking "$(...)" to the user.
var ros=document.querySelectorAll('[data-ros]');
for(var j=0;j<ros.length;j++){
  var el=ros[j],txt=(el.textContent||'').replace(/^\s+|\s+$/g,'');
  if(!txt||txt.indexOf('$(')>-1){el.textContent='غير متاح';el.classList.add('is-na')}
  else if(el.textContent!==txt)el.textContent=txt;
}
// Navigation Timing replaces the old extra HEAD request: no additional network
// connection, so the hotspot anti-brute-force limit is never touched.
var ms=$('netMs');
if(ms&&window.performance&&performance.getEntriesByType){
  try{
    var nav=performance.getEntriesByType('navigation')[0];
    if(nav&&nav.responseStart>0){
      var v=Math.max(0,Math.round(nav.responseStart-nav.requestStart));
      if(v>0&&v<60000){ms.textContent=v+'ms';ms.hidden=false}
    }
  }catch(e){}
}
})();`;

export const STATUS_JS = String.raw`(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
var tl=$('timeLeft');
if(tl){
  var t=(tl.textContent||'').replace(/\s/g,'');
  if(!t||t.indexOf('$(')>-1)tl.textContent='غير متاح';
  else if(t==='0s'||t==='0')tl.textContent='بلا حد زمني';
}
var btn=$('btnRefresh');
if(btn)btn.addEventListener('click',function(){location.reload()});
var timer=0;
function schedule(){
  if(timer)clearTimeout(timer);
  if(document.visibilityState==='visible')timer=setTimeout(function(){location.reload()},60000);
}
document.addEventListener('visibilitychange',schedule);schedule();
})();`;

export const ALOGIN_JS = String.raw`(function(){
"use strict";
var link=document.getElementById('continueLink');
if(!link)return;
var note=document.getElementById('autoNote');
var cancelled=false;
try{
  var u=new URL(link.href,location.href);
  if(!/^https?:$/.test(u.protocol)||/(?:^|\/)(?:login|alogin|logout)\.html?$/i.test(u.pathname)){link.removeAttribute('data-auto');return}
}catch(e){return}
if(link.getAttribute('href').indexOf('$(')>-1)return;
if(note)note.hidden=false;
var n=4,span=document.getElementById('autoCount');
var iv=setInterval(function(){
  if(cancelled)return;
  n--;
  if(span)span.textContent=String(n);
  if(n<=0){clearInterval(iv);try{location.replace(link.href)}catch(e){}}
},1000);
var cancel=document.getElementById('cancelAuto');
if(cancel)cancel.addEventListener('click',function(){cancelled=true;clearInterval(iv);if(note)note.hidden=true;link.focus()});
})();`;

export const BACK_JS = String.raw`(function(){
"use strict";
var b=document.getElementById('btnBack');
if(b)b.addEventListener('click',function(){
  if(history.length>1){history.back();return}
  var a=document.querySelector('a.submit');
  if(a)location.href=a.href;
});
})();`;

export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function shell({ id, title, themeColor, css, bodyClass, logo, bg, content, scripts, newsCta = false, noindex = true }) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="theme-color" content="${esc(themeColor)}">
<link rel="icon" href="${FAVICON}">
<meta name="color-scheme" content="${css.includes('--dark:1') ? 'dark' : 'light'}">
${noindex ? '<meta name="robots" content="noindex,nofollow">' : ''}
<title>${esc(title)}</title>
<style>${FONTS}${BASE_CSS}${DEV_CREDIT_CSS}${NEWS_TICKER_CSS}${POLISH_CSS}${css}</style>
</head>
<body class="theme-${esc(id)}${bodyClass ? ' ' + bodyClass : ''}">
<a class="skip" href="#main">تجاوز إلى المحتوى</a>
${newsTickerHTML({ cta: newsCta })}
<div class="bg" aria-hidden="true">${bg || ''}</div>
<div class="page">
${content}
</div>
${DEV_WHATSAPP_HTML}
${scripts}
</body>
</html>`;
}
