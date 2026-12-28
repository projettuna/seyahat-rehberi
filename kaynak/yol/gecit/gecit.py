#!/usr/bin/env python3
"""Yoldayız: kaynak.py'deki geçitlerin ağda hangi yolun üstünde olduğunu bulur, veri/yol/gecit.json'u yazar.
Kullanım: python3 kaynak/yol/gecit/gecit.py [-v]   (ag.json, veri/yol/yan ya da kaynak.py değişince; numpy, shapely gerekir)
Çıktı: g kareleri üreten koşunun damgası (ag.json kr.g), t son okuma günü, k [ad, adres], p [ad, tür, kapanış ayı en erken, en geç, açılış en erken, en geç, ay kaynakta mı, kapandığı görülen gün, kaynak sırası ya da -1],
a [ana ağ kenarı, geçit, kenardaki yeri (on binde)], y {"x1,y1,x2,y2,km×100": [geçit, yer, geçit, yer…]} kare yolları (uç düğümlerin koordinatı, 0,0001 derece)."""
import json, os, sys, numpy as np, shapely
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
BOLGE = os.environ.get('BOLGE', '')  # 'na': ABD, Kanada, Meksika (kaynak_na.py -> veri/yol/na/gecit.json)
if BOLGE: from kaynak_na import G, K, GUN, TUR, DY
else: from kaynak import G, K; GUN = '2026-12-25'; TUR = {}; DY = set()
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..', 'veri/yol', BOLGE)
def oku(f): return json.load(open(os.path.join(KOK, f), encoding='utf-8'))
AG = oku('ag.json'); LISTE = set(AG['kr']['l'].split())
def kare(f):  # karenin yolları: anahtar, çizgi
    J = oku('yan/%s.json' % f); d = np.cumsum(np.array(J['d']).reshape(-1, 2), 0); e = J['e']; i = 0; o = []
    while i < len(e):
        g = e[i + 5]; a, b = d[e[i]], d[e[i + 1]]; q = np.array(e[i + 6:i + 6 + 2 * g], float).reshape(-1, 2) * 10
        o.append(('%d,%d,%d,%d,%d' % (*a, *b, e[i + 2]), np.vstack([a + np.vstack([[0, 0], np.cumsum(q, 0)]) if g else [a], [b]]) / 1e4)); i += 6 + 2 * g
    return o
def ana():  # ana ağ kenarlarının gerçek çizgisi durak dosyalarında; Kuzey Amerika'da iş klasöründe (na_ag.py ya da na_ciz.py yazar)
    import glob
    for f in [os.path.join(os.environ.get('YAN_IS', '/tmp/na'), 'y.json')] if BOLGE else glob.glob(os.path.join(KOK, 'durak/y-*.json')):
        for j, v in json.load(open(f))['e'].items():
            if v and v[0] and len(v[0]) > 2: yield int(j), np.cumsum(np.array(v[0], float).reshape(-1, 2), 0) / 1e4
def yer(p, x, y):  # noktanın çizgiye uzaklığı (km) ve çizgideki yeri
    c = np.array([np.cos(np.radians(y)) * 111.2, 111.2]); g = shapely.LineString(p * c); q = shapely.Point(x * c[0], y * c[1]); return g.distance(q), float(g.project(q, normalized=True))
ANA = dict(ana()); KR = {}; a = []; y_ = {}; p = []; kl = list(K); yok = []
def yakin(q, x, y): return q[:, 0].min() < x + .02 and q[:, 0].max() > x - .02 and q[:, 1].min() < y + .02 and q[:, 1].max() > y - .02
for ad, ulke, noktalar, tur, kap, ac, ay, gun, kay in G:
    n = len(p); var = {}
    for x, y in noktalar:
        for j, q in ANA.items():
            if yakin(q, x, y):
                u, t = yer(q, x, y)
                if u < .25: var['ANA%d' % j, round(t * 1e4)] = u; a.append([j, n, round(t * 1e4)])
        # kare yolu komşu karelerin dosyasında da durabilir; ana.json hepsinde aranır
        for f in (['ana'] if os.path.exists(os.path.join(KOK, 'yan/ana.json')) else []) + ['%d_%d' % (int(np.floor(y)) + i, int(np.floor(x)) + k) for i in (-1, 0, 1) for k in (-1, 0, 1)]:
            if f != 'ana' and f not in LISTE: continue
            if f not in KR: KR[f] = kare(f)
            for key, q in KR[f]:
                if yakin(q, x, y):
                    u, t = yer(q, x, y)
                    if u < .5 and (key, round(t * 1e4)) not in var: var[key, round(t * 1e4)] = u; y_.setdefault(key, []).extend([n, round(t * 1e4)])
    if not var: yok.append(ad); continue
    if '-v' in sys.argv: print(ad, [(k[0], k[1], round(u, 2)) for k, u in var.items()])
    p.append([ad, tur, *kap, *ac, ay, gun, kl.index(kay) if kay else -1])
O = {'g': AG['kr']['g'], 't': GUN, 'k': [list(K[k]) for k in kl], 'p': p, 'a': a, 'y': y_}
if TUR: O['c'] = {i: TUR[q[0]] for i, q in enumerate(p) if q[0] in TUR}  # 'f' mevsimlik feribot, 's' mevsimlik sınır kapısı; ötekiler yol
if DY: O['u'] = [i for i, q in enumerate(p) if q[0] in DY]  # doğrulanamayanlar
json.dump(O, open(os.path.join(KOK, 'gecit.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(p), 'geçit,', len(a), 'ana yol,', len(y_), 'kare yolu; ağda olmayan:', ', '.join(yok))
