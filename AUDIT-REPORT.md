# تقرير التدقيق النهائي — الباشا نت 1.3.0

> **تاريخ التقرير:** 2026-11-27
> **نطاق العمل:** فحص كامل للمشروع، إصلاح المشكلات، إضافة خمسة قوالب، تقوية RouterOS وVoucher Studio، بناء اختبارات آلية، تحديث الهوية البصرية 1.2.0 بشريط أخبار متحرك وهوية **ZeidexSoft**، ثم إضافة فحص RouterOS ذاتي للقراءة فقط، وملفات الظهور الآلي، وتحذير فقد الكروت في 1.3.0، وتجهيز إصدار قابل للتسليم.
> **قاعدة الحقيقة:** الكود الفعلي والاختبارات، وليس README أو التوثيق.

---

## 1. الملخص التنفيذي

تم تحويل المشروع من مجموعة قوالب هوتسبوت إلى منظومة متعددة القوالب (13 قالباً) مع طبقة أمان وبناء واختبار موحدة:

- **13 قالباً × 4 صفحات = 52 صفحة**، كلها عربية RTL، مكتفية ذاتياً (CSS/JS مضمّنان، خطوط محلية، بلا CDN)، وتعمل قبل حصول المشترك على إنترنت.
- **خمسة قوالب جديدة** بهويات بصرية مختلفة فعلاً، وليس تغيير ألوان: `obsidian-pro`، `ocean-pulse`، `riyadh-vision`، `apple-clean`، `holographic-future`.
- **دعم دخول كامل**: CHAP MD5، QR عبر `#v=` (مع دعم `?v=` القديم)، PAP احتياطي اختياري، رسائل RouterOS مترجمة، وأرقام عربية-هندية.
- **RouterOS أكثر أماناً**: PAP مغلق افتراضياً، API-SSL فقط بصلاحيات دنيا، منع إدارة WAN، تعطيل الخدمات غير المستخدمة، تحقق مدخلات، وإعادة تشغيل غير مدمرة.
- **فحص RouterOS ذاتي**: `scripts/elbasha_selftest.rsc` يتحقق بعد التركيب من الجسر ومجمّع العناوين وDHCP والهوتسبوت والجدار الناري وAPI والطوابير والجدولة، ويطبع `SELFTEST|PASS/FAIL/WARN` بلا تعديل أي إعداد. سبعة اختبارات ساكنة تثبت سكونه.
- **Voucher Studio محصّن**: استيراد JSON محدود ومُتحقق، تنظيف سياقي، عشوائية `crypto`، حدود توليد، Presets، A4، QR fallback، وطباعة موثوقة، مع تحذير قبل مغادرة الصفحة بكروت غير محفوظة.
- **بناء قابل للتكرار**: `dist/manifest.json` + `npm run build:check`، وCI موسع.
- **اختبارات**: Static + Playwright عبر 5 مقاسات + Voucher Studio + RouterOS ساكن + تقرير أداء.
- **ظهور آلي**: `llms.txt` و`pricing.md` و`robots.txt` و`sitemap.xml` (55 رابطاً) ووسوم canonical/Open Graph في نسخة العرض، مع توثيق أن الفهرسة الخارجية لم تُنفَّذ.
- **ترخيص وهوية مطور**: رخصة El Basha Net 1.0 (استخدام شخصي وتجاري مع حفظ الحقوق)، وشريط **ZeidexSoft** وروابطه وأيقونة واتساب عائمة وشريط أخبار متحرك في 58 صفحة.
- **تجربة حية منشورة**: `https://zeiad6.github.io/login-wifi-page/` تعمل عبر GitHub Pages (مصدر GitHub Actions) ببيانات RouterOS تجريبية، وكل روابط الصفحات ترجع 200.

**الحكم:** الإصدار **جاهز للاستخدام الفعلي** مع تحفظين: (1) سكربت RouterOS لم يُنفَّذ على RouterOS CHR في هذه البيئة، فالمراجعة ساكنة وتحتاج تأكيداً على راوتر حقيقي (انظر القسم 10)؛ (2) الفهرسة الخارجية وإنشاء GitHub release لم يُنفَّذا. تم دفع 1.3.0 إلى `main` ونشره بنجاح عبر workflow `Deploy live demo`؛ `sitemap.xml` و`robots.txt` و`llms.txt` و`pricing.md` ترجع 200، وخريطة الموقع تضم 55 رابطاً. الفهرسة الخارجية لم تُتحقق، ووجود الملفات لا يضمن الاقتباس.

---

## 2. منهجية التدقيق

- قراءة كل ملفات HTML/CSS/JS المضمنة، سكربتات Node، ملف `.rsc`، إعدادات ESLint، CI، والاعتماديات.
- مراجعة أمنية وفق OWASP Top 10 وCheat Sheets: XSS/DOM XSS، حقن HTML/CSS/URL، Open Redirect، CSP، التخزين المحلي، الاعتماديات، والأسرار.
- مراجعة RouterOS وفق التوثيق الرسمي: Firewall/NAT/Mangle/Queue/DHCP/Hotspot/Walled Garden/API/SSL/Scheduler/Watchdog.
- اختبارات Playwright على Chromium حقيقي، عبر خادم محلي يحاكي استبدال `$(...)` كما يفعل RouterOS.
- قياس أداء فعلي (زمن تحميل، DOM، طلبات، ذاكرة JS، توليد 63 كرتاً).
- فحص الأسرار، فحص بنية `.rsc`، وفحص قابلية إعادة البناء.

