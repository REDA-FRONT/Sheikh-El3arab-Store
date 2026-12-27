(function () {
  'use strict';
  const utils = window.HimaUtils;
  const copy = {
    ar: { title: 'سلة الحسابات', intro: 'راجع اختياراتك والأسعار قبل إرسال الطلب.', empty: 'السلة فارغة حاليًا.', browse: 'تصفح الحسابات', details: 'التفاصيل', remove: 'إزالة', price: 'السعر', total: 'الإجمالي', checkout: 'متابعة الطلب', available: 'متاح', reserved: 'محجوز', sold: 'مباع', removed: 'تم حذف الحساب من السلة.', clear: 'إفراغ السلة', subtotal: 'إجمالي الأسعار المعروضة' },
    en: { title: 'Account cart', intro: 'Review your selections and prices before sending your request.', empty: 'Your cart is currently empty.', browse: 'Browse accounts', details: 'Details', remove: 'Remove', price: 'Price', total: 'Total', checkout: 'Continue to order', available: 'Available', reserved: 'Reserved', sold: 'Sold', removed: 'Account removed from cart.', clear: 'Clear cart', subtotal: 'Total listed prices' }
  };
  function lang(){return utils.getLanguage();} function t(k){return copy[lang()][k]||copy.ar[k];} function esc(v){return utils.escapeHTML(v);}
  function titleOf(a){const x=a.title||{};return x[lang()]||x.ar||x.en||a.id;}
  function render(){
    const root=document.getElementById('cart-root');if(!root)return;
    const accounts=utils.getCart().map(utils.getAccountById).filter(Boolean);
    if(!accounts.length){root.innerHTML='<div class="empty-panel"><span class="empty-mark">🛒</span><h2>'+esc(t('empty'))+'</h2><a class="button button-gold" href="store.html">'+esc(t('browse'))+'</a></div>';return;}
    let totalEGP=0,totalUSD=0,hasEGP=false,hasUSD=false;
    const cards=accounts.map(function(a){
      const egp=utils.getAccountPrice(a,'EGP'),usd=utils.getAccountPrice(a,'USD');
      if(egp!==null){totalEGP+=egp;hasEGP=true;} if(usd!==null){totalUSD+=usd;hasUSD=true;}
      const dual=utils.formatDualPrice(a,lang());
      const status=copy[lang()][a.status]||a.status;
      return '<article class="saved-card cart-item"><div class="saved-card-top"><span class="account-id">'+esc(a.id)+'</span><span class="status-pill status-'+esc(a.status)+'">'+esc(status)+'</span></div><h2>'+esc(titleOf(a))+'</h2>'+(dual?'<p class="saved-card-price">'+esc(dual)+'</p>':'')+'<div class="saved-card-actions"><a class="button button-outline button-small" href="account.html?id='+encodeURIComponent(a.id)+'">'+esc(t('details'))+'</a><button type="button" class="button button-danger-soft button-small" data-cart-remove="'+esc(a.id)+'">'+esc(t('remove'))+'</button></div></article>';
    }).join('');
    const totals=(hasEGP?'<div class="cart-total-line"><span>EGP</span><strong>'+esc(utils.formatMoney(totalEGP,'EGP',lang()))+'</strong></div>':'')+(hasUSD?'<div class="cart-total-line"><span>USD</span><strong>'+esc(utils.formatMoney(totalUSD,'USD',lang()))+'</strong></div>':'');
    root.innerHTML='<div class="cart-layout"><div class="cart-items">'+cards+'</div><aside class="cart-summary"><span class="section-kicker">'+esc(t('total'))+'</span><h2>'+esc(t('subtotal'))+'</h2>'+totals+'<p class="form-hint">'+esc(accounts.length)+' · '+esc(lang()==='ar'?'حسابات':'accounts')+'</p><a class="button button-gold button-wide" href="order.html">'+esc(t('checkout'))+'</a><button class="button button-danger-soft button-wide" type="button" id="cart-clear">'+esc(t('clear'))+'</button></aside></div>';
    if(window.HimaLayout)window.HimaLayout.icons(root);
  }
  function toast(message){let n=document.getElementById('part3-toast');if(!n){n=document.createElement('div');n.id='part3-toast';n.className='store-toast';document.body.appendChild(n);}n.textContent=message;n.classList.add('is-visible');clearTimeout(n._timer);n._timer=setTimeout(()=>n.classList.remove('is-visible'),2300);}
  function init(){const root=document.getElementById('cart-root');if(!root)return;root.addEventListener('click',function(e){const remove=e.target.closest('[data-cart-remove]');if(remove){utils.removeFromCart(remove.dataset.cartRemove);if(window.HimaLayout)window.HimaLayout.refreshCounts();render();toast(t('removed'));}if(e.target.closest('#cart-clear')){utils.storageSet(window.SHEIKH_CONFIG.STORAGE_KEYS.cart,[]);if(window.HimaLayout)window.HimaLayout.refreshCounts();render();}});render();}
  function refresh(){if(document.getElementById('cart-root'))render();}
  window.HimaCart=Object.freeze({init:init,refresh:refresh});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
