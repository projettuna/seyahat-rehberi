#!/usr/bin/env python3
"""Ülke sınırını düğümsüz geçen ağ kenarlarını bulur, ag.json'a 'sb', karolara 'sb' yazar (rota.js sinirBol; kenar sırası değişmez).
Ana ağın gerçek çizgisi durak/y-*.json'dan, yoksa kaba çizgisinden; sınır Overture kara alanından (ulke.py'nin ulke.pkl'i).
Kullanım: [BOLGE=na] YAN_IS=<ulke.pkl klasörü> python3 sinir_bol.py [--yaz]   (--yaz yoksa yalnız rapor). Ağ, durak ya da yan dosyaları yeniden üretilince koşulur."""
import glob, json, math, os, pickle, sys
import numpy as np, shapely
from saha import W, VERI, BOLGE
EN_AZ = .5  # km: bundan kısa taşma sınır çizgisinin payıdır
ZIKZAK = 3  # km
P = pickle.load(open(W+'/ulke.pkl', 'rb'))
A = json.load(open(VERI+'ag.json', encoding='utf-8'))
def izgara(g, d=0):
    if shapely.get_num_coordinates(g) < 400 or d > 14: return [g]
    x0, y0, x1, y1 = g.bounds
    k = [(x0, y0, (x0+x1)/2, y1), ((x0+x1)/2, y0, x1, y1)] if x1-x0 > y1-y0 else [(x0, y0, x1, (y0+y1)/2), (x0, (y0+y1)/2, x1, y1)]
    return [q for kutu in k for h in shapely.get_parts(shapely.make_valid(shapely.clip_by_rect(g, *kutu))) if h.geom_type == 'Polygon' and not h.is_empty for q in izgara(h, d+1)]
PAR, SAHIP = [], []
for i, u in enumerate(A['u']):
    if not u or (u, 'land') not in P: continue
    for g in shapely.get_parts(shapely.make_valid(shapely.union_all(P[u, 'land']))):
        if g.geom_type == 'Polygon':
            q = izgara(g); PAR += q; SAHIP += [i]*len(q)
AGAC = shapely.STRtree(PAR); SAHIP = np.array(SAHIP)
def boy(q):
    """[boylam, enlem] köşeler arası km"""
    d = np.diff(q, axis=0); return np.hypot(d[:, 0]*np.cos(np.radians((q[:-1, 1]+q[1:, 1])/2)), d[:, 1])*111.2
def kosular(q):
    """çizginin ülke parçaları [[ülke, baş km, son km]] ve 100 m'de bir örnek noktalar"""
    cum = np.r_[0, np.cumsum(boy(q))]
    if cum[-1] <= 0: return [], None, None
    s = np.linspace(0, cum[-1], max(2, int(cum[-1]/.1)+1)); p = np.c_[np.interp(s, cum, q[:, 0]), np.interp(s, cum, q[:, 1])]
    c = np.zeros(len(p), int); i, j = AGAC.query(shapely.points(p), predicate='intersects'); c[i] = SAHIP[j]
    r = []
    for k, u in enumerate(c):  # su ve sınır boşluğundaki (0) noktalar iki yanına paylaştırılır
        if not u: continue
        if r and r[-1][0] == u: r[-1][2] = s[k]
        else: r.append([int(u), s[k], s[k]])
    if not r: return [], p, s
    r[0][1] = 0; r[-1][2] = s[-1]
    for a, b in zip(r, r[1:]): a[2] = b[1] = (a[2]+b[1])/2
    while len(r) > 1:  # kısa parça komşusuna katılır
        k = min(range(len(r)), key=lambda k: r[k][2]-r[k][1])
        if r[k][2]-r[k][1] >= EN_AZ: break
        if k == 0: r[1][1] = r[0][1]
        elif k == len(r)-1: r[-2][2] = r[-1][2]
        else: r[k-1][2] = r[k][2]
        del r[k]; m = [r[0]]
        for x in r[1:]:
            if x[0] == m[-1][0]: m[-1][2] = x[2]
            else: m.append(x)
        r = m
    k = 1
    while k < len(r)-1:  # sınır boyunca giden yolun komşuya kısa girip çıkması
        if r[k-1][0] == r[k+1][0] and r[k][2]-r[k][1] < ZIKZAK: r[k-1][2] = r[k+1][2]; del r[k:k+2]; k = 1
        else: k += 1
    return r, p, s
def yeri(g, x, y):
    """g: kaba çizgi [boylam, enlem]; (x, y) noktasının çizgideki yeri 0-1 (rota.js bolKenar'ın ölçüsüyle)"""
    u = np.hypot(np.diff(g[:, 0])*np.cos(np.radians(g[1:, 1])), np.diff(g[:, 1])); cum = np.r_[0, np.cumsum(u)]; en = (1e18, 0)
    k = math.cos(math.radians(y))
    for i in range(len(u)):
        ax, ay = (g[i, 0]-x)*k, g[i, 1]-y; dx, dy = (g[i+1, 0]-g[i, 0])*k, g[i+1, 1]-g[i, 1]; d = dx*dx+dy*dy
        t = max(0, min(1, -(ax*dx+ay*dy)/d)) if d else 0; h = math.hypot(ax+t*dx, ay+t*dy)
        if h < en[0]: en = (h, (cum[i]+t*u[i])/cum[-1] if cum[-1] else 0)
    return en[1]
