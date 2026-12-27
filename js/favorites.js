(function () {
  'use strict';
  const utils = window.HimaUtils;
  const copy = {
    ar: { title: 'المفضلة', intro: 'الحسابات التي احتفظت بها للرجوع إليها.', empty: 'قائمة المفضلة فارغة حاليًا.', browse: 'تصفح الحسابات', details: 'التفاصيل', compare: 'قارن', addCart: 'أضف للسلة', remove: 'إزالة من المفضلة', status: { available: 'متاح', reserved: 'محجوز', sold: 'مباع' }, price: 'السعر', removed: 'تمت الإزالة من المفضلة.', added: 'تمت الإضافة للمقارنة.', exists: 'الحساب موجود بالفعل في المقارنة.', limit: 'المقارنة تستوعب 3 حسابات فقط.', cartAdded: 'تمت إضافة الحساب للسلة.', cartExists: 'الحساب موجود بالفعل في السلة.' },
    en: { title: 'Favorites', intro: 'Accounts you saved to come back to later.', empty: 'Your favorites list is empty.', browse: 'Browse accounts', details: 'Details', compare: 'Compare', addCart: 'Add to cart', remove: 'Remove favorite', status: { available: 'Available', reserved: 'Reserved', sold: 'Sold' }, price: 'Price', removed: 'Removed from favorites.', added: 'Added to comparison.', exists: 'This account is already in comparison.', limit: 'You can compare up to 3 accounts.', cartAdded: 'Account added to cart.', cartExists: 'Account is already in the cart.' }
  };
  function lang() { return utils.getLanguage(); }
  function t(key) { return copy[lang()][key] || copy.ar[key] || key; }
  function esc(v) { return utils.escapeHTML(v); }
  function titleOf(a) { const x = a.title || {}; return x[lang()] || x.ar || x.en || a.id; }
  function render() {
    const root = document.getElementById('favorites-root'); if (!root) return;
    const pageTitle = document.querySelector('[data-i18n="favoritesPageTitle"]');
    const pageIntro = document.querySelector('[data-i18n="favoritesPageIntro"]');
    if (pageTitle) pageTitle.textContent = lang() === 'ar' ? 'المفضلة' : 'Favorites';
    if (pageIntro) pageIntro.textContent = lang() === 'ar' ? 'الحسابات التي حفظتها للرجوع إليها بسهولة.' : 'Accounts you saved to return to easily.';
    document.title = (lang() === 'ar' ? 'المفضلة' : 'Favorites') + ' | SHEIKH EL3ARAB STORE';
    const accounts = utils.getFavorites().map(utils.getAccountById).filter(Boolean);
    if (!accounts.length) { root.innerHTML = '<div class="empty-panel"><span class="empty-mark">♡</span><h2>' + esc(t('empty')) + '</h2><a class="button button-gold" href="store.html">' + esc(t('browse')) + '</a></div>'; return; }
    root.innerHTML = '<div class="saved-grid">' + accounts.map(function (account) {
      const price = utils.formatDualPrice(account, lang());
      const status = copy[lang()].status[account.status] || '';
      return '<article class="saved-card"><div class="saved-card-top"><span class="account-id">' + esc(account.id) + '</span><span class="status-pill status-' + esc(account.status) + '">' + esc(status) + '</span></div><h2>' + esc(titleOf(account)) + '</h2>' + (price ? '<p class="saved-card-price">' + esc(price) + '</p>' : '') + '<div class="saved-card-actions"><a class="button button-gold button-small" href="account.html?id=' + encodeURIComponent(account.id) + '">' + esc(t('details')) + '</a><button class="button button-royal button-small" type="button" data-favorite-compare="' + esc(account.id) + '">' + esc(t('compare')) + '</button><button class="button button-outline button-small" type="button" data-favorite-cart="' + esc(account.id) + '"' + (account.status !== 'available' ? ' disabled' : '') + '>' + esc(t('addCart')) + '</button><button class="button button-danger-soft button-small" type="button" data-favorite-remove="' + esc(account.id) + '">' + esc(t('remove')) + '</button></div></article>';
    }).join('') + '</div>';
    if (window.HimaLayout) window.HimaLayout.icons(root);
  }
  function toast(message) { let n=document.getElementById('part3-toast'); if(!n){n=document.createElement('div');n.id='part3-toast';n.className='store-toast';document.body.appendChild(n);} n.textContent=message;n.classList.add('is-visible');clearTimeout(n._timer);n._timer=setTimeout(()=>n.classList.remove('is-visible'),2300); }
  function init() {
    const root=document.getElementById('favorites-root'); if(!root) return;
    root.addEventListener('click',function(event){
      const remove=event.target.closest('[data-favorite-remove]');
      const compare=event.target.closest('[data-favorite-compare]');
      const cart=event.target.closest('[data-favorite-cart]');
      if(remove){utils.removeFromFavorites(remove.dataset.favoriteRemove); if(window.HimaLayout)window.HimaLayout.refreshCounts();render();toast(t('removed'));}
      if(compare){const r=utils.addToCompare(compare.dataset.favoriteCompare);toast(!r.ok&&r.reason==='limit'?t('limit'):r.reason==='exists'?t('exists'):r.ok?t('added'):t('limit'));if(window.HimaLayout)window.HimaLayout.refreshCounts();}
      if(cart){const id=cart.dataset.favoriteCart;const existed=utils.getCart().includes(id);const r=utils.addToCart(id);if(r.ok)toast(existed?t('cartExists'):t('cartAdded'));if(window.HimaLayout)window.HimaLayout.refreshCounts();}
    });
    render();
  }
  function refresh(){if(document.getElementById('favorites-root'))render();}
  window.HimaFavorites=Object.freeze({init:init,refresh:refresh});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
