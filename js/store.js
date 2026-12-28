(function(){
const {t,esc,norm}=U;
const F={q:"searchL",min:"min",max:"max",tier:"tier",level:"minLevel",myth:"minMyth",lab:"minLab",col:"minCol",status:"status"};
const P=new URLSearchParams(location.search),st={sort:P.get("sort")||"new"};
Object.keys(F).forEach(k=>st[k]=P.get(k)||"");
let base=P.get("cur")==="USD"||P.get("cur")==="EGP"?P.get("cur"):U.cur();
const price=a=>U.cur()==="USD"?U.usd(a):U.egp(a);
const shown=k=>{const v=st[k];if((k!=="min"&&k!=="max")||v===""||base===U.cur())return v;const n=U.cur()==="USD"?v/CONFIG.USD_RATE:v*CONFIG.USD_RATE;return String((k==="min"?Math.floor:Math.ceil)(n))};
function rebase(){if(base!==U.cur()){const a=shown("min"),b=shown("max");st.min=a;st.max=b;base=U.cur()}}
const least=(v,n)=>n===""||(v!=null&&v>=+n);
function list(){const q=norm(st.q),min=shown("min"),max=shown("max");
const out=ACCOUNTS.filter(a=>(!q||norm([a.id,a.title.ar,a.title.en,a.description.ar,a.description.en].join(" ")).includes(q))
&&least(price(a),min)&&(max===""||price(a)<=+max)&&(!st.tier||U.tier(a)===st.tier)&&least(a.level,st.level)&&least(a.mythicCount,st.myth)&&least(a.labCount,st.lab)&&least(a.collection,st.col)&&(!st.status||a.status===st.status));
const [f,dir]={new:[a=>a.order,-1],up:[price,1],down:[price,-1],byMyth:[a=>a.mythicCount,-1],byLevel:[a=>a.level,-1]}[st.sort]||[a=>a.order,-1];
return out.sort((a,b)=>f(a)==null?(f(b)==null?0:1):f(b)==null?-1:(f(a)-f(b))*dir)}
const $=s=>document.querySelector(s);
function save(){const p=new URLSearchParams();Object.entries(st).forEach(([k,v])=>{if(v!==""&&!(k==="sort"&&v==="new"))p.set(k,v)});if(st.min||st.max)p.set("cur",base);
try{history.replaceState(null,"",location.pathname+(p.toString()?"?"+p:""))}catch(e){}}
function update(){const r=list(),on=Object.keys(F).filter(k=>st[k]!=="");
$("#res").innerHTML=r.length?r.map(Cards.card).join(""):`<div class="step"><p>${t("empty")}</p><button data-clear>${t("clear")}</button></div>`;
$("#count").textContent=t("results")+": "+r.length;$("#done").textContent=t("show")+" ("+r.length+")";$("#open").textContent=t("filters")+(on.length?" ("+on.length+")":"");
$("#chips").innerHTML=on.map(k=>{const v=k==="tier"?t(st[k]):k==="status"?t("st_"+st[k]):shown(k);return`<button data-rm="${k}">${t(F[k])}: <bdi>${esc(v)}</bdi> ✕</button>`}).join("")+(on.length?`<button data-clear>${t("clear")}</button>`:"");
save();U.icons()}
function field(k){const label=t(F[k])+(k==="min"||k==="max"?` (${U.cur()==="USD"?"$":t("egp")})`:"");
if(k==="tier"||k==="status"){const o=k==="tier"?["eco","adv","leg"].map(v=>[v,t(v)]):[...new Set(ACCOUNTS.map(a=>a.status))].map(v=>[v,t("st_"+v)]);
return`<label>${label}<select name="${k}"><option value="">${t("all")}</option>${o.map(([v,n])=>`<option value="${v}" ${st[k]===v?"selected":""}>${n}</option>`).join("")}</select></label>`}
const vals=k==="min"||k==="max"?ACCOUNTS.map(price):k==="level"?ACCOUNTS.map(a=>a.level).filter(x=>x!=null):null;
const hint=vals?(k==="max"?Math.max(...vals):Math.min(...vals)):"";
return`<label>${label}<input name="${k}" type="${k==="q"?"search":"number"}" ${k==="q"?"":'min="0" step="any" inputmode="decimal"'} placeholder="${hint}" value="${esc(shown(k))}"></label>`}
function sheet(o){$("#panel").classList.toggle("open",o);$("#open").setAttribute("aria-expanded",o)}
function render(){document.title=t("store")+" | "+t("name");
$("#app").innerHTML=`<section class="wrap"><h1>${t("store")}</h1>${field("q")}
<div class="row"><button id="open" aria-controls="panel" aria-expanded="false"></button><label class="sort">${t("sort")}<select id="sort">${["new","up","down","byMyth","byLevel"].map(v=>`<option value="${v}" ${st.sort===v?"selected":""}>${t(v)}</option>`).join("")}</select></label></div>
<div id="chips" class="row"></div><p id="count" role="status"></p>
<div class="shop"><aside id="panel">${["min","max","tier","level","myth","lab","col","status"].map(field).join("")}<button id="done" class="gold"></button></aside><div id="res" class="grid"></div></div></section>`;
$("#app").oninput=e=>{const el=e.target;if(el.id==="sort")st.sort=el.value;else if(el.name){if(el.name==="min"||el.name==="max")rebase();st[el.name]=el.value}else return;update()};
$("#open").onclick=()=>sheet(true);$("#done").onclick=()=>sheet(false);
update();Cards.reveal("#res .card")}
document.addEventListener("click",e=>{const rm=e.target.closest("[data-rm]"),all=e.target.closest("[data-clear]");if(!rm&&!all)return;
(rm?[rm.dataset.rm]:Object.keys(F)).forEach(k=>{st[k]="";const el=document.querySelector(`[name="${k}"]`);if(el)el.value=""});update()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")sheet(false)});
document.addEventListener("rerender",render);Layout.all();
})();
