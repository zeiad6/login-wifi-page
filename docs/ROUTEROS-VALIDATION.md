# التحقق من RouterOS — الباشا نت

هذا الدليل يوضح ما يمكن التحقق منه آلياً داخل المستودع، وما يحتاج راوتراً
حقيقياً أو RouterOS CHR. **لا يدّعي هذا المستند أن السكربت نُفِّذ على راوتر
أو CHR في بيئة التطوير الحالية.** ما تم تنفيذه هنا هو فحص بنيوي وأمني ساكن،
وفحص ساكن يثبت أن سكربت الفحص الذاتي للقراءة فقط.

---

## 1. ما يُتحقق منه آلياً في المستودع

| الأمر | النطاق | ماذا يثبت |
| :--- | :--- | :--- |
| `npm run check:rsc` | `scripts/elbasha_turnkey.rsc` + `scripts/elbasha_selftest.rsc` | توازن الأقواس والسلاسل، ووجود الثوابت الأمنية في سكربت التركيب (PAP مغلق، API-SSL فقط، منع إدارة WAN، تعطيل الخدمات، ترتيب القواعد، إعادة التشغيل الآمنة) |
| `npm run test:routeros` | `tests/routeros.test.mjs` | سكربت الفحص الذاتي لا يعدّل الإعدادات، ويغطي عقد التركيب، ولا يحتوي أسراراً، والتوثيق موجود |
| `npm run test:static` | `tests/static.test.mjs` + `tests/routeros.test.mjs` | كل ما سبق ضمن فحص المشروع الساكن |
| `npm run check` | lint + rsc + secrets + static | بوابة CI الأساسية |

هذه الفحوص **لا تثبت** أن الراوتر يوجّه الحركة أو أن الهوتسبوت يفتح صفحة
الدخول. ذلك يحتاج عميلاً متصلاً فعلياً، وهو موضح في القسم 4.

---

## 2. الفحص الذاتي بعد التركيب

الملف: [`scripts/elbasha_selftest.rsc`](../scripts/elbasha_selftest.rsc)

### 2.1 التشغيل

بعد استيراد `elbasha_turnkey.rsc` بنجاح:

```routeros
/import file-name=elbasha_selftest.rsc verbose=yes
```

أو من Terminal بعد رفع الملف إلى Files:

```routeros
/import file-name=elbasha_selftest.rsc
```

### 2.2 الضمانة: للقراءة فقط

السكربت لا يحتوي أي أمر تعديل على إعداد الراوتر:

- لا `add` ولا `set` ولا `remove` على أي قائمة إعداد.
- لا `/system reboot` ولا `:delay` ولا `:execute`.
- لا `/tool fetch` ولا كتابة ملفات.
- لا يعدّل المتغيرات العامة التي أنشأها سكربت التركيب؛ يقرأها فقط.
- عدّادات التقرير (`ebSelfPass`/`ebSelfFail`/`ebSelfWarn`) متغيرات جلسة
  فقط، وليست إعداداً محفوظاً.

### 2.3 صيغة الناتج

كل فحص يطبع سطراً واحداً:

```
SELFTEST|PASS|<id>|<detail>
SELFTEST|FAIL|<id>|<detail>
SELFTEST|WARN|<id>|<detail>
```

وفي النهاية:

```
SELFTEST|SUMMARY|pass=<n>|fail=<n>|warn=<n>
```

ثم سطر بشري:

```
ElBasha SELFTEST: PASS - <n> checks passed, <n> warning(s).
```

أو عند وجود فشل:

```
ElBasha SELFTEST: FAIL - <n> required check(s) failed. Review the SELFTEST|FAIL lines.
```

### 2.4 تفسير النتائج

- **PASS**: العنصر موجود ومطابق للقيمة المتوقعة.
- **FAIL**: عنصر مطلوب غائب أو قيمته الأمنية غير صحيحة. يجب إصلاحه قبل
  اعتبار الشبكة جاهزة.
- **WARN**: اختلاف لا يمنع التشغيل، لكنه يستحق المراجعة (مثل هوية الراوتر
  أو تعذر التحقق من عنصر اختياري).

`SUMMARY` وحده لا يكفي؛ راجع كل سطر `FAIL`. إن كان `fail=0` فهناك
`PASS` و/أو `WARN` فقط.

### 2.5 القيم الافتراضية

إن شُغّل السكربت في جلسة جديدة بعد إعادة تشغيل الراوتر، فقد لا تكون
المتغيرات العامة لسكربت التركيب موجودة. في هذه الحالة يستخدم السكربت
القيم الافتراضية المطابقة للبلوك 0. لتجنب أي التباس، شغّل الفحص في نفس
جلسة الاستيراد، أو أعد تعريف المتغيرات كما هي في إعدادك الفعلي قبل الفحص.

