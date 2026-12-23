// Akyol ürün paneli arka ucu (Cloudflare Worker)
// Bağlar: DB (D1), GORSEL (KV). Değişkenler: IZINLI_KAYNAK, DEPO, KURULUM_OZET (ilk kurulum kodunun SHA-256 özeti). Gizli: GITHUB_ANAHTARI
const GUN = 86400000;
const KEY = /^[a-z0-9][a-z0-9-]{0,99}$/;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const SITE_GORSEL = /^gorseller\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.webp$/;
const AD = /^[a-z0-9._-]{3,30}$/;

class Hata extends Error { constructor(kod, mesaj) { super(mesaj); this.kod = kod; } }
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const ozet = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const rastgele = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const esit = (a, b) => { if (a.length !== b.length) return false; let f = 0; for (let i = 0; i < a.length; i++) f |= a.charCodeAt(i) ^ b.charCodeAt(i); return f === 0; };

function metin(v, ad, en, zorunlu) {
  const s = typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim() : '';
  if (zorunlu && !s) throw new Hata(400, `${ad} boş bırakılamaz.`);
  if (s.length > en) throw new Hata(400, `${ad} en fazla ${en} karakter olabilir.`);
  return s;
}

function urunDogrula(v) {
  if (!v || typeof v !== 'object') throw new Hata(400, 'Ürün bilgisi eksik.');
  if (!KEY.test(v.grup || '')) throw new Hata(400, 'Ürün grubu seç.');
  if (!Array.isArray(v.renkler) || !v.renkler.length) throw new Hata(400, 'En az bir renk ekle.');
  if (v.renkler.length > 40) throw new Hata(400, 'En fazla 40 renk eklenebilir.');
  const bedenler = Array.isArray(v.bedenler) ? v.bedenler.slice(0, 40).map(b => metin(b, 'Beden', 20, true)) : [];
  const adlar = new Set();
  const renkler = v.renkler.map(r => {
    const renk = metin(r.renk, 'Renk adı', 60, true);
    const k = renk.toLocaleLowerCase('tr');
    if (adlar.has(k)) throw new Hata(400, `"${renk}" rengi iki kez eklenmiş.`);
    adlar.add(k);
    const g = Array.isArray(r.gorseller) ? r.gorseller : [];
    if (!g.length) throw new Hata(400, `${renk} için en az bir fotoğraf ekle.`);
    if (g.length > 12) throw new Hata(400, `${renk} için en fazla 12 fotoğraf eklenebilir.`);
    for (const x of g) if (typeof x !== 'string' || !(SITE_GORSEL.test(x) || (x.startsWith('panel:') && UUID.test(x.slice(6))))) throw new Hata(400, 'Geçersiz fotoğraf.');
    const o = { id: UUID.test(r.id || '') ? r.id : crypto.randomUUID(), renk, kod: metin(r.kod, 'Renk kodu', 60), cumle: metin(r.cumle, 'Renk açıklaması', 600), gorseller: g };
    if (KEY.test(r.slug || '')) o.slug = r.slug;
    return o;
  });
  return { ad: metin(v.ad, 'Ürün adı', 120, true), kod: metin(v.kod, 'Ürün kodu', 60), grup: v.grup, aciklama: metin(v.aciklama, 'Açıklama', 4000, true), bedenler, renkler };
}

async function yayinla(env) {
  if (!env.GITHUB_ANAHTARI) return false;
  try {
    const r = await fetch(`https://api.github.com/repos/${env.DEPO}/dispatches`, {
      method: 'POST', body: JSON.stringify({ event_type: 'panel-yayin' }),
      headers: { Authorization: `Bearer ${env.GITHUB_ANAHTARI}`, Accept: 'application/vnd.github+json', 'User-Agent': 'akyol-panel', 'X-GitHub-Api-Version': '2022-11-28' },
    });
    return r.status === 204;
  } catch { return false; }
}

async function sinirla(env, anahtar, en, sure) {
  const simdi = Date.now();
  await env.DB.prepare('DELETE FROM deneme WHERE zaman < ?').bind(simdi - GUN).run();
  const { n } = await env.DB.prepare('SELECT COUNT(*) n FROM deneme WHERE anahtar = ? AND zaman > ?').bind(anahtar, simdi - sure).first();
  if (n >= en) throw new Hata(429, 'Çok fazla hatalı deneme oldu. 15 dakika sonra tekrar dene.');
}
const denemeYaz = (env, anahtar) => env.DB.prepare('INSERT INTO deneme VALUES (?, ?)').bind(anahtar, Date.now()).run();

