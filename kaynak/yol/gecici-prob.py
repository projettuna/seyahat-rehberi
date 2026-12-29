# GEÇİCİ: Slovenya girişi ve üç veri kümesi; kimlik, anahtar ve ham veri yazılmaz.
import os, re, json, gzip, collections, urllib.request, urllib.parse, urllib.error
def al(u, veri=None, bas=None):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, data=veri, headers={'User-Agent': 'roadworks-fetch/1.0', 'Accept-Encoding': 'gzip', **(bas or {})}), timeout=150) as c:
            b = c.read(); return c.status, c.headers.get('content-type'), gzip.decompress(b) if b[:2] == b'\x1f\x8b' else b
    except urllib.error.HTTPError as e: return e.code, '', e.read()
    except Exception as e: return 0, type(e).__name__, b''
u, p = os.environ.get('YOL_SI_KULLANICI', '').strip(), os.environ.get('YOL_SI_SIFRE', '')
print('kullanıcı', bool(u), 'şifre', bool(p))
print('kullanıcı e-posta biçiminde', '@' in u, 'hello adresi mi', u.lower() == 'hello@verotrip.com', 'şifrede baş/son boşluk', p != p.strip())
j = {}
for ad_, k in (('gizli değer', u), ('hello@', 'hello@verotrip.com')):
    if j or (ad_ == 'hello@' and u.lower() == k): break
    s, t, b = al('https://b2b.nap.si/uc/user/token', urllib.parse.urlencode({'grant_type': 'password', 'username': k, 'password': p.strip()}).encode(), {'Content-Type': 'application/x-www-form-urlencoded'})
    j = json.loads(b) if s == 200 else {}
    print('token', ad_, 'HTTP', s, sorted(j) if j else re.sub(rb'[^ -~]', b'', b)[:150], j.get('expires_in'))
for ad in ('b2b.roadworks.datexii33', 'b2b.prometej.energyInfrastructureTablePublication', 'b2b.prometej.energyInfrastructureStatusPublication') if j else ():
    s, t, b = al('https://b2b.nap.si/data/' + ad, bas={'Authorization': 'bearer ' + j['access_token']}); x = b.decode('utf-8', 'replace')
    tags = collections.Counter(re.findall(r'<(?:[\w-]+:)?([A-Za-z]\w*)[ >/]', x)); print(ad, 'HTTP', s, t, len(b), 'ilk', x[:60].replace('\n', ' ') if not x.lstrip().startswith('<') else 'xml/json?')
    if x.lstrip().startswith('<'):
        print('  etiketler', tags.most_common(45)); print('  yayın', re.findall(r'publicationTime>([^<]+)', x)[:1], 'roadName', collections.Counter(re.findall(r'roadNumber>([^<]*)<', x)).most_common(12))
    elif x.lstrip()[:1] in '{[':
        q = json.loads(x); print('  anahtarlar', list(q)[:10] if isinstance(q, dict) else len(q)); k = collections.Counter(re.findall(r'"(\w+)":', x)); print('  alanlar', k.most_common(45))