---

## 3. المشكلات المكتشفة قبل الإصلاح

### Critical

| # | المشكلة | الملف/النطاق | الأثر |
| :-- | :--- | :--- | :--- |
| C1 | حقن HTML عبر `$(error)` مباشرة داخل `<p>` حي | كل صفحات `login.html` | خطأ RouterOS قد يُفسَّر كـ HTML/سكربت في سياق الصفحة |
| C2 | استيراد Voucher Studio بلا حدود حجم/سكيما صارمة، وبناء بطاقات بـ `innerHTML` دون تنظيف سياقي كافٍ | `vouchers/vouchers.html` | XSS/HTML/CSS injection وتعليق المتصفح بملفات ضخمة |
| C3 | `dst-limit` بصيغة `150,300,src-address/1m` | `scripts/elbasha_turnkey.rsc` | المعدل 150/ثانية مع انتهاء دقيقة، أي 60× أكثر من المقصود |
| C4 | API عادي/خدمات إدارة غير مشفرة مفتوحة، وصلاحيات API أوسع من اللازم | `scripts/elbasha_turnkey.rsc` | كشف كلمة سر API وإدارة الراوتر |
| C5 | `$(id)` يتعارض مع قوالب RouterOS في 57 ملفاً | صفحات القوالب | استبدال خاطئ عند خدمة الصفحة من الراوتر |

### High

| # | المشكلة | الملف/النطاق | الأثر |
| :-- | :--- | :--- | :--- |
| H1 | PAP مفعّل افتراضياً أو غير محسوم | RouterOS/التوثيق | إرسال رقم الكرت نصاً على HTTP |
| H2 | إدارة الراوتر من WAN بلا قيد، أو قواعد ترتيبها غير آمن | RouterOS | تعريض Winbox/SSH/API للإنترنت |
| H3 | `ebApiPass` فارغ أو أقل من 12، وخدمة API-SSL تبقى مفعّلة بعد إزالة كلمة السر | RouterOS | بقاء خدمة قديمة قابلة للوصول |
| H4 | الكتابة فوق مستخدم API موجود خارج المشروع | RouterOS | تغيير كلمة سر/مجموعة حساب لا يملكه المشروع |
| H5 | `set kind=pcq` بعد إنشاء Queue Type | RouterOS | فشل السكربت على بعض الإصدارات |
| H6 | معاينات/صور وهمية أو غير مولدة من الصفحات | `previews/` | توثيق لا يمثل الواقع |
| H7 | بناء غير قابل للتكرار، و`dist/` مستثنى | `scripts/build.mjs` / `.gitignore` | لا يمكن إثبات تطابق النشر مع المصدر |
| H8 | مسارات خطوط مكسورة في `dist/themes/<id>/` | 52 صفحة | صفحات بلا خطوط عربية عند النشر |
| H9 | `localStorage` تالف/محظور يعطّل الاستوديو | Voucher Studio | فقدان الواجهة بدل رسالة خطأ |
| H10 | QR يستخدم `?v=` فيكشف الرقم في سجلات الخادم | Voucher Studio/الصفحات | تسريب بيانات اعتماد إلى السجلات |

### Medium

| # | المشكلة | الملف/النطاق | الأثر |
| :-- | :--- | :--- | :--- |
| M1 | `frame-ancestors` داخل `<meta>` (غير مدعوم) | صفحات القوالب | إحساس زائف بالحماية |
| M2 | CSP يسمح بـ inline event handlers | صفحات القوالب | تنفيذ `onerror` في محتوى محقون |
| M3 | لا تحقق من طول/محارف رقم الكرت على العميل | صفحات الدخول | إرسال مدخلات غير صالحة للراوتر |
| M4 | لا دعم للأرقام العربية-الهندية | صفحات الدخول | فشل إدخال شائع للمستخدم العربي |
| M5 | رسائل RouterOS إنجليزية خام | صفحات الدخول | تجربة سيئة |
| M6 | صفحات الجذر نسخ قديمة من `luxury-gold` | `login.html` وأخواتها | سلوك ومسارات خطوط مختلفة عن القوالب |
| M7 | `favicon.ico` 404 | كل الصفحات | خطأ console في كل تحميل |
| M8 | `dist/` لا يحتوي كل القوالب/الأصول | البناء | نشر ناقص |
| M9 | لا اختبارات آلية ولا CI للقوالب | المشروع | أخطاء متكررة بلا كشف |
| M10 | Presets/استيراد/تصدير غير موجودة أو غير محمية | Voucher Studio | فقدان إعدادات المستخدم |
| M11 | طباعة لا تنتظر الخطوط، وعدد الصفحات غير دقيق | Voucher Studio | كروت مبتورة/صفحات زائدة |
| M12 | لا رسالة واضحة عند تجاوز حدود التوليد | Voucher Studio | تجمد المتصفح |
| M13 | عدّاد صفحات A4 يستخدم `ceil(total/per)` بينما الوضع غير المخلوط يبدأ كل فئة بصفحة جديدة | Voucher Studio | تقرير «5 صفحات» بينما تُطبع 6 |

