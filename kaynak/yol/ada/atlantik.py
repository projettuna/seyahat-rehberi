#!/usr/bin/env python3
"""Yoldayız: Azor ve Madeira'nın ada içi yolları (25.12.2026). Overture Maps ulaşım ve yerleşim verisi (OpenStreetMap, ODbL) → ham.json'daki eski kesitin yerine geçer.
İlk kesit yalnız listedeki yerlerin arasını çizmişti: Santa Maria ve Corvo hiç yoktu, Flores ve Graciosa birer çizgiydi. Burada her adanın
ikincil yola kadar bütün yolları ve her iki yerleşim (şehirden mezraya) arasındaki en hızlı yol alınır; ada küçük olduğu için atlanan bir ara yol mesafeyi %20 uzatıyordu, en kısa yol ise yavaş dağ yollarına sapıyordu. Feribot hatlarına dokunmaz, yalnız iskeleleri yeni yola bağlar.
Kullanım: python3 kaynak/yol/ada/atlantik.py <ham.json> <yeni ham.json> <eksik.json> <yer.json>      sonra ada/uret.js, yer-uret.js (OKU.md)
Gerekir: numpy, scipy, shapely, pyarrow; ağ üzerinden okur (~1 dakika). Yeniden koşmak zararsızdır."""
import collections, json, sys
import numpy as np, pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf, shapely
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
from shapely.ops import substring
HAM, YENI, EKSIK, YERJ = sys.argv[1:5]
SURUM = '2026-12-16.0'
KUTU = [(-31.5, 36.8, -24.8, 39.9), (-17.4, 32.3, -16.1, 33.2)]  # Azor; Madeira ve Porto Santo
ADA = {'Santa Maria': (-25.15, 36.97), 'São Miguel': (-25.45, 37.79), 'Terceira': (-27.2, 38.72), 'Graciosa': (-28.01, 39.06), 'São Jorge': (-28.05, 38.64), 'Pico': (-28.35, 38.47), 'Faial': (-28.7, 38.58), 'Flores': (-31.2, 39.44), 'Corvo': (-31.11, 39.69), 'Madeira': (-16.98, 32.74), 'Porto Santo': (-16.34, 33.07)}
ANA = ['motorway', 'trunk', 'primary', 'secondary']; YOL = ANA + ['tertiary', 'unclassified', 'residential', 'living_street']; HIZ = dict(zip(YOL, [95, 75, 55, 48, 40, 30, 25, 12]))  # sınıfın dağlık adadaki yaklaşık hızı
icinde = lambda x, y: any(a < x < c and b < y < d for a, b, c, d in KUTU)
S = pf.S3FileSystem(region='us-west-2', anonymous=True); x_, y_ = pc.field('bbox', 'xmin'), pc.field('bbox', 'ymin')
F = None
for a, b, c, d in KUTU: q = (x_ > a) & (x_ < c) & (y_ > b) & (y_ < d); F = q if F is None else F | q
oku = lambda tur, s: ds.dataset(f'overturemaps-us-west-2/release/{SURUM}/{tur}', filesystem=S, format='parquet').to_table(columns=s, filter=F).to_pylist()
def hiz(r):  # km/sa: sınıf, varsa hız sınırının %90'ı; toprak yolda en çok 14
    s = [z['max_speed']['value'] for z in r['speed_limits'] or [] if z.get('max_speed')]; v = min([HIZ[r['class']]] + [.9 * z for z in s])
    return min(v, 14) if any(z['value'] in ('unpaved', 'gravel', 'dirt') for z in r['road_surface'] or []) else v
def kapali(r):  # herkese her zaman kapalı yol (özel, yasak)
    return any(a['access_type'] == 'denied' and not a.get('when') and not a.get('between') for a in r['access_restrictions'] or [])
