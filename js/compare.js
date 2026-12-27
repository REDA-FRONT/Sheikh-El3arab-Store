(function () {
  'use strict';

  const utils = window.HimaUtils;
  const copy = {
    ar: {
      title: 'مقارنة الحسابات', intro: 'راجع المواصفات والأسعار جنبًا إلى جنب.', count: 'من 3 حسابات',
      emptyTitle: 'لم تضف حسابات للمقارنة بعد', emptyText: 'أضف الحسابات التي تريد مقارنتها من المتجر أو صفحة الحساب.', browse: 'تصفح الحسابات',
      remove: 'إزالة', view: 'تفاصيل الحساب', addCart: 'أضف للسلة', status: 'الحالة', priceEGP: 'السعر بالجنيه', priceUSD: 'السعر بالدولار',
      level: 'اللفل', mythics: 'الميثك', collection: 'المجموعات', lab: 'المختبر', link: 'الربط', description: 'الوصف', unavailable: 'غير متاح',
      available: 'متاح', reserved: 'محجوز', sold: 'مباع', added: 'تمت الإضافة للسلة', exists: 'الحساب موجود بالفعل في السلة',
      limit: 'يمكن مقارنة 3 حسابات كحد أقصى.',
      specs: 'مقارنة المواصفات',
      levelMissing: 'غير مذكور',
      cartError: 'تعذر إضافة الحساب إلى السلة.'
    },
    en: {
      title: 'Compare accounts', intro: 'Review account details and prices side by side.', count: 'of 3 accounts',
      emptyTitle: 'No accounts selected for comparison', emptyText: 'Add accounts to compare from the store or an account page.', browse: 'Browse accounts',
      remove: 'Remove', view: 'Account details', addCart: 'Add to cart', status: 'Status', priceEGP: 'Price in EGP', priceUSD: 'Price in USD',
      level: 'Level', mythics: 'Mythics', collection: 'Collection', lab: 'Lab', link: 'Linked to', description: 'Description', unavailable: 'Not listed',
      available: 'Available', reserved: 'Reserved', sold: 'Sold', added: 'Added to cart', exists: 'This account is already in your cart',
      limit: 'You can compare up to 3 accounts.',
      specs: 'Specifications comparison',
      levelMissing: 'Not listed',
      cartError: 'Could not add this account to the cart.'
    }
  };

  function lang() { return utils.getLanguage(); }
  function t(key) { return copy[lang()][key] || copy.ar[key] || key; }
  function esc(value) { return utils.escapeHTML(value); }
  function statusText(status) { return status === 'reserved' ? t('reserved') : status === 'sold' ? t('sold') : t('available'); }

  function metricValue(value) {
    return value === null || value === undefined || value === '' ? '' : String(value);
  }

  function render() {
    const root = document.getElementById('compare-root');
    if (!root) return;
    const accounts = utils.getCompare().map(utils.getAccountById).filter(Boolean).slice(0, 3);
    const count = document.getElementById('compare-count');
    if (count) count.textContent = String(accounts.length);
    const title = document.querySelector('[data-page-title]');
    const intro = document.querySelector('[data-page-intro]');
    const countLabel = document.querySelector('[data-compare-count-label]');
    if (title) title.textContent = t('title');
    if (intro) intro.textContent = t('intro');
    if (countLabel) countLabel.textContent = t('count');
    document.title = t('title') + ' | SHEIKH EL3ARAB STORE';
    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (metaDescription) metaDescription.setAttribute('content', t('intro'));
    if (ogTitle) ogTitle.setAttribute('content', t('title') + ' | SHEIKH EL3ARAB STORE');
    if (ogDescription) ogDescription.setAttribute('content', t('intro'));

    if (!accounts.length) {
      root.innerHTML = '<div class="empty-state commerce-empty"><span class="empty-state-icon"><i data-lucide="scale" aria-hidden="true"></i></span><h2>' + esc(t('emptyTitle')) + '</h2><p>' + esc(t('emptyText')) + '</p><a class="button button-primary" href="store.html">' + esc(t('browse')) + '</a></div>';
      if (window.HimaLayout) window.HimaLayout.icons(root);
      return;
    }

    const fields = [
      { key: 'status', label: t('status'), get: function (a) { return statusText(a.status); } },
      { key: 'egp', label: t('priceEGP'), get: function (a) { return utils.formatPrice(a, 'EGP', lang()); } },
      { key: 'usd', label: t('priceUSD'), get: function (a) { return utils.formatPrice(a, 'USD', lang()); } },
      { key: 'level', label: t('level'), get: function (a) { return metricValue(a.level); } },
      { key: 'mythics', label: t('mythics'), get: function (a) { return metricValue(a.mythicCount); } },
      { key: 'collection', label: t('collection'), get: function (a) { return metricValue(a.collection); } },
      { key: 'lab', label: t('lab'), get: function (a) { return metricValue(a.labCount); } },
      { key: 'link', label: t('link'), get: function (a) { return metricValue(a.link && (a.link[lang()] || a.link.ar || a.link.en)); } }
    ];

    root.innerHTML = '<div class="compare-toolbar"><h2>' + esc(t('specs')) + '</h2><span class="compare-limit-note">' + accounts.length + ' / 3</span></div>' +
      '<div class="compare-grid">' + accounts.map(function (account) {
        const titleText = account.title && (account.title[lang()] || account.title.ar || account.title.en) || account.id;
        const desc = account.description && (account.description[lang()] || account.description.ar || account.description.en) || '';
        const rows = fields.map(function (field) {
          const value = field.get(account);
          if (value === null || value === undefined || value === '') return '';
          return '<div class="compare-spec-row"><span>' + esc(field.label) + '</span><strong>' + esc(value) + '</strong></div>';
        }).filter(Boolean).join('');
        const featureRows = desc ? '<div class="compare-description"><span>' + esc(t('description')) + '</span><p>' + esc(desc) + '</p></div>' : '';
        const available = account.status === 'available';
        return '<article class="compare-card" data-compare-card="' + esc(account.id) + '">' +
          '<div class="compare-card-head"><span class="account-code">' + esc(account.id) + '</span><button class="icon-only compare-remove" type="button" data-compare-remove="' + esc(account.id) + '" aria-label="' + esc(t('remove')) + '"><i data-lucide="x" aria-hidden="true"></i></button></div>' +
          '<h3>' + esc(titleText) + '</h3>' +
          '<div class="compare-specs">' + rows + '</div>' + featureRows +
          '<div class="compare-card-actions"><a class="button button-outline button-small" href="account.html?id=' + encodeURIComponent(account.id) + '">' + esc(t('view')) + '</a>' +
          '<button class="button button-primary button-small" type="button" data-compare-cart="' + esc(account.id) + '"' + (available ? '' : ' disabled') + '>' + esc(t('addCart')) + '</button></div>' +
          '</article>';
      }).join('') + '</div>';
    if (window.HimaLayout) window.HimaLayout.icons(root);
  }

  function toast(message) {
    let node = document.getElementById('commerce-toast');
    if (!node) {
      node = document.createElement('div');
      node.id = 'commerce-toast';
      node.className = 'toast-message';
      node.setAttribute('role', 'status');
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.hidden = false;
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(function () { node.hidden = true; }, 2400);
  }

  function bind() {
    const root = document.getElementById('compare-root');
    if (!root || root.dataset.bound === 'true') return;
    root.dataset.bound = 'true';
    root.addEventListener('click', function (event) {
      const remove = event.target.closest('[data-compare-remove]');
      const addCart = event.target.closest('[data-compare-cart]');
      if (remove) {
        utils.removeFromCompare(remove.getAttribute('data-compare-remove'));
        render();
        if (window.HimaLayout) window.HimaLayout.refreshCounts();
      }
      if (addCart) {
        const id = addCart.getAttribute('data-compare-cart');
        const existed = utils.getCart().includes(id);
        const success = utils.addToCart(id);
        toast(!success ? t('cartError') : existed ? t('exists') : t('added'));
        if (window.HimaLayout) window.HimaLayout.refreshCounts();
      }
    });
  }

  function init() { bind(); render(); }
  function refresh() { render(); }
  window.HimaCompare = Object.freeze({ init: init, refresh: refresh });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