### Low

| # | المشكلة | الملف/النطاق | الأثر |
| :-- | :--- | :--- | :--- |
| L1 | أيقونات/شعارات غير موحدة | القوالب | تفاوت بصري |
| L2 | `prefers-reduced-motion` غير مطبق في كل القوالب | القوالب | حركة زائدة لمن يطلب تقليلها |
| L3 | نصوص توثيق لا تطابق الواقع (PAP/13 قالباً/كلمة سر admin) | README/docs | إرباك المشغل |
| L4 | لا سجل تغييرات | المشروع | صعوبة التتبع |
| L5 | `make-voucher-shots.mjs` يعتمد على فيديو Playwright الاختياري | سكربت المعاينات | فشل في بيئات بلا ffmpeg المرفق |
| L6 | لا تقرير أداء | المشروع | لا دليل على التحسين |

---

## 4. الإصلاحات المنفذة

### 4.1 صفحات العميل والقوالب

| الملف | المشكلة | الإصلاح | النتيجة |
| :--- | :--- | :--- | :--- |
| `scripts/theme-kit/base.mjs` | حقن `$(error)` + CSP ضعيف + QR/PAP | مصدر خطأ خامل `<textarea>` + `textContent`، `script-src-attr 'none'`، QR `#v=`، PAP عند غياب CHAP | لا تنفيذ HTML، CSP أضيق |
| `scripts/theme-kit/themes.mjs` | 5 هويات جديدة | تعريف كامل للخلفيات/الخطوط/البطاقات/الأزرار/الحركة | قوالب مختلفة فعلاً |
| `scripts/generate-themes.mjs` | توليد غير حتمي/ناقص | مولد idempotent + `--check` | 20 صفحة + 5 شعارات |
| 52 صفحة قالب | `$(id)`، مسارات خطوط، favicon، حقن | استبدال بـ `document.getElementById`، `../../fonts`، SVG favicon، تحقق إدخال | متسقة وقابلة للنشر |
| 4 صفحات جذر | نسخ قديمة | نسخ hardened من `luxury-gold` مع `fonts/` | سلوك موحد |
| `gallery.html` | لا CSP + وصف ناقص | CSP + 13 بطاقة iframe حية | معرض فعلي |

### 4.2 Voucher Studio

| الملف | المشكلة | الإصلاح | النتيجة |
| :--- | :--- | :--- | :--- |
| `vouchers/vouchers.html` | استيراد مفتوح | `MAX_IMPORT=512KB`، سكيما صارمة، `MAX_CATS/MAX_TOTAL` | رفض الملفات الضخمة/الخاطئة |
| `vouchers/vouchers.html` | XSS/CSS/RouterOS injection | `esc` سياقي، `validColor/validIdent/validUptime/validHost`، لا `Math.random` | لا تنفيذ أوامر |
| `vouchers/vouchers.html` | حدود التوليد | `MAX_RENDER=2000` ورسالة واضحة | لا تجمد |
| `vouchers/vouchers.html` | Presets/تصدير/استيراد | 20 Preset، 256KB، JSON export/import، استعادة | حفظ/نقل آمن |
| `vouchers/vouchers.html` | A4/طباعة | 12/15/18/21 + هوامش + انتظار الخطوط | طباعة دقيقة |
| `vouchers/vouchers.html` | QR `?v=` | `#v=` + fallback | لا تسريب في السجلات |
| `vouchers/vouchers.html` | localStorage تالف | try/catch + حدود + رسالة | لا تعطل |
| `vouchers/vouchers.html` | عدّاد صفحات غير مطابق للطباعة | `pageCount()` يحسب مجموع صفحات الفئات في الوضع غير المخلوط | العدد المعروض = عدد صفحات DOM |

### 4.3 RouterOS

| الملف | المشكلة | الإصلاح | النتيجة |
| :--- | :--- | :--- | :--- |
| `scripts/elbasha_turnkey.rsc` | PAP مفتوح | `ebAllowPap false` و`http-chap,cookie` | CHAP افتراضي |
| `scripts/elbasha_turnkey.rsc` | API/خدمات مفتوحة | API-SSL فقط، `api,read,write`، تعطيل telnet/ftp/www/api | سطح هجوم أصغر |
| `scripts/elbasha_turnkey.rsc` | إدارة WAN | حظر 8291/22/23/21/8728/8729/80/443 + `ebAdminAllow` | لا إدارة عامة |
| `scripts/elbasha_turnkey.rsc` | إدارة من المشتركين | `ebAdminLan` + drop من نطاق الهوتسبوت | لا Winbox من الضيوف |
| `scripts/elbasha_turnkey.rsc` | `dst-limit` خاطئ | `150/1m,300,src-address` | معدل صحيح |
| `scripts/elbasha_turnkey.rsc` | ترتيب القواعد | نقل واحد بواحد إلى مرساة | ترتيب محفوظ |
| `scripts/elbasha_turnkey.rsc` | `set kind=pcq` | لا تغيير `kind` بعد الإنشاء | لا فشل |
| `scripts/elbasha_turnkey.rsc` | الكتابة فوق مستخدم API | حارس `ebApiOwned` | لا مساس بحساب خارجي |
| `scripts/elbasha_turnkey.rsc` | بقاء API-SSL بعد إزالة كلمة السر | تعطيل في else | لا خدمة قديمة |
| `scripts/check-rsc.mjs` | فحص شكلي فقط | فحص أمني/دلالي + قائمة الثيمات | يفشل قبل النشر |