insaat = lambda r, p, q: any('is_under_construction' in z['values'] and max(p, (z.get('between') or (0, 1))[0]) < min(q, (z.get('between') or (0, 1))[1]) - 1e-9 for z in r['road_flags'] or [])  # henüz açılmamış yol (örnek: São Miguel'deki Variante às Capelas)
no, NX, K = {}, [], []  # düğüm sırası, yeri, kenarlar (a, b, km, sınıf, çizgi)
for r in oku('theme=transportation/type=segment', ['class', 'subtype', 'connectors', 'access_restrictions', 'speed_limits', 'road_surface', 'road_flags', 'geometry']):
    if r['subtype'] != 'road' or r['class'] not in YOL or kapali(r): continue
    g = shapely.from_wkb(r['geometry']); k = r['connectors']; v = hiz(r)
    for p, q in zip(k, k[1:]):
        if q['at'] <= p['at'] or insaat(r, p['at'], q['at']): continue
        l = substring(g, p['at'], q['at'], normalized=True); c = [t[:2] for t in l.coords]; u = []
        for z, t in ((p, c[0]), (q, c[-1])):
            if z['connector_id'] not in no: no[z['connector_id']] = len(NX); NX.append(t)
            u.append(no[z['connector_id']])
        km = sum(np.hypot((s[0] - t[0]) * np.cos(np.radians(s[1])), s[1] - t[1]) * 111.2 for s, t in zip(c, c[1:]))
        if u[0] != u[1]: K.append((*u, km, r['class'], c, v))
N = len(NX); NX = np.array(NX); a = np.array([k[0] for k in K]); b = np.array([k[1] for k in K]); W = np.array([k[2] / k[5] * 50 + 1e-6 for k in K])
bil = connected_components(coo_matrix((np.ones(len(a)), (a, b)), shape=(N, N)), directed=False)[1]; boy = np.bincount(bil)
uz = lambda x, y, i: np.hypot((NX[i, 0] - x) * np.cos(np.radians(y)), NX[i, 1] - y) * 111.2
# ada → en büyük kara parçası: ada ortasının 25 km çevresindeki düğümlerin çoğunluğu
AB = {}
for ad, (x, y) in ADA.items():
    i = np.flatnonzero(uz(x, y, np.arange(N)) < 25); e = [z for z in i if min(ADA, key=lambda q: np.hypot((ADA[q][0] - NX[z, 0]) * .78, ADA[q][1] - NX[z, 1])) == ad]
    AB[ad] = int(np.bincount(bil[e]).argmax()) if e else -1
assert len(set(AB.values())) == len(ADA), AB
iyi = np.isin(bil, list(AB.values())); ii = np.flatnonzero(iyi)
YER = [r for r in oku('theme=divisions/type=division', ['names', 'subtype', 'class', 'population', 'region', 'geometry']) if r['subtype'] == 'locality' and (r['names'] or {}).get('primary')]
H = json.load(open(HAM)); P = H['uc']
eski = {n for r in H['yol'] if icinde(r[5][0][0] / 100, r[5][0][1] / 100) for n in r[:2]} | {n for _, _, n in H['liman'] if str(n) in H['ky'] and icinde(H['ky'][str(n)][0] / 100, H['ky'][str(n)][1] / 100)}
lim = sorted({c for h in H['hat'] for c in h['c'] if icinde(*P[c])})
hedef = {}
for r in YER:
    x, y = shapely.from_wkb(r['geometry']).coords[0][:2]; d = uz(x, y, ii); z = int(d.argmin())
    if d[z] < 3: hedef[int(ii[z])] = r['names']['primary']
    else: print('yola uzak yerleşim', r['names']['primary'], round(x, 3), round(y, 3), round(float(d[z]), 1))
for z in json.load(open(YERJ))['u']['PT']:  # listedeki yerler (0,01 derece)
    if icinde(z[1] / 100, z[2] / 100): d = uz(z[1] / 100, z[2] / 100, ii); q = int(d.argmin()); hedef.setdefault(int(ii[q]), z[0])
LM = {}
for c in lim: d = uz(*P[c], ii); z = int(d.argmin()); assert d[z] < 1.5, (c, d[z]); LM[c] = int(ii[z]); hedef[LM[c]] = 'iskele'
# alınan kenarlar: ana yolların hepsi + yerleşimler arasındaki en hızlı yollar
al = {j for j, k in enumerate(K) if iyi[k[0]] and (k[3] in ANA or bil[k[0]] == AB['Corvo'] and k[3] in ('tertiary', 'unclassified'))}
en = {}
for j in range(len(K)):
    k = (min(a[j], b[j]), max(a[j], b[j]))
    if k not in en or W[j] < W[en[k]]: en[k] = j
