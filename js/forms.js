(function () {
  'use strict';

  const utils = window.HimaUtils;
  const copy = {
    ar: {
      orderTitle: 'إرسال طلب شراء', orderIntro: 'راجع الحسابات وأرسل بيانات التواصل عبر واتساب أو تليجرام.',
      orderSummary: 'ملخص الحسابات', code: 'كود الحساب', account: 'الحساب', priceEGP: 'السعر بالجنيه', priceUSD: 'السعر بالدولار', status: 'الحالة',
      available: 'متاح', reserved: 'محجوز', sold: 'مباع', totalEGP: 'الإجمالي بالجنيه', totalUSD: 'الإجمالي بالدولار',
      contactDetails: 'بيانات التواصل', name: 'الاسم', phone: 'رقم واتساب', notes: 'ملاحظات إضافية',
      namePlaceholder: 'اكتب اسمك', phonePlaceholder: 'مثال: 01000000000', notesPlaceholder: 'اكتب أي تفاصيل إضافية (اختياري)',
      sendWhatsApp: 'إرسال عبر واتساب', sendTelegram: 'إرسال عبر تليجرام', telegramHint: 'سيتم نسخ الرسالة وفتح محادثة المتجر لتلصقها وترسلها.',
      emptyOrder: 'لا توجد حسابات محددة للطلب', emptyOrderText: 'افتح حسابًا من المتجر أو أضف حسابات إلى السلة أولًا.', browse: 'العودة للمتجر',
      requestTitle: 'اطلب حسابًا بمواصفاتك', requestIntro: 'اكتب الميزانية واللفل والمواصفات التي تبحث عنها.', budget: 'الميزانية بالجنيه (اختياري)', level: 'اللفل المطلوب (اختياري)',
      specs: 'المواصفات المطلوبة', specsPlaceholder: 'مثال: عدد الميثك، المختبر، السيارات، البدلات...', requestNotes: 'ملاحظات',
      prefill: 'بيانات مبدئية من الحساب',
      sellTitle: 'اعرض حسابك للبيع', sellIntro: 'أرسل معلومات الحساب والسعر المطلوب حتى نراجع العرض.',
      accountCode: 'كود الحساب (اختياري)', askingPrice: 'السعر المطلوب بالجنيه (اختياري)', mythics: 'عدد الميثك (اختياري)', lab: 'عدد المختبر (اختياري)',
      details: 'تفاصيل الحساب', detailsPlaceholder: 'اكتب مواصفات الحساب وأهم محتوياته.', video: 'رابط فيديو الحساب (اختياري)',
      formError: 'راجع الحقول المطلوبة وتأكد من كتابة رقم واتساب صحيح.', copySuccess: 'تم نسخ الرسالة. الصقها في محادثة شيخ العرب ستور ثم أرسلها.', copyFail: 'تعذر النسخ تلقائيًا. انسخ الرسالة يدويًا من مربع النص التالي.',
      noAccounts: 'الحساب غير موجود في البيانات الحالية.', invalidPhone: 'اكتب رقم واتساب صحيحًا من 7 إلى 15 رقمًا.',
      soldPrefill: 'تم ملء المواصفات من الحساب المحدد. يمكنك تعديلها قبل الإرسال.',
      unavailable: 'غير متاح', orderDisclaimer: 'الموقع للعرض والتواصل فقط، ولا يستقبل أي مدفوعات.',
      messagePreview: 'نص الرسالة للنسخ اليدوي'
    },
    en: {
      orderTitle: 'Send purchase inquiry', orderIntro: 'Review the accounts and send your contact details through WhatsApp or Telegram.',
      orderSummary: 'Account summary', code: 'Account code', account: 'Account', priceEGP: 'Price in EGP', priceUSD: 'Price in USD', status: 'Status',
      available: 'Available', reserved: 'Reserved', sold: 'Sold', totalEGP: 'Total in EGP', totalUSD: 'Total in USD',
      contactDetails: 'Contact details', name: 'Name', phone: 'WhatsApp number', notes: 'Additional notes',
      namePlaceholder: 'Enter your name', phonePlaceholder: 'Example: +201000000000', notesPlaceholder: 'Any additional details (optional)',
      sendWhatsApp: 'Send via WhatsApp', sendTelegram: 'Send via Telegram', telegramHint: 'The message will be copied and the store chat opened so you can paste and send it.',
      emptyOrder: 'No accounts selected', emptyOrderText: 'Open an account from the store or add accounts to your cart first.', browse: 'Back to store',
      requestTitle: 'Request an account', requestIntro: 'Tell us your budget, target level and desired specifications.', budget: 'Budget in EGP (optional)', level: 'Target level (optional)',
      specs: 'Required specifications', specsPlaceholder: 'For example: Mythics, lab, vehicles, outfits...', requestNotes: 'Notes',
      prefill: 'Details prefilled from the selected account',
      sellTitle: 'Offer your account for sale', sellIntro: 'Share the account details and asking price for review.',
      accountCode: 'Account code (optional)', askingPrice: 'Asking price in EGP (optional)', mythics: 'Mythic count (optional)', lab: 'Lab count (optional)',
      details: 'Account details', detailsPlaceholder: 'Describe the account and its main contents.', video: 'Account video link (optional)',
      formError: 'Check the required fields and enter a valid WhatsApp number.', copySuccess: 'Message copied. Paste it into the SHEIKH EL3ARAB STORE chat and send it.', copyFail: 'Automatic copying failed. Copy the message manually from the text box below.',
      noAccounts: 'The account could not be found in the current listing.', invalidPhone: 'Enter a valid WhatsApp number containing 7 to 15 digits.',
      soldPrefill: 'The selected account details were prefilled. You can edit them before sending.',
      unavailable: 'Not available', orderDisclaimer: 'This website is for listings and communication only. It does not accept payments.',
      messagePreview: 'Message for manual copying'
    }
  };

  function lang() { return utils.getLanguage(); }
  function t(key) { return copy[lang()][key] || copy.ar[key] || key; }
  function esc(value) { return utils.escapeHTML(value); }
  function qs(name) { return new URLSearchParams(window.location.search).get(name) || ''; }
  function formatSum(amount, currency) {
    try { return new Intl.NumberFormat(lang() === 'ar' ? 'ar-EG' : 'en-US', { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(amount); }
    catch (error) { return Math.round(amount) + ' ' + currency; }
  }
  function statusText(status) { return status === 'reserved' ? t('reserved') : status === 'sold' ? t('sold') : t('available'); }

  function pageValues(root) {
    const values = {};
    if (!root) return values;
    root.querySelectorAll('[name]').forEach(function (field) { values[field.name] = field.value; });
    return values;
  }

  function field(type, name, label, value, placeholder, required, extra) {
    const attrs = extra || '';
    const valueAttr = value === null || value === undefined ? '' : ' value="' + esc(value) + '"';
    const placeholderAttr = placeholder ? ' placeholder="' + esc(placeholder) + '"' : '';
    const requiredAttr = required ? ' required' : '';
    return '<label class="form-field"><span>' + esc(label) + (required ? ' <b aria-hidden="true">*</b>' : '') + '</span><input type="' + esc(type) + '" name="' + esc(name) + '"' + valueAttr + placeholderAttr + requiredAttr + attrs + '></label>';
  }

  function textarea(name, label, value, placeholder, required, rows) {
    return '<label class="form-field form-field-wide"><span>' + esc(label) + (required ? ' <b aria-hidden="true">*</b>' : '') + '</span><textarea name="' + esc(name) + '" rows="' + (rows || 4) + '"' + (placeholder ? ' placeholder="' + esc(placeholder) + '"' : '') + (required ? ' required' : '') + '>' + esc(value || '') + '</textarea></label>';
  }

  function contactFields(values) {
    return '<div class="form-grid">' +
      field('text', 'customerName', t('name'), values.customerName || '', t('namePlaceholder'), true, ' maxlength="80" autocomplete="name"') +
      field('tel', 'phone', t('phone'), values.phone || '', t('phonePlaceholder'), true, ' maxlength="24" autocomplete="tel" inputmode="tel"') +
      '</div>';
  }

  function renderOrder(root, values) {
    const id = qs('id');
    const idsParam = qs('ids');
    let ids = id ? [id] : idsParam ? idsParam.split(',') : utils.getCart();
    ids = Array.from(new Set(ids.map(function (item) { return String(item).trim().toUpperCase(); }).filter(Boolean)));
    const accounts = ids.map(utils.getAccountById).filter(Boolean);
    if (!accounts.length) {
      root.innerHTML = '<div class="empty-state commerce-empty"><span class="empty-state-icon"><i data-lucide="shopping-bag" aria-hidden="true"></i></span><h2>' + esc(t('emptyOrder')) + '</h2><p>' + esc(t('emptyOrderText')) + '</p><a class="button button-primary" href="store.html">' + esc(t('browse')) + '</a></div>';
      return;
    }

    let totalEGP = 0;
    let totalUSD = 0;
    let hasEGP = false;
    let hasUSD = false;
    const summaryRows = accounts.map(function (account) {
      const priceEGP = utils.getAccountPrice(account, 'EGP');
      const priceUSD = utils.getAccountPrice(account, 'USD');
      if (priceEGP !== null) { totalEGP += priceEGP; hasEGP = true; }
      if (priceUSD !== null) { totalUSD += priceUSD; hasUSD = true; }
      const title = account.title && (account.title[lang()] || account.title.ar || account.title.en) || account.id;
      const priceEGPText = utils.formatPrice(account, 'EGP', lang());
      const priceUSDText = utils.formatPrice(account, 'USD', lang());
      const priceMarkup = (priceEGPText ? '<span>' + esc(t('priceEGP')) + '<strong>' + esc(priceEGPText) + '</strong></span>' : '') +
        (priceUSDText ? '<span>' + esc(t('priceUSD')) + '<strong>' + esc(priceUSDText) + '</strong></span>' : '');
      return '<article class="order-account-row"><div class="order-account-heading"><span class="account-code">' + esc(account.id) + '</span><strong>' + esc(title) + '</strong></div>' + (priceMarkup ? '<div class="order-price-pair">' + priceMarkup + '</div>' : '') + '<div class="order-status"><span>' + esc(t('status')) + '</span><strong>' + esc(statusText(account.status)) + '</strong></div></article>';
    }).join('');
    const codes = accounts.map(function (a) { return a.id; });
    const messageData = { accounts: accounts, totalEGP: totalEGP, totalUSD: totalUSD, codes: codes };

    const totalRows = (hasEGP ? '<span>' + esc(t('totalEGP')) + '</span><strong>' + esc(formatSum(totalEGP, 'EGP')) + '</strong>' : '') +
      (hasUSD ? '<span>' + esc(t('totalUSD')) + '</span><strong>' + esc(formatSum(totalUSD, 'USD')) + '</strong>' : '');
    const totalMarkup = totalRows ? '<div class="order-grand-total">' + totalRows + '</div>' : '';
    root.innerHTML = '<div class="order-layout"><section class="form-panel order-summary-panel"><span class="section-kicker">SHEIKH EL3ARAB STORE</span><h2>' + esc(t('orderSummary')) + '</h2><div class="order-account-list">' + summaryRows + '</div>' + totalMarkup + '<p class="form-notice">' + esc(t('orderDisclaimer')) + '</p></section>' +
      '<section class="form-panel"><h2>' + esc(t('contactDetails')) + '</h2><form id="order-form" novalidate><input type="hidden" name="accountCodes" value="' + esc(codes.join(', ')) + '">' +
      contactFields(values) + textarea('notes', t('notes'), values.notes || '', t('notesPlaceholder'), false, 4) +
      '<p class="form-error" id="form-error" role="alert" hidden></p><div class="form-actions"><button class="button button-primary" type="button" data-send="whatsapp"><i data-lucide="message-circle" aria-hidden="true"></i><span>' + esc(t('sendWhatsApp')) + '</span></button><button class="button button-secondary" type="button" data-send="telegram"><i data-lucide="send" aria-hidden="true"></i><span>' + esc(t('sendTelegram')) + '</span></button></div><p class="form-hint">' + esc(t('telegramHint')) + '</p></form></section></div>';
    root.dataset.accountCodes = codes.join(', ');
    root.dataset.accountSummary = JSON.stringify(messageData);
  }

  function renderRequest(root, values) {
    const id = qs('id');
    const account = id ? utils.getAccountById(id) : null;
    if (id && !account) {
      root.innerHTML = '<div class="form-panel"><p class="form-notice form-notice-warning">' + esc(t('noAccounts')) + '</p><a class="button button-outline" href="store.html">' + esc(t('browse')) + '</a></div>';
      return;
    }
    const prefBudget = account ? utils.getAccountPrice(account, 'EGP') : '';
    const prefLevel = account && account.level !== null && account.level !== undefined ? account.level : '';
    const accountDescription = account ? ((account.title && (account.title.ar || account.title.en)) + '\n' + ((account.description && (account.description.ar || account.description.en)) || '')) : '';
    const formValues = Object.assign({ budget: prefBudget === null ? '' : prefBudget, level: prefLevel, specifications: accountDescription }, values || {});
    const info = account ? '<div class="form-notice"><strong>' + esc(t('prefill')) + ' · ' + esc(account.id) + '</strong><p>' + esc(t('soldPrefill')) + '</p></div>' : '';

    root.innerHTML = '<section class="form-panel form-panel-narrow"><span class="section-kicker">SHEIKH EL3ARAB STORE</span><h2>' + esc(t('requestTitle')) + '</h2>' + info +
      '<form id="request-form" novalidate>' + contactFields(formValues) + '<div class="form-grid">' +
      field('number', 'budget', t('budget'), formValues.budget, '', false, ' min="0" step="1" inputmode="numeric"') +
      field('number', 'level', t('level'), formValues.level, '', false, ' min="1" step="1" inputmode="numeric"') +
      '</div>' + textarea('specifications', t('specs'), formValues.specifications, t('specsPlaceholder'), true, 5) +
      textarea('notes', t('requestNotes'), formValues.notes || '', t('notesPlaceholder'), false, 3) +
      '<p class="form-error" id="form-error" role="alert" hidden></p><div class="form-actions"><button class="button button-primary" type="button" data-send="whatsapp"><i data-lucide="message-circle" aria-hidden="true"></i><span>' + esc(t('sendWhatsApp')) + '</span></button><button class="button button-secondary" type="button" data-send="telegram"><i data-lucide="send" aria-hidden="true"></i><span>' + esc(t('sendTelegram')) + '</span></button></div><p class="form-hint">' + esc(t('telegramHint')) + '</p></form></section>';
  }

  function renderSell(root, values) {
    root.innerHTML = '<section class="form-panel form-panel-narrow"><span class="section-kicker">SHEIKH EL3ARAB STORE</span><h2>' + esc(t('sellTitle')) + '</h2><form id="sell-form" novalidate>' + contactFields(values) +
      '<div class="form-grid">' +
      field('text', 'accountCode', t('accountCode'), values.accountCode || '', 'SH-000', false, ' maxlength="32"') +
      field('number', 'askingPrice', t('askingPrice'), values.askingPrice || '', '', false, ' min="0" step="1" inputmode="numeric"') +
      field('number', 'level', t('level'), values.level || '', '', false, ' min="1" step="1" inputmode="numeric"') +
      field('number', 'mythics', t('mythics'), values.mythics || '', '', false, ' min="0" step="1" inputmode="numeric"') +
      field('number', 'lab', t('lab'), values.lab || '', '', false, ' min="0" step="1" inputmode="numeric"') +
      field('url', 'video', t('video'), values.video || '', 'https://', false, ' maxlength="500"') +
      '</div>' + textarea('details', t('details'), values.details || '', t('detailsPlaceholder'), true, 5) +
      textarea('notes', t('notes'), values.notes || '', t('notesPlaceholder'), false, 3) +
      '<p class="form-error" id="form-error" role="alert" hidden></p><div class="form-actions"><button class="button button-primary" type="button" data-send="whatsapp"><i data-lucide="message-circle" aria-hidden="true"></i><span>' + esc(t('sendWhatsApp')) + '</span></button><button class="button button-secondary" type="button" data-send="telegram"><i data-lucide="send" aria-hidden="true"></i><span>' + esc(t('sendTelegram')) + '</span></button></div><p class="form-hint">' + esc(t('telegramHint')) + '</p></form></section>';
  }

  function phoneValid(value) {
    const digits = String(value || '').replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }

  function collect(form) {
    const data = {};
    new FormData(form).forEach(function (value, key) { data[key] = String(value).trim(); });
    return data;
  }

  function orderMessage(root, data) {
    let summary;
    try { summary = JSON.parse(root.dataset.accountSummary || '{}'); } catch (error) { summary = {}; }
    const lines = lang() === 'ar' ? [
      'طلب شراء من SHEIKH EL3ARAB STORE',
      'الاسم: ' + data.customerName,
      'رقم واتساب: ' + data.phone,
      'أكواد الحسابات: ' + (summary.codes || [] ).join(', '),
      'الحسابات:'
    ] : [
      'Purchase inquiry — SHEIKH EL3ARAB STORE',
      'Name: ' + data.customerName,
      'WhatsApp: ' + data.phone,
      'Account codes: ' + (summary.codes || []).join(', '),
      'Accounts:'
    ];
    (summary.accounts || []).forEach(function (account) {
      const name = account.title && (account.title[lang()] || account.title.ar || account.title.en) || account.id;
      lines.push(account.id + ' — ' + name);
      const egp = utils.getAccountPrice(account, 'EGP');
      const usd = utils.getAccountPrice(account, 'USD');
      const accountPrices = [];
      if (egp !== null) accountPrices.push('EGP ' + egp);
      if (usd !== null) accountPrices.push('USD ' + usd);
      if (accountPrices.length) lines.push(accountPrices.join(' | '));
    });
    if (data.notes) lines.push((lang() === 'ar' ? 'ملاحظات: ' : 'Notes: ') + data.notes);
    lines.push(lang() === 'ar' ? 'أرجو التواصل معي بخصوص الطلب.' : 'Please contact me about this inquiry.');
    return lines.join('\n');
  }

  function genericMessage(kind, data) {
    if (kind === 'request') {
      return (lang() === 'ar' ? 'طلب حساب بمواصفات من SHEIKH EL3ARAB STORE' : 'Account request — SHEIKH EL3ARAB STORE') + '\n' +
        (lang() === 'ar' ? 'الاسم: ' : 'Name: ') + data.customerName + '\n' +
        (lang() === 'ar' ? 'رقم واتساب: ' : 'WhatsApp: ') + data.phone + '\n' +
        (data.budget ? (lang() === 'ar' ? 'الميزانية بالجنيه: ' : 'Budget in EGP: ') + data.budget + '\n' : '') +
        (data.level ? (lang() === 'ar' ? 'اللفل المطلوب: ' : 'Target level: ') + data.level + '\n' : '') +
        (lang() === 'ar' ? 'المواصفات: ' : 'Specifications: ') + data.specifications + '\n' +
        (data.notes ? (lang() === 'ar' ? 'ملاحظات: ' : 'Notes: ') + data.notes + '\n' : '');
    }
    return (lang() === 'ar' ? 'عرض حساب للبيع إلى SHEIKH EL3ARAB STORE' : 'Account sale offer — SHEIKH EL3ARAB STORE') + '\n' +
      (lang() === 'ar' ? 'الاسم: ' : 'Name: ') + data.customerName + '\n' +
      (lang() === 'ar' ? 'رقم واتساب: ' : 'WhatsApp: ') + data.phone + '\n' +
      (data.accountCode ? (lang() === 'ar' ? 'كود الحساب: ' : 'Account code: ') + data.accountCode + '\n' : '') +
      (data.askingPrice ? (lang() === 'ar' ? 'السعر المطلوب بالجنيه: ' : 'Asking price in EGP: ') + data.askingPrice + '\n' : '') +
      (data.level ? (lang() === 'ar' ? 'اللفل: ' : 'Level: ') + data.level + '\n' : '') +
      (data.mythics ? (lang() === 'ar' ? 'عدد الميثك: ' : 'Mythics: ') + data.mythics + '\n' : '') +
      (data.lab ? (lang() === 'ar' ? 'المختبر: ' : 'Lab: ') + data.lab + '\n' : '') +
      (data.video ? (lang() === 'ar' ? 'رابط الفيديو: ' : 'Video: ') + data.video + '\n' : '') +
      (lang() === 'ar' ? 'تفاصيل الحساب: ' : 'Account details: ') + data.details + '\n' +
      (data.notes ? (lang() === 'ar' ? 'ملاحظات: ' : 'Notes: ') + data.notes + '\n' : '');
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const textareaNode = document.createElement('textarea');
    textareaNode.value = text;
    textareaNode.setAttribute('readonly', 'readonly');
    textareaNode.style.position = 'fixed';
    textareaNode.style.opacity = '0';
    document.body.appendChild(textareaNode);
    textareaNode.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
    textareaNode.remove();
    return copied;
  }

  function showMessage(form, message, success, textToCopy) {
    let node = form.querySelector('[data-send-feedback]');
    if (!node) {
      node = document.createElement('div');
      node.className = 'form-notice';
      node.setAttribute('data-send-feedback', 'true');
      node.setAttribute('role', 'status');
      form.appendChild(node);
    }
    node.className = 'form-notice ' + (success ? 'form-notice-success' : 'form-notice-warning');
    node.textContent = message;
    if (!success && textToCopy) {
      const preview = document.createElement('textarea');
      preview.className = 'message-copy-fallback';
      preview.readOnly = true;
      preview.setAttribute('aria-label', t('messagePreview'));
      preview.value = textToCopy;
      node.appendChild(preview);
    }
  }

  function submitContact(form, kind, destination, root) {
    const data = collect(form);
    const errorNode = form.querySelector('#form-error');
    let invalidField = null;
    let validationMessage = t('formError');
    if (!data.customerName) invalidField = form.querySelector('[name="customerName"]');
    else if (!phoneValid(data.phone)) {
      invalidField = form.querySelector('[name="phone"]');
      validationMessage = t('invalidPhone');
    } else if (kind === 'request' && !data.specifications) invalidField = form.querySelector('[name="specifications"]');
    else if (kind === 'sell' && !data.details) invalidField = form.querySelector('[name="details"]');

    const numericNames = kind === 'request' ? ['budget', 'level'] : kind === 'sell' ? ['askingPrice', 'level', 'mythics', 'lab'] : [];
    if (!invalidField) {
      numericNames.some(function (name) {
        if (data[name] === undefined || data[name] === '') return false;
        const value = Number(data[name]);
        if (!Number.isFinite(value) || value < 0 || (name === 'level' && value < 1)) {
          invalidField = form.querySelector('[name="' + name + '"]');
          return true;
        }
        return false;
      });
    }
    if (!invalidField && kind === 'sell' && data.video && !utils.safeHttpUrl(data.video)) {
      invalidField = form.querySelector('[name="video"]');
    }
    if (invalidField) {
      if (errorNode) {
        errorNode.textContent = validationMessage;
        errorNode.hidden = false;
      }
      invalidField.focus();
      return;
    }
    if (errorNode) errorNode.hidden = true;
    const message = kind === 'order' ? orderMessage(root, data) : genericMessage(kind, data);
    if (destination === 'whatsapp') {
      window.open(utils.buildWhatsAppURL(message), '_blank', 'noopener,noreferrer');
      showMessage(form, lang() === 'ar' ? 'تم فتح واتساب برسالة الطلب. راجع الرسالة واضغط إرسال.' : 'WhatsApp opened with your message. Review it and press Send.', true);
      return;
    }
    window.open(utils.buildTelegramURL(), '_blank', 'noopener,noreferrer');
    copyText(message).then(function (success) {
      showMessage(form, success ? t('copySuccess') : t('copyFail'), success, success ? '' : message);
    });
  }

  function initEvents(root) {
    if (!root || root.dataset.bound === 'true') return;
    root.dataset.bound = 'true';
    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-send]');
      if (!button) return;
      const form = button.closest('form');
      if (!form) return;
      const type = form.id === 'order-form' ? 'order' : form.id === 'request-form' ? 'request' : 'sell';
      submitContact(form, type, button.getAttribute('data-send'), root);
    });
  }

  function render() {
    const rootOrder = document.getElementById('order-root');
    const rootRequest = document.getElementById('request-root');
    const rootSell = document.getElementById('sell-root');
    const root = rootOrder || rootRequest || rootSell;
    if (!root) return;
    const values = pageValues(root);
    const pageTitle = document.querySelector('[data-page-title]');
    const pageIntro = document.querySelector('[data-page-intro]');
    let activeTitle = '';
    let activeDescription = '';
    if (rootOrder) {
      if (pageTitle) pageTitle.textContent = t('orderTitle');
      if (pageIntro) pageIntro.textContent = t('orderIntro');
      activeTitle = t('orderTitle'); activeDescription = t('orderIntro');
      renderOrder(rootOrder, values);
    } else if (rootRequest) {
      if (pageTitle) pageTitle.textContent = t('requestTitle');
      if (pageIntro) pageIntro.textContent = t('requestIntro');
      activeTitle = t('requestTitle'); activeDescription = t('requestIntro');
      renderRequest(rootRequest, values);
    } else {
      if (pageTitle) pageTitle.textContent = t('sellTitle');
      if (pageIntro) pageIntro.textContent = t('sellIntro');
      activeTitle = t('sellTitle'); activeDescription = t('sellIntro');
      renderSell(rootSell, values);
    }
    document.title = activeTitle + ' | SHEIKH EL3ARAB STORE';
    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (metaDescription) metaDescription.setAttribute('content', activeDescription);
    if (ogTitle) ogTitle.setAttribute('content', activeTitle + ' | SHEIKH EL3ARAB STORE');
    if (ogDescription) ogDescription.setAttribute('content', activeDescription);
    initEvents(root);
    if (window.HimaLayout) window.HimaLayout.icons(root);
  }

  function init() { render(); }
  function refresh() { render(); }
  window.HimaForms = Object.freeze({ init: init, refresh: refresh });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
