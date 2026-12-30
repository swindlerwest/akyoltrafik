"""Akyol Trafik statik ürün sayfalarını üretir.
Kullanım: python3 sayfa_uret.py <site_klasoru> [--yayin]
--yayin verilmezse sayfalar noindex kalır (taslak). Yayına alırken --yayin ile yeniden üret.
Girdi: gruplar.json (grup adları ve metinleri), urunler.json (gorsel_hazirla.py çıktısı),
isteğe bağlı adlar.csv (kod;ad;aciklama) geldiğinde kartlarda model adı gösterilir."""
import sys, os, re, json, html, urllib.parse, datetime, shutil, hashlib

SITE = sys.argv[1]
YAYIN = '--yayin' in sys.argv
ARAC = os.path.dirname(os.path.abspath(__file__))
G = json.load(open(os.path.join(ARAC, 'gruplar.json'), encoding='utf-8'))
IC_METIN = json.load(open(os.path.join(ARAC, 'icerik.json'), encoding='utf-8'))  # ana kategori, bölge ve hizmet sayfası metinleri
U = json.load(open(os.path.join(ARAC, 'urunler.json'), encoding='utf-8'))
ADLAR = {}
if os.path.exists(os.path.join(ARAC, 'adlar.csv')):
    for line in open(os.path.join(ARAC, 'adlar.csv'), encoding='utf-8-sig'):
        p = [x.strip().strip('"') for x in line.split(';')]
        if len(p) >= 2 and p[0] and p[0] != 'kod': ADLAR[p[0]] = p[1:]

sys.path.insert(0, ARAC)
import urun_veri
PRODS, MODELS = urun_veri.load(SITE, G, U)
BYG = {}
for _p in PRODS: BYG.setdefault(_p['model']['group'], []).append(_p)
DOMAIN = 'https://www.akyoltrafik.com'
TEL, TELTXT = '+905337067067', '0533 706 70 67'
E = html.escape
ANA = {a['slug']: a for a in G['ana']}
GR = [g for g in G['gruplar'] if BYG.get(g['slug'])]  # ürünü olmayan grup hiçbir yerde görünmez
ANALAR = [a for a in G['ana'] if any(g['ana'] == a['slug'] for g in GR)]

def wa(text):
    return 'https://wa.me/905337067067?text=' + urllib.parse.quote(text)

IC = {
 'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
 'arrow': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
 'chev': '<path d="m9 18 6-6-6-6"/>',
 'phone': '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
 'pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
 'nav': '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
 'menu': '<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>',
 'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
 'list': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
}
def ic(n):
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'
WA = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21.5 11.8a9.4 9.4 0 0 1-14 8.3l-5 1.4 1.4-5a9.4 9.4 0 1 1 17.6-4.7Z"/><path fill="currentColor" stroke="none" d="M8 6.8c.6-.4 1.4-.2 1.6.2l1.1 2.5c.2.6-.8 1.3-1.1 1.7.7 1.4 1.9 2.6 3.5 3.2.6-.5 1.1-1.6 1.7-1.4l2.5 1.2c.4.3.1 1.4-.4 2-1.4 1.7-4.8.6-7.1-1.4C6.5 12 5.9 8.5 8 6.8Z"/></svg>'

SAATLER = 'Pazartesi – Cuma 08.30 – 19.00<br>Cumartesi 08.30 – 15.00, Pazar kapalı'
BRANCHES = [
 {'id': 'ivedik', 'kind': 'Merkez · Yenimahalle', 'title': 'İvedik OSB · Fora İş Merkezi', 'addr': '1354. Sokak No: 138/60, Serhat Mahallesi, Yenimahalle / Ankara', 'lat': '39.9937318', 'lon': '32.7587539', 'street': '1354. Sokak No: 138/60, Fora İş Merkezi, Serhat Mahallesi', 'loc': 'Yenimahalle'},
 {'id': 'sincan', 'kind': 'Şube · Sincan', 'title': 'Ahi Evran OSB · Sinova İş Merkezi', 'addr': 'Sinova İş Merkezi No: 4/39, Ahi Evran OSB Mahallesi, Sincan / Ankara', 'lat': '39.984156', 'lon': '32.5558736', 'street': 'Ahi Evran OSB Mahallesi, Sinova İş Merkezi No: 4/39', 'loc': 'Sincan'},
]

def head(R, path, title, desc, ld, og_img='gorseller/saha.webp'):
    robots = 'index,follow' if YAYIN else 'noindex,nofollow'
    return f'''<!doctype html>
<html lang="tr"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#101820">
<meta name="robots" content="{robots}">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{DOMAIN}/{path}">
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Akyol Trafik">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{DOMAIN}/{path}"><meta property="og:image" content="{DOMAIN}/{og_img}">
<link rel="icon" href="{R}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{R}arayuz/temel.css"><link rel="stylesheet" href="{R}arayuz/ekler.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False).replace("<", chr(92) + "u003c")}</script>
</head>'''

def header(R, cur=''):
    links = [('urunler/', ic('grid') + 'Ürünler', 'urunler'), ('urunler/outdoor-ve-taktik/', 'Outdoor', 'outdoor'), ('index.html#subelerimiz', 'Şubelerimiz', ''), ('iletisim/', 'İletişim', 'iletisim'), ('hakkimizda/', 'Hakkımızda', 'hakkimizda'), ('is-guvenligi-rehberi/', 'İSG rehberi', 'rehber'), ('bolge/', 'Ankara OSB', 'bolge')]
    nav = ''.join(f'<a href="{R}{h}"{" aria-current=page" if k and k == cur else ""}>{t}</a>' for h, t, k in links)
    return f'''<body class="static"><div id="viewport"><header><div class="bar wide"><a href="{R}index.html" class="logo" aria-label="Akyol Trafik, ana sayfa"><i></i><strong>AKYOL</strong><b>İŞ GÜVENLİĞİ</b><b class="logoek">İŞ ELBİSELERİ / OUTDOOR</b></a><nav id="nav" aria-label="Ana menü">{nav}</nav><div class="tools">
<a class="hdrcta" href="{wa('Merhaba, ürünleriniz için teklif almak istiyorum.')}" target="_blank" rel="noopener noreferrer">{WA}<span>Teklif iste</span></a>
<button class="square" id="menu" aria-label="Menü" aria-expanded="false" aria-controls="nav">{ic('menu')}</button>
</div></div></header>'''

# Tıklama takibi: hesap numaraları arayuz/olcum-ayar.js içinde, izin penceresi ve olaylar arayuz/fiup-olcum.js içinde.
# Ana sayfa (index.html) bu dosyadan üretilmez; oradaki bağlantılar elle aynı tutulur.
CEREZ = '<a href="/kvkk-aydinlatma-metni/">KVKK metni</a> &nbsp;·&nbsp; <a href="/cerez-politikasi/">Çerez metni</a> &nbsp;·&nbsp; <a href="#" data-cerez-ayarlari>Çerez ayarları</a>'
OLCUM = '<script src="/arayuz/olcum-ayar.js?v=2"></script><script src="/arayuz/fiup-olcum.js?v=2"></script>'

def HIZMET_BAG(R): return ''.join(f'<a href="{R}hizmet/{h["slug"]}/">{E(h.get("kisa") or h["name"])}</a>' for h in IC_METIN['hizmet'])
def BOLGE_BAG(R): return ''.join(f'<a href="{R}bolge/{k}/">{t}</a>' for k, t in [('ivedik-osb', 'İvedik OSB'), ('ostim', 'OSTİM'), ('sincan', 'Sincan'), ('sincan-osb', 'Sincan OSB’ler'), ('etimesgut', 'Etimesgut'), ('yenimahalle', 'Yenimahalle')])

