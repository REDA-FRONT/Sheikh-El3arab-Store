(function () {
  'use strict';

  const utils = window.HimaUtils;
  const i18n = window.HimaI18n;
  let observer = null;
  let lastRecommendationId = null;
  let lastRecommendationPriority = 'mythicCount';
  let lastMessageKey = null;

  function esc(value) { return utils.escapeHTML(value); }
  function language() { return utils.getLanguage(); }
  function text(key) { return i18n.t(key, language()); }

  function renderAccountCard(account) {
    const lang = language();
    const title = account.title && (account.title[lang] || account.title.ar || account.title.en) || account.id;
    const price = utils.formatPrice(account, utils.getCurrency(), lang);
    const status = utils.getStatusLabel(account.status, lang);
    const category = utils.getCategory(account);
    const metrics = [];
    if (utils.validNumber(account.level)) metrics.push('<span class="metric"><small>' + esc(text('level')) + '</small><b>' + esc(account.level) + '</b></span>');
    if (utils.validNumber(account.mythicCount)) metrics.push('<span class="metric"><small>' + esc(text('mythics')) + '</small><b>' + esc(account.mythicCount) + '</b></span>');
    if (utils.validNumber(account.collection)) metrics.push('<span class="metric"><small>' + esc(text('collection')) + '</small><b>' + esc(account.collection) + '</b></span>');
    if (utils.validNumber(account.labCount)) metrics.push('<span class="metric"><small>' + esc(text('lab')) + '</small><b>' + esc(account.labCount) + '</b></span>');
    const categoryLabel = category ? text(category) : '';
    return '<article class="account-card reveal" data-account-id="' + esc(account.id) + '">' +
      '<div class="account-card-top"><span class="account-id">' + esc(account.id) + '</span><span class="status-pill">' + esc(status) + '</span></div>' +
      '<div class="account-card-title-row"><div><span class="category-badge category-' + esc(category || 'none') + '">' + esc(categoryLabel) + '</span><h3>' + esc(title) + '</h3></div><span class="card-crown" aria-hidden="true"><i data-lucide="crown"></i></span></div>' +
      (metrics.length ? '<div class="account-metrics">' + metrics.join('') + '</div>' : '') +
      '<div class="account-card-bottom"><div class="card-price-label">' + esc(text('priceLabel')) + '</div><strong class="card-price">' + esc(price || text('priceUnavailable')) + '</strong>' +
      '<a class="button button-gold button-small" href="account.html?id=' + encodeURIComponent(account.id) + '"><span>' + esc(text('details')) + '</span><i data-lucide="arrow-up-left" aria-hidden="true"></i></a></div>' +
      '</article>';
  }

  function renderAccounts() {
    const host = document.getElementById('latest-accounts');
    if (!host) return;
    const accounts = utils.getAccounts().sort(function (a, b) {
      const ao = Number.isFinite(Number(a.order)) ? Number(a.order) : Number.MAX_SAFE_INTEGER;
      const bo = Number.isFinite(Number(b.order)) ? Number(b.order) : Number.MAX_SAFE_INTEGER;
      return ao - bo;
    });
    host.innerHTML = accounts.length ? accounts.map(renderAccountCard).join('') : '<p class="empty-note">' + esc(text('noAccounts')) + '</p>';
    if (window.HimaLayout) window.HimaLayout.icons(host);
    observe(host);
  }

  function renderCategoryCounts() {
    const counts = { economy: 0, advanced: 0, legendary: 0 };
    utils.getAccounts().forEach(function (account) {
      const category = utils.getCategory(account);
      if (category && Object.prototype.hasOwnProperty.call(counts, category)) counts[category] += 1;
    });
    Object.keys(counts).forEach(function (key) {
      document.querySelectorAll('[data-category-count="' + key + '"]').forEach(function (node) {
        node.textContent = String(counts[key]) + ' ' + text('accountCount');
      });
    });
  }

  function renderRecommendation(account, priority) {
    const host = document.getElementById('recommendation-result');
    if (!host) return;
    const lang = language();
    const title = account.title && (account.title[lang] || account.title.ar || account.title.en) || account.id;
    const reasonKey = priority === 'mythicCount' ? 'recommendationReasonMythics' : priority === 'labCount' ? 'recommendationReasonLab' : 'recommendationReasonLevel';
    const price = utils.formatPrice(account, utils.getCurrency(), lang);
    host.hidden = false;
    lastRecommendationId = account.id;
    lastRecommendationPriority = priority;
    lastMessageKey = null;
    const placeholder = document.getElementById('recommendation-placeholder');
    if (placeholder) placeholder.hidden = true;
    host.innerHTML = '<div class="recommendation-result-label"><i data-lucide="sparkles" aria-hidden="true"></i><span>' + esc(text('recommendationResult')) + '</span></div>' +
      '<div class="recommendation-result-main"><span class="account-id">' + esc(account.id) + '</span><h3>' + esc(title) + '</h3><p>' + esc(text(reasonKey)) + '</p>' +
      '<div class="recommendation-result-price"><small>' + esc(text('recommendationPrice')) + '</small><strong>' + esc(price || text('priceUnavailable')) + '</strong></div>' +
      '<a class="button button-gold" href="account.html?id=' + encodeURIComponent(account.id) + '">' + esc(text('recommendationView')) + '</a></div>';
    if (window.HimaLayout) window.HimaLayout.icons(host);
  }

  function showRecommendationMessage(messageKey) {
    const host = document.getElementById('recommendation-result');
    if (!host) return;
    host.hidden = false;
    lastRecommendationId = null;
    lastMessageKey = messageKey;
    const placeholder = document.getElementById('recommendation-placeholder');
    if (placeholder) placeholder.hidden = true;
    host.innerHTML = '<p class="recommendation-message">' + esc(text(messageKey)) + '</p>';
  }

  function handleRecommendation() {
    const budgetInput = document.getElementById('recommend-budget');
    const priorityInput = document.getElementById('recommend-priority');
    if (!budgetInput || !priorityInput) return;
    const budget = Number(budgetInput.value);
    if (!budgetInput.value.trim() || !Number.isFinite(budget) || budget <= 0) {
      showRecommendationMessage('recommendationInvalidBudget');
      budgetInput.focus();
      return;
    }
    const currency = utils.getCurrency();
    const priority = priorityInput.value;
    const candidates = utils.getAccounts().filter(function (account) {
      const price = utils.getAccountPrice(account, currency);
      return account.status === 'available' && price !== null && price <= budget;
    });
    if (!candidates.length) {
      showRecommendationMessage('recommendationNoMatch');
      return;
    }
    candidates.sort(function (a, b) {
      const av = utils.validNumber(a[priority]) ? Number(a[priority]) : -Infinity;
      const bv = utils.validNumber(b[priority]) ? Number(b[priority]) : -Infinity;
      if (av !== bv) return bv - av;
      const ap = utils.getAccountPrice(a, currency);
      const bp = utils.getAccountPrice(b, currency);
      if (ap === null && bp !== null) return 1;
      if (bp === null && ap !== null) return -1;
      if (ap !== bp) return ap - bp;
      return Number(a.order || 9999) - Number(b.order || 9999);
    });
    renderRecommendation(candidates[0], priority);
  }

  function observe(root) {
    const elements = (root || document).querySelectorAll('.reveal:not(.is-visible)');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach(function (element) { element.classList.add('is-visible'); });
      return;
    }
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (element) { element.classList.add('is-visible'); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
    }
    elements.forEach(function (element) { observer.observe(element); });
  }

  function updateHeroImageFallback() {
    const image = document.getElementById('hero-logo-image');
    const fallback = document.getElementById('hero-logo-fallback');
    if (!image || !fallback) return;
    image.addEventListener('error', function () {
      image.hidden = true;
      fallback.hidden = false;
    }, { once: true });
    if (image.complete && image.naturalWidth === 0) {
      image.hidden = true;
      fallback.hidden = false;
    }
  }

  function bind() {
    const form = document.getElementById('recommend-form');
    if (form) form.addEventListener('submit', function (event) {
      event.preventDefault();
      handleRecommendation();
    });
  }

  function refresh() {
    i18n.apply(document, language());
    renderAccounts();
    renderCategoryCounts();
    const budgetLabel = document.getElementById('recommend-budget-currency');
    if (budgetLabel) budgetLabel.textContent = utils.getCurrency();
    if (lastRecommendationId) {
      const previous = utils.getAccountById(lastRecommendationId);
      if (previous) renderRecommendation(previous, lastRecommendationPriority);
    } else if (lastMessageKey) {
      showRecommendationMessage(lastMessageKey);
    }
    const imageFallback = document.getElementById('hero-logo-fallback');
    const heroImage = document.getElementById('hero-logo-image');
    if (heroImage && heroImage.hidden && imageFallback) imageFallback.hidden = false;
  }

  function init() {
    updateHeroImageFallback();
    bind();
    refresh();
  }

  window.HimaHome = Object.freeze({ init: init, refresh: refresh, observe: observe });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
