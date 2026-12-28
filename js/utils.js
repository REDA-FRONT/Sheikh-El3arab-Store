window.U=(function(){
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem("sh_"+k));return v??d}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem("sh_"+k,JSON.stringify(v))}catch(e){}};
const lang=()=>get("lang","ar")==="en"?"en":"ar";
const cur=()=>get("cur","EGP")==="USD"?"USD":"EGP";
const t=k=>I18N[lang()][k]||k;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const egp=a=>a.priceEGP??Math.round(a.priceUSD*CONFIG.USD_RATE);
const usd=a=>a.priceUSD??Math.round(a.priceEGP/CONFIG.USD_RATE);
const fmt=n=>n.toLocaleString("en-US");
const prices=a=>{const e=fmt(egp(a))+" "+t("egp"),d="$"+fmt(usd(a));return cur()==="USD"?[d,e]:[e,d]};
const tier=a=>egp(a)<20000?"eco":egp(a)<=65000?"adv":"leg";
const icon=n=>`<i data-lucide="${n}" aria-hidden="true"></i>`;
const icons=()=>window.lucide&&lucide.createIcons();
function toast(m){let e=document.getElementById("toast");e.textContent=m;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),1800)}
const norm=s=>String(s).toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim();
return{norm,get,set,lang,cur,t,esc,egp,usd,fmt,prices,tier,icon,icons,toast}})();
