#!/usr/bin/env python3
"""Yoldayız: ham.json'dan yapımı süren (henüz açılmamış) yolları çıkarır (25.12.2026; örnek: Rogfast tüneli, Lefkoşa–Trodos otoyolu). Kaynak: Overture Maps'teki "is_under_construction" işareti.
atlantik.py ve kuzey.py bu yolları kendileri almaz; bu betik ilk ham veride kalanlar içindir ve bir kez koşulması yeter (yeniden koşmak zararsızdır).
Kullanım: python3 kaynak/yol/ada/insaat.py <ham.json> <yeni ham.json>      Gerekir: numpy, scipy, shapely, pyarrow (~3 dakika, ağdan okur)"""
import functools, json, operator, sys
import numpy as np, pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf, shapely
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from shapely.ops import substring
from shapely.strtree import STRtree
HAM, YENI = sys.argv[1:3]; SURUM = '2026-12-16.0'
H = json.load(open(HAM)); f = lambda k: pc.field('bbox', k)
D = ds.dataset(f'overturemaps-us-west-2/release/{SURUM}/theme=transportation/type=segment', filesystem=pf.S3FileSystem(region='us-west-2', anonymous=True), format='parquet')
SINIF = pc.field('class').isin(['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified'])
def oku(h, kutu):  # h: hücre boyu (derece); kutu: hücreler. (açık yollar, yapımı sürenler)
    q = functools.reduce(operator.or_, [(f('xmin') < (i + 1) * h) & (f('xmax') > i * h) & (f('ymin') < (j + 1) * h) & (f('ymax') > j * h) for i, j in sorted(kutu)]); a, y = [], []
    for r in D.to_table(columns=['road_flags', 'geometry'], filter=q & SINIF).to_pylist():
        k = [z.get('between') or (0, 1) for z in r['road_flags'] or [] if 'is_under_construction' in z['values']]; g = shapely.force_2d(shapely.from_wkb(r['geometry']))
        for s in k: y.append(substring(g, *s, normalized=True))
        u = sorted({0, 1, *(x for s in k for x in s)})
        for b, c in zip(u, u[1:]):
            if not any(s[0] <= (b + c) / 2 <= s[1] for s in k): a.append(substring(g, b, c, normalized=True))
    return a, y