### 4.4 البناء والتوثيق والاختبارات

| الملف | الإصلاح | النتيجة |
| :--- | :--- | :--- |
| `scripts/build.mjs` | تحقق fail-fast، manifest، مقارنة SHA-256، تقرير حجم | بناء قابل للتكرار |
| `scripts/check-secrets.mjs` | فحص رموز/مفاتيح/كلمات سر | لا أسرار |
| `tests/*` | Static + Playwright + Voucher Studio | تغطية آلية |
| `scripts/perf.mjs` | قياس أداء حقيقي | أرقام قابلة للتكرار |
| `.github/workflows/ci.yml` | lint/build/static/e2e/audit/artifacts + previews يدوية | بوابة جودة |
| `README.md` / `docs/INSTALL-MikroTik.md` / `SECURITY.md` / `CHANGELOG.md` | مطابقة الواقع + تحذير admin + قيود | توثيق صادق |
| `package.json` / lock | سكربتات `test`, `build:check`, `check`, `perf` وPlaywright مثبت | تشغيل موحد |

---

## 5. التحسينات الأمنية وكيفية التحقق

| التحسين | التحقق |
| :--- | :--- |
| CSP `default-src 'none'` + `script-src-attr 'none'` | `npm run test:static` + Playwright console errors |
| مصدر خطأ RouterOS خامل | اختبار `RouterOS error text cannot inject markup or script` |
| QR `#v=` وإزالة الرقم من الرابط | اختبار QR/CHAP + `history.replaceState` |
| CHAP MD5 بالترتيب الصحيح | اختبار hash مقابل `createHash('md5')` |
| PAP فقط عند غياب CHAP | اختبار `?nochap=1` |
| منع إدارة WAN | `npm run check:rsc` + قواعد `.rsc` |
| API-SSL فقط وصلاحيات دنيا | `check-rsc` + مراجعة `.rsc` |
| عدم الكتابة فوق مستخدم API خارجي | حارس `ebApiOwned` + `check-rsc` |
| Voucher XSS/CSS/RouterOS injection | اختبارات الاستيراد والحقن |
| حدود الاستيراد/التوليد | اختبارات 512KB/50/10000/2000 |
| localStorage تالف/محظور | اختباران مستقلان |
| أسرار المستودع | `npm run check:secrets` |
| بناء مطابق | `npm run build:check` |

**ملاحظة صادقة:** CSP عبر `<meta>` لا يدعم `frame-ancestors` ولا التقارير. أزلنا `frame-ancestors` بدل الإيحاء بحماية غير موجودة، ووثّقنا ذلك.

---

## 6. الثيمات الجديدة

| القالب | الهوية | أبرز العناصر |
| :--- | :--- | :--- |
| `obsidian-pro` | فندقي فاخر: أسود عميق/جرافيت/ذهبي شامبانيا | بطاقة داكنة، خطوط ذهبية رفيعة، زر اتصال ذهبي |
| `ocean-pulse` | بحري رقمي هادئ: كحلي/سماوي/فيروزي | موجات خفيفة، بطاقة زجاجية، أيقونة Wi-Fi متحركة |
| `riyadh-vision` | عربي معاصر: رملي/زمردي/ذهبي | زخارف هندسية خفيفة، خط عربي واضح، مساحات مريحة |
| `apple-clean` | تقني بسيط: أبيض/رمادي/أزرق ناعم | مساحات بيضاء، Input كبير، Micro-interactions |
| `holographic-future` | مستقبلي: بنفسجي كهربائي/نيلي/سماوي | تدرجات هولوغرافية، خطوط ضوئية، حركة محسوبة |

**المعاينات الفعلية** (مولدة بـ Playwright من الصفحات نفسها):

| القالب | PNG | WebP |
| :--- | :---: | :---: |
| Obsidian Pro | ![](previews/obsidian-pro.png) | `previews/obsidian-pro.webp` |
| Ocean Pulse | ![](previews/ocean-pulse.png) | `previews/ocean-pulse.webp` |
| Riyadh Vision | ![](previews/riyadh-vision.png) | `previews/riyadh-vision.webp` |
| Apple Clean | ![](previews/apple-clean.png) | `previews/apple-clean.webp` |
| Holographic Future | ![](previews/holographic-future.png) | `previews/holographic-future.webp` |

---

