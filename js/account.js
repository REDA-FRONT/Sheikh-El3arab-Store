(function(){
const {t,esc,icon,get,set}=U;
const acc=ACCOUNTS.find(a=>a.id===new URLSearchParams(location.search).get("id"));
const G=[["cars","car",/سيار|مكلارين|بوجاتي|\bcars?\b|McLaren|Bugatti/i],["gear","hard-hat",/خوذ|شنط|حقيب|helmet|\bbags?\b/i],["weapons","crosshair",/امفور|اسكار|ايكي|اكي ام|ام سفن|يو ام بي|عداد|أسلح|كيل|weapon|kill|counter|\b(M4|M7|M24|M416|AKM?|S12|UMP|SCAR)\b/i],["suits","shirt",/بدل|طقم|أطقم|بيجامة|جيرسي|تيشرت|سروال|suit|\bsets?\b|pajama|shirt|jersey|pants/i],["other","sparkles",/./]];
function video(v){if(v.type==="youtube"){const m=String(v.src).match(/(?:v=|youtu\.be\/|embed\/|shorts\/|^)([\w-]{11})(?:[?&#]|$)/);return m?`<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="YouTube" allowfullscreen></iframe>`:""}
return v.type==="telegram"&&v.src?`<a class="btn gold" target="_blank" rel="noopener" href="${esc(v.src)}">${icon("play")}${t("video")}</a>`:""}
function render(){const app=document.getElementById("app");
if(!acc){app.innerHTML=`<section class="wrap"><h1>${t("notFound")}</h1><p class="row"><a class="btn gold" href="store.html">${t("store")}</a></p></section>`;return}
const L=U.lang(),a=acc;document.title=a.id+" | "+t("name");
const box=document.createElement("div");box.innerHTML=Cards.card(a);const c=box.firstChild;
const cover=c.querySelector(".cover").outerHTML;c.querySelector(".cover").remove();c.querySelector('a[href^="account"]').remove();
const items=a.description[L].split(L==="ar"?"، ":", "),groups={};
items.forEach(x=>{const g=G.find(g=>g[2].test(x))[0];(groups[g]=groups[g]||[]).push(x)});
const msg=t("buyMsg")+" "+a.id+" - "+a.title[L];
const now=a.status==="available"?`<a class="btn gold shimmer" href="order.html?id=${a.id}">${t("buyNow")}</a>`:"";
const buy=`${now}<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(msg)}">${t("wa")}</a><a class="btn" data-tg target="_blank" rel="noopener" href="https://t.me/${CONFIG.TELEGRAM}">${t("tg")}</a>`;
const seen=get("seen",[]).filter(i=>i!==a.id);set("seen",[a.id,...seen].slice(0,5));
const old=seen.map(i=>ACCOUNTS.find(x=>x.id===i)).filter(Boolean);
document.body.classList.add("hasbar");
app.innerHTML=`<div class="wrap two"><div class="media">${cover}<div class="video">${video(a.video)}</div></div>
<div class="feats"><h2>${t("specs")}</h2>${G.filter(g=>groups[g[0]]).map(([k,i])=>`<div class="step"><h3>${icon(i)} ${t(k)}</h3><ul>${groups[k].map(x=>`<li><bdi>${esc(x)}</bdi></li>`).join("")}</ul></div>`).join("")}</div>
<div class="info">${c.outerHTML}<p class="row">${buy}<button id="share">${icon("share-2")}${t("share")}</button></p><h2>${t("desc")}</h2><p>${esc(a.description[L])}</p></div></div>
${old.length?`<section class="wrap"><h2>${t("seen")}</h2><p class="row">${old.map(x=>`<a class="btn" href="account.html?id=${esc(x.id)}">${esc(x.id)} - ${esc(x.title[L])}</a>`).join("")}</p></section>`:""}
<div class="buybar"><b>${U.prices(a)[0]}</b>${now}</div>`;
app.querySelectorAll("[data-tg]").forEach(e=>e.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(msg).then(()=>U.toast(t("copied"))).catch(()=>{})});
document.getElementById("share").onclick=()=>{if(navigator.share)navigator.share({title:a.title[L],url:location.href}).catch(()=>{});else navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>U.toast(t("linkCopied"))).catch(()=>{})};
Cards.reveal(".two .card")}
document.addEventListener("rerender",render);Layout.all();
})();
