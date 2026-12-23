'use strict';
(() => {
const API = window.PANEL_API, SITE = window.PANEL_SITE || '../';
const uyg = document.getElementById('uyg');
const BEDENLER = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'], NUMARALAR = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47'];
const RENKLER = ['Siyah', 'Beyaz', 'Gri', 'Gri Melanj', 'Antrasit', 'Füme', 'Lacivert', 'Mavi', 'Saks Mavi', 'Petrol Mavi', 'Turkuaz', 'Kırmızı', 'Bordo', 'Turuncu', 'Sarı', 'Yeşil', 'Haki', 'Kahverengi', 'Bej', 'Krem', 'Mor', 'Pembe', 'Kamuflaj', 'Şeffaf'];
let ben = null, katalog = null, canli = {}, durum = null, urunler = [], degisti = false, gorunum = 'urunler';
const suzgec = { ara: '', grup: '', durum: '', sinir: 60 };

/* ---- yardımcılar ---- */
function h(ad, oz = {}, ...cocuk) {
  const e = document.createElement(ad);
  for (const [k, v] of Object.entries(oz || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'value') e.value = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...cocuk.flat(3).filter(c => c != null && c !== false).map(c => c instanceof Node ? c : String(c)));
  if (oz && 'value' in oz && ad === 'select') e.value = oz.value;
  return e;
}
const jeton = { al: () => localStorage.getItem('panel-jeton'), yaz: j => j ? localStorage.setItem('panel-jeton', j) : localStorage.removeItem('panel-jeton') };
async function istek(m, yol, govde) {
  if (window.PANEL_SAHTE) return window.PANEL_SAHTE(m, yol, govde);
  const b = {}; if (jeton.al()) b.Authorization = 'Bearer ' + jeton.al();
  const ham = govde instanceof Blob;
  if (govde !== undefined) b['Content-Type'] = ham ? 'image/jpeg' : 'application/json';
  let r;
  try { r = await fetch(API + yol, { method: m, headers: b, body: ham ? govde : govde === undefined ? undefined : JSON.stringify(govde) }); }
  catch { throw new Error('Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.'); }
  const v = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (r.status === 401 && ben) { ben = null; jeton.yaz(null); degisti = false; girisEkrani(); }
    throw new Error(v.hata || 'Bir sorun oldu, tekrar dene.');
  }
  return v;
}
function bildir(m, kotu) {
  const e = h('div', { class: kotu ? 'kotu' : '' }, m);
  document.getElementById('bildirim').append(e);
  setTimeout(() => e.remove(), kotu ? 8000 : 5000);
}
async function calistir(d, is) {
  if (d) d.disabled = true;
  try { return await is(); } catch (e) { bildir(e.message, true); } finally { if (d) d.disabled = false; }
}
function sor(baslik, metin, evet, { not, tehlike } = {}) {
  return new Promise(coz => {
    const n = not && h('textarea', { 'aria-label': not, placeholder: not, style: 'margin-top:14px;min-height:80px' });
    const d = h('dialog', { 'aria-label': baslik, onclose: () => { const v = d.returnValue === 'evet' ? (n ? n.value.trim() || true : true) : false; d.remove(); coz(v); } },
      h('h2', {}, baslik), h('p', {}, metin), n,
      h('div', { class: 'eylem' }, h('button', { class: 'd ' + (tehlike ? 'sil' : 'ana'), onclick: () => d.close('evet') }, evet), h('button', { class: 'd', onclick: () => d.close('') }, 'Vazgeç')));
    document.body.append(d); d.showModal();
  });
}
// Şifre sunucuya hiç gitmez; ondan türetilen anahtar gider
async function anahtar(ad, sifre) {
  const c = new TextEncoder(), k = await crypto.subtle.importKey('raw', c.encode(sifre), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: c.encode('akyol-panel|' + ad), iterations: 600000 }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const gorsel = r => !r ? '' : r.startsWith('panel:') ? (window.PANEL_GORSEL ? window.PANEL_GORSEL(r) : API + '/gorsel/' + r.slice(6)) : SITE + r;
const grupAd = s => (katalog.gruplar.find(g => g.slug === s) || {}).ad || s;
const tarih = z => new Date(z).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const kopya = x => JSON.parse(JSON.stringify(x));
const kucult = s => s.toLocaleLowerCase('tr');

/* ---- fotoğraf: sitedeki bütün ürünlerle aynı kare, aynı boşluk ---- */
async function fotoHazirla(dosya) {
  let im;
  try { im = await createImageBitmap(dosya, { imageOrientation: 'from-image' }); }
  catch { throw new Error(`"${dosya.name}" açılamadı. JPG veya PNG fotoğraf seç.`); }
  const o = Math.min(1, 1800 / Math.max(im.width, im.height)), w = Math.max(1, Math.round(im.width * o)), y = Math.max(1, Math.round(im.height * o));
  const a = h('canvas', { width: w, height: y }), ac = a.getContext('2d', { willReadFrequently: true });
  ac.fillStyle = '#fff'; ac.fillRect(0, 0, w, y); ac.drawImage(im, 0, 0, w, y); im.close();
  const p = ac.getImageData(0, 0, w, y).data, kenar = [[], [], []];
  const ek = (x, z) => { const i = (z * w + x) * 4; for (let c = 0; c < 3; c++) kenar[c].push(p[i + c]); };
  for (let x = 0; x < w; x++) { ek(x, 0); ek(x, y - 1); }
  for (let z = 0; z < y; z++) { ek(0, z); ek(w - 1, z); }
  const zemin = kenar.map(k => k.sort((m, n) => m - n)[k.length >> 1]);
  let x0 = w, y0 = y, x1 = -1, y1 = -1;
  for (let z = 0, i = 0; z < y; z++) for (let x = 0; x < w; x++, i += 4) {
    if (.299 * Math.abs(p[i] - zemin[0]) + .587 * Math.abs(p[i + 1] - zemin[1]) + .114 * Math.abs(p[i + 2] - zemin[2]) > 28) {
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < y0) y0 = z; if (z > y1) y1 = z;
    }
  }
  if (x1 < 0) { x0 = y0 = 0; x1 = w - 1; y1 = y - 1; }
  const S = 900, ow = x1 - x0 + 1, oh = y1 - y0 + 1, k = S * .84 / Math.max(ow, oh), t = h('canvas', { width: S, height: S }), tc = t.getContext('2d');
  tc.fillStyle = Math.min(...zemin) < 235 ? `rgb(${zemin})` : '#fff'; tc.fillRect(0, 0, S, S);
  tc.imageSmoothingQuality = 'high';
  tc.drawImage(a, x0, y0, ow, oh, (S - ow * k) / 2, (S - oh * k) / 2, ow * k, oh * k);
  return new Promise((c, r) => t.toBlob(b => b ? c(b) : r(new Error('Fotoğraf hazırlanamadı.')), 'image/jpeg', .9));
}

