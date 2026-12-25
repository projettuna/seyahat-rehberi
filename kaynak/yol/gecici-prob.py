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
# Letonya: kayıt özeti
import json, collections, xml.etree.ElementTree as ET
ad = lambda e: e.tag.rsplit('}', 1)[-1]
for a in ('CALISMA', 'KAPANIS'):
    k = os.environ.get(f'YOL_LV_{a}_KEY', '').strip()
    al(f'lv-{a}.xml', 'https://www.transportdata.gov.lv/api/v1/get/file/download-file', {'x-api-key': k, 'Content-Type': 'application/json'}, json.dumps({'file_id': '1', 'format': 'xml'}).encode())
    r = ET.parse(f'prob/lv-{a}.xml').getroot()
    for x in [x for x in r.iter() if ad(x) == 'situationRecord']:
        m = re.sub(r'\s+', ' ', re.sub(r' xmlns:\w+="[^"]*"', '', ET.tostring(x, encoding='unicode'))); m = re.sub(r'ns\d+:', '', m)
        m = re.sub(r'(<posList[^>]*>[^<]{160})[^<]*([^<]{60}</posList>)', r'\1 … \2', m); m = re.sub(r'[A-Za-z0-9+/=]{120,}', '<uzun>', m)
        print('KAYIT', a, len(m), m[:2600])
