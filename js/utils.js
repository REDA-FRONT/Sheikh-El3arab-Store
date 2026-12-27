(function () {
  'use strict';

  const config = window.SHEIKH_CONFIG;
  const keys = config.STORAGE_KEYS;

  function storageGet(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function getLanguage() {
    const value = storageGet(keys.language, config.DEFAULT_LANGUAGE);
    return value === 'en' ? 'en' : 'ar';
  }

  function setLanguage(value) {
    return storageSet(keys.language, value === 'en' ? 'en' : 'ar');
  }

  function getCurrency() {
    return storageGet(keys.currency, config.DEFAULT_CURRENCY) === 'USD' ? 'USD' : 'EGP';
  }

  function setCurrency(value) {
    return storageSet(keys.currency, value === 'USD' ? 'USD' : 'EGP');
  }

  function escapeHTML(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function validNumber(value) {
    return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));
  }

  function getAccounts() {
    return Array.isArray(window.SHEIKH_ACCOUNTS) ? window.SHEIKH_ACCOUNTS.slice() : [];
  }

  function getAccountById(id) {
    return getAccounts().find(function (account) { return account.id === id; }) || null;
  }

  function getAccountPrice(account, currency) {
    if (!account) return null;
    const target = currency === 'USD' ? 'USD' : 'EGP';
    const sourceValue = target === 'USD' ? account.priceUSD : account.priceEGP;
    const otherValue = target === 'USD' ? account.priceEGP : account.priceUSD;
    if (validNumber(sourceValue)) return Number(sourceValue);
    if (validNumber(otherValue)) {
      return Math.round(target === 'USD' ? Number(otherValue) / config.USD_RATE : Number(otherValue) * config.USD_RATE);
    }
    return null;
  }

  function formatMoney(value, currency, language) {
    if (!validNumber(value)) return '';
    const lang = language || getLanguage();
    const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
      maximumFractionDigits: 0
    }).format(Number(value));
    if (currency === 'USD') return '$' + formatted;
    return lang === 'ar' ? formatted + ' ج.م' : 'EGP ' + formatted;
  }

  function formatPrice(account, currency, language) {
    const target = currency || getCurrency();
    const price = getAccountPrice(account, target);
    return price === null ? '' : formatMoney(price, target, language);
  }

  function formatDualPrice(account, language) {
    const egp = getAccountPrice(account, 'EGP');
    const usd = getAccountPrice(account, 'USD');
    const parts = [];
    if (egp !== null) parts.push(formatMoney(egp, 'EGP', language));
    if (usd !== null) parts.push(formatMoney(usd, 'USD', language));
    return parts.join(' · ');
  }

  function getCategory(account) {
    const price = getAccountPrice(account, 'EGP');
    if (price === null) return null;
    if (price < 20000) return 'economy';
    if (price <= 65000) return 'advanced';
    return 'legendary';
  }

  function getStatusLabel(status, language) {
    const lang = language || getLanguage();
    const labels = {
      available: { ar: 'متاح', en: 'Available' },
      reserved: { ar: 'محجوز', en: 'Reserved' },
      sold: { ar: 'مباع', en: 'Sold' }
    };
    return labels[status] ? labels[status][lang] : '';
  }

  function safeExternalUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value, window.location.href);
      if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
      return url.href;
    } catch (error) {
      return '';
    }
  }

  function buildWhatsAppUrl(message) {
    const text = message || '';
    return 'https://wa.me/' + encodeURIComponent(config.WHATSAPP) + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function buildTelegramUrl(message) {
    const base = 'https://t.me/' + encodeURIComponent(config.TELEGRAM);
    return message ? base + '?text=' + encodeURIComponent(message) : base;
  }

  function getList(key) {
    const value = storageGet(key, []);
    return Array.isArray(value) ? value.filter(function (item) { return typeof item === 'string'; }) : [];
  }

  function getFavorites() { return getList(keys.favorites); }
  function getCart() { return getList(keys.cart); }
  function getCompare() { return getList(keys.compare).slice(0, 3); }
  function getRecent() { return getList(keys.recent).slice(0, 10); }

  function addUnique(key, id, limit) {
    if (!getAccountById(id)) return { ok: false, reason: 'missing' };
    const list = getList(key);
    if (list.includes(id)) return { ok: true, reason: 'exists' };
    if (Number.isFinite(limit) && list.length >= limit) return { ok: false, reason: 'limit' };
    list.push(id);
    return storageSet(key, list) ? { ok: true, reason: 'added' } : { ok: false, reason: 'storage' };
  }

  function removeFromList(key, id) {
    const next = getList(key).filter(function (item) { return item !== id; });
    return storageSet(key, next);
  }

  function addToFavorites(id) { return addUnique(keys.favorites, id); }
  function removeFromFavorites(id) { return removeFromList(keys.favorites, id); }
  function addToCart(id) { return addUnique(keys.cart, id); }
  function removeFromCart(id) { return removeFromList(keys.cart, id); }
  function addToCompare(id) { return addUnique(keys.compare, id, 3); }
  function removeFromCompare(id) { return removeFromList(keys.compare, id); }
  function addToRecent(id) {
    if (!getAccountById(id)) return false;
    const next = [id].concat(getRecent().filter(function (item) { return item !== id; })).slice(0, 10);
    return storageSet(keys.recent, next);
  }

  function contactMessage(account, purpose, language) {
    const lang = language || getLanguage();
    const name = account ? account.id + ' - ' + ((account.title && (account.title[lang] || account.title.ar)) || '') : '';
    const price = account ? formatDualPrice(account, lang) : '';
    if (lang === 'en') return 'Hello Sheikh El3arab Store, I would like to inquire about: ' + name + (price ? '\nListed prices: ' + price : '') + (purpose ? '\nRequest: ' + purpose : '');
    return 'السلام عليكم شيخ العرب ستور، أريد الاستفسار عن: ' + name + (price ? '\nالأسعار المعروضة: ' + price : '') + (purpose ? '\nالطلب: ' + purpose : '');
  }

  window.HimaUtils = Object.freeze({
    storageGet: storageGet,
    storageSet: storageSet,
    getLanguage: getLanguage,
    setLanguage: setLanguage,
    getCurrency: getCurrency,
    setCurrency: setCurrency,
    escapeHTML: escapeHTML,
    validNumber: validNumber,
    getAccounts: getAccounts,
    getAccountById: getAccountById,
    getAccountPrice: getAccountPrice,
    formatMoney: formatMoney,
    formatPrice: formatPrice,
    formatDualPrice: formatDualPrice,
    getCategory: getCategory,
    getStatusLabel: getStatusLabel,
    safeExternalUrl: safeExternalUrl,
    buildWhatsAppUrl: buildWhatsAppUrl,
    buildTelegramUrl: buildTelegramUrl,
    getFavorites: getFavorites,
    getCart: getCart,
    getCompare: getCompare,
    getRecent: getRecent,
    addToFavorites: addToFavorites,
    removeFromFavorites: removeFromFavorites,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    addToCompare: addToCompare,
    removeFromCompare: removeFromCompare,
    addToRecent: addToRecent,
    contactMessage: contactMessage
  });
})();