/* ---- veri ---- */
async function yukle() {
  const cek = async (yol, yoksa) => { const r = await fetch(SITE + yol, { cache: 'no-cache' }); if (r.ok) return r.json(); if (yoksa && r.status === 404) return yoksa; throw new Error('Ürün listesi yüklenemedi. Sayfayı yenile.'); };
  const [k, c, d] = await Promise.all([katalog || cek('veri/urun-katalog.json'), cek('veri/panel-urunler.json', { urunler: {} }), istek('GET', '/durum')]);
  katalog = k; canli = c.urunler; durum = d; birlestir();
}
function birlestir() {
  const m = new Map(katalog.urunler.map(u => [u.key, { ...u, hal: '' }]));
  for (const o of durum.onayli) {
    const islendi = canli[o.urun_key] && canli[o.urun_key].surum === o.surum;
    if (o.silindi) { if (islendi) m.delete(o.urun_key); else if (m.has(o.urun_key)) m.get(o.urun_key).hal = 'siliniyor'; }
    else m.set(o.urun_key, { ...o.veri, key: o.urun_key, hal: islendi ? 'yayinda' : 'isleniyor' });
  }
  for (const d of durum.degisiklikler) if (d.durum === 'bekliyor') {
    const e = m.get(d.urun_key);
    if (d.tur === 'sil') { if (e) m.set(d.urun_key, { ...e, hal: 'silme', deg: d }); }
    else m.set(d.urun_key, { ...d.veri, key: d.urun_key, hal: 'bekliyor', deg: d });
  }
  urunler = [...m.values()].reverse().sort((a, b) => !!b.deg - !!a.deg);
}
const HAL = { bekliyor: ['bekliyor', 'Onay bekliyor'], silme: ['silme', 'Silinmesi onay bekliyor'], isleniyor: ['bekliyor', 'Siteye işleniyor'], siliniyor: ['silme', 'Siteden siliniyor'], yayinda: ['yayinda', 'Yayında'] };
const rozet = hal => HAL[hal] ? h('span', { class: 'rozet ' + HAL[hal][0] }, HAL[hal][1]) : h('span', { class: 'rozet' });

