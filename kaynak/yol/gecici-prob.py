# GEÇİCİ: hesaplı kaynaklardan ham dosya alır. Anahtar günlüğe ve dosyaya yazılmaz. Teslimden önce silinir.
import os, re, gzip, urllib.request, urllib.error
from urllib.parse import urlsplit
os.makedirs('prob', exist_ok=True)
GIZLI = [v for k, v in os.environ.items() if k.startswith('YOL_') and v]
def ort(b):
    for g in GIZLI: b = b.replace(g.strip().encode(), b'***')
    return b
def al(ad, url, bas={}, veri=None):
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, data=veri, headers={'User-Agent': 'roadworks-fetch/1.0', 'Accept-Encoding': 'gzip', **bas}), timeout=120)
        b = r.read()
        if b[:2] == b'\x1f\x8b': b = gzip.decompress(b)
        b = ort(b)
        print(ad, r.status, r.headers.get('content-type'), len(b), 'bayt', re.sub(rb'\s+', b' ', b[:160]))
        open(f'prob/{ad}', 'wb').write(b)
    except urllib.error.HTTPError as e:
        print(ad, 'HTTP', e.code, re.sub(rb'\s+', b' ', ort(e.read()[:300])))
    except Exception as e:
        print(ad, 'hata', type(e).__name__)
ee = os.environ.get('YOL_EE_KEY', '').strip()
if False: al('ee.xml', 'https://tarktee.ee/api/v1/datex/restrictions', {'X-DATEX-API-KEY': ee})
at = os.environ.get('YOL_AT_ADRES', '').strip()
if False:
    if at.startswith('http'):
        p = urlsplit(at)
        print('AT biçim: adres,', p.scheme, p.hostname, '/'.join('<uzun>' if len(s) > 24 else s for s in p.path.split('/')), 'sorgu:', [q.split('=')[0] for q in p.query.split('&')])
        al('at.xml', at)
    else:
        al('at.xml', 'https://content.asfinag.at/services/resource/' + at)
        print('AT biçim: adres değil, uzunluk', len(at), 'tire', at.count('-'), 'boşluk', at.count(' '))
# İsveç: içerik özeti
import collections, json
se = os.environ.get('YOL_SE_KEY', '').strip()
if se:
    from xml.sax.saxutils import quoteattr
    al('se.json', 'https://api.trafikinfo.trafikverket.se/v2/data.json', {'Content-Type': 'text/xml'},
       ('<REQUEST><LOGIN authenticationkey=%s/><QUERY objecttype="Situation" namespace="Road.TrafficInfo" schemaversion="1.6" limit="20000"><FILTER><ELEMENTMATCH><EQ name="Deviation.MessageType" value="Vägarbete"/></ELEMENTMATCH></FILTER></QUERY></REQUEST>' % quoteattr(se)).encode())
if os.path.exists('prob/se.json'):
    R = json.load(open('prob/se.json'))['RESPONSE']['RESULT'][0]; S = R.get('Situation', []); print('durum', len(S), {k: v for k, v in R.items() if k != 'Situation'})
    C = collections.defaultdict(collections.Counter); D = [d for s in S for d in s.get('Deviation', [])]; print('kayıt', len(D))
    for d in D:
        for a in d: C['alan'][a] += 1
        for a in ('MessageType', 'MessageCode', 'MessageCodeValue', 'IconId', 'SeverityText', 'TrafficRestrictionType', 'Suspended', 'ManagedCause', 'Creator', 'ValidUntilFurtherNotice', 'AffectedDirection', 'AffectedDirectionValue', 'NumberOfLanesRestricted', 'RoadNumberNumeric'): C[a][str(d.get(a))[:50]] += 1
        C['bitiş yılı'][str(d.get('EndTime'))[:4]] += 1; C['geometri'][str({k: str(v)[:12] if isinstance(v, str) else list(v) for k, v in (d.get('Geometry') or {}).items()})[:200]] += 1
    for a, c in C.items(): print(a, dict(c.most_common(30)))
    for d in D[:3] + [d for d in D if 'LINE' in json.dumps(d)][:3] + [d for d in D if 'avstäng' in json.dumps(d, ensure_ascii=False).lower()][:4]: print('ÖRNEK', re.sub(r'(LINESTRING \([^)]{200})[^)]*', r'\1…', json.dumps(d, ensure_ascii=False))[:2500])
