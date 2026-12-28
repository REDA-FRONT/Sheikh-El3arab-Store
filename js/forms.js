(function(){
const {t,esc,get}=U,page=document.body.dataset.page,v={};
const F={order:["name","phone","notes"],request:["name","phone","budget","wanted","notes"],sell:["name","phone","level","myth","link","asking","notes"]}[page];
const one=new URLSearchParams(location.search).get("id");
const items=()=>(one?[one]:get("cart",[])).map(i=>ACCOUNTS.find(a=>a.id===i&&a.status==="available")).filter(Boolean);
function message(){const L=U.lang(),lines=[t(page+"Msg")];
if(page==="order")items().forEach(a=>lines.push(`${a.id} - ${a.title[L]} - ${U.prices(a)[0]}`));
F.forEach(k=>{if((v[k]||"").trim())lines.push(t(k==="name"?"myName":k)+": "+v[k].trim())});return lines.join("\n")}
const valid=()=>(v.name||"").trim().length>1&&/^\+?\d{8,15}$/.test((v.phone||"").replace(/[\s-]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)));
function render(){document.title=t(page)+" | "+t("name");const app=document.getElementById("app"),L=U.lang();
if(page==="order"&&!items().length){app.innerHTML=`<section class="wrap"><h1>${t(page)}</h1><p>${t("noItems")}</p><p class="row"><a class="btn gold" href="store.html">${t("store")}</a></p></section>`;return}
app.innerHTML=`<section class="wrap narrow"><h1>${t(page)}</h1>
${page==="order"?items().map(a=>`<div class="step line"><span><b>${a.id}</b> ${esc(a.title[L])}</span><b>${U.prices(a)[0]}</b></div>`).join(""):""}
${page==="sell"?`<p>${t("noPass")}</p>`:""}
${F.map(k=>`<label>${t(k==="name"?"myName":k)}${k==="name"||k==="phone"?" *":""}${k==="notes"?`<textarea name="${k}">${esc(v[k])}</textarea>`:`<input name="${k}" value="${esc(v[k])}" ${k==="phone"?'type="tel" autocomplete="tel"':""}>`}</label>`).join("")}
<p id="err" role="alert" hidden>${t("needed")}</p><pre id="preview"></pre>
<p class="row"><a class="btn gold" data-send="wa" target="_blank" rel="noopener">${t("sendWa")}</a><a class="btn" data-send="tg" target="_blank" rel="noopener">${t("sendTg")}</a></p></section>`;
const update=()=>{const m=message();app.querySelector("#preview").textContent=m;
app.querySelector('[data-send="wa"]').href=`https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(m)}`;
app.querySelector('[data-send="tg"]').href=`https://t.me/${CONFIG.TELEGRAM}`};
app.oninput=e=>{if(e.target.name){v[e.target.name]=e.target.value;app.querySelector("#err").hidden=true;update()}};
app.querySelectorAll("[data-send]").forEach(a=>a.onclick=e=>{if(!valid()){e.preventDefault();app.querySelector("#err").hidden=false;return}
if(a.dataset.send==="tg"&&navigator.clipboard)navigator.clipboard.writeText(message()).then(()=>U.toast(t("copied"))).catch(()=>{})});
update()}
document.addEventListener("rerender",render);Layout.all();
})();