/* ---- giriş ---- */
function sifreFormu({ baslik, aciklama, kod, dugme, gonder, yeni }) {
  const ad = h('input', { required: true, autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false' });
  const s = h('input', { type: 'password', required: true, minlength: yeni ? 10 : 1, autocomplete: yeni ? 'new-password' : 'current-password' });
  const hata = h('p', { class: 'hata', role: 'alert' }), d = h('button', { class: 'd ana' }, dugme);
  uyg.replaceChildren(h('div', { class: 'giris' }, h('div', { class: 'marka' }, 'AKYOL'),
    h('form', { onsubmit: async e => {
      e.preventDefault(); d.disabled = true; hata.textContent = '';
      try { const a = ad.value.trim().toLowerCase(), c = await istek('POST', gonder, { ad: a, anahtar: await anahtar(a, s.value), kod }); jeton.yaz(c.jeton); ben = { ad: c.ad, rol: c.rol }; history.replaceState(null, '', location.pathname); await ac(); }
      catch (x) { hata.textContent = x.message; d.disabled = false; }
    } }, h('h1', {}, baslik), aciklama && h('p', { class: 'yard' }, aciklama),
    h('label', { class: 'al' }, h('span', {}, 'Kullanıcı adı'), ad), h('label', { class: 'al' }, h('span', {}, 'Şifre'), s, yeni && h('small', {}, 'En az 10 karakter.')), hata, d)));
  ad.focus();
}
const girisEkrani = () => sifreFormu({ baslik: 'Ürün paneli', dugme: 'Giriş yap', gonder: '/giris' });

/* ---- çerçeve ---- */
async function git(yeni, is) {
  if (degisti && !await sor('Kaydetmeden çıkılsın mı?', 'Yaptığın değişiklikler gönderilmedi, çıkarsan kaybolur.', 'Çık', { tehlike: true })) return;
  degisti = false; gorunum = yeni; (is || EKRAN[yeni])(); scrollTo(0, 0);
}
function cerceve(...ic) {
  const bek = durum.degisiklikler.filter(d => d.durum === 'bekliyor').length, y = ben.rol === 'yonetici';
  const sek = (k, ad, n) => h('button', { 'aria-current': gorunum === k ? 'page' : null, onclick: () => git(k) }, ad, n ? h('span', { class: 'sayi' }, n) : null);
  uyg.replaceChildren(h('header', { class: 'ust' }, h('div', {}, h('div', { class: 'marka' }, 'AKYOL'),
    h('nav', { class: 'sekme', 'aria-label': 'Panel' }, sek('urunler', 'Ürünler'), sek('onay', y ? 'Onay bekleyenler' : 'Gönderdiklerim', y ? bek : 0), sek('hesap', y ? 'Kullanıcılar' : 'Hesabım')),
    h('button', { class: 'metin kisi', onclick: () => calistir(null, async () => { if (degisti && !await sor('Kaydetmeden çıkılsın mı?', 'Yaptığın değişiklikler kaybolur.', 'Çık', { tehlike: true })) return; degisti = false; await istek('POST', '/cikis').catch(() => {}); ben = null; jeton.yaz(null); girisEkrani(); }) }, 'Çıkış yap'))), h('main', {}, ...ic));
}

/* ---- ürün listesi ---- */
function urunEkrani() {
  const liste = h('div');
  const ciz = () => {
    const a = kucult(suzgec.ara.trim()).split(/\s+/).filter(Boolean);
    const s = urunler.filter(u => (!suzgec.grup || u.grup === suzgec.grup || (katalog.gruplar.find(g => g.slug === u.grup) || {}).ana === suzgec.grup.replace(/^ana:/, '') && suzgec.grup.startsWith('ana:'))
      && (!suzgec.durum || (suzgec.durum === 'bekleyen' ? !!u.deg : !u.deg))
      && a.every(k => kucult([u.ad, u.kod, ...u.renkler.flatMap(r => [r.renk, r.kod || ''])].join(' ')).includes(k)));
    liste.replaceChildren(h('p', { class: 'yard', style: 'margin:0 0 10px' }, `${s.length} ürün`),
      s.length ? h('ul', { class: 'liste' }, s.slice(0, suzgec.sinir).map(u => h('li', {}, h('button', { class: 'satir', onclick: () => git('urunler', () => duzenle(u)) },
        h('img', { src: gorsel(u.renkler[0].gorseller[0]), alt: '', loading: 'lazy' }),
        h('span', {}, h('strong', {}, u.ad), h('span', {}, [u.kod, grupAd(u.grup), u.renkler.length > 1 ? u.renkler.length + ' renk' : u.renkler[0].renk].filter(Boolean).join(' · '))), rozet(u.hal)))))
        : h('div', { class: 'bos' }, 'Aramana uyan ürün yok. Aramayı veya kategoriyi değiştir.'),
      s.length > suzgec.sinir ? h('div', { class: 'eylem' }, h('button', { class: 'd', onclick: () => { suzgec.sinir += 120; ciz(); } }, 'Daha fazla göster')) : null);
  };
  const sec = (ad, k, ...o) => h('select', { 'aria-label': ad, onchange: e => { suzgec[k] = e.target.value; suzgec.sinir = 60; ciz(); } }, ...o);
  const g = sec('Kategori', 'grup', h('option', { value: '' }, 'Bütün kategoriler'), katalog.ana.map(a => h('optgroup', { label: a.ad }, h('option', { value: 'ana:' + a.slug }, a.ad + ' (hepsi)'), katalog.gruplar.filter(x => x.ana === a.slug).map(x => h('option', { value: x.slug }, x.ad)))));
  const d = sec('Durum', 'durum', h('option', { value: '' }, 'Bütün durumlar'), h('option', { value: 'bekleyen' }, 'Onay bekleyenler'), h('option', { value: 'diger' }, 'Bekleyen değişikliği olmayanlar'));
  g.value = suzgec.grup; d.value = suzgec.durum;
  cerceve(h('div', { class: 'bas' }, h('h1', {}, 'Ürünler'), h('button', { class: 'd ana', onclick: () => git('urunler', () => duzenle(null)) }, 'Yeni ürün ekle')),
    h('div', { class: 'suz' }, h('input', { type: 'search', placeholder: 'Ürün adı, kod veya renk ara', 'aria-label': 'Ürün ara', value: suzgec.ara, oninput: e => { suzgec.ara = e.target.value; suzgec.sinir = 60; ciz(); } }), g, d), liste);
  ciz();
}

/* ---- ekleme ve düzenleme ---- */
function duzenle(u) {
  const v = u ? kopya({ ad: u.ad, kod: u.kod || '', grup: u.grup, aciklama: u.aciklama, bedenler: u.bedenler || [], renkler: u.renkler }) : { ad: '', kod: '', grup: '', aciklama: '', bedenler: [], renkler: [{ renk: '', kod: '', cumle: '', gorseller: [] }] };
  const onizleme = new Map(); let yuklenen = 0;
  const dokun = () => { degisti = true; };
  const bag = (o, k) => ({ value: o[k] || '', oninput: e => { o[k] = e.target.value; dokun(); } });
  const alan = (ad, ic, yard, tam) => h('label', { class: 'al' + (tam ? ' tam' : '') }, h('span', {}, ad), ic, yard && h('small', {}, yard));

  const grup = h('select', { onchange: e => { v.grup = e.target.value; dokun(); } });
  const grupDoldur = a => { grup.replaceChildren(h('option', { value: '' }, a ? 'Ürün grubu seç' : 'Önce kategori seç'), ...katalog.gruplar.filter(g => g.ana === a).map(g => h('option', { value: g.slug }, g.ad))); grup.disabled = !a; };
  const ana = h('select', { onchange: e => { v.grup = ''; grupDoldur(e.target.value); dokun(); } }, h('option', { value: '' }, 'Kategori seç'), katalog.ana.map(a => h('option', { value: a.slug }, a.ad)));
  const g0 = katalog.gruplar.find(g => g.slug === v.grup); ana.value = g0 ? g0.ana : ''; grupDoldur(ana.value); grup.value = v.grup;

  const bedenKutu = h('div');
  const bedenCiz = () => {
    const c = l => h('div', { class: 'cip' }, l.map(b => h('button', { type: 'button', 'aria-pressed': String(v.bedenler.includes(b)), onclick: () => { v.bedenler = v.bedenler.includes(b) ? v.bedenler.filter(x => x !== b) : [...v.bedenler, b]; const s = [...BEDENLER, ...NUMARALAR]; v.bedenler.sort((x, y) => (s.indexOf(x) + 1 || 99) - (s.indexOf(y) + 1 || 99)); dokun(); bedenCiz(); } }, b)));
    const ozel = v.bedenler.filter(b => !BEDENLER.includes(b) && !NUMARALAR.includes(b)), y = h('input', { placeholder: 'Başka beden veya ölçü yaz', 'aria-label': 'Başka beden veya ölçü', maxlength: 20 });
    const ekle = () => { const b = y.value.trim(); if (b && !v.bedenler.includes(b)) { v.bedenler.push(b); dokun(); } bedenCiz(); };
    y.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ekle(); } });
    bedenKutu.replaceChildren(c(BEDENLER), c(NUMARALAR), ozel.length ? c(ozel) : '', h('div', { style: 'display:flex;gap:8px;max-width:380px' }, y, h('button', { type: 'button', class: 'd', onclick: ekle }, 'Ekle')));
  };
  bedenCiz();

  const renkKutu = h('div');
  const renkCiz = () => renkKutu.replaceChildren(...v.renkler.map((r, i) => {
    const fotolar = h('div', { class: 'fotolar' });
    const fotoCiz = () => fotolar.replaceChildren(...r.gorseller.map((g, n) => h('div', { class: 'foto' }, h('img', { src: onizleme.get(g) || gorsel(g), alt: `${r.renk || 'Ürün'} fotoğraf ${n + 1}` }),
      h('div', {}, n ? h('button', { type: 'button', onclick: () => { r.gorseller.unshift(r.gorseller.splice(n, 1)[0]); dokun(); fotoCiz(); } }, 'Öne al') : h('b', {}, 'Ana görsel'),
        h('button', { type: 'button', 'aria-label': `Fotoğraf ${n + 1} kaldır`, onclick: () => { r.gorseller.splice(n, 1); dokun(); fotoCiz(); } }, 'Kaldır')))),
      h('label', { class: 'fotoekle' }, h('span', {}, 'Fotoğraf ekle'), h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', multiple: true, onchange: async e => {
        const y = e.target.previousSibling, ds = [...e.target.files]; if (!ds.length) return;
        e.target.disabled = true; yuklenen++; dokun();
        for (const [n, d] of ds.entries()) {
          y.textContent = `Yükleniyor ${n + 1}/${ds.length}`;
          try { const b = await fotoHazirla(d), c = await istek('POST', '/gorsel', b); onizleme.set(c.ref, URL.createObjectURL(b)); r.gorseller.push(c.ref); } catch (x) { bildir(x.message, true); }
        }
        yuklenen--; fotoCiz();
      } })));
    fotoCiz();
    return h('div', { class: 'renk' }, h('div', { class: 'renkbas' }, h('h3', {}, v.renkler.length > 1 ? `${i + 1}. renk` : 'Renk'),
      v.renkler.length > 1 && h('button', { type: 'button', class: 'd sil kucuk', onclick: async () => { if ((r.renk || r.gorseller.length) && !await sor('Renk kaldırılsın mı?', `${r.renk || 'Bu renk'} ve fotoğrafları bu üründen çıkar.`, 'Rengi kaldır', { tehlike: true })) return; v.renkler.splice(i, 1); dokun(); renkCiz(); } }, 'Rengi kaldır')),
      h('div', { class: 'iki' }, alan('Renk adı', h('input', { ...bag(r, 'renk'), list: 'renkler', maxlength: 60 }), 'İki renkliyse tire koy: Lacivert-Siyah'), alan('Bu rengin kodu', h('input', { ...bag(r, 'kod'), maxlength: 60 }), 'Rengin ayrı kodu yoksa boş bırak.'),
        alan('Bu renk için kısa açıklama', h('input', { ...bag(r, 'cumle'), maxlength: 600 }), 'İsteğe bağlı. Boş bırakırsan ürün açıklamasının ilk cümlesi görünür.', true)),
      h('div', { class: 'al', style: 'margin-top:16px' }, h('span', {}, 'Fotoğraflar'), fotolar, h('small', {}, 'Ürünün tamamı görünen, düz zeminli fotoğraf seç. Hepsi aynı boyuta kendiliğinden getirilir.')));
  }));
  renkCiz();

  const gonder = h('button', { class: 'd ana', onclick: () => calistir(gonder, async () => {
    if (yuklenen) throw new Error('Fotoğraflar hâlâ yükleniyor, bitince tekrar dene.');
    if (!v.ad.trim()) throw new Error('Ürün adını yaz.');
    if (!v.grup) throw new Error('Kategori ve ürün grubunu seç.');
    if (!v.aciklama.trim()) throw new Error('Açıklamayı yaz.');
    for (const r of v.renkler) { if (!r.renk.trim()) throw new Error('Her rengin adını yaz.'); if (!r.gorseller.length) throw new Error(`${r.renk} için en az bir fotoğraf ekle.`); }
    await istek('POST', '/degisiklik', { tur: u ? 'duzenle' : 'ekle', key: u ? u.key : undefined, veri: v });
    degisti = false; await yukle(); git('onay'); bildir(ben.rol === 'yonetici' ? 'Onay bekleyenlere eklendi.' : 'Onaya gönderildi.');
  }) }, 'Onaya gönder');
  cerceve(h('button', { class: 'metin', onclick: () => git('urunler') }, 'Ürünlere dön'),
    h('div', { class: 'bas' }, h('h1', {}, u ? u.ad : 'Yeni ürün'), u && rozet(u.hal)),
    h('section', { class: 'kutu' }, h('h2', {}, 'Ürün bilgileri'), h('div', { class: 'iki' }, alan('Kategori', ana), alan('Ürün grubu', grup), alan('Ürün adı', h('input', { ...bag(v, 'ad'), maxlength: 120 })), alan('Ürün kodu', h('input', { ...bag(v, 'kod'), maxlength: 60 }), 'Örnek: aky-3307'),
      alan('Açıklama', h('textarea', { ...bag(v, 'aciklama'), maxlength: 4000 }), 'Kumaş, kullanım yeri ve öne çıkan özellikler. İlk cümle Google sonuçlarında görünür.', true))),
    h('section', { class: 'kutu' }, h('h2', {}, 'Bedenler'), bedenKutu, h('p', { class: 'yard' }, 'Bedeni olmayan ürünlerde boş bırak.')),
    h('section', { class: 'kutu' }, h('h2', {}, 'Renkler ve fotoğraflar'), renkKutu, h('button', { type: 'button', class: 'd', onclick: () => { v.renkler.push({ renk: '', kod: '', cumle: '', gorseller: [] }); dokun(); renkCiz(); } }, 'Renk ekle')),
    h('datalist', { id: 'renkler' }, RENKLER.map(r => h('option', { value: r }))),
    h('div', { class: 'altbar' }, h('div', {}, u && h('button', { class: 'd sil', onclick: e => calistir(e.currentTarget, async () => {
      if (!await sor('Ürün silinsin mi?', `"${u.ad}" bütün renkleriyle siteden kalkar. Silme de önce onaya gider.`, 'Ürünü sil', { tehlike: true })) return;
      const c = await istek('POST', '/degisiklik', { tur: 'sil', key: u.key }); degisti = false; await yukle(); git(c.vazgecildi ? 'urunler' : 'onay'); bildir(c.vazgecildi ? 'Ürün silindi.' : 'Silme isteği onaya gönderildi.');
    }) }, 'Ürünü sil'), gonder)));
}

