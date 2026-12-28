(function(){
const {t,esc,get,set,fmt}=U;
const known=l=>[...new Set(l)].filter(i=>ACCOUNTS.some(a=>a.id===i)).slice(0,3);
const fromUrl=new URLSearchParams(location.search).get("ids");
let ids=known(fromUrl?fromUrl.split(","):get("cmp",[])),diff=false;
const price=a=>U.cur()==="USD"?U.usd(a):U.egp(a),money=n=>n==null?null:U.cur()==="USD"?"$"+fmt(n):fmt(n)+" "+t("egp");
function render(){
document.title=t("cmp")+" | "+t("name");const app=document.getElementById("app"),L=U.lang(),list=ids.map(i=>ACCOUNTS.find(a=>a.id===i));
if(!list.length){app.innerHTML=`<section class="wrap"><h1>${t("cmp")}</h1><p>${t("noCmp")}</p><p class="row"><a class="btn gold" href="store.html">${t("store")}</a></p></section>`;return}
const rows=[["price",price,-1,money],["per100",a=>a.mythicCount?Math.round(price(a)*100/a.mythicCount):null,-1,money],["level",a=>a.level,1],["myth",a=>a.mythicCount,1],["col",a=>a.collection,1],["lab",a=>a.labCount,1],["link",a=>a.link?a.link[L]:null,0]];
const body=rows.map(([k,f,dir,show])=>{const v=list.map(f);if(diff&&list.length>1&&v.every(x=>x===v[0]))return"";
const n=v.filter(x=>typeof x==="number"),best=dir&&n.length>1&&new Set(n).size>1?(dir>0?Math.max(...n):Math.min(...n)):null;
return`<tr><th scope="row">${t(k)}</th>${v.map(x=>`<td class="${x!=null&&x===best?"best":""}">${x==null?t("na"):esc(show?show(x):x)}</td>`).join("")}</tr>`}).join("");
app.innerHTML=`<section class="wrap"><h1>${t("cmp")}</h1><p class="row"><label class="check"><input type="checkbox" id="diff" ${diff?"checked":""}>${t("diff")}</label><button id="share">${t("shareCmp")}</button></p>
<div class="scroll"><table><tr><td></td>${list.map(a=>`<th><a href="account.html?id=${a.id}">${a.id}</a><p>${esc(a.title[L])}</p><button data-del="${a.id}">${t("remove")}</button></th>`).join("")}</tr>${body}</table></div></section>`;
document.getElementById("diff").onchange=e=>{diff=e.target.checked;render()};
document.getElementById("share").onclick=()=>{const url=location.href.split("?")[0]+"?ids="+ids.join(",");
if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>U.toast(t("linkCopied"))).catch(()=>{});
try{history.replaceState(null,"","?ids="+ids.join(","))}catch(e){}};
app.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const d=b.dataset.del;ids=ids.filter(i=>i!==d);set("cmp",get("cmp",[]).filter(i=>i!==d));
if(fromUrl)try{history.replaceState(null,"",ids.length?"?ids="+ids.join(","):location.pathname)}catch(e){}
Layout.counts();render();U.icons()})}
document.addEventListener("rerender",render);Layout.all();
})();