ks = list(en); M = coo_matrix(([W[en[k]] for k in ks], ([k[0] for k in ks], [k[1] for k in ks])), shape=(N, N)).tocsr()
def izle(h):
    _, on = dijkstra(M, directed=False, indices=h, return_predecessors=True)
    for r in on:
        for z in h:
            while r[z] >= 0: al.add(en[min(z, r[z]), max(z, r[z])]); z = int(r[z])
for ad, e in AB.items():
    jj = [j for j in al if bil[a[j]] == e]; n = sorted({int(z) for j in jj for z in (a[j], b[j])}); h = sorted(z for z in hedef if bil[z] == e)
    if n:  # ana yolların birbirinden kopuk parçaları da bağlanır
        s = {z: i for i, z in enumerate(n)}; c = connected_components(coo_matrix((np.ones(len(jj)), ([s[int(a[j])] for j in jj], [s[int(b[j])] for j in jj])), shape=(len(n), len(n))), directed=False)[1]; h += [n[int(np.flatnonzero(c == q)[0])] for q in set(c)]
    izle(h)
    print(ad, 'ana yol', len(jj), 'yerleşim ve iskele', len([z for z in hedef if bil[z] == e]), 'km', round(sum(K[j][2] for j in al if bil[a[j]] == e)))
B0 = 2_000_000_000  # düğüm numaraları ham.json'dakilerle çakışmaz
mev = {v for k, v in H['nk'].items() if int(k) not in eski} | {v[2] for k, v in H['ky'].items() if int(k) not in eski} | {l[1] for l in H['liman'] if l[2] not in eski}
bos = iter(z for z in range(max(H['nk'].values()) - 1, 0, -1) if z not in mev); TB = {e: next(bos) for e in AB.values()}  # en büyük parça numarası Melilla'nındır (uret.js "son")
H['yol'] = [r for r in H['yol'] if r[0] not in eski]
for j in sorted(al): k = K[j]; H['yol'].append([B0 + int(k[0]), B0 + int(k[1]), k[2], 'PT', 0 if k[3] in ANA[:2] else 1, [[round(x * 100, 2), round(y * 100, 2)] for x, y in k[4]], round(k[5], 1)])  # son değer: km/sa
H['nk'] = {k: v for k, v in H['nk'].items() if int(k) not in eski}; H['ky'] = {k: v for k, v in H['ky'].items() if int(k) not in eski}
for j in al:
    for n in K[j][:2]: H['nk'][str(B0 + n)] = TB[bil[n]]
H['liman'] = [l for l in H['liman'] if l[2] not in eski and l[0] not in LM] + [[c, TB[bil[n]], B0 + n] for c, n in LM.items()]
json.dump(H, open(YENI, 'w'))
# yer listesi: bu adaların şehir, kasaba ve köyleri (mezralar yalnız yol için); listede olan yeniden yazılmaz, GeoNames'te olanı yer-uret.js eler
E = json.load(open(EKSIK)); o = []
for r in sorted(YER, key=lambda r: ('city', 'town').index(r['class']) if r['class'] in ('city', 'town') else 2):
    ham = r['names']['primary']; ad = ham.split(' (')[0]; x, y = shapely.from_wkb(r['geometry']).coords[0][:2]
    if r['class'] in ('city', 'town', 'village') and not any(e[0] == 'PT' and (e[3] == ad or ham != ad and e[2] in ('city', 'town') and e[3].startswith(ad)) and abs(e[4] - x) < .03 and abs(e[5] - y) < .03 for e in E + o): o.append(['PT', r['region'], r['class'], ad, round(x, 4), round(y, 4), r['population']])
E += sorted(o, key=lambda e: (e[1] or '', e[3], e[4]))
open(EKSIK, 'w').write('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False, separators=(',', ':')) for e in E) + '\n]\n'); print('yol', len(al), 'yeni yerleşim', len(o))