def bol(u0, cizgi, kaba):
    """kenarın ülkesi u0; yanlış ülkede EN_AZ km'den fazlası varsa ([ülke, t, x, y, ülke…], yanlış km)"""
    r, p, s = kosular(cizgi)
    yanlis = sum(b-a for u, a, b in r if u != u0)
    if yanlis <= EN_AZ: return None
    l = [r[0][0]]; son = 0
    for u, a, b in r[1:]:
        x, y = np.interp(a, s, p[:, 0]), np.interp(a, s, p[:, 1])
        t = min(.999, max(son+.001, yeri(kaba, x, y))); son = t
        l += [round(float(t), 4), round(float(x)*100, 2), round(float(y)*100, 2), u]
    return l, yanlis, r

def ana_kaba(e):
    x, y = A['d'][2*e[0]], A['d'][2*e[0]+1]; o = [(x, y)]
    for i in range(0, len(e[5]), 2): x += e[5][i]; y += e[5][i+1]; o.append((x, y))
    o.append((A['d'][2*e[1]], A['d'][2*e[1]+1])); return np.array(o, float)/100
def gercek():
    geo = {}
    for f in glob.glob(VERI+'durak/y-*.json'):
        for k, v in json.load(open(f, encoding='utf-8'))['e'].items():
            if v[0] and k not in geo: geo[k] = np.cumsum(np.array(v[0]).reshape(-1, 2), axis=0)/1e4
    return geo
def karo_kaba(K):
    """karonun kenarları → (ülke, km, kaba çizgi)"""
    d = np.cumsum(np.array(K['d'], float).reshape(-1, 2), axis=0)/1e4; e = K['e']; i = 0
    while i < len(e):
        a, b, km, u, m, n = e[i:i+6]; o = [d[a]]; x, y = d[a]
        for k in range(n): x += e[i+6+2*k]/1e3; y += e[i+7+2*k]/1e3; o.append(np.array((x, y)))
        o.append(d[b]); yield u, km/100, np.array(o); i += 6+2*n
def yaz(f, v): open(f, 'w', encoding='utf-8').write(json.dumps(v, ensure_ascii=False, separators=(',', ':')))

if __name__ == '__main__':
    YAZ = '--yaz' in sys.argv; geo = gercek(); SB = {}; rapor = []; kabadan = 0
    for j, e in enumerate(A['e']):
        if e[4] >= 2 or not e[3]: continue
        k = ana_kaba(e); q = geo.get(str(j))
        if q is None: q = k; kabadan += 1
        elif np.hypot(*(q[0]-k[0])) > np.hypot(*(q[-1]-k[0])): q = q[::-1]
        r = bol(e[3], q, k)
        if r: SB[str(j)] = r[0]; rapor.append((r[1], 'ag', j, e[3], e[2], r[2], k[0].tolist()))
    karo = 0
    for f in sorted(glob.glob(VERI+'yan/*.json')):
        K = json.load(open(f, encoding='utf-8')); sb = {}
        for n, (u, km, k) in enumerate(karo_kaba(K)):
            if not u: continue
            r = bol(u, k, k)
            if r: sb[str(n)] = r[0]; rapor.append((r[1], os.path.basename(f), n, u, km, r[2], k[0].tolist())); karo += 1
        if YAZ and (sb or 'sb' in K):
            K.pop('sb', None)
            if sb: K['sb'] = sb
            yaz(f, K)
    if YAZ:
        A.pop('sb', None)
        if SB: A['sb'] = SB
        yaz(VERI+'ag.json', A)
    rapor.sort(key=lambda r: -r[0])
    print(f'ana ağ: {len(SB)} kenar ({kabadan} kenarın gerçek çizgisi yok), karo: {karo} kenar; yanlış ülkede 5 km üstü: {sum(r[0] > 5 for r in rapor)}')
    with open(f'{W}/sinir-rapor{"-na" if BOLGE else ""}.json', 'w') as f:
        json.dump([dict(km=round(float(r[0]), 1), dosya=r[1], kenar=r[2], ulke=A['u'][r[3]], uzunluk=r[4], parcalar=[[A['u'][u], round(float(a), 1), round(float(b), 1)] for u, a, b in r[5]], bas=[round(float(x), 4) for x in r[6]]) for r in rapor], f)
    for r in rapor[:40]: print(f"{r[0]:6.1f} {r[1]:16} {r[2]:6} {A['u'][r[3]]} {r[4]:6} {[(A['u'][u], round(float(a)), round(float(b))) for u, a, b in r[5]]} {[round(float(x), 2) for x in r[6]]}")