def footer(R):
    return f'''<footer><div class="footbody wide"><div><a href="{R}index.html" class="logo" aria-label="Akyol Trafik, ana sayfa"><i></i><strong>AKYOL</strong><b>İŞ GÜVENLİĞİ</b><b class="logoek">İŞ ELBİSELERİ / OUTDOOR</b></a><p>İş giyimi, kişisel koruyucu donanım ve trafik ekipmanları.</p></div><div><strong>Ürünler</strong>{''.join(f'<a href="{R}urunler/{a["slug"]}/">{E(a["name"])}</a>' for a in ANALAR)}</div><div><strong>Hizmetler</strong>{HIZMET_BAG(R)}</div><div><strong>Ankara</strong>{BOLGE_BAG(R)}</div><div><strong>İletişim</strong><a href="tel:{TEL}">{ic('phone')}{TELTXT}</a><a href="{wa('Merhaba, ürünleriniz hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener noreferrer">{WA} WhatsApp</a><a href="{R}iletisim/">Mağazalar ve saatler</a><a href="{R}hakkimizda/">Hakkımızda</a><a href="{R}is-guvenligi-rehberi/">İş güvenliği rehberi</a></div></div><div class="wide"><span><strong>Akyol Trafik</strong> &nbsp; / &nbsp; {'Ankara' if YAYIN else 'Taslak sürüm'}</span><span class="cerezler">{CEREZ}</span><span>Fi-Up Branding</span></div></footer>
<a class="wafab" data-bolum="Sabit WhatsApp" href="{wa('Merhaba, ürünleriniz hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp’tan yazın">{WA}<span>WhatsApp</span></a>
</div><script src="{R}arayuz/statik.js"></script>{OLCUM}</body></html>'''

def crumb(R, parts):
    out = [f'<a href="{R}index.html">Ana sayfa</a>']
    for h, t in parts[:-1]: out.append(f'<a href="{R}{h}">{E(t)}</a>')
    out.append(f'<span aria-current="page">{E(parts[-1][1])}</span>')
    return '<nav class="crumb" aria-label="Sayfa konumu">' + f' {ic("chev")} '.join(out) + '</nav>'

def crumb_ld(parts):
    items = [{'@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': DOMAIN + '/'}]
    for i, (h, t) in enumerate(parts):
        items.append({'@type': 'ListItem', 'position': i + 2, 'name': t, 'item': DOMAIN + '/' + h})
    return {'@type': 'BreadcrumbList', 'itemListElement': items}