cizgi = [shapely.LineString(np.array(r[5]) / 100) if len(r[5]) > 1 else None for r in H['yol']]
hucre = lambda i, h: tuple(int(v // h) for v in np.array(H['yol'][i][5][len(H['yol'][i][5]) // 2]) / 100)
KORU = {'PL'}  # 812 numaralı yol: yıllardır kullanılan yol genişletiliyor, yeni bir yol değil
var = [i for i, l in enumerate(cizgi) if l is not None and l.length > 0 and H['yol'][i][3] not in KORU]
yol = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else None
y = [shapely.from_wkt(w) for *_, w in yol] if yol else oku(.5, {hucre(i, .5) for i in var})[1]
T = STRtree(y); aday = [i for i in var if len(T.query(cizgi[i], predicate='dwithin', distance=.0002))]
a, y = oku(.05, {hucre(i, .05) for i in aday}); TA, TY = STRtree(a), STRtree(y); sil = []
def uzak(l, t, g):  # çizginin noktalarının o kümedeki tek bir yola ortalama uzaklığı (derece)
    p = [l.interpolate(v, normalized=True) for v in np.linspace(.1, .9, 7)]; return min((np.mean([g[j].distance(q) for q in p]) for j in t.query(l, predicate='dwithin', distance=.0004)), default=1)
for i in aday:
    dy = uzak(cizgi[i], TY, y)
    if dy < .00012 and dy < uzak(cizgi[i], TA, a) - .00001: sil.append(i)  # yeni şeridin yanındaki açık yol kalır
SI = set(sil); no = {}; kom = lambda Y: connected_components(coo_matrix((np.ones(len(Y)), ([no[r[0]] for r in Y], [no[r[1]] for r in Y])), shape=(len(no), len(no))), directed=False)[1]
for r in H['yol']: no.setdefault(r[0], len(no)); no.setdefault(r[1], len(no))
kalan = [r for i, r in enumerate(H['yol']) if i not in SI]; K = kom(kalan); boy = np.bincount(K)
print('çıkarılan', len(sil), 'parça', round(sum(H['yol'][i][2] for i in sil), 1), 'km')
# ham veri yalnız en hızlı yolları tuttuğu için bugün kullanılan eski yol eksik olabilir: çıkarılan her zincirin uçları açık yollardan yeniden bağlanır
from scipy.sparse.csgraph import dijkstra
YOLH = {'motorway': 95, 'trunk': 80, 'primary': 62, 'secondary': 55, 'tertiary': 45, 'unclassified': 32, 'residential': 25}
yer = {}
for r, l in zip(H['yol'], cizgi):
    if l is not None: yer[r[0]], yer[r[1]] = l.coords[0], l.coords[-1]
sag = {n for r in kalan for n in r[:2]}; ata = {}
def bul(n):
    while ata.setdefault(n, n) != n: n = ata[n]
    return n
for i in sil: ata[bul(H['yol'][i][0])] = bul(H['yol'][i][1])
zin = {}
for i in sil: zin.setdefault(bul(H['yol'][i][0]), []).append(i)
nk = H['nk']; yeniNo = 5_000_000_000; ek = 0  # öteki betiklerin düğüm numaralarıyla çakışmaz
for zi in zin.values():
    uc = sorted({n for i in zi for n in H['yol'][i][:2] if n in sag}); u = H['yol'][zi[0]][3]; km = sum(H['yol'][i][2] for i in zi)
    if len(uc) < 2: continue
    uzk = []; P = np.array([yer[n] for n in uc]); pay = max(.15, min(.25, km / 50)); x0, y0 = P.min(0) - pay; x1, y1 = P.max(0) + pay
    no2, Q, E = {}, [], []
    for r in D.to_table(columns=['subtype', 'class', 'connectors', 'road_flags', 'access_restrictions', 'geometry'], filter=(f('xmin') < x1) & (f('xmax') > x0) & (f('ymin') < y1) & (f('ymax') > y0) & pc.field('class').isin(list(YOLH))).to_pylist():
        if any(a['access_type'] == 'denied' and not (a.get('when') and any(a['when'].values())) and not a.get('between') for a in r['access_restrictions'] or []): continue
        yap = [z.get('between') or (0, 1) for z in r['road_flags'] or [] if 'is_under_construction' in z['values']]; g = shapely.force_2d(shapely.from_wkb(r['geometry']))
        for p, q in zip(r['connectors'], r['connectors'][1:]):
            if q['at'] <= p['at'] or any(max(p['at'], a) < min(q['at'], b) - 1e-9 for a, b in yap): continue
            c = list(substring(g, p['at'], q['at'], normalized=True).coords); n = []
            for z, t in ((p, c[0]), (q, c[-1])):
                if z['connector_id'] not in no2: no2[z['connector_id']] = len(Q); Q.append(t)
                n.append(no2[z['connector_id']])
            w = sum(np.hypot((s[0] - t[0]) * np.cos(np.radians(s[1])), s[1] - t[1]) * 111.2 for s, t in zip(c, c[1:])); E.append((*n, w, r['class'], c))
    en = {}
    for j, e in enumerate(E):
        k = (min(e[:2]), max(e[:2]))
        if k[0] != k[1] and (k not in en or e[2] / YOLH[e[3]] < E[en[k]][2] / YOLH[E[en[k]][3]]): en[k] = j
    ks = list(en); M = coo_matrix(([E[en[k]][2] / YOLH[E[en[k]][3]] * 60 + 1e-6 for k in ks], ([k[0] for k in ks], [k[1] for k in ks])), shape=(len(Q), len(Q))).tocsr(); Q = np.array(Q)
    B = connected_components(M, directed=False)[1]; buyuk = np.bincount(B)[B] > 20; h = []
    for p in P: d = np.hypot((Q[:, 0] - p[0]) * np.cos(np.radians(p[1])), Q[:, 1] - p[1]) * 111.2 + np.where(buyuk, 0, 9); h.append(int(d.argmin()) if d.min() < 1.2 else -1); uzk.append(float(d.min()))
    say, on = dijkstra(M, directed=False, indices=[max(z, 0) for z in h], return_predecessors=True); al = set(); bagli = 0
    for s in range(len(h)):
        for t in range(s):
            if min(h[s], h[t]) < 0 or not np.isfinite(say[s][h[t]]): continue
            z = h[t]; bagli += 1
            while on[s][z] >= 0: al.add(en[min(z, on[s][z]), max(z, on[s][z])]); z = int(on[s][z])
    ad = {}
    for n, z, m in zip(uc, h, uzk):
        if z >= 0 and m > .03 and z not in ad: ad[z] = yeniNo; nk[str(yeniNo)] = nk[str(uc[0])]; yer[yeniNo] = tuple(Q[z]); yeniNo += 1  # yeni yolun ucu eski yola tam değmiyorsa arası kısa bir bağlantıdır
        if z >= 0 and m > .03: kalan.append([ad[z], n, m * 1.2, u, 1, [[round(v * 100, 2) for v in yer[ad[z]]], [round(v * 100, 2) for v in yer[n]]]])
        elif z >= 0 and z in ad and ad[z] != n: kalan.append([ad[z], n, .02, u, 1, [[round(v * 100, 2) for v in yer[ad[z]]], [round(v * 100, 2) for v in yer[n]]]])
        elif z >= 0: ad[z] = n
    for j in al:
        a, b, w, _, c = E[j]
        for z in (a, b):
            if z not in ad: ad[z] = yeniNo; nk[str(yeniNo)] = nk[str(uc[0])]; yeniNo += 1
        kalan.append([ad[a], ad[b], w, u, 0 if E[j][3] == 'motorway' else 1, [[round(x * 100, 2), round(y * 100, 2)] for x, y in c]]); ek += w
    print(f"  {u} {P.mean(0).round(3)} {km:.1f} km çıkarıldı, {len(uc)} uç, {bagli} bağ, uç uzaklığı {max(uzk):.2f} km, eklenen {sum(E[j][2] for j in al):.1f} km", '' if bagli == len(uc) * (len(uc) - 1) // 2 else '  !! eksik bağ')
print('eklenen açık yol', round(ek, 1), 'km')
H['yol'] = kalan; json.dump(H, open(YENI, 'w'), ensure_ascii=False, separators=(',', ':'))
