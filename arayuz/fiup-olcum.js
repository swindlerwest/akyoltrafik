/* Fİ-UP ölçüm paketi 1.1
   Kurulum: önce window.FIUP_OLCUM ayarları, sonra bu dosya (bkz. KURULUM.md).
   Ziyaretçi izin vermeden hiçbir ölçüm veya reklam kodu yüklenmez. Form içeriği hiçbir yere gönderilmez. */
(function () {
  'use strict';
  var A = window.FIUP_OLCUM || {};
  var yol = location.pathname;
  // Üye paneli gibi kişisel veri gösteren sayfalarda hiç çalışma.
  if ((A.haricYollar || []).some(function (y) { return yol.indexOf(y) === 0; })) return;

  var ANAHTAR = 'fiup_cerez_izni', SURUM = 1, GUN = 180;
  var olcumVar = !!(A.ga4 || A.clarity), reklamVar = !!(A.metaPixel || A.googleAds);
  var yuklu = {};
  var izin = { olcum: false, reklam: false };

  function izinOku() {
    try {
      var k = JSON.parse(localStorage.getItem(ANAHTAR));
      if (k && k.surum === SURUM && Date.now() - k.tarih < GUN * 864e5) return k;
    } catch (e) {}
    return null;
  }
  function betik(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src; document.head.appendChild(s);
  }
  // Adres çubuğuna düşmüş ad, telefon, e-posta gibi bilgileri ayıklar.
  function temizAdres() {
    var u = new URL(location.href), degisti = false;
    Array.from(u.searchParams.keys()).forEach(function (k) {
      var d = u.searchParams.get(k) || '';
      if (/^(ad|adi|soyad|adsoyad|isim|name|e-?mail|e-?posta|tel|telefon|phone|gsm|mesaj|message|adres|tc|tckn)$/i.test(k) ||
          /@/.test(d) || /^\+?[\d\s()-]{10,15}$/.test(d)) { u.searchParams.delete(k); degisti = true; }
    });
    return degisti ? u.href : null;
  }

  /* ---------- Etiketler ---------- */
  function gtag() { window.dataLayer.push(arguments); }
  function googleIzin(tur) {
    var o = izin.olcum ? 'granted' : 'denied', r = izin.reklam ? 'granted' : 'denied';
    gtag('consent', tur, { analytics_storage: o, ad_storage: r, ad_user_data: r, ad_personalization: r });
  }
  function baslat() {
    var google = (izin.olcum && A.ga4) || (izin.reklam && A.googleAds);
    if (google) {
      if (!yuklu.google) {
        yuklu.google = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || gtag;
        gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
        googleIzin('update');
        gtag('js', new Date());
        betik('https://www.googletagmanager.com/gtag/js?id=' + (izin.olcum && A.ga4 ? A.ga4 : A.googleAds));
      } else googleIzin('update');
      var ek = {}, temiz = temizAdres();
      if (temiz) ek.page_location = temiz;
      if (izin.olcum && A.ga4 && !yuklu.ga4) { yuklu.ga4 = true; gtag('config', A.ga4, ek); }
      if (izin.reklam && A.googleAds && !yuklu.ads) { yuklu.ads = true; gtag('config', A.googleAds, ek); }
    }
    if (izin.olcum && A.clarity) {
      if (!yuklu.clarity) {
        yuklu.clarity = true;
        // Formlar kayıtta kapalı görünsün.
        document.querySelectorAll('form').forEach(function (f) { f.setAttribute('data-clarity-mask', 'true'); });
        window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
        betik('https://www.clarity.ms/tag/' + A.clarity);
      }
      window.clarity('consentv2', { ad_Storage: izin.reklam ? 'granted' : 'denied', analytics_Storage: 'granted' });
    }
    if (izin.reklam && A.metaPixel && !yuklu.meta) {
      yuklu.meta = true;
      if (!window.fbq) {
        var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
        betik('https://connect.facebook.net/en_US/fbevents.js');
      }
      window.fbq('set', 'autoConfig', false, A.metaPixel); // Meta sayfayı kendi kendine taramasın.
      window.fbq('init', A.metaPixel);
      window.fbq('track', 'PageView');
    }
  }

  /* ---------- Olaylar ---------- */
  var META = { telefon_tikla: 'Contact', whatsapp_tikla: 'Contact', eposta_tikla: 'Contact', yol_tarifi_tikla: 'FindLocation', generate_lead: 'Lead' };
  function olay(ad, bilgi) {
    bilgi = bilgi || {};
    if (yuklu.ga4) window.gtag('event', ad, Object.assign({ send_to: A.ga4 }, bilgi));
    if (yuklu.ads && A.adsDonusum && A.adsDonusum[ad]) window.gtag('event', 'conversion', { send_to: A.googleAds + '/' + A.adsDonusum[ad] });
    if (yuklu.clarity) window.clarity('event', ad);
    if (yuklu.meta && META[ad]) window.fbq('track', META[ad]);
  }
  function kisalt(s) { return (s || '').replace(/\s+/g, ' ').trim().slice(0, 100); }
  function etiketAdi(el) {
    var img = el.querySelector && el.querySelector('img[alt]');
    return kisalt(el.getAttribute('data-olcum') || el.getAttribute('aria-label') || el.innerText || el.value || (img && img.alt) || el.id || 'adsız')
      .replace(/\S+@\S+/g, 'e-posta').replace(/\+?\d[\d\s().-]{8,}\d/g, 'telefon');
  }
  function bolumAdi(el) {
    var b = el.closest('[data-bolum],section,header,footer,nav,main');
    if (!b) { var kok = el.getRootNode(); return kok.host ? kisalt(kok.host.getAttribute('data-bolum') || kok.host.id || 'katman') : 'sayfa'; }
    var h = b.tagName === 'SECTION' && b.querySelector('h1,h2,h3');
    return kisalt(b.getAttribute('data-bolum') || b.id || (h && h.innerText) || b.tagName.toLowerCase());
  }
  function tur(el) {
    var h = (el.getAttribute('href') || '').toLowerCase(), host = '';
    if (h.indexOf('tel:') === 0) return 'telefon_tikla';
    if (h.indexOf('mailto:') === 0) return 'eposta_tikla';
    if (h.indexOf('whatsapp:') === 0) return 'whatsapp_tikla';
    var u; try { u = new URL(el.href, location.href); host = u.hostname.replace(/^www\./, ''); } catch (e) { return 'buton_tikla'; }
    if (!el.href) return 'buton_tikla';
    if (/(^|\.)(wa\.me|whatsapp\.com)$/.test(host)) return 'whatsapp_tikla';
    if (host === 'maps.app.goo.gl' || /^maps\.(google|apple)\./.test(host) || (/^google\./.test(host) && u.pathname.indexOf('/maps') === 0) || (/(^|\.)yandex\./.test(host) && /maps|harita/.test(u.href))) return 'yol_tarifi_tikla';
    if (/(^|\.)(instagram|facebook|linkedin|youtube|tiktok|x|twitter)\.com$/.test(host)) return 'sosyal_tikla';
    if (/\.(pdf|docx?|xlsx?|zip|dwg)$/i.test(u.pathname)) return 'dosya_indir';
    return 'buton_tikla';
  }
  document.addEventListener('click', function (e) {
    var ic = (e.composedPath && e.composedPath()[0]) || e.target, el = ic.closest && ic.closest('a,button,[role=button],input[type=submit],[data-olcum]');
    if (!el || el.closest('[data-olcum-yok],[data-cerez-ayarlari],.fiup-cerez')) return;
    var hedef = '';
    // Hedefte yalnızca adres yazılır; WhatsApp mesajı, telefon ve e-posta yazılmaz.
    try { if (/^https?:/.test(el.href)) { var u = new URL(el.href); hedef = /wa\.me|whatsapp/.test(u.hostname) ? 'whatsapp' : (u.origin + u.pathname).slice(0, 100); } } catch (x) {}
    olay(tur(el), { buton: etiketAdi(el), bolum: bolumAdi(el), hedef: hedef });
  }, true);

  /* ---------- İzin penceresi ---------- */
  function cerezSil(desen) {
    var alanlar = [''], p = location.hostname.split('.');
    for (var i = 0; i < p.length - 1; i++) alanlar.push('; domain=.' + p.slice(i).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var ad = c.split('=')[0].trim();
      if (desen.test(ad)) alanlar.forEach(function (d) { document.cookie = ad + '=; Max-Age=0; path=/' + d; });
    });
  }
  function kaydet(o, r) {
    var geriAlindi = (izin.olcum && !o) || (izin.reklam && !r);
    izin = { olcum: o, reklam: r };
    try { localStorage.setItem(ANAHTAR, JSON.stringify({ olcum: o, reklam: r, tarih: Date.now(), surum: SURUM })); } catch (e) {}
    kapat();
    if (geriAlindi) { location.reload(); return; } // Çerezler açılışta silinir; Google sayfa kapanırken yeniden yazabiliyor.
    baslat();
  }
  var kutu = null;
  function kapat() { if (kutu) { kutu.remove(); kutu = null; } }
  function goster(ayrinti) {
    kapat();
    kutu = document.createElement('div');
    kutu.className = 'fiup-cerez'; kutu.setAttribute('role', 'region'); kutu.setAttribute('aria-label', 'Çerez tercihleri');
    kutu.innerHTML =
      '<style>.fiup-cerez{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;max-width:720px;margin:0 auto;padding:16px;background:#fff;color:#1a1a1a;border:1px solid #ccc;border-radius:12px;box-shadow:0 6px 30px rgba(0,0,0,.2);font:15px/1.5 system-ui,sans-serif;max-height:80vh;overflow:auto;box-sizing:border-box}' +
      '.fiup-cerez p{margin:0 0 12px;color:inherit}.fiup-cerez a{color:inherit;text-decoration:underline}.fiup-cerez label{display:block;margin:0 0 10px;color:inherit}.fiup-cerez [hidden]{display:none}' +
      '.fiup-cerez-d{display:flex;flex-wrap:wrap;gap:8px}.fiup-cerez button{flex:1 1 140px;min-height:44px;padding:8px 14px;font:inherit;font-weight:600;color:#fff;background:#1a1a1a;border:0;border-radius:8px;cursor:pointer}.fiup-cerez button:focus-visible{outline:3px solid #4c8dff;outline-offset:2px}</style>' +
      '<p>İzin verirseniz sitemizin nasıl kullanıldığını' + (olcumVar ? ' ölçmek' : '') + (olcumVar && reklamVar ? ' ve' : '') + (reklamVar ? ' reklamlarımızı değerlendirmek' : '') + ' için çerez kullanırız. Seçiminizi dilediğiniz zaman değiştirebilirsiniz. <a data-metin>Çerez aydınlatma metni</a></p>' +
      '<div data-ayrinti hidden>' +
      (olcumVar ? '<label><input type="checkbox" data-o> <b>Ölçüm:</b> hangi sayfa ve butonların kullanıldığını gösterir (' + [A.ga4 && 'Google Analytics', A.clarity && 'Microsoft Clarity'].filter(Boolean).join(', ') + ').</label>' : '') +
      (reklamVar ? '<label><input type="checkbox" data-r> <b>Reklam:</b> reklamların sonucunu ölçer ve size uygun reklam gösterilmesini sağlar (' + [A.metaPixel && 'Meta', A.googleAds && 'Google Ads'].filter(Boolean).join(', ') + ').</label>' : '') +
      '</div><div class="fiup-cerez-d"><button type="button" data-k>Kabul et</button><button type="button" data-n>Reddet</button><button type="button" data-t>Tercihler</button></div>';
    var q = function (s) { return kutu.querySelector(s); };
    q('[data-metin]').href = A.cerezMetni || '/cerez-politikasi/';
    if (q('[data-o]')) q('[data-o]').checked = izin.olcum;
    if (q('[data-r]')) q('[data-r]').checked = izin.reklam;
    q('[data-k]').onclick = function () { kaydet(olcumVar, reklamVar); };
    q('[data-n]').onclick = function () { kaydet(false, false); };
    function ac() { q('[data-ayrinti]').hidden = false; q('[data-t]').textContent = 'Seçimimi kaydet'; }
    q('[data-t]').onclick = function () {
      if (q('[data-ayrinti]').hidden) return ac();
      kaydet(!!(q('[data-o]') && q('[data-o]').checked), !!(q('[data-r]') && q('[data-r]').checked));
    };
    if (ayrinti) ac();
    document.body.appendChild(kutu);
  }

  /* ---------- Dışarıya açık komutlar ---------- */
  window.fiupOlcum = {
    formBasarili: function (formAdi) { olay('generate_lead', { form_adi: kisalt(formAdi || 'form') }); },
    olay: olay,
    cerezAyarlari: function () { goster(true); }
  };
  function hazir() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-cerez-ayarlari]');
      if (b) { e.preventDefault(); goster(true); }
    });
    if (!olcumVar && !reklamVar) return;
    var k = izinOku();
    if (k) izin = { olcum: !!k.olcum && olcumVar, reklam: !!k.reklam && reklamVar };
    if (!izin.olcum) cerezSil(/^(_ga|_gid|_clck|_clsk)/);
    if (!izin.reklam) cerezSil(/^(_gcl|_fbp|_fbc)/);
    if (k) baslat(); else goster(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hazir); else hazir();
})();
