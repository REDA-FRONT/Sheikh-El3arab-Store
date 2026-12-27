(function () {
  'use strict';
  const utils = window.HimaUtils;
  const i18n = window.HimaI18n;

  function render() {
    const root = document.getElementById('reviews-root');
    if (!root) return;
    const reviews = (Array.isArray(window.HIMA_REVIEWS) ? window.HIMA_REVIEWS : []).filter(function (review) {
      return !!(review && typeof review.name === 'string' && review.name.trim() && review.text &&
        ((typeof review.text.ar === 'string' && review.text.ar.trim()) || (typeof review.text.en === 'string' && review.text.en.trim())) &&
        Number(review.rating) >= 1 && Number(review.rating) <= 5);
    });
    const robots = document.querySelector('meta[name="robots"]');
    if (!reviews.length) {
      root.hidden = true;
      root.innerHTML = '';
      if (robots) robots.setAttribute('content', 'noindex, follow');
      return;
    }
    const lang = utils.getLanguage();
    root.hidden = false;
    if (robots) robots.setAttribute('content', 'index, follow');
    root.innerHTML = '<div class="container"><div class="page-hero-inner"><div><span class="section-kicker">' + utils.escapeHTML(i18n.t('reviewPageEyebrow', lang)) + '</span><h1>' + utils.escapeHTML(i18n.t('reviewPageTitle', lang)) + '</h1><p>' + utils.escapeHTML(i18n.t('reviewPageIntro', lang)) + '</p></div></div><div class="review-grid">' + reviews.map(function (review) {
      const rating = Math.max(1, Math.min(5, Number(review.rating) || 0));
      const name = utils.escapeHTML(review.name || '');
      const date = utils.escapeHTML(review.date || '');
      const body = utils.escapeHTML((review.text && (review.text[lang] || review.text.ar || review.text.en)) || '');
      if (!name || !body || !rating) return '';
      return '<article class="review-card"><div class="review-stars" aria-label="' + rating + ' / 5">' + '★'.repeat(rating) + '</div><p>' + body + '</p><div class="review-meta"><strong>' + name + '</strong>' + (date ? '<time>' + date + '</time>' : '') + '</div></article>';
    }).join('') + '</div></div>';
    if (window.HimaLayout) window.HimaLayout.icons(root);
  }

  window.HimaReviews = Object.freeze({ refresh: render });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, { once: true });
  else render();
})();