/* ---- onay ---- */
function farklar(eski, yeni) {
  const s = [], ek = (ad, a, b) => { if (!eski ? b : a !== b) s.push(h('tr', {}, h('th', { scope: 'row' }, ad), h('td', {}, eski && a ? h('del', {}, a) : null, b || (eski ? 'Kaldırıldı' : '')))); };
  const e = eski || { renkler: [] };
  ek('Ürün adı', e.ad, yeni.ad); ek('Kod', e.kod || '', yeni.kod || ''); ek('Ürün grubu', e.grup && grupAd(e.grup), grupAd(yeni.grup)); ek('Bedenler', (e.bedenler || []).join(', '), (yeni.bedenler || []).join(', ')); ek('Açıklama', e.aciklama, yeni.aciklama);
  const ayni = (a, b) => (a.id && a.id === b.id) || (a.slug && a.slug === b.slug);
  for (const r of yeni.renkler) {
    const o = e.renkler.find(x => ayni(x, r)), fark = !o || ['renk', 'kod', 'cumle'].some(k => (o[k] || '') !== (r[k] || '')) || o.gorseller.join() !== r.gorseller.join();
    if (!fark) continue;
    const yaz = x => [x.renk, x.kod, x.cumle].filter(Boolean).join(' · ');
    s.push(h('tr', {}, h('th', { scope: 'row' }, eski && !o ? 'Yeni renk' : 'Renk'), h('td', {}, o && yaz(o) !== yaz(r) ? h('del', {}, yaz(o)) : null, yaz(r), h('div', { class: 'kucukler', style: 'margin-top:8px' }, r.gorseller.map(g => h('img', { class: 'kare', src: gorsel(g), alt: '' })))), ));
  }
  for (const o of e.renkler) if (!yeni.renkler.some(r => ayni(o, r))) s.push(h('tr', {}, h('th', { scope: 'row' }, 'Kaldırılan renk'), h('td', {}, h('del', {}, o.renk))));
  return s.length ? h('table', { class: 'fark' }, h('tbody', {}, s)) : h('p', { class: 'yard' }, 'Bilgilerde fark yok.');
}
function onayEkrani() {
  const y = ben.rol === 'yonetici', bek = durum.degisiklikler.filter(d => d.durum === 'bekliyor' && (y || d.ekleyen === ben.ad)), son = durum.degisiklikler.filter(d => d.durum !== 'bekliyor' && (y || d.ekleyen === ben.ad));
  const simdiki = k => { const o = durum.onayli.find(x => x.urun_key === k); return o ? (o.silindi ? null : o.veri) : katalog.urunler.find(x => x.key === k) || null; };
  const adi = d => (d.veri || simdiki(d.urun_key) || {}).ad || 'Silinen ürün';
  const karar = (d, is, m) => async e => calistir(e.currentTarget, async () => {
    let govde = {};
    if (is === 'reddet') { const n = await sor('Değişiklik reddedilsin mi?', 'Siteye çıkmaz. Ekleyen kişi notunu görür.', 'Reddet', { not: 'Neyi düzeltsin? (isteğe bağlı)', tehlike: true }); if (!n) return; if (n !== true) govde.aciklama = n; }
    const c = await istek('POST', `/degisiklik/${d.id}/${is}`, govde); await yukle(); onayEkrani();
    if (is === 'onayla' && !c.yayin) bildir('Onaylandı ama site güncellemesi başlatılamadı. "Siteyi güncelle" düğmesine bas.', true); else bildir(m);
  });
  const TUR = { ekle: 'Yeni ürün', duzenle: 'Düzenleme', sil: 'Silme isteği' };
  const kart = d => {
    const eski = simdiki(d.urun_key), v = d.veri || eski;
    return h('article', { class: 'kutu onay' }, h('div', {}, v && h('img', { class: 'buyuk', src: gorsel(v.renkler[0].gorseller[0]), alt: '' })),
      h('div', {}, h('p', { class: 'yard', style: 'margin:0' }, `${TUR[d.tur]} · ${d.ekleyen} · ${tarih(d.zaman)}`), h('h2', { style: 'font-size:1.3rem;margin-top:4px' }, adi(d)),
        d.tur === 'sil' ? h('p', { style: 'margin-top:10px' }, 'Onaylarsan ürün bütün renkleriyle siteden kalkar.') : farklar(d.tur === 'ekle' ? null : eski, v),
        h('div', { class: 'eylem' }, y && h('button', { class: 'd ana', onclick: karar(d, 'onayla', 'Onaylandı. Birkaç dakika içinde sitede görünür.') }, d.tur === 'sil' ? 'Silmeyi onayla' : 'Onayla ve yayınla'), y && h('button', { class: 'd', onclick: karar(d, 'reddet', 'Reddedildi.') }, 'Reddet'),
          d.tur !== 'sil' && h('button', { class: 'd', onclick: () => git('urunler', () => duzenle(urunler.find(u => u.key === d.urun_key))) }, 'Düzenle'), !y && h('button', { class: 'd', onclick: karar(d, 'gericek', 'Geri çekildi.') }, 'Geri çek'))));
  };
  const sonuc = d => {
    if (d.durum === 'reddedildi') return h('span', { class: 'rozet red' }, 'Reddedildi');
    const o = durum.onayli.find(x => x.urun_key === d.urun_key);
    if (o && o.surum !== d.id) return h('span', { class: 'rozet' }, 'Sonradan değişti');
    const c = canli[d.urun_key] && canli[d.urun_key].surum === d.id;
    return h('span', { class: 'rozet ' + (c ? 'yayinda' : 'bekliyor') }, c ? (d.tur === 'sil' ? 'Siteden silindi' : 'Yayında') : 'Siteye işleniyor');
  };
  const isl = durum.onayli.some(o => !(canli[o.urun_key] && canli[o.urun_key].surum === o.surum));
  cerceve(h('div', { class: 'bas' }, h('h1', {}, y ? 'Onay bekleyenler' : 'Gönderdiklerim'), h('div', { class: 'eylem', style: 'margin:0' }, y && isl && h('button', { class: 'd', onclick: e => calistir(e.currentTarget, async () => { const c = await istek('POST', '/yayinla'); if (!c.yayin) throw new Error('Site güncellemesi başlatılamadı. Biraz sonra tekrar dene.'); bildir('Site güncelleniyor, birkaç dakika sürer.'); }) }, 'Siteyi güncelle'), h('button', { class: 'd', onclick: e => calistir(e.currentTarget, async () => { await yukle(); onayEkrani(); }) }, 'Yenile'))),
    bek.length ? bek.map(kart) : h('div', { class: 'bos' }, y ? 'Onay bekleyen değişiklik yok.' : 'Onay bekleyen ürünün yok. Ürünler sayfasından yeni ürün ekleyebilirsin.'),
    son.length ? h('h2', { style: 'margin:28px 0 12px' }, 'Son sonuçlananlar') : null,
    son.length ? h('ul', { class: 'liste' }, son.map(d => h('li', { class: 'satir', style: 'grid-template-columns:minmax(0,1fr) auto' }, h('span', {}, h('strong', {}, adi(d)), h('span', {}, `${TUR[d.tur]} · ${d.ekleyen} · ${tarih(d.karar_zaman)}${d.aciklama ? ' · Not: ' + d.aciklama : ''}`)), sonuc(d)))) : null);
}

