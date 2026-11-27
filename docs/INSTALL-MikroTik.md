# دليل تنصيب الباشا نت على ميكروتيك (RouterOS v7)

شرح كامل خطوة بخطوة لتجهيز شبكة هوتسبوت الباشا نت من الصفر. اقرأه كاملاً قبل البدء.

> ⚠️ **تحذير قبل التشغيل:** قواعد الحماية الجديدة تمنع إدارة الراوتر من الإنترنت (WAN). إن كنت تدير الراوتر عن بُعد، اضبط `ebAdminAllow` بعنوانك العام **قبل** التشغيل، وإلا فقدت الوصول عن بُعد (تبقى الإدارة من الشبكة الداخلية عبر الجسر).

---

## 0. المتطلبات

- راوتر ميكروتيك بنظام **RouterOS v7** (السكربت لا يعمل على v6).
- وصول إلى الراوتر عبر **WinBox** أو **WebFig** أو **SSH**.
- اتصال إنترنت على الراوتر (لتنزيل صفحات القالب والخطوط من GitHub).
- منفذ WAN واحد للإنترنت (`ether1` افتراضياً)، ومنافذ/أكسس بوينت للمشتركين.

---

## 1. خذ نسخة احتياطية أولاً (إلزامي)

في Terminal الراوتر:

```
/system backup save name=before-elbasha
/export show-sensitive file=before-elbasha
```

تنشأ `before-elbasha.backup` و`before-elbasha.rsc` في **Files**. نزّلهما إلى حاسوبك. إن حدث أي خطأ: `/system backup load name=before-elbasha`.

---

## 1.1 غيّر كلمة سر حساب admin قبل التشغيل (إلزامي)

السكربت **لا يستطيع قراءة** كلمة سر `admin` ولا يغيّرها تلقائياً، لأن تغييرها من داخل سكربت قد يقفل حسابك إذا أخطأت. غيّرها يدوياً الآن إلى كلمة قوية فريدة (12 حرفاً على الأقل، وليست `admin` أو اسم الشبكة):

```
/user set admin password="كلمة-سر-قوية-وفريدة-هنا"
```

> لا تضع كلمة السر هذه في المستودع أو في `elbasha_turnkey.rsc`. السكربت يطبع تحذيراً في كل تشغيل إذا وجد حساب `admin`، ويجب أن تكون قد غيّرت كلمة السر قبله. إن فقدت كلمة السر، استعد نسخة `before-elbasha.backup` أو أعد ضبط الراوتر فيزيائياً.

---

## 2. عدّل المتغيرات (البلوك 0)

افتح [`scripts/elbasha_turnkey.rsc`](../scripts/elbasha_turnkey.rsc) في محرر نصوص وعدّل "البلوك 0" أعلى الملف. أهم المتغيرات:

| المتغير | الوصف | مثال |
| :--- | :--- | :--- |
| `ebWan` | منفذ الإنترنت من المزوّد | `ether1` أو `pppoe-out1` |
| `ebBridge` | جسر المشتركين | `bridge` |
| `ebLanPorts` | منافذ المشتركين والأكسس بوينت | `{"ether2";"ether3"}` |
| `ebGw` | عنوان الراوتر للمشتركين | `10.10.0.1` |
| `ebDns` | DNS حماية العائلة | `94.140.14.15,94.140.15.16` |
| `ebTheme` | القالب: `luxury-gold`، `oled-matrix`، `cyberpunk`، `swiss-minimal`، `aurora-glass`، `neo-brutalist`، `spatial-glass`، `nordic-studio`، `obsidian-pro`، `ocean-pulse`، `riyadh-vision`، `apple-clean`، `holographic-future` | `luxury-gold` |
| `ebRepo` / `ebRef` | مستودع الصفحات وإصداره | ثبّت وسم إصدار بدل `main` |
| `ebPackages` | الباقات `{بروفايل;سرعة}` | `{{"eb-1M";"1M/1M"}}` |
| `ebLineDown`/`ebLineUp` | نحو 90% من سرعة الخط الحقيقية | `45M` / `9M` |
| `ebAllowPap` | PAP احتياطي للدخول — **افتراضياً `false` للأمان** | `false` |
| `ebAntiTether` | منع مشاركة النت (TTL=1) | `true` |
| `ebAdminAllow` | إدارة عن بُعد من عنوان واحد | `""` (مغلق) |
| `ebDisableInsecureServices` | تعطيل telnet/ftp/www/API العادي | `true` |
| `ebWeeklyReboot` | إعادة تشغيل أسبوعية 4 فجراً | `true` |
| `ebApiUser`/`ebApiPass`/`ebApiAllow` | مستخدم API لمحفظة شلن | اتركها فارغة لتخطيها |

