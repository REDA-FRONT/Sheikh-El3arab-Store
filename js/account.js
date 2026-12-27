(function () {
  'use strict';

  const utils = window.HimaUtils;
  const copy = {
    ar: {
      home: 'الرئيسية', store: 'المتجر', loading: 'جاري تحميل تفاصيل الحساب...', notFoundTitle: 'الحساب غير موجود', notFoundText: 'تأكد من كود الحساب أو ارجع إلى المتجر لتصفح الحسابات المتاحة.', backToStore: 'العودة إلى المتجر',
      available: 'متاح', reserved: 'محجوز', sold: 'مباع', level: 'اللفل', mythic: 'ميثك', collection: 'المجموعات', lab: 'المختبر', category: 'الفئة', economy: 'اقتصادي', medium: 'متقدم', vip: 'أسطوري',
      videoTitle: 'فيديو الحساب', telegramVideo: 'شاهد الفيديو على تليجرام', telegramVideoText: 'افتح فيديو الحساب في تبويب جديد وراجع التفاصيل المعروضة.', videoUnavailable: 'لا يوجد فيديو مضاف لهذا الحساب.',
      description: 'وصف الحساب', features: 'أبرز المواصفات', price: 'السعر', egp: 'السعر بالجنيه', usd: 'السعر بالدولار', buyNow: 'اشتري الآن', addCart: 'أضف إلى السلة', addedCart: 'تمت إضافة الحساب إلى السلة.', existsCart: 'الحساب موجود بالفعل في السلة.', compare: 'أضف للمقارنة', compared: 'تمت إضافة الحساب للمقارنة.', existsCompare: 'الحساب موجود بالفعل في المقارنة.', compareLimit: 'يمكن مقارنة 3 حسابات كحد أقصى.', unavailable: 'الحساب غير متاح حاليًا للشراء من خلال السلة.', askWhatsApp: 'اسأل على واتساب', askTelegram: 'اسأل على تليجرام',
      linkType: 'الربط', related: 'حسابات قد تهمك', contactError: 'تعذر حفظ التغيير على هذا الجهاز.',
      accountMessage: 'مرحبًا شيخ العرب ستور، عندي استفسار عن الحساب', accountLabel: 'الحساب', favorite: 'أضف للمفضلة', favoriteAdded: 'تمت الإضافة للمفضلة.', favoriteExists: 'الحساب محفوظ بالفعل.'
    },
    en: {
      home: 'Home', store: 'Store', loading: 'Loading account details...', notFoundTitle: 'Account not found', notFoundText: 'Check the account code or return to the store to browse available accounts.', backToStore: 'Back to store',
      available: 'Available', reserved: 'Reserved', sold: 'Sold', level: 'Level', mythic: 'Mythics', collection: 'Collections', lab: 'Lab', category: 'Category', economy: 'Economy', medium: 'Advanced', vip: 'Legendary',
      videoTitle: 'Account video', telegramVideo: 'Watch video on Telegram', telegramVideoText: 'Open the account video in a new tab and review the details shown.', videoUnavailable: 'No video has been added for this account.',
      description: 'Account description', features: 'Key specifications', price: 'Price', egp: 'Price in EGP', usd: 'Price in USD', buyNow: 'Buy now', addCart: 'Add to cart', addedCart: 'Account added to cart.', existsCart: 'This account is already in the cart.', compare: 'Add to compare', compared: 'Account added to comparison.', existsCompare: 'This account is already in comparison.', compareLimit: 'You can compare up to 3 accounts.', unavailable: 'This account is not currently available to add to the cart.', askWhatsApp: 'Ask on WhatsApp', askTelegram: 'Ask on Telegram',
      linkType: 'Account linking', related: 'You may also like', contactError: 'Could not save the change on this device.',
      accountMessage: 'Hello SHEIKH EL3ARAB STORE, I have a question about this account', accountLabel: 'Account', favorite: 'Save to favorites', favoriteAdded: 'Added to favorites.', favoriteExists: 'Already in favorites.'
    }
  };
  let toastTimer = null;

  function lang() { return utils.getLanguage(); }
  function t(key) { return copy[lang()][key] || copy.ar[key] || key; }
  function esc(value) { return utils.escapeHTML(value); }
  function accountId() { return new URLSearchParams(window.location.search).get('id') || ''; }
  function metricExists(value) { return value !== null && value !== undefined && value !== ''; }

  function applyCopy() {
    document.querySelectorAll('[data-account-copy]').forEach(function (element) {
      const key = element.getAttribute('data-account-copy');
      element.textContent = t(key);
    });
    document.documentElement.lang = lang();
    document.documentElement.dir = lang() === 'ar' ? 'rtl' : 'ltr';
  }

  function renderStatus(status) {
    const text = t(status === 'reserved' ? 'reserved' : status === 'sold' ? 'sold' : 'available');
    return '<span class="status-tag status-' + esc(status) + '">' + esc(text) + '</span>';
  }

  function renderMetric(label, value) {
    if (!metricExists(value)) return '';
    return '<div class="account-metric-box"><span>' + esc(t(label)) + '</span><strong>' + esc(value) + '</strong></div>';
  }

  function renderVideo(account) {
    const video = account.video || { type: 'none', src: '' };
    if (video.type === 'telegram') {
      const url = utils.safeHttpUrl(video.src);
      if (!url) return '<div class="video-missing"><div><i data-lucide="video-off" aria-hidden="true"></i><p>' + esc(t('videoUnavailable')) + '</p></div></div>';
      return '<div class="telegram-video-cover"><img src="assets/logo.jpg" alt="SHEIKH EL3ARAB STORE" width="100" height="100"><strong>SHEIKH EL3ARAB STORE</strong><p>' + esc(t('telegramVideoText')) + '</p><a class="button button-primary" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="play-circle" aria-hidden="true"></i><span>' + esc(t('telegramVideo')) + '</span></a></div>';
    }
    if (video.type === 'youtube') {
      const embedUrl = youtubeEmbedUrl(video.src);
      if (!embedUrl) return '<div class="video-missing"><div><i data-lucide="video-off" aria-hidden="true"></i><p>' + esc(t('videoUnavailable')) + '</p></div></div>';
      return '<iframe src="' + esc(embedUrl) + '" title="' + esc(t('videoTitle')) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
    }
    if (video.type === 'mp4') {
      const mp4Url = utils.safeHttpUrl(video.src);
      if (!mp4Url) return '<div class="video-missing"><div><i data-lucide="video-off" aria-hidden="true"></i><p>' + esc(t('videoUnavailable')) + '</p></div></div>';
      return '<video controls playsinline preload="metadata"><source src="' + esc(mp4Url) + '" type="video/mp4"></video>';
    }
    return '<div class="video-missing"><div><i data-lucide="video-off" aria-hidden="true"></i><p>' + esc(t('videoUnavailable')) + '</p></div></div>';
  }

  function youtubeEmbedUrl(value) {
    const safe = utils.safeHttpUrl(value);
    if (!safe) return '';
    try {
      const parsed = new URL(safe);
      let id = '';
      if (parsed.hostname === 'youtu.be' || parsed.hostname === 'www.youtu.be') id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(parsed.hostname)) {
        if (parsed.pathname === '/watch') id = parsed.searchParams.get('v') || '';
        else if (parsed.pathname.indexOf('/embed/') === 0 || parsed.pathname.indexOf('/shorts/') === 0) id = parsed.pathname.split('/')[2] || '';
      }
      if (!/^[A-Za-z0-9_-]{6,20}$/.test(id)) return '';
      return 'https://www.youtube-nocookie.com/embed/' + id;
    } catch (error) {
      return '';
    }
  }

  function renderRelated(account) {
    const others = utils.getAccounts().filter(function (item) { return item.id !== account.id; });
    const category = utils.getCategory(account);
    const related = others.filter(function (item) { return utils.getCategory(item) === category; }).concat(others.filter(function (item) { return utils.getCategory(item) !== category; })).slice(0, 3);
    if (!related.length) return '';
    return '<section class="section account-related"><div class="section-heading"><div><span class="section-kicker">SHEIKH EL3ARAB STORE</span><h2>' + esc(t('related')) + '</h2></div></div><div class="accounts-grid">' + related.map(function (item) { return utils.createAccountCard(item); }).join('') + '</div></section>';
  }

  function renderNotFound() {
    const host = document.getElementById('account-detail-root');
    const mobile = document.getElementById('mobile-buy-bar');
    if (mobile) mobile.hidden = true;
    if (host) host.innerHTML = '<div class="account-panel account-not-found"><i data-lucide="circle-help" aria-hidden="true"></i><h1>' + esc(t('notFoundTitle')) + '</h1><p>' + esc(t('notFoundText')) + '</p><a class="button button-primary" href="store.html">' + esc(t('backToStore')) + '</a></div>';
    if (window.HimaLayout) window.HimaLayout.icons(host);
    document.title = t('notFoundTitle') + ' | SHEIKH EL3ARAB STORE';
  }

  function render(account) {
    const host = document.getElementById('account-detail-root');
    if (!host) return;
    const language = lang();
    const title = account.title && (account.title[language] || account.title.ar || account.title.en) || '';
    const category = utils.getCategory(account);
    const categoryName = category ? (category === 'legendary' ? t('vip') : category === 'advanced' ? t('medium') : t('economy')) : '';
    const priceEGP = utils.formatPrice(account, 'EGP', language);
    const priceUSD = utils.formatPrice(account, 'USD', language);
    const priceRows = (priceEGP ? '<div class="price-line primary-price"><span>' + esc(t('egp')) + '</span><strong>' + esc(priceEGP) + '</strong></div>' : '') +
      (priceUSD ? '<div class="price-line"><span>' + esc(t('usd')) + '</span><strong>' + esc(priceUSD) + '</strong></div>' : '');
    const features = Array.isArray(account.features) ? account.features : [];
    const description = account.description && (account.description[language] || account.description.ar || account.description.en) || '';
    const linkValue = account.link && (account.link[language] || account.link.ar || account.link.en) || '';
    const available = account.status === 'available';
    const buyHref = 'order.html?id=' + encodeURIComponent(account.id);
    const buyAction = available
      ? '<a class="button button-primary" href="' + esc(buyHref) + '"><i data-lucide="shopping-bag" aria-hidden="true"></i><span>' + esc(t('buyNow')) + '</span></a>'
      : '<button class="button button-primary" type="button" disabled><i data-lucide="shopping-bag" aria-hidden="true"></i><span>' + esc(t('buyNow')) + '</span></button>';
    const accountMessage = utils.buildAccountMessage(account, language);
    const whatsappUrl = utils.buildWhatsAppURL(accountMessage);
    const telegramUrl = utils.buildTelegramURL();
    const metrics = [
      renderMetric('level', account.level),
      renderMetric('mythic', account.mythicCount),
      renderMetric('collection', account.collection),
      renderMetric('lab', account.labCount)
    ].filter(Boolean).join('');

    document.getElementById('breadcrumb-account-code').textContent = account.id;
    host.innerHTML = '<div class="account-detail-grid">' +
      '<div class="account-main-column">' +
        '<section class="account-panel"><div class="account-page-head"><div><span class="account-code-large">' + esc(account.id) + '</span><h1>' + esc(title) + '</h1>' + (categoryName ? '<span class="category-tag category-' + esc(category) + ' account-page-category">' + esc(categoryName) + '</span>' : '') + '</div><div class="account-head-status">' + renderStatus(account.status) + '</div></div>' +
        '<h2 class="account-panel-title"><i data-lucide="clapperboard" aria-hidden="true"></i>' + esc(t('videoTitle')) + '</h2><div class="account-video-frame">' + renderVideo(account) + '</div>' +
        (metrics ? '<div class="account-metrics-large">' + metrics + '</div>' : '') + '</section>' +
        (description ? '<section class="account-panel"><h2 class="account-panel-title"><i data-lucide="file-text" aria-hidden="true"></i>' + esc(t('description')) + '</h2><p class="account-description">' + esc(description) + '</p></section>' : '') +
        (features.length ? '<section class="account-panel"><h2 class="account-panel-title"><i data-lucide="list-checks" aria-hidden="true"></i>' + esc(t('features')) + '</h2><ul class="account-features-list">' + features.map(function (feature) { return '<li><i data-lucide="check-circle-2" aria-hidden="true"></i><span>' + esc(feature) + '</span></li>'; }).join('') + '</ul></section>' : '') +
      '</div>' +
      '<aside class="account-side-column">' +
        '<section class="account-panel">' + (priceRows ? '<h2 class="account-panel-title"><i data-lucide="tags" aria-hidden="true"></i>' + esc(t('price')) + '</h2><div class="price-lines">' + priceRows + '</div>' : '') +
          '<div class="account-primary-actions">' + buyAction +
          '<button class="button button-secondary" type="button" data-account-cart="' + esc(account.id) + '"' + (available ? '' : ' disabled') + '><i data-lucide="shopping-cart" aria-hidden="true"></i><span>' + esc(t('addCart')) + '</span></button></div>' +
          '<div class="account-secondary-actions"><button class="button button-outline" type="button" data-account-compare="' + esc(account.id) + '"><i data-lucide="scale" aria-hidden="true"></i><span>' + esc(t('compare')) + '</span></button><button class="button button-outline" type="button" data-account-favorite="' + esc(account.id) + '"><i data-lucide="heart" aria-hidden="true"></i><span>' + esc(t('favorite')) + '</span></button><a class="button button-outline" href="' + esc(whatsappUrl) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle" aria-hidden="true"></i><span>' + esc(t('askWhatsApp')) + '</span></a></div>' +
          '<a class="button button-secondary account-telegram-button" href="' + esc(telegramUrl) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="send" aria-hidden="true"></i><span>' + esc(t('askTelegram')) + '</span></a>' +
        '</section>' +
        (linkValue ? '<section class="account-panel"><div class="account-link-row"><span>' + esc(t('linkType')) + '</span><strong>' + esc(linkValue) + '</strong></div></section>' : '') +
      '</aside>' +
    '</div>' + renderRelated(account);

    const mobile = document.getElementById('mobile-buy-bar');
    if (mobile) {
      mobile.hidden = !available;
      mobile.innerHTML = available ? (priceEGP ? '<div class="mobile-buy-price"><span>' + esc(t('price')) + '</span><strong>' + esc(priceEGP) + '</strong></div>' : '') + '<a class="button button-primary" href="' + esc(buyHref) + '">' + esc(t('buyNow')) + '</a>' : '';
    }
    document.title = (language === 'ar' ? 'حساب ' : 'Account ') + account.id + ' | SHEIKH EL3ARAB STORE';
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.setAttribute('content', (language === 'ar' ? 'تفاصيل حساب ببجي موبايل ' : 'PUBG MOBILE account details ') + account.id + ' — ' + title);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title + ' | SHEIKH EL3ARAB STORE');
    if (window.HimaLayout) window.HimaLayout.icons(host);
  }

  function showToast(message) {
    let toast = document.getElementById('account-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-message';
      toast.id = 'account-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 2700);
  }

  function bindActions() {
    const host = document.getElementById('account-detail-root');
    if (!host) return;
    host.addEventListener('click', function (event) {
      const cartButton = event.target.closest('[data-account-cart]');
      const compareButton = event.target.closest('[data-account-compare]');
      const favoriteButton = event.target.closest('[data-account-favorite]');
      if (cartButton) {
        const id = cartButton.getAttribute('data-account-cart');
        const account = utils.getAccountById(id);
        if (!account || account.status !== 'available') return showToast(t('unavailable'));
        const existed = utils.getCart().includes(id);
        const success = utils.addToCart(id);
        showToast(!success ? t('contactError') : existed ? t('existsCart') : t('addedCart'));
        if (window.HimaLayout) window.HimaLayout.refreshCounts();
      }
      if (favoriteButton) {
        const id = favoriteButton.getAttribute('data-account-favorite');
        const existed = utils.getFavorites().includes(id);
        const success = utils.addToFavorites(id);
        showToast(!success ? t('contactError') : existed ? t('favoriteExists') : t('favoriteAdded'));
        if (window.HimaLayout) window.HimaLayout.refreshCounts();
      }
      if (compareButton) {
        const result = utils.addToCompare(compareButton.getAttribute('data-account-compare'));
        if (!result.ok && result.reason === 'limit') return showToast(t('compareLimit'));
        if (!result.ok) return showToast(t('contactError'));
        showToast(result.reason === 'exists' ? t('existsCompare') : t('compared'));
        if (window.HimaLayout) window.HimaLayout.refreshCounts();
      }
    });
  }

  function init() {
    if (!document.getElementById('account-detail-root')) return;
    applyCopy();
    bindActions();
    const account = utils.getAccountById(accountId());
    if (!account) renderNotFound();
    else render(account);
  }

  function refresh() {
    if (!document.getElementById('account-detail-root')) return;
    applyCopy();
    const account = utils.getAccountById(accountId());
    if (!account) renderNotFound();
    else render(account);
  }

  window.HimaAccount = Object.freeze({ init: init, refresh: refresh });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