---

## 3. الفحوص التي يغطيها السكربت

| المجموعة | المعرّفات | ماذا تتحقق |
| :--- | :--- | :--- |
| الإصدار والوقت | `ros-version`, `identity`, `timezone`, `ntp` | RouterOS 7.x، الهوية، المنطقة الزمنية، عميل NTP |
| الجسر | `bridge`, `bridge-arp`, `dhcp-snooping`, `lan-list`, `bridge-port-*` | وجود الجسر، `arp=reply-only`، DHCP snooping، قائمة `eb-lan`، `horizon=1` لكل منفذ مشترك |
| العنوان وDHCP | `gateway`, `dhcp-pool`, `dhcp-server`, `dhcp-pool-link`, `rogue-dhcp` | عنوان البوابة، وجود مجمّع العناوين، خادم DHCP وربطه بالمجمّع، تنبيه DHCP المزيف |
| DNS | `dns`, `dns-*`, `dns-remote` | خوادم DNS المطلوبة، والسماح بالطلبات من المشتركين |
| الهوتسبوت | `hotspot-server`, `hotspot-profile`, `hotspot-profile-link`, `hotspot-address`, `hotspot-dns-name` | الخادم والبروفايل والربط والعنوان واسم DNS |
| الدخول | `login-chap`, `login-cookie`, `login-pap` | CHAP أولاً، cookie مفعّل، PAP فقط عند `ebAllowPap=true` |
| الباقات | `package-*` | وجود بروفايل كل باقة، `shared-users=1`، و`rate-limit` |
| Walled Garden | `walled-garden-*`, `walled-garden-ip-*`, `walled-garden-dev` | مضيفو محفظة شلن وتطبيقها وصفحة المطور |
| الجدار الناري | `firewall`, `fw-established`, `fw-invalid`, `fw-wan-management`, `fw-hotspot-management`, `fw-lan-admin`, `fw-remote-admin`, `fw-api`, `fw-wan-default` | القواعد الأساسية ووجودها وترتيبها |
| الترتيب والتكرار | `fw-order-*`, `fw-unique-*`, `fw-duplicate-*` | ترتيب API/LAN قبل قواعد القطع، وعدم تكرار القواعد الحرجة |
| NAT/Mangle | `nat-*`, `mangle-ttl`, `fw-doh` | إعادة توجيه DNS، masquerade، TTL=1، ورفض DoH/DoT |
| القوائم | `address-lists` | قائمتا `eb-chat` و`eb-doh` غير فارغتين |
| API | `api-plain`, `api-ssl`, `api-cert`, `api-allow`, `api-certificate`, `api-group`, `api-user`, `api-user-group`, `api-user-address` | API العادي مغلق، API-SSL بشهادة وقيود عنوان، مجموعة `eb-api` بصلاحيات دنيا، والمستخدم غير `admin` |
| الطوابير | `queue-type-*`, `queue-tree-*`, `queue-count` | نوعا PCQ، شجرتا `EB-DOWN`/`EB-UP`، ووجود 10 طوابير على الأقل |
| الجدولة والنسخ | `scheduler-*`, `scheduler-reboot`, `script-*` | مهام النسخ والتنظيف وإعادة التشغيل الأسبوعية |
| المراقبة | `watchdog`, `watchdog-address` | Watchdog وعنوان المراقبة |

> الأسماء `bridge-port-*` و`package-*` وغيرها تُبنى ديناميكياً لكل عنصر،
> لذا تظهر في الناتج باسم العنصر الفعلي، مثل `bridge-port-ether2`.

---

## 4. الاختبار على راوتر حقيقي (الطريقة الموصى بها)

### 4.1 قبل البدء

1. خذ نسخة احتياطية:
   ```routeros
   /system backup save name=before-elbasha
   /export show-sensitive file=before-elbasha
   ```
2. غيّر كلمة سر `admin` يدوياً إلى كلمة قوية فريدة.
3. راجع البلوك 0 في `elbasha_turnkey.rsc`، خصوصاً `ebWan`، `ebBridge`،
   `ebLanPorts`، `ebGw`، `ebDns`، و`ebAllowPap`.

### 4.2 التركيب والفحص

```routeros
/import file-name=elbasha_turnkey.rsc verbose=yes
```

انتظر `ElBasha: setup finished`. ثم:

```routeros
/import file-name=elbasha_selftest.rsc verbose=yes
```

انسخ كل سطور `SELFTEST|...` إلى ملف نصي للرجوع إليها.

### 4.3 اختبار العميل الفعلي

من هاتف أو حاسوب متصل بمنفذ/أكسس بوينت تابع للجسر:

