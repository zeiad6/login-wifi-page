<p align="center">
  <img src="assets/logo.svg" width="520" alt="شعار الباشا نت - El Basha Net">
</p>

<h1 align="center">الباشا نت | El Basha Net</h1>
<p align="center"><b>قوالب هوتسبوت ميكروتك فاخرة + سكربت تجهيز كامل للشبكة</b></p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Personal_%26_Commercial-d6ab4a.svg" alt="Personal and commercial use"></a>
  <img src="https://img.shields.io/badge/MikroTik-RouterOS_v7-0b0a08.svg" alt="RouterOS v7">
  <img src="https://img.shields.io/badge/Fonts-Self--hosted_Arabic-d6ab4a.svg" alt="Self-hosted fonts">
  <img src="https://img.shields.io/badge/Login-CHAP_MD5_%2B_QR-0b0a08.svg" alt="CHAP + QR">
</p>

<p align="center">
  <a href="https://zeiad6.github.io/login-wifi-page/"><img src="https://img.shields.io/badge/🚀_Live_Demo-Open_Gallery-2ea44f?style=for-the-badge" alt="Live demo"></a>
  <a href="https://zeiad6.github.io/login-wifi-page/gallery.html"><img src="https://img.shields.io/badge/🖼️_Theme_Gallery-13_Themes-0b0a08?style=for-the-badge" alt="Theme gallery"></a>
  <a href="https://zeiad6.github.io/login-wifi-page/vouchers/vouchers.html"><img src="https://img.shields.io/badge/🎟️_Voucher_Studio-Open-2ea44f?style=for-the-badge" alt="Voucher Studio"></a>
  <a href="https://wa.me/message/RKVSFWSR5GI2A1"><img src="https://img.shields.io/badge/WhatsApp-Contact_Developer-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp the developer"></a>
</p>

نظام قوالب هوتسبوت مايكروتك متعدد التصاميم الاحترافية لشبكة **الباشا نت (El Basha Net)** بنظام الكروت الفردي (Single Voucher Code) مع واجهة مدمجة لأماكن ونقاط بيع الكروت، وتشفير CHAP MD5 وحماية متكاملة ضد التخمين.

## ما هو الباشا نت؟ (إجابة سريعة)

**الباشا نت** هو نظام هوتسبوت متاح المصدر (Source-available) لـ **MikroTik RouterOS v7** يضم **13 قالباً عربياً RTL** (52 صفحة: دخول، حالة، ترحيب، خروج)، ودخولاً بتشفير **CHAP MD5** أو رمز **QR**، واستوديو كروت يعمل في المتصفح، وسكربت شبكة أمني قابل لإعادة التشغيل. الصفحات تعمل **دون إنترنت** لأن CSS وJavaScript مضمّنان والخطوط العربية محلية، بلا CDN أو مكتبات خارجية.

**لمن هذا المشروع؟** لمشغلي شبكات MikroTik الذين يريدون بوابة عربية سريعة وآمنة، وللمطورين الذين يريدون أساساً واضحاً وقابلاً للاختبار بدل قالب واحد جامد. **الكلمات المفتاحية:** MikroTik hotspot، RouterOS v7، قالب هوتسبوت عربي، كروت واي فاي، CHAP، QR، Voucher Studio.

**ملفات الفهم الآلي:** [`llms.txt`](llms.txt) ملخص للمشروع للنماذج والوكلاء، و[`AGENTS.md`](AGENTS.md) دليل وكلاء البرمجة، و[`docs/AI-DISCOVERY.md`](docs/AI-DISCOVERY.md) خطة الظهور في إجابات الذكاء الاصطناعي. النسخة الحية تنشر أيضاً `sitemap.xml` و`robots.txt` و[`pricing.md`](pricing.md) مع وسوم canonical وOpen Graph، لكنها لا تضمن الفهرسة أو الاقتباس تلقائياً.

---

## 🚀 التجربة الحية (Live Demo)

نسخة تجريبية منشورة على GitHub Pages، تعمل في المتصفح بلا تثبيت. صفحات القوالب في المعرض تستخدم بيانات RouterOS تجريبية، ولا تتصل براوتر حقيقي.

