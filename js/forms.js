(function () {
  'use strict';
  const utils = window.HimaUtils;
  const copy = {
    ar: {
      orderTitle: 'إرسال طلب الحسابات', contactDetails: 'بيانات التواصل', orderIntro: 'راجع الحسابات المختارة واترك بيانات التواصل لإرسال رسالة جاهزة للمتجر.', orderEmpty: 'لم يتم اختيار حسابات. اختر حسابًا من المتجر أو أضفه إلى السلة.', browse: 'تصفح الحسابات', summary: 'ملخص الطلب', selected: 'الحسابات المختارة', priceEGP: 'الإجمالي بالجنيه', priceUSD: 'الإجمالي بالدولار', name: 'الاسم', phone: 'رقم واتساب', notes: 'ملاحظات إضافية', namePlaceholder: 'اكتب اسمك', phonePlaceholder: 'مثال: 010xxxxxxxx', notesPlaceholder: 'اكتب أي تفاصيل إضافية...', sendWhatsApp: 'إرسال عبر واتساب', sendTelegram: 'إرسال عبر تليجرام', formError: 'راجع البيانات المطلوبة قبل الإرسال.', nameError: 'اكتب الاسم.', phoneError: 'اكتب رقم واتساب صحيحًا من 8 إلى 15 رقمًا.', requestTitle: 'اطلب حساب بمواصفاتك', requestIntro: 'اكتب الميزانية والمواصفات الأساسية التي تبحث عنها.', budget: 'الميزانية', budgetPlaceholder: 'الحد الأقصى للميزانية', priority: 'أهم مواصفة', mythic: 'عدد الميثك', lab: 'المختبر', level: 'اللفل', minLevel: 'اللفل المطلوب (اختياري)', specs: 'المواصفات المطلوبة', specsPlaceholder: 'اكتب المواصفات التي تبحث عنها...', requestNotes: 'ملاحظات', requestNotesPlaceholder: 'أي تفاصيل أخرى...', sendRequest: 'إرسال طلب المواصفات', budgetError: 'اكتب ميزانية رقمية أكبر من صفر.', levelError: 'اللفل يجب أن يكون رقمًا صحيحًا موجبًا.', specsError: 'اكتب المواصفات المطلوبة.', sellTitle: 'اعرض حسابك للبيع', sellIntro: 'أرسل معلومات الحساب الأساسية حتى يراجع المتجر طلبك ويتواصل معك.', accountTitle: 'عنوان مختصر للحساب', accountTitlePlaceholder: 'مثال: عدد الميثك واللفل وأبرز ميزة', accountCode: 'كود الحساب (اختياري)', accountCodePlaceholder: 'إن وجد', accountLevel: 'اللفل', mythicCount: 'عدد الميثك', collection: 'المجموعات', labCount: 'المختبر', price: 'السعر المطلوب', linkMethod: 'طريقة الربط (اختياري)', linkPlaceholder: 'اكتب طريقة الربط بدون أي بيانات دخول', details: 'وصف الحساب والمميزات', detailsPlaceholder: 'اكتب التفاصيل المتوفرة عن الحساب...', video: 'رابط فيديو الحساب (اختياري)', videoPlaceholder: 'رابط فيديو عام أو منشور الحساب', sendListing: 'إرسال عرض الحساب', numericError: 'تحقق من القيم الرقمية المدخلة.', videoError: 'رابط الفيديو يجب أن يبدأ بـ https:// أو http://.', copyPrompt: 'تم نسخ نص الرسالة. الصقه في محادثة تليجرام المفتوحة.', copyError: 'تعذر نسخ الرسالة تلقائيًا. انسخ النص الظاهر ثم أرسله في تليجرام.', messageFallback: 'نص الرسالة الجاهز', statusAvailable: 'متاح', statusReserved: 'محجوز', statusSold: 'مباع', noPrice: 'غير مذكور'
    },
    en: {
      orderTitle: 'Send account request', contactDetails: 'Contact details', orderIntro: 'Review the selected accounts and enter your contact details to prepare a message for the store.', orderEmpty: 'No accounts selected. Browse the store or add an account to your cart.', browse: 'Browse accounts', summary: 'Order summary', selected: 'Selected accounts', priceEGP: 'Total in EGP', priceUSD: 'Total in USD', name: 'Name', phone: 'WhatsApp number', notes: 'Additional notes', namePlaceholder: 'Enter your name', phonePlaceholder: 'Example: 010xxxxxxxx', notesPlaceholder: 'Add any extra details...', sendWhatsApp: 'Send via WhatsApp', sendTelegram: 'Send via Telegram', formError: 'Check the required fields before sending.', nameError: 'Enter your name.', phoneError: 'Enter a valid WhatsApp number with 8 to 15 digits.', requestTitle: 'Request an account by specifications', requestIntro: 'Enter your budget and the main specifications you are looking for.', budget: 'Budget', budgetPlaceholder: 'Maximum budget', priority: 'Top priority', mythic: 'Mythic count', lab: 'Lab', level: 'Level', minLevel: 'Required level (optional)', specs: 'Required specifications', specsPlaceholder: 'Describe the specifications you want...', requestNotes: 'Notes', requestNotesPlaceholder: 'Any other details...', sendRequest: 'Send specifications request', budgetError: 'Enter a numeric budget greater than zero.', levelError: 'Level must be a positive whole number.', specsError: 'Enter the specifications you are looking for.', sellTitle: 'List your account for sale', sellIntro: 'Send the main account details so the store can review your request and contact you.', accountTitle: 'Short account title', accountTitlePlaceholder: 'Example: Mythic count, level and key feature', accountCode: 'Account code (optional)', accountCodePlaceholder: 'If available', accountLevel: 'Level', mythicCount: 'Mythic count', collection: 'Collection', labCount: 'Lab', price: 'Requested price', linkMethod: 'Linking method (optional)', linkPlaceholder: 'Describe the linking method without sharing sign-in details', details: 'Account description and features', detailsPlaceholder: 'Enter the available details about the account...', video: 'Account video link (optional)', videoPlaceholder: 'Public video or account post link', sendListing: 'Send account listing', numericError: 'Check the numeric values you entered.', videoError: 'The video URL must start with https:// or http://.', copyPrompt: 'Message copied. Paste it into the opened Telegram chat.', copyError: 'Could not copy automatically. Copy the visible message and send it in Telegram.', messageFallback: 'Prepared message text', statusAvailable: 'Available', statusReserved: 'Reserved', statusSold: 'Sold', noPrice: 'Not listed'
    }
  };
  function lang() { return utils.getLanguage(); }
  function t(key) { return copy[lang()][key] || copy.ar[key] || key; }
  function esc(value) { return utils.escapeHTML(value); }
  function titleOf(account) { const title = account.title || {}; return title[lang()] || title.ar || title.en || account.id; }
  function setCopy() {
    document.querySelectorAll('[data-form-copy]').forEach(function (node) {
      const key = node.getAttribute('data-form-copy'); if (copy[lang()][key]) node.textContent = copy[lang()][key];
    });
    document.querySelectorAll('[data-form-placeholder]').forEach(function (node) {
      const key = node.getAttribute('data-form-placeholder'); if (copy[lang()][key]) node.setAttribute('placeholder', copy[lang()][key]);
    });
    document.querySelectorAll('[data-form-ar][data-form-en]').forEach(function (node) {
      node.textContent = node.getAttribute(lang() === 'ar' ? 'data-form-ar' : 'data-form-en');
    });
    document.documentElement.lang = lang(); document.documentElement.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    ['request-budget-currency', 'sell-price-currency'].forEach(function (id) {
      const node = document.getElementById(id); if (node) node.textContent = utils.getCurrency();
    });
  }
  function readOrderAccounts() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const ids = params.get('ids');
    if (id) { const account = utils.getAccountById(id); return account ? [account] : []; }
    if (ids) return ids.split(',').filter((x, i, a) => a.indexOf(x) === i).map(utils.getAccountById).filter(Boolean).slice(0, 20);
    return utils.getCart().map(utils.getAccountById).filter(Boolean);
  }
  let orderAccounts = [];
  function renderOrderSummary() {
    const root = document.getElementById('order-summary'); if (!root) return;
    orderAccounts = readOrderAccounts();
    if (!orderAccounts.length) {
      root.innerHTML = '<div class="empty-inline"><p>' + esc(t('orderEmpty')) + '</p><a class="button button-gold button-small" href="store.html">' + esc(t('browse')) + '</a></div>';
      const controls = document.querySelectorAll('#order-form input, #order-form textarea, #order-form button'); controls.forEach(node => { node.disabled = true; });
      return;
    }
    const totals = { EGP: 0, USD: 0, hasEGP: false, hasUSD: false };
    const rows = orderAccounts.map(function (account) {
      const egp = utils.getAccountPrice(account, 'EGP'); const usd = utils.getAccountPrice(account, 'USD');
      if (egp !== null) { totals.EGP += egp; totals.hasEGP = true; }
      if (usd !== null) { totals.USD += usd; totals.hasUSD = true; }
      const price = utils.formatDualPrice(account, lang());
      return '<article class="order-account-row"><div class="saved-card-top"><span class="account-id">' + esc(account.id) + '</span><span class="status-pill status-' + esc(account.status) + '">' + esc(t(account.status === 'available' ? 'statusAvailable' : account.status === 'reserved' ? 'statusReserved' : 'statusSold')) + '</span></div><strong>' + esc(titleOf(account)) + '</strong>' + (price ? '<p class="saved-card-price">' + esc(price) + '</p>' : '') + '</article>';
    }).join('');
    const totalLines = (totals.hasEGP ? '<div class="cart-total-line"><span>' + esc(t('priceEGP')) + '</span><strong>' + esc(utils.formatMoney(totals.EGP, 'EGP', lang())) + '</strong></div>' : '') + (totals.hasUSD ? '<div class="cart-total-line"><span>' + esc(t('priceUSD')) + '</span><strong>' + esc(utils.formatMoney(totals.USD, 'USD', lang())) + '</strong></div>' : '');
    root.innerHTML = '<h2>' + esc(t('summary')) + '</h2><p class="form-hint">' + esc(t('selected')) + ': ' + esc(orderAccounts.length) + '</p><div class="order-account-list">' + rows + '</div><div class="cart-summary-totals">' + totalLines + '</div>';
  }
  function getFormError() { let node = document.getElementById('form-error'); if (!node) { node = document.createElement('p'); node.id = 'form-error'; node.className = 'form-error'; node.setAttribute('role', 'alert'); const form = document.querySelector('.form-panel form'); if (form) form.prepend(node); } return node; }
  function showError(message) { const node = getFormError(); node.textContent = message; node.hidden = false; }
  function clearError() { const node = document.getElementById('form-error'); if (node) { node.textContent = ''; node.hidden = true; } }
  function val(id) { const node = document.getElementById(id); return node ? String(node.value || '').trim() : ''; }
  function validateContact() {
    const name = val('customer-name'); const phone = val('customer-phone').replace(/[^0-9]/g, '');
    if (!name) { showError(t('nameError')); return null; }
    if (phone.length < 8 || phone.length > 15) { showError(t('phoneError')); return null; }
    return { name: name, phone: phone };
  }
  function orderMessage(contact) {
    const lines = [lang() === 'ar' ? 'السلام عليكم شيخ العرب ستور، أرغب في الاستفسار عن الحسابات التالية:' : 'Hello Sheikh El3arab Store, I would like to ask about these accounts:'];
    orderAccounts.forEach(function (a) {
      lines.push('\n' + a.id + ' — ' + titleOf(a));
      const price = utils.formatDualPrice(a, lang()); if (price) lines.push((lang() === 'ar' ? 'الأسعار: ' : 'Prices: ') + price);
    });
    const totals = {EGP:0,USD:0,hasEGP:false,hasUSD:false};
    orderAccounts.forEach(a=>{const e=utils.getAccountPrice(a,'EGP'),u=utils.getAccountPrice(a,'USD');if(e!==null){totals.EGP+=e;totals.hasEGP=true;}if(u!==null){totals.USD+=u;totals.hasUSD=true;}});
    if (totals.hasEGP) lines.push('\n' + (lang()==='ar'?'الإجمالي بالجنيه: ':'Total EGP: ') + utils.formatMoney(totals.EGP,'EGP',lang()));
    if (totals.hasUSD) lines.push((lang()==='ar'?'الإجمالي بالدولار: ':'Total USD: ') + utils.formatMoney(totals.USD,'USD',lang()));
    lines.push('\n' + (lang()==='ar'?'الاسم: ':'Name: ') + contact.name, (lang()==='ar'?'رقم واتساب: ':'WhatsApp: ') + contact.phone);
    const notes = val('order-notes'); if(notes) lines.push((lang()==='ar'?'ملاحظات: ':'Notes: ') + notes);
    return lines.join('\n');
  }
  function requestMessage(contact) {
    const budget = val('request-budget'); const priority = val('request-priority'); const level = val('request-level'); const specs = val('request-specs'); const notes = val('request-notes');
    const priorityLabel = priority === 'mythicCount' ? t('mythic') : priority === 'labCount' ? t('lab') : t('level');
    const currency = utils.getCurrency(); const lines = [lang()==='ar'?'السلام عليكم شيخ العرب ستور، أريد طلب حساب بالمواصفات التالية:':'Hello Sheikh El3arab Store, I would like to request an account with these specifications:'];
    lines.push((lang()==='ar'?'الميزانية: ':'Budget: ') + utils.formatMoney(Number(budget),currency,lang()) + ' (' + currency + ')');
    lines.push((lang()==='ar'?'الأولوية: ':'Priority: ') + priorityLabel);
    if(level) lines.push((lang()==='ar'?'اللفل المطلوب: ':'Required level: ') + level);
    lines.push((lang()==='ar'?'المواصفات: ':'Specifications: ') + specs);
    if(notes) lines.push((lang()==='ar'?'ملاحظات: ':'Notes: ') + notes);
    lines.push((lang()==='ar'?'الاسم: ':'Name: ') + contact.name,(lang()==='ar'?'رقم واتساب: ':'WhatsApp: ') + contact.phone);
    return lines.join('\n');
  }
  function sellMessage(contact) {
    const fields = [ ['account-code','Account code'], ['account-title','Account title'], ['sell-level','Level'], ['sell-mythics','Mythic count'], ['sell-collection','Collection'], ['sell-lab','Lab'], ['sell-price','Requested price'], ['sell-link','Linking method'], ['sell-details','Details'], ['sell-video','Video link'] ];
    const lines = [lang()==='ar'?'السلام عليكم شيخ العرب ستور، أرغب في عرض حسابي للبيع:':'Hello Sheikh El3arab Store, I would like to list my account:'];
    fields.forEach(function(pair){const value=val(pair[0]);if(value){const label=({ 'account-code':lang()==='ar'?'كود الحساب':pair[1], 'account-title':lang()==='ar'?'عنوان الحساب':pair[1], 'sell-level':lang()==='ar'?'اللفل':pair[1], 'sell-mythics':lang()==='ar'?'الميثك':pair[1], 'sell-collection':lang()==='ar'?'المجموعات':pair[1], 'sell-lab':lang()==='ar'?'المختبر':pair[1], 'sell-price':lang()==='ar'?'السعر المطلوب':pair[1], 'sell-link':lang()==='ar'?'طريقة الربط':pair[1], 'sell-details':lang()==='ar'?'التفاصيل':pair[1], 'sell-video':lang()==='ar'?'رابط الفيديو':pair[1] })[pair[0]];lines.push('\n'+label+': '+value + (pair[0] === 'sell-price' ? ' ' + utils.getCurrency() : ''));}});
    lines.push('\n'+(lang()==='ar'?'الاسم: ':'Name: ')+contact.name,(lang()==='ar'?'رقم واتساب: ':'WhatsApp: ')+contact.phone);
    return lines.join('\n');
  }
  function sendWhatsApp(message) { window.open(utils.buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer'); }
  function sendTelegram(message) {
    const chatWindow = window.open(utils.buildTelegramUrl(), '_blank', 'noopener,noreferrer');
    const fallback = function(){const box=document.getElementById('message-fallback');if(box){box.hidden=false;box.value=message;box.focus();box.select();}else{const input=document.createElement('textarea');input.value=message;input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();document.execCommand('copy');input.remove();}};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(message).then(function(){const note=document.getElementById('send-note');if(note)note.textContent=t('copyPrompt');}).catch(function(){fallback();const note=document.getElementById('send-note');if(note)note.textContent=t('copyError');});}
    else {fallback();const note=document.getElementById('send-note');if(note)note.textContent=t('copyError');}
    if(!chatWindow){const note=document.getElementById('send-note');if(note)note.textContent=t('copyPrompt')+' '+utils.buildTelegramUrl();}
  }
  function bindOrder() {
    const form=document.getElementById('order-form');if(!form)return;
    renderOrderSummary();
    function prepare(){clearError();if(!orderAccounts.length){showError(t('orderEmpty'));return null;}const contact=validateContact();return contact?orderMessage(contact):null;}
    document.getElementById('order-whatsapp').addEventListener('click',function(){const message=prepare();if(message)sendWhatsApp(message);});
    document.getElementById('order-telegram').addEventListener('click',function(){const message=prepare();if(message)sendTelegram(message);});
    form.addEventListener('submit',function(e){e.preventDefault();const message=prepare();if(message)sendWhatsApp(message);});
  }
  function bindRequest() {
    const form=document.getElementById('request-form');if(!form)return;
    const params=new URLSearchParams(location.search);const account=params.get('id')?utils.getAccountById(params.get('id')):null;
    if(account){const target=document.getElementById('request-specs');if(target){const bits=[titleOf(account),account.description&&account.description[lang()]||''].filter(Boolean);target.value=bits.join('\n');}const l=document.getElementById('request-level');if(l&&utils.validNumber(account.level))l.value=account.level;}
    function prepare(){clearError();const contact=validateContact();if(!contact)return null;const budget=Number(val('request-budget'));if(!val('request-budget')||!Number.isFinite(budget)||budget<=0){showError(t('budgetError'));return null;}const level=val('request-level');if(level&&(!/^\d+$/.test(level)||Number(level)<=0)){showError(t('levelError'));return null;}if(!val('request-specs')){showError(t('specsError'));return null;}return requestMessage(contact);}
    document.getElementById('request-whatsapp').addEventListener('click',function(){const m=prepare();if(m)sendWhatsApp(m);});
    document.getElementById('request-telegram').addEventListener('click',function(){const m=prepare();if(m)sendTelegram(m);});
    form.addEventListener('submit',function(e){e.preventDefault();const m=prepare();if(m)sendWhatsApp(m);});
  }
  function bindSell() {
    const form=document.getElementById('sell-form');if(!form)return;
    function prepare(){clearError();const contact=validateContact();if(!contact)return null;const numeric=['sell-level','sell-mythics','sell-collection','sell-lab','sell-price'];for(const id of numeric){const v=val(id);if(v&&(!Number.isFinite(Number(v))||Number(v)<0)){showError(t('numericError'));return null;}}const video=val('sell-video');if(video&&!utils.safeExternalUrl(video)){showError(t('videoError'));return null;}if(!val('account-title')){showError(t('formError'));return null;}return sellMessage(contact);}
    document.getElementById('sell-whatsapp').addEventListener('click',function(){const m=prepare();if(m)sendWhatsApp(m);});
    document.getElementById('sell-telegram').addEventListener('click',function(){const m=prepare();if(m)sendTelegram(m);});
    form.addEventListener('submit',function(e){e.preventDefault();const m=prepare();if(m)sendWhatsApp(m);});
  }
  function init(){setCopy();bindOrder();bindRequest();bindSell();}
  function refresh(){if(!document.getElementById('order-form')&&!document.getElementById('request-form')&&!document.getElementById('sell-form'))return;setCopy();if(document.getElementById('order-form'))renderOrderSummary();}
  window.HimaForms=Object.freeze({init:init,refresh:refresh});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
