(function () {
  'use strict';

  const utils = window.HimaUtils;
  const i18n = window.HimaI18n;
  const state = { initialized: false, currency: utils.getCurrency(), language: utils.getLanguage(), timer: null };

  const copy = {
    ar: {
      eyebrow: 'استكشف الحسابات', title: 'متجر الحسابات', intro: 'ابحث بالكود أو العنوان أو الوصف، واجمع الفلاتر للوصول للنتيجة التي تريدها.',
      search: 'ابحث بالكود أو العنوان أو الوصف...', filters: 'الفلاتر', sort: 'ترتيب حسب', newest: 'الأحدث', priceAsc: 'السعر: من الأقل للأعلى', priceDesc: 'السعر: من الأعلى للأقل', mythicDesc: 'الميثك: الأعلى أولًا', levelDesc: 'اللفل: الأعلى أولًا', labDesc: 'المختبر: الأعلى أولًا', collectionDesc: 'المجموعات: الأعلى أولًا',
      price: 'السعر', from: 'من', to: 'إلى', category: 'الفئة', allCategories: 'كل الفئات', economy: 'اقتصادي', advanced: 'متقدم', legendary: 'أسطوري', minLevel: 'أقل لفل', minMythic: 'أقل عدد ميثك', minLab: 'أقل مختبر', minCollection: 'أقل مجموعات', status: 'الحالة', allStatuses: 'كل الحالات', available: 'متاح', reserved: 'محجوز', sold: 'مباع',
      results: 'نتيجة', resultCount: 'عدد النتائج', clearAll: 'مسح الكل', reset: 'إعادة ضبط', apply: 'عرض النتائج', noResults: 'مفيش نتايج', noResultsText: 'جرّب تعديل البحث أو إزالة بعض الفلاتر.', details: 'التفاصيل', favorite: 'إضافة للمفضلة', favorited: 'في المفضلة', compare: 'إضافة للمقارنة', compareDone: 'أضيف للمقارنة', addCart: 'أضف للسلة', cartAdded: 'تمت إضافة الحساب للسلة.', cartExists: 'الحساب موجود بالفعل في السلة.', cartUnavailable: 'هذا الحساب غير متاح للإضافة للسلة.', addedFavorite: 'تمت الإضافة للمفضلة.', removedFavorite: 'تمت الإزالة من المفضلة.', compareExists: 'الحساب موجود بالفعل في المقارنة.', compareLimit: 'المقارنة تستوعب 3 حسابات فقط.', error: 'تعذر حفظ التغيير على هذا الجهاز.',
      rangeHint: 'النطاق المتاح في البيانات:', recentTitle: 'شوهدت مؤخرًا', recentView: 'عرض التفاصيل', closeFilters: 'إغلاق الفلاتر', activeFilters: 'فلاتر مفعلة',
      titlePage: 'المتجر | شيخ العرب ستور', descriptionPage: 'ابحث وقارن حسابات شيخ العرب ستور بحسب السعر واللفل والميثك والمختبر والمجموعات.'
    },
    en: {
      eyebrow: 'Explore accounts', title: 'Account store', intro: 'Search by code, title or description, and combine filters to find matching accounts.',
      search: 'Search by code, title or description...', filters: 'Filters', sort: 'Sort by', newest: 'Newest', priceAsc: 'Price: low to high', priceDesc: 'Price: high to low', mythicDesc: 'Mythics: highest first', levelDesc: 'Level: highest first', labDesc: 'Lab: highest first', collectionDesc: 'Collections: highest first',
      price: 'Price', from: 'From', to: 'To', category: 'Category', allCategories: 'All categories', economy: 'Economy', advanced: 'Advanced', legendary: 'Legendary', minLevel: 'Minimum level', minMythic: 'Minimum Mythics', minLab: 'Minimum lab', minCollection: 'Minimum collection', status: 'Status', allStatuses: 'All statuses', available: 'Available', reserved: 'Reserved', sold: 'Sold',
      results: 'results', resultCount: 'Results', clearAll: 'Clear all', reset: 'Reset', apply: 'Show results', noResults: 'No results', noResultsText: 'Try changing the search or removing some filters.', details: 'Details', favorite: 'Add to favorites', favorited: 'In favorites', compare: 'Add to compare', compareDone: 'Added to comparison', addCart: 'Add to cart', cartAdded: 'Account added to cart.', cartExists: 'Account is already in the cart.', cartUnavailable: 'This account is not available to add to the cart.', addedFavorite: 'Added to favorites.', removedFavorite: 'Removed from favorites.', compareExists: 'This account is already in comparison.', compareLimit: 'You can compare up to 3 accounts.', error: 'Could not save this change on this device.',
      rangeHint: 'Data range:', recentTitle: 'Recently viewed', recentView: 'View details', closeFilters: 'Close filters', activeFilters: 'Active filters',
      titlePage: 'Store | Sheikh El3arab Store', descriptionPage: 'Search and compare Sheikh El3arab Store accounts by price, level, Mythics, lab and collection.'
    }
  };

  const filterIds = ['store-search', 'filter-price-min', 'filter-price-max', 'filter-category', 'filter-level', 'filter-mythic', 'filter-lab', 'filter-collection', 'filter-status'];
  const paramKeys = {
    q: 'store-search', min: 'filter-price-min', max: 'filter-price-max', category: 'filter-category',
    level: 'filter-level', mythic: 'filter-mythic', lab: 'filter-lab', collection: 'filter-collection', status: 'filter-status', sort: 'store-sort'
  };

  function lang() { return utils.getLanguage(); }
  function t(key) { const current = lang(); return copy[current][key] || copy.ar[key] || key; }
  function esc(value) { return utils.escapeHTML(value); }
  function valid(value) { return utils.validNumber(value); }
  function numberValue(id) {
    const element = document.getElementById(id);
    if (!element) return null;
    const value = String(element.value || '').trim();
    if (!value) return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }
  function value(id) {
    const element = document.getElementById(id);
    return element ? String(element.value || '').trim() : '';
  }
  function syncHeaderCurrency() {
    document.querySelectorAll('[data-currency]').forEach(function (button) {
      const selected = button.getAttribute('data-currency') === utils.getCurrency();
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  function setPriceCanonical(input, currency) {
    if (!input) return;
    const textValue = String(input.value || '').trim();
    if (!textValue) {
      delete input.dataset.egpValue;
      return;
    }
    const amount = Number(textValue);
    if (!Number.isFinite(amount) || amount < 0) {
      delete input.dataset.egpValue;
      return;
    }
    input.dataset.egpValue = String(currency === 'USD' ? amount * window.SHEIKH_CONFIG.USD_RATE : amount);
  }
  function normalizeSearch(value) {
    return String(value == null ? '' : value)
      .normalize('NFKD')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[٠-٩]/g, function (digit) { return String(digit.charCodeAt(0) - 1632); })
      .replace(/[۰-۹]/g, function (digit) { return String(digit.charCodeAt(0) - 1776); })
      .toLocaleLowerCase('ar');
  }
  function searchText(account) {
    const title = account.title || {};
    const description = account.description || {};
    const features = Array.isArray(account.features) ? account.features.join(' ') : '';
    return normalizeSearch([account.id, title.ar, title.en, description.ar, description.en, features].filter(Boolean).join(' '));
  }
  function getCurrentPrice(account) { return utils.getAccountPrice(account, utils.getCurrency()); }
  function allAccounts() {
    return utils.getAccounts().slice().sort(function (a, b) {
      const ao = valid(a.order) ? Number(a.order) : Number.MAX_SAFE_INTEGER;
      const bo = valid(b.order) ? Number(b.order) : Number.MAX_SAFE_INTEGER;
      return ao - bo;
    });
  }
  function getDataBounds() {
    const accounts = allAccounts();
    const prices = accounts.map(getCurrentPrice).filter(function (v) { return v !== null; });
    const levels = accounts.map(function (a) { return valid(a.level) ? Number(a.level) : null; }).filter(function (v) { return v !== null; });
    const mythics = accounts.map(function (a) { return valid(a.mythicCount) ? Number(a.mythicCount) : null; }).filter(function (v) { return v !== null; });
    const labs = accounts.map(function (a) { return valid(a.labCount) ? Number(a.labCount) : null; }).filter(function (v) { return v !== null; });
    const collections = accounts.map(function (a) { return valid(a.collection) ? Number(a.collection) : null; }).filter(function (v) { return v !== null; });
    function range(values) { return values.length ? { min: Math.min.apply(null, values), max: Math.max.apply(null, values) } : { min: null, max: null }; }
    return { price: range(prices), level: range(levels), mythic: range(mythics), lab: range(labs), collection: range(collections) };
  }
  function setRangeUI() {
    const bounds = getDataBounds();
    const currency = utils.getCurrency();
    const priceMin = document.getElementById('filter-price-min');
    const priceMax = document.getElementById('filter-price-max');
    const priceHint = document.getElementById('price-range-hint');
    const minLevel = document.getElementById('filter-level');
    const levelHint = document.getElementById('level-range-hint');
    [[priceMin, bounds.price], [priceMax, bounds.price]].forEach(function (pair) {
      const input = pair[0], range = pair[1];
      if (!input || range.min === null) return;
      input.min = String(range.min);
      input.max = String(range.max);
      input.dataset.dataMin = String(range.min);
      input.dataset.dataMax = String(range.max);
      input.placeholder = range.min + ' – ' + range.max;
      input.setAttribute('aria-label', (input.id === 'filter-price-min' ? t('from') : t('to')) + ' ' + t('price') + ' (' + currency + ')');
    });
    if (priceHint) priceHint.textContent = bounds.price.min === null ? '' : t('rangeHint') + ' ' + utils.formatMoney(bounds.price.min, currency, lang()) + ' — ' + utils.formatMoney(bounds.price.max, currency, lang());
    if (minLevel && bounds.level.min !== null) {
      minLevel.min = String(bounds.level.min);
      minLevel.max = String(bounds.level.max);
      minLevel.placeholder = bounds.level.min + ' – ' + bounds.level.max;
      minLevel.dataset.dataMin = String(bounds.level.min);
      minLevel.dataset.dataMax = String(bounds.level.max);
    }
    if (levelHint) levelHint.textContent = bounds.level.min === null ? '' : t('rangeHint') + ' ' + bounds.level.min + ' — ' + bounds.level.max;
    [['filter-mythic', bounds.mythic], ['filter-lab', bounds.lab], ['filter-collection', bounds.collection]].forEach(function (pair) {
      const input = document.getElementById(pair[0]), range = pair[1];
      if (!input || range.min === null) return;
      input.min = '0'; input.max = String(range.max);
      input.placeholder = '0 – ' + range.max;
      input.dataset.dataMax = String(range.max);
    });
    const count = document.getElementById('filter-count');
    if (count) count.textContent = String(getActiveFilterCount());
  }
  function readFilters() {
    return {
      q: normalizeSearch(value('store-search')),
      min: numberValue('filter-price-min'), max: numberValue('filter-price-max'),
      category: value('filter-category'), level: numberValue('filter-level'), mythic: numberValue('filter-mythic'),
      lab: numberValue('filter-lab'), collection: numberValue('filter-collection'), status: value('filter-status'),
      sort: value('store-sort') || 'newest'
    };
  }
  function getActiveFilterCount() {
    const f = readFilters();
    return [f.q, f.min, f.max, f.category, f.level, f.mythic, f.lab, f.collection, f.status].filter(function (v) { return v !== null && v !== ''; }).length;
  }
  function matches(account, filters) {
    if (filters.q && searchText(account).indexOf(filters.q) === -1) return false;
    const price = getCurrentPrice(account);
    if (filters.min !== null && (price === null || price < filters.min)) return false;
    if (filters.max !== null && (price === null || price > filters.max)) return false;
    if (filters.category && utils.getCategory(account) !== filters.category) return false;
    if (filters.level !== null && (!valid(account.level) || Number(account.level) < filters.level)) return false;
    if (filters.mythic !== null && (!valid(account.mythicCount) || Number(account.mythicCount) < filters.mythic)) return false;
    if (filters.lab !== null && (!valid(account.labCount) || Number(account.labCount) < filters.lab)) return false;
    if (filters.collection !== null && (!valid(account.collection) || Number(account.collection) < filters.collection)) return false;
    if (filters.status && account.status !== filters.status) return false;
    return true;
  }
  function compareNullable(a, b, descending) {
    const av = valid(a) ? Number(a) : null;
    const bv = valid(b) ? Number(b) : null;
    if (av === null && bv === null) return 0;
    if (av === null) return 1;
    if (bv === null) return -1;
    return descending ? bv - av : av - bv;
  }
  function sortAccounts(accounts, sort) {
    return accounts.slice().sort(function (a, b) {
      let result = 0;
      if (sort === 'price-asc') result = compareNullable(getCurrentPrice(a), getCurrentPrice(b), false);
      else if (sort === 'price-desc') result = compareNullable(getCurrentPrice(a), getCurrentPrice(b), true);
      else if (sort === 'mythic-desc') result = compareNullable(a.mythicCount, b.mythicCount, true);
      else if (sort === 'level-desc') result = compareNullable(a.level, b.level, true);
      else if (sort === 'lab-desc') result = compareNullable(a.labCount, b.labCount, true);
      else if (sort === 'collection-desc') result = compareNullable(a.collection, b.collection, true);
      else result = compareNullable(a.order, b.order, false);
      if (result !== 0) return result;
      return (valid(a.order) ? Number(a.order) : Number.MAX_SAFE_INTEGER) - (valid(b.order) ? Number(b.order) : Number.MAX_SAFE_INTEGER);
    });
  }
  function getResults() {
    const filters = readFilters();
    return sortAccounts(allAccounts().filter(function (account) { return matches(account, filters); }), filters.sort);
  }
  function statusLabel(status) {
    const labels = {
      ar: { available: 'متاح', reserved: 'محجوز', sold: 'مباع' },
      en: { available: 'Available', reserved: 'Reserved', sold: 'Sold' }
    };
    return labels[lang()][status] || '';
  }
  function categoryLabel(category) { return category ? t(category) : ''; }
  function renderCard(account) {
    const title = account.title && (account.title[lang()] || account.title.ar || account.title.en) || account.id;
    const price = utils.formatPrice(account, utils.getCurrency(), lang());
    const category = utils.getCategory(account);
    const favorites = utils.getFavorites();
    const isFavorite = favorites.includes(account.id);
    const metrics = [];
    if (valid(account.level)) metrics.push('<span><small>' + esc(i18n.t('level', lang())) + '</small><b>' + esc(account.level) + '</b></span>');
    if (valid(account.mythicCount)) metrics.push('<span><small>' + esc(i18n.t('mythics', lang())) + '</small><b>' + esc(account.mythicCount) + '</b></span>');
    if (valid(account.collection)) metrics.push('<span><small>' + esc(i18n.t('collection', lang())) + '</small><b>' + esc(account.collection) + '</b></span>');
    if (valid(account.labCount)) metrics.push('<span><small>' + esc(i18n.t('lab', lang())) + '</small><b>' + esc(account.labCount) + '</b></span>');
    const titleAttr = lang() === 'ar' ? 'فتح تفاصيل ' : 'Open details for ';
    return '<article class="account-card store-card" data-account-id="' + esc(account.id) + '">' +
      '<div class="account-card-top"><span class="account-id">' + esc(account.id) + '</span><span class="status-pill status-' + esc(account.status) + '">' + esc(statusLabel(account.status)) + '</span></div>' +
      '<div class="account-card-title-row"><div><span class="category-badge ' + (category === 'legendary' ? 'category-legendary' : category === 'advanced' ? 'category-advanced' : 'category-economy') + '">' + esc(categoryLabel(category)) + '</span><h3>' + esc(title) + '</h3></div><span class="card-crown"><i data-lucide="crown"></i></span></div>' +
      (metrics.length ? '<div class="account-metrics">' + metrics.join('') + '</div>' : '') +
      '<div class="account-card-bottom">' + (price ? '<div><span class="card-price-label">' + esc(t('price')) + '</span><strong class="card-price">' + esc(price) + '</strong></div>' : '') +
      '<div class="store-card-actions"><a class="button button-gold button-small" href="account.html?id=' + encodeURIComponent(account.id) + '" aria-label="' + esc(titleAttr + title) + '"><span>' + esc(t('details')) + '</span><i data-lucide="arrow-up-left"></i></a>' +
      '<button class="icon-action" type="button" data-cart-id="' + esc(account.id) + '"' + (account.status === 'available' ? '' : ' disabled') + ' aria-label="' + esc(t('addCart')) + '"><i data-lucide="shopping-cart"></i><span>' + esc(t('addCart')) + '</span></button>' +
      '<button class="icon-action" type="button" data-compare-id="' + esc(account.id) + '" aria-label="' + esc(t('compare')) + '"><i data-lucide="columns-3"></i><span>' + esc(t('compare')) + '</span></button>' +
      '<button class="icon-action favorite-toggle ' + (isFavorite ? 'is-active' : '') + '" type="button" data-favorite-id="' + esc(account.id) + '" aria-pressed="' + String(isFavorite) + '" aria-label="' + esc(isFavorite ? t('favorited') : t('favorite')) + '"><i data-lucide="heart"></i><span>' + esc(lang() === 'ar' ? (isFavorite ? 'محفوظ' : 'مفضلة') : (isFavorite ? 'Saved' : 'Favorite')) + '</span></button></div></div></article>';
  }
  function renderRecent() {
    const section = document.getElementById('recent-section');
    const host = document.getElementById('recent-grid');
    if (!section || !host) return;
    const accounts = utils.getRecent().map(utils.getAccountById).filter(Boolean).slice(0, 5);
    section.hidden = !accounts.length;
    host.innerHTML = accounts.map(renderRecentCard).join('');
    if (window.HimaLayout) window.HimaLayout.icons(host);
    if (window.HimaHome) window.HimaHome.observe(host);
  }
  function renderRecentCard(account) {
    const title = account.title && (account.title[lang()] || account.title.ar || account.title.en) || account.id;
    const price = utils.formatPrice(account, utils.getCurrency(), lang());
    return '<a class="recent-card" href="account.html?id=' + encodeURIComponent(account.id) + '"><span class="account-id">' + esc(account.id) + '</span><strong>' + esc(title) + '</strong>' + (price ? '<span>' + esc(price) + '</span>' : '') + '</a>';
  }
  function renderChips() {
    const host = document.getElementById('active-filter-chips');
    if (!host) return;
    const f = readFilters();
    const labels = [];
    if (f.q) labels.push(['q', t('search') + ': ' + value('store-search')]);
    if (f.min !== null) labels.push(['min', t('from') + ' ' + utils.formatMoney(f.min, utils.getCurrency(), lang())]);
    if (f.max !== null) labels.push(['max', t('to') + ' ' + utils.formatMoney(f.max, utils.getCurrency(), lang())]);
    if (f.category) labels.push(['category', t(f.category)]);
    if (f.level !== null) labels.push(['level', t('minLevel') + ' ' + f.level]);
    if (f.mythic !== null) labels.push(['mythic', t('minMythic') + ' ' + f.mythic]);
    if (f.lab !== null) labels.push(['lab', t('minLab') + ' ' + f.lab]);
    if (f.collection !== null) labels.push(['collection', t('minCollection') + ' ' + f.collection]);
    if (f.status) labels.push(['status', statusLabel(f.status)]);
    host.innerHTML = labels.map(function (item) {
      return '<button type="button" class="filter-chip" data-remove-filter="' + esc(item[0]) + '"><span>' + esc(item[1]) + '</span><i data-lucide="x"></i></button>';
    }).join('');
    if (window.HimaLayout) window.HimaLayout.icons(host);
  }
  function writeUrl() {
    const params = new URLSearchParams();
    const f = readFilters();
    Object.keys(paramKeys).forEach(function (key) {
      const element = document.getElementById(paramKeys[key]);
      if (!element) return;
      const v = String(element.value || '').trim();
      if (v && !(key === 'sort' && v === 'newest')) params.set(key, v);
    });
    params.set('cur', utils.getCurrency());
    const query = params.toString();
    const next = window.location.pathname + (query ? '?' + query : '') + window.location.hash;
    window.history.replaceState({}, '', next);
  }

  function renderQuickCategories() {
    const counts = { all: 0, economy: 0, advanced: 0, legendary: 0 };
    const accounts = allAccounts();
    counts.all = accounts.length;
    accounts.forEach(function (account) {
      const category = utils.getCategory(account);
      if (category && Object.prototype.hasOwnProperty.call(counts, category)) counts[category] += 1;
    });
    document.querySelectorAll('[data-store-category-count]').forEach(function (node) {
      const key = node.getAttribute('data-store-category-count');
      if (Object.prototype.hasOwnProperty.call(counts, key)) node.textContent = String(counts[key]);
    });
    const selected = value('filter-category');
    document.querySelectorAll('[data-store-quick-category]').forEach(function (link) {
      const key = link.getAttribute('data-store-quick-category') || '';
      const active = key === selected;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function render() {
    const host = document.getElementById('store-grid');
    if (!host) return;
    const results = getResults();
    renderQuickCategories();
    const empty = document.getElementById('store-empty');
    const count = document.getElementById('store-result-count');
    const label = document.getElementById('store-result-label');
    host.innerHTML = results.map(renderCard).join('');
    if (empty) empty.hidden = results.length > 0;
    if (count) count.textContent = String(results.length);
    if (label) label.textContent = results.length + ' ' + t('results');
    const filterCount = document.getElementById('filter-count');
    if (filterCount) filterCount.textContent = String(getActiveFilterCount());
    renderChips();
    renderRecent();
    if (window.HimaLayout) window.HimaLayout.icons(host);
    if (window.HimaHome) window.HimaHome.observe(host);
  }
  function update() {
    writeUrl();
    render();
  }
  function clearAll() {
    filterIds.forEach(function (id) {
      const element = document.getElementById(id);
      if (element) element.value = '';
    });
    const sort = document.getElementById('store-sort');
    if (sort) sort.value = 'newest';
    update();
  }
  function removeFilter(key) {
    const map = { q: 'store-search', min: 'filter-price-min', max: 'filter-price-max', category: 'filter-category', level: 'filter-level', mythic: 'filter-mythic', lab: 'filter-lab', collection: 'filter-collection', status: 'filter-status' };
    const element = document.getElementById(map[key]);
    if (element) element.value = '';
    update();
  }
  function loadUrl() {
    const params = new URLSearchParams(window.location.search);
    const urlCurrency = params.get('cur');
    if (urlCurrency === 'EGP' || urlCurrency === 'USD') utils.setCurrency(urlCurrency);
    syncHeaderCurrency();
    Object.keys(paramKeys).forEach(function (key) {
      const element = document.getElementById(paramKeys[key]);
      if (element && params.has(key)) element.value = params.get(key);
    });
    const sort = document.getElementById('store-sort');
    if (sort && !sort.value) sort.value = 'newest';
    state.currency = utils.getCurrency();
    syncHeaderCurrency();
    setPriceCanonical(document.getElementById('filter-price-min'), state.currency);
    setPriceCanonical(document.getElementById('filter-price-max'), state.currency);
  }
  function resetUrlState() {
    const params = new URLSearchParams(window.location.search);
    const urlCurrency = params.get('cur');
    if (urlCurrency === 'EGP' || urlCurrency === 'USD') utils.setCurrency(urlCurrency);
    syncHeaderCurrency();
    Object.keys(paramKeys).forEach(function (key) {
      const element = document.getElementById(paramKeys[key]);
      if (element) element.value = params.has(key) ? params.get(key) : '';
    });
    const searchClear = document.getElementById('search-clear');
    if (searchClear) searchClear.hidden = !value('store-search');
    setPriceCanonical(document.getElementById('filter-price-min'), utils.getCurrency());
    setPriceCanonical(document.getElementById('filter-price-max'), utils.getCurrency());
    setRangeUI();
    render();
  }
  function closeSheet() {
    const panel = document.getElementById('store-filter-panel');
    const backdrop = document.getElementById('store-filter-backdrop');
    const button = document.getElementById('filter-open-button');
    if (panel) panel.classList.remove('is-open');
    if (backdrop) backdrop.hidden = true;
    if (button) button.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('filter-sheet-open');
  }
  function openSheet() {
    const panel = document.getElementById('store-filter-panel');
    const backdrop = document.getElementById('store-filter-backdrop');
    const button = document.getElementById('filter-open-button');
    if (panel) panel.classList.add('is-open');
    if (backdrop) backdrop.hidden = false;
    if (button) button.setAttribute('aria-expanded', 'true');
    document.body.classList.add('filter-sheet-open');
  }
  function bind() {
    const search = document.getElementById('store-search');
    const searchClear = document.getElementById('search-clear');
    if (search) search.addEventListener('input', function () {
      if (searchClear) searchClear.hidden = !search.value;
      window.clearTimeout(state.timer);
      state.timer = window.setTimeout(update, 130);
    });
    if (searchClear) searchClear.addEventListener('click', function () {
      if (search) search.value = '';
      searchClear.hidden = true;
      update();
      if (search) search.focus();
    });
    filterIds.slice(1).forEach(function (id) {
      const control = document.getElementById(id);
      if (!control) return;
      control.addEventListener('input', function () {
        if (id === 'filter-price-min' || id === 'filter-price-max') setPriceCanonical(control, utils.getCurrency());
        update();
      });
      control.addEventListener('change', function () {
        if (id === 'filter-price-min' || id === 'filter-price-max') setPriceCanonical(control, utils.getCurrency());
        update();
      });
    });
    const sort = document.getElementById('store-sort');
    if (sort) sort.addEventListener('change', update);
    const reset = document.getElementById('filter-reset');
    if (reset) reset.addEventListener('click', clearAll);
    const clear = document.getElementById('filter-clear-all');
    if (clear) clear.addEventListener('click', clearAll);
    const emptyReset = document.getElementById('store-empty-reset');
    if (emptyReset) emptyReset.addEventListener('click', clearAll);
    const panel = document.getElementById('store-filter-panel');
    const open = document.getElementById('filter-open-button');
    const close = document.getElementById('filter-close-button');
    const backdrop = document.getElementById('store-filter-backdrop');
    if (open) open.addEventListener('click', openSheet);
    if (close) close.addEventListener('click', closeSheet);
    if (backdrop) backdrop.addEventListener('click', closeSheet);
    const apply = document.getElementById('filter-apply-button');
    if (apply) apply.addEventListener('click', closeSheet);
    const chips = document.getElementById('active-filter-chips');
    if (chips) chips.addEventListener('click', function (event) {
      const button = event.target.closest('[data-remove-filter]');
      if (button) removeFilter(button.getAttribute('data-remove-filter'));
    });
    const grid = document.getElementById('store-grid');
    if (grid) grid.addEventListener('click', function (event) {
      const cartButton = event.target.closest('[data-cart-id]');
      if (cartButton) {
        const account = utils.getAccountById(cartButton.getAttribute('data-cart-id'));
        if (!account || account.status !== 'available') return notify(t('cartUnavailable'));
        const exists = utils.getCart().includes(account.id);
        const result = utils.addToCart(account.id);
        if (!result.ok) return notify(t('error'));
        if (window.HimaLayout) window.HimaLayout.refreshCounts();
        return notify(exists ? t('cartExists') : t('cartAdded'));
      }
      const compareButton = event.target.closest('[data-compare-id]');
      if (compareButton) {
        const result = utils.addToCompare(compareButton.getAttribute('data-compare-id'));
        if (!result.ok && result.reason === 'limit') return notify(t('compareLimit'));
        if (!result.ok) return notify(t('error'));
        if (window.HimaLayout) window.HimaLayout.refreshCounts();
        return notify(result.reason === 'exists' ? t('compareExists') : t('compareDone'));
      }
      const button = event.target.closest('[data-favorite-id]');
      if (!button) return;
      const id = button.getAttribute('data-favorite-id');
      const exists = utils.getFavorites().includes(id);
      const ok = exists ? utils.removeFromFavorites(id) : utils.addToFavorites(id).ok;
      if (!ok) return notify(t('error'));
      if (window.HimaLayout) window.HimaLayout.refreshCounts();
      render();
      notify(exists ? t('removedFavorite') : t('addedFavorite'));
    });
    window.addEventListener('popstate', resetUrlState);
    window.addEventListener('resize', function () { if (window.innerWidth > 760) closeSheet(); });
  }
  function notify(message) {
    let toast = document.getElementById('store-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'store-toast'; toast.id = 'store-toast'; toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () { toast.classList.remove('is-visible'); }, 2400);
  }
  function onCurrencyChange(previousCurrency, nextCurrency) {
    const min = document.getElementById('filter-price-min');
    const max = document.getElementById('filter-price-max');
    if (min && max && previousCurrency !== nextCurrency) {
      [min, max].forEach(function (input) {
        const shown = String(input.value || '').trim();
        if (!shown) { delete input.dataset.egpValue; return; }
        let egp = Number(input.dataset.egpValue);
        if (!Number.isFinite(egp)) {
          const amount = Number(shown);
          if (!Number.isFinite(amount)) return;
          egp = previousCurrency === 'USD' ? amount * window.SHEIKH_CONFIG.USD_RATE : amount;
          input.dataset.egpValue = String(egp);
        }
        input.value = String(Math.round(nextCurrency === 'USD' ? egp / window.SHEIKH_CONFIG.USD_RATE : egp));
      });
      state.currency = nextCurrency;
      setRangeUI();
      update();
    }
  }
  function refresh() {
    const title = document.querySelector('title');
    if (title) title.textContent = t('titlePage');
    document.title = t('titlePage');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('titlePage'));
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t('descriptionPage'));
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', t('descriptionPage'));
    document.querySelectorAll('[data-store-copy]').forEach(function (node) {
      const key = node.getAttribute('data-store-copy');
      if (copy[lang()][key]) node.textContent = copy[lang()][key];
    });
    document.querySelectorAll('[data-store-placeholder]').forEach(function (node) {
      const key = node.getAttribute('data-store-placeholder');
      if (copy[lang()][key]) node.placeholder = copy[lang()][key];
    });
    document.querySelectorAll('[data-store-option]').forEach(function (node) {
      const key = node.getAttribute('data-store-option');
      if (copy[lang()][key]) node.textContent = copy[lang()][key];
    });
    const range = document.querySelector('[data-store-range-label]');
    if (range) range.textContent = t('price') + ' (' + utils.getCurrency() + ')';
    setRangeUI();
    render();
    state.language = lang();
  }
  function init() {
    if (!document.getElementById('store-grid') || state.initialized) return;
    state.initialized = true;
    loadUrl();
    const searchClear = document.getElementById('search-clear');
    if (searchClear) searchClear.hidden = !value('store-search');
    setPriceCanonical(document.getElementById('filter-price-min'), utils.getCurrency());
    setPriceCanonical(document.getElementById('filter-price-max'), utils.getCurrency());
    setRangeUI();
    bind();
    refresh();
  }
  window.HimaStore = Object.freeze({ init: init, refresh: refresh, onCurrencyChange: onCurrencyChange, getResults: getResults, normalizeSearch: normalizeSearch });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