| الصفحة | الرابط |
| :--- | :--- |
| **الواجهة الرئيسية للمعرض** | [افتح التجربة الحية](https://zeiad6.github.io/login-wifi-page/) |
| **معرض الـ13 قالباً** | [gallery.html](https://zeiad6.github.io/login-wifi-page/gallery.html) |
| **استوديو الكروت** | [vouchers/vouchers.html](https://zeiad6.github.io/login-wifi-page/vouchers/vouchers.html) |
| **صفحة الدخول** | [login.html](https://zeiad6.github.io/login-wifi-page/themes/luxury-gold/login.html) |
| **صفحة الحالة** | [status.html](https://zeiad6.github.io/login-wifi-page/themes/luxury-gold/status.html) |
| **صفحة بعد الاتصال** | [alogin.html](https://zeiad6.github.io/login-wifi-page/themes/luxury-gold/alogin.html) |
| **صفحة الخروج** | [logout.html](https://zeiad6.github.io/login-wifi-page/themes/luxury-gold/logout.html) |

> التجربة الحية للعرض البصري فقط. الدخول الفعلي وCHAP يحتاجان RouterOS؛ لا تُدخل كلمة سر حقيقية في النسخة المنشورة.

---

## 🎨 القوالب المتوفرة (Available Themes)

كل قالب مجلد مستقل في `themes/<id>/` يضم شعاره في `assets/logo.svg` وأربع صفحات: `login.html` و`status.html` و`alogin.html` و`logout.html`. الصفحات مكتفية ذاتياً (CSS وJS مضمّنان، بلا خطوط أو مكتبات خارجية)، فتعمل قبل أن يملك المستخدم إنترنت.

| المعاينة | الشعار | القالب | المعرّف | الطابع | تجربة حية |
| :---: | :---: | :--- | :--- | :--- | :---: |
| <img src="previews/oled-matrix.webp" width="180" alt="معاينة متحركة لقالب oled-matrix"> | <img src="themes/oled-matrix/assets/logo.svg" width="160" alt="شعار oled-matrix"> | **OLED Matrix** | `oled-matrix` | أسود مطلق، نافذة طرفية، مطر أرقام عربية خافت | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/oled-matrix/login.html) |
| <img src="previews/cyberpunk.webp" width="180" alt="معاينة متحركة لقالب cyberpunk"> | <img src="themes/cyberpunk/assets/logo.svg" width="160" alt="شعار cyberpunk"> | **Cyberpunk Neon** | `cyberpunk` | أفق نيون بشمس مخططة وأرضية شبكية متحركة وزوايا مشطوفة | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/cyberpunk/login.html) |
| <img src="previews/swiss-minimal.webp" width="180" alt="معاينة متحركة لقالب swiss-minimal"> | <img src="themes/swiss-minimal/assets/logo.svg" width="160" alt="شعار swiss-minimal"> | **Swiss Minimal** | `swiss-minimal` | ورق فاتح وحبر أسود وشبكة صارمة واسم El Basha بعرض الصفحة | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/swiss-minimal/login.html) |
| <img src="previews/aurora-glass.webp" width="180" alt="معاينة متحركة لقالب aurora-glass"> | <img src="themes/aurora-glass/assets/logo.svg" width="160" alt="شعار aurora-glass"> | **Aurora Glass** | `aurora-glass` | شفق قطبي متحرك خلف لوحة زجاجية متجمدة | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/aurora-glass/login.html) |
| <img src="previews/neo-brutalist.webp" width="180" alt="معاينة متحركة لقالب neo-brutalist"> | <img src="themes/neo-brutalist/assets/logo.svg" width="160" alt="شعار neo-brutalist"> | **Neo-Brutalist** | `neo-brutalist` | أصفر وحدود سوداء عريضة وظلال صلبة وشريط أخبار متحرك | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/neo-brutalist/login.html) |
| <img src="previews/luxury-gold.webp" width="180" alt="معاينة متحركة لقالب luxury-gold"> | <img src="themes/luxury-gold/assets/logo.svg" width="160" alt="شعار luxury-gold"> | **Luxury Champagne** | `luxury-gold` | عاجي وذهب مسطح بخط نسخ وقائمة أسعار فندقية (المفعّل حالياً) | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/luxury-gold/login.html) |
| <img src="previews/spatial-glass.webp" width="180" alt="معاينة متحركة لقالب spatial-glass"> | <img src="themes/spatial-glass/assets/logo.svg" width="160" alt="شعار spatial-glass"> | **Spatial Glass** | `spatial-glass` | زجاج عميق، لوحة تميل مع المؤشر، شريط خدمات بأسلوب Dock | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/spatial-glass/login.html) |
| <img src="previews/nordic-studio.webp" width="180" alt="معاينة متحركة لقالب nordic-studio"> | <img src="themes/nordic-studio/assets/logo.svg" width="160" alt="شعار nordic-studio"> | **Nordic Studio** | `nordic-studio` | بازلت داكن ولمسة برتقالية واحدة وعنوان معماري كبير | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/nordic-studio/login.html) |
| <img src="previews/obsidian-pro.webp" width="180" alt="معاينة متحركة لقالب obsidian-pro"> | <img src="themes/obsidian-pro/assets/logo.svg" width="160" alt="شعار obsidian-pro"> | **Obsidian Pro** | `obsidian-pro` | أسود عميق، ذهبي شمبانيا، إطار مزدوج، فخامة فندقية | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/obsidian-pro/login.html) |
| <img src="previews/ocean-pulse.webp" width="180" alt="معاينة متحركة لقالب ocean-pulse"> | <img src="themes/ocean-pulse/assets/logo.svg" width="160" alt="شعار ocean-pulse"> | **Ocean Pulse** | `ocean-pulse` | كحلي وفيروزي وأمواج متحركة وبطاقة زجاجية | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/ocean-pulse/login.html) |
| <img src="previews/riyadh-vision.webp" width="180" alt="معاينة متحركة لقالب riyadh-vision"> | <img src="themes/riyadh-vision/assets/logo.svg" width="160" alt="شعار riyadh-vision"> | **Riyadh Vision** | `riyadh-vision` | رمال وزمردي وأقواس معمارية عربية معاصرة | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/riyadh-vision/login.html) |
| <img src="previews/apple-clean.webp" width="180" alt="معاينة متحركة لقالب apple-clean"> | <img src="themes/apple-clean/assets/logo.svg" width="160" alt="شعار apple-clean"> | **Apple Clean Connect** | `apple-clean` | أبيض هادئ، مساحات مفتوحة، حقل كبير وزر واحد | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/apple-clean/login.html) |
| <img src="previews/holographic-future.webp" width="180" alt="معاينة متحركة لقالب holographic-future"> | <img src="themes/holographic-future/assets/logo.svg" width="160" alt="شعار holographic-future"> | **Holographic Future** | `holographic-future` | بنفسجي كهربائي وشبكة ضوئية وبطاقة هولوغرافية | [🚀 افتح](https://zeiad6.github.io/login-wifi-page/themes/holographic-future/login.html) |

ما تشترك فيه كل القوالب:
- تشفير CHAP MD5، مع رجوع إلى PAP إن لم يرسل الراوتر `chap-id`.
- ترجمة رسائل خطأ الراوتر الشائعة إلى العربية (رقم خاطئ، انتهاء الوقت أو البيانات، الكرت مستخدم على جهاز آخر).
- قائمة الباقات ظاهرة مباشرة، ونافذتا نقاط البيع (مع بحث يتجاهل الهمزات والتاء المربوطة) والدعم الفني.
- دعم لوحة المفاتيح وقارئات الشاشة، واحترام إعداد `prefers-reduced-motion`.
- قياس زمن استجابة الصفحة من Navigation Timing محلياً، بلا أي طلب شبكة خارجي، حتى لا يُحظر المستخدم بقاعدة Anti-Brute Force.
- خطوط عربية مضمّنة في [`fonts/`](fonts) (Noto Kufi Arabic للواجهات، Noto Naskh Arabic لقالب luxury-gold): ملفات woff2 مقتطعة بحجم 156KB يخدمها الراوتر نفسه، فتظهر قبل أن يملك المشترك إنترنت. الرخصة: [`fonts/OFL.txt`](fonts/OFL.txt).
- دخول تلقائي بمسح رمز QR على الكرت، وصفحة ترحيب تنقل المشترك إلى صفحة الشبكة.
- شريط **ZeidexSoft** مع روابط الموقع وGitHub وواتساب وتيليجرام، وأيقونة واتساب عائمة ثابتة، وشريط أخبار متحرك أعلى كل صفحة قابل للإيقاف ويحترم `prefers-reduced-motion`.

- **المعاينات:** صور متحركة في `previews/<id>.webp` (خطأ الإدخال، تقسيم رقم الكرت، نافذة نقاط البيع) وصورة ثابتة في `previews/<id>.png`. لإعادة توليدها بعد أي تعديل:
  ```bash
  npm install
  npx playwright install chromium   # مرة واحدة، ويلزم ffmpeg
  npm run previews                  # أو: node scripts/make-previews.mjs luxury-gold
  ```
  تتولد تلقائياً أيضاً عبر GitHub Actions ([`previews.yml`](.github/workflows/previews.yml)) عند أي تعديل على القوالب أو الخطوط في `main`.
- **معرض القوالب:** [`gallery.html`](gallery.html) يعرض كل قالب حياً داخل إطار هاتف (`http://localhost:3000/gallery.html`)، و[النسخة المنشورة على GitHub Pages](https://zeiad6.github.io/login-wifi-page/gallery.html) جاهزة للمشاركة.

---

## 🛠️ تبديل القوالب (Switching Themes)

ينسخ الأمر صفحات القالب الأربع إلى جذر المشروع (سكربت Node عابر للمنصات، يعمل على Windows/Linux/macOS):
```bash
node scripts/switch-theme.mjs [oled-matrix | cyberpunk | swiss-minimal | aurora-glass | neo-brutalist | luxury-gold | spatial-glass | nordic-studio | obsidian-pro | ocean-pulse | riyadh-vision | apple-clean | holographic-future]
# أو: npm run switch -- luxury-gold
```

---

## ⚙️ البناء والفحص (Build & Checks)

```bash
npm ci                 # تثبيت مطابق لـ package-lock.json
npm run build          # يصغّر كل الصفحات إلى dist/ (CSS وJS مدمجان)، وينسخ الخطوط
npm run build:check    # يبني في مجلد مؤقت ويقارن كل ملف وSHA-256 مع dist/
npm run build:demo     # يبني _site/ للتجربة الحية ببيانات RouterOS تجريبية
npm run previews       # يعيد توليد صور المعاينات (Chromium + ffmpeg)
npm run voucher-shots  # يعيد توليد صور الكروت وGIF (Chromium + ffmpeg)
npm run check          # ESLint + فحص .rsc الأمني + فحص الأسرار + الاختبارات الساكنة
npm run test:static    # بنية القوالب، CSP، Offline، المعاينات، التوثيق، manifest + RouterOS
npm run test:routeros  # إثبات ساكن أن فحص RouterOS الذاتي للقراءة فقط
npm run test:e2e       # Playwright: كل قالب × 5 مقاسات + سلوك الدخول + Voucher Studio
npm test               # الساكنة + E2E
npm run perf           # قياس زمن التحميل والذاكرة وعدد الطلبات
npm run build:fonts    # اقتصاص الخطوط (يلزم python3 + fonttools) — نادراً ما يُحتاج
```

- **`dist/` مضمّن في المستودع** لتتمكن من تفعيل `ebUseMinified true` دون بناء على الراوتر. `manifest.json` يسجل كل ملف وحجمه وSHA-256، و`npm run build:check` يثبت أن البناء قابل للتكرار حرفياً. الفائدة نحو 5.5% في الحجم (الصفحات مضغوطة يدوياً أصلاً؛ ثقل التحميل الحقيقي هو الخطوط وهي مقتطعة).
- **فحص `.rsc`:** `node scripts/check-rsc.mjs <file>` يفحص الأقواس والتنصيص **وقواعد الأمان**: PAP مغلق افتراضياً، لا إدارة من WAN، API-SSL فقط، صلاحيات API دنيا، حماية WAN، وتعقيم المدخلات. يفشل قبل `/import` إن عادت ثغرة قديمة. `npm run check:rsc` يفحص الآن سكربت التركيب **وفحص ما بعد التركيب** معاً.
- **فحص RouterOS الذاتي:** `scripts/elbasha_selftest.rsc` يقرأ الإعداد بعد الاستيراد ويطبع `SELFTEST|PASS/FAIL/WARN`، بلا أي تعديل على الراوتر. `npm run test:routeros` يثبت بشكل ساكن أنه للقراءة فقط. الدليل الكامل: [`docs/ROUTEROS-VALIDATION.md`](docs/ROUTEROS-VALIDATION.md).
- **فحص الأسرار:** `npm run check:secrets` يمنع رموز GitHub/AWS/OpenAI ومفاتيح SSH وكلمات سر API المكتوبة في المستودع.
- **الخطوط:** مقتطعة أصلاً بـ [`scripts/build-fonts.py`](scripts/build-fonts.py) (fonttools): كل وزن 25-35KB بعد الاقتصاص على العربية والأرقام وعلامات الترقيم المستخدمة فقط. لا يمكن إنزالها أكثر دون كسر اتصال الحروف.

### الاختبارات (Tests)

| الملف | يغطي |
| :--- | :--- |
| `tests/static.test.mjs` | 13 قالباً × 4 صفحات، CSP، RTL، الخطوط المحلية، عدم وجود CDN أو `eval`/`innerHTML`، متطلبات CHAP/QR/PAP، المعاينات، `manifest.json`، الأسرار، تطابق قوائم الثيمات في البناء وRouterOS والتوثيق، تطابق `llms.txt`/`AGENTS.md`/`docs/AI-DISCOVERY.md` مع المشروع، وجود الترخيص وهوية المطور وأيقونة واتساب في كل صفحة، وبناء نسخة العرض `_site/` بلا placeholders. |
| `tests/themes.test.mjs` | Playwright على 5 مقاسات (320px إلى Desktop وLandscape): أخطاء console، طلبات فاشلة، Overflow، خطوط، H1، أهداف لمس 40px، أسماء وصول، تسريب `$()`، ثم QR/CHAP، QR غير صالح، PAP، الأرقام العربية، رسائل RouterOS، إخفاء القيم غير المحلولة، reduced-motion، الجذر والمعرض. |
| `tests/vouchers.test.mjs` | استيراد JSON (حجم/سكيما/حدود)، XSS/CSS/RouterOS injection، localStorage تالف/معطل، Presets وحد 20، QR fallback، الطباعة، أعداد A4، الأرقام العربية، حدود الدفعة، التصدير والاستعادة، والتحذير قبل مغادرة الصفحة بكروت غير محفوظة. |
| `tests/routeros.test.mjs` | سكونية سكربت الفحص الذاتي: لا `add`/`set`/`remove`/`reboot`، لا كتابة على متغيرات التركيب، تغطية عقد الهوتسبوت والجدار الناري وAPI والطوابير، CHAP أولاً وPAP اختياري، وصلاحيات API الدنيا. |

> الاختبارات تحتاج Chromium. محلياً يستخدم النظام `/usr/bin/chromium` تلقائياً، وفي CI يثبّت Playwright نسخته. لا تستخدم الاختبارات أي شبكة خارجية.

## 🔐 الأمان قبل النشر (Security Checklist)

1. **غيّر كلمة سر `admin`** إلى كلمة قوية فريدة (12+ حرفاً) قبل توصيل الراوتر بالإنترنت:
   ```
   /user set admin password="كلمة-سر-قوية-وفريدة"
   ```
   السكربت يطبع تحذيراً في كل تشغيل لأنه لا يستطيع قراءة كلمة السر للتحقق منها.
2. **اترك `ebAllowPap false`**. PAP يرسل رقم الكرت نصاً على HTTP. فعّله مؤقتاً فقط لجهاز قديم لا يكمل CHAP.
3. **لا تفتح إدارة WAN.** `ebAdminAllow` فارغ افتراضياً. إن احتجت الصيانة عن بُعد، ضع عنواناً عاماً واحداً وليس `0.0.0.0/0`.
4. **API-SSL فقط** مع `ebApiPass` 12+ حرفاً و`ebApiAllow` عنوان سيرفر الدفع. لا تضع كلمة السر في المستودع.
5. **خذ نسخة احتياطية** قبل أول تشغيل وبعد كل تغيير كبير؛ النسخ اليومية تحتوي كلمات سر الكروت، فاحفظها في مكان آمن.
6. **راجع** [`SECURITY.md`](SECURITY.md) و[`docs/INSTALL-MikroTik.md`](docs/INSTALL-MikroTik.md) قبل النشر.

---

## 📜 إعداد الراوتر (RouterOS v7)

سكربت واحد يجهّز الشبكة كاملة: [`scripts/elbasha_turnkey.rsc`](scripts/elbasha_turnkey.rsc).

📘 **دليل تنصيب شامل خطوة بخطوة:** [`docs/INSTALL-MikroTik.md`](docs/INSTALL-MikroTik.md) — نسخ احتياطي، تعديل المتغيرات، الرفع والاستيراد، الشهادة، التحقق، وحل المشكلات.

1. عدّل المتغيرات في "البلوك 0" أعلى الملف: المنافذ، العناوين، الباقات، سرعة الخط، DNS، بيانات API محفظة شلن.
2. ارفع الملف إلى الراوتر ثم نفّذ: `/import file-name=elbasha_turnkey.rsc verbose=yes`
3. إعادة التشغيل آمنة: لا يحذف كروت `/ip hotspot user` ولا بروفايلاتها، ويستبدل فقط قواعده التي تحمل التعليق `ElBasha:`.
4. بعد نجاح التركيب، ارفع `scripts/elbasha_selftest.rsc` وشغّله: `/import file-name=elbasha_selftest.rsc verbose=yes`. يفحص الجسر ومجمّع العناوين وDHCP والهوتسبوت والجدار الناري وAPI والطوابير **دون تعديل أي إعداد**، ويطبع `SELFTEST|SUMMARY`. راجع كل سطر `FAIL` قبل الإنتاج. الدليل الكامل: [`docs/ROUTEROS-VALIDATION.md`](docs/ROUTEROS-VALIDATION.md).

ما يفعله:
- بروفايل `ElBasha_Profile` باسم `elbasha.net` بدخول `http-chap` (مشفّر) و`cookie`. `http-pap` اختياري عبر `ebAllowPap` كخيار احتياطي حين لا يرسل الراوتر `chap-id`.
- DHCP مع `add-arp=yes` و`arp=reply-only` على الجسر، وحظر DHCP الدخيل برمجياً (**DHCP Snooping** على الجسر: يُسقط ردود DHCP من المنافذ غير الموثوقة فيحظر أي راوتر منزلي دخيل فوراً) مع تنبيه في السجل.
- عزل المشتركين: `horizon=1` على منافذ الجسر، وقاعدة forward تمنع الحركة بين المشتركين.
- حجز آيبيهات ثابتة لأجهزة الأكسس بوينت والسيرفرات (`ebStatic`) وإعفاؤها من صفحة الدخول (Bypassed).
- DNS حماية العائلة (AdGuard Family) مفروض على الجميع، مع رفض DoT/DoH بـ `tcp-reset` سريع فيرجع المتصفح تلقائياً إلى DNS الشبكة بلا تعليق.
- Walled Garden لمحفظة شلن (`qtbbank.com`)، ومستخدم API بصلاحيات `api,read,write` فقط عبر API-SSL ومقيد بعنوان السيرفر.
- باقات `eb-1M` و`eb-2M` و`eb-4M` بـ `shared-users=1` و`keepalive-timeout=1m` (ضد تثبيت الجلسة؛ جهاز جديد يستخدم الكرت خلال دقيقة من فصل القديم)، وعمر كوكي قصير وتنظيف الكوكيز اليتيمة. الصلاحية من `limit-uptime` على الكرت نفسه بلا كتابة على الفلاش.
- PCQ + Queue Tree بأربع أولويات: DNS/Ping/ألعاب/دردشة، ثم التصفح، ثم الباقي، ثم التحميلات الثقيلة والتحديثات.
- منع مشاركة النت (TTL=1) مع استثناء مكالمات الواي فاي (IPsec/IKE) وICMP، قابل للإيقاف بـ `ebAntiTether`. وFastTrack للأجهزة الثابتة فقط.
- حماية الراوتر من الإنترنت: إسقاط الحزم التالفة، ومنع الوصول من WAN إلى بوابة الدخول وإلى Winbox/SSH/API/الويب (إدارة داخلية فقط، أو من `ebAdminAllow`).
- نسخ احتياطي يومي للكروت واستهلاكها، ودفعة يومية لطيفة تحذف الكروت المستنفَدة، وإعادة تشغيل أسبوعية 4 فجراً، وWatchdog.
- حماية منافذ خادم الهوتسبوت `64872-64875`: حدود واسعة (`ebMaxOpenConn`/`ebNewPerMin`، افتراضياً 150) تناسب الهواتف الحديثة، مع حظر 15 دقيقة لمن يتجاوزها.

## 👑 الهوية البصرية

| الملف | الاستخدام |
| :--- | :--- |
| <img src="assets/logo.svg" width="260" alt="الشعار الكامل"> | [`assets/logo.svg`](assets/logo.svg) الشعار الكامل: تاج فوق موجات Wi-Fi، والاسم مرسوم كمسارات (لا يحتاج خطاً) |
| <img src="assets/logo-mark.svg" width="72" alt="الرمز"> | [`assets/logo-mark.svg`](assets/logo-mark.svg) الرمز وحده: أيقونة، صورة حساب، ختم على الكرت |

الألوان: ذهبي `#d6ab4a` (تدرج `#f7e7b0` إلى `#9a7128`) وأسود عميق `#0b0a08`. كل قالب يحمل الرمز نفسه بألوانه في `themes/<id>/assets/logo.svg`.

## 🎫 طباعة الكروت

**استوديو كروت الباشا نت** — افتح [`vouchers/vouchers.html`](vouchers/vouchers.html) في المتصفح. يعمل بلا إنترنت وبلا تثبيت أي برنامج؛ أبقِ `qrcode.min.js` بجواره.

<p align="center"><img src="docs/img/voucher-studio.gif" width="640" alt="استوديو الكروت أثناء الاستخدام"></p>

### تصاميم الكروت (قابلة للتعديل)

أربعة تصاميم احترافية تختارها من قائمة "تصميم الكرت"، وكلها تحمل نفس البيانات ولونها من لون الفئة:

| كلاسيكي | تذكرة | بسيط | فاخر |
| :---: | :---: | :---: | :---: |
| <img src="docs/img/cards-classic.png" width="210" alt="تصميم كلاسيكي"> | <img src="docs/img/cards-ticket.png" width="210" alt="تصميم تذكرة"> | <img src="docs/img/cards-minimal.png" width="210" alt="تصميم بسيط"> | <img src="docs/img/cards-premium.png" width="210" alt="تصميم فاخر"> |
| شريط ذهبي وإطار كود واضح | حافة جانبية وخط تخريم | خطوط رفيعة ومساحة واسعة | كرت داكن بذهبي |

- **برنامج الطباعة المجاني هو المتصفح نفسه**: زر "توليد وطباعة" يفتح نافذة الطباعة — اطبع على ورق أو احفظ PDF.
- **تصميم كل الفئات**: جدول فيه كل باقة بلونها (تعديل مباشر: الاسم، السرعة، السعر، الصلاحية، مدة الاستخدام، بروفايل الراوتر، العدد، اللون). "+ إضافة فئة" و🗑 لحذفها. زر "معاينة التصميم" يعرض كرتاً من كل فئة بالتصميم المختار.
- 21 كرتاً في صفحة A4 مع خطوط قص. خيار "خلط الفئات في صفحة واحدة" يوزّعها بالتناوب، وإلا فصفحات منفصلة لكل فئة.
- التعديلات تُحفظ تلقائياً (localStorage)، و**تصدير/استيراد الإعدادات** كملف JSON يحفظ الأسعار والباقات من الضياع عند مسح الكاش. القيم المستوردة تُنقّى صارمةً (لون، بروفايل، مدة) قبل الاستخدام.
- رمز QR يفتح `http://elbasha.net/login#v=<الرقم>` (بعد `#` كي لا يظهر الرقم في سجلات الخادم) فتملأ صفحة الدخول الرقم وتدخل بتشفير CHAP تلقائياً. الصيغة القديمة `?v=` ما زالت مدعومة للكروت المطبوعة سابقاً.
- عند التوليد تظهر أوامر `/ip hotspot user add` جاهزة للصق في Terminal، كل كرت ببروفايل فئته.
- عند الطباعة: مقياس 100% وتفعيل "رسوم الخلفية / Background graphics".

## ❓ أسئلة شائعة (FAQ)

**كيف أثبت قالب الباشا نت على RouterOS v7؟** عدّل متغيرات «البلوك 0» في `scripts/elbasha_turnkey.rsc`، خذ نسخة احتياطية، ارفع الملف، ثم نفّذ `/import file-name=elbasha_turnkey.rsc verbose=yes`. الدليل الكامل في [`docs/INSTALL-MikroTik.md`](docs/INSTALL-MikroTik.md).

**هل تعمل الصفحات دون إنترنت؟** نعم. CSS وJavaScript مضمّنان، والخطوط العربية محلية، ولا توجد روابط CDN أو مصادر خارجية. هذا شرط أساسي لأن المشترك يفتح الصفحة قبل حصوله على إذن الإنترنت.

**هل يدعم CHAP أم PAP؟** CHAP MD5 هو الافتراضي. PAP خيار صريح (`ebAllowPap`) للأجهزة القديمة فقط، لأنه يرسل رقم الكرت نصاً على HTTP؛ لذلك هو مغلق افتراضياً.

**كيف يعمل QR؟** رمز QR يفتح `http://<host>/login#v=CODE`. الجزء بعد `#` لا يُرسل إلى الخادم، فتبقى الأرقام خارج سجلات الوصول. الصيغة القديمة `?v=CODE` ما زالت مقبولة للكروت المطبوعة سابقاً.

**هل سكربت RouterOS مُختبر على راوتر حقيقي؟** لا، ليس في هذه البيئة. السكربت مُتحقق منه بنيوياً وأمنياً آلياً، وأُضيف فحص ذاتي للقراءة فقط (`elbasha_selftest.rsc`) يتحقق من الإعداد بعد الاستيراد، لكن الاختبارات الآلية لا تنفّذه على RouterOS CHR. قبل الإنتاج، استورده على CHR أو راوتر اختباري، شغّل الفحص الذاتي، وراجع كل سطر `SELFTEST|FAIL` و`ElBasha: could not ...`. الخطوات الكاملة في [`docs/ROUTEROS-VALIDATION.md`](docs/ROUTEROS-VALIDATION.md)، والقيود في [`SECURITY.md`](SECURITY.md) و[`AUDIT-REPORT.md`](AUDIT-REPORT.md).

---

## English

**El Basha Net (الباشا نت)** is a set of 13 MikroTik hotspot themes. Each `themes/<id>/` folder holds `login.html`, `status.html`, `alogin.html`, `logout.html` and `assets/logo.svg`. Pages are self-contained (inline CSS/JS, no external fonts or CDNs), so they load before the client has internet access.

- **Login:** HTTP-CHAP (MD5) with the router's `chap-id`/`chap-challenge`; PAP is an explicit opt-in fallback (`ebAllowPap=false` by default). MikroTik error messages are translated to Arabic.
- **Switch theme:** `node scripts/switch-theme.mjs <id>` copies the four pages to the repository root (cross-platform).
- **Build:** `npm ci && npm run build` minifies all pages into `dist/`; `npm run build:check` rebuilds in a temporary directory and compares every SHA-256 with the committed `dist/manifest.json`.
- **Checks and tests:** `npm run check` runs ESLint, the RouterOS structural/security validator (turnkey + read-only self-test), the secret scan and the static HTML/CSS/JS/theme suite. `npm test` adds the Playwright browser suite (13 themes × 4 pages × 5 viewports, login/QR/CHAP/PAP, Voucher Studio). `npm run test:routeros` proves statically that `scripts/elbasha_selftest.rsc` does not modify router configuration. The self-test and CHR/QEMU procedure are documented in [`docs/ROUTEROS-VALIDATION.md`](docs/ROUTEROS-VALIDATION.md).
- **Router setup:** edit "Block 0" variables in `scripts/elbasha_turnkey.rsc`, upload it, then run `/import file-name=elbasha_turnkey.rsc`. Non-destructive: existing hotspot users and profiles are kept. Set a strong unique `admin` password first; the script cannot read or set it safely.
- **Security defaults:** API-SSL only, least-privilege `api,read,write` group, WAN management blocked, insecure services disabled, theme/repo/ref input allow-lists.
- **Vouchers:** `vouchers/vouchers.html` prints 21 QR vouchers per A4 page (12/15/18/21 selectable); the QR opens `/login#v=CODE`, which signs in via CHAP. Imported JSON is size- and schema-checked and all card fields are escaped.
- **Preview:** open `gallery.html` from a local web server to see every theme live, or regenerate real Playwright screenshots with `npm run previews`.
- **Live demo:** <https://zeiad6.github.io/login-wifi-page/> — the GitHub Pages build uses demo RouterOS values and does not connect to a router.
- **License:** El Basha Net License 1.0. Personal and commercial use are allowed; attribution and developer links must stay visible; reselling the template/theme pack itself as a standalone product is not allowed without written permission.

---

## 👨‍💻 المطور (Developer)

<p align="center">
  <a href="https://zeidexlink.zeidexsoft.com/zeidex"><b>ZeidexSoft</b></a><br>
  <a href="https://zeidexlink.zeidexsoft.com/zeidex">الموقع الرسمي</a> ·
  <a href="https://github.com/zeiad6">GitHub</a> ·
  <a href="https://wa.me/message/RKVSFWSR5GI2A1">واتساب</a> ·
  <a href="https://t.me/Zeidexlink_bot">تيليجرام</a>
</p>

كل صفحات القوالب الـ52 تعرض شريط المطور مع اسم **ZeidexSoft** وروابط الموقع وGitHub وواتساب وتيليجرام، إضافة إلى أيقونة واتساب عائمة ثابتة وشريط أخبار متحرك في الأعلى. الأيقونة تفتح محادثة واتساب مع المطور مباشرة، وتُخفى تلقائياً عند الطباعة وتحترم `prefers-reduced-motion`.

<p align="center">
  <a href="https://wa.me/message/RKVSFWSR5GI2A1"><img src="https://img.shields.io/badge/WhatsApp-تواصل_مع_المطور-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp the developer"></a>
</p>

---

## 📄 الترخيص (License)

**El Basha Net License 1.0** — رخصة مخصصة تسمح بالاستخدام الشخصي والتجاري مع حفظ حقوق المؤلف. النص الكامل في [`LICENSE`](LICENSE).

| ✅ مسموح | ❌ غير مسموح |
| :--- | :--- |
| تشغيل الشبكة واستخدام القوالب في مشروع شخصي أو تجاري | بيع القالب/حزمة الثيمات نفسها كمنتج مستقل أو قالب جاهز لإعادة البيع |
| تعديل الصفحات والسكربت بما يناسب شبكتك | إزالة حقوق النشر أو اسم المطور أو روابطه من الصفحات |
| توزيع المشروع ضمن موقعك أو خدمتك مع نسخة من الرخصة | استخدام اسم أو شعار المؤلف كعلامة تجارية دون إذن |
| الاستخدام في خدمة إنترنت مدفوعة أو شبكة فندق/مقهى | إعادة ترخيص المشروع بشروط تخالف هذه الرخصة |

الخطوط تحت رخصة [SIL OFL 1.1](fonts/OFL.txt)، ومكتبة QR المحلية تحت رخصة MIT. للاستخدامات خارج هذه الرخصة تواصل مع المطور عبر [الموقع](https://zeidexlink.zeidexsoft.com/zeidex) أو [واتساب](https://wa.me/message/RKVSFWSR5GI2A1).

## 🗓️ سجل التغييرات
راجع [`CHANGELOG.md`](CHANGELOG.md) لتفاصيل الإصدار 1.3.0 (فحص RouterOS ذاتي، ملفات الظهور الآلي، وتحذير فقد الكروت)، وتفاصيل 1.2.0 (شريط الأخبار المتحرك، التلميع البصري، هوية **ZeidexSoft**، وإصلاح مسارات خطوط صفحات الجذر)، وتفاصيل 1.1.0 (خمسة قوالب جديدة، تقوية RouterOS، تحصين Voucher Studio، الاختبارات، والترخيص المخصص)، و[`AUDIT-REPORT.md`](AUDIT-REPORT.md) لتقرير التدقيق الكامل.

---

<p align="center">تم التطوير بواسطة <a href="https://zeidexlink.zeidexsoft.com/zeidex"><b>ZeidexSoft</b></a><br>
<a href="https://github.com/zeiad6">GitHub</a> · <a href="https://wa.me/message/RKVSFWSR5GI2A1">واتساب</a> · <a href="https://t.me/Zeidexlink_bot">تيليجرام</a></p>
