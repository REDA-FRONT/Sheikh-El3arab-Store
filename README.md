# شيخ العرب ستور
موقع HTML و CSS و JavaScript من غير أي build. افتح `index.html` أو انشره على GitHub Pages.

## إضافة حساب
في `data/accounts.js` انسخ حساب كامل من `{` لحد `}`، الصقه بعد آخر حساب وحط فاصلة `,` بينهم. بعدين غيّر:
- `id`: كود جديد مش متكرر، زي `SH-06`.
- `order`: رقم أكبر يعني أحدث.
- `title` و `description`: بالعربي `ar` والإنجليزي `en`. افصل المميزات بـ `، ` في العربي و `, ` في الإنجليزي.
- `priceEGP` و `priceUSD`: لو عملة ناقصة اكتب `null` وهتتحسب.
- `level` و `mythicCount` و `collection` و `labCount` و `link`: المعلومة المش معروفة `null` (مش 0).

## تغيير سعر أو حالة
عدّل `priceEGP` و `priceUSD` مع بعض، لأن السعر المكتوب بيظهر زي ما هو.
`status`: `available` أو `reserved` أو `sold`.
سعر الدولار وأرقام التواصل في `js/config.js`.

## إضافة فيديو
- تليجرام: `"video": { "type": "telegram", "src": "لينك الرسالة" }`
- يوتيوب: `"video": { "type": "youtube", "src": "https://youtu.be/ID" }`
- من غير فيديو: `"video": { "type": "none", "src": "" }`

## النشر على GitHub Pages
1. اعمل Repository جديد وارفع **محتويات** الفولدر (يكون `index.html` في أول مستوى).
2. من Settings ثم Pages اختار Deploy from a branch، وبعدين `main` و `/ (root)`.
3. استنى دقايق وافتح اللينك اللي هيظهر.

## صورة المشاركة (Open Graph)
تليجرام وواتساب محتاجين رابط كامل للصورة. بعد النشر، في كل ملف `.html` بدّل
`content="assets/logo-hero.jpg"`
بـ
`content="https://USERNAME.github.io/REPO/assets/logo-hero.jpg"`
(حط اسمك واسم الـRepository). كل صفحات الحسابات بتشترك في نفس صورة ووصف المشاركة.

## ملاحظات
- صفحة 404 مظبوطة لرابط من نوع `USERNAME.github.io/REPO/` أو دومين خاص. لو الـRepository اسمه `USERNAME.github.io` فالروابط العميقة الغلط ممكن تظهر من غير تنسيق.
- المفضلة والسلة محفوظين في متصفح الزائر بس.