راجع تعليقات كل متغير داخل الملف.

---

## 3. ارفع السكربت ونفّذه

1. في WinBox: **Files** → اسحب `elbasha_turnkey.rsc` إلى نافذة الملفات.
2. في **New Terminal**:

```
/import file-name=elbasha_turnkey.rsc verbose=yes
```

3. راقب السطور. يجب أن ينتهي بـ `ElBasha: setup finished`. أي سطر يبدأ بـ `ElBasha: could not ...` يشير إلى خطوة فشلت (غالباً تنزيل من الإنترنت أو شهادة).

> **إعادة التشغيل آمنة:** لا يحذف كروت `/ip hotspot user` ولا بروفايلاتها، ويستبدل فقط قواعده التي تحمل التعليق `ElBasha:`. الجدولة تُستبدل بالأسماء الدقيقة `eb-backup`/`eb-cleanup`/`eb-weekly-reboot` فقط، ولا تمس أي جدولة أخرى.

### التحقق بعد التركيب (فحص ذاتي)

بعد ظهور `ElBasha: setup finished`، ارفع `scripts/elbasha_selftest.rsc` إلى Files وشغّله:

```
/import file-name=elbasha_selftest.rsc verbose=yes
```

الفحص **للقراءة فقط**: لا يضيف ولا يعدّل ولا يحذف أي إعداد، ولا يعيد تشغيل الراوتر. يطبع سطوراً مثل:

```
SELFTEST|PASS|<id>|<detail>
SELFTEST|FAIL|<id>|<detail>
SELFTEST|WARN|<id>|<detail>
SELFTEST|SUMMARY|pass=<n>|fail=<n>|warn=<n>
```

راجع كل سطر `FAIL` قبل الإنتاج؛ `WARN` اختلاف يستحق المراجعة لكنه لا يمنع التشغيل. الدليل الكامل، بما فيه التحقق على CHR/QEMU والحدود المعروفة، في [`docs/ROUTEROS-VALIDATION.md`](ROUTEROS-VALIDATION.md).

### ملاحظات أمان مهمة

- **PAP مغلق افتراضياً.** الدخول عبر CHAP MD5 فقط. لا تفتح `ebAllowPap` إلا لأجهزة قديمة لا تكمل CHAP، واعلم أن رقم الكرت سيُرسل نصاً على HTTP.
- **API-SSL فقط.** السكربت لا يفعّل API العادي (8728)، ويعطّل telnet/ftp/www/API عند `ebDisableInsecureServices=true`. مجموعة `eb-api` بصلاحيات `api,read,write` فقط، والمستخدم مقيد بعنوان `ebApiAllow`، والخدمة مقيدة بالعنوان نفسه.
- **لا خدمات إدارة من WAN.** المنافذ 8291/22/23/21/8728/8729/80/443 محجوبة من WAN، إلا Winbox/SSH من `ebAdminAllow` إن حُدّد.
- **تحقق من المدخلات.** السكربت يرفض أي `ebTheme` غير معروف، وأي `ebRef` يحتوي `/` أو `..` أو مسافة، وأي `ebRepo` لا يبدأ بـ `https://`، قبل أي `/tool fetch`.
- **إدارة داخلية فقط افتراضياً.** `ebAdminLan` فارغ، فلا يستطيع أي عميل هوتسبوت الوصول إلى Winbox/SSH/WebFig/API. إن احتجت الصيانة من الشبكة الداخلية، ضع شبكة الإدارة في `ebAdminLan` (مثل `10.10.0.0/24`) **قبل** التشغيل. `ebAdminAllow` للوصول من WAN بعنوان محدد فقط.
- **لا تفتح PAP افتراضياً.** `ebAllowPap=false`. عند الضرورة المؤقتة، فعّله ثم أرجعه `false` بعد انتهاء الحاجة.
- **النسخ الاحتياطي اليومي** يحتوي كلمات سر الكروت (`show-sensitive`) داخل فلاش الراوتر. نزّله إلى جهاز آمن، ولا تشاركه.

