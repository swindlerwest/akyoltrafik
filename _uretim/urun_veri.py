"""urun-veri.txt dosyasını okur; her renk/varyant için ürün sayfası kaydı üretir.
sayfa_uret.py tarafından içe aktarılır. Görseli zip'te düşen klasöründe kalanlar için
webp üretmek üzere kaynak klasör gerekir (varsayılan /tmp/urun, yoksa zip açılır)."""
import os, json, re, glob, zipfile, unicodedata
from PIL import Image, ImageChops

ARAC = os.path.dirname(os.path.abspath(__file__))
PRE = {'Kardelen': 'K', 'Akyol-Trafik': 'T', 'Akyol-2': 'Y', 'Single-Sword-2026': 'S', 'Akyol-Outdoor': 'S'}
KAYNAK = os.environ.get('URUN_KAYNAK', '/tmp/urun')
ZIP = '/mnt/project-files/Akyol-Mankensiz-Urun-Gorselleri.zip'

TR = str.maketrans('çğıöşüÇĞİÖŞÜâîû', 'cgiosuCGIOSUaiu')
def slugify(s):
    s = s.translate(TR).lower()
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

TONE = {'siyah': '#22272d', 'beyaz': '#ffffff', 'gri': '#8c9199', 'sari': '#ffc21a', 'turuncu': '#ff671f', 'kirmizi': '#cf261f',
        'mavi': '#256ab8', 'lacivert': '#24365b', 'yesil': '#0a834c', 'haki': '#5f6b3a', 'bej': '#d8c39a', 'kahverengi': '#6b4a2b',
        'mor': '#5b3a8c', 'gumus': '#c4c8cc', 'altin': '#c9a23c', 'nikelaj': '#c4c8cc', 'galvaniz': '#a9b0b5', 'bordo': '#7a1f2b',
        'fume': '#4a4f55', 'antrasit': '#383d42', 'turkuaz': '#1fa7a3', 'pembe': '#f08bb0', 'krem': '#efe6cf', 'seffaf': '#e9f3f6',
        'kamuflaj': 'linear-gradient(135deg,#5f6b3a 33%,#a4956a 33% 66%,#3b3b2b 66%)', 'melanj': '#9ea3a8', 'petrol': '#1d5c6b', 'saks': '#1f4fa3'}
def tone(color):
    parts = [slugify(p) for p in re.split(r'[-/]', color)]
    cols = []
    for p in parts:
        hit = None
        for w in p.split('-')[::-1]:
            if w in TONE: hit = TONE[w]; break
        if hit is None: return None
        cols.append(hit)
    if not cols: return None
    if len(cols) == 1: return cols[0]
    if any(c.startswith('linear') for c in cols): return cols[0]
    step = 100 / len(cols)
    return 'linear-gradient(45deg,' + ','.join(f'{c} {i*step:.0f}% {(i+1)*step:.0f}%' for i, c in enumerate(cols)) + ')'

def _flat(f):
    im = Image.open(f); im.load()
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); im = bg
    return im.convert('RGB')

