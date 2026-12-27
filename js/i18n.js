(function () {
  'use strict';

  const messages = {
    ar: {
      skip: 'تخطّي إلى المحتوى',
      pageTitle: 'SHEIKH EL3ARAB STORE | شيخ العرب ستور — حسابات PUBG MOBILE',
      pageDescription: 'شيخ العرب ستور لعرض حسابات PUBG MOBILE. تصفح الحسابات المتاحة، راجع المواصفات وشاهد الفيديو ثم تواصل معنا عبر واتساب أو تليجرام.',
      heroTrust: 'شاهد فيديو الحساب قبل التواصل',
      jumpToCategories: 'انتقل إلى فئات الحسابات',
      home: 'الرئيسية', store: 'المتجر', request: 'اطلب حسابًا', sell: 'بيع حسابك',
      compare: 'المقارنة', favorites: 'المفضلة', cart: 'السلة', language: 'English',
      heroEyebrow: 'وجهتك لحسابات PUBG MOBILE',
      heroTitle: 'حسابك القادم يبدأ من هنا',
      heroText: 'تصفّح الحسابات المتاحة، اطّلع على المواصفات وشاهد فيديو كل حساب قبل التواصل معنا.',
      browseAccounts: 'تصفّح الحسابات', customRequest: 'اطلب حساب بمواصفاتك',
      categoriesEyebrow: 'اختار الفئة المناسبة', categoriesTitle: 'حسابات حسب الميزانية',
      categoryEconomy: 'اقتصادي', categoryMedium: 'متقدم', categoryVIP: 'أسطوري',
      categoryAll: 'كل الحسابات', categoryAllDesc: 'اعرض كل الحسابات المتاحة',
      favoritesPageTitle: 'المفضلة', favoritesPageIntro: 'الحسابات التي حفظتها للرجوع إليها بسهولة.',
      finderEyebrow: 'مساعد الاختيار', finderTitle: 'مش عارف تختار؟ خلّي الموقع يرشحلك', finderText: 'اكتب ميزانيتك وحدد أهم مواصفة بالنسبة لك، وهيظهر لك الحساب الأنسب من الحسابات المتاحة فعلًا.', finderBudget: 'الحد الأقصى لميزانيتك', finderBudgetPlaceholder: 'اكتب المبلغ', finderPriority: 'أهم مواصفة عندك', finderSubmit: 'رشحلي حساب',
      categoryEconomyDesc: 'أقل من 20,000 جنيه', categoryMediumDesc: 'من 20,000 إلى 65,000 جنيه',
      categoryVIPDesc: 'أكثر من 65,000 جنيه',
      accountsEyebrow: 'الحسابات المتاحة', accountsTitle: 'اختار حسابك',
      allAccounts: 'عرض كل الحسابات', available: 'متاح', reserved: 'محجوز', sold: 'مباع',
      level: 'اللفل', mythic: 'ميثك', collection: 'المجموعات', lab: 'المختبر',
      viewDetails: 'عرض التفاصيل', watchVideo: 'شاهد الفيديو',
      stepsEyebrow: 'خطوات بسيطة وواضحة', stepsTitle: 'إزاي تشتري؟',
      step1Title: 'اختار الحساب', step1Text: 'تصفّح الحسابات وشوف المواصفات والسعر.',
      step2Title: 'شاهد الفيديو', step2Text: 'افتح فيديو الحساب وراجع التفاصيل الظاهرة فيه.',
      step3Title: 'ابعت طلبك', step3Text: 'تواصل معنا على واتساب أو تليجرام بكود الحساب.',
      step4Title: 'استلم', step4Text: 'استكمل تفاصيل التواصل والاستلام مباشرةً مع المتجر.',
      sellEyebrow: 'لديك حساب؟', sellTitle: 'عايز تعرض حسابك للبيع؟',
      sellText: 'ابعت مواصفات حسابك ووسيلة التواصل المناسبة، وفريق المتجر يراجع التفاصيل معك.',
      sellCTA: 'اعرض حسابك للبيع',
      faqEyebrow: 'معلومات سريعة', faqTitle: 'أسئلة شائعة',
      faq1Q: 'إزاي أشوف تفاصيل الحساب؟',
      faq1A: 'افتح صفحة الحساب وشاهد الفيديو المرتبط به، ثم تواصل معنا لأي استفسار.',
      faq2Q: 'إزاي أتواصل مع المتجر؟',
      faq2A: 'التواصل متاح عبر واتساب أو تليجرام من أزرار الموقع.',
      faq3Q: 'هل الشراء بيتم من خلال الموقع؟',
      faq3A: 'الموقع لعرض الحسابات والتواصل فقط، ولا يحتوي على دفع إلكتروني.',
      contactUs: 'تواصل معنا', quickLinks: 'روابط سريعة',
      footerText: 'عرض حسابات ببجي موبايل والتواصل للاستفسار.',
      whatsapp: 'واتساب', telegram: 'تليجرام',
      priceUnavailable: 'السعر غير متاح',
      categoryLabel: 'الفئة',
      menuOpen: 'فتح القائمة', menuClose: 'إغلاق القائمة',
      currencyLabel: 'العملة', languageLabel: 'اللغة',
      accountCode: 'كود الحساب',
      noLevel: 'غير مذكور',
      'faqNav': 'الأسئلة الشائعة',
      'reviews': 'آراء العملاء',
      'footerIndependent': 'شيخ العرب ستور متجر مستقل وغير تابع لشركة Krafton أو PUBG MOBILE.',
      'footerDisclaimer': 'بيع وشراء الحسابات مخالف لشروط استخدام PUBG MOBILE وقد يعرّض الحساب للحظر.',
      'faqPageEyebrow': 'معلومات قبل التواصل',
      'faqPageTitle': 'الأسئلة الشائعة',
      'faqPageIntro': 'إجابات واضحة عن التصفح والفيديو والتواصل وطريقة عرض الحسابات.',
      'faqBrowseQ': 'إزاي أتصفح الحسابات؟',
      'faqBrowseA': 'افتح صفحة المتجر واستخدم البحث والفلاتر حسب السعر أو الفئة أو المواصفات. افتح أي حساب لمراجعة تفاصيله وسعره.',
      'faqVideoQ': 'إزاي أشاهد فيديو الحساب؟',
      'faqVideoA': 'من صفحة الحساب اضغط على زر مشاهدة الفيديو. فيديوهات تليجرام تفتح في تبويب جديد، وروابط YouTube أو MP4 تظهر داخل صفحة الحساب عند إضافتها.',
      'faqContactQ': 'إزاي أتواصل مع شيخ العرب ستور؟',
      'faqContactA': 'التواصل والاستفسار متاحان عبر واتساب أو تليجرام باستخدام بيانات الاتصال الموجودة في الموقع.',
      'faqPaymentQ': 'هل يوجد دفع أو إدخال بيانات بطاقة على الموقع؟',
      'faqPaymentA': 'لا. الموقع مخصص لعرض الحسابات والتواصل فقط، ولا يحتوي على دفع إلكتروني أو نماذج لبيانات البطاقات أو أرقام المحافظ.',
      'faqStatusQ': 'ماذا تعني حالة الحساب؟',
      'faqStatusA': 'متاح تعني أن الحساب معروض للاستفسار، ومحجوز أو مباع تعني أن الحالة المسجلة للحساب تغيرت. تواصل معنا لتأكيد الحالة الحالية قبل أي اتفاق.',
      'faqCustomQ': 'هل أستطيع طلب حساب بمواصفات معينة؟',
      'faqCustomA': 'نعم. افتح صفحة طلب حساب بمواصفاتك وأرسل الميزانية واللفل والمواصفات المطلوبة والملاحظات.',
      'faqSellQ': 'هل أستطيع عرض حسابي للبيع؟',
      'faqSellA': 'نعم. استخدم نموذج عرض حساب للبيع وأرسل المعلومات المتاحة فقط. لا ترسل أي كلمة مرور أو بيانات سرية.',
      'faqRulesQ': 'هل المتجر تابع لشركة PUBG MOBILE؟',
      'faqRulesA': 'لا. شيخ العرب ستور متجر مستقل وغير تابع لشركة Krafton أو PUBG MOBILE. بيع وشراء الحسابات مخالف لشروط استخدام اللعبة وقد يعرّض الحساب للحظر.',
      'notFoundEyebrow': '404 · الصفحة غير موجودة',
      'notFoundTitle': 'الصفحة دي مش موجودة',
      'notFoundText': 'الرابط قد يكون غير صحيح أو أن الصفحة تم نقلها. ارجع للرئيسية أو تصفح الحسابات المتاحة.',
      'backHome': 'العودة للرئيسية',
      'browseAccounts404': 'تصفح الحسابات',
      'reviewPageEyebrow': 'آراء العملاء',
      'reviewPageTitle': 'آراء العملاء',
      'reviewPageIntro': 'تجارب العملاء المنشورة حول المتجر.',
      'noReviews': 'لا توجد آراء منشورة حاليًا.',
    },
    en: {
      skip: 'Skip to content',
      pageTitle: 'SHEIKH EL3ARAB STORE | PUBG MOBILE Accounts',
      pageDescription: 'SHEIKH EL3ARAB STORE lists PUBG MOBILE accounts. Browse available accounts, review specifications, watch each video, and contact us through WhatsApp or Telegram.',
      heroTrust: 'Watch the account video before contacting us',
      jumpToCategories: 'Jump to account categories',
      home: 'Home', store: 'Store', request: 'Request an account', sell: 'Sell your account',
      compare: 'Compare', favorites: 'Favorites', cart: 'Cart', language: 'العربية',
      heroEyebrow: 'Your PUBG MOBILE account destination',
      heroTitle: 'Your next account starts here',
      heroText: 'Browse available accounts, review their specifications, and watch each account video before contacting us.',
      browseAccounts: 'Browse accounts', customRequest: 'Request an account',
      categoriesEyebrow: 'Choose your range', categoriesTitle: 'Accounts by budget',
      categoryEconomy: 'Economy', categoryMedium: 'Advanced', categoryVIP: 'Legendary',
      categoryAll: 'All accounts', categoryAllDesc: 'Browse all listed accounts',
      favoritesPageTitle: 'Favorites', favoritesPageIntro: 'Accounts you saved to return to easily.',
      finderEyebrow: 'Account finder', finderTitle: 'Not sure which account to choose? Let us help.', finderText: 'Enter your budget and choose the specification that matters most to you. We will recommend the best matching available account.', finderBudget: 'Your maximum budget', finderBudgetPlaceholder: 'Enter your amount', finderPriority: 'Your top priority', finderSubmit: 'Recommend an account',
      categoryEconomyDesc: 'Below EGP 20,000', categoryMediumDesc: 'EGP 20,000 to 65,000',
      categoryVIPDesc: 'Above EGP 65,000',
      accountsEyebrow: 'Available accounts', accountsTitle: 'Choose your account',
      allAccounts: 'View all accounts', available: 'Available', reserved: 'Reserved', sold: 'Sold',
      level: 'Level', mythic: 'Mythics', collection: 'Collections', lab: 'Lab',
      viewDetails: 'View details', watchVideo: 'Watch video',
      stepsEyebrow: 'Simple and clear steps', stepsTitle: 'How to buy',
      step1Title: 'Choose an account', step1Text: 'Browse the accounts and review their specifications and prices.',
      step2Title: 'Watch the video', step2Text: 'Open the account video and review the details shown.',
      step3Title: 'Send your inquiry', step3Text: 'Contact us on WhatsApp or Telegram with the account code.',
      step4Title: 'Receive it', step4Text: 'Arrange the handover details directly with the store.',
      sellEyebrow: 'Have an account?', sellTitle: 'Want to list your account for sale?',
      sellText: 'Send the account specifications and your preferred contact method so the store can review the details with you.',
      sellCTA: 'List your account',
      faqEyebrow: 'Quick information', faqTitle: 'Frequently asked questions',
      faq1Q: 'How can I see an account’s details?',
      faq1A: 'Open its account page and watch the linked video, then contact us with any questions.',
      faq2Q: 'How can I contact the store?',
      faq2A: 'You can reach us through WhatsApp or Telegram using the website buttons.',
      faq3Q: 'Can I pay through the website?',
      faq3A: 'The website is for account listings and communication only. It has no online payment feature.',
      contactUs: 'Contact us', quickLinks: 'Quick links',
      footerText: 'PUBG MOBILE account listings and direct inquiries.',
      whatsapp: 'WhatsApp', telegram: 'Telegram',
      priceUnavailable: 'Price unavailable',
      categoryLabel: 'Category',
      menuOpen: 'Open menu', menuClose: 'Close menu',
      currencyLabel: 'Currency', languageLabel: 'Language',
      accountCode: 'Account code',
      noLevel: 'Not listed',
      'faqNav': 'FAQ',
      'reviews': 'Customer reviews',
      'footerIndependent': 'SHEIKH EL3ARAB STORE is independent and is not affiliated with Krafton or PUBG MOBILE.',
      'footerDisclaimer': 'Buying and selling accounts violates PUBG MOBILE terms of service and may result in an account ban.',
      'faqPageEyebrow': 'Before you contact us',
      'faqPageTitle': 'Frequently asked questions',
      'faqPageIntro': 'Clear answers about browsing, videos, contact, and account listings.',
      'faqBrowseQ': 'How do I browse the accounts?',
      'faqBrowseA': 'Open the store page and use search and filters by price, category, or specifications. Open any account to review its details and price.',
      'faqVideoQ': 'How do I watch an account video?',
      'faqVideoA': 'On the account page, select the video button. Telegram videos open in a new tab, while YouTube or MP4 videos appear inside the account page when added.',
      'faqContactQ': 'How can I contact SHEIKH EL3ARAB STORE?',
      'faqContactA': 'You can contact the store for inquiries through WhatsApp or Telegram using the contact details on the website.',
      'faqPaymentQ': 'Can I pay or enter card details on the website?',
      'faqPaymentA': 'No. The website is for account listings and communication only. It has no online payment, card-detail forms, or wallet-number fields.',
      'faqStatusQ': 'What does an account status mean?',
      'faqStatusA': 'Available means the account is listed for inquiries. Reserved or sold means its recorded status has changed. Contact us to confirm the current status before making arrangements.',
      'faqCustomQ': 'Can I request an account with specific features?',
      'faqCustomA': 'Yes. Open the custom account request page and send your budget, level, required features, and notes.',
      'faqSellQ': 'Can I list my account for sale?',
      'faqSellA': 'Yes. Use the sell-an-account form and submit only the information available to you. Never send a password or confidential details.',
      'faqRulesQ': 'Is the store affiliated with PUBG MOBILE?',
      'faqRulesA': 'No. SHEIKH EL3ARAB STORE is independent and is not affiliated with Krafton or PUBG MOBILE. Buying and selling accounts violates the game’s terms of service and may result in an account ban.',
      'notFoundEyebrow': '404 · Page not found',
      'notFoundTitle': 'This page cannot be found',
      'notFoundText': 'The link may be incorrect or the page may have moved. Return home or browse the listed accounts.',
      'backHome': 'Back to home',
      'browseAccounts404': 'Browse accounts',
      'reviewPageEyebrow': 'Customer reviews',
      'reviewPageTitle': 'Customer reviews',
      'reviewPageIntro': 'Published customer experiences about the store.',
      'noReviews': 'There are no published reviews at this time.'
    }
  };

  function getLanguage() {
    const saved = window.HimaUtils ? window.HimaUtils.storageGet('language', null) : null;
    return saved === 'en' || saved === 'ar' ? saved : window.HIMA_CONFIG.DEFAULT_LANGUAGE;
  }

  function t(key, language) {
    const lang = language || getLanguage();
    return (messages[lang] && messages[lang][key]) || messages.ar[key] || key;
  }

  function apply(root, language) {
    const lang = language || getLanguage();
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach(function (element) {
      const key = element.getAttribute('data-i18n');
      element.textContent = t(key, lang);
    });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
      const key = element.getAttribute('data-i18n-placeholder');
      element.setAttribute('placeholder', t(key, lang));
    });
    scope.querySelectorAll('[data-i18n-aria]').forEach(function (element) {
      const key = element.getAttribute('data-i18n-aria');
      element.setAttribute('aria-label', t(key, lang));
    });
    if (scope === document || scope === document.documentElement) {
      const titleNode = document.querySelector('title');
      const description = document.querySelector('meta[name="description"]');
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const ogDescription = document.querySelector('meta[property="og:description"]');
      function localized(node, prefix, fallback) {
        if (!node) return fallback;
        const value = node.getAttribute(prefix + '-' + lang);
        return value || node.getAttribute(prefix + '-ar') || fallback;
      }
      const pageTitle = localized(titleNode, 'data-title', t('pageTitle', lang));
      const pageDescription = localized(description, 'data-description', t('pageDescription', lang));
      if (titleNode) titleNode.textContent = pageTitle;
      if (description) description.setAttribute('content', pageDescription);
      if (ogTitle) ogTitle.setAttribute('content', localized(ogTitle, 'data-title', pageTitle));
      if (ogDescription) ogDescription.setAttribute('content', localized(ogDescription, 'data-description', pageDescription));
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  window.HimaI18n = Object.freeze({ t: t, apply: apply, getLanguage: getLanguage });
})();
