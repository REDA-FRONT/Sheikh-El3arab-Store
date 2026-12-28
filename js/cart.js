(function(){
const {t,esc,get,fmt}=U,key=document.body.dataset.page;
function render(){
document.title=t(key)+" | "+t("name");const L=U.lang(),list=get(key,[]).map(i=>ACCOUNTS.find(a=>a.id===i)).filter(Boolean);
let html;
if(!list.length)html=`<p>${t("noItems")}</p><p class="row"><a class="btn gold" href="store.html">${t("store")}</a></p>`;
else if(key==="fav")html=`<div class="grid">${list.map(Cards.card).join("")}</div>`;
else{const total=list.filter(a=>a.status==="available").reduce((s,a)=>s+(U.cur()==="USD"?U.usd(a):U.egp(a)),0);
html=list.map(a=>`<div class="step line"><a href="account.html?id=${a.id}"><b>${a.id}</b> ${esc(a.title[L])}${a.status!=="available"?` (${t("unavailable")})`:""}</a><b>${U.prices(a)[0]}</b><button data-k="cart" data-id="${a.id}">${t("remove")}</button></div>`).join("")+
`<p class="price"><span>${t("total")}</span><b>${U.cur()==="USD"?"$"+fmt(total):fmt(total)+" "+t("egp")}</b></p><p class="row"><a class="btn gold shimmer" href="order.html">${t("checkout")}</a></p>`}
document.getElementById("app").innerHTML=`<section class="wrap"><h1>${t(key)}</h1>${html}</section>`;U.icons()}
document.addEventListener("click",e=>{if(e.target.closest(`[data-k="${key}"]`))render()});
document.addEventListener("rerender",render);Layout.all();
})();
