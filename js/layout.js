(function(){
const {t,get,set,icon}=U;
const logo=()=>`<a class="brand" href="index.html"><img src="assets/logo-emblem.png" alt="" onerror="this.remove()"><span>${t("name")}</span></a>`;
function counts(){["fav","cmp","cart"].forEach(k=>{const e=document.getElementById("n-"+k);if(e)e.textContent=get(k,[]).length})}
function render(){
document.documentElement.lang=U.lang();document.documentElement.dir=U.lang()==="ar"?"rtl":"ltr";document.title=t("name")+" | "+t("slogan");
const nav=`<a href="index.html">${t("home")}</a><a href="store.html">${t("store")}</a><a href="index.html#rec">${t("rec")}</a><a href="index.html#how">${t("how")}</a><a href="sell.html">${t("sell")}</a><a href="request.html">${t("request")}</a><a href="faq.html">${t("faq")}</a>`;
document.getElementById("header").innerHTML=`<div class="wrap bar">${logo()}<nav id="nav">${nav}</nav><div class="tools">
<button id="lang" lang="${U.lang()==="ar"?"en":"ar"}">${U.lang()==="ar"?"EN":"ع"}</button><button id="cur">${U.cur()}</button>
${[["fav","heart"],["cmp","scale"],["cart","shopping-cart"]].map(([k,i])=>`<a class="stat" href="${{fav:"favorites",cmp:"compare",cart:"cart"}[k]}.html">${icon(i)}<small>${t(k)}</small><b id="n-${k}">0</b></a>`).join("")}
<button id="burger" aria-expanded="false" aria-controls="nav">${icon("menu")}<span>${t("menu")}</span></button></div></div>`;
document.getElementById("footer").innerHTML=`<div class="wrap">${logo()}<p>${t("slogan")}</p><p class="row">${nav}</p><p class="row"><a class="btn" target="_blank" rel="noopener" href="https://t.me/${CONFIG.TELEGRAM}">${t("tg")}</a><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.WHATSAPP}">${t("contact")}</a></p><p class="disc">${t("disc")}</p></div>`;
const b=document.getElementById("burger"),n=document.getElementById("nav");
const toggle=o=>{n.classList.toggle("open",o);b.setAttribute("aria-expanded",o)};
b.onclick=()=>toggle(!n.classList.contains("open"));n.onclick=()=>toggle(false);
document.getElementById("lang").onclick=()=>{set("lang",U.lang()==="ar"?"en":"ar");all()};
document.getElementById("cur").onclick=()=>{set("cur",U.cur()==="EGP"?"USD":"EGP");all()};
counts()}
function all(){render();document.dispatchEvent(new Event("rerender"));U.icons()}
window.Layout={all,counts};
})();
