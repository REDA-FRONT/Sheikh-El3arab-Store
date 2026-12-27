(function () {
  'use strict';

  const utils = window.HimaUtils;
  const i18n = window.HimaI18n;
  let currentAccount = null;
  let initialized = false;
  let lang = utils.getLanguage();
  let currency = utils.getCurrency();

  const copy = {
    ar: {
      missing: 'الحساب غير موجود', missingText: 'الكود غير صحيح أو أن الحساب لم يعد ضمن الحسابات المعروضة.', backStore: 'العودة للمتجر',
      eyebrow: 'تفاصيل الحساب', status: 'الحالة', price: 'السعر', prices: 'الأسعار المعروضة', specs: 'المواصفات', level: 'اللفل', mythics: 'الميثك', collection: 'المجموعات', lab: 'المختبر', linking: 'الربط', notListed: 'غير مذكور',
      description: 'الوصف والتفاصيل', features: 'أبرز المواصفات', video: 'فيديو الحساب', watchTelegram: 'شاهد الفيديو على تليجرام', watchYoutube: 'شاهد الفيديو', noVideo: 'لا يوجد فيديو مضاف لهذا الحساب.',
      favorite: 'إضافة للمفضلة', unfavorite: 'إزالة من المفضلة', compare: 'إضافة للمقارنة', compareDone: 'تمت الإضافة للمقارنة', compareExists: 'الحساب موجود بالفعل في المقارنة.', compareLimit: 'المقارنة تستوعب 3 حسابات فقط.', addCart: 'أضف للسلة', buyNow: 'اشتري الآن', cartAdded: 'تمت إضافة الحساب للسلة.', cartExists: 'الحساب موجود بالفعل في السلة.', share: 'مشاركة الحساب', copied: 'تم نسخ رابط الحساب.', copyFailed: 'تعذر نسخ الرابط. يمكنك نسخه من شريط العنوان.',
      contact: 'استفسر عن الحساب', whatsapp: 'اسأل عبر واتساب', telegram: 'اسأل عبر تليجرام', unavailable: 'هذا الحساب غير متاح حاليًا', similar: 'حسابات أخرى قد تهمك', recent: 'شوهدت مؤخرًا', details: 'التفاصيل', pricePer100: 'السعر لكل 100 ميثك',
      titleSuffix: 'تفاصيل الحساب | شيخ العرب ستور', descriptionMeta: 'تفاصيل حساب PUBG MOBILE لدى شيخ العرب ستور. راجع السعر والمواصفات وشاهد الفيديو وتواصل مع المتجر.',
      toastFavoriteAdd: 'تمت إضافة الحساب للمفضلة.', toastFavoriteRemove: 'تمت إزالة الحساب من المفضلة.', compareError: 'تعذر حفظ التغيير على هذا الجهاز.'
    },
    en: {
      missing: 'Account not found', missingText: 'The account code is invalid or the account is no longer listed.', backStore: 'Back to store',
      eyebrow: 'Account details', status: 'Status', price: 'Price', prices: 'Listed prices', specs: 'Specifications', level: 'Level', mythics: 'Mythics', collection: 'Collection', lab: 'Lab', linking: 'Account link', notListed: 'Not listed',
      description: 'Description and details', features: 'Key features', video: 'Account video', watchTelegram: 'Watch video on Telegram', watchYoutube: 'Watch video', noVideo: 'No video has been added for this account.',
      favorite: 'Add to favorites', unfavorite: 'Remove from favorites', compare: 'Add to comparison', compareDone: 'Added to comparison', compareExists: 'This account is already in comparison.', compareLimit: 'You can compare up to 3 accounts.', addCart: 'Add to cart', buyNow: 'Buy now', cartAdded: 'Account added to cart.', cartExists: 'This account is already in the cart.', share: 'Share account', copied: 'Account link copied.', copyFailed: 'Could not copy the link. You can copy it from the address bar.',
      contact: 'Ask about this account', whatsapp: 'Ask on WhatsApp', telegram: 'Ask on Telegram', unavailable: 'This account is currently unavailable', similar: 'You may also like', recent: 'Recently viewed', details: 'Details', pricePer100: 'Price per 100 Mythics',
      titleSuffix: 'Account details | Sheikh El3arab Store', descriptionMeta: 'Sheikh El3arab Store PUBG MOBILE account details. Review the price and specifications, watch the video, and contact the store.',
      toastFavoriteAdd: 'Account added to favorites.', toastFavoriteRemove: 'Account removed from favorites.', compareError: 'Could not save this change on this device.'
    }
  };

  function t(key) { return copy[lang][key] || copy.ar[key] || key; }
  function esc(value) { return utils.escapeHTML(value); }
  function valid(value) { return utils.validNumber(value); }
  function titleOf(account) {
    const title = account && account.title || {};
    return title[lang] || title.ar || title.en || (account && account.id) || '';
  }
  function localized(value) {
    if (value === null || value === undefined || value === '') return '';
    if (typeof value === 'object') return value[lang] || value.ar || value.en || '';
    return value;
  }
  function specs(account) {
    const rows = [];
    if (valid(account.level)) rows.push([t('level'), account.level]);
    if (valid(account.mythicCount)) rows.push([t('mythics'), account.mythicCount]);
    if (valid(account.collection)) rows.push([t('collection'), account.collection]);
    if (valid(account.labCount)) rows.push([t('lab'), account.labCount]);
    if (account.link !== null && account.link !== undefined && account.link !== '') {
      const linking = localized(account.link);
      if (linking) rows.push([t('linking'), linking]);
    }
    return rows;
  }
  function statusLabel(status) {
    const values = {
      ar: { available: 'متاح', reserved: 'محجوز', sold: 'مباع' },
      en: { available: 'Available', reserved: 'Reserved', sold: 'Sold' }
    };
    return values[lang][status] || t('notListed');
  }
  function getVideoMarkup(account) {
    const video = account.video || { type: 'none', src: '' };
    if (video.type === 'telegram') {
      const url = utils.safeExternalUrl(video.src);
      if (!url) return '';
      return '<div class="telegram-video-cover"><div class="telegram-video-logo"><img src="assets/logo-emblem.png" alt="" onerror="this.hidden=true;this.parentElement.querySelector(\'.telegram-logo-fallback\').hidden=false"><span class="telegram-logo-fallback" hidden>' + esc(lang === 'ar' ? window.SHEIKH_CONFIG.STORE_NAME_AR : window.SHEIKH_CONFIG.STORE_NAME) + '</span></div><p>' + esc(lang === 'ar' ? 'شاهد تفاصيل الحساب في الفيديو المرفق.' : 'Watch the account details in the attached video.') + '</p><a class="button button-gold" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="play-circle"></i><span>' + esc(t('watchTelegram')) + '</span><i data-lucide="external-link"></i></a></div>';
    }
    if (video.type === 'youtube') {
      const id = youtubeId(video.src);
      if (!id) return '';
      return '<div class="account-youtube-wrap"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(id) + '" title="' + esc(t('video')) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>';
    }
    return '';
  }
  function youtubeId(value) {
    const url = utils.safeExternalUrl(value);
    if (!url) return '';
    try {
      const parsed = new URL(url);
      let id = '';
      if (parsed.hostname === 'youtu.be') id = parsed.pathname.split('/').filter(Boolean)[0] || '';
      else if (/(^|\.)youtube\.com$/.test(parsed.hostname) || parsed.hostname === 'youtube-nocookie.com') {
        if (parsed.pathname === '/watch') id = parsed.searchParams.get('v') || '';
        else if (/^\/(embed|shorts)\//.test(parsed.pathname)) id = parsed.pathname.split('/')[2] || '';
      }
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : '';
    } catch (error) { return ''; }
  }
  function renderRelated(account) {
    const host = document.getElementById('similar-grid');
    const section = document.getElementById('similar-section');
    if (!host || !section) return;
    const others = utils.getAccounts().filter(function (item) { return item.id !== account.id; });
    const category = utils.getCategory(account);
    others.sort(function (a, b) {
      const sameA = utils.getCategory(a) === category ? 0 : 1;
      const sameB = utils.getCategory(b) === category ? 0 : 1;
      if (sameA !== sameB) return sameA - sameB;
      const pa = utils.getAccountPrice(a, currency), pb = utils.getAccountPrice(b, currency);
      const target = utils.getAccountPrice(account, currency);
      const da = pa === null || target === null ? Infinity : Math.abs(pa - target);
      const db = pb === null || target === null ? Infinity : Math.abs(pb - target);
      return da - db;
    });
    const list = others.slice(0, 3);
    section.hidden = !list.length;
    host.innerHTML = list.map(renderMiniCard).join('');
    if (window.HimaLayout) window.HimaLayout.icons(host);
    if (window.HimaHome) window.HimaHome.observe(host);
  }
  function renderMiniCard(account) {
    const price = utils.formatPrice(account, currency, lang);
    return '<a class="mini-account-card" href="account.html?id=' + encodeURIComponent(account.id) + '"><span class="account-id">' + esc(account.id) + '</span><strong>' + esc(titleOf(account)) + '</strong>' + (price ? '<span>' + esc(price) + '</span>' : '') + '</a>';
  }
  function renderRecent(account) {
    const host = document.getElementById('account-recent-grid');
    const section = document.getElementById('account-recent-section');
    if (!host || !section) return;
    const recent = utils.getRecent().filter(function (id) { return id !== account.id; }).map(utils.getAccountById).filter(Boolean).slice(0, 4);
    section.hidden = !recent.length;
    host.innerHTML = recent.map(renderMiniCard).join('');
    if (window.HimaLayout) window.HimaLayout.icons(host);
  }
  function render() {
    const host = document.getElementById('account-root');
    if (!host) return;
    const id = new URLSearchParams(window.location.search).get('id') || '';
    currentAccount = utils.getAccountById(id);
    if (!currentAccount) {
      const missingTitle = t('missing') + ' | ' + window.SHEIKH_CONFIG.STORE_NAME;
      document.title = missingTitle;
      const titleNode = document.querySelector('title');
      if (titleNode) titleNode.textContent = missingTitle;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', missingTitle);
      host.innerHTML = '<section class="section account-missing"><div class="container"><div class="account-missing-card"><span class="account-id">SHEIKH EL3ARAB STORE</span><h1>' + esc(t('missing')) + '</h1><p>' + esc(t('missingText')) + '</p><a class="button button-gold" href="store.html">' + esc(t('backStore')) + '</a></div></div></section>';
      const bar = document.getElementById('mobile-account-bar');
      if (bar) bar.hidden = true;
      return;
    }
    utils.addToRecent(currentAccount.id);
    const title = titleOf(currentAccount);
    const prices = utils.formatDualPrice(currentAccount, lang);
    const currentPrice = utils.formatPrice(currentAccount, currency, lang);
    const category = utils.getCategory(currentAccount);
    const categoryName = category ? (lang === 'ar' ? ({ economy: 'اقتصادي', advanced: 'متقدم', legendary: 'أسطوري' }[category]) : ({ economy: 'Economy', advanced: 'Advanced', legendary: 'Legendary' }[category])) : '';
    const rows = specs(currentAccount);
    const featureList = Array.isArray(currentAccount.features) ? currentAccount.features.filter(function (item) { return item !== null && item !== undefined && String(item).trim(); }) : [];
    const description = localized(currentAccount.description);
    const favorite = utils.getFavorites().includes(currentAccount.id);
    const videoMarkup = getVideoMarkup(currentAccount);
    const hasVideo = !!(currentAccount.video && currentAccount.video.type && currentAccount.video.type !== 'none' && videoMarkup);
    const contactMessage = utils.contactMessage(currentAccount, '', lang);
    const whatsapp = utils.buildWhatsAppUrl(contactMessage);
    const telegram = utils.buildTelegramUrl(contactMessage);
    const per100 = valid(currentAccount.mythicCount) && Number(currentAccount.mythicCount) > 0 && utils.getAccountPrice(currentAccount, currency) !== null
      ? utils.formatMoney(Math.round(utils.getAccountPrice(currentAccount, currency) / Number(currentAccount.mythicCount) * 100), currency, lang) : '';

    const accountPageTitle = title + ' | ' + t('titleSuffix');
    document.title = accountPageTitle;
    const titleNode = document.querySelector('title');
    if (titleNode) titleNode.textContent = accountPageTitle;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', accountPageTitle);
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute('content', t('descriptionMeta'));
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', t('descriptionMeta'));

    host.innerHTML = '<section class="account-page-hero"><div class="container account-heading"><div class="account-heading-copy"><span class="section-kicker">' + esc(t('eyebrow')) + ' · ' + esc(currentAccount.id) + '</span><h1>' + esc(title) + '</h1><div class="account-heading-tags"><span class="status-pill status-' + esc(currentAccount.status) + '">' + esc(statusLabel(currentAccount.status)) + '</span>' + (categoryName ? '<span class="category-badge category-' + esc(category) + '">' + esc(categoryName) + '</span>' : '') + '</div></div>' + (currentPrice ? '<div class="account-heading-price"><small>' + esc(t('price')) + ' · ' + esc(currency) + '</small><strong>' + esc(currentPrice) + '</strong>' + (prices ? '<span>' + esc(prices) + '</span>' : '') + '</div>' : '') + '</div></section>' +
      '<section class="section account-content-section"><div class="container account-layout"><div class="account-main-column">' +
      '<section class="account-panel"><div class="account-panel-heading"><h2>' + esc(t('specs')) + '</h2><span class="account-id">' + esc(currentAccount.id) + '</span></div><div class="account-spec-grid">' + rows.map(function (row) { return '<div class="account-spec"><span>' + esc(row[0]) + '</span><strong>' + esc(row[1]) + '</strong></div>'; }).join('') + '</div>' + (per100 ? '<div class="account-per100"><span>' + esc(t('pricePer100')) + '</span><strong>' + esc(per100) + '</strong></div>' : '') + '</section>' +
      ((description || featureList.length) ? '<section class="account-panel"><div class="account-panel-heading"><h2>' + esc(t('description')) + '</h2></div>' + (description ? '<p class="account-description">' + esc(description) + '</p>' : '') + (featureList.length ? '<h3 class="account-subheading">' + esc(t('features')) + '</h3><ul class="account-feature-list">' + featureList.map(function (item) { return '<li><i data-lucide="check"></i><span>' + esc(item) + '</span></li>'; }).join('') + '</ul>' : '') + '</section>' : '') +
      (hasVideo ? '<section class="account-panel" id="account-video-panel"><div class="account-panel-heading"><h2>' + esc(t('video')) + '</h2></div>' + videoMarkup + '</section>' : '') +
      '<section class="account-panel account-actions-panel" id="account-contact"><div class="account-panel-heading"><h2>' + esc(t('contact')) + '</h2></div><div class="account-action-buttons"><a class="button button-wa" href="' + esc(whatsapp) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle"></i><span>' + esc(t('whatsapp')) + '</span></a><a class="button button-telegram" href="' + esc(telegram) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="send"></i><span>' + esc(t('telegram')) + '</span></a></div></section>' +
      '</div><aside class="account-side-column"><div class="account-side-card"><span class="section-kicker">' + esc(currentAccount.id) + '</span><h2>' + esc(title) + '</h2>' + (prices ? '<div class="account-side-price"><small>' + esc(t('prices')) + '</small><strong>' + esc(prices) + '</strong></div>' : '') + '<div class="account-side-buttons"><a class="button button-gold" href="order.html?id=' + encodeURIComponent(currentAccount.id) + '"' + (currentAccount.status === 'available' ? '' : ' aria-disabled="true" tabindex="-1"') + '><i data-lucide="shopping-bag"></i><span>' + esc(t('buyNow')) + '</span></a><button class="button button-outline" id="account-cart-button" type="button"' + (currentAccount.status === 'available' ? '' : ' disabled') + '><i data-lucide="shopping-cart"></i><span>' + esc(t('addCart')) + '</span></button><button class="button button-gold" id="account-favorite-button" type="button" aria-pressed="' + String(favorite) + '"><i data-lucide="heart"></i><span>' + esc(favorite ? t('unfavorite') : t('favorite')) + '</span></button><button class="button button-royal" id="account-compare-button" type="button"><i data-lucide="columns-3"></i><span>' + esc(t('compare')) + '</span></button><button class="button button-blue" id="account-share-button" type="button"><i data-lucide="share-2"></i><span>' + esc(t('share')) + '</span></button></div><p class="account-side-note">' + esc(statusLabel(currentAccount.status)) + '</p></div></aside></div></section>' +
      '<section class="section account-related-section" id="similar-section"><div class="container"><div class="section-heading"><div><span class="section-kicker">' + esc(currentAccount.id) + '</span><h2>' + esc(t('similar')) + '</h2></div></div><div class="mini-account-grid" id="similar-grid"></div></div></section>' +
      '<section class="section account-related-section" id="account-recent-section" hidden><div class="container"><div class="section-heading"><h2>' + esc(t('recent')) + '</h2></div><div class="mini-account-grid" id="account-recent-grid"></div></div></section>';

    const bar = document.getElementById('mobile-account-bar');
    if (bar) {
      bar.hidden = false;
      bar.innerHTML = (currentPrice ? '<div class="mobile-account-price"><small>' + esc(t('price')) + '</small><strong>' + esc(currentPrice) + '</strong></div>' : '') + (currentAccount.status === 'available' ? '<a class="button button-gold button-small" href="order.html?id=' + encodeURIComponent(currentAccount.id) + '">' + esc(t('buyNow')) + '</a>' : '') + '<a class="button button-outline button-small" href="#account-contact">' + esc(t('contact')) + '</a>';
    }
    renderRelated(currentAccount);
    renderRecent(currentAccount);
    bindActions(currentAccount.id);
    if (window.HimaLayout) window.HimaLayout.icons(host);
    if (window.HimaHome) window.HimaHome.observe(host);
    currency = utils.getCurrency();
    lang = utils.getLanguage();
  }
  function bindActions(id) {
    const favoriteButton = document.getElementById('account-favorite-button');
    if (favoriteButton) favoriteButton.addEventListener('click', function () {
      const exists = utils.getFavorites().includes(id);
      const result = exists ? { ok: utils.removeFromFavorites(id) } : utils.addToFavorites(id);
      if (!result.ok) return notify(t('compareError'));
      if (window.HimaLayout) window.HimaLayout.refreshCounts();
      notify(exists ? t('toastFavoriteRemove') : t('toastFavoriteAdd'));
      render();
    });
    const cartButton = document.getElementById('account-cart-button');
    if (cartButton) cartButton.addEventListener('click', function () {
      const exists = utils.getCart().includes(id);
      const result = utils.addToCart(id);
      if (!result.ok) return notify(t('compareError'));
      if (window.HimaLayout) window.HimaLayout.refreshCounts();
      notify(exists ? t('cartExists') : t('cartAdded'));
    });
    const compareButton = document.getElementById('account-compare-button');
    if (compareButton) compareButton.addEventListener('click', function () {
      const result = utils.addToCompare(id);
      if (!result.ok && result.reason === 'limit') return notify(t('compareLimit'));
      if (!result.ok) return notify(t('compareError'));
      if (window.HimaLayout) window.HimaLayout.refreshCounts();
      notify(result.reason === 'exists' ? t('compareExists') : t('compareDone'));
    });
    const shareButton = document.getElementById('account-share-button');
    if (shareButton) shareButton.addEventListener('click', shareAccount);
  }
  async function shareAccount() {
    const shareData = { title: titleOf(currentAccount), text: window.SHEIKH_CONFIG.STORE_NAME, url: window.location.href };
    if (navigator.share) {
      try { await navigator.share(shareData); return; }
      catch (error) { if (error && error.name === 'AbortError') return; }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(window.location.href);
      else fallbackCopy(window.location.href);
      notify(t('copied'));
    } catch (error) {
      try { fallbackCopy(window.location.href); notify(t('copied')); }
      catch (copyError) { notify(t('copyFailed')); }
    }
  }
  function fallbackCopy(value) {
    const input = document.createElement('textarea');
    input.value = value; input.setAttribute('readonly', '');
    input.style.position = 'fixed'; input.style.opacity = '0'; input.style.insetInlineStart = '-9999px';
    document.body.appendChild(input); input.select();
    const ok = document.execCommand('copy');
    input.remove();
    if (!ok) throw new Error('Copy failed');
  }
  function notify(message) {
    let toast = document.getElementById('account-toast');
    if (!toast) { toast = document.createElement('div'); toast.id = 'account-toast'; toast.className = 'store-toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
    toast.textContent = message; toast.classList.add('is-visible');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () { toast.classList.remove('is-visible'); }, 2400);
  }
  function refresh() {
    if (!document.getElementById('account-root')) return;
    initialized = true;
    lang = utils.getLanguage(); currency = utils.getCurrency();
    render();
  }
  function init() {
    if (initialized || !document.getElementById('account-root')) return;
    initialized = true;
    render();
  }
  window.HimaAccount = Object.freeze({ init: init, refresh: refresh });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
