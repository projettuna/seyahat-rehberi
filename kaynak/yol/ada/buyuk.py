#!/usr/bin/env python3
"""Yoldayız: ag.json'da (Natural Earth) birkaç çizgiyle geçen adaların gerçek yolları (25.12.2026). Girit 5, Sardinya 9, Mayorka 8 kenardı; köyler arası mesafe ortanca %15-55 yanlıştı.
Listedeki (yer.json) her iki yer arasındaki en hızlı yol Overture'dan (OpenStreetMap, ODbL) alınır, ham.json'a eklenir.
ag.json'un o adadaki kenarlarını uret.js kapatır, şehirleri ve iskeleleri yeni yola bağlar. Hız atlantik.py ile aynı: sınıf, hız sınırı, zemin.
Kullanım: python3 kaynak/yol/ada/buyuk.py <ham.json> <yeni ham.json> <yer.json>      sonra ada/uret.js, yer-uret.js (OKU.md)"""
import json, os, sys
import numpy as np, pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf, shapely
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
from shapely.ops import substring
HAM, YENI, YERJ = sys.argv[1:4]
SURUM = '2026-12-16.0'
UCUZ = float(os.environ.get('UCUZ', .8)); ANA = ['motorway', 'trunk']; HIZ = dict(motorway=95, trunk=75, primary=55, secondary=48, tertiary=40, unclassified=30, residential=25, living_street=12)
ADALAR = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'buyuk.json')))  # {ad: [ülke, batı, güney, doğu, kuzey, 1: ham.json'da eski kesiti olan ada]}
S = pf.S3FileSystem(region='us-west-2', anonymous=True); x_, y_ = pc.field('bbox', 'xmin'), pc.field('bbox', 'ymin')
D = ds.dataset(f'overturemaps-us-west-2/release/{SURUM}/theme=transportation/type=segment', filesystem=S, format='parquet')
kapali = lambda r: any(a['access_type'] == 'denied' and not a.get('when') and not a.get('between') for a in r['access_restrictions'] or [])
insaat = lambda r, p, q: any('is_under_construction' in z['values'] and max(p, (z.get('between') or (0, 1))[0]) < min(q, (z.get('between') or (0, 1))[1]) - 1e-9 for z in r['road_flags'] or [])  # henüz açılmamış yol
def hiz(r):  # atlantik.py ile aynı
    s = [z['max_speed']['value'] for z in r['speed_limits'] or [] if z.get('max_speed')]; v = min([HIZ[r['class']]] + [.9 * z for z in s])
    return min(v, 14) if any(z['value'] in ('unpaved', 'gravel', 'dirt') for z in r['road_surface'] or []) else v
