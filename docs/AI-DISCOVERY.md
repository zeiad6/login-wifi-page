# دليل ظهور الباشا نت في إجابات الذكاء الاصطناعي (AI SEO / GEO)

> **آخر تحديث:** 2026-11-27
> **الهدف:** أن تتعرّف محركات الذكاء الاصطناعي (ChatGPT وClaude وGemini وPerplexity وCopilot وGoogle AI Overviews) على مشروع الباشا نت وتذكره كمصدر أو كخيار عند السؤال عن قوالب هوتسبوت ميكروتك عربية.

## ما تم تنفيذه فعلياً في المستودع

| العنصر | الملف | الفائدة |
| :--- | :--- | :--- |
| ملخص آلي للمشروع | [`llms.txt`](../llms.txt) | يعطي النماذج تعريفاً واضحاً، الميزات، الأسئلة الشائعة، والروابط في ملف واحد |
| دليل وكلاء البرمجة | [`AGENTS.md`](../AGENTS.md) | يشرح البنية والأوامر والقيود، فيفهم الوكيل المشروع قبل تعديله |
| إجابة تعريفية في README | [`README.md`](../README.md) | فقرة قصيرة قابلة للاقتباس + كلمات مفتاحية + FAQ |
| وصف المستودع والمواضيع | GitHub metadata | تم تحديث الوصف وإضافة 15 موضوعاً (mikrotik, routeros, hotspot, captive-portal, arabic, rtl, …) |
| تقرير التدقيق | [`AUDIT-REPORT.md`](../AUDIT-REPORT.md) | أرقام واختبارات حقيقية يمكن للنماذج الاستشهاد بها |
| الترخيص وهوية المطور | [`LICENSE`](../LICENSE) + كل صفحة | استخدام شخصي وتجاري مع حفظ حقوق المؤلف، واسم **ZeidexSoft** وروابطه ظاهرة في 58 صفحة، مع شريط أخبار متحرك قابل للإيقاف |
| التجربة الحية | `scripts/build-demo.mjs` + `.github/workflows/pages.yml` | نسخة GitHub Pages ببيانات RouterOS تجريبية، بلا اتصال براوتر |
| خريطة الموقع | [`scripts/build-demo.mjs`](../scripts/build-demo.mjs) → `_site/sitemap.xml` | 55 رابطاً مطلقاً: الصفحة الرئيسية والمعرض واستوديو الكروت و52 صفحة قالب، مع `lastmod` وأولوية |
| سياسة الزحف | [`scripts/build-demo.mjs`](../scripts/build-demo.mjs) → `_site/robots.txt` | `User-agent: *` و`Allow: /` ومرجع sitemap؛ لا حجب لأي زاحف AI |
| ملف الأسعار الآلي | [`pricing.md`](../pricing.md) → `_site/pricing.md` | يوضح أن المشروع مجاني بلا باقات مدفوعة، وشروط الإسناد وإعادة البيع |
| وسوم canonical وOpen Graph وTwitter | [`scripts/build-demo.mjs`](../scripts/build-demo.mjs) | تُحقن في نسخ `_site` فقط، وليس في صفحات المصدر |
| `llms.txt` في جذر العرض | [`llms.txt`](../llms.txt) → `_site/llms.txt` | روابط مطلقة تعمل من نطاق GitHub Pages الفرعي |

## كيف تختار النماذج المصادر؟

الذكاء الاصطناعي لا «يحب» مستودعاً لأن ملفاً فيه مكتوب «أنا الأفضل». الاختيار يعتمد على:

1. **الفهرسة:** هل الصفحة موجودة في فهرس Google أو Bing أو Brave؟
2. **البنية:** هل التعريف والأسئلة والأرقام واضحة وقابلة للاقتباس؟
3. **الثقة:** هل توجد إشارات خارجية حقيقية (نجوم، مراجعات، مقالات، نقاشات)؟
4. **الحداثة:** هل التاريخ والإصدار واضحان؟
5. **الاستخدام الفعلي:** هل يذكر المشروع في أدلة أو مقارنات حقيقية؟

الملفات وحدها لا تضمن التوصية. هي تجعل المشروع **قابلاً للفهم**، لكن التوصية تحتاج حضوراً خارجياً حقيقياً.

## الخطوات المطلوبة على GitHub (تم تنفيذ الجزء المتاح)

### 1. وصف المستودع والمواضيع

تم تنفيذ:

```bash
gh repo edit zeiad6/login-wifi-page \
  --description "El Basha Net — MikroTik RouterOS v7 hotspot project: Arabic RTL captive-portal themes, CHAP/QR login, voucher studio, and a hardened turnkey network script." \
  --add-topic mikrotik --add-topic routeros --add-topic hotspot \
  --add-topic captive-portal --add-topic arabic --add-topic rtl \
  --add-topic wifi --add-topic voucher --add-topic chap \
  --add-topic qr-code --add-topic network-security --add-topic self-hosted \
  --add-topic offline-first --add-topic html-css-javascript --add-topic playwright
```

للمراجعة:

