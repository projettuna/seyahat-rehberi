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
L = oku('SE'); print('SE', collections.Counter(q[2] for q in L), collections.Counter(q[0] for q in L).most_common(40))
for q in [q for q in L if q[2] > 1] + [q for q in L if q[2] == 1][::4]: print('SE', q[0], '|', q[1], '|', q[2], q[3][:2], q[4], q[6], len(q[5]) // 3, '\n    ', [y for y in S[q[0]] if y[0] == q[3][0][0]][:2])
for q in oku('LV'): print('LV', q)