H = json.load(open(HAM)); Y = json.load(open(YERJ))['u']; B0 = 6_000_000_000  # öteki betiklerin düğüm numaralarıyla çakışmaz (atlantik 2, kuzey 3, insaat 5 milyar)
H['yol'] = [r for r in H['yol'] if not B0 <= r[0] < B0 + 1e9]; H['nk'] = {k: v for k, v in H['nk'].items() if not B0 <= int(k) < B0 + 1e9}  # yeniden koşulabilir
mev = set(H['nk'].values()) | {v[2] for v in H['ky'].values()} | {l[1] for l in H['liman']}; bos = iter(z for z in range(max(H['nk'].values()) - 1, 0, -1) if z not in mev)
taban = B0; G = json.load(open(os.path.join(os.path.dirname(YERJ), 'ag.json')))  # şehirler ve feribot uçları da yola bağlanır: ag.json'dan ve ham.json'daki hatlardan
UCLAR = [(G['d'][2 * n] / 100, G['d'][2 * n + 1] / 100) for n in {s[1] for s in G['s']} | {n for e in G['e'] if e[4] >= 2 for n in e[:2]}] + [tuple(H['uc'][c]) for c in sorted({c for h in H['hat'] for c in h['c']})]
for ad, (ulke, a0, b0, a1, b1, *_) in ADALAR.items():
    T = D.to_table(columns=['class', 'connectors', 'access_restrictions', 'speed_limits', 'road_surface', 'road_flags', 'geometry'], filter=(x_ > a0) & (x_ < a1) & (y_ > b0) & (y_ < b1) & (pc.field('subtype') == 'road') & pc.field('class').isin(list(HIZ))).to_pylist()
    no, NX, K = {}, [], []
    for r in T:
        if kapali(r): continue
        g = r['g'] = shapely.from_wkb(r['geometry']); k = r['connectors']; v = hiz(r); c = np.array(g.coords)[:, :2]; w = np.cos(np.radians(c[0, 1])); L = np.r_[0, np.cumsum(np.hypot(np.diff(c[:, 0]) * w, np.diff(c[:, 1])))] * 111.2
        for p, q in zip(k, k[1:]):
            if q['at'] <= p['at'] or insaat(r, p['at'], q['at']): continue
            u = []
            for z in (p, q):
                if z['connector_id'] not in no: no[z['connector_id']] = len(NX); t = g.interpolate(z['at'], normalized=True); NX.append((t.x, t.y))
                u.append(no[z['connector_id']])
            if u[0] != u[1]: K.append((*u, L[-1] * (q['at'] - p['at']), r['class'], r, v, p['at'], q['at']))
    N = len(NX); NX = np.array(NX); a, b = np.array([k[0] for k in K]), np.array([k[1] for k in K]); W = np.array([k[2] / k[5] * 50 + 1e-6 for k in K])
    bil = connected_components(coo_matrix((np.ones(len(a)), (a, b)), shape=(N, N)), directed=False)[1]; e = int(np.bincount(bil).argmax()); ii = np.flatnonzero(bil == e)
    hedef = set()
    for x, y in [(z[1] / 100, z[2] / 100) for z in Y[ulke]] + UCLAR:
        if a0 < x < a1 and b0 < y < b1:
            d = np.hypot((NX[ii, 0] - x) * np.cos(np.radians(y)), NX[ii, 1] - y) * 111.2; i = int(d.argmin())
            if d[i] < 3: hedef.add(int(ii[i]))
    en = {}
    for j in range(len(K)):
        k = (min(a[j], b[j]), max(a[j], b[j]))
        if k not in en or W[j] < W[en[k]]: en[k] = j
    ks = list(en); M = coo_matrix(([W[en[k]] for k in ks], ([k[0] for k in ks], [k[1] for k in ks])), shape=(N, N)).tocsr()
    al = set(); h = sorted(hedef); ucuz = UCUZ if len(h) > 80 else .97; M = M + M.T; M.sort_indices(); yer = lambda u, v: M.indptr[u] + int(np.searchsorted(M.indices[M.indptr[u]:M.indptr[u + 1]], v))
    for i in range(len(h)):  # alınmış yol biraz ucuz sayılır: yan yana iki sokaktan biri yeter, dosya küçük kalır (az yerli adada gerek yok)
        r = dijkstra(M, indices=h[i], return_predecessors=True)[1]; gor = np.zeros(N, bool)
        for z in h:
            while r[z] >= 0 and not gor[z]:
                gor[z] = 1; u, j = int(r[z]), en[min(z, r[z]), max(z, r[z])]
                if j not in al: al.add(j); M.data[yer(z, u)] *= ucuz; M.data[yer(u, z)] *= ucuz
                z = u
    no_ = next(bos)
    for j in sorted(al):
        k = K[j]; H['yol'].append([taban + int(k[0]), taban + int(k[1]), k[2], ulke, 0 if k[3] in ANA else 1, [[round(p[0] * 100, 2), round(p[1] * 100, 2)] for p in substring(k[4]['g'], k[6], k[7], normalized=True).coords], round(k[5], 1)])
        for q in k[:2]: H['nk'][str(taban + int(q))] = no_
    taban += N; print(ad, 'yer', len(hedef), 'km', round(sum(K[j][2] for j in al)), 'kenar', len(al), flush=True)
json.dump(H, open(YENI, 'w'))