> **حدود التحقق:** السكربت روجع بنيوياً وأمنياً عبر `npm run check:rsc`، والفحص الذاتي روجع بشكل ساكن عبر `npm run test:routeros`، لكن أياً منهما لم يُنفَّذ على RouterOS CHR في هذه البيئة. بعد أول `/import` شغّل `elbasha_selftest.rsc`، راجع كل سطر `SELFTEST` من نوع FAIL وكل سطر `ElBasha: could not ...`، واختبر الدخول/الخروج على هاتف حقيقي. لا تعتمد على «نجاح الاستيراد» وحده كدليل على سلامة كل قاعدة. الدليل: [`ROUTEROS-VALIDATION.md`](ROUTEROS-VALIDATION.md).

---

## 4. شهادة التنزيل من GitHub

السكربت ينزّل الصفحات بـ `check-certificate=yes`. إن ظهر خطأ شهادة:

- **RouterOS 7.19 فأحدث:**
  ```
  /certificate settings set builtin-trust-anchors=trusted
  ```
  ثم أعد تشغيل `/import`.
- **أقدم:** استورد شهادة الجذر التي يستخدمها `raw.githubusercontent.com` عبر `/certificate import`.

للتحقق من وصول الصفحات: **Files** → يجب أن ترى `flash/hotspot/login.html` وأخواتها ومجلد `flash/hotspot/fonts/`.

---

## 5. أنشئ خادم الهوتسبوت إن لم يكن موجوداً

السكربت يربط الهوتسبوت بالجسر إن وُجد. إن لم يكن لديك خادم هوتسبوت أصلاً، أنشئه مرة واحدة:

```
/ip hotspot setup
```

اختر الجسر `bridge`، والعناوين التي ضبطتها، ثم أعد تشغيل `/import` ليطبّق البروفايل والصفحات.

---

## 6. ولّد كروت الشحن

1. افتح [`vouchers/vouchers.html`](../vouchers/vouchers.html) في متصفح على حاسوبك (يعمل بلا إنترنت).
2. عدّل الفئات (الاسم، السرعة، السعر، الصلاحية، **مدة الاستخدام** `limit-uptime`، بروفايل الراوتر، اللون)، واختر تصميم الكرت.
3. اضغط **توليد وطباعة** لطباعة الكروت (21 في صفحة A4 مع خطوط قص).
4. انسخ أوامر `/ip hotspot user add` من قسم "أوامر إضافة الكروت" والصقها في Terminal الراوتر — تضيف الكروت ببروفايلاتها و`limit-uptime`.

> الصلاحية تأتي من `limit-uptime` على الكرت نفسه (مدة الاستخدام الفعلي)، يفرضها RouterOS داخلياً بلا أي كتابة على الفلاش.

---

## 7. تبديل القالب لاحقاً

على حاسوبك:

```
node scripts/switch-theme.mjs luxury-gold
```

ثم ادفع التغيير إلى المستودع، أو غيّر `ebTheme` في السكربت وأعد تشغيل `/import` على الراوتر.

