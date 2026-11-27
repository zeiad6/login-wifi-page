// Visual identities for the five 2026 premium themes. Each entry owns its
// typography, background, card geometry, input, button and motion language.
// The shared page kit supplies only the accessible structure and behaviour.

const crown = (fill, stroke = 'none') => `<path d="M18 39 14 20l12 9 6-13 6 13 12-9-4 19Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/><path d="M18 42h28v5H18Z" fill="${fill}"/><circle cx="14" cy="17" r="2.6" fill="${fill}"/><circle cx="32" cy="12" r="3" fill="${fill}"/><circle cx="50" cy="17" r="2.6" fill="${fill}"/>`;

export const THEMES = [
  {
    id: 'obsidian-pro',
    name: 'Obsidian Pro',
    title: 'أوبسيديان برو | الباشا نت',
    themeColor: '#08080a',
    dark: true,
    brandSub: 'EL BASHA NET',
    kicker: 'PREMIUM ACCESS',
    heroTitle: 'إنترنت يليق بك.',
    heroText: 'شبكة الباشا نت بلمسة فندقية: كرت واحد، اتصال فوري، وسرعة ثابتة.',
    plansTitle: 'اختر باقتك',
    plansNote: 'كل الأسعار نهائية. الكرت يعمل على جهاز واحد حتى نهاية مدته.',
    loginCta: 'دخول إلى الشبكة',
    statusTitle: 'جلستك نشطة',
    statusText: 'كل شيء تحت السيطرة. تفاصيل اتصالك في مكان واحد.',
    aloginTitle: 'مرحباً بك في الباشا نت',
    aloginText: 'تم التحقق من كرتك. نفتح لك الإنترنت الآن.',
    logoutTitle: 'إلى اللقاء',
    logoutText: 'تم إنهاء الجلسة بأمان. ما تبقى من باقتك محفوظ لك.',
    logo: `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width=".9" opacity=".55"/><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width=".5" opacity=".3"/><g transform="translate(0 1) scale(1)">${crown('currentColor')}</g></svg>`,
    bg: `<div class="obsidian-glow"></div><div class="obsidian-lines"></div><div class="obsidian-vignette"></div>`,
    css: `
.theme-obsidian-pro{--dark:1;--bg:#08080a;--ink:#f5efe3;--muted:#a79d8d;--surface:#111113;--surface-solid:#151517;--surface-2:#19191c;--surface-3:#222226;--line:#2c2b2e;--accent:#d8b46a;--accent-ink:#171207;--accent-2:#f0d9a5;--ok:#8fbf9a;--danger:#ff9b8e;--danger-bg:#2a1414;--danger-ink:#ffd6cf;--danger-line:#5a2a26;--field-bg:#0c0c0e;--field-line:#3a352c;--focus-ring:0 0 0 4px rgba(216,180,106,.18);--chip-bg:#1c1b18;--chip-ink:#e7d7b6;--busy-bg:#2a2824;--busy-ink:#c9bda6;--price:#e8c983;--radius:22px;--radius-sm:12px;--panel-border:1px solid #38332a;--panel-shadow:0 40px 90px -50px rgba(216,180,106,.25);--scrim:rgba(0,0,0,.72);--page-max:1080px;--font:"EB Kufi",system-ui,sans-serif;--font-display:"EB Naskh","EB Kufi",serif}
.theme-obsidian-pro .bg{background:radial-gradient(90% 55% at 50% -10%,rgba(216,180,106,.14),transparent 62%),radial-gradient(60% 40% at 100% 100%,rgba(216,180,106,.06),transparent 70%),#08080a}
.obsidian-glow{position:absolute;inset:-20% 10% auto;height:60vh;background:radial-gradient(closest-side,rgba(216,180,106,.16),transparent 70%);filter:blur(20px)}
.obsidian-lines{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(216,180,106,.05) 0 1px,transparent 1px 120px);mask-image:linear-gradient(180deg,#000,transparent 78%)}
.obsidian-vignette{position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 50%,transparent 55%,rgba(0,0,0,.65))}
.theme-obsidian-pro .topbar{padding-bottom:6px;border-bottom:1px solid rgba(216,180,106,.16)}
.theme-obsidian-pro .brand-name{font-family:var(--font-display);font-weight:700;font-size:1.5rem;letter-spacing:.01em}
.theme-obsidian-pro .brand-mark{color:var(--accent)}
.theme-obsidian-pro .brand-sub{color:var(--accent);letter-spacing:.3em}
.theme-obsidian-pro .net-pill{background:rgba(216,180,106,.08);border:1px solid rgba(216,180,106,.18);color:var(--accent-2)}
.theme-obsidian-pro .hero{padding-block:clamp(10px,3vw,28px);align-items:center;text-align:center;max-width:none}
.theme-obsidian-pro .hero-kicker{color:var(--accent);letter-spacing:.32em;font-size:.68rem}
.theme-obsidian-pro h1{font-weight:700;line-height:1.08;letter-spacing:-.01em}
.theme-obsidian-pro .lede{max-width:52ch;margin-inline:auto;color:#c9beac}
.theme-obsidian-pro .panel{background:linear-gradient(160deg,#141416,#0e0e10 60%);border-radius:6px;border:1px solid #3a3428;box-shadow:0 40px 90px -55px rgba(216,180,106,.35)}
.theme-obsidian-pro .panel::before{content:"";position:absolute;inset:7px;border:1px solid rgba(216,180,106,.22);border-radius:3px;pointer-events:none}
.theme-obsidian-pro .panel-in{padding:clamp(26px,6vw,48px);position:relative;z-index:1}
.theme-obsidian-pro .field-label{justify-content:center;color:#e8dcc4;letter-spacing:.02em}
.theme-obsidian-pro .count{color:var(--accent)}
.theme-obsidian-pro .field-input{height:74px;background:#0a0a0c;border:1px solid #4a4233;border-radius:4px;font-size:clamp(1.5rem,5vw,2rem);letter-spacing:.26em;color:#f7ecd6;font-weight:400}
.theme-obsidian-pro .field-input:focus{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent),0 18px 40px -28px rgba(216,180,106,.55)}
.theme-obsidian-pro .field-input::placeholder{letter-spacing:.4em;color:#6d6353}
.theme-obsidian-pro .hint{text-align:center}
.theme-obsidian-pro .submit{background:linear-gradient(100deg,#b98d3f,#e7c987 48%,#b98d3f);color:#1a1408;border-radius:3px;letter-spacing:.02em;box-shadow:0 18px 40px -24px rgba(216,180,106,.7);position:relative;overflow:hidden}
.theme-obsidian-pro .submit::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.45) 50%,transparent 70%);transform:translateX(-120%);animation:obsidian-shine 6s ease-in-out infinite}
.theme-obsidian-pro .submit:hover:not(:disabled){box-shadow:0 22px 48px -22px rgba(216,180,106,.85)}
@keyframes obsidian-shine{0%,55%{transform:translateX(-120%)}75%,100%{transform:translateX(120%)}}
.theme-obsidian-pro .action{background:transparent;border-color:#3a3428;color:#e7dcc8}
.theme-obsidian-pro .action:hover{background:rgba(216,180,106,.07);border-color:var(--accent)}
.theme-obsidian-pro .plans-head{align-items:center;justify-content:center;text-align:center;flex-direction:column}
.theme-obsidian-pro .plans h2{font-weight:700;font-size:1.5rem}
.theme-obsidian-pro .plan-list{margin-top:18px}
.theme-obsidian-pro .plan{background:linear-gradient(180deg,#141416,#101012);border-color:#302b23;border-radius:4px;align-items:flex-start;flex-direction:column;gap:10px;padding:18px}
.theme-obsidian-pro .plan-end{flex-direction:row;align-items:baseline;gap:8px;width:100%;justify-content:space-between}
.theme-obsidian-pro .plan:hover{border-color:var(--accent);background:#181714}
.theme-obsidian-pro .plan-name{font-family:var(--font-display);font-size:1.15rem}
.theme-obsidian-pro .plan-price{font-weight:400;color:var(--price);font-size:1.4rem}
.theme-obsidian-pro .foot{justify-content:center;text-align:center;border-top:1px solid rgba(216,180,106,.12);padding-top:12px}
.theme-obsidian-pro .dev-credit a{border-color:rgba(216,180,106,.28)}
.theme-obsidian-pro .stat{background:#111113;border-color:#2d2922}
.theme-obsidian-pro .stat.hero{border-color:#4a3f2c}
.theme-obsidian-pro .btn-ghost{border-color:#3a3428}
.theme-obsidian-pro .btn-ghost:hover{background:#1a1916;border-color:var(--accent)}
.theme-obsidian-pro .done-mark{border-radius:4px;background:linear-gradient(140deg,#e7c987,#b98d3f);color:#1a1408}
.theme-obsidian-pro .progress{background:#221f1a}
.theme-obsidian-pro .progress i{background:linear-gradient(90deg,#b98d3f,#e7c987)}
.theme-obsidian-pro .sheet{border-radius:6px;border-color:#3a3428}
@media (min-width:900px){.theme-obsidian-pro .plan-list{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.theme-obsidian-pro .submit::after{display:none}}
`
  },
  {
    id: 'ocean-pulse',
    name: 'Ocean Pulse',
    title: 'أوشن بالس | الباشا نت',
    themeColor: '#061b2e',
    dark: true,
    brandSub: 'EL BASHA NET',
    kicker: 'DIGITAL OCEAN',
    heroTitle: 'اتصال هادئ. سرعة لا تتوقف.',
    heroText: 'شبكة الباشا نت بأسلوب بحري رقمي: واجهة مريحة، دخول سريع، وتغطية موثوقة.',
    plansTitle: 'باقات تناسب يومك',
    plansNote: 'اختر الباقة، ثم أدخل رقم الكرت. لا خطوات إضافية.',
    loginCta: 'اتصل الآن',
    statusTitle: 'أنت في قلب الشبكة',
    statusText: 'جلستك مستقرة. هذه صورة مباشرة عن اتصالك.',
    aloginTitle: 'تم الاتصال',
    aloginText: 'كرتك يعمل الآن. نأخذك إلى وجهتك.',
    logoutTitle: 'تم الفصل بأمان',
    logoutText: 'يمكنك العودة في أي وقت باستخدام الكرت نفسه.',
    logo: `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".65"/><path d="M10 38c6-6 12-6 18 0s12 6 18 0 8-4 8-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M17 46c5-4 10-4 15 0s10 4 15 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".6"/><path d="M22 25a14 14 0 0 1 20 0M26 20a8 8 0 0 1 12 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="15" r="2.4" fill="currentColor"/></svg>`,
    bg: `<div class="ocean-glow"></div><svg class="ocean-waves" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true"><path d="M0 210c180-90 360 90 540 0s360-90 540 0 300 40 360 10v200H0Z" fill="#0a3550" opacity=".55"/><path d="M0 270c200-70 380 70 580 0s400-70 580 0 240 30 280 10v140H0Z" fill="#0b4966" opacity=".45"/><path d="M0 320c220-60 400 60 620 0s380-50 560 0 220 20 260 10v90H0Z" fill="#0e607e" opacity=".35"/></svg><div class="ocean-orb ocean-orb-a"></div><div class="ocean-orb ocean-orb-b"></div>`,
    css: `
.theme-ocean-pulse{--dark:1;--bg:#061b2e;--ink:#eafaff;--muted:#9fc4d4;--surface:rgba(8,42,64,.72);--surface-solid:#082a40;--surface-2:rgba(12,60,86,.66);--surface-3:rgba(18,80,110,.72);--line:rgba(92,206,225,.22);--accent:#35d6e8;--accent-ink:#031a24;--accent-2:#2ee6c5;--ok:#54e6b0;--danger:#ff9a9a;--danger-bg:rgba(90,20,30,.55);--danger-ink:#ffdada;--danger-line:rgba(255,120,120,.35);--field-bg:rgba(3,24,36,.7);--field-line:rgba(92,206,225,.3);--focus-ring:0 0 0 4px rgba(53,214,232,.18);--chip-bg:rgba(53,214,232,.1);--chip-ink:#bff4fb;--busy-bg:rgba(53,214,232,.2);--busy-ink:#d8fbff;--price:#7ef0ff;--radius:24px;--radius-sm:16px;--panel-border:1px solid rgba(100,220,235,.24);--panel-shadow:0 30px 80px -45px rgba(0,220,255,.35);--scrim:rgba(1,12,20,.7);--page-max:1120px;--font:"EB Kufi",system-ui,sans-serif;--font-display:"EB Kufi",system-ui,sans-serif;--h1-track:-.02em}
.theme-ocean-pulse .bg{background:radial-gradient(80% 55% at 15% 0%,rgba(24,120,160,.35),transparent 65%),linear-gradient(180deg,#061b2e,#03121f 70%,#020d17)}
.ocean-waves{position:absolute;inset-inline:0;bottom:-2px;width:100%;height:46vh;min-height:280px}
.ocean-glow{position:absolute;inset:10% 0 auto;height:40vh;background:radial-gradient(closest-side,rgba(53,214,232,.12),transparent 70%)}
.ocean-orb{position:absolute;border-radius:50%;filter:blur(8px);opacity:.5;animation:ocean-float 12s ease-in-out infinite alternate}
.ocean-orb-a{width:220px;height:220px;inset:12% 8% auto auto;background:radial-gradient(circle,rgba(53,214,232,.4),transparent 68%)}
.ocean-orb-b{width:300px;height:300px;inset:auto auto 8% -6%;background:radial-gradient(circle,rgba(46,230,197,.25),transparent 68%);animation-delay:-4s}
@keyframes ocean-float{to{transform:translate3d(18px,-24px,0) scale(1.08)}}
.theme-ocean-pulse .brand-name{font-weight:800}
.theme-ocean-pulse .brand-mark{color:var(--accent);animation:ocean-breathe 4s ease-in-out infinite}
@keyframes ocean-breathe{0%,100%{filter:drop-shadow(0 0 0 rgba(53,214,232,0))}50%{filter:drop-shadow(0 0 10px rgba(53,214,232,.45))}}
.theme-ocean-pulse .net-pill{border:1px solid rgba(53,214,232,.25);background:rgba(53,214,232,.09);color:#bff4fb}
.theme-ocean-pulse .hero{max-width:38rem}
.theme-ocean-pulse .hero-kicker{color:var(--accent-2)}
.theme-ocean-pulse h1{color:#f0fdff;text-shadow:0 8px 30px rgba(0,180,220,.2)}
.theme-ocean-pulse .lede{color:#b7dce8}
.theme-ocean-pulse .panel{background:linear-gradient(160deg,rgba(10,52,76,.82),rgba(4,28,44,.88));border-radius:26px;box-shadow:0 30px 80px -50px rgba(0,220,255,.5);backdrop-filter:blur(6px)}
.theme-ocean-pulse .panel::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(120deg,rgba(255,255,255,.12),transparent 32%,transparent 70%,rgba(53,214,232,.1));pointer-events:none}
.theme-ocean-pulse .panel-in{position:relative;z-index:1}
.theme-ocean-pulse .field-input{background:rgba(2,20,31,.75);border:1px solid rgba(100,220,235,.35);border-radius:999px;color:#eaffff;font-weight:600}
.theme-ocean-pulse .field-input:focus{border-color:var(--accent);box-shadow:0 0 0 4px rgba(53,214,232,.16),0 0 34px -8px rgba(53,214,232,.4)}
.theme-ocean-pulse .submit{background:linear-gradient(100deg,#35d6e8,#2ee6c5);color:#03202a;border-radius:999px;box-shadow:0 16px 38px -20px rgba(53,214,232,.8)}
.theme-ocean-pulse .submit:hover:not(:disabled){box-shadow:0 20px 46px -18px rgba(53,214,232,.95)}
.theme-ocean-pulse .action{background:rgba(53,214,232,.06);border-color:rgba(53,214,232,.22);color:#d9fbff}
.theme-ocean-pulse .action:hover{background:rgba(53,214,232,.12);border-color:var(--accent)}
.theme-ocean-pulse .plan{background:rgba(4,34,52,.66);border-color:rgba(53,214,232,.2);border-radius:18px}
.theme-ocean-pulse .plan:hover{background:rgba(9,58,82,.8);border-color:var(--accent)}
.theme-ocean-pulse .plan-price{color:var(--price)}
.theme-ocean-pulse .stat{background:rgba(4,34,52,.66);border-color:rgba(53,214,232,.2)}
.theme-ocean-pulse .btn-ghost{border-color:rgba(53,214,232,.3)}
.theme-ocean-pulse .btn-ghost:hover{background:rgba(53,214,232,.08);border-color:var(--accent)}
.theme-ocean-pulse .done-mark{background:linear-gradient(140deg,#35d6e8,#2ee6c5);color:#03202a;border-radius:50%}
.theme-ocean-pulse .progress i{background:linear-gradient(90deg,#35d6e8,#2ee6c5)}
.theme-ocean-pulse .sheet{background:#062337;border-color:rgba(53,214,232,.28)}
.theme-ocean-pulse .foot{color:#8fb6c6}
@media (min-width:820px){.theme-ocean-pulse .stage{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)}.theme-ocean-pulse .hero{grid-column:1;align-self:center}.theme-ocean-pulse .panel{grid-column:2;grid-row:1/3}.theme-ocean-pulse .actions{grid-column:1;align-self:start}.theme-ocean-pulse .plans{grid-column:1/-1}}
@media (min-width:900px){.theme-ocean-pulse .plan-list{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.ocean-orb,.theme-ocean-pulse .brand-mark{animation:none}.theme-ocean-pulse .panel{backdrop-filter:none}}
`
  },
  {
    id: 'riyadh-vision',
    name: 'Riyadh Vision',
    title: 'رؤية الرياض | الباشا نت',
    themeColor: '#e8dcc8',
    dark: false,
    brandSub: 'EL BASHA NET',
    kicker: 'ARABIC MODERN',
    heroTitle: 'شبكة بروح الرياض.',
    heroText: 'هندسة عربية معاصرة، وضوح في كل تفصيل، واتصال يليق بمكانك.',
    plansTitle: 'باقات الشبكة',
    plansNote: 'أسعار واضحة ومدد محددة. اختر الباقة ثم أدخل الكرت.',
    loginCta: 'ادخل الشبكة',
    statusTitle: 'اتصالك مستقر',
    statusText: 'تفاصيل الجلسة أمامك، بتصميم هادئ وواضح.',
    aloginTitle: 'أهلاً بك',
    aloginText: 'تم تفعيل كرتك. وجهتك على بعد خطوة.',
    logoutTitle: 'انتهت الجلسة',
    logoutText: 'خرجت بأمان. يمكنك العودة بالكرت نفسه.',
    logo: `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3l7.6 14.4L54 14l-3.4 15.6L64 32l-13.4 2.4L54 50l-14.4-3.4L32 61l-7.6-14.4L10 50l3.4-15.6L0 32l13.4-2.4L10 14l14.4 3.4Z" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".35"/><path d="M20 42V27c0-6.6 5.4-12 12-12s12 5.4 12 12v15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M25 42V28c0-3.9 3.1-7 7-7s7 3.1 7 7v14" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/><path d="M20 42h24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    bg: `<div class="riyadh-pattern"></div><div class="riyadh-arches"></div><div class="riyadh-sun"></div>`,
    css: `
.theme-riyadh-vision{--bg:#e8dcc8;--ink:#14261f;--muted:#6b6252;--surface:#faf6ee;--surface-solid:#faf6ee;--surface-2:#f1e9da;--surface-3:#e8ddc9;--line:#d7c8ad;--accent:#0f3d33;--accent-ink:#f7f1e4;--accent-2:#b08d4f;--ok:#2f7a5f;--danger:#9b2c2c;--danger-bg:#f7e3de;--danger-ink:#6d1717;--danger-line:#e2b8aa;--field-bg:#fffdf8;--field-line:#cdbb9c;--focus-ring:0 0 0 4px rgba(15,61,51,.14);--chip-bg:#eee4d1;--chip-ink:#0f3d33;--busy-bg:#d9cfbd;--busy-ink:#4d4638;--price:#0f3d33;--radius:18px;--radius-sm:12px;--panel-border:1px solid #d7c8ad;--panel-shadow:0 40px 80px -55px rgba(80,60,30,.45);--scrim:rgba(20,38,31,.55);--page-max:1000px;--font:"EB Kufi",system-ui,sans-serif;--font-display:"EB Naskh","EB Kufi",serif;--h1-track:-.01em}
.theme-riyadh-vision .bg{background:linear-gradient(180deg,#efe5d4,#e6d8c0 70%,#dfd0b5)}
.riyadh-pattern{position:absolute;inset:0;opacity:.4;background-image:repeating-linear-gradient(45deg,rgba(15,61,51,.09) 0 1px,transparent 1px 26px),repeating-linear-gradient(-45deg,rgba(15,61,51,.09) 0 1px,transparent 1px 26px);mask-image:linear-gradient(180deg,#000,transparent 82%)}
.riyadh-sun{position:absolute;inset:8% 12% auto auto;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(176,141,79,.22),transparent 68%)}
.riyadh-arches{position:absolute;inset:auto 0 0;height:38vh;background:radial-gradient(60% 100% at 50% 100%,rgba(15,61,51,.1),transparent 70%);clip-path:polygon(0 100%,0 55%,8% 55%,8% 40%,16% 40%,16% 55%,24% 55%,24% 32%,32% 32%,32% 55%,40% 55%,40% 24%,48% 24%,48% 55%,56% 55%,56% 32%,64% 32%,64% 55%,72% 55%,72% 40%,80% 40%,80% 55%,88% 55%,88% 44%,96% 44%,96% 55%,100% 55%,100% 100%)}
.theme-riyadh-vision .topbar{border-bottom:1px solid rgba(15,61,51,.14);padding-bottom:8px}
.theme-riyadh-vision .brand-mark{color:var(--accent)}
.theme-riyadh-vision .brand-name{font-family:var(--font-display);font-weight:700;font-size:1.55rem;color:var(--accent)}
.theme-riyadh-vision .brand-sub{color:var(--accent-2);letter-spacing:.26em}
.theme-riyadh-vision .net-pill{background:#f5eedf;border:1px solid #d7c8ad;color:#0f3d33}
.theme-riyadh-vision .hero{text-align:center;align-items:center;max-width:none;padding-block:clamp(8px,3vw,22px)}
.theme-riyadh-vision .hero-kicker{color:var(--accent-2);letter-spacing:.24em}
.theme-riyadh-vision h1{color:var(--accent);font-weight:700}
.theme-riyadh-vision .lede{color:#5d5546;max-width:52ch}
.theme-riyadh-vision .panel{border-radius:140px 140px 18px 18px;background:linear-gradient(180deg,#fbf8f1,#f6efe2);border:1px solid #d3c2a4;box-shadow:0 40px 80px -55px rgba(80,60,30,.5)}
.theme-riyadh-vision .panel::before{content:"";position:absolute;inset:10px;border:1px solid rgba(176,141,79,.35);border-radius:130px 130px 12px 12px;pointer-events:none}
.theme-riyadh-vision .panel-in{padding:clamp(72px,16vw,104px) clamp(20px,5vw,36px) clamp(24px,5vw,36px);position:relative;z-index:1}
.theme-riyadh-vision .field-label{justify-content:center;color:#3c4a41}
.theme-riyadh-vision .field-input{background:#fffdf8;border:1.5px solid #cdbb9c;border-radius:10px;color:#14261f;font-weight:600}
.theme-riyadh-vision .field-input:focus{border-color:var(--accent);box-shadow:0 0 0 4px rgba(15,61,51,.12)}
.theme-riyadh-vision .submit{background:var(--accent);color:#f7f1e4;border-radius:10px;box-shadow:0 16px 34px -22px rgba(15,61,51,.7)}
.theme-riyadh-vision .submit:hover:not(:disabled){background:#155446}
.theme-riyadh-vision .action{background:#f4ecdd;border-color:#d7c8ad;color:#0f3d33}
.theme-riyadh-vision .action:hover{background:#ece0cc;border-color:var(--accent)}
.theme-riyadh-vision .plans-head{justify-content:center;text-align:center;flex-direction:column}
.theme-riyadh-vision .plan{background:#fbf7ef;border-color:#d7c8ad;border-radius:12px;position:relative;padding-inline-start:34px}
.theme-riyadh-vision .plan::before{content:"✦";position:absolute;inset-inline-start:14px;top:50%;transform:translateY(-50%);color:var(--accent-2);font-size:1rem}
.theme-riyadh-vision .plan:hover{border-color:var(--accent);background:#fffdf8}
.theme-riyadh-vision .plan-price{color:var(--accent)}
.theme-riyadh-vision .stat{background:#f4ecdd;border-color:#d7c8ad}
.theme-riyadh-vision .stat.hero{background:#0f3d33;border-color:#0f3d33}
.theme-riyadh-vision .stat.hero dt{color:#c9b98f}
.theme-riyadh-vision .stat.hero dd{color:#f3d99b}
.theme-riyadh-vision .btn-ghost{border-color:#cbb894}
.theme-riyadh-vision .btn-ghost:hover{background:#f1e7d5;border-color:var(--accent)}
.theme-riyadh-vision .done-mark{background:var(--accent);color:#f3d99b;border-radius:50% 50% 8px 8px}
.theme-riyadh-vision .progress{background:#e4d8c3}
.theme-riyadh-vision .progress i{background:linear-gradient(90deg,#0f3d33,#b08d4f)}
.theme-riyadh-vision .sheet{background:#fbf8f1;border-color:#d3c2a4;border-radius:18px}
.theme-riyadh-vision .foot{color:#6b6252;border-top:1px solid rgba(15,61,51,.12);padding-top:12px}
@media (min-width:900px){.theme-riyadh-vision .plan-list{grid-template-columns:repeat(4,minmax(0,1fr))}.theme-riyadh-vision .plan{padding-inline-start:18px;flex-direction:column;align-items:flex-start}.theme-riyadh-vision .plan::before{display:none}}
@media (max-width:420px){.theme-riyadh-vision .panel{border-radius:90px 90px 16px 16px}.theme-riyadh-vision .panel::before{border-radius:82px 82px 10px 10px}}
`
  },
  {
    id: 'apple-clean',
    name: 'Apple Clean Connect',
    title: 'كليك كونكت | الباشا نت',
    themeColor: '#ffffff',
    dark: false,
    brandSub: 'EL BASHA NET',
    kicker: 'SIMPLE. FAST. CLEAN.',
    heroTitle: 'اتصال بلا تعقيد.',
    heroText: 'شبكة الباشا نت بتجربة نظيفة: رقم الكرت، زر واحد، وإنترنت جاهز.',
    plansTitle: 'الباقات',
    plansNote: 'كل ما تحتاجه في سطر واحد.',
    loginCta: 'متابعة',
    statusTitle: 'متصل',
    statusText: 'كل شيء يعمل كما ينبغي.',
    aloginTitle: 'تم الاتصال',
    aloginText: 'جاهز للمتابعة.',
    logoutTitle: 'تم تسجيل الخروج',
    logoutText: 'يمكنك الدخول مرة أخرى في أي وقت.',
    logo: `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><rect x="3" y="3" width="58" height="58" rx="16" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".18"/><path d="M16 30a22 22 0 0 1 32 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M23 37a13 13 0 0 1 18 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="32" cy="45" r="3" fill="currentColor"/></svg>`,
    bg: `<div class="apple-orb"></div><div class="apple-grid"></div>`,
    css: `
.theme-apple-clean{--bg:#f5f5f7;--ink:#1d1d1f;--muted:#6e6e73;--surface:#ffffff;--surface-solid:#ffffff;--surface-2:#f5f5f7;--surface-3:#ececef;--line:#e3e3e6;--accent:#0066cc;--accent-ink:#ffffff;--accent-2:#0071e3;--ok:#1f9d55;--danger:#c4271d;--danger-bg:#fff1ef;--danger-ink:#8e1b14;--danger-line:#f0c4bf;--field-bg:#f5f5f7;--field-line:#e3e3e6;--focus-ring:0 0 0 4px rgba(0,102,204,.18);--chip-bg:#f0f0f2;--chip-ink:#3a3a3c;--busy-bg:#d9d9de;--busy-ink:#5a5a5f;--price:#1d1d1f;--radius:28px;--radius-sm:16px;--panel-border:1px solid #ededf0;--panel-shadow:0 20px 60px -35px rgba(0,0,0,.25);--scrim:rgba(0,0,0,.45);--page-max:760px;--font:"EB Kufi",system-ui,-apple-system,"Segoe UI",sans-serif;--font-display:"EB Kufi",system-ui,-apple-system,"Segoe UI",sans-serif;--h1:clamp(2rem,6vw,3.2rem);--h1-track:-.03em}
.theme-apple-clean .bg{background:radial-gradient(80% 60% at 50% 0%,#ffffff,transparent 70%),#f5f5f7}
.apple-orb{position:absolute;inset:6% auto auto 50%;width:340px;height:340px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,rgba(0,113,227,.1),transparent 68%)}
.apple-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(0,0,0,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.025) 1px,transparent 1px);background-size:56px 56px;mask-image:linear-gradient(180deg,transparent,#000 25%,transparent 85%)}
.theme-apple-clean .topbar{justify-content:center;padding-block:4px}
.theme-apple-clean .brand{gap:10px}
.theme-apple-clean .brand-mark{width:42px;height:42px;color:#1d1d1f}
.theme-apple-clean .brand-name{font-weight:700;font-size:1.25rem;letter-spacing:-.02em}
.theme-apple-clean .brand-sub{font-size:.58rem;letter-spacing:.2em;color:#86868b}
.theme-apple-clean .net-pill{position:absolute;inset-inline-end:var(--pad);background:#fff;border:1px solid #e8e8ec;color:#3a3a3c;box-shadow:0 2px 8px rgba(0,0,0,.04)}
.theme-apple-clean .hero{text-align:center;align-items:center;max-width:none;padding-block:clamp(18px,5vw,40px) 4px}
.theme-apple-clean .hero-kicker{color:var(--accent);letter-spacing:.16em;font-size:.7rem}
.theme-apple-clean h1{font-weight:700;color:#1d1d1f}
.theme-apple-clean .lede{color:#6e6e73;max-width:48ch}
.theme-apple-clean .stage{gap:16px}
.theme-apple-clean .panel{border-radius:28px;background:#fff;box-shadow:0 24px 70px -40px rgba(0,0,0,.3);border:1px solid #f0f0f3}
.theme-apple-clean .panel-in{padding:clamp(24px,6vw,40px)}
.theme-apple-clean .field-label{justify-content:center;color:#3a3a3c;font-weight:600}
.theme-apple-clean .field-input{height:76px;background:#f5f5f7;border:1.5px solid transparent;border-radius:18px;color:#1d1d1f;font-size:clamp(1.5rem,5vw,1.9rem);letter-spacing:.18em;font-weight:600}
.theme-apple-clean .field-input:focus{background:#fff;border-color:#0071e3;box-shadow:0 0 0 4px rgba(0,113,227,.14)}
.theme-apple-clean .field-input::placeholder{color:#a1a1a6;letter-spacing:.3em}
.theme-apple-clean .hint{text-align:center;color:#86868b}
.theme-apple-clean .submit{background:#0066cc;color:#fff;border-radius:999px;font-weight:600;font-size:1.0625rem;box-shadow:none}
.theme-apple-clean .submit:hover:not(:disabled){background:#0071e3}
.theme-apple-clean .action{background:#f5f5f7;border-color:transparent;border-radius:16px;color:#1d1d1f}
.theme-apple-clean .action svg{color:#0066cc}
.theme-apple-clean .action:hover{background:#ececef}
.theme-apple-clean .plans{background:#fff;border:1px solid #f0f0f3;border-radius:24px;padding:20px}
.theme-apple-clean .plans-head{padding-inline:4px}
.theme-apple-clean .plans h2{font-size:1.1rem;font-weight:600;letter-spacing:-.01em}
.theme-apple-clean .plans-note{font-size:.84rem;color:#86868b}
.theme-apple-clean .plan-list{margin-top:10px;gap:0}
.theme-apple-clean .plan{background:none;border:0;border-radius:0;border-bottom:1px solid #ededf0;padding:14px 4px}
.theme-apple-clean .plan:last-child{border-bottom:0}
.theme-apple-clean .plan:hover{background:#fafafc}
.theme-apple-clean .plan-price{font-weight:600;font-size:1.05rem}
.theme-apple-clean .plan-meta{color:#86868b}
.theme-apple-clean .stat{background:#f5f5f7;border-color:transparent;border-radius:16px}
.theme-apple-clean .stat.hero{background:#1d1d1f;border-color:#1d1d1f}
.theme-apple-clean .stat.hero dt{color:#a1a1a6}
.theme-apple-clean .stat.hero dd{color:#fff}
.theme-apple-clean .btn-ghost{border-color:#e3e3e6;border-radius:999px}
.theme-apple-clean .btn-ghost:hover{background:#f5f5f7;border-color:#d1d1d6}
.theme-apple-clean .done-mark{background:#0066cc;color:#fff;border-radius:50%}
.theme-apple-clean .progress{background:#ededf0}
.theme-apple-clean .progress i{background:#0066cc}
.theme-apple-clean .sheet{border-radius:24px;border-color:#ededf0}
.theme-apple-clean .foot{justify-content:center;text-align:center;color:#86868b}
.theme-apple-clean .dev-credit a{border-color:#e3e3e6;background:#fff}
@media (min-width:600px){.theme-apple-clean .plan-list{grid-template-columns:1fr 1fr}.theme-apple-clean .plan:nth-last-child(2){border-bottom:0}}
@media (min-width:820px){.theme-apple-clean .stage{grid-template-columns:minmax(0,1fr)}.theme-apple-clean .hero,.theme-apple-clean .plans,.theme-apple-clean .actions{grid-column:1}}
@media (max-width:520px){.theme-apple-clean .net-pill{position:static;margin-inline-start:auto}}
`
  },
  {
    id: 'holographic-future',
    name: 'Holographic Future',
    title: 'هولوغرافيك | الباشا نت',
    themeColor: '#070714',
    dark: true,
    brandSub: 'EL BASHA NET',
    kicker: 'NEXT-GEN NETWORK',
    heroTitle: 'المستقبل متصل.',
    heroText: 'شبكة الباشا نت بتجربة هولوغرافية: طبقات ضوء، واجهة ذكية، واتصال فوري.',
    plansTitle: 'وحدات الاتصال',
    plansNote: 'اختر وحدة، أدخل الكرت، وابدأ.',
    loginCta: 'تفعيل الاتصال',
    statusTitle: 'الاتصال نشط',
    statusText: 'كل الأنظمة تعمل. بياناتك لحظية.',
    aloginTitle: 'تم التفعيل',
    aloginText: 'بوابة الشبكة مفتوحة. جارٍ الانتقال.',
    logoutTitle: 'تم إنهاء الاتصال',
    logoutText: 'خرجت من الشبكة. يمكنك إعادة التفعيل بالكرت نفسه.',
    logo: `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3 57 17.5v29L32 61 7 46.5v-29Z" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".7"/><path d="M32 10 50 20.5v23L32 54 14 43.5v-23Z" fill="none" stroke="currentColor" stroke-width=".6" opacity=".4"/><path d="M20 39 26 21l6 10 6-10 6 18Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M20 42h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="17" r="2.2" fill="currentColor"/></svg>`,
    bg: `<div class="holo-aurora"></div><div class="holo-grid"></div><div class="holo-scan"></div><div class="holo-noise"></div>`,
    css: `
.theme-holographic-future{--dark:1;--bg:#070714;--ink:#f2f0ff;--muted:#a7a3c8;--surface:#0d0c20;--surface-solid:#0d0c20;--surface-2:#12112b;--surface-3:#19173a;--line:#2a2750;--accent:#22d3ee;--accent-ink:#041018;--accent-2:#a78bfa;--ok:#4ade80;--danger:#ff8fa3;--danger-bg:#2a1020;--danger-ink:#ffd6df;--danger-line:#5c2540;--field-bg:#08071a;--field-line:#2f2b5c;--focus-ring:0 0 0 4px rgba(34,211,238,.18);--chip-bg:#141233;--chip-ink:#d8d4ff;--busy-bg:#24214a;--busy-ink:#cfcaff;--price:#67e8f9;--radius:18px;--radius-sm:10px;--panel-border:1px solid transparent;--panel-shadow:0 40px 100px -50px rgba(124,58,237,.55);--scrim:rgba(3,2,12,.75);--page-max:1120px;--font:"EB Kufi",system-ui,sans-serif;--font-display:"EB Kufi",system-ui,sans-serif;--h1-track:-.02em}
.theme-holographic-future .bg{background:radial-gradient(70% 50% at 50% -10%,rgba(124,58,237,.3),transparent 65%),radial-gradient(50% 40% at 90% 90%,rgba(34,211,238,.14),transparent 70%),#070714}
.holo-aurora{position:absolute;inset:-10% 0 auto;height:55vh;background:conic-gradient(from 180deg at 50% 0%,rgba(124,58,237,.18),rgba(34,211,238,.16),rgba(167,139,250,.12),transparent 70%);filter:blur(18px);animation:holo-hue 14s linear infinite}
@keyframes holo-hue{to{filter:blur(18px) hue-rotate(30deg)}}
.holo-grid{position:absolute;inset:auto 0 0;height:52vh;background-image:linear-gradient(rgba(34,211,238,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(124,58,237,.12) 1px,transparent 1px);background-size:48px 48px;transform:perspective(380px) rotateX(58deg);transform-origin:bottom;mask-image:linear-gradient(transparent,#000 30%)}
.holo-scan{position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(255,255,255,.025) 0 1px,transparent 1px 4px);opacity:.5}
.holo-noise{position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 50%,transparent 55%,rgba(0,0,0,.55))}
.theme-holographic-future .brand-mark{color:var(--accent);filter:drop-shadow(0 0 8px rgba(34,211,238,.35))}
.theme-holographic-future .brand-name{font-weight:800;background:linear-gradient(90deg,#a78bfa,#22d3ee,#a78bfa);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:holo-text 6s linear infinite}
@keyframes holo-text{to{background-position:-200% 0}}
.theme-holographic-future .brand-sub{color:#8f8ab8}
.theme-holographic-future .net-pill{border:1px solid rgba(34,211,238,.25);background:rgba(34,211,238,.08);color:#bff8ff}
.theme-holographic-future .hero-kicker{color:var(--accent-2)}
.theme-holographic-future h1{background:linear-gradient(100deg,#fff,#c4b5fd 45%,#67e8f9);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.theme-holographic-future .lede{color:#b9b5d8}
.theme-holographic-future .panel{background:linear-gradient(160deg,rgba(17,15,42,.96),rgba(8,7,24,.98)) padding-box,conic-gradient(from 140deg,rgba(167,139,250,.8),rgba(34,211,238,.7),rgba(124,58,237,.25),rgba(167,139,250,.8)) border-box;border:1px solid transparent;border-radius:20px;box-shadow:0 40px 100px -55px rgba(124,58,237,.7)}
.theme-holographic-future .panel::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(120deg,rgba(34,211,238,.08),transparent 35%,transparent 70%,rgba(167,139,250,.08));pointer-events:none}
.theme-holographic-future .panel-in{position:relative;z-index:1}
.theme-holographic-future .field-input{background:#07061a;border:1px solid #3b3570;border-radius:8px;color:#e9e7ff;font-weight:600;box-shadow:inset 0 0 24px rgba(34,211,238,.05)}
.theme-holographic-future .field-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(34,211,238,.14),inset 0 0 30px rgba(34,211,238,.08)}
.theme-holographic-future .submit{background:linear-gradient(100deg,#a78bfa,#22d3ee);color:#061018;border-radius:8px;font-weight:800;position:relative;overflow:hidden}
.theme-holographic-future .submit::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.5) 50%,transparent 65%);transform:translateX(-120%);animation:holo-shine 5s ease-in-out infinite}
@keyframes holo-shine{0%,50%{transform:translateX(-120%)}75%,100%{transform:translateX(120%)}}
.theme-holographic-future .action{background:rgba(18,17,43,.8);border-color:#302b5c;color:#e6e3ff}
.theme-holographic-future .action:hover{background:#19173a;border-color:var(--accent)}
.theme-holographic-future .plan{background:linear-gradient(160deg,rgba(18,17,43,.9),rgba(10,9,28,.95));border-color:#302b5c;border-radius:10px;position:relative}
.theme-holographic-future .plan::before,.theme-holographic-future .plan::after{content:"";position:absolute;width:10px;height:10px;border-color:var(--accent);border-style:solid;opacity:.6}
.theme-holographic-future .plan::before{inset:6px auto auto 6px;border-width:1px 0 0 1px}
.theme-holographic-future .plan::after{inset:auto 6px 6px auto;border-width:0 1px 1px 0}
.theme-holographic-future .plan:hover{border-color:var(--accent);background:#151338}
.theme-holographic-future .plan-price{color:var(--price)}
.theme-holographic-future .stat{background:rgba(18,17,43,.8);border-color:#302b5c}
.theme-holographic-future .stat.hero{border-color:rgba(34,211,238,.4)}
.theme-holographic-future .btn-ghost{border-color:#3b3570}
.theme-holographic-future .btn-ghost:hover{background:#141233;border-color:var(--accent)}
.theme-holographic-future .done-mark{background:linear-gradient(140deg,#a78bfa,#22d3ee);color:#061018;border-radius:8px}
.theme-holographic-future .progress{background:#1a1838}
.theme-holographic-future .progress i{background:linear-gradient(90deg,#a78bfa,#22d3ee)}
.theme-holographic-future .sheet{background:#0d0c20;border-color:#3b3570}
.theme-holographic-future .foot{color:#8f8ab8}
@media (min-width:820px){.theme-holographic-future .stage{grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr)}.theme-holographic-future .hero{grid-column:1/-1}.theme-holographic-future .panel{grid-column:2;grid-row:2/4}.theme-holographic-future .plans{grid-column:1;grid-row:2}.theme-holographic-future .actions{grid-column:1;grid-row:3;align-self:end}}
@media (min-width:900px){.theme-holographic-future .plan-list{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.holo-aurora,.theme-holographic-future .brand-name,.theme-holographic-future .submit::after{animation:none}}
`
  }
];
