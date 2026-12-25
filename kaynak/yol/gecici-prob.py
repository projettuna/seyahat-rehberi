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
# Avusturya: içerik özeti (sayım ve iki örnek kayıt)
import collections, xml.etree.ElementTree as ET
if os.path.exists('prob/at.xml'):
    ad = lambda e: e.tag.rsplit('}', 1)[-1]
    k = ET.parse('prob/at.xml').getroot(); S = [s for s in k.iter() if ad(s) == 'situation']
    C = collections.defaultdict(collections.Counter); ornek = {}
    for s in S:
        C['kayit/durum'][sum(ad(r) == 'situationRecord' for r in s)] += 1
        for r in s:
            if ad(r) != 'situationRecord': continue
            t = next((v.split(':')[-1] for a, v in r.attrib.items() if a.endswith('}type')), ''); C['tip'][t] += 1
            var = {ad(x) for x in r.iter()}
            for a in ('posList', 'pointCoordinates', 'coordinatesForDisplay', 'linearExtension', 'validPeriod', 'overallEndTime', 'roadNumber', 'alertCLinear', 'openlrBinary', 'recurringTimePeriodOfDay', 'gmlLineString'):
                C['alan'][a] += a in var
            for x in r.iter():
                if ad(x) in ('roadOrCarriagewayOrLaneManagementType', 'constructionWorkType', 'roadMaintenanceType', 'validityStatus', 'carriageway', 'vehicleType', 'probabilityOfOccurrence', 'roadNumber', 'alertCDirectionCoded', 'effectOnRoadLayout'): C[ad(x)][(x.text or '').strip()[:40]] += 1
                if ad(x) == 'overallEndTime': C['bitiş yılı'][(x.text or '')[:4]] += 1
            if t not in ornek: ornek[t] = r
    print('durum sayısı', len(S))
    for a, c in C.items(): print(a, dict(c.most_common(45)))
    for t, r in list(ornek.items())[:4]: print('ÖRNEK', t, re.sub(r'\s+', ' ', re.sub(r' xmlns:\w+="[^"]*"', '', ET.tostring(r, encoding='unicode'))).replace('ns0:', '')[:6500])
