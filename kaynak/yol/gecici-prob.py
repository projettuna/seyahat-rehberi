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
if ee: al('ee.xml', 'https://tarktee.ee/api/v1/datex/restrictions', {'X-DATEX-API-KEY': ee})
at = os.environ.get('YOL_AT_ADRES', '').strip()
if at:
    if at.startswith('http'):
        p = urlsplit(at)
        print('AT biçim: adres,', p.scheme, p.hostname, '/'.join('<uzun>' if len(s) > 24 else s for s in p.path.split('/')), 'sorgu:', [q.split('=')[0] for q in p.query.split('&')])
        al('at.xml', at)
    else:
        al('at.xml', 'https://content.asfinag.at/services/resource/' + at)
        print('AT biçim: adres değil, uzunluk', len(at), 'tire', at.count('-'), 'boşluk', at.count(' '))
# Bütün anahtarların denemesi (değerler yazılmaz, yalnız sonuç)
import json
from xml.sax.saxutils import quoteattr
se = os.environ.get('YOL_SE_KEY', '')
print('SE anahtarı', 'var' if se else 'YOK', 'baş/son boşluk', se != se.strip())
if se: al('se.json', 'https://api.trafikinfo.trafikverket.se/v2/data.json', {'Content-Type': 'text/xml'}, ('<REQUEST><LOGIN authenticationkey=%s/><QUERY objecttype="Situation" namespace="Road.TrafficInfo" schemaversion="1.6" limit="1"/></REQUEST>' % quoteattr(se.strip())).encode())
for a in ('CALISMA', 'KAPANIS'):
    k = os.environ.get(f'YOL_LV_{a}_KEY', ''); print('LV', a, 'var' if k else 'YOK', 'baş/son boşluk', k != k.strip(), 'uzunluk', len(k.strip()))
    if not k: continue
    b = {'x-api-key': k.strip()}
    al(f'lv-{a}-bilgi.json', 'https://www.transportdata.gov.lv/api/v1/metadata/file/info', b)
    if os.path.exists(f'prob/lv-{a}-bilgi.json'): print('  ', open(f'prob/lv-{a}-bilgi.json').read()[:900])
    al(f'lv-{a}.xml', 'https://www.transportdata.gov.lv/api/v1/get/file/download-file', {**b, 'Content-Type': 'application/json'}, json.dumps({'file_id': '1', 'format': 'xml'}).encode())
    if os.path.exists(f'prob/lv-{a}.xml'):
        x = open(f'prob/lv-{a}.xml', encoding='utf-8', errors='replace').read(); print('  situation', len(re.findall(r'<(?:\w+:)?situation[ >]', x)), 'kayıt', len(re.findall(r'<(?:\w+:)?situationRecord[ >]', x)), 'yayın', re.findall(r'publicationTime>([^<]+)', x)[:1])