async function kullaniciYaz(env, ad, rol, anahtar) {
  if (!AD.test(ad || '')) throw new Hata(400, 'Kullanıcı adı 3-30 karakter olmalı; küçük harf (Türkçe karakter olmadan), rakam, nokta ve tire kullanılabilir.');
  if (!/^[0-9a-f]{64}$/.test(anahtar || '')) throw new Hata(400, 'Şifre okunamadı.');
  const tuz = rastgele();
  return env.DB.prepare('INSERT INTO kullanici VALUES (?, ?, ?, ?, ?)').bind(ad, rol, tuz, await ozet(tuz + anahtar), Date.now());
}

async function oturumAc(env, k) {
  const jeton = rastgele();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM oturum WHERE bitis < ?').bind(Date.now()),
    env.DB.prepare('INSERT INTO oturum VALUES (?, ?, ?)').bind(await ozet(jeton), k.ad, Date.now() + 30 * GUN),
  ]);
  return { jeton, ad: k.ad, rol: k.rol };
}

async function kim(istek, env) {
  const j = (istek.headers.get('Authorization') || '').replace(/^Bearer /, '');
  if (!/^[0-9a-f]{64}$/.test(j)) throw new Hata(401, 'Giriş yapman gerekiyor.');
  const h = await ozet(j);
  const k = await env.DB.prepare('SELECT k.ad, k.rol FROM oturum o JOIN kullanici k ON k.ad = o.ad WHERE o.ozet = ? AND o.bitis > ?').bind(h, Date.now()).first();
  if (!k) throw new Hata(401, 'Oturumun kapandı, tekrar giriş yap.');
  return { ...k, oturum: h };
}
const yonetici = k => { if (k.rol !== 'yonetici') throw new Hata(403, 'Bu işlemi yalnızca yönetici yapabilir.'); };