## 7. تحسينات الأداء

### 7.1 البناء

| المقياس | القيمة |
| :--- | :--- |
| إجمالي صفحات المصدر | 2501.8KB |
| إجمالي `dist/` | 2375.4KB |
| نسبة التصغير | **−5.1%** |
| أكبر صفحة | `holographic-future/login.html` — 63.0KB (gzip 16.8KB) |
| عدد المكتبات الخارجية | 0 (QR مكتبة محلية واحدة في Voucher Studio فقط) |
| الخطوط | محلية مقتطعة، 25–35KB لكل وزن |

### 7.2 قياس الصفحات (Playwright، 390×844، خادم محلي)

| القالب | حجم المصدر | حجم dist | تحميل أول | DCL | DOM | طلبات | ذاكرة JS | متوسط التحميل |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apple-clean | 66.2 KB | 61.7 KB | 971 ms | 114 ms | 256 | 4 | 884 KB | 493 ms |
| aurora-glass | 62.0 KB | 57.7 KB | 488 ms | 408 ms | 264 | 4 | 885 KB | 324 ms |
| cyberpunk | 62.6 KB | 58.3 KB | 502 ms | 468 ms | 259 | 4 | 885 KB | 367 ms |
| holographic-future | 67.4 KB | 63.0 KB | 491 ms | 78 ms | 259 | 4 | 884 KB | 374 ms |
| luxury-gold | 61.9 KB | 57.5 KB | 596 ms | 75 ms | 257 | 3 | 885 KB | 340 ms |
| neo-brutalist | 61.7 KB | 57.3 KB | 429 ms | 79 ms | 257 | 4 | 885 KB | 313 ms |
| nordic-studio | 61.1 KB | 56.8 KB | 429 ms | 58 ms | 256 | 4 | 885 KB | 298 ms |
| obsidian-pro | 67.0 KB | 62.6 KB | 462 ms | 370 ms | 261 | 5 | 884 KB | 405 ms |
| ocean-pulse | 66.6 KB | 62.1 KB | 569 ms | 466 ms | 262 | 4 | 884 KB | 396 ms |
| oled-matrix | 64.0 KB | 59.6 KB | 493 ms | 425 ms | 275 | 4 | 885 KB | 353 ms |
| riyadh-vision | 66.5 KB | 62.0 KB | 436 ms | 71 ms | 257 | 5 | 884 KB | 408 ms |
| spatial-glass | 62.9 KB | 58.5 KB | 383 ms | 377 ms | 260 | 4 | 885 KB | 294 ms |
| swiss-minimal | 61.5 KB | 57.1 KB | 512 ms | 435 ms | 256 | 4 | 885 KB | 344 ms |

القياس على Chromium 156، محاكاة هاتف 390×844، خادم محلي عبر HTTP. `Load` هو أول تحميل بارد، و`DCL` هو DOMContentLoaded، و«متوسط التحميل» متوسط 3 محاولات بعد التسخين. لا تُسجَّل Paint Timing في Chromium headless، لذلك لم نعرض FCP ونعرض DCL بدلاً منه.

### 7.3 Voucher Studio

| المقياس | القيمة |
| :--- | :--- |
| توليد 63 كرتاً (3 فئات) | 877 ms |
| الكروت / رموز QR / صفحات A4 | 63 / 63 / 3 |
| عناصر DOM بعد العرض | 1983 |
| ذاكرة JS قبل / بعد / بعد التفريغ | 857 KB / 2302 KB / 2357 KB |
| ذاكرة تقريبية لكل كرت | 23 KB |

التوليد يتم في المتصفح بالكامل بلا رفع أي كرت إلى خادم، والذاكرة المتبقية بعد التفريغ جزء منها ذاكرة المتصفح الأساسية لا تسرباً من الاستوديو.

> القياس المحلي لا يعادل شبكة حقيقية أو هاتفاً ضعيفاً، لكنه يثبت غياب الطلبات الخارجية، صغر DOM، وسرعة التوليد النسبية.

---

## 8. نتائج الاختبارات

| الاختبار | الأمر | النتيجة |
| :--- | :--- | :--- |
| فحص ESLint | `npm run lint` | ✅ نجح |
| فحص RouterOS | `npm run check:rsc` | ✅ نجح (بنية + أمان للتركيب والفحص الذاتي) |
| فحص RouterOS الذاتي | `npm run test:routeros` | ✅ 7/7 (سكوني) |
| فحص الأسرار | `npm run check:secrets` | ✅ لا أسرار |
| Static HTML/CSS/JS/ثيمات/معاينات/manifest/AI files | `npm run test:static` | ✅ 24/24 (17 سابقاً + 7 RouterOS) |
| البناء | `npm run build` | ✅ 13 قالباً |
| قابلية إعادة البناء | `npm run build:check` | ✅ مطابق SHA-256 |
| بناء نسخة العرض | `npm run build:demo` | ✅ `_site/` بـ13 قالباً، 55 رابط sitemap، وبلا placeholders |
| Playwright للقوالب | `node --test tests/themes.test.mjs` | ✅ 77/77 |
| Voucher Studio | `node --test tests/vouchers.test.mjs` | ✅ 17/17 |
| **الإجمالي** | `npm test` | ✅ **118/118** (24 static + 77 themes + 17 vouchers) |
| الأداء | `npm run perf` | ✅ تقرير كامل (13 قالباً + Voucher Studio) |
| CI | GitHub Actions | ✅ ملف صالح؛ لم يُشغَّل على GitHub في هذه الجلسة |