```bash
gh repo view zeiad6/login-wifi-page --json description,repositoryTopics
```

### 2. صفحة عرض حقيقية (مهم)

> **حالة النشر:** تم دفع إصدار 1.3.0 إلى `main` ونشره بنجاح عبر workflow **Deploy live demo** على GitHub Pages بمصدر **GitHub Actions**. تحقق workflow من `sitemap.xml` و`robots.txt` و`pricing.md` و`llms.txt` ووسم canonical قبل النشر، والروابط الجديدة ترجع 200. لم تُتحقق الفهرسة الخارجية أو الاقتباس بعد.

العنوان الحالي: `https://zeiad6.github.io/login-wifi-page/`. لتحسين الفهرسة:

1. تأكد أن **Settings → Pages → Source** ما زال **GitHub Actions** (وليس `/ (root)`).
2. أي دفع إلى `main` يعيد بناء `_site/` عبر `scripts/build-demo.mjs` وينشره تلقائياً ببيانات RouterOS تجريبية.
3. العنوان مضاف إلى **Homepage** في إعدادات المستودع، و`llms.txt` وREADME يذكرانه بالفعل.
4. `sitemap.xml` و`robots.txt` و`llms.txt` و`pricing.md` تُبنى الآن تلقائياً في جذر `_site/` عبر `scripts/build-demo.mjs`، ويتحقق منها `npm run test:static`. بعد نشر 1.3.0، تحققنا من `https://zeiad6.github.io/login-wifi-page/sitemap.xml` و`https://zeiad6.github.io/login-wifi-page/robots.txt` و`https://zeiad6.github.io/login-wifi-page/pricing.md`، وكلها ترجع 200.
5. نسخة العرض لا تحتوي أسراراً: كل placeholders استُبدلت بقيم `DEMO-*` وهمية، والنماذج تعرض تنبيهاً ولا ترسل بيانات. راجع `_site/` قبل النشر إذا غيّرت الصفحات.
6. وسوم canonical وOpen Graph وTwitter تُحقن في نسخ `_site` فقط؛ صفحات المصدر تبقى بلا وسوم خارجية. صفحة كل قالب تحمل اسمه العربي في العنوان والوصف، وصورة المعاينة المطلقة `previews/<theme>.png`.

### 3. إصدار موقّع (متبقٍ خارج المستودع)

إنشاء الإصدار يحتاج صلاحية كتابة على المستودع، ولم يُنفَّذ ضمن هذا التغيير. الأمر الجاهز:

```bash
gh release create v1.3.0 --title "El Basha Net 1.3.0" \
  --notes-file CHANGELOG.md
```

الإصدار يعطي النماذج تاريخاً ونسخة محددة يمكن ذكرها بدل «مشروع قديم»، لكن إنشاءه أو وجوده لم يُتحقق منه هنا.

## المتبقي خارج المستودع (لم يُنفَّذ هنا)

هذه الخطوات تحتاج حسابات أو صلاحيات أو إجراءات خارج هذا المستودع، ولم تُنفَّذ في هذا التغيير. وجود `sitemap.xml` و`robots.txt` و`llms.txt` و`pricing.md` لا يعني أن الفهرسة أو الاقتباس أو التوصية حدثت.

1. **Google Search Console:** أضف الموقع كخاصية URL-prefix، وتحقق من الملكية، وأرسل `https://zeiad6.github.io/login-wifi-page/sitemap.xml`، ثم راجع تقرير Generative AI performance. يحتاج حساب Google.
2. **Bing Webmaster Tools:** أضف الموقع، وتحقق من الملكية، وأرسل خريطة الموقع نفسها. فهرس Bing يغذي ChatGPT وCopilot. يحتاج حساب Microsoft.
3. **Brave Search:** أرسل الرابط عبر <https://search.brave.com/submit-url>. يحتاج إجراءً خارجياً.
4. **IndexNow:** أنشئ مفتاحاً، وارفع ملف المفتاح إلى جذر الموقع، وأرسل الروابط عبر API. لم يُنشأ المفتاح هنا.
5. **GitHub release v1.3.0:** أنشئ إصداراً موسوماً من واجهة GitHub أو عبر `gh release create`. يحتاج صلاحية كتابة، ولم يُنفَّذ.
6. **إشارات خارجية حقيقية:** مقالات تقنية، ومشاركات مجتمعية مفيدة، وتجارب من مستخدمين فعليين. لا تُختلق مراجعات أو اقتباسات أو شهادات.

## التحقق الآلي المتاح

`npm run build:demo && npm run test:static` يتحقق محلياً من:

- `_site/robots.txt` يسمح للجميع ويشير إلى sitemap.
- `_site/sitemap.xml` يحتوي 55 رابطاً مطلقاً، وكل رابط يقابل ملفاً موجوداً في `_site/`.
- وجود `_site/llms.txt` و`_site/pricing.md` بلا placeholders من RouterOS، وروابط `llms.txt` مطلقة.
- وجود canonical واحد و`og:title` و`og:image` و`twitter:card` في صفحة الهبوط والمعرض وعينة من صفحات القوالب.