def _norm(im, size=600, fill=.84):
    w, h = im.size; px = im.load()
    border = [px[x, 0] for x in range(w)] + [px[x, h-1] for x in range(w)] + [px[0, y] for y in range(h)] + [px[w-1, y] for y in range(h)]
    bg = tuple(sorted(c[i] for c in border)[len(border)//2] for i in range(3))
    diff = ImageChops.difference(im, Image.new('RGB', im.size, bg)).convert('L').point(lambda v: 255 if v > 28 else 0)
    box = diff.getbbox() or (0, 0, w, h)
    obj = im.crop(box); ow, oh = obj.size; k = size * fill / max(ow, oh)
    obj = obj.resize((max(1, round(ow*k)), max(1, round(oh*k))), Image.LANCZOS)
    canvas = Image.new('RGB', (size, size), bg if min(bg) < 235 else (255, 255, 255))
    canvas.paste(obj, ((size - obj.size[0]) // 2, (size - obj.size[1]) // 2))
    return canvas

def _kaynak():
    if not os.path.isdir(KAYNAK) or not os.listdir(KAYNAK):
        os.makedirs(KAYNAK, exist_ok=True)
        zipfile.ZipFile(ZIP).extractall(KAYNAK)
    return KAYNAK

def galeri(m, v):
    """Ürün sayfasındaki görseller: [(site yolu, etiket)]. İlk görsel ana görseldir."""
    if v.get('galeri'): return v['galeri']
    multi = len(m['vars']) > 1
    return [(v['img'], v['title'])] + [(e['img'], e['label']) for e in m['extra']
            if multi is False or v['color'].split(' ')[0].lower() in e['label'].lower() or '(' not in e['label']]

GORSEL_YOLU = re.compile(r'gorseller/(?:[a-z0-9_-]+/)*[a-z0-9_-]+\.webp')

def panel_uygula(site, gruplar, prods, models):
    """veri/panel-urunler.json içindeki onaylı panel değişikliklerini uygular.
    Sluglar ve görsel yolları panel_al.py tarafından dosyaya yazılmış olmalıdır."""
    yol = os.path.join(site, 'veri', 'panel-urunler.json')
    if not os.path.exists(yol): return prods
    veri = json.load(open(yol, encoding='utf-8')).get('urunler', {})
    gecerli = {g['slug'] for g in gruplar['gruplar']}
    son = max([m['seq'] for m in models.values()] or [0]) + 1
    for n, (key, u) in enumerate(veri.items()):
        eski = models.pop(key, None)
        prods = [p for p in prods if p['model'] is not eski] if eski else prods
        if u.get('silindi'): continue
        if u['grup'] not in gecerli: raise SystemExit(f'panel: bilinmeyen grup {u["grup"]} ({key})')
        m = {'key': key, 'name': u['ad'], 'code': u.get('kod', ''), 'desc': u['aciklama'], 'sizes': u.get('bedenler', []),
             'vars': [], 'extra': [], 'seq': eski['seq'] if eski else son + n, 'group': u['grup']}
        multi = len(u['renkler']) > 1
        for r in u['renkler']:
            for g in r['gorseller']:
                if not GORSEL_YOLU.fullmatch(g) or not os.path.exists(os.path.join(site, g)):
                    raise SystemExit(f'panel: görsel yok {g} ({key})')
            if not re.fullmatch(r'[a-z0-9-]+', r['slug']): raise SystemExit(f'panel: slug hatalı ({key})')
            title = u['ad'] + (f' – {r["renk"]}' if multi else '')
            v = {'ref': '', 'color': r['renk'], 'sent': r.get('cumle') or u['aciklama'].split('. ')[0].rstrip('.') + '.',
                 'vcode': r.get('kod', ''), 'code': r.get('kod') or u.get('kod', ''), 'group': u['grup'], 'img': r['gorseller'][0],
                 'slug': r['slug'], 'model': m, 'title': title, 'tone': tone(r['renk']), 'seq': m['seq'],
                 'galeri': [(g, title + (f', görsel {i + 1}' if i else '')) for i, g in enumerate(r['gorseller'])]}
            m['vars'].append(v)
        models[key] = m
        yeni = m['vars']
        yer = next((i for i, p in enumerate(prods) if p['model']['seq'] > m['seq']), len(prods))
        prods = prods[:yer] + yeni + prods[yer:]
    slugs = [p['slug'] for p in prods]
    if len(slugs) != len(set(slugs)): raise SystemExit('panel: aynı adres iki üründe: ' + ', '.join({s for s in slugs if slugs.count(s) > 1}))
    return prods

def load(site, gruplar, urunler):
    """Dönüş: (urunler listesi, modeller sözlüğü). Eksik görselleri site/gorseller/urun altına üretir."""
    code2 = {}
    for g, items in urunler.items():
        for it in items: code2[it['code']] = (g, it)
    folder2group = {}
    for g in gruplar['gruplar']:
        for s in g['src']: folder2group[s] = g['slug']
        for s in g['src']:
            if s.startswith('Single-Sword-2026/'): folder2group['Akyol-Outdoor/' + s.split('/', 1)[1]] = g['slug']
    dusen = [l.strip() for l in open(os.path.join(ARAC, 'dusen.txt'), encoding='utf-8') if l.strip()]

    def dusen_path(ref):
        if ref.startswith('DUSEN:'): return ref[6:]
        L, rest = ref[0], ref[1:]
        page, idx = rest.split('-')
        cands = [d for d in dusen if PRE.get(d.split('/')[0]) == L and d.endswith(f'-s{page}-{idx}.png')]
        cands.sort(key=lambda d: d.startswith('Akyol-Outdoor'))
        return cands[0] if cands else None

    made = {}
    def image(ref):
        """ref -> (grup, site yolu, w, h)"""
        if ref in code2:
            g, it = code2[ref]; return g, it['img']
        if ref in made: return made[ref]
        rel = dusen_path(ref)
        if not rel: raise SystemExit('görsel bulunamadı: ' + ref)
        g = folder2group[os.path.dirname(rel)]
        name = f"{g}-{slugify(os.path.basename(rel)[:-4])}.webp"
        out = os.path.join(site, 'gorseller', 'urun', g, name)
        if not os.path.exists(out):
            os.makedirs(os.path.dirname(out), exist_ok=True)
            _norm(_flat(os.path.join(_kaynak(), rel))).save(out, 'WEBP', quality=80, method=5)
        made[ref] = (g, f'gorseller/urun/{g}/{name}')
        return made[ref]

    models, order = {}, []
    for n, line in enumerate(open(os.path.join(ARAC, 'urun-veri.txt'), encoding='utf-8'), 1):
        line = line.rstrip('\n')
        if not line.strip() or line.startswith('#'): continue
        p = line.split('|')
        t = p[0]
        if t == 'M':
            models[p[1]] = {'key': p[1], 'name': p[2].strip(), 'code': p[3].strip(), 'desc': p[4].strip(), 'vars': [], 'extra': [], 'seq': n}
        elif t == 'U':
            ref, mk, color, sent = p[1], p[2], p[3].strip(), p[4].strip()
            vcode = p[5].strip() if len(p) > 5 and p[5].strip() else ''
            models[mk]['vars'].append({'ref': ref, 'color': color, 'sent': sent, 'vcode': vcode, 'seq': n})
        elif t == 'V':
            vcode, ref, mk, color, sent = p[1], p[2], p[3], p[4].strip(), p[5].strip()
            if vcode == ref or re.fullmatch(r'[KTYS]\d{3}-\d{3}', vcode): vcode = ''
            models[mk]['vars'].append({'ref': ref, 'color': color, 'sent': sent, 'vcode': vcode, 'seq': n})
        elif t == 'A':
            models[p[2]]['extra'].append({'ref': p[1], 'label': p[3].strip()})
    prods, used = [], set()
    for m in sorted(models.values(), key=lambda m: m['seq']):
        if not m['vars']: continue
        groups = []
        for v in m['vars']:
            v['group'], v['img'] = image(v['ref'])
            groups.append(v['group'])
        m['group'] = max(set(groups), key=groups.count)
        for e in m['extra']:
            e['group'], e['img'] = image(e['ref'])
        multi = len(m['vars']) > 1
        for v in m['vars']:
            base = slugify(m['name'] + (' ' + v['color'] if multi and slugify(v['color']) not in slugify(m['name']) else ''))[:90].strip('-')
            s = base; i = 2
            while s in used: s = f'{base}-{i}'; i += 1
            used.add(s)
            v.update({'slug': s, 'model': m, 'code': v['vcode'] or m['code'],
                      'title': m['name'] + (f' – {v["color"]}' if multi else ''), 'tone': tone(v['color'])})
            prods.append(v)
    prods = panel_uygula(site, gruplar, prods, models)
    return prods, models
