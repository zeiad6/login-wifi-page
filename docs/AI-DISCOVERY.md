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
| الترخيص وهوية المطور | [`LICENSE`](../LICENSE) + كل صفحة | استخدام شخصي وتجاري مع حفظ حقوق المؤلف، واسم **المهندس زياد — ZeidexSoft** وروابطه ظاهرة في 58 صفحة |
| التجربة الحية | `scripts/build-demo.mjs` + `.github/workflows/pages.yml` | نسخة GitHub Pages ببيانات RouterOS تجريبية، بلا اتصال براوتر |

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

> **قبل الفهرسة:** ادفع إصدار 1.1.0 إلى `main` أولاً. المستودع العام لا يزال على الكود القديم (8 قوالب)، وأي فهرسة قبل الدفع ستشير إلى نسخة ناقصة.

البناء والنشر جاهزان في `.github/workflows/pages.yml`، لكن GitHub Pages لم يُفعَّل بعد. لتحسين الفهرسة:

1. ادفع `main`، ثم فعّل GitHub Pages من `Settings → Pages` واختر **GitHub Actions** كمصدر (وليس `/ (root)`).
2. شغّل workflow **Deploy live demo** أو انتظر الدفع إلى `main`. يبني `scripts/build-demo.mjs` مجلد `_site/` ببيانات RouterOS تجريبية.
3. سيكون العنوان: `https://zeiad6.github.io/login-wifi-page/`
4. أضف هذا العنوان إلى وصف المستودع (Homepage) وإلى `llms.txt` بعد نجاح أول نشر.
5. أضف `sitemap.xml` و`robots.txt` بعد التأكد من نجاح النشر، وليس قبل ذلك.
6. نسخة العرض لا تحتوي أسراراً: كل placeholders استُبدلت بقيم `DEMO-*` وهمية، والنماذج تعرض تنبيهاً ولا ترسل بيانات. راجع `_site/` قبل النشر إذا غيّرت الصفحات.

### 3. إصدار موقّع

أنشئ إصداراً واضحاً على GitHub:

```bash
gh release create v1.1.0 --title "El Basha Net 1.1.0" \
  --notes-file CHANGELOG.md
```

الإصدار يعطي النماذج تاريخاً ونسخة محددة يمكن ذكرها بدل «مشروع قديم».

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
- أكبر صفحة 53.8KB (gzip 15.1KB).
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