def store_ld():  # ana sayfadaki mağaza kayıtlarıyla aynı kimlik ve bilgiler
    return [{'@type': 'Store', '@id': f'{DOMAIN}/#{b["id"]}', 'name': 'Akyol Trafik', 'description': b['loc'] + ' mağazası', 'telephone': TEL, 'url': DOMAIN + '/',
             'image': DOMAIN + '/gorseller/saha.webp',
             'address': {'@type': 'PostalAddress', 'streetAddress': b['street'], 'addressLocality': b['loc'], 'addressRegion': 'Ankara', 'addressCountry': 'TR'},
             'geo': {'@type': 'GeoCoordinates', 'latitude': float(b['lat']), 'longitude': float(b['lon'])},
             'openingHoursSpecification': [{'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], 'opens': '08:30', 'closes': '19:00'}, {'@type': 'OpeningHoursSpecification', 'dayOfWeek': 'Saturday', 'opens': '08:30', 'closes': '15:00'}],
             'sameAs': ['https://www.instagram.com/akyoltrafik/']} for b in BRANCHES]

def branch_cards():
    cards = ''.join(f'<article class="branch"><small>{ic("pin")}{b["kind"]}</small><h3>{b["title"]}</h3><p>{b["addr"]}<br>{SAATLER}</p><a href="https://www.google.com/maps/dir/?api=1&amp;destination={b["lat"]},{b["lon"]}" target="_blank" rel="noopener noreferrer">{ic("nav")}Yol tarifi al</a></article>' for b in BRANCHES)
    return f'<div class="branchgrid">{cards}<article class="branch call"><small>Telefon ve WhatsApp</small><h3><a href="tel:{TEL}">{TELTXT}</a></h3><p>Model kodlarını ve adetleri tek mesajla gönderin, fiyat ve stok bilgisi alın.</p><a href="{wa("Merhaba, ürünleriniz için teklif almak istiyorum.")}" target="_blank" rel="noopener noreferrer">{WA}WhatsApp’tan yazın</a></article></div>'

# Bölge cümleleri: her grupta aynı paragraf tekrar etmesin diye sırayla değişir
YER = [
 lambda n, p: f'Ankara’da {p} arıyorsanız Yenimahalle’deki mağazamız İvedik OSB içinde, OSTİM’e birkaç dakika mesafede. Sincan şubemiz Ahi Evran OSB’de; Sincan 1. OSB (ASO 1. OSB), Başkent OSB ve Etimesgut tarafındaki işletmelere yakın.',
 lambda n, p: f'{n} siparişlerinizi İvedik OSB’deki Fora İş Merkezi mağazamızdan veya Sincan Ahi Evran OSB’deki Sinova İş Merkezi şubemizden takip edebilirsiniz. OSTİM, İvedik, Sincan ve Yenimahalle’deki firmalar için toplu teklif hazırlıyoruz.',
 lambda n, p: f'OSTİM ve İvedik OSB’deki atölyeler Yenimahalle mağazamıza, Sincan 1. OSB, Ahi Evran OSB ve Başkent OSB’deki fabrikalar Sincan şubemize yakındır. {n} için iki mağazamızdan da fiyat isteyebilirsiniz.',
]

def tile(g, pr, R):
    m = pr['model']
    sub = pr['color'] if len(m['vars']) > 1 else (pr['code'] or g['name'])
    alt = f"{pr['title']}, {pr['code']}, Akyol Trafik Ankara".replace(', ,', ',')
    return (f'<article class="part"><a href="{R}urun/{pr["slug"]}/" aria-label="{E(pr["title"])}">'
            f'<div class="partpic"><img class="cutout" loading="lazy" decoding="async" src="{R}{pr["img"]}" width="600" height="600" alt="{E(alt)}"></div>'
            f'<div class="partinfo"><small>{E(pr["code"] or g["name"])}</small><strong>{E(m["name"])}</strong><span>{E(sub)}</span></div></a></article>')

DEGISEN = set()
def oz(h):  # sayfanın kendi içeriği: başlık, açıklama ve ana bölüm (menü, alt bölüm ve benzer ürün sırası sayılmaz)
    parca = [m[0] for m in (re.search(p, h, re.S) for p in (r'<title>.*?</title>', r'<meta name="description"[^>]*>', r'<main.*?</main>')) if m]
    return ''.join(parca).split('<div class="khead"><h2>Aynı gruptaki ürünler')[0]

def write(path, content):
    full = os.path.join(SITE, path)
    os.makedirs(os.path.dirname(full) or '.', exist_ok=True)
    eski = open(full, encoding='utf-8').read() if os.path.exists(full) else ''
    if path.endswith('index.html') and oz(eski) != oz(content): DEGISEN.add(path[:-len('index.html')])
    open(full, 'w', encoding='utf-8').write(content)

def family(R, href, name, caption, img, count):
    return f'<a class="family" href="{R}{href}"><div><strong>{E(name)}</strong><span>{E(caption)}</span></div><img class="cutout" alt="" loading="lazy" src="{R}{img}"><b>{count} ürün {ic("arrow")}</b></a>'

def cover(g):
    its = BYG.get(g['slug']) or U[g['slug']]
    return its[0]['img']

def count(slug):
    return len(BYG.get(slug, []))

def faq_block(items):
    return '<section class="faq"><h2>Sık sorulanlar</h2>' + ''.join(f'<details><summary>{E(q)}{ic("plus")}</summary><p>{E(a)}</p></details>' for q, a in items) + '</section>'

def faq_ld(items):
    return {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in items]}

def kucuk(x): return x.replace('İ', 'i').replace('I', 'ı').lower()  # Türkçe küçük harf
def buyuk_bas(x): return {'i': 'İ', 'ı': 'I'}.get(x[:1], x[:1].upper()) + x[1:]
def zengin(R, t):  # metindeki [yazı](yol/) biçimini site içi bağlantıya çevirir
    return re.sub(r'\[([^\]]+)\]\(([^)]+)\)', lambda m: f'<a href="{R}{m[2]}">{m[1]}</a>', E(t))

def bilgi(R, bolumler):
    if not bolumler: return ''
    out = ''
    for b in bolumler:
        out += f'<h2>{E(b["h2"])}</h2>' + ''.join(f'<p>{zengin(R, x)}</p>' for x in b.get('p', []))
        if b.get('liste'): out += '<ul>' + ''.join(f'<li>{zengin(R, x)}</li>' for x in b['liste']) + '</ul>'
        if b.get('tablo'):
            t = b['tablo']
            out += (f'<div class="tablo" tabindex="0" role="region" aria-label="{E(b["h2"])}"><table><thead><tr>' + ''.join(f'<th scope="col">{E(x)}</th>' for x in t['bas']) + '</tr></thead><tbody>'
                    + ''.join('<tr>' + ''.join(f'<th scope="row">{zengin(R, x)}</th>' if k == 0 else f'<td>{re.sub(r"EN (ISO )?[0-9]+(-[0-9])?", lambda m: f"<span class=nw>{m[0]}</span>", zengin(R, x))}</td>' for k, x in enumerate(sat)) + '</tr>' for sat in t['satir']) + '</tbody></table></div>')
        out += ''.join(f'<p>{zengin(R, x)}</p>' for x in b.get('p2', []))
    return f'<section class="bilgi">{out}</section>'

pages = []
# --- Grup sayfaları
for i, g in enumerate(GR):
    R = '../../'
    a = ANA[g['ana']]
    its = BYG.get(g['slug'], [])
    if not its: continue
    path = f'urunler/{g["slug"]}/'
    n = len(its)
    gm = IC_METIN.get('grup', {}).get(g['slug'], {})  # gruba özel başlık, bilgi bölümü ve sorular
    title = gm.get('title') or f'{g["name"]} Ankara | İvedik OSB, Ostim, Sincan | Akyol Trafik'
    desc = gm.get('desc') or f'{g["name"]} modelleri: {g["intro"].split(".")[0].lower() if False else g["intro"].split(".")[0]}. İvedik OSB, OSTİM ve Sincan Ahi Evran OSB mağazalarımızdan {n} ürün için fiyat ve stok sorun.'
    parts = [('urunler/', 'Ürünler'), (f'urunler/{a["slug"]}/', a['name']), (path, g['name'])]
    faq = [tuple(x) for x in gm.get('sss', [])] + [
     (f'{buyuk_bas(g["plural"])} için fiyat nasıl alırım?', f'Beğendiğiniz ürünün kodunu ({its[0]["code"]} gibi) WhatsApp’tan veya telefonla iletin. Fiyat; model, adet ve stok durumuna göre satış ekibimiz tarafından bildirilir.'),
     ('Teklif için hangi bilgileri göndermeliyim?', f'{buyuk_bas(g["ask"])}. Toplu alımlarda tüm kalemleri tek mesajda göndermeniz yeterli.'),
     ('Ürünleri mağazada görebilir miyim?', 'Yenimahalle İvedik OSB’deki Fora İş Merkezi mağazamıza veya Sincan Ahi Evran OSB’deki Sinova İş Merkezi şubemize gelebilirsiniz. Stok durumunu gelmeden önce telefonla sormanızı öneririz.'),
    ]
    others = [x for x in GR if x['ana'] == g['ana'] and x['slug'] != g['slug']]
    if len(others) < 3:
        others += [x for x in GR if x['ana'] != g['ana']][i % 7: i % 7 + (3 - len(others))]
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'CollectionPage', 'name': title, 'description': desc, 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR',
         'about': g['name'], 'isPartOf': {'@type': 'WebSite', 'name': 'Akyol Trafik', 'url': DOMAIN + '/'},
         'mainEntity': {'@type': 'ItemList', 'numberOfItems': n, 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'name': it['title'], 'url': DOMAIN + '/urun/' + it['slug'] + '/', 'image': DOMAIN + '/' + it['img']} for k, it in enumerate(its[:30])]}},
        crumb_ld(parts), faq_ld(faq)]}
    body = f'''<main><section class="wide sub catpage">{crumb(R, parts)}
<div class="pagehead"><div><h1>{E(gm.get("h1") or g["name"])}</h1><p class="lead">{E(g["intro"])}</p><p class="geo">{E(YER[i % 3](g["name"], g["plural"]))}</p></div>
<aside class="quote"><strong>{n} ürün</strong><p>Ürüne tıklayın; renk seçeneklerini, ürün kodunu ve açıklamasını görün.</p><a class="btn primary" href="{wa(f"Merhaba, {g['plural']} için teklif almak istiyorum.")}" target="_blank" rel="noopener noreferrer">{WA}WhatsApp’tan teklif iste</a><a class="btn" href="tel:{TEL}">{ic("phone")}{TELTXT}</a></aside></div>
<div class="shelf relatedGrid catgrid">{"".join(tile(g, it, R) for it in its)}</div>
<p class="note">Görseller tedarikçi kataloglarından alınmış temsilî ürün fotoğraflarıdır. Renk, beden ve teknik özellikleri sipariş öncesi satış ekibimizle doğrulayın.</p>
<section class="askband"><h2>Teklif için gerekenler</h2><p>{E(buyuk_bas(g["ask"]))}. Birden fazla ürün grubunu aynı mesajda sorabilirsiniz.</p></section>
{bilgi(R, gm.get('bolum'))}
<section class="branches"><div class="khead"><h2>Ankara’da {E(g["plural"])} nereden alınır?</h2><a class="textlink" href="{R}bolge/">Bölgeler {ic("arrow")}</a></div>{branch_cards()}</section>
{faq_block(faq)}
<div class="khead"><h2>İlgili ürün grupları</h2><a class="textlink" href="{R}urunler/{a["slug"]}/">{E(a["name"])} {ic("arrow")}</a></div>
<div class="families">{"".join(family(R, f"urunler/{x['slug']}/", x["name"], x["intro"].split(".")[0], cover(x), count(x["slug"])) for x in others[:6])}</div>
</section></main>'''
    write(path + 'index.html', head(R, path, title, desc, ld, its[0]['img']) + header(R, 'urunler') + body + footer(R))
    pages.append(path)


# --- Ürün sayfaları (her renk / varyant ayrı sayfa)
def kisalt(t, n):  # uzun cümleyi virgülden keser, olmazsa üç nokta koyar
    if len(t) <= n: return t + '.'
    k = t[:n]
    v = max(k.rfind(', '), k.rfind('; '))
    if v > n * .55 and k[:v].count('(') == k[:v].count(')'): return k[:v] + '.'
    return k.rsplit(' ', 1)[0].rstrip(',;') + '…'
GS0 = {g['slug']: g for g in GR}
def swatch(pr, cur, R):
    t = f'<i class="tone" style="background:{pr["tone"]}"></i>' if pr['tone'] else ''
    return f'<a class="{"current" if cur else ""}" href="{R}urun/{pr["slug"]}/"{" aria-current=page" if cur else ""}>{t}{E(pr["color"])}</a>'
