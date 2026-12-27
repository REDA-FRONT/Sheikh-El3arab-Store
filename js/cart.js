(function () {
  'use strict';

  const utils = window.HimaUtils;
  const copy = {
    ar: {
      title: 'سلة الحسابات', intro: 'راجع اختياراتك والأسعار قبل إرسال الطلب.', count: 'حسابات في السلة',
      emptyTitle: 'سلتك فارغة حاليًا', emptyText: 'أضف الحسابات التي تناسبك من المتجر لتظهر هنا.', browse: 'تصفح الحسابات',
      remove: 'حذف', view: 'التفاصيل', priceEGP: 'السعر بالجنيه', priceUSD: 'السعر بالدولار', total: 'الإجمالي',
      subtotalEGP: 'إجمالي الجنيه المصري', subtotalUSD: 'إجمالي الدولار الأمريكي', checkout: 'متابعة لإرسال الطلب',
      available: 'متاح', reserved: 'محجوز', sold: 'مباع', unavailable: 'غير متاح', unavailableNote: 'بعض الحسابات لم تعد متاحة للطلب. يمكنك حذفها من السلة.',
      removed: 'تم حذف الحساب من السلة',
      noPrice: '—'
    },
    en: {
      title: 'Your cart', intro: 'Review your selected accounts and prices before sending your inquiry.', count: 'accounts in cart',
      emptyTitle: 'Your cart is empty', emptyText: 'Add accounts from the store and they will appear here.', browse: 'Browse accounts',
      remove: 'Remove', view: 'Details', priceEGP: 'Price in EGP', priceUSD: 'Price in USD', total: 'Total',
      subtotalEGP: 'Total in Egyptian pounds', subtotalUSD: 'Total in US dollars', checkout: 'Continue to send request',
      available: 'Available', reserved: 'Reserved', sold: 'Sold', unavailable: 'Not available', unavailableNote: 'Some accounts are no longer available. You can remove them from the cart.',
      removed: 'Account removed from cart',
      noPrice: '—'
    }
  };

  function lang() { return utils.getLanguage(); }
  function t(key) { return copy[lang()][key] || copy.ar[key] || key; }
  function esc(value) { return utils.escapeHTML(value); }
  function statusText(status) { return status === 'reserved' ? t('reserved') : status === 'sold' ? t('sold') : t('available'); }

  function formatTotal(amount, currency) {
    if (!amount) amount = 0;
    try {
      return new Intl.NumberFormat(lang() === 'ar' ? 'ar-EG' : 'en-US', {
        style: 'currency', currency: currency, maximumFractionDigits: 0, minimumFractionDigits: 0
      }).format(amount);
    } catch (error) { return Math.round(amount) + ' ' + currency; }
  }

  function render() {
    const root = document.getElementById('cart-root');
    if (!root) return;
    const cartIds = utils.getCart();
    const accounts = cartIds.map(utils.getAccountById).filter(Boolean);
    const count = document.getElementById('cart-count');
    if (count) count.textContent = String(accounts.length);
    const title = document.querySelector('[data-page-title]');
    const intro = document.querySelector('[data-page-intro]');
    const countLabel = document.querySelector('[data-cart-count-label]');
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
      root.innerHTML = '<div class="empty-state commerce-empty"><span class="empty-state-icon"><i data-lucide="shopping-bag" aria-hidden="true"></i></span><h2>' + esc(t('emptyTitle')) + '</h2><p>' + esc(t('emptyText')) + '</p><a class="button button-primary" href="store.html">' + esc(t('browse')) + '</a></div>';
      if (window.HimaLayout) window.HimaLayout.icons(root);
      return;
    }

    let totalEGP = 0;
    let totalUSD = 0;
    let hasEGP = false;
    let hasUSD = false;
    let unavailable = false;
    const cards = accounts.map(function (account) {
      const priceEGP = utils.getAccountPrice(account, 'EGP');
      const priceUSD = utils.getAccountPrice(account, 'USD');
      if (priceEGP !== null) { totalEGP += priceEGP; hasEGP = true; }
      if (priceUSD !== null) { totalUSD += priceUSD; hasUSD = true; }
      if (account.status !== 'available') unavailable = true;
      const name = account.title && (account.title[lang()] || account.title.ar || account.title.en) || account.id;
      const available = account.status === 'available';
      const priceEGPText = utils.formatPrice(account, 'EGP', lang());
      const priceUSDText = utils.formatPrice(account, 'USD', lang());
      const priceMarkup = (priceEGPText ? '<span>' + esc(t('priceEGP')) + ': <strong>' + esc(priceEGPText) + '</strong></span>' : '') +
        (priceUSDText ? '<span>' + esc(t('priceUSD')) + ': <strong>' + esc(priceUSDText) + '</strong></span>' : '');
      return '<article class="cart-item" data-cart-item="' + esc(account.id) + '">' +
        '<div class="cart-item-top"><span class="account-code">' + esc(account.id) + '</span><span class="status-tag status-' + esc(account.status) + '">' + esc(statusText(account.status)) + '</span></div>' +
        '<div class="cart-item-body"><div><h2>' + esc(name) + '</h2>' + (priceMarkup ? '<div class="cart-item-prices">' + priceMarkup + '</div>' : '') + '</div>' +
        '<div class="cart-item-actions"><a class="button button-outline button-small" href="account.html?id=' + encodeURIComponent(account.id) + '">' + esc(t('view')) + '</a><button class="button button-ghost-danger button-small" type="button" data-cart-remove="' + esc(account.id) + '"><i data-lucide="trash-2" aria-hidden="true"></i><span>' + esc(t('remove')) + '</span></button></div></div>' +
        (!available ? '<p class="cart-unavailable-note">' + esc(t('unavailable')) + '</p>' : '') +
        '</article>';
    }).join('');

    const totalMarkup = (hasEGP ? '<div class="cart-total-line"><span>' + esc(t('subtotalEGP')) + '</span><strong>' + esc(formatTotal(totalEGP, 'EGP')) + '</strong></div>' : '') +
      (hasUSD ? '<div class="cart-total-line"><span>' + esc(t('subtotalUSD')) + '</span><strong>' + esc(formatTotal(totalUSD, 'USD')) + '</strong></div>' : '');
    root.innerHTML = '<div class="cart-layout"><div class="cart-items-list">' + cards + '</div>' +
      '<aside class="cart-summary"><span class="section-kicker">SHEIKH EL3ARAB STORE</span><h2>' + esc(t('total')) + '</h2>' + totalMarkup +
      (unavailable ? '<p class="form-notice form-notice-warning">' + esc(t('unavailableNote')) + '</p>' : '') +
      '<a class="button button-primary button-wide" href="order.html">' + esc(t('checkout')) + '<i data-lucide="arrow-left" aria-hidden="true"></i></a></aside></div>';
    if (window.HimaLayout) window.HimaLayout.icons(root);
  }

  function bind() {
    const root = document.getElementById('cart-root');
    if (!root || root.dataset.bound === 'true') return;
    root.dataset.bound = 'true';
    root.addEventListener('click', function (event) {
      const remove = event.target.closest('[data-cart-remove]');
      if (!remove) return;
      utils.removeFromCart(remove.getAttribute('data-cart-remove'));
      render();
      if (window.HimaLayout) window.HimaLayout.refreshCounts();
    });
  }

  function init() { bind(); render(); }
  function refresh() { render(); }
  window.HimaCart = Object.freeze({ init: init, refresh: refresh });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