1. افتح `http://elbasha.net` أو عنوان البوابة. يجب أن تظهر صفحة الدخول.
2. أدخل كرتاً صالحاً. يجب أن يتم الدخول عبر CHAP (أو PAP فقط إن فعّلته).
3. افتح QR من كرت مطبوع. يجب أن يملأ الرقم تلقائياً ويسجل الدخول.
4. بعد الدخول، افتح `status.html` وتأكد من ظهور الوقت المتبقي والبيانات
   الفعلية، لا قيماً وهمية.
5. افتح `logout.html` واختبر الخروج ثم أعد الدخول.
6. جرّب كرتاً خاطئاً، وكرتاً منتهياً، وإدخالاً فارغاً، ورقماً عربياً.
7. جرّب الدخول من جهاز ثانٍ بالكرت نفسه؛ يجب أن يمنعه `shared-users=1`.

### 4.4 اختبار إعادة التشغيل

أعد استيراد `elbasha_turnkey.rsc` مرة ثانية. يجب أن:

- لا تتكرر قواعد `ElBasha:`.
- لا تُحذف كروت المستخدمين أو بروفايلاتهم.
- تبقى الجدولة بأسمائها الدقيقة.
- ينجح الفحص الذاتي بالنتيجة نفسها (أو أفضل).

### 4.5 اختبار PAP الاختياري

افتراضياً `ebAllowPap=false`. لاختبار المسار الاختياري:

1. غيّر `ebAllowPap` إلى `true` في البلوك 0.
2. أعد الاستيراد.
3. شغّل الفحص الذاتي؛ يجب أن يظهر `login-pap` كـ `WARN` لا `FAIL`.
4. اختبر دخول جهاز لا يرسل `chap-id`.
5. أعد `ebAllowPap=false` بعد الاختبار إن لم تكن تحتاجه.

### 4.6 اختبار API

- بدون `ebApiPass` (أو أقل من 12 حرفاً) وبدون `ebApiAllow`: يجب أن يكون
  `api-ssl` معطلاً، والفحص يعطي `PASS`.
- مع كلمة سر 12+ وعنوان مسموح: يجب أن تُنشأ شهادة `eb-api-ssl`، ويُفعّل
  `api-ssl` على 8729، ويظهر المستخدم في مجموعة `eb-api` فقط.
- تأكد أن API العادي (8728) مغلق.
- لا تختبر من شبكة المشتركين؛ استخدم عنوان الإدارة المسموح.

### 4.7 الاسترجاع

عند أي مشكلة:

```routeros
/system backup load name=before-elbasha
```

أو استورد `before-elbasha.rsc` بعد مراجعة الفروقات.

---

## 5. التحقق على RouterOS CHR / QEMU

هذا الإجراء **لم يُنفَّذ في بيئة التطوير الحالية** (لا QEMU، لا صورة CHR،
لا صلاحيات sudo، وموارد غير كافية). هو إجراء مقترح قابل للتنفيذ على جهاز
اختبار.

### 5.1 المتطلبات

- QEMU (`qemu-system-x86_64`) مع دعم KVM إن أمكن.
- صورة CHR من موقع MikroTik الرسمي (نسخة تجريبية أو مرخّصة).
- ذاكرة 256–512MB، قرص 1GB، ومنفذ شبكة واحد على الأقل.
- نسخة من `elbasha_turnkey.rsc` و`elbasha_selftest.rsc`.

### 5.2 تشغيل CHR (مثال توضيحي)

```bash
qemu-system-x86_64 \
  -enable-kvm \
  -m 512 \
  -smp 2 \
  -drive file=chr-7.16.img,format=raw,if=virtio \
  -netdev user,id=net0,hostfwd=tcp::8291-:8291,hostfwd=tcp::2222-:22 \
  -device virtio-net-pci,netdev=net0 \
  -nographic
```

> اسم ملف الصورة وإصدار RouterOS يختلفان حسب ما تنزّله. لا تعتمد على
> المسار أو الإصدار أعلاه حرفياً.

### 5.3 الدخول والاستيراد

1. ادخل عبر WinBox إلى `127.0.0.1:8291` أو SSH إلى `127.0.0.1:2222`.
2. ارفع السكربتين إلى Files.
3. عدّل `ebWan` ليطابق واجهة CHR (غالباً `ether1`).
4. استورد سكربت التركيب، ثم سكربت الفحص.
5. راجع `SELFTEST|SUMMARY`.

### 5.4 اختبار العميل على CHR

لأن CHR في QEMU قد لا يملك منفذاً ثانياً، يمكن:

- إضافة واجهة ثانية وربطها بجسر مضيف مع عزل مناسب، أو
- استخدام `hostfwd` لصفحة الهوتسبوت، مع العلم أن اختبار DHCP/الجسر الكامل
  يحتاج واجهة عميل حقيقية.

الاختبار الكامل للهوتسبوت (DHCP، الجسر، العزل، الدخول) يحتاج منفذ عميل
حقيقياً أو شبكة افتراضية معزولة. لا تعتبر نجاح `hostfwd` دليلاً على نجاح
الهوتسبوت.

### 5.5 حدود نسخة CHR التجريبية

نسخة CHR التجريبية تحدّ السرعة (غالباً 1Mbps). هذا يكفي لاختبار الوظائف
والدخول، لكنه لا يصلح لقياس الأداء أو السرعات الحقيقية. استخدم ترخيصاً
مناسباً لاختبار الأداء.

---

## 6. ما لم يُنفَّذ في هذه البيئة

- لم يُشغَّل CHR ولا QEMU.
- لم يُستورد السكربت على راوتر حقيقي.
- لم يُختبر DHCP/الجسر/العزل/الدخول من عميل فعلي.
- لم تُختبر إصدارات RouterOS المختلفة سلوكياً.
- لم يُختبر API من سيرفر دفع فعلي.

لذلك:

- نتائج `check:rsc` و`test:routeros` هي **فحص ساكن**، وليست شهادة تشغيل.
- أي ادعاء بأن السكربت "مُختبَر على الراوتر" غير صحيح حتى تنفّذ القسم 4
  أو 5 فعلياً.
- يبقى خطر اختلاف سلوك RouterOS بين الإصدارات قائماً. اختبر على الإصدار
  الذي ستستخدمه، وثبّت `ebRef` على وسم إصدار معروف.

---

## 7. استكشاف الأخطاء

| الناتج | السبب المحتمل | الإجراء |
| :--- | :--- | :--- |
| `FAIL / bridge` | الجسر غير موجود أو اسمه مختلف | راجع `ebBridge` وأعد الاستيراد |
| `FAIL / bridge-port-*` | المنفذ ليس في الجسر أو `horizon` ليس 1 | راجع `ebLanPorts` وأعد الاستيراد |
| `FAIL / dhcp-pool` | مجمّع العناوين `ebPoolName` غير موجود | راجع `ebPoolName`/`ebPoolRange` وأعد الاستيراد |
| `FAIL / dhcp-pool-link` | خادم DHCP لا يستخدم مجمّع `ebPoolName` | أعد الاستيراد؛ لا تعدّل الخادم يدوياً |
| `FAIL / dhcp-server` | لا خادم DHCP على الجسر أو أنه معطل | راجع `ebBridge` وأعد الاستيراد |
| `FAIL / dns-*` | خادم DNS غير مطابق لـ `ebDns` | صحح `ebDns` وأعد الاستيراد |
| `FAIL / login-pap` | PAP مفعّل مع `ebAllowPap=false` | أعد الاستيراد بعد ضبط `ebAllowPap` |
| `FAIL / fw-order-*` | ترتيب القواعد تغيّر يدوياً | أعد استيراد سكربت التركيب (يعيد بناء قواعده) |
| `FAIL / api-ssl` | بيانات API مضبوطة لكن الخدمة معطلة أو الشهادة غير جاهزة | انتظر دقيقة وأعد الاستيراد، ثم أعد الفحص |
| `FAIL / api-group` | صلاحيات المجموعة تغيّرت | أعد الاستيراد؛ لا تضف `full` أو `policy` |
| `FAIL / queue-count` | بعض طوابير `ElBasha:` حُذفت | أعد الاستيراد |
| `WARN / identity` | اسم الراوتر مختلف عن `ebName` | عدّل `ebName` أو تجاهل التحذير |
| `WARN / watchdog` | Watchdog معطّل | راجع `/system watchdog` |

> إعادة استيراد سكربت التركيب آمنة، لكنها تعيد بناء قواعد `ElBasha:`.
> لا تستخدمها لحذف قواعدك الخاصة؛ فهي لا تمس إلا ما يحمل تعليق `ElBasha:`.

---

## 8. المراجع الرسمية

- MikroTik RouterOS documentation: <https://help.mikrotik.com/docs/>
- MikroTik CHR: <https://mikrotik.com/download>
- RouterOS scripting: <https://help.mikrotik.com/docs/display/ROS/Scripting>
- Hotspot: <https://help.mikrotik.com/docs/display/ROS/Hotspot>
- Firewall: <https://help.mikrotik.com/docs/display/ROS/Firewall>

هذه روابط مرجعية فقط؛ لم تُنسخ أكواد منها، ولم تُجرَ اختبارات على CHR في
هذه البيئة.
