(function () {
  'use strict';
  const utils = window.HimaUtils;
  let observer = null;
  function lang() { return utils.getLanguage(); }
  function esc(v) { return utils.escapeHTML(v); }
  function t(key) { return window.HimaI18n.t(key, lang()); }
  function reveal(scope) {
    const elements = (scope || document).querySelectorAll('.reveal:not(.is-visible)');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { elements.forEach(el => el.classList.add('is-visible')); return; }
    if (!observer) observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), {threshold:.08});
    elements.forEach(el => observer.observe(el));
  }
  function renderAccounts() {
    const host = document.getElementById('home-accounts');
    if (!host) return;
    const accounts = utils.getAccounts().slice().sort((a,b) => Number(a.order || 9999)-Number(b.order || 9999));
    host.innerHTML = accounts.length ? accounts.map(utils.createAccountCard).join('') : '<p class="empty-note">لا توجد حسابات معروضة حاليًا.</p>';
    if (window.HimaLayout) window.HimaLayout.icons(host);
    reveal(host);
  }
  function renderCounts() {
    const counts = {all:0,economy:0,advanced:0,legendary:0};
    utils.getAccounts().forEach(account => { counts.all++; const category=utils.getCategory(account); if (counts[category] !== undefined) counts[category]++; });
    Object.keys(counts).forEach(key => document.querySelectorAll('[data-category-count="'+key+'"]').forEach(node => { node.textContent = counts[key] + (lang()==='ar' ? ' حساب' : ' accounts'); }));
    Object.keys(counts).forEach(key => document.querySelectorAll('[data-store-category-count="'+key+'"]').forEach(node => { node.textContent = String(counts[key]); }));
  }
  function recommendation(event) {
    const input=document.getElementById('recommend-budget'), priorityInput=document.getElementById('recommend-priority'), host=document.getElementById('recommendation-result');
    if (!input || !priorityInput || !host) return;
    const budget=Number(input.value), currency=utils.getCurrency(), priority=priorityInput.value;
    if (!input.value.trim() || !Number.isFinite(budget) || budget<=0) { host.hidden=false; host.innerHTML='<p class="finder-feedback">'+esc(lang()==='ar'?'اكتب ميزانية صحيحة أكبر من صفر.':'Enter a valid budget greater than zero.')+'</p>'; input.focus(); return; }
    const candidates=utils.getAccounts().filter(account=>account.status==='available' && utils.getAccountPrice(account,currency)!==null && utils.getAccountPrice(account,currency)<=budget);
    candidates.sort((a,b)=>{const av=utils.validNumber(a[priority])?Number(a[priority]):-1;const bv=utils.validNumber(b[priority])?Number(b[priority]):-1;return bv-av || (utils.getAccountPrice(a,currency)-utils.getAccountPrice(b,currency));});
    if (!candidates.length) { host.hidden=false; host.innerHTML='<p class="finder-feedback">'+esc(lang()==='ar'?'مفيش حساب متاح داخل الميزانية دي حاليًا.':'No available account currently matches this budget.')+'</p>'; return; }
    const account=candidates[0], title=account.title && (account.title[lang()]||account.title.ar||account.title.en)||account.id;
    const reason=priority==='labCount'?'المختبر الأعلى ضمن ميزانيتك':priority==='level'?'أعلى لفل ضمن ميزانيتك':priority==='collection'?'أكبر مجموعات ضمن ميزانيتك':'أعلى عدد ميثك ضمن ميزانيتك';
    host.hidden=false;
    host.innerHTML='<div class="finder-result-card"><span class="finder-result-kicker">'+esc(lang()==='ar'?'الترشيح الأنسب':'Your best match')+'</span><span class="account-code">'+esc(account.id)+'</span><h3>'+esc(title)+'</h3><p>'+esc(lang()==='ar'?reason:'Best match for your selected priority and budget.')+'</p><strong>'+esc(utils.formatPrice(account,currency,lang()))+'</strong><a class="button button-primary button-small" href="account.html?id='+encodeURIComponent(account.id)+'">'+esc(lang()==='ar'?'عرض التفاصيل':'View details')+'</a></div>';
    if(window.HimaLayout) window.HimaLayout.icons(host);
  }
  function bind() {
    const host=document.getElementById('home-accounts');
    if(host && !host.dataset.favoriteBound){ host.dataset.favoriteBound='true'; host.addEventListener('click',event=>{ const button=event.target.closest('[data-card-favorite]'); if(!button)return; const id=button.getAttribute('data-card-favorite'); const existed=utils.getFavorites().includes(id); const ok=utils.addToFavorites(id); const msg=!ok?(lang()==='ar'?'تعذر حفظ المفضلة.':'Could not save favorite.'):(existed?(lang()==='ar'?'الحساب محفوظ بالفعل.':'Already saved.'):(lang()==='ar'?'تمت الإضافة للمفضلة.':'Added to favorites.')); toast(msg); if(window.HimaLayout)window.HimaLayout.refreshCounts(); }); }
    const form=document.getElementById('recommend-form'); if(form && !form.dataset.bound){form.dataset.bound='true';form.addEventListener('submit',event=>{event.preventDefault();recommendation(event);});}
  }
  function toast(message){let node=document.getElementById('home-toast');if(!node){node=document.createElement('div');node.id='home-toast';node.className='toast-message';node.setAttribute('role','status');document.body.appendChild(node);}node.textContent=message;node.hidden=false;clearTimeout(node._timer);node._timer=setTimeout(()=>node.hidden=true,2200);}
  function refresh(){renderAccounts();renderCounts();const label=document.getElementById('recommend-budget-currency');if(label)label.textContent=utils.getCurrency();reveal(document);}
  function init(){bind();refresh();}
  window.HimaHome=Object.freeze({init,refresh,observe:reveal});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
