# GEÇİCİ: AT, SE, LV ve ekrandaki özet; anahtar yazılmaz. Teslimden önce silinir.
import os, re, json, subprocess, sys, collections, xml.etree.ElementTree as ET
def kos(*a, **e): r = subprocess.run([sys.executable, 'kaynak/yol/calisma-guncelle.py', *a], capture_output=True, text=True, env={**os.environ, **e}); print(r.returncode, r.stdout[-1500:], r.stderr[-1500:])
kos('AT', 'SE', 'LV', YOL_AT_ADRES='', YOL_SE_KEY='yanlis'); kos('AT', 'SE', 'LV', '--ham', 'prob')
ad = lambda e: e.tag.rsplit('}', 1)[-1]; il = lambda e, n: next((x.text for x in e.iter() if ad(x) == n and x.text), '')
oku = lambda c: json.load(open(f'veri/yol/calisma/{c}.json'))['l']
# bağımsız karşılaştırma: yazılan her kayıt ham metinde aynı yol, uç nokta, yer ve tarihle bulunmalı
W = []
for x in ET.parse('prob/at.xml').getroot().iter():
    if ad(x) != 'situationRecord': continue
    m = re.sub(r'\s+', ' ', ' '.join(v.text or '' for c in x.iter() if ad(c) == 'generalPublicComment' for v in c.iter() if ad(v) == 'value'))
    g = next((g for g in x.iter() if ad(g) == 'linearByCoordinates'), None)
    W.append((il(x, 'roadNumber'), m, il(x, 'overallStartTime'), il(x, 'overallEndTime'), il(x, 'roadOrCarriagewayOrLaneManagementType'), [] if g is None else [(float(il(u, 'latitude')), float(il(u, 'longitude'))) for u in g if ad(u) in ('start', 'end')]))
A = oku('AT'); fark = 0
for q in A:
    ay = [w for w in W if w[0][:1] + w[0][1:].lstrip('0') == q[0] and all(p in w[1] for p in q[1].split(' - ') if p) and all(p.strip() in w[1] for p in (q[6].get('y') or '').split('→'))]
    yakin = [w for w in ay if w[5] and min(abs(p[0] - q[4][0]) + abs(p[1] - q[4][1]) for p in w[5]) < .35]
    kap = q[2] == 1 or any(w[4] in ('roadClosed', 'carriagewayClosures') for w in yakin)
    s = q[3][0]; bas = any(abs(int(w[2][8:10]) - int(s[0][8:10])) <= 1 or w[2][8:10] in ('01', '28', '29', '30', '31') for w in yakin) if len(s) == 2 else True
    if not (yakin and kap and bas): fark += 1; print('AT FARK', q, len(ay), len(yakin), kap, bas, [w[1:5] for w in yakin][:1])
print('AT', len(A), 'fark', fark, 'kapanış', sum(q[2] > 1 for q in A), 'hız yazılan', sum('h' in q[6] for q in A))
S = []
for d in json.load(open('prob/se.json'))['RESPONSE']['RESULT'][0]['Situation']:
    for x in d['Deviation']: S.append((x, d['Deviation']))
L = oku('SE'); fark = 0
for q in L:
    b = [(x, D) for x, D in S if not x.get('Suspended') and (x.get('RoadNumber') or '').endswith(q[0].split()[-1]) and x['StartTime'][:10] == q[3][0][0][:10] and all(p in (x.get('LocationDescriptor') or '') for p in q[1].split(' - ') if p)]
    h = 'h' not in q[6] or any(f"Hastighet: {q[6]['h']}" in str(y.get('TemporaryLimit')) for _, D in b for y in D); g = 'g' not in q[6] or any(str(q[6]['g']).replace('.', ',').removesuffix(',0') in str(y.get('TemporaryLimit')) for _, D in b for y in D)
    if not (b and h and g): fark += 1; print('SE FARK', q, len(b), h, g)
print('SE', len(L), 'fark', fark); print('LV', oku('LV'))