### تغطية الاختبارات

- **القوالب:** 13 قالباً × 4 صفحات × 5 مقاسات = 260 حالة تحميل، مع فحص console/requests/overflow/fonts/H1/touch targets/placeholder leaks.
- **الدخول:** QR/CHAP، QR غير صالح، PAP، أرقام عربية، إدخال فارغ/قصير، رسالة RouterOS، حقن HTML في الخطأ، reduced motion.
- **Voucher Studio:** التوليد، A4، الهوامش، الاستيراد، الحقن، localStorage، Presets، QR fallback، الطباعة، التصدير، الحدود، وتحذير `beforeunload` عند وجود كروت مولّدة.
- **RouterOS ساكن:** سكون الفحص الذاتي (لا `add`/`set`/`remove`/`reboot`)، تغطية عقد الجسر والهوتسبوت والجدار الناري وAPI والطوابير، CHAP أولاً وPAP اختياري، وصلاحيات `eb-api` الدنيا.
- **الظهور الآلي:** بناء `_site/robots.txt` و`sitemap.xml` (55 رابطاً) و`llms.txt` و`pricing.md`، ووجود canonical/OG/Twitter في صفحة الهبوط والمعرض وعينة القوالب، وعدم وجود placeholders في النسخة الحية.
- **الجذر/المعرض:** صفحات الجذر، iframes، إعادة التوجيه.
- **الترخيص وهوية المطور:** وجود شريط المطور وأيقونة واتساب وروابط الموقع/GitHub/واتساب في 58 صفحة (52 قالباً + 4 جذر + المعرض + استوديو الكروت)، وروابط `noopener noreferrer` و`referrerpolicy`، وفحص نص الرخصة وبيانات `package.json` وREADME.
- **نسخة العرض:** بناء `_site/` فعلياً، خلو صفحاته من placeholders، وجود صفحة الهبوط والمعرض والكروت وLICENSE، ومنع روابط الخطوط الرمزية.

---

## 9. الملفات المعدلة والجديدة والمحذوفة

### جديدة

- `scripts/theme-kit/base.mjs`، `scripts/theme-kit/themes.mjs`، `scripts/generate-themes.mjs`.
- 5 مجلدات قوالب × (4 صفحات + `assets/logo.svg`) = 25 ملفاً.
- `tests/helpers.mjs`، `tests/serve.mjs`، `tests/static.test.mjs`، `tests/themes.test.mjs`، `tests/vouchers.test.mjs`.
- `scripts/check-secrets.mjs`، `scripts/perf.mjs`.
- `CHANGELOG.md`، `AUDIT-REPORT.md`، `llms.txt`، `AGENTS.md`، `docs/AI-DISCOVERY.md`.
- `LICENSE` (رخصة El Basha Net 1.0 بدل MIT).
- `scripts/build-demo.mjs` و`.github/workflows/pages.yml` (نسخة العرض الحية).
- 13 PNG + 13 WebP في `previews/`، و4 صور كروت + GIF في `docs/img/`.

### معدلة

- 52 صفحة قوالب (32 للقوالب الثمانية القديمة + 20 مولدة) + 4 صفحات جذر، لإضافة شريط المطور وأيقونة واتساب.
- `gallery.html`، `vouchers/vouchers.html`، `README.md`، `docs/INSTALL-MikroTik.md`، `SECURITY.md`.
- `scripts/build.mjs`، `scripts/switch-theme.mjs`، `scripts/check-rsc.mjs`، `scripts/elbasha_turnkey.rsc`، `scripts/make-previews.mjs`، `scripts/make-voucher-shots.mjs`.
- `vouchers/vouchers.html`، `eslint.config.mjs`، `package.json`، `package-lock.json`، `.gitignore`، `.github/workflows/ci.yml`، `.github/workflows/previews.yml`، `.github/workflows/voucher-shots.yml`.
- `dist/` (مخرج بناء موقّع في `manifest.json`).

### جديدة في 1.3.0

- `scripts/elbasha_selftest.rsc` — فحص RouterOS ذاتي للقراءة فقط.
- `tests/routeros.test.mjs` — 7 اختبارات ساكنة لسكون الفحص الذاتي وتغطيته.
- `docs/ROUTEROS-VALIDATION.md` — التحقق على راوتر حقيقي وCHR/QEMU وحدود البيئة.
- `pricing.md` — ملف الأسعار والترخيص الآلي.
- `_site/robots.txt`، `_site/sitemap.xml`، `_site/llms.txt`، `_site/pricing.md` — مخرجات بناء العرض (غير متتبعة في Git).

### معدلة في 1.3.0

