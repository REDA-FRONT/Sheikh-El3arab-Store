(function () {
  'use strict';

  const utils = window.HimaUtils;
  const i18n = window.HimaI18n;

  function iconRefresh(scope) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      document.documentElement.classList.add('lucide-ready');
      window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
    }
  }

  function hasPublishedReviews() {
    return Array.isArray(window.HIMA_REVIEWS) && window.HIMA_REVIEWS.some(function (review) {
      if (!review || typeof review.name !== 'string' || !review.name.trim()) return false;
      const text = review.text;
      const hasText = !!(text && ((typeof text.ar === 'string' && text.ar.trim()) || (typeof text.en === 'string' && text.en.trim())));
      return hasText && Number(review.rating) >= 1 && Number(review.rating) <= 5;
    });
  }

  function renderHeader() {
    const host = document.getElementById('site-header');
    if (!host) return;

    const lang = utils.getLanguage();
    const currency = utils.getCurrency();
    const isArabic = lang === 'ar';
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const homeCurrent = currentFile === '' || currentFile === 'index.html';
    const storeCurrent = currentFile === 'store.html' || currentFile === 'account.html';
    const requestCurrent = currentFile === 'request.html';
    const sellCurrent = currentFile === 'sell.html';
    const faqCurrent = currentFile === 'faq.html';
    const reviewsAvailable = hasPublishedReviews();
    const storeName = utils.escapeHTML(isArabic ? window.HIMA_CONFIG.STORE_NAME_AR : window.HIMA_CONFIG.STORE_NAME);
    const compareCount = utils.getCompare().length;
    const cartCount = utils.getCart().length;
    const favoritesCount = utils.getFavorites().length;

    host.innerHTML =
      '<a class="skip-link" href="#main-content">' + utils.escapeHTML(i18n.t('skip', lang)) + '</a>' +
      '<div class="header-shell container">' +
        '<a class="brand" href="index.html" aria-label="' + storeName + '">' +
          '<img src="assets/logo.jpg" alt="SHEIKH EL3ARAB STORE logo" width="48" height="48">' +
          '<span class="brand-copy"><strong>SHEIKH EL3ARAB STORE</strong><small>' + storeName + '</small></span>' +
        '</a>' +
        '<button class="menu-backdrop" type="button" data-menu-backdrop aria-label="' + utils.escapeHTML(isArabic ? 'إغلاق القائمة' : 'Close menu') + '"></button>' +
        '<nav class="primary-nav" id="site-nav" aria-label="' + utils.escapeHTML(isArabic ? 'التنقل الرئيسي' : 'Main navigation') + '">' +
          '<a href="index.html" class="nav-link' + (homeCurrent ? ' is-current' : '') + '">' + utils.escapeHTML(i18n.t('home', lang)) + '</a>' +
          '<a href="store.html" class="nav-link' + (storeCurrent ? ' is-current' : '') + '">' + utils.escapeHTML(i18n.t('store', lang)) + '</a>' +
          '<a href="request.html" class="nav-link' + (requestCurrent ? ' is-current' : '') + '">' + utils.escapeHTML(i18n.t('request', lang)) + '</a>' +
          '<a href="sell.html" class="nav-link' + (sellCurrent ? ' is-current' : '') + '">' + utils.escapeHTML(i18n.t('sell', lang)) + '</a>' +
          '<a href="faq.html" class="nav-link' + (faqCurrent ? ' is-current' : '') + '">' + utils.escapeHTML(i18n.t('faqNav', lang)) + '</a>' +
          (reviewsAvailable ? '<a href="reviews.html" class="nav-link' + (currentFile === 'reviews.html' ? ' is-current' : '') + '">' + utils.escapeHTML(i18n.t('reviews', lang)) + '</a>' : '') +
          '<div class="mobile-nav-tools">' +
            '<button class="tool-button language-toggle" type="button" data-language-toggle><i data-lucide="languages" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('language', lang)) + '</span></button>' +
            '<div class="currency-switch" aria-label="' + utils.escapeHTML(i18n.t('currencyLabel', lang)) + '">' +
              '<button type="button" data-currency="EGP" class="' + (currency === 'EGP' ? 'is-active' : '') + '" aria-pressed="' + (currency === 'EGP') + '">EGP</button>' +
              '<button type="button" data-currency="USD" class="' + (currency === 'USD' ? 'is-active' : '') + '" aria-pressed="' + (currency === 'USD') + '">USD</button>' +
            '</div>' +
          '</div>' +
        '</nav>' +
        '<div class="header-tools">' +
          '<div class="currency-switch desktop-currency" aria-label="' + utils.escapeHTML(i18n.t('currencyLabel', lang)) + '">' +
            '<button type="button" data-currency="EGP" class="' + (currency === 'EGP' ? 'is-active' : '') + '" aria-pressed="' + (currency === 'EGP') + '">EGP</button>' +
            '<button type="button" data-currency="USD" class="' + (currency === 'USD' ? 'is-active' : '') + '" aria-pressed="' + (currency === 'USD') + '">USD</button>' +
          '</div>' +
          '<button class="tool-button language-toggle desktop-language" type="button" data-language-toggle><i data-lucide="languages" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('language', lang)) + '</span></button>' +
          '<a class="header-count-link" href="compare.html" aria-label="' + utils.escapeHTML(i18n.t('compare', lang)) + '"><i data-lucide="scale" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('compare', lang)) + '</span><b data-compare-count>' + compareCount + '</b></a>' +
          '<a class="header-count-link favorite-header-link" href="favorites.html" aria-label="' + utils.escapeHTML(i18n.t('favorites', lang)) + '"><i data-lucide="heart" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('favorites', lang)) + '</span><b data-favorites-count>' + favoritesCount + '</b></a>' +
          '<a class="header-count-link" href="cart.html" aria-label="' + utils.escapeHTML(i18n.t('cart', lang)) + '"><i data-lucide="shopping-bag" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('cart', lang)) + '</span><b data-cart-count>' + cartCount + '</b></a>' +
          '<button class="menu-toggle" type="button" data-menu-toggle aria-controls="site-nav" aria-expanded="false" aria-label="' + utils.escapeHTML(i18n.t('menuOpen', lang)) + '"><i data-lucide="menu" aria-hidden="true"></i><span class="menu-toggle-label">' + utils.escapeHTML(isArabic ? 'القائمة' : 'Menu') + '</span></button>' +
        '</div>' +
      '</div>';

    bindHeaderEvents();
    iconRefresh(host);
  }

  function renderFooter() {
    const host = document.getElementById('site-footer');
    if (!host) return;

    const lang = utils.getLanguage();
    const isArabic = lang === 'ar';
    const reviewsAvailable = hasPublishedReviews();
    const whatsappUrl = utils.buildWhatsAppURL();
    const telegramUrl = utils.buildTelegramURL();

    host.innerHTML =
      '<footer class="footer-main"><div class="container footer-grid">' +
        '<div class="footer-brand-col">' +
          '<a class="brand footer-brand" href="index.html"><img src="assets/logo.jpg" alt="SHEIKH EL3ARAB STORE logo" width="52" height="52"><span class="brand-copy"><strong>SHEIKH EL3ARAB STORE</strong><small>' + utils.escapeHTML(window.HIMA_CONFIG.STORE_NAME_AR) + '</small></span></a>' +
          '<p>' + utils.escapeHTML(i18n.t('footerText', lang)) + '</p>' +
        '</div>' +
        '<div class="footer-links-col"><h2>' + utils.escapeHTML(i18n.t('quickLinks', lang)) + '</h2>' +
          '<a href="index.html">' + utils.escapeHTML(i18n.t('home', lang)) + '</a>' +
          '<a href="store.html">' + utils.escapeHTML(i18n.t('store', lang)) + '</a>' +
          '<a href="request.html">' + utils.escapeHTML(i18n.t('request', lang)) + '</a>' +
          '<a href="sell.html">' + utils.escapeHTML(i18n.t('sell', lang)) + '</a>' +
          '<a href="favorites.html">' + utils.escapeHTML(i18n.t('favorites', lang)) + '</a>' +
          '<a href="faq.html">' + utils.escapeHTML(i18n.t('faqNav', lang)) + '</a>' +
          (reviewsAvailable ? '<a href="reviews.html">' + utils.escapeHTML(i18n.t('reviews', lang)) + '</a>' : '') +
        '</div>' +
        '<div class="footer-contact-col"><h2>' + utils.escapeHTML(i18n.t('contactUs', lang)) + '</h2>' +
          '<a href="' + utils.escapeHTML(whatsappUrl) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('whatsapp', lang)) + '</span></a>' +
          '<a href="' + utils.escapeHTML(telegramUrl) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="send" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('telegram', lang)) + ' · @' + utils.escapeHTML(window.HIMA_CONFIG.TELEGRAM) + '</span></a>' +
        '</div>' +
        '<p class="footer-legal-notice"><strong>' + utils.escapeHTML(i18n.t('footerIndependent', lang)) + '</strong><span>' + utils.escapeHTML(i18n.t('footerDisclaimer', lang)) + '</span></p>' +
      '</div><div class="footer-bottom"><div class="container"><span>© ' + new Date().getFullYear() + ' SHEIKH EL3ARAB STORE</span><span>' + utils.escapeHTML(isArabic ? 'جميع الحقوق محفوظة' : 'All rights reserved') + '</span></div></div></footer>' +
      '<div class="floating-contact" aria-label="' + utils.escapeHTML(i18n.t('contactUs', lang)) + '">' +
        '<a class="floating-contact-link floating-whatsapp" href="' + utils.escapeHTML(whatsappUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + utils.escapeHTML(i18n.t('whatsapp', lang)) + '"><i data-lucide="message-circle" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('whatsapp', lang)) + '</span></a>' +
        '<a class="floating-contact-link floating-telegram" href="' + utils.escapeHTML(telegramUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + utils.escapeHTML(i18n.t('telegram', lang)) + '"><i data-lucide="send" aria-hidden="true"></i><span>' + utils.escapeHTML(i18n.t('telegram', lang)) + '</span></a>' +
      '</div>';
    iconRefresh(host);
  }

  function bindHeaderEvents() {
    const host = document.getElementById('site-header');
    if (!host) return;

    host.querySelectorAll('[data-language-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        utils.setLanguage(utils.getLanguage() === 'ar' ? 'en' : 'ar');
      });
    });

    host.querySelectorAll('[data-currency]').forEach(function (button) {
      button.addEventListener('click', function () {
        utils.setCurrency(button.getAttribute('data-currency'));
      });
    });

    const menuButton = host.querySelector('[data-menu-toggle]');
    const nav = host.querySelector('#site-nav');
    const backdrop = host.querySelector('[data-menu-backdrop]');
    if (menuButton && nav) {
      function closeMenu() {
        nav.classList.remove('is-open');
        if (backdrop) backdrop.classList.remove('is-visible');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', i18n.t('menuOpen', utils.getLanguage()));
        menuButton.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i><span class="menu-toggle-label">' + utils.escapeHTML(utils.getLanguage() === 'ar' ? 'القائمة' : 'Menu') + '</span>';
        iconRefresh(host);
      }
      menuButton.addEventListener('click', function () {
        const open = !nav.classList.contains('is-open');
        if (open) {
          nav.classList.add('is-open');
          if (backdrop) backdrop.classList.add('is-visible');
          menuButton.setAttribute('aria-expanded', 'true');
          menuButton.setAttribute('aria-label', i18n.t('menuClose', utils.getLanguage()));
          menuButton.innerHTML = '<i data-lucide="x" aria-hidden="true"></i><span class="menu-toggle-label">' + utils.escapeHTML(utils.getLanguage() === 'ar' ? 'القائمة' : 'Menu') + '</span>';
          iconRefresh(host);
        } else {
          closeMenu();
        }
      });
      if (backdrop) backdrop.addEventListener('click', closeMenu);
      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });
    }
  }

  function refreshCounts() {
    const compareCount = utils.getCompare().length;
    const cartCount = utils.getCart().length;
    const favoritesCount = utils.getFavorites().length;
    document.querySelectorAll('[data-compare-count]').forEach(function (node) { node.textContent = String(compareCount); });
    document.querySelectorAll('[data-cart-count]').forEach(function (node) { node.textContent = String(cartCount); });
    document.querySelectorAll('[data-favorites-count]').forEach(function (node) { node.textContent = String(favoritesCount); });
  }

  function refresh() {
    renderHeader();
    renderFooter();
    window.HimaI18n.apply(document, utils.getLanguage());
    if (window.HimaHome && typeof window.HimaHome.refresh === 'function') {
      window.HimaHome.refresh();
    }
    if (window.HimaStore && typeof window.HimaStore.refresh === 'function') {
      window.HimaStore.refresh();
    }
    if (window.HimaAccount && typeof window.HimaAccount.refresh === 'function') {
      window.HimaAccount.refresh();
    }
    if (window.HimaCompare && typeof window.HimaCompare.refresh === 'function') {
      window.HimaCompare.refresh();
    }
    if (window.HimaCart && typeof window.HimaCart.refresh === 'function') {
      window.HimaCart.refresh();
    }
    if (window.HimaForms && typeof window.HimaForms.refresh === 'function') {
      window.HimaForms.refresh();
    }
    if (window.HimaReviews && typeof window.HimaReviews.refresh === 'function') {
      window.HimaReviews.refresh();
    }
    if (window.HimaFavorites && typeof window.HimaFavorites.refresh === 'function') {
      window.HimaFavorites.refresh();
    }
  }

  function init() {
    refresh();
  }

  window.HimaLayout = Object.freeze({ init: init, refresh: refresh, refreshCounts: refreshCounts, icons: iconRefresh });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