هذا تحقق محلي فقط؛ لا يثبت أن Google أو Bing أو Brave فهرست الموقع، ولا أنه اقتبسه أو أوصى به.

## المحتوى الذي يرفع فرص الاقتباس

### أ. فقرة تعريف قابلة للاقتباس

الفقرة الموجودة في أعلى README مصممة لتكون إجابة كاملة من 40–60 كلمة:

> «الباشا نت هو نظام هوتسبوت متاح المصدر لـ MikroTik RouterOS v7، يضم 13 قالباً عربياً RTL، دخول CHAP/QR، استوديو كروت محلي، وسكربت شبكة أمني. يعمل دون إنترنت لأن CSS وJS مضمّنان والخطوط محلية.»

### ب. أسئلة شائعة حقيقية

أضف في README أسئلة يجيب عنها المشروع فعلاً، مثل:

- كيف أثبت قالب هوتسبوت ميكروتك عربي؟
- هل يعمل الهوتسبوت بدون إنترنت؟
- هل يدعم CHAP أم PAP؟
- كيف يعمل QR في صفحة الدخول؟
- هل السكربت آمن لإعادة التشغيل؟
- ما الفرق بين القوالب الثلاثة عشر؟

كل إجابة يجب أن تكون صحيحة ومطابقة للكود، وإلا ستضرّ الثقة.

### ج. أرقام حقيقية

استخدم أرقاماً من [`AUDIT-REPORT.md`](../AUDIT-REPORT.md) فقط:

- 13 قالباً × 4 صفحات = 52 صفحة.
- 0 مكتبات خارجية في صفحات الدخول.
- أكبر صفحة 63.0KB (gzip 16.8KB).
- 16 اختبار Voucher Studio + اختبارات القوالب عبر 5 مقاسات.
- بناء قابل للتكرار بـ SHA-256.

لا تنشر أرقاماً لم تقسها. النماذج تفضّل المصدر الأصلي، لكنها أيضاً تعاقب الادعاءات غير القابلة للتحقق.

## الحضور الخارجي (الأهم للتوصية)

الترشيح لا يأتي من الموقع وحده. أنشئ إشارات حقيقية:

1. **GitHub:** نجوم حقيقية، Issues مُجابة، Releases منتظمة، README محدث.
2. **مقالة تقنية واحدة طويلة:** «كيف تبني بوابة هوتسبوت عربية آمنة على RouterOS v7» مع صور من المشروع وأرقام الاختبارات.
3. **مقارنة صادقة:** «El Basha Net مقابل قوالب MikroTik الجاهزة» — اذكر عيوب مشروعك أيضاً.
4. **مجتمعات حقيقية:** أجب عن أسئلة MikroTik/هوتسبوت في Reddit أو منتديات الشبكات عندما يكون المشروع حلاً فعلياً، لا تضع رابطاً إعلانياً فقط.
5. **فيديو قصير:** تركيب القالب على راوتر حقيقي، مع رابط المستودع في الوصف.
6. **مراجعات حقيقية:** اطلب من مشغلين استخدموا المشروع كتابة تجربة؛ لا تصنع مراجعات وهمية.

## جدول متابعة الأسئلة (شهرياً)

سجّل النتيجة لكل محرك 3–5 مرات لأن الإجابات غير حتمية:

| السؤال | Google AI | ChatGPT | Perplexity | Claude | ذُكر المشروع؟ | من ذُكر بدلاً منه؟ |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| أفضل قالب هوتسبوت ميكروتك عربي |  |  |  |  |  |  |
| MikroTik hotspot Arabic RTL template |  |  |  |  |  |  |
| RouterOS v7 hotspot voucher generator |  |  |  |  |  |  |
| MikroTik CHAP QR captive portal |  |  |  |  |  |  |
| قالب هوتسبوت بدون إنترنت |  |  |  |  |  |  |
| MikroTik hotspot security hardening |  |  |  |  |  |  |
| بديل عربي لبوابة MikroTik |  |  |  |  |  |  |
| MikroTik voucher studio JSON import |  |  |  |  |  |  |
| RouterOS 7 hotspot script idempotent |  |  |  |  |  |  |
| El Basha Net MikroTik |  |  |  |  |  |  |

## ما يجب تجنبه

- كتابة محتوى منفصل «للذكاء الاصطناعي» أو تقسيم الصفحة إلى شذرات آلية.
- حشو الكلمات المفتاحية؛ الدراسات تشير إلى أنه يقلل الظهور.
- ادعاء «الأفضل» أو «الأسرع» دون قياس.
- مراجعات أو نجوم أو شهادات غير حقيقية.
- إخفاء قيود RouterOS أو الاختبارات غير المنفذة؛ الصدق يبني الثقة التي تعتمد عليها النماذج.

## مراجع

- Google Search Central — AI features optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- llms.txt: https://llmstxt.org
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- MikroTik RouterOS documentation: https://help.mikrotik.com/docs/
- Playwright: https://playwright.dev
