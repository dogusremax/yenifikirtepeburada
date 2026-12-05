/* Telefon alanı: ülke seçici (varsayılan TR +90) + ülkeye göre numara biçimi kontrolü.
   2026-12-05 (Umut): müşteri ABD numarası girdi, "numara geçersiz" sayıldı; saçma numara girilmesin.
   Kütüphane: intl-tel-input (MIT, libphonenumber verisiyle) — tel/ klasöründe kendi sunucumuzdan.
   Formun "telefon" alanı artık uluslararası biçim gönderir (+905321234567, +12125551234); eski mantıkla uyumlu.
   Kullanım: <link rel="stylesheet" href="tel/css/intlTelInput.min.css"> ve sayfa sonunda
   <script src="tel/js/tel-i18n.js"></script><script src="tel/js/intlTelInputWithUtils.min.js"></script><script src="tel-kontrol.js"></script> */
(function () {
  if (window.__telKontrol || !window.intlTelInput) return; window.__telKontrol = 1;
  function dilAl() {      // sayfa dili dil.js ile sonradan değişebilir, her seferinde güncel oku
    var d = String(document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
    return (window.TEL_I18N || {})[d] ? d : 'tr';
  }
  var DIL = dilAl();
  var MESAJ = {
    tr: 'Lütfen seçtiğiniz ülkeye uygun, geçerli bir telefon numarası giriniz.',
    en: 'Please enter a valid phone number for the selected country.',
    ru: 'Пожалуйста, введите действительный номер телефона для выбранной страны.',
    fa: 'لطفاً یک شماره تلفن معتبر برای کشور انتخاب‌شده وارد کنید.',
    de: 'Bitte geben Sie eine gültige Telefonnummer für das gewählte Land ein.',
    pl: 'Podaj prawidłowy numer telefonu dla wybranego kraju.'
  };
  var TR_MSJ = {
    tr: 'Türkiye için cep numarası 5 ile başlayan 10 haneli olmalı (örn. 532 123 45 67).',
    en: 'A Turkish mobile number has 10 digits and starts with 5 (e.g. 532 123 45 67).',
    ru: 'Мобильный номер в Турции состоит из 10 цифр и начинается с 5 (напр. 532 123 45 67).',
    fa: 'شماره موبایل ترکیه ۱۰ رقم است و با ۵ شروع می‌شود (مثلاً 532 123 45 67).',
    de: 'Eine türkische Handynummer hat 10 Ziffern und beginnt mit 5 (z. B. 532 123 45 67).',
    pl: 'Turecki numer komórkowy ma 10 cyfr i zaczyna się od 5 (np. 532 123 45 67).'
  };

  function kur(girdi) {
    if (girdi.dataset.telKurulu) return; girdi.dataset.telKurulu = '1';
    var form = girdi.form;
    var ad = girdi.name || 'telefon';
    var gizli = document.createElement('input');       // sunucuya giden tam numara
    gizli.type = 'hidden'; gizli.name = ad;
    girdi.removeAttribute('name');
    girdi.setAttribute('autocomplete', 'tel-national');
    girdi.setAttribute('inputmode', 'tel');
    girdi.parentNode.insertBefore(gizli, girdi.nextSibling);

    var iti, hata;
    function itiKur(ulke) {
    DIL = dilAl();
    iti = window.intlTelInput(girdi, {
      initialCountry: ulke || 'tr',
      separateDialCode: true,
      nationalMode: true,
      strictMode: true,          // yalnız rakam ve ülke uzunluğuna kadar
      formatAsYouType: true,
      countrySearch: true,
      countryOrder: ['tr'],
      countryNameLocale: DIL,
      i18n: window.TEL_I18N[DIL],
      containerClass: 'tel-kap'
    });
    hata = document.createElement('div');
    hata.className = 'tel-hata'; hata.setAttribute('role', 'alert'); hata.hidden = true;
    girdi.closest('.iti').insertAdjacentElement('afterend', hata);
    }
    itiKur('tr');

    function ulusalTR() {
      var d = String(girdi.value || '').replace(/\D/g, '').replace(/^0/, '');
      return /^5\d{9}$/.test(d);
    }
    function gecerli() {
      var u = iti.getSelectedCountry() || {};
      if (u.iso2 === 'tr') return ulusalTR() && iti.isValidNumber() !== false;
      return iti.isValidNumber() === true;
    }
    function esitle() { gizli.value = gecerli() ? iti.getNumber() : ''; }
    function goster(ac) {
      var u = iti.getSelectedCountry() || {};
      hata.textContent = (u.iso2 === 'tr' ? TR_MSJ[DIL] : MESAJ[DIL]) || MESAJ.tr;
      hata.hidden = !ac;
      girdi.classList.toggle('tel-gecersiz', !!ac);
    }
    girdi.addEventListener('input', function () { esitle(); if (!hata.hidden && gecerli()) goster(false); });
    girdi.addEventListener('countrychange', function () { esitle(); if (!hata.hidden) goster(!gecerli()); });
    girdi.addEventListener('blur', function () { esitle(); if (girdi.value.trim()) goster(!gecerli()); });
    if (form) form.addEventListener('submit', function (e) {
      esitle();
      if (!gecerli()) {
        e.preventDefault(); e.stopImmediatePropagation();
        goster(true); girdi.focus();
        girdi.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }, true);                 // yakalama aşaması: sayfanın kendi gönderim koduna geçmeden önce
    esitle();
    // Sayfa dili değişince (dil.js) ülke adları ve metinler yeni dilde olsun; seçili ülke ve yazılan numara korunur
    new MutationObserver(function () {
      if (dilAl() === DIL) return;
      var ulke = (iti.getSelectedCountry() || {}).iso2, deger = girdi.value, acikti = !hata.hidden;
      iti.destroy(); if (hata.parentNode) hata.parentNode.removeChild(hata);
      itiKur(ulke); girdi.value = deger; esitle(); if (acikti) goster(!gecerli());
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  function basla() { Array.prototype.forEach.call(document.querySelectorAll('input[type="tel"]'), kur); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
