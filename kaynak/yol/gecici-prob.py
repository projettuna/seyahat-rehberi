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
if at:
    if at.startswith('http'):
        p = urlsplit(at)
        print('AT biçim: adres,', p.scheme, p.hostname, '/'.join('<uzun>' if len(s) > 24 else s for s in p.path.split('/')), 'sorgu:', [q.split('=')[0] for q in p.query.split('&')])
        al('at.xml', at)
    else:
        al('at.xml', 'https://content.asfinag.at/services/resource/' + at)
        print('AT biçim: adres değil, uzunluk', len(at), 'tire', at.count('-'), 'boşluk', at.count(' '))
# Süre biçimleri ve etkin kayıtlar: küçük özet
import collections, json, xml.etree.ElementTree as ET
ad = lambda e: e.tag.rsplit('}', 1)[-1]; il = lambda e, n: next((x.text for x in e.iter() if ad(x) == n and x.text), '')
kis = lambda r: re.sub(r'\s+', ' ', re.sub(r' xmlns:\w+="[^"]*"', '', ET.tostring(r, encoding='unicode'))).replace('ns0:', '')
if os.path.exists('prob/at.xml'):
    gor = set(); n = 0; C = collections.Counter(); Y = collections.Counter()
    for r in ET.parse('prob/at.xml').getroot().iter():
        if ad(r) != 'situationRecord': continue
        t = next((v.split(':')[-1] for a, v in r.attrib.items() if a.endswith('}type')), ''); y = il(r, 'roadOrCarriagewayOrLaneManagementType')
        C[(t, y, il(r, 'numberOfLanesRestricted'), tuple(sorted({x.text for x in r.iter() if ad(x) in ('lane', 'carriageway')})))] += 1
        v = next((x for x in r.iter() if ad(x) == 'validityTimeSpecification'), None); b = {ad(x) for x in v.iter()}
        k = tuple(sorted(b))
        if k not in gor or 'recurringDayWeekMonthPeriod' in b and n < 3: gor.add(k); n += 1; print('SÜRE', kis(v)[:1500])
        if y in ('roadClosed', 'carriagewayClosures'): Y[re.sub(r'\s+', ' ', il(next(x for x in r.iter() if ad(x) == 'generalPublicComment'), 'value'))[:330]] += 1
    for k, v in C.most_common(60): print(v, k)
    for k, v in Y.most_common(20): print('KAPALI', v, k)
se = os.environ.get('YOL_SE_KEY', '').strip()
if se:
    from xml.sax.saxutils import quoteattr
    al('se.json', 'https://api.trafikinfo.trafikverket.se/v2/data.json', {'Content-Type': 'text/xml'},
       ('<REQUEST><LOGIN authenticationkey=%s/><QUERY objecttype="Situation" namespace="Road.TrafficInfo" schemaversion="1.6" limit="20000"><FILTER><ELEMENTMATCH><EQ name="Deviation.MessageType" value="Vägarbete"/></ELEMENTMATCH></FILTER></QUERY></REQUEST>' % quoteattr(se)).encode())
if os.path.exists('prob/se.json'):
    S = json.load(open('prob/se.json'))['RESPONSE']['RESULT'][0]['Situation']; D = [d for s in S for d in s['Deviation'] if not d.get('Suspended')]
    print('etkin', len(D), collections.Counter((d['MessageCodeValue'], d['AffectedDirectionValue'], 'Line' in d.get('Geometry', {})) for d in D), 'sürüm yılı', collections.Counter(d['VersionTime'][:7] for d in D).most_common(20))
    print('silinmiş', sum(bool(s.get('Deleted')) for s in S), 'bir durumda etkin+askıda', sum(len({bool(d.get('Suspended')) for d in s['Deviation']}) > 1 for s in S))
    print('yol', collections.Counter(str(d.get('RoadNumber'))[:8] for d in D).most_common(40)); print('sınır', collections.Counter(d.get('TemporaryLimit') for d in D).most_common(15))
    for d in [d for d in D if d['MessageCodeValue'] == 'roadClosed'][:14] + [d for d in D if d.get('Schedule')][:4] + [d for d in D if 'Line' in d.get('Geometry', {})][:8]:
        print('ÖRNEK', json.dumps({k: v for k, v in d.items() if k not in ('Geometry', 'CountyNo', 'Id', 'IconId', 'MessageType', 'MessageTypeValue', 'AffectedDirection', 'MessageCode', 'CreationTime')}, ensure_ascii=False)[:750])
