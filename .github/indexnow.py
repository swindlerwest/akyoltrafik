"""Yayına çıkan sayfa değişikliklerini IndexNow ile Bing ve Yandex'e bildirir (Google katılmaz).
Kullanım: python3 .github/indexnow.py <önceki_sürüm> [--dene]
Yalnızca içeriği değişen, eklenen veya silinen sayfaların adresi gider; dosya sürüm numarası (?v=) değişikliği sayılmaz."""
import glob, json, re, subprocess, sys, urllib.error, urllib.request

ALAN = 'www.akyoltrafik.com'
onceki, dene = sys.argv[1], '--dene' in sys.argv
anahtar = next(k[:-4] for k in glob.glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}\.txt', k))

def git(*a):
    return subprocess.run(['git', *a], check=True, capture_output=True, text=True).stdout

def sade(satir):
    return re.sub(r'\?v=[\w.-]+', '', satir)

def adres(yol):
    return f'https://{ALAN}/' + re.sub(r'(^|/)index\.html$', r'\1', yol)

harita = set(re.findall(r'<loc>([^<]+)</loc>', open('sitemap.xml', encoding='utf-8').read()))
liste = []
# Tek seferde bütün fark okunur; her dosya "diff --git" ile başlar.
fark = git('diff', '--no-renames', '--no-color', '--unified=0', onceki, 'HEAD', '--', '*.html')
for parca in re.split(r'^diff --git ', fark, flags=re.M)[1:]:
    ust, _, govde = parca.partition('\n@@')
    yol = re.match(r'a/(.+) b/\1$', ust.split('\n', 1)[0])[1]
    satirlar = govde.split('\n')[1:]
    eski = [sade(s[1:]) for s in satirlar if s.startswith('-')]
    yeni = [sade(s[1:]) for s in satirlar if s.startswith('+')]
    u = adres(yol)
    if '\ndeleted file' in ust:
        if u not in harita and not any('noindex' in s for s in eski): liste.append(u)
    elif u in harita and eski != yeni:
        liste.append(u)

print(len(liste), 'adres bildirilecek'); print('\n'.join(liste[:20]))
if dene or not liste: sys.exit()
for i in range(0, len(liste), 10000):
    govde = json.dumps({'host': ALAN, 'key': anahtar, 'keyLocation': f'https://{ALAN}/{anahtar}.txt', 'urlList': liste[i:i + 10000]}).encode()
    ist = urllib.request.Request('https://api.indexnow.org/indexnow', govde, {'Content-Type': 'application/json; charset=utf-8'})
    try:
        with urllib.request.urlopen(ist, timeout=60) as r: print('IndexNow yanıtı:', r.status)
    except urllib.error.HTTPError as h:
        raise SystemExit(f'IndexNow kabul etmedi: {h.code} {h.read(500).decode(errors="replace")}')
