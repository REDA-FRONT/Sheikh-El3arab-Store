(function () {
  'use strict';

  const config = window.HIMA_CONFIG;

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      const entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      };
      return entities[character];
    });
  }

  function storageGet(key, fallback) {
    const storageKey = config.STORAGE_KEYS[key] || key;
    try {
      const value = window.localStorage.getItem(storageKey);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    const storageKey = config.STORAGE_KEYS[key] || key;
    try {
      window.localStorage.setItem(storageKey, String(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function storageGetJSON(key, fallback) {
    const raw = storageGet(key, null);
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function storageSetJSON(key, value) {
    try {
      return storageSet(key, JSON.stringify(value));
    } catch (error) {
      return false;
    }
  }

  function getLanguage() {
    const saved = storageGet('language', config.DEFAULT_LANGUAGE);
    return saved === 'en' || saved === 'ar' ? saved : config.DEFAULT_LANGUAGE;
  }

  function setLanguage(language) {
    if (language !== 'ar' && language !== 'en') return;
    storageSet('language', language);
    if (window.HimaLayout) window.HimaLayout.refresh();
  }

  function getCurrency() {
    const saved = storageGet('currency', config.DEFAULT_CURRENCY);
    return saved === 'USD' || saved === 'EGP' ? saved : config.DEFAULT_CURRENCY;
  }

  function setCurrency(currency) {
    if (currency !== 'EGP' && currency !== 'USD') return;
    storageSet('currency', currency);
    if (window.HimaLayout) window.HimaLayout.refresh();
  }

  function getAccountPrice(account, currency) {
    if (!account || typeof account !== 'object') return null;
    const egp = Number.isFinite(Number(account.priceEGP)) && account.priceEGP !== null && account.priceEGP !== ''
      ? Number(account.priceEGP)
      : null;
    const usd = Number.isFinite(Number(account.priceUSD)) && account.priceUSD !== null && account.priceUSD !== ''
      ? Number(account.priceUSD)
      : null;

    if (currency === 'USD') {
      if (usd !== null) return Math.round(usd);
      if (egp !== null) return Math.round(egp / config.USD_RATE);
      return null;
    }
    if (egp !== null) return Math.round(egp);
    if (usd !== null) return Math.round(usd * config.USD_RATE);
    return null;
  }

  function formatPrice(account, currency, language) {
    const selectedCurrency = currency || getCurrency();
    const lang = language || getLanguage();
    const amount = getAccountPrice(account, selectedCurrency);
    if (amount === null) return '';
    const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: selectedCurrency,
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
      }).format(amount);
    } catch (error) {
      return String(amount) + ' ' + selectedCurrency;
    }
  }

  function validNumber(value) {
    return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));
  }

  function getCategory(account) {
    const price = getAccountPrice(account, 'EGP');
    if (price === null) return '';
    if (price < 20000) return 'economy';
    if (price <= 65000) return 'advanced';
    return 'legendary';
  }

  function getAccounts() {
    return Array.isArray(window.HIMA_ACCOUNTS) ? window.HIMA_ACCOUNTS : [];
  }

  function getAccountById(id) {
    const normalizedId = String(id || '').trim().toUpperCase();
    return getAccounts().find(function (account) {
      return account.id.toUpperCase() === normalizedId;
    }) || null;
  }

  function safeHttpUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const parsed = new URL(value, window.location.href);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
      return parsed.href;
    } catch (error) {
      return '';
    }
  }

  function buildWhatsAppURL(message) {
    const phone = String(config.WHATSAPP).replace(/[^0-9]/g, '');
    const text = message ? '?text=' + encodeURIComponent(String(message)) : '';
    return 'https://wa.me/' + phone + text;
  }

  function buildTelegramURL() {
    return 'https://t.me/' + encodeURIComponent(config.TELEGRAM.replace(/^@/, ''));
  }

  function buildAccountMessage(account, language) {
    if (!account) return '';
    const lang = language || getLanguage();
    const priceEGP = getAccountPrice(account, 'EGP');
    const priceUSD = getAccountPrice(account, 'USD');
    if (lang === 'en') {
      return [
        'Hello Sheikh El3arab Store, I would like to inquire about this PUBG MOBILE account:',
        'Code: ' + account.id,
        'Account: ' + (account.title.en || account.title.ar),
        priceEGP === null ? '' : 'Price: EGP ' + priceEGP,
        priceUSD === null ? '' : 'Price: USD ' + priceUSD
      ].filter(Boolean).join('\n');
    }
    return [
      'مرحبًا شيخ العرب ستور، عندي استفسار بخصوص حساب ببجي موبايل:',
      'الكود: ' + account.id,
      'الحساب: ' + (account.title.ar || account.title.en),
      priceEGP === null ? '' : 'السعر: ' + priceEGP + ' جنيه',
      priceUSD === null ? '' : 'السعر: ' + priceUSD + ' دولار'
    ].filter(Boolean).join('\n');
  }

  function listGet(key) {
    const value = storageGetJSON(key, []);
    return Array.isArray(value) ? value.filter(function (id) { return typeof id === 'string'; }) : [];
  }

  function getCart() { return listGet('cart'); }
  function getCompare() { return listGet('compare'); }

  function addToCart(id) {
    const account = getAccountById(id);
    if (!account || account.status !== 'available') return false;
    const cart = getCart();
    if (!cart.includes(account.id)) cart.push(account.id);
    return storageSetJSON('cart', cart);
  }

  function removeFromCart(id) {
    return storageSetJSON('cart', getCart().filter(function (item) { return item !== id; }));
  }

  function addToCompare(id) {
    const account = getAccountById(id);
    if (!account) return { ok: false, reason: 'not-found' };
    const compare = getCompare();
    if (compare.includes(account.id)) return { ok: true, reason: 'exists' };
    if (compare.length >= 3) return { ok: false, reason: 'limit' };
    compare.push(account.id);
    return { ok: storageSetJSON('compare', compare), reason: 'added' };
  }

  function removeFromCompare(id) {
    return storageSetJSON('compare', getCompare().filter(function (item) { return item !== id; }));
  }


  function getFavorites() { return listGet('favorites'); }
  function getRecent() { return listGet('recent').slice(0, 10); }
  function addToFavorites(id) {
    const account = getAccountById(id);
    if (!account) return false;
    const list = getFavorites();
    if (!list.includes(account.id)) list.push(account.id);
    return storageSetJSON('favorites', list);
  }
  function removeFromFavorites(id) { return storageSetJSON('favorites', getFavorites().filter(function (item) { return item !== id; })); }
  function addToRecent(id) {
    if (!getAccountById(id)) return false;
    const next = [id].concat(getRecent().filter(function (item) { return item !== id; })).slice(0, 10);
    return storageSetJSON('recent', next);
  }
  function formatDualPrice(account, language) {
    const egp = getAccountPrice(account, 'EGP');
    const usd = getAccountPrice(account, 'USD');
    const parts = [];
    if (egp !== null) parts.push(formatPrice(account, 'EGP', language));
    if (usd !== null) parts.push(formatPrice(account, 'USD', language));
    return parts.join(' · ');
  }

  function statusLabel(status, language) {
    const key = status === 'reserved' ? 'reserved' : status === 'sold' ? 'sold' : 'available';
    return window.HimaI18n.t(key, language || getLanguage());
  }

  function createAccountCard(account) {
    if (!account) return '';
    const lang = getLanguage();
    const title = escapeHTML(account.title[lang] || account.title.ar || account.title.en || '');
    const code = escapeHTML(account.id);
    const status = escapeHTML(statusLabel(account.status, lang));
    const price = escapeHTML(formatPrice(account, getCurrency(), lang));
    const category = getCategory(account);
    const categoryText = category ? window.HimaI18n.t(
      category === 'legendary' ? 'categoryVIP' : category === 'advanced' ? 'categoryMedium' : 'categoryEconomy', lang
    ) : '';
    const metrics = [];

    if (account.level !== null && account.level !== undefined && account.level !== '') {
      metrics.push('<span class="metric-chip"><span>' + escapeHTML(window.HimaI18n.t('level', lang)) + '</span><strong>' + escapeHTML(account.level) + '</strong></span>');
    }
    if (account.mythicCount !== null && account.mythicCount !== undefined && account.mythicCount !== '') {
      metrics.push('<span class="metric-chip"><span>' + escapeHTML(window.HimaI18n.t('mythic', lang)) + '</span><strong>' + escapeHTML(account.mythicCount) + '</strong></span>');
    }
    if (account.collection !== null && account.collection !== undefined && account.collection !== '') {
      metrics.push('<span class="metric-chip"><span>' + escapeHTML(window.HimaI18n.t('collection', lang)) + '</span><strong>' + escapeHTML(account.collection) + '</strong></span>');
    }
    if (account.labCount !== null && account.labCount !== undefined && account.labCount !== '') {
      metrics.push('<span class="metric-chip"><span>' + escapeHTML(window.HimaI18n.t('lab', lang)) + '</span><strong>' + escapeHTML(account.labCount) + '</strong></span>');
    }

    const videoUrl = account.video && account.video.type === 'telegram' ? safeHttpUrl(account.video.src) : '';
    const videoButton = videoUrl
      ? '<a class="button button-secondary button-small" href="' + escapeHTML(videoUrl) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="play-circle" aria-hidden="true"></i><span>' + escapeHTML(window.HimaI18n.t('watchVideo', lang)) + '</span></a>'
      : '';
    const detailsUrl = 'account.html?id=' + encodeURIComponent(account.id);
    const categoryBadge = categoryText
      ? '<span class="category-tag category-' + escapeHTML(category) + '">' + escapeHTML(categoryText) + '</span>'
      : '';
    const priceMarkup = price
      ? '<div class="account-price">' + (categoryText ? '<span>' + escapeHTML(window.HimaI18n.t('categoryLabel', lang)) + ' · ' + escapeHTML(categoryText) + '</span>' : '') + '<strong>' + price + '</strong></div>'
      : '';

    return '<article class="account-card reveal" data-account-id="' + code + '">' +
      '<div class="account-card-top"><span class="account-code">' + code + '</span><span class="status-tag status-' + escapeHTML(account.status) + '">' + status + '</span></div>' +
      '<div class="account-card-heading"><div><h3>' + title + '</h3>' + categoryBadge + '</div><div class="account-emblem" aria-hidden="true"><i data-lucide="shield-check"></i></div></div>' +
      (metrics.length ? '<div class="account-metrics">' + metrics.join('') + '</div>' : '') +
      '<div class="account-card-bottom">' + priceMarkup +
      '<div class="account-card-actions"><a class="button button-primary button-small" href="' + escapeHTML(detailsUrl) + '"><span>' + escapeHTML(window.HimaI18n.t('viewDetails', lang)) + '</span><i data-lucide="arrow-up-left" aria-hidden="true"></i></a>' + videoButton + '<button class="button button-outline button-small favorite-card-button" type="button" data-card-favorite="' + code + '" aria-label="' + escapeHTML(lang === 'ar' ? 'أضف للمفضلة' : 'Add to favorites') + '"><i data-lucide="heart" aria-hidden="true"></i></button></div></div>' +
      '</article>';
  }

  window.HimaUtils = Object.freeze({
    escapeHTML: escapeHTML,
    storageGet: storageGet,
    storageSet: storageSet,
    storageGetJSON: storageGetJSON,
    storageSetJSON: storageSetJSON,
    getLanguage: getLanguage,
    setLanguage: setLanguage,
    getCurrency: getCurrency,
    setCurrency: setCurrency,
    getAccountPrice: getAccountPrice,
    formatPrice: formatPrice,
    getCategory: getCategory,
    validNumber: validNumber,
    statusLabel: statusLabel,
    getAccounts: getAccounts,
    getAccountById: getAccountById,
    safeHttpUrl: safeHttpUrl,
    buildWhatsAppURL: buildWhatsAppURL,
    buildTelegramURL: buildTelegramURL,
    buildAccountMessage: buildAccountMessage,
    getCart: getCart,
    getCompare: getCompare,
    getFavorites: getFavorites,
    getRecent: getRecent,
    addToFavorites: addToFavorites,
    removeFromFavorites: removeFromFavorites,
    addToRecent: addToRecent,
    formatDualPrice: formatDualPrice,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    addToCompare: addToCompare,
    removeFromCompare: removeFromCompare,
    createAccountCard: createAccountCard
  });
})();