---

## 8. التحقق بعد التنصيب

| تحقّق | الأمر |
| :--- | :--- |
| البروفايل والدخول | `/ip hotspot profile print` → `login-by=http-chap,cookie` (أو `http-chap,http-pap,cookie` عند تفعيل PAP) |
| الصفحات نزلت | `/file print where name~"hotspot/login"` |
| الخدمات المفتوحة | `/ip service print` → `telnet/ftp/www/api` معطلة، `api-ssl` مقيد بعنوان الدفع |
| قواعد الحماية | `/ip firewall filter print where comment~"ElBasha"` |
| الطوابير | `/queue tree print where comment~"ElBasha"` |
| الجدولة | `/system scheduler print where name~"eb-"` |
| كشف DHCP الدخيل | `/ip dhcp-server alert print` |

جرّب الاتصال بهاتف: افتح أي موقع → تظهر صفحة الباشا نت → أدخل رقم كرت → تتصفح.

---

## 9. حل المشكلات الشائعة

| العرض | السبب / الحل |
| :--- | :--- |
| `this script needs RouterOS v7` | الراوتر على v6. السكربت لـ v7 فقط. |
| فشل تنزيل الصفحات | شهادة GitHub — راجع القسم 4، أو تأكد من إنترنت الراوتر. |
| الصفحة بلا خطوط عربية جميلة | ملفات `fonts/*.woff2` لم تنزل؛ أعد `/import` بعد إصلاح الشهادة. |
| "رقم الكرت غير صحيح" دائماً | راجع `login-by`؛ إن كانت أجهزة قديمة تفشل، فعّل `ebAllowPap true` مؤقتاً مع علمك بمخاطر PAP. |
| رفض السكربت `unknown theme` | اسم القالب غير موجود في قائمة الثلاثة عشر؛ استخدم معرّفاً من جدول README. |
| فقدت إدارة الراوتر عن بُعد | قواعد WAN تمنعها. ادخل من الشبكة الداخلية واضبط `ebAdminAllow`. |
| مشترك يشارك النت للهاتف | `ebAntiTether true` (TTL=1). إن كسر خدمة، القواعد تستثني IPsec/IKE/ICMP. |
| خطأ DNS مشفّر في المتصفح | `ebBlockDoH true` يرفض DoT/DoH بسرعة فيرجع المتصفح لـ DNS الشبكة. |
| الراوتر يعيد التشغيل كل ~20 دقيقة | خط المزوّد منقطع والـ Watchdog ينعشه. حلّ انقطاع الخط. |

---

## 10. استعادة الوضع السابق

```
/system backup load name=before-elbasha
```

أو لحذف إعدادات الباشا نت يدوياً، احذف ما يحمل التعليق `ElBasha:` من `/ip firewall filter`, `nat`, `mangle`, `/queue tree`, `/system scheduler`, و`/ip hotspot walled-garden`.

---

## 11. التحقق الآلي قبل النشر

على حاسوبك (ليس الراوتر):

```bash
npm ci
npm run check          # ESLint + فحص .rsc الأمني + فحص الأسرار + الاختبارات الساكنة
npm test               # يضيف Playwright: كل قالب × 5 مقاسات + الدخول + Voucher Studio
npm run build:check    # يثبت أن dist/ مطابق للمصدر
npm run perf           # تقرير أداء للهاتف (اختياري)
```

- **`ebUseMinified`**: بعد `npm run build` ارفع مجلد `dist/` إلى المستودع وفعّل `ebUseMinified true` لينزّل الراوتر الصفحات المصغرة. إن تركت `false` ينزّل الصفحات المصدرية.
- **النسخ الاحتياطي والاستعادة** جزء من المشروع: `/system backup save` قبل التغيير، و`/system backup load` للرجوع. لا تحذف `before-elbasha.backup` من حاسوبك.
- **سجل التغييرات** في [`CHANGELOG.md`](../CHANGELOG.md).
