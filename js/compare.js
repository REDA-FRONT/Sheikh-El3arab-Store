(function () {
  'use strict';
  const utils = window.HimaUtils;
  const copy = {
    ar: {
      title: 'مقارنة الحسابات', intro: 'قارن المواصفات والأسعار جنبًا إلى جنب قبل التواصل.', count: 'حسابات في المقارنة', empty: 'لم تضف حسابات للمقارنة بعد.', browse: 'تصفح الحسابات', onlyDiff: 'إظهار الاختلافات فقط', share: 'مشاركة رابط المقارنة', copied: 'تم نسخ رابط المقارنة.', removed: 'تم حذف الحساب من المقارنة.', addCart: 'أضف للسلة', details: 'التفاصيل', remove: 'إزالة', clear: 'مسح المقارنة', max: 'يمكن مقارنة 3 حسابات كحد أقصى.', name: 'الحساب', priceEGP: 'السعر بالجنيه', priceUSD: 'السعر بالدولار', level: 'اللفل', mythic: 'الميثك', collection: 'المجموعات', lab: 'المختبر', per100EGP: 'السعر لكل 100 ميثك (جنيه)', per100USD: 'السعر لكل 100 ميثك (دولار)', notListed: 'غير مذكور', available: 'متاح', reserved: 'محجوز', sold: 'مباع', linking: 'طريقة الربط', status: 'الحالة', added: 'تمت إضافة الحساب للسلة.', exists: 'الحساب موجود بالفعل في السلة.'
    },
    en: {
      title: 'Compare accounts', intro: 'Compare specifications and prices side by side before contacting the store.', count: 'accounts in comparison', empty: 'You have not added any accounts to comparison yet.', browse: 'Browse accounts', onlyDiff: 'Show differences only', share: 'Share comparison link', copied: 'Comparison link copied.', removed: 'Account removed from comparison.', addCart: 'Add to cart', details: 'Details', remove: 'Remove', clear: 'Clear comparison', max: 'You can compare up to 3 accounts.', name: 'Account', priceEGP: 'Price in EGP', priceUSD: 'Price in USD', level: 'Level', mythic: 'Mythics', collection: 'Collection', lab: 'Lab', per100EGP: 'Price per 100 Mythics (EGP)', per100USD: 'Price per 100 Mythics (USD)', notListed: 'Not listed', available: 'Available', reserved: 'Reserved', sold: 'Sold', linking: 'Linking method', status: 'Status', added: 'Account added to cart.', exists: 'Account is already in the cart.'
    }
  };
  const fields = [
    { key: 'priceEGP', label: 'priceEGP', source: 'price', currency: 'EGP', lower: true },
    { key: 'priceUSD', label: 'priceUSD', source: 'price', currency: 'USD', lower: true },
    { key: 'level', label: 'level', source: 'level' },
    { key: 'mythicCount', label: 'mythic', source: 'mythicCount' },
    { key: 'collection', label: 'collection', source: 'collection' },
    { key: 'labCount', label: 'lab', source: 'labCount' },
    { key: 'per100EGP', label: 'per100EGP', source: 'per100', currency: 'EGP', lower: true },
    { key: 'per100USD', label: 'per100USD', source: 'per100', currency: 'USD', lower: true },
    { key: 'status', label: 'status', source: 'status', text: true },
    { key: 'link', label: 'linking', source: 'link', text: true }
  ];
  function lang() { return utils.getLanguage(); }
  function t(key) { return copy[lang()][key] || copy.ar[key] || key; }
  function esc(value) { return utils.escapeHTML(value); }
  function selected() { return utils.getCompare().map(utils.getAccountById).filter(Boolean); }
  function valueFor(account, field) {
    if (field.source === 'price') return utils.getAccountPrice(account, field.currency);
    if (field.source === 'per100') {
      const price = utils.getAccountPrice(account, field.currency);
      return utils.validNumber(account.mythicCount) && Number(account.mythicCount) > 0 && price !== null
        ? Math.round(price / Number(account.mythicCount) * 100) : null;
    }
    if (field.source === 'status') return account.status || null;
    if (field.source === 'link') {
      if (account.link === null || account.link === undefined || account.link === '') return null;
      if (typeof account.link === 'object') return account.link[lang()] || account.link.ar || account.link.en || null;
      return String(account.link);
    }
    return utils.validNumber(account[field.source]) ? Number(account[field.source]) : null;
  }
  function displayValue(account, field) {
    const value = valueFor(account, field);
    if (value === null) return t('notListed');
    if (field.source === 'status') return t(value) || t('notListed');
    if (field.text) return String(value);
    if (field.currency) return utils.formatMoney(value, field.currency, lang());
    return new Intl.NumberFormat(lang() === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 1 }).format(value);
  }
  function differs(accounts, field) {
    if (accounts.length < 2) return false;
    const values = accounts.map(function (account) { return valueFor(account, field); });
    return values.some(function (value) { return value !== values[0]; });
  }
  function bestValues(accounts, field) {
    if (field.text) return accounts.map(function () { return false; });
    const values = accounts.map(function (account) { return valueFor(account, field); }).filter(function (value) { return value !== null; });
    if (!values.length) return [];
    const best = field.lower ? Math.min.apply(null, values) : Math.max.apply(null, values);
    return accounts.map(function (account) { return valueFor(account, field) === best; });
  }
  function titleOf(account) {
    const title = account.title || {};
    return title[lang()] || title.ar || title.en || account.id;
  }
  function writeShareUrl() {
    const ids = utils.getCompare();
    const url = new URL(window.location.href);
    if (ids.length) url.searchParams.set('ids', ids.join(','));
    else url.searchParams.delete('ids');
    return url.href;
  }
  function loadSharedIds() {
    const params = new URLSearchParams(window.location.search);
    const ids = params.get('ids');
    if (ids === null) return;
    const valid = ids.split(',').filter(function (id, index, all) {
      return all.indexOf(id) === index && !!utils.getAccountById(id);
    }).slice(0, 3);
    utils.storageSet(window.SHEIKH_CONFIG.STORAGE_KEYS.compare, valid);
  }
  function share() {
    const url = writeShareUrl();
    const fallback = function () {
      const input = document.createElement('textarea'); input.value = url; input.setAttribute('readonly', '');
      input.style.position = 'fixed'; input.style.opacity = '0'; document.body.appendChild(input); input.select();
      const ok = document.execCommand('copy'); input.remove(); return ok;
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast(t('copied')); }).catch(function () { if (fallback()) toast(t('copied')); });
    } else if (fallback()) toast(t('copied'));
  }
  function render() {
    const root = document.getElementById('compare-root');
    if (!root) return;
    const accounts = selected();
    const onlyDiff = document.getElementById('compare-only-diff');
    const diffOnly = !!(onlyDiff && onlyDiff.checked);
    const rows = fields.filter(function (field) { return !diffOnly || differs(accounts, field); });
    if (!accounts.length) {
      root.innerHTML = '<div class="empty-panel"><span class="empty-mark">⇄</span><h2>' + esc(t('empty')) + '</h2><a class="button button-gold" href="store.html">' + esc(t('browse')) + '</a></div>';
      return;
    }
    const header = '<div class="compare-account-heads" style="--compare-count:' + accounts.length + '">' + accounts.map(function (account) {
      return '<article class="compare-account-head"><span class="account-id">' + esc(account.id) + '</span><h2>' + esc(titleOf(account)) + '</h2><div class="compare-head-actions"><a class="button button-outline button-small" href="account.html?id=' + encodeURIComponent(account.id) + '">' + esc(t('details')) + '</a><button class="button button-danger-soft button-small" type="button" data-remove-compare="' + esc(account.id) + '">' + esc(t('remove')) + '</button></div></article>';
    }).join('') + '</div>';
    const table = rows.map(function (field) {
      const best = bestValues(accounts, field);
      const cells = accounts.map(function (account, index) {
        const value = displayValue(account, field);
        return '<div class="compare-value' + (best[index] && value !== t('notListed') ? ' is-best' : '') + '">' + esc(value) + '</div>';
      }).join('');
      return '<section class="compare-row" style="--compare-count:' + accounts.length + '"><h3>' + esc(t(field.label)) + '</h3><div class="compare-values">' + cells + '</div></section>';
    }).join('');
    root.innerHTML = '<div class="compare-toolbar"><strong>' + esc(accounts.length + ' ' + t('count')) + '</strong><label class="compare-diff-toggle"><input id="compare-only-diff" type="checkbox"' + (diffOnly ? ' checked' : '') + '><span>' + esc(t('onlyDiff')) + '</span></label></div>' + header + '<div class="compare-matrix">' + (table || '<p class="form-hint">' + esc(t('onlyDiff')) + '</p>') + '</div>' +
      '<div class="compare-footer-actions"><button class="button button-gold" type="button" id="compare-share"><i data-lucide="share-2"></i><span>' + esc(t('share')) + '</span></button><button class="button button-danger-soft" type="button" id="compare-clear">' + esc(t('clear')) + '</button></div>';
    const toggle = document.getElementById('compare-only-diff');
    if (toggle) toggle.addEventListener('change', render);
    const shareButton = document.getElementById('compare-share');
    if (shareButton) shareButton.addEventListener('click', share);
    const clearButton = document.getElementById('compare-clear');
    if (clearButton) clearButton.addEventListener('click', function () { utils.storageSet(window.SHEIKH_CONFIG.STORAGE_KEYS.compare, []); history.replaceState({}, '', window.location.pathname); refreshCounts(); render(); });
    if (window.HimaLayout) window.HimaLayout.icons(root);
  }
  function refreshCounts() { if (window.HimaLayout) window.HimaLayout.refreshCounts(); }
  function toast(message) {
    let node = document.getElementById('part3-toast');
    if (!node) { node = document.createElement('div'); node.id = 'part3-toast'; node.className = 'store-toast'; document.body.appendChild(node); }
    node.textContent = message; node.classList.add('is-visible'); window.clearTimeout(node._timer); node._timer = window.setTimeout(function () { node.classList.remove('is-visible'); }, 2300);
  }
  function bind() {
    const root = document.getElementById('compare-root');
    if (!root) return;
    root.addEventListener('click', function (event) {
      const remove = event.target.closest('[data-remove-compare]');
      if (!remove) return;
      utils.removeFromCompare(remove.getAttribute('data-remove-compare'));
      history.replaceState({}, '', writeShareUrl()); refreshCounts(); render(); toast(t('removed'));
    });
  }
  function init() { if (!document.getElementById('compare-root')) return; loadSharedIds(); bind(); render(); refreshCounts(); }
  function refresh() { if (!document.getElementById('compare-root')) return; render(); refreshCounts(); }
  window.HimaCompare = Object.freeze({ init: init, refresh: refresh });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
