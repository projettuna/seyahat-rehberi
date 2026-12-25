# GEÇİCİ: üretilen listeyi ham kaynakla karşılaştırır; anahtar yazılmaz. Teslimden önce silinir.
import os, re, json, subprocess, sys, collections, xml.etree.ElementTree as ET
r = subprocess.run([sys.executable, 'kaynak/yol/calisma-guncelle.py', 'AT', 'SE', 'LV', '--ham', 'prob'], capture_output=True, text=True); print(r.returncode, r.stdout[-3000:], r.stderr[-1500:])
ad = lambda e: e.tag.rsplit('}', 1)[-1]; il = lambda e, n: next((x.text for x in e.iter() if ad(x) == n and x.text), '')
oku = lambda c: json.load(open(f'veri/yol/calisma/{c}.json'))['l'] if os.path.exists(f'veri/yol/calisma/{c}.json') else []
H = collections.defaultdict(collections.Counter)
for x in ET.parse('prob/at.xml').getroot().iter() if os.path.exists('prob/at.xml') else []:
    if ad(x) == 'situationRecord':
        for g in [g for g in x.iter() if ad(g) == 'linearByCoordinates'][:1]:
            for u in [u for u in g if ad(u) in ('start', 'end')]:
                H[round(float(il(u, 'latitude')), 4), round(float(il(u, 'longitude')), 4)][re.sub(r'\s+', ' ', il(next(c for c in x.iter() if ad(c) == 'generalPublicComment'), 'value'))[:260]] += 1
A = oku('AT'); print('AT yer', collections.Counter(q[1] for q in A).most_common(200)); print('AT yön', collections.Counter(q[6].get('y') for q in A).most_common(80)); print('AT tekrar', [q[3][:2] for q in A if len(q[3][0]) > 2][:12], 'yönsüz', sum('t' not in q[6] for q in A), 'yol', collections.Counter(q[0] for q in A))
for q in [q for q in A if q[2] > 1 and q[0] != 'A10'] + [q for q in A if not q[1] or not q[6].get('y')][:25]: print('AT', q[0], '|', q[1], '|', q[2], q[3][:2], q[6], '##', list(H[tuple(q[4])])[:2])
S = collections.defaultdict(set)
for d in (json.load(open('prob/se.json'))['RESPONSE']['RESULT'][0]['Situation'] if os.path.exists('prob/se.json') else []):
    for x in d['Deviation']:
        if not x.get('Suspended') and x.get('RoadNumber') and x.get('LocationDescriptor'): S[re.sub('^Väg ', '', x['RoadNumber'])].add((x['StartTime'][:16], x['MessageCodeValue'], x['LocationDescriptor'][:110], (x.get('Message') or '').replace('\n', ' ')[:130]))
L = oku('SE')
for q in L: print('SE', q[0], '|', q[1], '|', q[2], q[3][:2], q[4], q[6], len(q[5]) // 3, '\n    ', [y for y in S[q[0]] if y[0][:10] == q[3][0][0][:10]][:2])
import urllib.request, urllib.error, gzip, time
def ist(yol, k, veri=None):
    try:
        with urllib.request.urlopen(urllib.request.Request('https://www.transportdata.gov.lv' + yol, data=veri, headers={'x-api-key': k, 'Content-Type': 'application/json', 'User-Agent': 'roadworks-fetch/1.0'}), timeout=120) as c: return c.status, c.headers.get('content-type'), c.read()
    except urllib.error.HTTPError as e: return e.code, '', e.read()
for a in ('SARJ_YER', 'SARJ_DURUM', 'TESLA_YER', 'TESLA_DURUM'):
    k = os.environ.get(f'YOL_LV_{a}_KEY', '').strip(); print('LV', a, 'var' if k else 'YOK', len(k))
    if not k: continue
    t = ist('/api/v1/metadata/file/info', k); print('  bilgi', t[0], t[2][:600]); f = (json.loads(t[2]).get('files') or [{'file_id': 1}]) if t[0] == 200 else []
    for q in f[:3]:
        for tur in ('xml', None):
            t = ist('/api/v1/get/file/download-file', k, json.dumps({'file_id': str(q['file_id']), **({'format': tur} if tur else {})}).encode()); print('  dosya', q, tur, t[0], t[1], len(t[2]), t[2][:260])
            if t[0] == 200: x = t[2].decode('utf-8', 'replace'); print('   sayım', {n: len(re.findall(r'<(?:\w+:)?%s[ >]' % n, x)) + len(re.findall('"%s"' % n, x)) for n in ('energyInfrastructureSite', 'energyInfrastructureStation', 'refillPoint', 'refillPointStatus', 'energyInfrastructureSiteStatus', 'status', 'energyRate')}, re.findall(r'publicationTime>([^<]+)', x)[:1]); break