/* ---- kullanıcılar ---- */
async function hesapEkrani() {
  const y = ben.rol === 'yonetici';
  const liste = y ? await calistir(null, () => istek('GET', '/kullanicilar')) : null;
  if (!ben || gorunum !== 'hesap') return;
  const al = (ad, i, k) => h('label', { class: 'al' }, h('span', {}, ad), i, k && h('small', {}, k));
  const sif = (t = 'new-password') => h('input', { type: 'password', required: true, minlength: t === 'new-password' ? 10 : 1, autocomplete: t });
  const ad = h('input', { required: true, autocapitalize: 'none', autocomplete: 'off', pattern: '[a-z0-9._\\-]{3,30}' }), s = sif(), rol = h('select', {}, h('option', { value: 'ekleyen' }, 'Ekleyen: değişiklikleri onaya gider'), h('option', { value: 'yonetici' }, 'Yönetici: onaylar ve kullanıcı ekler'));
  const e1 = sif('current-password'), e2 = sif(), d1 = h('button', { class: 'd ana' }, 'Kullanıcı ekle'), d2 = h('button', { class: 'd' }, 'Şifreyi değiştir');
  cerceve(h('div', { class: 'bas' }, h('h1', {}, y ? 'Kullanıcılar' : 'Hesabım')),
    y && liste && h('ul', { class: 'liste', style: 'margin-bottom:16px' }, liste.map(k => h('li', { class: 'satir', style: 'grid-template-columns:minmax(0,1fr) auto' }, h('span', {}, h('strong', {}, k.ad), h('span', {}, k.rol === 'yonetici' ? 'Yönetici' : 'Ekleyen')), k.ad === ben.ad ? h('span', { class: 'rozet' }, 'Sen') : h('button', { class: 'd sil kucuk', onclick: e => calistir(e.currentTarget, async () => { if (!await sor('Kullanıcı silinsin mi?', `${k.ad} artık panele giremez. Eklediği ürünler kalır.`, 'Kullanıcıyı sil', { tehlike: true })) return; await istek('DELETE', '/kullanicilar/' + k.ad); hesapEkrani(); bildir('Kullanıcı silindi.'); }) }, 'Sil')))),
    y && h('form', { class: 'kutu', onsubmit: e => { e.preventDefault(); calistir(d1, async () => { await istek('POST', '/kullanicilar', { ad: ad.value.trim(), rol: rol.value, anahtar: await anahtar(ad.value.trim(), s.value) }); hesapEkrani(); bildir('Kullanıcı eklendi. Kullanıcı adını ve şifresini ona sen ilet.'); }); } },
      h('h2', {}, 'Yeni kullanıcı'), h('div', { class: 'iki' }, al('Kullanıcı adı', ad, 'Küçük harf ve rakam, Türkçe karakter olmadan.'), al('Şifre', s, 'En az 10 karakter.'), al('Yetki', rol)), h('div', { class: 'eylem' }, d1)),
    h('form', { class: 'kutu', onsubmit: e => { e.preventDefault(); calistir(d2, async () => { await istek('POST', '/sifre', { eski: await anahtar(ben.ad, e1.value), yeni: await anahtar(ben.ad, e2.value) }); e1.value = e2.value = ''; bildir('Şifren değişti.'); }); } },
      h('h2', {}, 'Şifreni değiştir'), h('div', { class: 'iki' }, al('Şu anki şifre', e1), al('Yeni şifre', e2, 'En az 10 karakter.')), h('div', { class: 'eylem' }, d2)));
}
const EKRAN = { urunler: urunEkrani, onay: onayEkrani, hesap: hesapEkrani };