for k, pr in enumerate(PRODS):
    R = '../../'
    m = pr['model']; g = GS0[m['group']]; a = ANA[g['ana']]
    path = f'urun/{pr["slug"]}/'
    multi = len(m['vars']) > 1
    name = pr['title']
    title = f'{name} | {pr["code"] + " | " if pr["code"] and pr["code"] not in name else ""}Ankara | Akyol Trafik'
    if len(title) > 95: title = f'{name} | Ankara | Akyol Trafik'
    first = m['desc'].split('. ')[0].rstrip('.')
    desc = kisalt(first, 100 if multi else 118) + (f' {pr["color"]} seçeneği' if multi else '') + ' Ankara İvedik OSB ve Sincan mağazalarımızda.'
    parts = [('urunler/', 'Ürünler'), (f'urunler/{a["slug"]}/', a['name']), (f'urunler/{g["slug"]}/', g['name']), (path, name)]
    imgs = urun_veri.galeri(m, pr)
    peers = [x for x in BYG[g['slug']] if x['model'] is not m][:0]
    others = [x for x in BYG[g['slug']] if x['model'] is not m]
    start = (k * 7) % max(1, len(others))
    rel = (others[start:] + others[:start])[:4]
    geo = YER[k % 3](g['name'], g['plural'])
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'Product', 'name': name, 'sku': pr['code'] or None, 'mpn': pr['code'] or None, 'color': pr['color'], 'category': g['name'],
         'image': [DOMAIN + '/' + i for i, _ in imgs], 'description': m['desc'], 'url': DOMAIN + '/' + path,
         'isVariantOf': {'@type': 'ProductGroup', 'name': m['name'], 'productGroupID': m['key'], 'variesBy': 'https://schema.org/color'} if multi else None},
        crumb_ld(parts), store_ld()[k % 2]]}
    for o in ld['@graph']:
        for kk in [kk for kk, vv in list(o.items()) if vv is None]: del o[kk]
    variant = f'<div class="optionbox"><div class="labelrow">Renk ve seçenekler <span>{len(m["vars"])} seçenek</span></div><div class="swatches">{"".join(swatch(v, v is pr, R) for v in m["vars"])}</div></div>' if multi else ''
    thumbs = ''
    if len(imgs) > 1:
        thumbs = '<div class="thumbs">' + ''.join(f'<button type="button" data-src="{R}{i}" aria-label="{E(l)}" aria-pressed="{"true" if n == 0 else "false"}"><img class="cutout" alt="" loading="lazy" src="{R}{i}"></button>' for n, (i, l) in enumerate(imgs)) + '<small>Görsel temsilidir.</small></div>'
    msg = f'Merhaba, {m["name"]}' + (f' ({pr["color"]})' if multi else '') + (f', kod {pr["code"]},' if pr['code'] else '') + ' için fiyat ve stok bilgisi alabilir miyim?'
    spec = f'<dl class="pspec">' + (f'<div><dt>Ürün kodu</dt><dd>{E(pr["code"])}</dd></div>' if pr['code'] else '') + f'<div><dt>{"Renk / seçenek" if multi else "Renk"}</dt><dd>{E(pr["color"])}</dd></div>' + (f'<div><dt>Bedenler</dt><dd>{E(", ".join(m["sizes"]))}</dd></div>' if m.get('sizes') else '') + f'<div><dt>Ürün grubu</dt><dd><a href="{R}urunler/{g["slug"]}/">{E(g["name"])}</a></dd></div></dl>'
    body = f"""<main><section class="wide sub">{crumb(R, parts)}
<div class="viewproduct"><div class="gallery"><div class="stage"><span class="art"><img class="cutout" id="mainpic" src="{R}{pr['img']}" width="600" height="600" alt="{E(name + (', ' + pr['code'] if pr['code'] else '') + ', Akyol Trafik Ankara')}"></span></div>{thumbs}</div>
<div class="orderbox"><div class="eyebrow"><i></i>{E(g['name'])}</div><h1>{E(name)}</h1><p>{E(pr['sent'])}</p>{spec}{variant}
<div class="orderbar pcta"><a class="btn primary" href="{wa(msg)}" target="_blank" rel="noopener noreferrer">{WA}WhatsApp’tan fiyat sor</a><a class="btn" href="tel:{TEL}">{ic('phone')}{TELTXT}</a></div>
<div class="facts"><details open><summary>Ürün bilgileri {ic('plus')}</summary><p>{E(m['desc'])}</p></details><details><summary>Ankara’da nereden alınır? {ic('plus')}</summary><p>{E(geo)}</p></details><details><summary>Teklif için ne gerekli? {ic('plus')}</summary><p>{E(g['ask'].capitalize())}. Ürün kodunu ({E(pr['code'] or m['name'])}) mesajınıza ekleyin. Fiyat, stok ve teknik özellikler satış ekibimizle teyit edilir.</p></details></div>
</div></div>
<div class="khead"><h2>Aynı gruptaki ürünler</h2><a class="textlink" href="{R}urunler/{g['slug']}/">{E(g['name'])} {ic('arrow')}</a></div>
<div class="shelf relatedGrid">{''.join(tile(GS0[x['model']['group']], x, R) for x in rel)}</div>
<div class="refline"><p><b>Ankara’da {E(kucuk(a['name']))}</b></p><a href="{R}urunler/{a['slug']}/">{E(IC_METIN['ana'].get(a['slug'], {}).get('h1') or a['name'])}</a><a href="{R}bolge/ivedik-osb/">İvedik OSB</a><a href="{R}bolge/ostim/">OSTİM</a><a href="{R}bolge/sincan/">Sincan</a><a href="{R}bolge/ahi-evran-osb/">Ahi Evran OSB</a><a href="{R}bolge/etimesgut/">Etimesgut</a><a href="{R}bolge/yenimahalle/">Yenimahalle</a></div>
</section></main>"""
    write(path + 'index.html', head(R, path, title, desc, ld, pr['img']) + header(R, 'urunler') + body + footer(R))
    pages.append(path)