- `scripts/build-demo.mjs` — sitemap/robots/llms/pricing ووسوم canonical/OG/Twitter.
- `tests/static.test.mjs` — 7 اختبارات إضافية لملفات العرض والوسوم.
- `tests/vouchers.test.mjs` — اختبار تحذير المغادرة.
- `vouchers/vouchers.html` — تحذير `beforeunload` للكروت المولّدة.
- `package.json` و`package-lock.json` — `test:routeros` وربط الفحص الذاتي.
- `.github/workflows/pages.yml` — مسارات ومراقبة وتحققات نشر جديدة.
- `docs/AI-DISCOVERY.md`، `llms.txt`، `README.md`، `SECURITY.md`، `AGENTS.md`،
  `docs/INSTALL-MikroTik.md`، `CHANGELOG.md`، `AUDIT-REPORT.md` — تحديث الواقع
  والحدود.
- `dist/` — إعادة بناء بعد تعديل Voucher Studio.

### محذوفة

- لا ملفات وظيفية حُذفت. استُبدلت صفحات الجذر القديمة بنسخ hardened، وأُزيل `frame-ancestors` غير المدعوم من CSP. النسخ الاحتياطية للمراجعة فقط في `/tmp/opencode/backup-themes` وليست جزءاً من المستودع.

---

## 9.5 الظهور في إجابات الذكاء الاصطناعي (AI SEO / GEO)

أُضيفت طبقة فهم آلي وظهور في إجابات النماذج، مع توضيح أن الملفات وحدها لا تضمن التوصية:

| العنصر | الملف/الإجراء | الحالة |
| :--- | :--- | :--- |
| ملخص آلي للمشروع | `llms.txt` | ✅ مضاف |
| دليل وكلاء البرمجة | `AGENTS.md` | ✅ مضاف |
| خطة الظهور والمتابعة | `docs/AI-DISCOVERY.md` | ✅ مضاف |
| إجابة تعريفية قابلة للاقتباس | `README.md` | ✅ مضاف |
| أسئلة شائعة حقيقية | `README.md` | ✅ مضاف |
| خريطة الموقع | `_site/sitemap.xml` | ✅ 55 رابطاً مطلقاً، مع اختبار ساكن |
| سياسة الزحف | `_site/robots.txt` | ✅ يسمح للجميع ويشير إلى sitemap |
| ملف الأسعار | `pricing.md` → `_site/pricing.md` | ✅ مجاني بلا باقات مدفوعة، وشروط الإسناد |
| وسوم canonical/OG/Twitter | `_site` فقط | ✅ صفحة الهبوط والمعرض وعينة القوالب |
| وصف مستودع GitHub | `gh repo edit` | ✅ محدّث سابقاً |
| مواضيع GitHub | 15 موضوعاً (mikrotik، routeros، hotspot، captive-portal، arabic، rtl، …) | ✅ مضافة سابقاً |
| فهرسة Bing/Brave/Google | يتطلب حسابات وتحقق ملكية | ⏳ لم يُنفَّذ؛ الملفات جاهزة فقط |
| IndexNow | مفتاح ورفع وإرسال API | ⏳ لم يُنفَّذ |
| GitHub release v1.3.0 | `gh release create` | ⏳ لم يُنفَّذ (خارج نطاق هذه الجلسة) |
| إشارات خارجية حقيقية | مقالات/مراجعات/مجتمعات | ⏳ عمل تسويقي لاحق، لم تُصنع مراجعات وهمية |

**ما لم يُدّعَ:** لم نصنع مراجعات أو نجومًا أو أرقامًا وهمية. التوصية في إجابات AI تعتمد على الفهرسة والثقة الخارجية، وليست شيئًا يمكن فرضه بملف واحد. الخطوات المتبقية موثقة في `docs/AI-DISCOVERY.md`.

> **حالة النشر:** دُفع هذا الإصدار (1.3.0) إلى `main`، ونجح workflow `Deploy live demo` الذي يتحقق من `sitemap.xml` و`pricing.md` و`robots.txt` ووسم canonical قبل النشر. الملفات الجديدة ترجع 200 على الموقع الحي، وخريطة الموقع تضم 55 رابطاً. لم تُتحقق الفهرسة الخارجية أو الاقتباس، ووجود الملفات لا يضمنهما.

---

## 10. المشكلات غير المحلولة وحدود التحقق

