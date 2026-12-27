(function () {
  'use strict';

  const messages = {
    ar: {
      home: 'الرئيسية', store: 'المتجر', request: 'اطلب حسابك', sell: 'اعرض حسابك', faq: 'الأسئلة الشائعة',
      compare: 'المقارنة', favorites: 'المفضلة', cart: 'السلة', language: 'English',
      compareTitle: 'مقارنة الحسابات', compareIntro: 'قارن المواصفات والأسعار جنبًا إلى جنب قبل التواصل.', favoritesTitle: 'المفضلة', favoritesIntro: 'الحسابات التي احتفظت بها للرجوع إليها.', cartTitle: 'سلة الحسابات', cartIntro: 'راجع اختياراتك والأسعار قبل إرسال الطلب.',
      heroEyebrow: 'SHEIKH EL3ARAB STORE', heroTitle: 'اختار حسابك القادم بثقة ووضوح',
      heroText: 'تصفح حسابات ببجي موبايل، راجع المواصفات، وشاهد تفاصيل كل حساب قبل التواصل معنا.',
      browseAccounts: 'تصفح الحسابات', requestSpecs: 'اطلب حساب بمواصفاتك', heroTagline: 'الثقة ميزانا',
      categoriesEyebrow: 'اختياراتك', categoriesTitle: 'اختار الفئة المناسبة',
      storeCategoriesEyebrow: 'تصفح أسرع', storeCategoriesTitle: 'اختار فئة الحساب', storeCategoriesHint: 'التصنيف بيتحدد تلقائيًا حسب السعر بالجنيه المصري.',
      categoryAll: 'كل الحسابات', categoryAllRange: 'اعرض كل الحسابات بدون تصفية',
      homeFaqEyebrow: 'معلومات سريعة', homeFaqTitle: 'إجابات قبل ما تختار', homeFaqText: 'راجع أهم المعلومات عن عرض الحسابات ومشاهدة التفاصيل والتواصل مع المتجر.', homeFaqLink: 'عرض كل الأسئلة',
      economy: 'اقتصادي', economyRange: 'أقل من 20,000 جنيه', advanced: 'متقدم', advancedRange: 'من 20,000 إلى 65,000 جنيه',
      legendary: 'أسطوري', legendaryRange: 'أكثر من 65,000 جنيه', accountCount: 'حسابات',
      latestEyebrow: 'المتاح حاليًا', latestTitle: 'الحسابات المعروضة', viewAll: 'عرض كل الحسابات',
      available: 'متاح', reserved: 'محجوز', sold: 'مباع', level: 'لفل', mythics: 'ميثك', collection: 'مجموعات', lab: 'مختبر',
      details: 'التفاصيل', watchVideo: 'شاهد الفيديو', priceLabel: 'السعر', priceUnavailable: 'السعر غير مذكور',
      recommenderEyebrow: 'مساعد الاختيار', recommenderTitle: 'رشّحلي حساب', recommenderText: 'حدد ميزانيتك وأهم مواصفة بالنسبة لك، وسنختار الأنسب من الحسابات المعروضة.',
      budget: 'ميزانيتك', budgetPlaceholder: 'اكتب الحد الأقصى', priority: 'أهم حاجة عندك',
      priorityMythics: 'عدد الميثك', priorityLab: 'المختبر', priorityLevel: 'اللفل', recommend: 'رشّحلي حساب',
      recommendationEmpty: 'اكتب ميزانيتك واضغط على زر الترشيح.', recommendationNoMatch: 'لا يوجد حساب ضمن الميزانية المدخلة حاليًا.',
      recommendationResult: 'الترشيح المناسب', recommendationReasonMythics: 'تم اختياره لأنه الأعلى في عدد الميثك ضمن ميزانيتك.',
      recommendationReasonLab: 'تم اختياره لأنه الأعلى في عدد المختبر ضمن ميزانيتك.',
      recommendationReasonLevel: 'تم اختياره لأنه الأعلى في اللفل ضمن ميزانيتك.',
      recommendationPrice: 'السعر', recommendationView: 'عرض التفاصيل',
      howEyebrow: 'خطوات واضحة', howTitle: 'إزاي تشتري؟',
      stepChooseTitle: 'اختار الحساب', stepChooseText: 'راجع السعر والمواصفات واختار الحساب المناسب.',
      stepVideoTitle: 'شاهد الفيديو', stepVideoText: 'افتح فيديو الحساب وشوف التفاصيل المعروضة.',
      stepContactTitle: 'ابعت طلبك', stepContactText: 'تواصل معنا على واتساب أو تليجرام بكود الحساب.',
      stepFollowTitle: 'تابع مع المتجر', stepFollowText: 'استكمل تفاصيل التواصل والاتفاق مباشرة مع المتجر.',
      sellEyebrow: 'لديك حساب؟', sellTitle: 'عايز تعرض حسابك للبيع؟',
      sellText: 'أرسل تفاصيل الحساب الأساسية، وسيتواصل معك المتجر لمراجعة المعلومات.', sellCta: 'اعرض حسابك',
      contact: 'تواصل معنا', quickLinks: 'روابط سريعة', whatsapp: 'واتساب', telegram: 'تليجرام',
      noAccounts: 'لا توجد حسابات لعرضها حاليًا.',
      selectPriority: 'اختر المواصفة الأهم لك',
      currencyEGP: 'جنيه', currencyUSD: 'دولار',
      pageTitle: 'شيخ العرب ستور | حسابات ببجي موبايل',
      pageDescription: 'تصفح حسابات شيخ العرب ستور ببجي موبايل، راجع المواصفات والأسعار وتواصل مع المتجر.',
      recommendationInvalidBudget: 'اكتب ميزانية رقمية أكبر من صفر.',
      faqPageEyebrow: 'معلومات مهمة', faqPageTitle: 'الأسئلة الشائعة', faqPageIntro: 'إجابات واضحة عن تصفح الحسابات والفيديو والتواصل.',
      faqQ1: 'هل يمكن الشراء والدفع من داخل الموقع؟', faqA1: 'لا. الموقع مخصص لعرض الحسابات والمواصفات والتواصل فقط، ولا تتم أي معاملة مالية من خلاله.',
      faqQ2: 'كيف أعرف تفاصيل الحساب؟', faqA2: 'افتح صفحة الحساب لمراجعة المعلومات المتاحة، ثم استخدم رابط الفيديو المرفق إن كان متوفرًا.',
      faqQ3: 'هل الأسعار بالجنيه والدولار ثابتة؟', faqA3: 'الأسعار المكتوبة في بيانات الحساب تعرض كما هي. إذا كان سعر إحدى العملتين غير مدخل، يحسب الموقع القيمة المقابلة باستخدام سعر الصرف اليدوي في الإعدادات.',
      faqQ4: 'ماذا تعني حالة متاح أو محجوز أو مباع؟', faqA4: 'تعكس الحالة المسجلة للحساب في بيانات الموقع، وقد تتغير؛ تواصل مع المتجر للتأكد من الحالة الحالية قبل اتخاذ قرار.',
      faqQ5: 'ماذا لو كانت طريقة الربط أو إحدى المواصفات غير مذكورة؟', faqA5: 'لا يتم افتراض معلومات غير موجودة. تظهر المواصفات المتاحة فقط، وتظل المعلومة غير المسجلة غير معروضة أو موضحة بأنها غير مذكورة في صفحات المقارنة عند الحاجة.',
      faqQ6: 'كيف أتواصل مع المتجر؟', faqA6: 'استخدم أزرار واتساب أو تليجرام الموجودة في الموقع. اسم تليجرام للتواصل هو @PD_ARB.',
      faqQ7: 'هل يمكن طلب حساب بمواصفات محددة؟', faqA7: 'نعم، افتح صفحة طلب حساب بمواصفاتك واكتب الميزانية وأهم المواصفات، ثم أرسل الرسالة عبر واتساب أو تليجرام.',
      faqQ8: 'هل شيخ العرب ستور تابع إلى PUBG MOBILE أو Krafton؟', faqA8: 'لا. شيخ العرب ستور متجر مستقل وغير تابع إلى Krafton أو PUBG MOBILE. بيع حسابات اللعبة قد يخالف شروط اللعبة وقد يعرض الحساب للحظر أو إجراءات أخرى.',
      faqQ9: 'هل بيع حسابات اللعبة مسموح؟', faqA9: 'بيع الحسابات قد يخالف شروط الخدمة الخاصة باللعبة وقد يعرّض الحساب للحظر أو إجراءات أخرى. راجع شروط اللعبة الرسمية قبل اتخاذ أي قرار.',
      notFoundEyebrow: 'الرابط غير متاح', notFoundTitle: 'الصفحة غير موجودة', notFoundText: 'قد يكون الرابط غير صحيح أو أن الصفحة لم تعد متاحة. يمكنك العودة للرئيسية أو تصفح الحسابات.',
      notFoundHome: 'العودة للرئيسية', notFoundStore: 'تصفح الحسابات',
      footerIndependent: 'شيخ العرب ستور متجر مستقل وغير تابع إلى Krafton أو PUBG MOBILE.',
      footerDisclaimer: 'بيع حسابات اللعبة قد يخالف شروط اللعبة وقد يعرض الحساب للحظر أو إجراءات أخرى.',
      legalHeading: 'تنويه مهم',
    },
    en: {
      home: 'Home', store: 'Store', request: 'Request an account', sell: 'Sell your account', faq: 'FAQ',
      compare: 'Compare', favorites: 'Favorites', cart: 'Cart', language: 'العربية',
      compareTitle: 'Compare accounts', compareIntro: 'Compare specifications and prices side by side before contacting the store.', favoritesTitle: 'Favorites', favoritesIntro: 'Accounts you saved to come back to later.', cartTitle: 'Account cart', cartIntro: 'Review your selections and prices before sending your request.',
      heroEyebrow: 'SHEIKH EL3ARAB STORE', heroTitle: 'Choose your next account with clarity',
      heroText: 'Browse PUBG MOBILE accounts, review specifications, and watch each account video before contacting us.',
      browseAccounts: 'Browse accounts', requestSpecs: 'Request your specifications', heroTagline: 'Trust is our measure',
      categoriesEyebrow: 'Your choices', categoriesTitle: 'Choose your category',
      storeCategoriesEyebrow: 'Browse faster', storeCategoriesTitle: 'Choose an account category', storeCategoriesHint: 'Categories are calculated automatically from the EGP price.',
      categoryAll: 'All accounts', categoryAllRange: 'Show every listed account',
      homeFaqEyebrow: 'Quick information', homeFaqTitle: 'Good to know before choosing', homeFaqText: 'Review key information about account listings, details, and contacting the store.', homeFaqLink: 'View all questions',
      economy: 'Economy', economyRange: 'Below EGP 20,000', advanced: 'Advanced', advancedRange: 'EGP 20,000 to 65,000',
      legendary: 'Legendary', legendaryRange: 'Above EGP 65,000', accountCount: 'accounts',
      latestEyebrow: 'Currently listed', latestTitle: 'Listed accounts', viewAll: 'View all accounts',
      available: 'Available', reserved: 'Reserved', sold: 'Sold', level: 'Level', mythics: 'Mythics', collection: 'Collection', lab: 'Lab',
      details: 'Details', watchVideo: 'Watch video', priceLabel: 'Price', priceUnavailable: 'Price not listed',
      recommenderEyebrow: 'Account finder', recommenderTitle: 'Find an account for me', recommenderText: 'Set your budget and your top priority. We will choose from the listed accounts only.',
      budget: 'Your budget', budgetPlaceholder: 'Enter maximum budget', priority: 'Your top priority',
      priorityMythics: 'Mythic count', priorityLab: 'Lab', priorityLevel: 'Level', recommend: 'Find an account',
      recommendationEmpty: 'Enter your budget and choose Find an account.', recommendationNoMatch: 'There is currently no listed account within that budget.',
      recommendationResult: 'Suggested account', recommendationReasonMythics: 'It has the highest Mythic count within your budget.',
      recommendationReasonLab: 'It has the highest lab count within your budget.',
      recommendationReasonLevel: 'It has the highest level within your budget.',
      recommendationPrice: 'Price', recommendationView: 'View details',
      howEyebrow: 'Clear steps', howTitle: 'How to buy',
      stepChooseTitle: 'Choose an account', stepChooseText: 'Review the price and specifications before choosing.',
      stepVideoTitle: 'Watch the video', stepVideoText: 'Open the account video to review the details shown.',
      stepContactTitle: 'Send your request', stepContactText: 'Contact us on WhatsApp or Telegram with the account code.',
      stepFollowTitle: 'Continue with the store', stepFollowText: 'Discuss the remaining details directly with the store.',
      sellEyebrow: 'Have an account?', sellTitle: 'Want to list your account?',
      sellText: 'Send the main account details and the store will contact you to review the information.', sellCta: 'List your account',
      contact: 'Contact us', quickLinks: 'Quick links', whatsapp: 'WhatsApp', telegram: 'Telegram',
      noAccounts: 'There are no accounts to display right now.',
      selectPriority: 'Choose your top priority',
      currencyEGP: 'EGP', currencyUSD: 'USD',
      pageTitle: 'Sheikh El3arab Store | PUBG MOBILE Accounts',
      pageDescription: 'Browse Sheikh El3arab Store PUBG MOBILE accounts, review specifications and prices, and contact the store.',
      recommendationInvalidBudget: 'Enter a numeric budget greater than zero.',
      faqPageEyebrow: 'Important information', faqPageTitle: 'Frequently asked questions', faqPageIntro: 'Clear answers about browsing accounts, videos, and contacting the store.',
      faqQ1: 'Can I buy and pay directly on the website?', faqA1: 'No. The website is for displaying accounts, specifications, and contact only. No financial transaction takes place on the website.',
      faqQ2: 'How can I review an account?', faqA2: 'Open the account page to review the available information, then use its video link when one is provided.',
      faqQ3: 'Are EGP and USD prices fixed?', faqA3: 'Prices entered in the account data are displayed as provided. When one currency is missing, the corresponding amount is calculated using the manually configured exchange rate.',
      faqQ4: 'What do Available, Reserved, and Sold mean?', faqA4: 'These labels reflect the status recorded in the website data and may change. Contact the store to confirm the current status before making a decision.',
      faqQ5: 'What if a linking method or specification is not listed?', faqA5: 'Missing details are not assumed. Only recorded specifications are displayed; missing information remains hidden or is marked as not mentioned in comparison views where needed.',
      faqQ6: 'How can I contact the store?', faqA6: 'Use the WhatsApp or Telegram contact links on the website. The Telegram contact username is @PD_ARB.',
      faqQ7: 'Can I request an account with specific specifications?', faqA7: 'Yes. Open the custom account request page, enter your budget and main specifications, then send the message through WhatsApp or Telegram.',
      faqQ8: 'Is Sheikh El3arab Store affiliated with PUBG MOBILE or Krafton?', faqA8: 'No. Sheikh El3arab Store is independent and is not affiliated with Krafton or PUBG MOBILE. Trading game accounts may violate the game terms and could result in a ban or other action.',
      faqQ9: 'Is trading game accounts permitted?', faqA9: 'Trading accounts may violate the game terms of service and could result in a ban or other action. Review the official game terms before making a decision.',
      notFoundEyebrow: 'Unavailable link', notFoundTitle: 'Page not found', notFoundText: 'The link may be incorrect or the page may no longer be available. You can return home or browse the accounts.',
      notFoundHome: 'Back to home', notFoundStore: 'Browse accounts',
      footerIndependent: 'Sheikh El3arab Store is independent and is not affiliated with Krafton or PUBG MOBILE.',
      footerDisclaimer: 'Trading game accounts may violate the game terms and could result in a ban or other action.',
      legalHeading: 'Important notice',
    }
  };

  function getLanguage() {
    return window.HimaUtils ? window.HimaUtils.getLanguage() : 'ar';
  }

  function t(key, language) {
    const lang = language || getLanguage();
    return (messages[lang] && messages[lang][key]) || messages.ar[key] || key;
  }

  function apply(root, language) {
    const target = root || document;
    const lang = language || getLanguage();
    target.querySelectorAll('[data-i18n]').forEach(function (element) {
      const key = element.getAttribute('data-i18n');
      element.textContent = t(key, lang);
    });
    target.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
      const key = element.getAttribute('data-i18n-placeholder');
      element.setAttribute('placeholder', t(key, lang));
    });
    target.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) {
      const key = element.getAttribute('data-i18n-aria-label');
      element.setAttribute('aria-label', t(key, lang));
    });
    if (target === document || target === document.documentElement) {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      const titleNode = document.querySelector('title');
      if (titleNode) {
        const pageTitle = lang === 'ar' ? titleNode.getAttribute('data-page-title-ar') : titleNode.getAttribute('data-page-title-en');
        document.title = pageTitle || titleNode.textContent || t('pageTitle', lang);
      }
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        const pageDescription = lang === 'ar' ? description.getAttribute('data-page-description-ar') : description.getAttribute('data-page-description-en');
        if (pageDescription) description.setAttribute('content', pageDescription);
      }
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        const pageTitle = lang === 'ar' ? ogTitle.getAttribute('data-page-title-ar') : ogTitle.getAttribute('data-page-title-en');
        if (pageTitle) ogTitle.setAttribute('content', pageTitle);
      }
      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        const pageDescription = lang === 'ar' ? ogDescription.getAttribute('data-page-description-ar') : ogDescription.getAttribute('data-page-description-en');
        if (pageDescription) ogDescription.setAttribute('content', pageDescription);
      }
    }
  }

  window.HimaI18n = Object.freeze({ t: t, apply: apply, messages: messages });
})();
