(function () {
  'use strict';

  const utils = window.HimaUtils;
  const i18n = window.HimaI18n;
  let resizeListenerBound = false;

  function refreshIcons(scope) {
    const host = scope || document;
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
      document.body.classList.add('lucide-ready');
    }
  }

  function renderHeader() {
    const host = document.getElementById('site-header');
    if (!host) return;
    const lang = utils.getLanguage();
    const currency = utils.getCurrency();
    const esc = utils.escapeHTML;
    const storeLabel = lang === 'ar' ? window.SHEIKH_CONFIG.STORE_NAME_AR : window.SHEIKH_CONFIG.STORE_NAME;
    host.innerHTML = `
      <div class="header-wrap">
        <div class="container header-inner">
          <a class="brand" href="index.html" aria-label="${esc(storeLabel)}">
            <img class="brand-emblem" src="assets/logo-emblem.png" alt="" onerror="this.hidden=true">
            <span class="brand-copy"><strong>${esc(storeLabel)}</strong><small>${esc(window.SHEIKH_CONFIG.TAGLINE)}</small></span>
          </a>
          <nav class="main-nav" id="main-nav" aria-label="${esc(lang === 'ar' ? 'القائمة الرئيسية' : 'Main navigation')}">
            <a href="index.html" class="nav-link">${esc(i18n.t('home', lang))}</a>
            <a href="store.html" class="nav-link">${esc(i18n.t('store', lang))}</a>
            <a href="request.html" class="nav-link">${esc(i18n.t('request', lang))}</a>
            <a href="sell.html" class="nav-link">${esc(i18n.t('sell', lang))}</a>
            <a href="faq.html" class="nav-link">${esc(i18n.t('faq', lang))}</a>
          </nav>
          <div class="header-tools">
            <div class="currency-toggle" role="group" aria-label="Currency">
              <button type="button" data-currency="EGP" class="${currency === 'EGP' ? 'active' : ''}">EGP</button>
              <button type="button" data-currency="USD" class="${currency === 'USD' ? 'active' : ''}">USD</button>
            </div>
            <button type="button" class="language-toggle" data-language-toggle>${esc(i18n.t('language', lang))}</button>
            <a class="header-count" href="compare.html" aria-label="${esc(i18n.t('compare', lang))}"><i data-lucide="columns-3" aria-hidden="true"></i><span class="count-label">${esc(i18n.t('compare', lang))}</span><b data-compare-count>0</b></a>
            <a class="header-count" href="favorites.html" aria-label="${esc(i18n.t('favorites', lang))}"><i data-lucide="heart" aria-hidden="true"></i><span class="count-label">${esc(i18n.t('favorites', lang))}</span><b data-favorite-count>0</b></a>
            <a class="header-count" href="cart.html" aria-label="${esc(i18n.t('cart', lang))}"><i data-lucide="shopping-bag" aria-hidden="true"></i><span class="count-label">${esc(i18n.t('cart', lang))}</span><b data-cart-count>0</b></a>
            <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" data-menu-toggle><i data-lucide="menu" aria-hidden="true"></i><span>${esc(lang === 'ar' ? 'القائمة' : 'Menu')}</span></button>
          </div>
        </div>
        <button class="nav-backdrop" type="button" aria-label="${esc(lang === 'ar' ? 'إغلاق القائمة' : 'Close menu')}" data-menu-backdrop hidden></button>
      </div>`;
    bindHeader();
    refreshIcons(host);
  }

  function bindHeader() {
    const host = document.getElementById('site-header');
    if (!host) return;
    host.querySelectorAll('[data-language-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        utils.setLanguage(utils.getLanguage() === 'ar' ? 'en' : 'ar');
        refresh();
      });
    });
    host.querySelectorAll('[data-currency]').forEach(function (button) {
      button.addEventListener('click', function () {
        const previousCurrency = utils.getCurrency();
        const nextCurrency = button.getAttribute('data-currency');
        if (previousCurrency !== nextCurrency) {
          ['recommend-budget', 'request-budget', 'sell-price'].forEach(function (id) {
            const input = document.getElementById(id);
            if (!input || !String(input.value || '').trim()) return;
            const amount = Number(input.value);
            if (Number.isFinite(amount)) input.value = String(Math.round(nextCurrency === 'USD' ? amount / window.SHEIKH_CONFIG.USD_RATE : amount * window.SHEIKH_CONFIG.USD_RATE));
          });
        }
        utils.setCurrency(nextCurrency);
        ['recommend-budget-currency', 'request-budget-currency', 'sell-price-currency'].forEach(function (id) {
          const label = document.getElementById(id); if (label) label.textContent = nextCurrency;
        });
        if (window.HimaStore && typeof window.HimaStore.onCurrencyChange === 'function') {
          window.HimaStore.onCurrencyChange(previousCurrency, nextCurrency);
        }
        refresh();
      });
    });
    const menu = host.querySelector('[data-menu-toggle]');
    const nav = host.querySelector('#main-nav');
    const backdrop = host.querySelector('[data-menu-backdrop]');
    function closeMenu() {
      if (!nav || !menu || !backdrop) return;
      nav.classList.remove('is-open');
      backdrop.hidden = true;
      menu.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }
    if (menu && nav && backdrop) {
      menu.addEventListener('click', function () {
        const opening = !nav.classList.contains('is-open');
        nav.classList.toggle('is-open', opening);
        backdrop.hidden = !opening;
        menu.setAttribute('aria-expanded', String(opening));
        document.body.classList.toggle('menu-open', opening);
      });
      backdrop.addEventListener('click', closeMenu);
      nav.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', closeMenu); });
      if (!resizeListenerBound) {
        window.addEventListener('resize', function () {
          if (window.innerWidth > 900) {
            const currentNav = document.getElementById('main-nav');
            const currentMenu = document.querySelector('[data-menu-toggle]');
            const currentBackdrop = document.querySelector('[data-menu-backdrop]');
            if (currentNav) currentNav.classList.remove('is-open');
            if (currentMenu) currentMenu.setAttribute('aria-expanded', 'false');
            if (currentBackdrop) currentBackdrop.hidden = true;
            document.body.classList.remove('menu-open');
          }
        });
        resizeListenerBound = true;
      }
    }
  }

  function renderFooter() {
    const host = document.getElementById('site-footer');
    if (!host) return;
    const lang = utils.getLanguage();
    const esc = utils.escapeHTML;
    const config = window.SHEIKH_CONFIG;
    host.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            <a class="brand footer-brand-link" href="index.html"><img src="assets/logo-emblem.png" alt="" onerror="this.hidden=true"><span class="brand-copy"><strong>${esc(lang === 'ar' ? config.STORE_NAME_AR : config.STORE_NAME)}</strong><small>${esc(config.TAGLINE)}</small></span></a>
            <p>${esc(lang === 'ar' ? 'تصفح الحسابات وراجع المواصفات وتواصل مع المتجر مباشرة.' : 'Browse accounts, review specifications, and contact the store directly.')}</p>
          </div>
          <div class="footer-links">
            <h2>${esc(i18n.t('quickLinks', lang))}</h2>
            <a href="index.html">${esc(i18n.t('home', lang))}</a>
            <a href="store.html">${esc(i18n.t('store', lang))}</a>
            <a href="request.html">${esc(i18n.t('request', lang))}</a>
            <a href="sell.html">${esc(i18n.t('sell', lang))}</a>
            <a href="faq.html">${esc(i18n.t('faq', lang))}</a>
          </div>
          <div class="footer-contact">
            <h2>${esc(i18n.t('contact', lang))}</h2>
            <a href="${esc(utils.buildWhatsAppUrl())}" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle" aria-hidden="true"></i>${esc(i18n.t('whatsapp', lang))}</a>
            <a href="${esc(utils.buildTelegramUrl())}" target="_blank" rel="noopener noreferrer"><i data-lucide="send" aria-hidden="true"></i>${esc(i18n.t('telegram', lang))} · @${esc(config.TELEGRAM)}</a>
          </div>
        </div>
        <div class="container footer-legal" role="note" aria-label="${esc(i18n.t('legalHeading', lang))}">
          <strong>${esc(i18n.t('legalHeading', lang))}</strong>
          <p>${esc(i18n.t('footerIndependent', lang))}</p>
          <p>${esc(i18n.t('footerDisclaimer', lang))}</p>
        </div>
        <div class="footer-bottom"><div class="container"><span>© ${new Date().getFullYear()} ${esc(config.STORE_NAME)}</span><span>${esc(config.TAGLINE)}</span></div></div>
      </footer>
      <div class="floating-contact" aria-label="${esc(i18n.t('contact', lang))}">
        <a class="float-whatsapp" href="${esc(utils.buildWhatsAppUrl())}" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle" aria-hidden="true"></i><span>${esc(i18n.t('whatsapp', lang))}</span></a>
        <a class="float-telegram" href="${esc(utils.buildTelegramUrl())}" target="_blank" rel="noopener noreferrer"><i data-lucide="send" aria-hidden="true"></i><span>${esc(i18n.t('telegram', lang))}</span></a>
      </div>`;
    refreshIcons(host);
  }

  function refreshCounts() {
    document.querySelectorAll('[data-compare-count]').forEach(function (node) { node.textContent = String(utils.getCompare().length); });
    document.querySelectorAll('[data-favorite-count]').forEach(function (node) { node.textContent = String(utils.getFavorites().length); });
    document.querySelectorAll('[data-cart-count]').forEach(function (node) { node.textContent = String(utils.getCart().length); });
  }

  function refresh() {
    document.documentElement.lang = utils.getLanguage();
    document.documentElement.dir = utils.getLanguage() === 'ar' ? 'rtl' : 'ltr';
    renderHeader();
    renderFooter();
    i18n.apply(document, utils.getLanguage());
    if (window.HimaHome && typeof window.HimaHome.refresh === 'function') window.HimaHome.refresh();
    if (window.HimaStore && typeof window.HimaStore.refresh === 'function') window.HimaStore.refresh();
    if (window.HimaAccount && typeof window.HimaAccount.refresh === 'function') window.HimaAccount.refresh();
    if (window.HimaCompare && typeof window.HimaCompare.refresh === 'function') window.HimaCompare.refresh();
    if (window.HimaFavorites && typeof window.HimaFavorites.refresh === 'function') window.HimaFavorites.refresh();
    if (window.HimaCart && typeof window.HimaCart.refresh === 'function') window.HimaCart.refresh();
    if (window.HimaForms && typeof window.HimaForms.refresh === 'function') window.HimaForms.refresh();
    refreshCounts();
  }

  function init() { refresh(); }
  window.HimaLayout = Object.freeze({ init: init, refresh: refresh, refreshCounts: refreshCounts, icons: refreshIcons });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
