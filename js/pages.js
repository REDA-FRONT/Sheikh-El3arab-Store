(function(){
const {t}=U,key=document.body.dataset.page;
function render(){document.title=t(key)+" | "+t("name");
document.getElementById("app").innerHTML=key==="faq404"?`<section class="wrap"><h1>404: ${t(key)}</h1><p>${t("p404")}</p><p class="row"><a class="btn gold" href="index.html">${t("home")}</a><a class="btn" href="store.html">${t("store")}</a></p></section>`
:`<section class="wrap"><h1>${t("faq")}</h1><p>${t("faqSub")}</p>${[1,2,3,4,5,6,7,8].map(i=>`<details class="faq"><summary>${t("q"+i)}</summary><p>${t("a"+i)}</p></details>`).join("")}</section>`}
document.addEventListener("rerender",render);Layout.all();
})();
