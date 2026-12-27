(function () {
  'use strict';

  const utils = window.HimaUtils;
  const copy = {
    ar: {
      eyebrow: 'اختار حسابك', title: 'متجر الحسابات', intro: 'ابحث بالكود أو المواصفات، واستخدم الفلاتر للوصول للحساب المناسب.', listed: 'حسابات معروضة', searchLabel: 'ابحث عن حساب', searchPlaceholder: 'ابحث بالكود أو المواصفات...',
      filters: 'الفلاتر', sort: 'ترتيب حسب', sortNewest: 'الأحدث', sortPriceAsc: 'السعر: الأقل أولًا', sortPriceDesc: 'السعر: الأعلى أولًا', sortMythic: 'عدد الميثك', sortLevel: 'اللفل', sortLab: 'المختبر: الأعلى أولًا', sortCollection: 'المجموعات: الأعلى أولًا', minimumCollection: 'أقل مجموعات',
      filterTitle: 'تصفية الحسابات', priceRange: 'نطاق السعر (جنيه)', minimum: 'من', maximum: 'إلى', category: 'الفئة', allCategories: 'كل الفئات', economy: 'اقتصادي', medium: 'متقدم', vip: 'أسطوري', minimumLevel: 'أقل لفل', minimumMythics: 'أقل عدد ميثك', minimumLab: 'أقل عدد مختبر', status: 'الحالة', allStatuses: 'كل الحالات', available: 'متاح', reserved: 'محجوز', sold: 'مباع', reset: 'مسح الفلاتر', apply: 'عرض النتائج', clearSearch: 'مسح البحث',
      allResults: 'كل الحسابات', resultsCount: 'نتيجة', results: 'نتيجة', emptyTitle: 'مفيش نتائج مطابقة', emptyText: 'جرّب تغيّر كلمات البحث أو توسّع نطاق الفلاتر.', view: 'التفاصيل', addCart: 'أضف للسلة', compare: 'قارن', cartAdded: 'تمت إضافة الحساب للسلة.', cartExists: 'الحساب موجود بالفعل في السلة.', compareAdded: 'تمت إضافة الحساب للمقارنة.', compareExists: 'الحساب موجود بالفعل في المقارنة.', compareLimit: 'المقارنة تستوعب 3 حسابات كحد أقصى.', unavailable: 'هذا الحساب غير متاح للإضافة إلى السلة.', genericError: 'تعذر حفظ التغيير على هذا الجهاز.', favoriteAdded: 'تمت الإضافة للمفضلة.', favoriteExists: 'الحساب موجود بالفعل في المفضلة.'
    },
    en: {
      eyebrow: 'Choose your account', title: 'Account store', intro: 'Search by code or specifications, then use filters to find an account.', listed: 'accounts listed', searchLabel: 'Search accounts', searchPlaceholder: 'Search by code or specifications...',
      filters: 'Filters', sort: 'Sort by', sortNewest: 'Newest', sortPriceAsc: 'Price: low to high', sortPriceDesc: 'Price: high to low', sortMythic: 'Mythic count', sortLevel: 'Level', sortLab: 'Lab: highest first', sortCollection: 'Collection: highest first', minimumCollection: 'Minimum collection',
      filterTitle: 'Filter accounts', priceRange: 'Price range (EGP)', minimum: 'From', maximum: 'To', category: 'Category', allCategories: 'All categories', economy: 'Economy', medium: 'Advanced', vip: 'Legendary', minimumLevel: 'Minimum level', minimumMythics: 'Minimum Mythics', minimumLab: 'Minimum lab count', status: 'Status', allStatuses: 'All statuses', available: 'Available', reserved: 'Reserved', sold: 'Sold', reset: 'Clear filters', apply: 'Show results', clearSearch: 'Clear search',
      allResults: 'All accounts', resultsCount: 'results', results: 'results', emptyTitle: 'No matching results', emptyText: 'Try changing your search terms or broadening the filters.', view: 'Details', addCart: 'Add to cart', compare: 'Compare', cartAdded: 'Account added to cart.', cartExists: 'This account is already in the cart.', compareAdded: 'Account added to comparison.', compareExists: 'This account is already in comparison.', compareLimit: 'You can compare up to 3 accounts.', unavailable: 'This account is not available to add to the cart.', genericError: 'Could not save the change on this device.', favoriteAdded: 'Added to favorites.', favoriteExists: 'Already in favorites.'
    }
  };

  const paramMap = {
    q: 'store-search', min: 'filter-price-min', max: 'filter-price-max', category: 'filter-category',
    level: 'filter-level', mythic: 'filter-mythic', lab: 'filter-lab', collection: 'filter-collection', status: 'filter-status', sort: 'store-sort'
  };
  let toastTimer = null;

  function lang() { return utils.getLanguage(); }
  function t(key) { return (copy[lang()] && copy[lang()][key]) || copy.ar[key] || key; }
  function safeMetric(value) { return value !== null && value !== undefined && value !== ''; }

  function applyCopy() {
    const language = lang();
    document.querySelectorAll('[data-store-copy]').forEach(function (element) {
      const key = element.getAttribute('data-store-copy');
      if (copy[language][key]) element.textContent = copy[language][key];
    });
    document.querySelectorAll('[data-store-placeholder]').forEach(function (element) {
      const key = element.getAttribute('data-store-placeholder');
      if (copy[language][key]) element.setAttribute('placeholder', copy[language][key]);
    });
    document.querySelectorAll('[data-store-copy-option]').forEach(function (element) {
      const key = element.getAttribute('data-store-copy-option');
      if (copy[language][key]) element.textContent = copy[language][key];
    });
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = language === 'ar' ? 'المتجر | SHEIKH EL3ARAB STORE — حسابات PUBG MOBILE' : 'Store | SHEIKH EL3ARAB STORE — PUBG MOBILE Accounts';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', language === 'ar' ? 'تصفح حسابات شيخ العرب ستور PUBG MOBILE وابحث بالمواصفات والسعر والفئة.' : 'Browse SHEIKH EL3ARAB STORE PUBG MOBILE accounts and search by specifications, price, and category.');
  }

  function value(id) {
    const element = document.getElementById(id);
    return element ? String(element.value || '').trim() : '';
  }

  function readParams() {
    const params = new URLSearchParams(window.location.search);
    Object.keys(paramMap).forEach(function (key) {
      const element = document.getElementById(paramMap[key]);
      if (!element) return;
      const paramValue = params.get(key);
      if (paramValue !== null) element.value = paramValue;
    });
    if (!document.getElementById('store-sort').value) document.getElementById('store-sort').value = 'newest';
  }

  function writeParams() {
    const params = new URLSearchParams();
    Object.keys(paramMap).forEach(function (key) {
      const element = document.getElementById(paramMap[key]);
      if (!element) return;
      const current = String(element.value || '').trim();
      if (current && !(key === 'sort' && current === 'newest')) params.set(key, current);
    });
    const query = params.toString();
    const nextUrl = window.location.pathname + (query ? '?' + query : '') + window.location.hash;
    window.history.replaceState({}, '', nextUrl);
  }

  function numberOrNull(input) {
    if (input === '') return null;
    const number = Number(input);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }

  function readFilters() {
    return {
      q: value('store-search').toLocaleLowerCase(),
      min: numberOrNull(value('filter-price-min')),
      max: numberOrNull(value('filter-price-max')),
      category: value('filter-category'),
      level: numberOrNull(value('filter-level')),
      mythic: numberOrNull(value('filter-mythic')),
      lab: numberOrNull(value('filter-lab')),
      collection: numberOrNull(value('filter-collection')),
      status: value('filter-status'),
      sort: value('store-sort') || 'newest'
    };
  }

  function matchesSearch(account, query) {
    if (!query) return true;
    const haystack = JSON.stringify(account).toLocaleLowerCase();
    return haystack.indexOf(query) !== -1;
  }

  function renderStatus(status) {
    const statusText = utils.statusLabel ? utils.statusLabel(status, lang()) : (copy[lang()][status] || copy.ar.available);
    return '<span class="status-tag status-' + utils.escapeHTML(status) + '">' + utils.escapeHTML(statusText) + '</span>';
  }

  function renderCard(account) {
    const esc = utils.escapeHTML;
    const language = lang();
    const title = account.title && (account.title[language] || account.title.ar || account.title.en) || '';
    const category = utils.getCategory(account);
    const categoryName = category === 'legendary' ? t('vip') : category === 'advanced' ? t('medium') : t('economy');
    const metrics = [];
    if (safeMetric(account.level)) metrics.push('<span class="metric-chip"><span>' + esc(window.HimaI18n.t('level', language)) + '</span><strong>' + esc(account.level) + '</strong></span>');
    if (safeMetric(account.mythicCount)) metrics.push('<span class="metric-chip"><span>' + esc(window.HimaI18n.t('mythic', language)) + '</span><strong>' + esc(account.mythicCount) + '</strong></span>');
    if (safeMetric(account.collection)) metrics.push('<span class="metric-chip"><span>' + esc(window.HimaI18n.t('collection', language)) + '</span><strong>' + esc(account.collection) + '</strong></span>');
    if (safeMetric(account.labCount)) metrics.push('<span class="metric-chip"><span>' + esc(window.HimaI18n.t('lab', language)) + '</span><strong>' + esc(account.labCount) + '</strong></span>');
    const price = utils.formatPrice(account, utils.getCurrency(), language);
    const available = account.status === 'available';

    return '<article class="account-card reveal" data-account-id="' + esc(account.id) + '">' +
      '<div class="account-card-top"><span class="account-code">' + esc(account.id) + '</span>' + renderStatus(account.status) + '</div>' +
      '<div class="account-card-heading"><div><h3>' + esc(title) + '</h3><span class="category-tag category-' + esc(category) + '">' + esc(categoryName) + '</span></div><div class="account-emblem" aria-hidden="true"><i data-lucide="shield-check"></i></div></div>' +
      (metrics.length ? '<div class="account-metrics">' + metrics.join('') + '</div>' : '') +
      '<div class="account-card-bottom"><div class="account-price"><span>' + esc(t('category')) + ' · ' + esc(categoryName) + '</span><strong>' + esc(price) + '</strong></div>' +
      '<div class="account-card-actions"><a class="button button-primary button-small" href="account.html?id=' + encodeURIComponent(account.id) + '"><span>' + esc(t('view')) + '</span><i data-lucide="arrow-up-left" aria-hidden="true"></i></a></div>' +
      '<div class="store-card-action-row"><button type="button" class="button button-secondary button-small" data-store-cart="' + esc(account.id) + '"' + (available ? '' : ' disabled') + '><i data-lucide="shopping-bag" aria-hidden="true"></i><span>' + esc(t('addCart')) + '</span></button>' +
      '<button type="button" class="button button-outline button-small" data-store-compare="' + esc(account.id) + '"><i data-lucide="scale" aria-hidden="true"></i><span>' + esc(t('compare')) + '</span></button>' +
      '<button type="button" class="button button-outline button-small favorite-store-button" data-store-favorite="' + esc(account.id) + '" aria-label="' + esc(lang() === 'ar' ? 'أضف للمفضلة' : 'Add to favorites') + '"><i data-lucide="heart" aria-hidden="true"></i></button></div></div>' +
      '</article>';
  }

  function getFilteredAccounts() {
    const filters = readFilters();
    const source = utils.getAccounts().map(function (account, index) { return { account: account, index: index }; });
    let results = source.filter(function (entry) {
      const account = entry.account;
      const price = utils.getAccountPrice(account, 'EGP');
      if (!matchesSearch(account, filters.q)) return false;
      if (filters.min !== null && (price === null || price < filters.min)) return false;
      if (filters.max !== null && (price === null || price > filters.max)) return false;
      if (filters.category && utils.getCategory(account) !== filters.category) return false;
      if (filters.level !== null && (!safeMetric(account.level) || Number(account.level) < filters.level)) return false;
      if (filters.mythic !== null && (!safeMetric(account.mythicCount) || Number(account.mythicCount) < filters.mythic)) return false;
      if (filters.lab !== null && (!safeMetric(account.labCount) || Number(account.labCount) < filters.lab)) return false;
      if (filters.collection !== null && (!safeMetric(account.collection) || Number(account.collection) < filters.collection)) return false;
      if (filters.status && account.status !== filters.status) return false;
      return true;
    });

    results.sort(function (left, right) {
      const a = left.account;
      const b = right.account;
      if (filters.sort === 'price-asc') return (utils.getAccountPrice(a, 'EGP') || 0) - (utils.getAccountPrice(b, 'EGP') || 0) || left.index - right.index;
      if (filters.sort === 'price-desc') return (utils.getAccountPrice(b, 'EGP') || 0) - (utils.getAccountPrice(a, 'EGP') || 0) || left.index - right.index;
      if (filters.sort === 'mythic-desc') return (Number(b.mythicCount) || 0) - (Number(a.mythicCount) || 0) || left.index - right.index;
      if (filters.sort === 'level-desc') return (Number(b.level) || 0) - (Number(a.level) || 0) || left.index - right.index;
      if (filters.sort === 'lab-desc') return (Number(b.labCount) || 0) - (Number(a.labCount) || 0) || left.index - right.index;
      if (filters.sort === 'collection-desc') return (Number(b.collection) || 0) - (Number(a.collection) || 0) || left.index - right.index;
      const aDate = a.addedAt ? Date.parse(a.addedAt) : NaN;
      const bDate = b.addedAt ? Date.parse(b.addedAt) : NaN;
      if (Number.isFinite(aDate) && Number.isFinite(bDate) && aDate !== bDate) return bDate - aDate;
      if (Number.isFinite(aDate)) return -1;
      if (Number.isFinite(bDate)) return 1;
      return left.index - right.index;
    });
    return results.map(function (entry) { return entry.account; });
  }

  function renderCategoryCounts() {
    const counts = {all:0,economy:0,advanced:0,legendary:0};
    utils.getAccounts().forEach(function(account){ counts.all++; const c=utils.getCategory(account); if(counts[c] !== undefined) counts[c]++; });
    Object.keys(counts).forEach(function(key){ document.querySelectorAll('[data-store-category-count=\"'+key+'\"]').forEach(function(node){ node.textContent=String(counts[key]); }); });
  }

  function renderResults() {
    const results = getFilteredAccounts();
    const host = document.getElementById('store-account-grid');
    const empty = document.getElementById('store-empty-state');
    const total = document.getElementById('store-total-count');
    const label = document.getElementById('store-results-label');
    const clearSearch = document.getElementById('store-clear-search');
    if (!host || !empty) return;

    host.innerHTML = results.map(renderCard).join('');
    empty.hidden = results.length > 0;
    total.textContent = String(results.length);
    label.textContent = results.length + ' ' + t('results');
    if (clearSearch) clearSearch.hidden = !value('store-search');
    if (window.HimaLayout) window.HimaLayout.icons(host);
    renderCategoryCounts();
    if (window.HimaHome && typeof window.HimaHome.observe === 'function') window.HimaHome.observe(host);
    else host.querySelectorAll('.reveal').forEach(function (element) { element.classList.add('is-visible'); });
  }

  function update() {
    writeParams();
    renderResults();
  }

  function resetFilters() {
    ['store-search', 'filter-price-min', 'filter-price-max', 'filter-category', 'filter-level', 'filter-mythic', 'filter-lab', 'filter-collection', 'filter-status'].forEach(function (id) {
      const input = document.getElementById(id);
      if (input) input.value = '';
    });
    document.getElementById('store-sort').value = 'newest';
    update();
  }

  function showToast(message) {
    let toast = document.getElementById('store-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-message';
      toast.id = 'store-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 2700);
  }

  function handleAction(event) {
    const cartButton = event.target.closest('[data-store-cart]');
    const compareButton = event.target.closest('[data-store-compare]');
    const favoriteButton = event.target.closest('[data-store-favorite]');
    if (cartButton) {
      const id = cartButton.getAttribute('data-store-cart');
      const account = utils.getAccountById(id);
      if (!account || account.status !== 'available') return showToast(t('unavailable'));
      const existed = utils.getCart().includes(id);
      const ok = utils.addToCart(id);
      showToast(!ok ? t('genericError') : existed ? t('cartExists') : t('cartAdded'));
      if (window.HimaLayout) window.HimaLayout.refreshCounts();
    }
    if (favoriteButton) {
      const id = favoriteButton.getAttribute('data-store-favorite');
      const existed = utils.getFavorites().includes(id);
      const ok = utils.addToFavorites(id);
      showToast(!ok ? t('genericError') : existed ? t('favoriteExists') : t('favoriteAdded'));
      if (window.HimaLayout) window.HimaLayout.refreshCounts();
    }
    if (compareButton) {
      const result = utils.addToCompare(compareButton.getAttribute('data-store-compare'));
      if (!result.ok && result.reason === 'limit') return showToast(t('compareLimit'));
      if (!result.ok) return showToast(t('genericError'));
      showToast(result.reason === 'exists' ? t('compareExists') : t('compareAdded'));
      if (window.HimaLayout) window.HimaLayout.refreshCounts();
    }
  }

  function openFilterSheet() {
    const panel = document.getElementById('store-filters');
    const backdrop = document.getElementById('filter-backdrop');
    const button = document.getElementById('store-filter-open');
    if (!panel || !backdrop) return;
    panel.classList.add('is-open');
    backdrop.hidden = false;
    backdrop.classList.add('is-visible');
    if (button) button.setAttribute('aria-expanded', 'true');
    document.body.classList.add('filter-sheet-open');
  }

  function closeFilterSheet() {
    const panel = document.getElementById('store-filters');
    const backdrop = document.getElementById('filter-backdrop');
    const button = document.getElementById('store-filter-open');
    if (!panel || !backdrop) return;
    panel.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    backdrop.hidden = true;
    if (button) button.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('filter-sheet-open');
  }

  function bind() {
    const search = document.getElementById('store-search');
    const inputs = ['filter-price-min', 'filter-price-max', 'filter-category', 'filter-level', 'filter-mythic', 'filter-lab', 'filter-collection', 'filter-status', 'store-sort'];
    let searchTimer = null;
    if (search) search.addEventListener('input', function () {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(update, 140);
    });
    inputs.forEach(function (id) {
      const input = document.getElementById(id);
      if (!input) return;
      input.addEventListener('input', update);
      input.addEventListener('change', update);
    });
    document.getElementById('store-filter-reset').addEventListener('click', resetFilters);
    document.getElementById('store-empty-reset').addEventListener('click', resetFilters);
    document.getElementById('store-clear-search').addEventListener('click', function () { search.value = ''; update(); });
    document.getElementById('store-account-grid').addEventListener('click', handleAction);
    document.getElementById('store-filter-open').addEventListener('click', openFilterSheet);
    document.getElementById('store-filter-close').addEventListener('click', closeFilterSheet);
    document.getElementById('filter-backdrop').addEventListener('click', closeFilterSheet);
    document.getElementById('store-filter-apply').addEventListener('click', closeFilterSheet);
    window.addEventListener('resize', function () { if (window.innerWidth > 760) closeFilterSheet(); });
  }

  function init() {
    if (!document.getElementById('store-account-grid')) return;
    applyCopy();
    readParams();
    bind();
    renderResults();
  }

  function refresh() {
    if (!document.getElementById('store-account-grid')) return;
    applyCopy();
    renderResults();
  }

  window.HimaStore = Object.freeze({ init: init, refresh: refresh });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