async function yol(istek, env, u) {
  const m = istek.method, p = u.pathname;
  const govde = async () => {
    if (+(istek.headers.get('Content-Length') || 0) > 200000) throw new Hata(413, 'İstek çok büyük.');
    try { return await istek.json(); } catch { throw new Hata(400, 'İstek okunamadı.'); }
  };
  let e;

  // Herkese açık: yalnızca onaylanmış ürünler (sitede zaten görünen bilgiler)
  if (m === 'GET' && p === '/yayin.json') {
    const { results } = await env.DB.prepare('SELECT urun_key, veri, silindi, surum FROM urun ORDER BY sira').all();
    return { surum: results.reduce((a, r) => Math.max(a, r.surum), 0), urunler: results.map(r => r.silindi ? { key: r.urun_key, surum: r.surum, silindi: true } : { key: r.urun_key, surum: r.surum, veri: JSON.parse(r.veri) }) };
  }
  if (m === 'GET' && (e = p.match(/^\/gorsel\/([0-9a-f-]{36})$/))) {
    const veri = await env.GORSEL.get(e[1], 'stream');
    if (!veri) throw new Hata(404, 'Fotoğraf bulunamadı.');
    return new Response(veri, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'" } });
  }
  if (m === 'GET' && p === '/kurulum') {
    const { n } = await env.DB.prepare('SELECT COUNT(*) n FROM kullanici').first();
    return { gerekli: n === 0 };
  }
  const ip = 'ip:' + (istek.headers.get('CF-Connecting-IP') || '-');
  if (m === 'POST' && p === '/kurulum') {
    await sinirla(env, ip, 10, 900000);
    const b = await govde();
    if (!env.KURULUM_OZET || typeof b.kod !== 'string' || !esit(await ozet(b.kod), env.KURULUM_OZET)) { await denemeYaz(env, ip); throw new Hata(403, 'Kurulum kodu yanlış.'); }
    const { n } = await env.DB.prepare('SELECT COUNT(*) n FROM kullanici').first();
    if (n) throw new Hata(409, 'Kurulum daha önce yapılmış.');
    await (await kullaniciYaz(env, b.ad, 'yonetici', b.anahtar)).run();
    return oturumAc(env, { ad: b.ad, rol: 'yonetici' });
  }
  if (m === 'POST' && p === '/giris') {
    const b = await govde();
    const ad = typeof b.ad === 'string' ? b.ad.slice(0, 30) : '';
    await sinirla(env, ip, 20, 900000);
    await sinirla(env, 'ad:' + ad, 8, 900000);
    const k = await env.DB.prepare('SELECT * FROM kullanici WHERE ad = ?').bind(ad).first();
    const h = await ozet((k ? k.tuz : 'yok') + (typeof b.anahtar === 'string' ? b.anahtar : ''));
    if (!k || !esit(h, k.ozet)) { await denemeYaz(env, ip); await denemeYaz(env, 'ad:' + ad); throw new Hata(401, 'Kullanıcı adı veya şifre yanlış.'); }
    return oturumAc(env, k);
  }

  const k = await kim(istek, env);
  if (m === 'GET' && p === '/ben') return { ad: k.ad, rol: k.rol };
  if (m === 'POST' && p === '/cikis') { await env.DB.prepare('DELETE FROM oturum WHERE ozet = ?').bind(k.oturum).run(); return { tamam: true }; }

  if (m === 'POST' && p === '/sifre') {
    const b = await govde();
    const s = await env.DB.prepare('SELECT * FROM kullanici WHERE ad = ?').bind(k.ad).first();
    await sinirla(env, 'ad:' + k.ad, 8, 900000);
    if (!esit(await ozet(s.tuz + String(b.eski)), s.ozet)) { await denemeYaz(env, 'ad:' + k.ad); throw new Hata(403, 'Şu anki şifren yanlış.'); }
    if (!/^[0-9a-f]{64}$/.test(b.yeni || '')) throw new Hata(400, 'Yeni şifre okunamadı.');
    const tuz = rastgele();
    await env.DB.batch([
      env.DB.prepare('UPDATE kullanici SET tuz = ?, ozet = ? WHERE ad = ?').bind(tuz, await ozet(tuz + b.yeni), k.ad),
      env.DB.prepare('DELETE FROM oturum WHERE ad = ? AND ozet <> ?').bind(k.ad, k.oturum),
    ]);
    return { tamam: true };
  }

  if (m === 'GET' && p === '/durum') {
    const [onayli, liste] = await env.DB.batch([
      env.DB.prepare('SELECT urun_key, veri, silindi, surum FROM urun ORDER BY sira'),
      env.DB.prepare("SELECT * FROM degisiklik WHERE durum = 'bekliyor' OR id IN (SELECT id FROM degisiklik WHERE durum IN ('onaylandi','reddedildi') ORDER BY karar_zaman DESC LIMIT 40) ORDER BY id DESC"),
    ]);
    const ac = r => ({ ...r, veri: r.veri ? JSON.parse(r.veri) : null });
    return { onayli: onayli.results.map(ac), degisiklikler: liste.results.map(ac) };
  }

  if (m === 'POST' && p === '/gorsel') {
    const b = await istek.arrayBuffer();
    const d = new Uint8Array(b);
    if (d.length > 1500000) throw new Hata(413, 'Fotoğraf çok büyük.');
    if (d.length < 100 || d[0] !== 0xff || d[1] !== 0xd8 || d[2] !== 0xff) throw new Hata(400, 'Fotoğraf okunamadı.');
    const id = crypto.randomUUID();
    await env.GORSEL.put(id, b, { metadata: { ad: k.ad } });
    return { ref: 'panel:' + id };
  }

  if (m === 'POST' && p === '/degisiklik') {
    const b = await govde();
    if (!['ekle', 'duzenle', 'sil'].includes(b.tur)) throw new Hata(400, 'İşlem anlaşılamadı.');
    let key = b.key;
    if (b.tur === 'ekle' && !key) key = 'p-' + crypto.randomUUID();
    if (!KEY.test(key || '')) throw new Hata(400, 'Ürün bulunamadı.');
    const veri = b.tur === 'sil' ? null : JSON.stringify(urunDogrula(b.veri));
    const onceki = await env.DB.prepare("SELECT tur FROM degisiklik WHERE urun_key = ? AND durum = 'bekliyor' ORDER BY id DESC").bind(key).first();
    // Henüz onaylanmamış yeni bir ürün siliniyorsa sitede silinecek bir şey yok
    const sitede = !key.startsWith('p-') || await env.DB.prepare('SELECT 1 x FROM urun WHERE urun_key = ? AND silindi = 0').bind(key).first();
    if (key.startsWith('p-') && b.key && !sitede && !onceki) throw new Hata(404, 'Ürün bulunamadı.');
    const isler = [env.DB.prepare("UPDATE degisiklik SET durum = 'yenilendi', karar_zaman = ? WHERE urun_key = ? AND durum = 'bekliyor'").bind(Date.now(), key)];
    const vazgec = b.tur === 'sil' && !sitede;
    const tur = b.tur === 'sil' ? 'sil' : sitede ? 'duzenle' : 'ekle';
    if (!vazgec) isler.push(env.DB.prepare("INSERT INTO degisiklik (urun_key, tur, veri, durum, ekleyen, zaman) VALUES (?, ?, ?, 'bekliyor', ?, ?)").bind(key, tur, veri, k.ad, Date.now()));
    await env.DB.batch(isler);
    return { key, vazgecildi: vazgec };
  }

  if (m === 'POST' && (e = p.match(/^\/degisiklik\/(\d+)\/(onayla|reddet|gericek)$/))) {
    const id = +e[1], b = await govde();
    const d = await env.DB.prepare('SELECT * FROM degisiklik WHERE id = ?').bind(id).first();
    if (!d) throw new Hata(404, 'Değişiklik bulunamadı.');
    if (e[2] === 'gericek') {
      if (d.ekleyen !== k.ad && k.rol !== 'yonetici') throw new Hata(403, 'Yalnızca kendi değişikliğini geri çekebilirsin.');
    } else yonetici(k);
    const yeni = { onayla: 'onaylandi', reddet: 'reddedildi', gericek: 'gericekildi' }[e[2]];
    const r = await env.DB.prepare("UPDATE degisiklik SET durum = ?, karar_zaman = ?, aciklama = ? WHERE id = ? AND durum = 'bekliyor'").bind(yeni, Date.now(), metin(b.aciklama, 'Not', 500), id).run();
    if (!r.meta.changes) throw new Hata(409, 'Bu değişiklik bu arada yenilenmiş veya sonuçlanmış. Listeyi yenile.');
    if (e[2] !== 'onayla') return { tamam: true };
    await env.DB.prepare('INSERT INTO urun (urun_key, sira, veri, silindi, surum) VALUES (?1, ?2, ?3, ?4, ?2) ON CONFLICT (urun_key) DO UPDATE SET veri = ?3, silindi = ?4, surum = ?2').bind(d.urun_key, id, d.veri, d.tur === 'sil' ? 1 : 0).run();
    return { tamam: true, yayin: await yayinla(env) };
  }
  if (m === 'POST' && p === '/yayinla') { yonetici(k); return { yayin: await yayinla(env) }; }

  if (p === '/kullanicilar') {
    yonetici(k);
    if (m === 'GET') return (await env.DB.prepare('SELECT ad, rol, zaman FROM kullanici ORDER BY zaman').all()).results;
    if (m === 'POST') {
      const b = await govde();
      if (await env.DB.prepare('SELECT 1 x FROM kullanici WHERE ad = ?').bind(String(b.ad)).first()) throw new Hata(409, 'Bu kullanıcı adı zaten var.');
      await (await kullaniciYaz(env, b.ad, b.rol === 'yonetici' ? 'yonetici' : 'ekleyen', b.anahtar)).run();
      return { tamam: true };
    }
  }
  if (m === 'DELETE' && (e = p.match(/^\/kullanicilar\/([a-z0-9._-]+)$/))) {
    yonetici(k);
    if (e[1] === k.ad) throw new Hata(400, 'Kendi hesabını silemezsin.');
    await env.DB.batch([env.DB.prepare('DELETE FROM oturum WHERE ad = ?').bind(e[1]), env.DB.prepare('DELETE FROM kullanici WHERE ad = ?').bind(e[1])]);
    return { tamam: true };
  }
  throw new Hata(404, 'Bulunamadı.');
}

export default {
  async fetch(istek, env) {
    const u = new URL(istek.url), kaynak = istek.headers.get('Origin');
    const izin = (env.IZINLI_KAYNAK || '').split(',').includes(kaynak) ? kaynak : null;
    let y;
    if (istek.method === 'OPTIONS') y = new Response(null, { status: 204 });
    else try {
      const s = await yol(istek, env, u);
      y = s instanceof Response ? s : Response.json(s, { headers: { 'Cache-Control': 'no-store' } });
    } catch (e) {
      if (!(e instanceof Hata)) console.error(e);
      y = Response.json({ hata: e instanceof Hata ? e.message : 'Beklenmeyen bir sorun oldu, tekrar dene.' }, { status: e.kod || 500, headers: { 'Cache-Control': 'no-store' } });
    }
    y = new Response(y.body, y);
    if (izin) {
      y.headers.set('Access-Control-Allow-Origin', izin);
      y.headers.set('Access-Control-Allow-Methods', 'GET, POST, DELETE');
      y.headers.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
      y.headers.set('Access-Control-Max-Age', '86400');
    }
    y.headers.append('Vary', 'Origin');
    return y;
  },
};