| # | المشكلة/الحد | الخطورة | السبب | الحل المقترح |
| :-- | :--- | :--- | :--- | :--- |
| U1 | لم يُنفَّذ `.rsc` على RouterOS CHR | **عالية** | لا بيئة CHR متاحة | استيراد على CHR/راوتر اختباري، تشغيل `elbasha_selftest.rsc`، مراجعة أسطر `SELFTEST` من نوع FAIL و`ElBasha: could not ...`، واختبار الدخول/الخروج وفق `docs/ROUTEROS-VALIDATION.md` |
| U2 | دلالات `move`/`queue type`/`walled-garden ip`/`dst-limit` غير مختبَرة سلوكياً | متوسطة | تعتمد على إصدار RouterOS | اختبار على 7.15+ و7.19، وتثبيت الإصدار في `ebRef` |
| U3 | `frame-ancestors` غير مدعوم في meta CSP | منخفضة | قيد معيار CSP | إضافة ترويسة HTTP على الراوتر/الاستضافة إن لزم |
| U4 | FCP غير متاح في Chromium headless | منخفضة | لا تُسجَّل paint entries | استخدم DCL أو Lighthouse/WebPageTest لقياس FCP |
| U5 | `$(error)` مصدره `<textarea>`؛ سيناريو `</textarea>` نظري | منخفضة | RouterOS يستبدل النص خاماً | رسائل RouterOS الحالية ثابتة؛ لو تغيّرت، استخدم ترويسة/بروكسي يرمّز النص |
| U6 | `innerHTML` في Voucher Studio لبناء البطاقات | منخفضة | أسرع من DOM لكل كرت | كل الحقول تمر عبر `esc`/allow-lists؛ أُضيفت اختبارات حقن |
| U7 | لم تُختبر على macOS/Windows | منخفضة | بيئة Linux فقط | تشغيل `npm test` على مصفوفة OS في CI |
| U8 | خطوط مقتطعة قد تفقد محارف نادرة | منخفضة | توفير الحجم | أعد الاقتصاص بمحارف إضافية عند الحاجة |
| U9 | الفهرسة الخارجية وGitHub release لم تُنفَّذ | متوسطة | تحتاج حسابات Google/Bing/Brave/IndexNow، وإنشاء release خطوة منفصلة | نفّذ خطوات `docs/AI-DISCOVERY.md` بعد النشر، ولا تدّعِ فهرسة قبل التحقق |
| U10 | الفهرسة الخارجية لـ1.3.0 لم تُتحقق | متوسطة | تحتاج حسابات Google/Bing/Brave/IndexNow وإشارات خارجية | نفّذ خطوات `docs/AI-DISCOVERY.md`، ولا تدّعِ فهرسة أو اقتباساً قبل التحقق |

---

## 11. الإصدار النهائي

- **الإصدار:** `1.3.0`
- **عدد القوالب:** 13
- **عدد صفحات القوالب:** 52
- **حالة البناء:** ✅ ناجح وقابل لإعادة البناء
- **حالة الفحوص الأساسية:** ✅ lint + RouterOS (تركيب + فحص ذاتي) + secrets + static
- **حالة الاختبارات:** ✅ 118/118 (24 static + 77 Playwright للقوالب + 17 لاستوديو الكروت)
- **فحص RouterOS الذاتي:** ✅ 7/7 اختبارات ساكنة تثبت أنه للقراءة فقط؛ لم يُشغَّل على CHR/راوتر حقيقي هنا.
- **المعاينات:** ✅ 13 PNG + 13 WebP و4 صور كروت + GIF مولدة من الصفحات النهائية
- **`dist/`:** مضمّن مع `manifest.json` (حجم + SHA-256 لكل ملف)
- **الترخيص:** El Basha Net License 1.0 — استخدام شخصي وتجاري مسموح مع حفظ حقوق المؤلف وروابط المطور، ومنع إعادة بيع حزمة القوالب كمنتج مستقل بدون إذن كتابي. الخطوط SIL OFL 1.1 ومكتبة QR MIT.
- **هوية المطور:** شريط **ZeidexSoft** وأيقونة واتساب عائمة في 52 صفحة قوالب + 4 صفحات جذر + المعرض + استوديو الكروت، مع شريط أخبار متحرك قابل للإيقاف أعلى كل صفحة.
- **التوثيق:** README + LICENSE + INSTALL + SECURITY + CHANGELOG + هذا التقرير + `llms.txt` + `AGENTS.md` + `docs/AI-DISCOVERY.md` + `docs/ROUTEROS-VALIDATION.md` + `pricing.md`
- **التجربة الحية:** تُبنى من `main` على `https://zeiad6.github.io/login-wifi-page/` عبر GitHub Pages بمصدر **GitHub Actions**. نجح workflow **Deploy live demo** (build + deploy) سابقاً، وتُرجع الصفحة الرئيسية والمعرض وقالب `luxury-gold` واستوديو الكروت و`LICENSE` بالرمز 200. تم دفع 1.3.0 ونشره بنجاح؛ تحقق workflow من `sitemap.xml` و`robots.txt` و`pricing.md` ووسم canonical قبل النشر، والروابط الجديدة ترجع 200.
- **الظهور في AI:** وصف مستودع GitHub و15 موضوعاً محدثان سابقاً، وملفات `llms.txt`/`pricing.md`/`sitemap.xml`/`robots.txt` ووسوم canonical/OG جاهزة ومُختبرة محلياً؛ الفهرسة الخارجية وإنشاء release 1.3.0 لم يُنفَّذا (انظر 9.5).

**التوصية:** قبل النشر الإنتاجي: غيّر كلمة سر `admin`، ثبّت `ebRef` على وسم إصدار، خذ نسخة احتياطية، ونفّذ `/import` على CHR أو راوتر اختباري أولاً. بعد الاستيراد راجع كل سطر `ElBasha: could not ...` واختبر الدخول/الخروج من هاتف فعلي.
