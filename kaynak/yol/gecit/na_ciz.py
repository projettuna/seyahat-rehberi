#!/usr/bin/env python3
"""Yoldayız Kuzey Amerika: ham veri hazır ama iş klasöründe y.json yoksa (na_ag.py koşulmamış), kaynak_na.py noktalarına yakın ana ağ kenarlarının gerçek çizgisini
ham Overture parçalarından yeniden kurup <iş>/y.json'a yazar (biçim na_ag.py'ninki). Kullanım: YAN_IS=/tmp/na python3 kaynak/yol/gecit/na_ciz.py"""
import json, os, sys, heapq, collections, numpy as np, shapely
BU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, BU)
from kaynak_na import G
KOK = BU + '/../../../veri/yol/na'; W = os.environ.get('YAN_IS', '/tmp/na'); B = 2
AG = json.load(open(KOK + '/ag.json')); D = np.array(AG['d']).reshape(-1, 2) / 100
F = json.load(open(BU + '/../yan/feribot-na.json', encoding='utf-8'))
P = np.array([p for q in G for p in q[2]])
def km_(a, b): return np.hypot((a[..., 0] - b[..., 0]) * np.cos(np.radians(b[..., 1])), a[..., 1] - b[..., 1]) * 111.2
def yak(cz, x, y, d):
    c = np.array([np.cos(np.radians(y)) * 111.2, 111.2]); return shapely.LineString(cz * c).distance(shapely.Point(x * c[0], y * c[1])) < d
KARO = {}
def karo(k):
    if k not in KARO:
        f = f'{W}/ham/{k[0]}_{k[1]}.npz'
        if not os.path.exists(f): KARO[k] = None
        else: z = np.load(f); KARO[k] = [z[n] for n in ('a', 'b', 'km', 'xy', 'n')]
    return KARO[k]
def kur(cz, km):
    x0, y0 = cz.min(0) - .15; x1, y1 = cz.max(0) + .15; c = np.cos(np.radians((y0 + y1) / 2))
    kaba = shapely.LineString(cz * [c, 1]); kom = collections.defaultdict(list); uc = {}
    for i in range(int(x0 // B), int(x1 // B) + 1):
        for j in range(int(y0 // B), int(y1 // B) + 1):
            z = karo((i, j))
            if z is None: continue
            a, b, k, xy, n = z; p = xy[n[:-1]]; q = xy[n[1:] - 1]
            s = np.flatnonzero((p[:, 0] > x0) & (p[:, 0] < x1) & (p[:, 1] > y0) & (p[:, 1] < y1))
            orta = (p[s] + q[s]) / 2 * [c, 1]; d = shapely.distance(shapely.points(orta), kaba); s = s[d < .06]; d = d[d < .06]
            for m, dd in zip(s, d):
                g = xy[n[m]:n[m + 1]].astype(float); ka, kb = int(a[m]), int(b[m]); uc[ka] = g[0]; uc[kb] = g[-1]; w = float(k[m]) * (1 if dd < .02 else 4)
                kom[ka].append((kb, w, float(k[m]), g)); kom[kb].append((ka, w, float(k[m]), g[::-1]))
    if not uc: return None
    id_ = list(uc); X = np.array([uc[i] for i in id_])
    bas = km_(X, cz[0]); son = {id_[i]: float(v) for i, v in enumerate(km_(X, cz[-1])) if v < .9}
    q = [(float(bas[i]) * 3, 0., id_[i], None) for i in np.flatnonzero(bas < .9)]; heapq.heapify(q); once = {}; eniyi = None
    while q:
        w, l, x, yo = heapq.heappop(q)
        if eniyi and w >= eniyi[0]: break
        if x in once: continue
        once[x] = yo
        if x in son and (not eniyi or w + son[x] * 3 < eniyi[0]) and abs(l - km) < max(2, .08 * km): eniyi = (w + son[x] * 3, l, x)
        for y, ww, lk, g in kom[x]:
            if y not in once: heapq.heappush(q, (w + ww, l + lk, y, (x, g)))
    if not eniyi: return None
    o = []; x = eniyi[2]
    while once[x]: x, g = once[x][0], once[x][1]; o.append(g)
    return np.vstack(o[::-1]) if o else None
def yaz(q): q = np.round(q * 1e4).astype(int); return np.vstack([q[:1], np.diff(q, axis=0)]).ravel().tolist()
Y = {}; yok = []
for j, e in enumerate(AG['e']):
    o = D[e[0]] + 0; cz = [o]; q = D[e[0]] * 100
    for dx, dy in np.array(e[5] if len(e) > 5 and e[5] else []).reshape(-1, 2): q = q + (dx, dy); cz.append(q / 100)
    cz = np.array(cz + [D[e[1]]])
    x0, y0 = cz.min(0) - .05; x1, y1 = cz.max(0) + .05
    w = P[(P[:, 0] > x0) & (P[:, 0] < x1) & (P[:, 1] > y0) & (P[:, 1] < y1)]
    if not any(yak(cz, x, y, 3) for x, y in w): continue
    if e[4] == 2:
        for f in F:
            g = np.array(f[7])
            for h in (g, g[::-1]):
                if km_(h[0], cz[0]) < 1 and km_(h[-1], cz[-1]) < 1: Y[str(j)] = [yaz(h), round(e[2] * 10)]
        if str(j) not in Y: yok.append(j)
        continue
    g = kur(cz, e[2])
    if g is None: yok.append(j)
    else: Y[str(j)] = [yaz(g), round(e[2] * 10)]
json.dump({'e': Y}, open(W + '/y.json', 'w'), separators=(',', ':')); print('çizilen ana kenar', len(Y), 'çizilemeyen', len(yok), [(j, AG['e'][j][2], (D[AG['e'][j][0]]).tolist()) for j in yok])
