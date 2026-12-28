(function(){
const {t,esc,icon,get,set}=U,{card}=Cards;
function render(){
document.getElementById("app").innerHTML=`
<section class="hero"><div class="wrap"><img class="banner" src="assets/logo-hero.jpg" width="640" height="640" alt="${t("name")}" onerror="this.outerHTML='<p class=fallback>'+this.alt+'</p>'">
<div><h1>${t("heroT")}</h1><p class="slogan">${t("slogan")}</p><p>${t("heroP")}</p><p class="row"><a class="btn gold shimmer" href="store.html">${t("browse")}</a><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.WHATSAPP}">${t("contact")}</a></p></div></div></section>
<section class="wrap" id="cats"><h2>${t("cats")}</h2><div class="grid">${[["eco","coins"],["adv","swords"],["leg","crown"]].map(([k,i])=>`<a class="cat ${k}" href="store.html?tier=${k}">${icon(i)}<h3>${t(k)}</h3><p>${t(k+"R")}</p><p>${t("count")}: <b>${ACCOUNTS.filter(a=>U.tier(a)===k).length}</b></p></a>`).join("")}</div></section>
<section class="wrap" id="latest"><h2>${t("latest")}</h2><div class="grid">${[...ACCOUNTS].sort((a,b)=>b.order-a.order).map(card).join("")}</div></section>`;
extras();Cards.reveal(".card,.cat,.step,.faq")}
document.addEventListener("rerender",render);Layout.all();

var q="",rb=null,rp="mythicCount";
function extras(){
const L=U.lang(),$=s=>document.querySelector(s),hero=$(".hero");
hero.insertAdjacentHTML("afterbegin",`<div class="dust" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${(i*7)%11}s"></i>`).join("")}</div>`);
const feats=ACCOUNTS.flatMap(a=>a.description[L].split(L==="ar"?"، ":", ").slice(0,2)).map(x=>`<span><bdi>${esc(x)}</bdi></span>`).join("");
hero.insertAdjacentHTML("afterend",`<div class="marquee" dir="ltr"><div><p>${feats}</p><p aria-hidden="true">${feats}</p></div></div>
<section class="wrap" id="search"><h2><label for="q">${t("search")}</label></h2><input id="q" type="search" placeholder="${t("searchP")}" value="${esc(q)}"><p id="none" role="status" hidden>${t("none")}</p></section>`);
const find=()=>{q=$("#q").value;const n=U.norm(q);let shown=0;
document.querySelectorAll("#latest [data-card]").forEach(c=>{const a=ACCOUNTS.find(x=>x.id===c.dataset.card),hit=U.norm([a.id,a.title.ar,a.title.en,a.description.ar,a.description.en].join(" ")).includes(n);c.hidden=!hit;if(hit){shown++;if(n)c.classList.remove("blur")}});
$("#none").hidden=shown>0};
$("#q").oninput=find;$("#q").onkeydown=e=>{if(e.key==="Enter")location.href="store.html?q="+encodeURIComponent(q)};
const C=U.cur();if(rb&&rb.c!==C)rb={c:C,v:Math.round(C==="USD"?rb.v/CONFIG.USD_RATE:rb.v*CONFIG.USD_RATE)};
const msg=t("msg");
$("#app").insertAdjacentHTML("beforeend",`<section class="wrap" id="rec"><h2>${t("rec")}</h2><form id="rf" class="row" novalidate>
<label>${t("budget")} (${C==="USD"?"$":t("egp")})<input id="rb" type="number" min="1" inputmode="numeric" value="${rb?rb.v:""}"></label>
<label>${t("prio")}<select id="rp">${[["mythicCount","myth"],["labCount","lab"],["level","level"]].map(([v,k])=>`<option value="${v}" ${v===rp?"selected":""}>${t(k)}</option>`).join("")}</select></label>
<button class="gold">${t("go")}</button></form><div id="ro" class="grid" aria-live="polite"></div></section>
<section class="wrap" id="how"><h2>${t("how")}</h2><ol class="grid">${[1,2,3,4].map(i=>`<li class="step"><b>${i}</b><h3>${t("s"+i)}</h3><p>${t("s"+i+"p")}</p></li>`).join("")}</ol></section>
<section class="wrap" id="sell"><h2>${t("sell")}</h2><p>${t("sellP")}</p><pre>${esc(msg)}</pre><p class="row"><a class="btn gold" id="stg" target="_blank" rel="noopener" href="https://t.me/${CONFIG.TELEGRAM}">${t("tg")}</a><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(msg)}">${t("contact")}</a><a class="btn" href="sell.html">${t("sellForm")}</a></p></section>
<section class="wrap" id="faq"><h2>${t("faq")}</h2>${[1,2,3,4].map(i=>`<details class="faq"><summary>${t("q"+i)}</summary><p>${t("a"+i)}</p></details>`).join("")}</section>`);
$("#stg").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(msg).then(()=>U.toast(t("copied"))).catch(()=>{})};
const recommend=()=>{const out=$("#ro");if(!rb||!(rb.v>0)){out.innerHTML=`<p>${t("bad")}</p>`;return}
const price=a=>C==="USD"?U.usd(a):U.egp(a),fit=ACCOUNTS.filter(a=>a.status==="available"&&price(a)<=rb.v&&a[rp]!=null).sort((a,b)=>b[rp]-a[rp]||price(a)-price(b));
if(!fit.length){const min=Math.min(...ACCOUNTS.map(price));out.innerHTML=`<p>${t("noFit")}: <b>${U.fmt(min)} ${C==="USD"?"$":t("egp")}</b></p>`;return}
const k={mythicCount:"myth",labCount:"lab",level:"level"}[rp];
out.innerHTML=`<p>${t("why").replace("{k}",t(k)).replace("{v}",fit[0][rp]).replace("{n}",fit.length)}</p>`+card(fit[0]);U.icons()};
$("#rf").onsubmit=e=>{e.preventDefault();rb={c:C,v:Number($("#rb").value)};rp=$("#rp").value;recommend()};
if(rb)recommend();find()}
})();
