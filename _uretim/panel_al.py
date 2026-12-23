"""Panelde onaylanan ürünleri alır ve siteye yazar.
Kullanım: python3 panel_al.py <site_klasoru> <panel_api_adresi>
Çıktı: veri/panel-urunler.json ve gorseller/panel/*.webp. Ardından sayfa_uret.py çalıştırılır."""
import sys, os, json, re, io, urllib.request
from PIL import Image
import urun_veri

SITE, API = sys.argv[1], sys.argv[2].rstrip('/')
YOL = os.path.join(SITE, 'veri', 'panel-urunler.json')
GID = re.compile(r'panel:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})')
KEY = re.compile(r'[a-z0-9][a-z0-9-]{0,99}')

def al(yol):
    ist = urllib.request.Request(API + yol, headers={'User-Agent': 'akyol-site-derleme'})
    with urllib.request.urlopen(ist, timeout=60) as r: return r.read(8_000_000)

def gorsel(ref):
    """panel:<id> görselini webp olarak siteye yazar, site yolunu döndürür."""
    e = GID.fullmatch(ref)
    if not e:
        if not urun_veri.GORSEL_YOLU.fullmatch(ref): raise SystemExit('geçersiz görsel yolu: ' + ref[:80])
        return ref
    rel = f'gorseller/panel/{e[1]}.webp'
    hedef = os.path.join(SITE, rel)
    if not os.path.exists(hedef):
        im = Image.open(io.BytesIO(al('/gorsel/' + e[1])), formats=['JPEG', 'PNG', 'WEBP']); im.load()
        im = im.convert('RGB')
        im = im.resize((900, 900), Image.LANCZOS) if im.size[0] == im.size[1] else urun_veri._norm(im, 900)
        os.makedirs(os.path.dirname(hedef), exist_ok=True)
        im.save(hedef, 'WEBP', quality=82, method=5)
    return rel

yayin = json.loads(al('/yayin.json'))
eski = json.load(open(YOL, encoding='utf-8')) if os.path.exists(YOL) else {'surum': 0, 'urunler': {}}
eksik = set(eski['urunler']) - {u['key'] for u in yayin['urunler']}
if eksik: raise SystemExit(f'panelde {len(eksik)} ürün eksik geldi, site değiştirilmedi: {sorted(eksik)[:5]}')

# Sitede kullanılan adresler: aynı adres iki ürüne verilmez, bir kez verilen adres değişmez
kat = os.path.join(SITE, 'veri', 'urun-katalog.json')
katalog = json.load(open(kat, encoding='utf-8'))['urunler'] if os.path.exists(kat) else []
sahip = {r['slug']: u['key'] for u in katalog for r in u['renkler']}
for k, u in eski['urunler'].items():
    for r in u.get('renkler', []): sahip[r['slug']] = k
if not katalog and os.path.isdir(os.path.join(SITE, 'urun')):
    for s in os.listdir(os.path.join(SITE, 'urun')): sahip.setdefault(s, None)

sonuc = {}
for u in yayin['urunler']:
    key = u['key']
    if not KEY.fullmatch(key): raise SystemExit('geçersiz ürün anahtarı')
    if u.get('silindi'):
        sonuc[key] = {'surum': u['surum'], 'silindi': True, 'renkler': eski['urunler'].get(key, {}).get('renkler', [])}
        continue
    v = u['veri']
    onceki = {r.get('id'): r['slug'] for r in eski['urunler'].get(key, {}).get('renkler', []) if r.get('id')}
    renkler, bu = [], set()
    for r in v['renkler']:
        s = r.get('slug') if r.get('slug') and sahip.get(r['slug']) == key else onceki.get(r.get('id'))
        if not s or s in bu:
            multi = len(v['renkler']) > 1
            ek = ' ' + r['renk'] if multi and urun_veri.slugify(r['renk']) not in urun_veri.slugify(v['ad']) else ''
            taban = urun_veri.slugify(v['ad'] + ek)[:90].strip('-') or 'urun'
            s, i = taban, 2
            while s in sahip or s in bu: s = f'{taban}-{i}'; i += 1
        bu.add(s); sahip[s] = key
        renkler.append({'id': r.get('id'), 'slug': s, 'renk': r['renk'], 'kod': r.get('kod', ''), 'cumle': r.get('cumle', ''),
                        'gorseller': [gorsel(g) for g in r['gorseller']]})
    sonuc[key] = {'surum': u['surum'], 'ad': v['ad'], 'kod': v.get('kod', ''), 'grup': v['grup'], 'aciklama': v['aciklama'], 'bedenler': v.get('bedenler', []), 'renkler': renkler}

os.makedirs(os.path.dirname(YOL), exist_ok=True)
with open(YOL, 'w', encoding='utf-8') as f:
    json.dump({'surum': yayin['surum'], 'urunler': sonuc}, f, ensure_ascii=False, indent=1)
print(f'{len(sonuc)} panel ürünü, sürüm {yayin["surum"]}')
