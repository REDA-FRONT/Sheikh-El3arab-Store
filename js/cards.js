(function(){
const {t,esc,icon,get,set}=U;
function card(a){
const L=U.lang(),[p,s]=U.prices(a),tr=U.tier(a),id=esc(a.id);
const specs=[["trending-up","level",a.level],["gem","myth",a.mythicCount],["library","col",a.collection],["flask-conical","lab",a.labCount],["link","link",a.link&&a.link[L]]].filter(x=>x[2]!=null);
const acts=[["fav","heart","addFav"],["cmp","scale","addCmp"],["cart","shopping-cart","addCart"]];
return `<article class="card ${tr}" data-card="${id}">
<div class="cover"><img src="assets/logo-emblem.png" alt="" onerror="this.remove()"><strong dir="ltr">${id}</strong></div>
<div class="body"><span class="tier">${tr==="leg"?icon("crown"):""}${t(tr)}</span>${a.status!=="available"?`<span class="tier">${t("st_"+a.status)}</span>`:""}<h3>${esc(a.title[L])}</h3>
<dl>${specs.map(([i,k,v])=>`<div>${icon(i)}<dt>${t(k)}</dt><dd ${typeof v==="number"?`data-n="${v}"`:""}>${esc(v)}</dd></div>`).join("")}</dl>
<p class="price"><b>${p}</b><span>${s}</span></p>
<a class="btn shimmer" href="account.html?id=${id}">${t("details")}</a>
<div class="acts">${acts.map(([k,i,l])=>`<button data-k="${k}" data-id="${id}" aria-pressed="${get(k,[]).includes(a.id)}">${icon(i)}<span>${t(l)}</span></button>`).join("")}</div></div></article>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b)return;
const k=b.dataset.k,id=b.dataset.id;let l=get(k,[]);const has=l.includes(id);
if(!has&&k==="cmp"&&l.length>=3)return U.toast(t("max3"));
l=has?l.filter(x=>x!==id):[...l,id];set(k,l);document.querySelectorAll(`[data-k="${k}"][data-id="${id}"]`).forEach(x=>x.setAttribute("aria-pressed",!has));Layout.counts();U.toast(t(has?"removed":"added"))});
function tick(el){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
el.querySelectorAll("[data-n]").forEach(d=>{const n=+d.dataset.n,dec=n%1?1:0,t0=performance.now();
const step=now=>{const p=Math.max(0,Math.min(1,(now-t0)/800));d.textContent=(n*p).toFixed(dec);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
function reveal(sel){if(!window.IntersectionObserver)return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("blur");tick(e.target);io.unobserve(e.target)}}));
document.querySelectorAll(sel).forEach(e=>{e.classList.add("blur");io.observe(e)})}
window.Cards={card,reveal};
})();