/* ---- başlangıç ---- */
async function ac() {
  uyg.replaceChildren(h('main', {}, h('p', {}, 'Ürünler yükleniyor…')));
  try { await yukle(); } catch (e) { if (ben) uyg.replaceChildren(h('main', {}, h('div', { class: 'bos' }, e.message), h('div', { class: 'eylem' }, h('button', { class: 'd', onclick: ac }, 'Tekrar dene')))); return; }
  gorunum = ben.rol === 'yonetici' && durum.degisiklikler.some(d => d.durum === 'bekliyor') ? 'onay' : 'urunler';
  EKRAN[gorunum]();
}
addEventListener('beforeunload', e => { if (degisti) e.preventDefault(); });
if (window.PANEL_SAHTE) window.PANEL_AC = async () => { degisti = false; katalog = null; ben = await istek('GET', '/ben'); ac(); };
(async () => {
  const kod = new URLSearchParams(location.hash.slice(1)).get('kurulum');
  try {
    if (kod && (await istek('GET', '/kurulum')).gerekli) return sifreFormu({ baslik: 'Yönetici hesabını oluştur', aciklama: 'Ürünleri bu hesapla onaylayacaksın. Şifreni kimseyle paylaşma.', kod, dugme: 'Hesabı oluştur', gonder: '/kurulum', yeni: true });
    if (jeton.al() || window.PANEL_SAHTE) { ben = await istek('GET', '/ben'); return ac(); }
  } catch { ben = null; }
  girisEkrani();
})();
})();