# --- Ana kategori sayfaları
for a in ANALAR:
    R = '../../'
    path = f'urunler/{a["slug"]}/'
    gs = [g for g in GR if g['ana'] == a['slug']]
    total = sum(count(g['slug']) for g in gs)
    ek = IC_METIN['ana'].get(a['slug'], {})
    sss = [tuple(x) for x in ek.get('sss', [])]
    title = ek.get('title') or f'{a["name"]} Ankara | İvedik OSB ve Sincan | Akyol Trafik'
    desc = ek.get('desc') or f'{a["caption"]}. Ankara İvedik OSB, OSTİM ve Sincan’daki mağazalarımızdan {total} ürün için toplu teklif alın.'
    parts = [('urunler/', 'Ürünler'), (path, a['name'])]
    ld = {'@context': 'https://schema.org', '@graph': [{'@type': 'CollectionPage', 'name': title, 'description': desc, 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR'}, crumb_ld(parts)] + ([faq_ld(sss)] if sss else [])}
    body = f'''<main><section class="wide sub catpage">{crumb(R, parts)}
<div class="pagehead"><div><h1>{E(ek.get("h1") or a["name"])}</h1><p class="lead">{E(a["intro"])}</p><p class="geo">Yenimahalle İvedik OSB ve Sincan Ahi Evran OSB mağazalarımız OSTİM, Sincan 1. OSB ve Başkent OSB’deki işletmelere yakındır.</p></div>
<aside class="quote"><strong>{total} ürün</strong><p>{len(gs)} ürün grubunda. Model kodlarıyla tek mesajda teklif isteyin.</p><a class="btn primary" href="{wa(f"Merhaba, {kucuk(a['name'])} için teklif almak istiyorum.")}" target="_blank" rel="noopener noreferrer">{WA}WhatsApp’tan teklif iste</a></aside></div>
<div class="families">{"".join(family(R, f"urunler/{g['slug']}/", g["name"], g["intro"].split(".")[0], cover(g), count(g["slug"])) for g in gs)}</div>
{bilgi(R, ek.get('bolum'))}
<section class="branches"><div class="khead"><h2>Mağazalarımız</h2><a class="textlink" href="{R}bolge/">Bölgeler {ic("arrow")}</a></div>{branch_cards()}</section>
{faq_block(sss) if sss else ''}
</section></main>'''
    write(path + 'index.html', head(R, path, title, desc, ld, cover(gs[0])) + header(R, 'urunler') + body + footer(R))
    pages.append(path)

# --- Ürün kataloğu ana sayfası
R = '../'
path = 'urunler/'
total = len(PRODS)
title = 'Ürün Kataloğu | İş Güvenliği ve Trafik Ürünleri Ankara | Akyol Trafik'
desc = f'İş elbisesi, baret, iş ayakkabısı, eldiven, trafik konisi, delinatör, levha ve yüksekte çalışma ekipmanı. {total} ürün, Ankara İvedik OSB ve Sincan mağazalarında.'
sections = ''
for a in ANALAR:
    gs = [g for g in GR if g['ana'] == a['slug']]
    sections += f'<div class="khead"><h2>{E(a["name"])}</h2><a class="textlink" href="{R}urunler/{a["slug"]}/">Tümünü gör {ic("arrow")}</a></div><div class="families">{"".join(family(R, f"urunler/{g['slug']}/", g["name"], g["intro"].split(".")[0], cover(g), count(g["slug"])) for g in gs)}</div>'
ld = {'@context': 'https://schema.org', '@graph': [{'@type': 'CollectionPage', 'name': title, 'description': desc, 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR'}, crumb_ld([(path, 'Ürünler')])] + store_ld()}
body = f'''<main><section class="wide sub catpage">{crumb(R, [(path, 'Ürünler')])}
<div class="pagehead"><div><h1>Ürün kataloğu</h1><p class="lead">İş giyimi, koruyucu donanım, trafik ve saha ürünleri tek katalogda. Her modelin kodunu WhatsApp’tan iletin, Ankara’daki mağazalarımızdan fiyat ve stok bilgisi alın.</p></div>
<aside class="quote"><strong>{total} ürün</strong><p>{len(GR)} ürün grubunda.</p><a class="btn primary" href="{wa("Merhaba, ürünleriniz için teklif almak istiyorum.")}" target="_blank" rel="noopener noreferrer">{WA}WhatsApp’tan teklif iste</a></aside></div>
{sections}
</section></main>'''
write(path + 'index.html', head(R, path, title, desc, ld) + header(R, 'urunler') + body + footer(R))
pages.append(path)

# --- Bölge sayfaları
BOLGE = [
 {'slug': 'ivedik-osb', 'name': 'İvedik OSB', 'h1': 'İvedik OSB iş güvenliği ve iş elbisesi', 'yakin': 0,
  'p': ['Merkez mağazamız İvedik OSB’de, Serhat Mahallesi 1354. Sokak’taki Fora İş Merkezi’nde. Bölgedeki metal işleme, mobilya ve makine atölyeleri için baret, iş eldiveni, iş gözlüğü, iş ayakkabısı ve ekip kıyafetlerini tek teklifte topluyoruz.',
        'Atölyenize gelmeden önce model kodlarını WhatsApp’tan gönderin; stokta olanları hazırlayalım, olmayanlar için tedarik süresini bildirelim.'],
  'gruplar': ['is-eldiveni', 'is-gozlugu', 'baret', 'is-ayakkabisi-ve-botu', 'is-tulumu', 'kulak-koruma']},
 {'slug': 'ostim', 'name': 'OSTİM', 'h1': 'OSTİM iş güvenliği malzemeleri', 'yakin': 0,
  'p': ['OSTİM OSB’deki işletmeler için en yakın mağazamız İvedik OSB’deki Fora İş Merkezi’ndedir. Kaynak, talaşlı imalat ve montaj işlerinde kullanılan koruyucu donanımı ve iş kıyafetini aynı yerden alabilirsiniz.',
        'Toplu iş elbisesi siparişlerinde beden dağılımını, KKD siparişlerinde model kodlarını ve adetleri tek mesajda iletmeniz yeterli.'],
  'gruplar': ['is-montu-ve-ceket', 'is-pantolonu', 'is-yelegi', 'is-eldiveni', 'toz-maskesi', 'gaz-maskesi-ve-filtre']},
 {'slug': 'sincan-osb', 'name': 'Sincan OSB’ler', 'h1': 'Sincan OSB iş güvenliği ve trafik ürünleri', 'yakin': 1,
  'p': ['Sincan şubemiz Ahi Evran OSB’deki Sinova İş Merkezi’nde. Sincan 1. OSB (ASO 1. OSB), Ahi Evran OSB ve Başkent OSB’deki fabrikalar ile Etimesgut’taki işletmeler için en yakın satış noktamızdır.',
        'Fabrika sahası için trafik konisi, kasis, köşe koruyucu ve trafik aynası; üretim ekipleri için iş ayakkabısı, reflektörlü yelek ve iş elbisesi taleplerinizi birlikte gönderebilirsiniz.'],
  'gruplar': ['trafik-konisi-ve-duba', 'kasis-ve-yol-ekipmani', 'trafik-aynasi', 'reflektorlu-ikaz-yelegi', 'is-ayakkabisi-ve-botu', 'yuksekte-calisma-ekipmanlari']},
 {'slug': 'ahi-evran-osb', 'name': 'Ahi Evran OSB', 'h1': 'Ahi Evran OSB iş güvenliği mağazası', 'yakin': 1,
  'p': ['Ahi Evran OSB Mahallesi’ndeki Sinova İş Merkezi No: 4/39’da hizmet veriyoruz. Bölgedeki firmalar iş elbisesi, KKD, levha ve saha malzemelerini şubemizden sorabilir.',
        'İSG levhaları, ıslak zemin uyarı levhaları ve emici pedler gibi tesis içi ürünleri de aynı teklife ekleyebilirsiniz.'],
  'gruplar': ['trafik-ve-isg-levhalari', 'islak-zemin-uyari-levhasi', 'emici-ped-ve-yag-emici', 'is-tisortu-ve-polo', 'baret', 'reflektorlu-ikaz-yelegi']},
]
GS = {g['slug']: g for g in GR}
for b in BOLGE: b.update(IC_METIN['bolge'].get(b['slug'], {}))
BOLGE += IC_METIN['bolge_yeni']
for b in BOLGE:
    R = '../../'
    path = f'bolge/{b["slug"]}/'
    br = BRANCHES[b['yakin']]
    sss = [tuple(x) for x in b.get('sss', [])]
    title = b.get('title') or f'{b["h1"]} | Akyol Trafik Ankara'
    desc = b.get('desc') or b['p'][0][:150].rsplit(' ', 1)[0] + '.'
    parts = [('bolge/', 'Ankara OSB'), (path, b['name'])]
    ld = {'@context': 'https://schema.org', '@graph': [{'@type': 'WebPage', 'name': title, 'description': desc, 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR'}, crumb_ld(parts), store_ld()[b['yakin']]] + ([faq_ld(sss)] if sss else [])}
    body = f'''<main><section class="wide sub catpage">{crumb(R, parts)}
<div class="pagehead"><div><h1>{E(b["h1"])}</h1>{"".join(f'<p class="lead">{E(x)}</p>' for x in b["p"])}</div>
<aside class="quote"><strong>{E(br["title"])}</strong><p>{E(br["addr"])}</p><a class="btn primary" href="https://www.google.com/maps/dir/?api=1&amp;destination={br["lat"]},{br["lon"]}" target="_blank" rel="noopener noreferrer">{ic("nav")}Yol tarifi al</a><a class="btn" href="tel:{TEL}">{ic("phone")}{TELTXT}</a></aside></div>
<div class="khead"><h2>{E(b["name"])} için sık istenenler</h2><a class="textlink" href="{R}urunler/">Tüm ürünler {ic("arrow")}</a></div>
<div class="families">{"".join(family(R, f"urunler/{s}/", GS[s]["name"], GS[s]["intro"].split(".")[0], cover(GS[s]), count(s)) for s in b["gruplar"] if s in GS)}</div>
{bilgi(R, b.get('bolum'))}
<section class="branches"><div class="khead"><h2>Mağazalarımız</h2></div>{branch_cards()}</section>
{faq_block(sss) if sss else ''}
</section></main>'''
    write(path + 'index.html', head(R, path, title, desc, ld) + header(R, 'bolge') + body + footer(R))
    pages.append(path)
# bölge hub
R = '../'
path = 'bolge/'
title = 'Ankara OSB’lerde İş Güvenliği Malzemesi | İvedik, OSTİM, Sincan | Akyol Trafik'
desc = 'İvedik OSB, OSTİM, Sincan 1. OSB, Ahi Evran OSB ve Başkent OSB’deki işletmeler için iş güvenliği, iş elbisesi ve trafik ürünleri. İki mağaza, tek teklif.'
ld = {'@context': 'https://schema.org', '@graph': [{'@type': 'WebPage', 'name': title, 'description': desc, 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR'}, crumb_ld([(path, 'Ankara OSB')])] + store_ld()}
cards = ''.join(f'<a class="family" href="{R}bolge/{b["slug"]}/"><div><strong>{E(b["name"])}</strong><span>{E(BRANCHES[b["yakin"]]["title"])} mağazamıza yakın</span></div><b>Bölge sayfası {ic("arrow")}</b></a>' for b in BOLGE)
body = f'''<main><section class="wide sub catpage">{crumb(R, [(path, 'Ankara OSB')])}
<div class="pagehead"><div><h1>Ankara’daki organize sanayi bölgeleri</h1><p class="lead">{E(desc)}</p></div></div>
<div class="families regions">{cards}</div>
<section class="branches"><div class="khead"><h2>Mağazalarımız</h2></div>{branch_cards()}</section>
</section></main>'''
write(path + 'index.html', head(R, path, title, desc, ld) + header(R, 'bolge') + body + footer(R))
pages.append(path)

# --- Hizmet sayfaları (logo baskı, toptan satış)
for h in IC_METIN['hizmet']:
    R = '../../'
    path = f'hizmet/{h["slug"]}/'
    sss = [tuple(x) for x in h.get('sss', [])]
    parts = [('hizmet/', 'Hizmetler'), (path, h['name'])]
    ld = {'@context': 'https://schema.org', '@graph': [{'@type': 'WebPage', 'name': h['title'], 'description': h['desc'], 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR'}, crumb_ld(parts)] + store_ld() + ([faq_ld(sss)] if sss else [])}
    body = f'''<main><section class="wide sub catpage">{crumb(R, parts)}
<div class="pagehead"><div><h1>{E(h["h1"])}</h1>{"".join(f'<p class="lead">{E(x)}</p>' for x in h["p"])}</div>
<aside class="quote"><strong>Teklif isteyin</strong><p>{E(h.get("not") or "Ürün kodu, beden ve adet listesini tek mesajda gönderin.")}</p><a class="btn primary" href="{wa('Merhaba, ' + kucuk(h['cta'][0]) + h['cta'][1:])}" target="_blank" rel="noopener noreferrer">{WA}WhatsApp’tan teklif iste</a><a class="btn" href="tel:{TEL}">{ic("phone")}{TELTXT}</a></aside></div>
{bilgi(R, h.get('bolum'))}
<div class="khead"><h2>İlgili ürün grupları</h2><a class="textlink" href="{R}urunler/">Tüm ürünler {ic("arrow")}</a></div>
<div class="families">{"".join(family(R, f"urunler/{s}/", GS[s]["name"], GS[s]["intro"].split(".")[0], cover(GS[s]), count(s)) for s in h["gruplar"] if s in GS)}</div>
<section class="branches"><div class="khead"><h2>Mağazalarımız</h2></div>{branch_cards()}</section>
{faq_block(sss) if sss else ''}
</section></main>'''
    write(path + 'index.html', head(R, path, h['title'], h['desc'], ld) + header(R) + body + footer(R))
    pages.append(path)

# hizmet listesi
R = '../'
path = 'hizmet/'
title = 'Hizmetler ve Rehberler | Logo Baskı, Toptan Satış | Akyol Trafik'
desc = 'Ankara’da logo baskılı iş elbisesi, toptan iş güvenliği malzemeleri ve otopark malzemeleri. Beden tablosu ile kaynak, ısı ve antistatik koruma rehberi.'
ld = {'@context': 'https://schema.org', '@graph': [{'@type': 'CollectionPage', 'name': title, 'description': desc, 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR'}, crumb_ld([(path, 'Hizmetler')])] + store_ld()}
cards = ''.join(f'<a class="family" href="{R}hizmet/{h["slug"]}/"><div><strong>{E(h["name"])}</strong><span>{E(h["ozet"])}</span></div><b>Sayfayı aç {ic("arrow")}</b></a>' for h in IC_METIN['hizmet'])
body = f'''<main><section class="wide sub catpage">{crumb(R, [(path, 'Hizmetler')])}
<div class="pagehead"><div><h1>Hizmetler ve rehberler</h1><p class="lead">Firma logolu iş kıyafeti, toptan alım ve otopark malzemesi için sipariş adımları; doğru bedeni ve koruyucu ekipmanı seçmek için tablolar.</p></div></div>
<div class="families regions">{cards}</div>
<section class="branches"><div class="khead"><h2>Mağazalarımız</h2></div>{branch_cards()}</section>
</section></main>'''
write(path + 'index.html', head(R, path, title, desc, ld) + header(R) + body + footer(R))
pages.append(path)

# --- İletişim, hakkımızda ve iş güvenliği rehberi (metinler icerik.json > sayfa)
for h in IC_METIN['sayfa']:
    path = h['slug'] + '/'
    sss = [tuple(x) for x in h.get('sss', [])]
    parts = [(path, h['name'])]
    ld = {'@context': 'https://schema.org', '@graph': [{'@type': h['tur'], 'name': h['title'], 'description': h['desc'], 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR'}, crumb_ld(parts)] + store_ld() + ([faq_ld(sss)] if sss else [])}
    kaynak = ''.join(f'<li><a href="{E(u)}" target="_blank" rel="noopener noreferrer">{E(t)}</a></li>' for t, u in h.get('kaynak', []))
    if kaynak: kaynak = f'<section class="bilgi"><h2>Resmî kaynaklar</h2><ul>{kaynak}</ul><p>{E(h["uyari"])}</p></section>'
    magaza = f'<section class="branches"><div class="khead"><h2>Mağazalarımız</h2><a class="textlink" href="{R}bolge/">Bölgeler {ic("arrow")}</a></div>{branch_cards()}</section>'
    ust = h['slug'] == 'iletisim'  # iletişimde mağazalar en üstte
    body = f'''<main><section class="wide sub catpage">{crumb(R, parts)}
<div class="pagehead"><div><h1>{E(h["h1"])}</h1>{"".join(f'<p class="lead">{E(x)}</p>' for x in h["p"])}</div>
<aside class="quote"><strong>{E(h["kutu"][0])}</strong><p>{E(h["kutu"][1])}</p><a class="btn primary" href="{wa("Merhaba, ürünleriniz hakkında bilgi almak istiyorum.")}" target="_blank" rel="noopener noreferrer">{WA}WhatsApp’tan yazın</a><a class="btn" href="tel:{TEL}">{ic("phone")}{TELTXT}</a></aside></div>
{magaza if ust else ''}
{bilgi(R, h.get('bolum'))}
{kaynak}
{'' if ust else magaza}
{faq_block(sss) if sss and h.get('sss_goster', True) else ''}
</section></main>'''
    write(path + 'index.html', head(R, path, h['title'], h['desc'], ld) + header(R, h['menu']) + body + footer(R))
    pages.append(path)

def yonlendir(eski, yeni):
    write(eski, f'<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Akyol Trafik</title><link rel="canonical" href="{DOMAIN}/{yeni}"><meta http-equiv="refresh" content="0; url=/{yeni}"></head><body><a href="/{yeni}">Sayfa taşındı, devam etmek için tıklayın.</a></body></html>\n')
yonlendir('iletisim.html', 'iletisim/')
yonlendir('is-guvenligi-mevzuat.html', 'is-guvenligi-rehberi/')

# --- Bulunamayan adresler için sayfa
R = '/'
h404 = re.sub(r'<link rel="canonical"[^>]*>\n|<meta property="og:url"[^>]*>', '', head(R, '404.html', 'Sayfa bulunamadı | Akyol Trafik', 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir.', {'@context': 'https://schema.org', '@type': 'WebPage', 'name': 'Sayfa bulunamadı'})).replace('content="index,follow"', 'content="noindex,follow"')
body = f'''<main><section class="wide sub catpage">{crumb(R, [('', 'Sayfa bulunamadı')])}<div class="pagehead"><div><h1>Bu sayfa bulunamadı</h1><p class="lead">Sayfa taşınmış veya ürün katalogdan kaldırılmış olabilir. Aşağıdaki gruplardan devam edebilir ya da aradığınız ürünü bize yazabilirsiniz.</p></div>
<aside class="quote"><strong>Bize sorun</strong><p>Ürünün adını veya kodunu yazmanız yeterli.</p><a class="btn primary" href="{wa("Merhaba, sitede bir ürünü bulamadım, yardımcı olur musunuz?")}" target="_blank" rel="noopener noreferrer">{WA}WhatsApp’tan yazın</a><a class="btn" href="tel:{TEL}">{ic("phone")}{TELTXT}</a></aside></div>
<div class="families">{"".join(family(R, f"urunler/{x['slug']}/", x["name"], x["caption"], cover(next(g for g in GR if g["ana"] == x["slug"])), sum(count(g["slug"]) for g in GR if g["ana"] == x["slug"])) for x in ANALAR)}</div>
</section></main>'''
write('404.html', h404 + header(R) + body + footer(R))

# --- Google profilindeki eski /ana/ bağlantısı ana sayfaya gider
write('ana/index.html', '<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Akyol Trafik</title><link rel="canonical" href="https://www.akyoltrafik.com/"><meta http-equiv="refresh" content="0; url=/"><meta name="robots" content="noindex,follow"></head><body><a href="/">Akyol Trafik ana sayfasına gidin.</a></body></html>\n')

# --- KVKK ve çerez aydınlatma metinleri
R = '../'
UNVAN = ''  # Firmanın resmî ünvanı. Boşken yalnızca "Akyol Trafik" yazılır; gelince buraya girilir ve sayfalar yeniden üretilir.
EPOSTA = 'akyoltrafik06@gmail.com'
EPOSTA_A = f'<a href="mailto:{EPOSTA}">{EPOSTA}</a>'
SORUMLU = f'<p>{E(UNVAN) + " (Akyol Trafik)" if UNVAN else "Akyol Trafik"}, {E(BRANCHES[0]["addr"])}<br><a href="tel:{TEL}">{TELTXT}</a>, {EPOSTA_A}</p>'
def yasal_ld(path, title, desc, ad):
    return {'@context': 'https://schema.org', '@graph': [{'@type': 'WebPage', 'name': title, 'description': desc, 'url': DOMAIN + '/' + path, 'inLanguage': 'tr-TR'}, crumb_ld([(path, ad)])]}

path = 'kvkk-aydinlatma-metni/'
title = 'KVKK Aydınlatma Metni | Akyol Trafik'
desc = 'Akyol Trafik’ten teklif istediğinizde veya alışveriş yaptığınızda hangi kişisel bilgilerinizin, neden ve nasıl kullanıldığı.'
KVKK_SUTUN = ('Bilgi', 'Amaç', 'Hukuki sebep')
KVKK_SATIR = [
 ('Adınız, telefonunuz, e-postanız veya sosyal medya adınız, firmanızın adı, mesajınız', 'Sorunuzu yanıtlamak, fiyat ve stok bilgisi vermek, teklif hazırlamak', 'Sözleşmenin kurulması için gerekli olması (md.\u00a05/2-c). Çalıştığınız firma adına yazıyorsanız bu talebi yanıtlamaktaki meşru menfaatimiz (md.\u00a05/2-f)'),
 ('Ürün, beden ve adet listeniz, baskı veya nakış için gönderdiğiniz logo ve yazı', 'Siparişinizi hazırlamak', 'Sözleşmenin yerine getirilmesi (md.\u00a05/2-c)'),
 ('Teslimat veya montaj adresi, orada görüşülecek kişinin adı ve telefonu', 'Ürünü ulaştırmak, levha montajı veya yol çizgisi işini yapmak', 'Sözleşmenin yerine getirilmesi (md.\u00a05/2-c). Görüşülecek kişi başkasıysa teslimatı veya işi tamamlamaktaki meşru menfaatimiz (md.\u00a05/2-f)'),
 ('Fatura ve ödeme bilgileri', 'Fatura düzenlemek, yasal kayıtları tutmak', 'Hukuki yükümlülük (md.\u00a05/2-ç)'),
 ('Yazışma, teklif ve sipariş kayıtları', 'Anlaşmazlık olursa haklarımızı korumak', 'Bir hakkın kurulması, kullanılması veya korunması (md.\u00a05/2-e)'),
 ('IP adresi, tarayıcı bilgisi, ziyaret zamanı', 'Siteyi güvenli biçimde yayında tutmak', 'Meşru menfaat (md.\u00a05/2-f)'),
]
kvkk_tablo = ''.join(f'<tr><th scope="row">{E(a)}</th>' + ''.join(f'<td data-b="{b}">{E(x)}</td>' for b, x in zip(KVKK_SUTUN[1:], kalan)) + '</tr>' for a, *kalan in KVKK_SATIR)
body = f'''<main><section class="wide sub catpage cerezmetni">{crumb(R, [(path, 'KVKK metni')])}
<div class="pagehead"><div><h1>KVKK aydınlatma metni</h1><p class="lead">Bize yazdığınızda, bizi aradığınızda veya bizden alışveriş yaptığınızda hangi bilgilerinizi neden kullandığımızı anlatır.</p></div></div>
<h2>Veri sorumlusu</h2>{SORUMLU}
<h2>Hangi bilgileri, neden kullanıyoruz?</h2><p>Hukuki sebepler 6698 sayılı Kişisel Verilerin Korunması Kanunu’na (KVKK) göre yazılmıştır.</p><table><thead><tr>{''.join(f'<th scope="col">{x}</th>' for x in KVKK_SUTUN)}</tr></thead><tbody>{kvkk_tablo}</tbody></table>
<p>Ölçüm ve reklam çerezleri yalnızca izin verirseniz çalışır. Ayrıntısı <a href="/cerez-politikasi/">çerez aydınlatma metninde</a> yazar.</p>
<h2>Bilgilerinizi nasıl alıyoruz?</h2><p>Telefon, WhatsApp, e-posta ve Instagram mesajlarınızla veya mağazalarımızda doğrudan sizden ya da sizi yetkili kişi olarak bildiren firmanızdan alırız. IP adresi ve tarayıcı bilgisi, siteyi açtığınızda otomatik olarak kaydedilir.</p><p>Sitede üyelik ve ödeme yoktur. Teklif listeniz tarayıcınızda hazırlanır, siz WhatsApp’ta göndermeden bize ulaşmaz.</p>
<h2>Kimlere aktarılır?</h2><p>Bilgilerinizi aşağıdaki alıcılara, yalnızca yanında yazan amaçla aktarırız:</p><ul>
<li><strong>Meta (WhatsApp ve Instagram):</strong> bize bu uygulamalardan yazarsanız mesajınız onların sisteminden geçer.</li>
<li><strong>Google:</strong> e-posta hizmetimizi sağlar.</li>
<li><strong>GitHub:</strong> siteyi barındırır, güvenlik için ziyaretçilerin IP adresini kaydeder.</li>
<li><strong>Kargo ve taşıma firmaları:</strong> siparişinizi adresinize ulaştırmak için.</li>
<li><strong>Muhasebe hizmeti aldığımız kişi veya firmalar:</strong> fatura ve muhasebe kayıtları için.</li>
<li><strong>Vergi idaresi ve yetkili kamu kurumları:</strong> kanunun zorunlu kıldığı durumlarda.</li></ul>
<p>Meta, Google ve GitHub’ın sunucuları yurt dışında da bulunduğundan bu hizmetlerden geçen bilgiler yurt dışına aktarılır. Mesajınızın bu uygulamalardan geçmesini istemiyorsanız bizi telefonla arayabilir veya mağazalarımıza gelebilirsiniz.</p>
<h2>Ne kadar saklıyoruz?</h2><p>Bilgilerinizi yukarıdaki amaçlar için gerekli olduğu sürece, fatura ve ticari kayıtları kanunların istediği süre boyunca saklarız. Süre dolunca sileriz veya yok ederiz.</p>
<h2>Haklarınız</h2><p>Kanun’un 11. maddesindeki haklarınız için, örneğin bilgilerinizi öğrenmek, düzelttirmek veya sildirmek üzere, {EPOSTA_A} adresine veya yukarıdaki adrese yazılı olarak başvurabilirsiniz. Adınızı, talebinizi ve size ulaşabileceğimiz bir adresi yazın; kimliğinizi doğrulamak için ek bilgi isteyebiliriz. En geç 30 gün içinde yanıtlarız. Yanıtımız yeterli gelmezse Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz.</p>
<p class="muted">Son güncelleme: 30 Aralık 2026</p>
</section></main>'''
write(path + 'index.html', head(R, path, title, desc, yasal_ld(path, title, desc, 'KVKK metni')) + header(R) + body + footer(R))

path = 'cerez-politikasi/'
title = 'Çerez Aydınlatma Metni | Akyol Trafik'
desc = 'akyoltrafik.com sitesinde kullanılan çerezler, amaçları ve seçiminizi nasıl değiştireceğiniz.'
AYAR = open(os.path.join(SITE, 'arayuz', 'olcum-ayar.js'), encoding='utf-8').read()
def arac(ad):  # numarası girilmiş araçlar metne yazılır, boş olanlar yazılmaz
    e = re.search(ad + r":\s*'([^']*)'", AYAR)
    return bool(e and e[1])
satirlar = [('fiup_cerez_izni', 'Sitemiz', 'Çerez seçiminizi hatırlamak (zorunlu, tarayıcınızda saklanır)', '180 gün')]
kim, tur = [], []
if arac('ga4'): satirlar.append(('_ga, _ga_*', 'Google Analytics', 'Hangi sayfa ve butonların kullanıldığını ölçmek', '2 yıla kadar')); kim.append('Google')
if arac('clarity'): satirlar.append(('_clck, _clsk', 'Microsoft Clarity', 'Tıklama haritası ve ziyaret kaydı', '1 yıla kadar')); kim.append('Microsoft')
if kim: tur.append('ölçüm')
if arac('metaPixel'): satirlar.append(('_fbp', 'Meta', 'Reklam sonucunu ölçmek ve ilgili reklam göstermek', '90 gün')); kim.append('Meta')
if arac('googleAds'):
    satirlar.append(('_gcl_*', 'Google Ads', 'Reklam sonucunu ölçmek', '90 gün'))
    if 'Google' not in kim: kim.append('Google')
if arac('metaPixel') or arac('googleAds'): tur.append('reklam')
tur = ' ve '.join(tur) or 'ölçüm'
turB = {'ö': 'Ö', 'r': 'R'}[tur[0]] + tur[1:]
tablo = ''.join('<tr><th scope="row">' + E(a) + '</th>' + ''.join(f'<td>{E(x)}</td>' for x in kalan) + '</tr>' for a, *kalan in satirlar)
ld = yasal_ld(path, title, desc, 'Çerez metni')
body = f'''<main><section class="wide sub catpage cerezmetni">{crumb(R, [(path, 'Çerez metni')])}
<div class="pagehead"><div><h1>Çerez aydınlatma metni</h1><p class="lead">{turB} çerezlerini yalnızca izin verirseniz kullanırız. İzin vermemeniz siteyi kullanmanızı engellemez.</p><p><a class="btn primary" href="#" data-cerez-ayarlari>Çerez ayarlarını aç</a></p></div></div>
<h2>Veri sorumlusu</h2>{SORUMLU}
<h2>Kullandığımız çerezler</h2><table><thead><tr><th scope="col">Çerez</th><th scope="col">Sağlayıcı</th><th scope="col">Amaç</th><th scope="col">Süre</th></tr></thead><tbody>{tablo}</tbody></table>
<h2>Hukuki sebep ve toplama yöntemi</h2><p>{turB} çerezleri açık rızanıza dayanır. Bilgiler tarayıcınız üzerinden, otomatik yolla toplanır. Adınızı, telefonunuzu veya hazırladığınız teklif mesajını bu araçlara göndermeyiz.</p>
<h2>Bilgilerin aktarılması</h2><p>İzin verirseniz {tur} bilgileri, bu hizmetleri sunan ve yurt dışında sunucuları bulunan şirketlere ({', '.join(kim)}) iletilir.</p>
<h2>Seçiminizi değiştirmek</h2><p>Her sayfanın altındaki “Çerez ayarları” bağlantısıyla izninizi istediğiniz an geri alabilirsiniz. Geri aldığınızda {tur} çerezleri silinir.</p>
<h2>Haklarınız</h2><p>6698 sayılı Kanun’un 11. maddesindeki haklarınız için {EPOSTA_A} adresine yazabilir, yukarıdaki adres ve telefondan bize ulaşabilirsiniz. Bize ilettiğiniz diğer bilgileri nasıl kullandığımız <a href="/kvkk-aydinlatma-metni/">KVKK aydınlatma metninde</a> yazar.</p>
</section></main>'''
write(path + 'index.html', head(R, path, title, desc, ld) + header(R) + body + footer(R))

# --- Panelin okuduğu ürün listesi
katalog = {'ana': [{'slug': a['slug'], 'ad': a['name']} for a in G['ana']],
           'gruplar': [{'slug': g['slug'], 'ana': g['ana'], 'ad': g['name']} for g in G['gruplar']],
           'urunler': []}
_gor = set()
for pr in PRODS:
    m = pr['model']
    if m['key'] in _gor: continue
    _gor.add(m['key'])
    katalog['urunler'].append({'key': m['key'], 'ad': m['name'], 'kod': m['code'], 'grup': m['group'], 'aciklama': m['desc'], 'bedenler': m.get('sizes', []),
        'renkler': [{'slug': v['slug'], 'renk': v['color'], 'kod': v['vcode'], 'cumle': v['sent'], 'gorseller': list(dict.fromkeys(i for i, _ in urun_veri.galeri(m, v)))} for v in m['vars']]})
write('veri/urun-katalog.json', json.dumps(katalog, ensure_ascii=False, separators=(',', ':')))

# --- Artık üretilmeyen ürün ve grup sayfalarını kaldır (panelden silinenler)
_guncel = set(pages)
for _kok in ('urun', 'urunler'):
    for _d in os.listdir(os.path.join(SITE, _kok)):
        if os.path.isdir(os.path.join(SITE, _kok, _d)) and f'{_kok}/{_d}/' not in _guncel:
            shutil.rmtree(os.path.join(SITE, _kok, _d))

# --- Site haritası ve robots
# lastmod yalnızca sayfanın kendi içeriği değişince yenilenir. Ana sayfa elle düzenlendiği için özeti ayrı dosyada tutulur.
today = datetime.date.today().isoformat()
_sm = os.path.join(SITE, 'sitemap.xml')
ESKI = dict(re.findall(r'<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', open(_sm, encoding='utf-8').read())) if os.path.exists(_sm) else {}
_as = os.path.join(ARAC, 'anasayfa-ozet.txt')
_oz = hashlib.sha256(oz(open(os.path.join(SITE, 'index.html'), encoding='utf-8').read()).encode()).hexdigest()
if not os.path.exists(_as) or open(_as).read().strip() != _oz:
    DEGISEN.add(''); open(_as, 'w').write(_oz + '\n')
GORSEL = {f'urun/{pr["slug"]}/': [i for i, _ in urun_veri.galeri(pr['model'], pr)] for pr in PRODS}
def satir(u):
    adres = f'{DOMAIN}/{u}'
    tarih = today if u in DEGISEN else ESKI.get(adres, today)
    return f'<url><loc>{adres}</loc><lastmod>{tarih}</lastmod>' + ''.join(f'<image:image><image:loc>{DOMAIN}/{i}</image:loc></image:image>' for i in GORSEL.get(u, [])) + '</url>\n'
urls = [''] + pages
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + ''.join(satir(u) for u in urls) + '</urlset>\n'
open(_sm, 'w', encoding='utf-8').write(sm)
open(os.path.join(SITE, 'robots.txt'), 'w', encoding='utf-8').write(('User-agent: *\nAllow: /\n' if YAYIN else 'User-agent: *\nDisallow: /\n') + f'Sitemap: {DOMAIN}/sitemap.xml\n')
print(len(pages), 'sayfa,', len(DEGISEN), 'değişen,', 'YAYIN' if YAYIN else 'TASLAK (noindex)')
