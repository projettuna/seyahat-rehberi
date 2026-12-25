#!/usr/bin/env python3
"""Yoldayız: internetsiz rota ağı (25.12.2026). Natural Earth 10m yolları, ülkeleri ve şehirleri (kamu malı) → veri/yol/ag.json.
Ağ sınırda bölünür: her kenar tek ülkededir, böylece rota hangi ülkede kaç km gittiğini tarayıcıda, internetsiz bilir. Yol tarifi değildir; mesafe yaklaşıktır.
Kullanım: python3 kaynak/yol/ag.py <depo> <Natural Earth klasörü>   (ne_10m_roads, ne_10m_admin_0_countries, ne_10m_populated_places .geojson; github.com/nvkelso/natural-earth-vector)
Gerekir: shapely"""
import collections, json, math, sys
from shapely.geometry import shape, LineString, Point, box
from shapely.strtree import STRtree
from shapely.ops import unary_union
R, NE = sys.argv[1:3]
ULKE = 'AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM TR VA XK'.split()
KUTU = box(-11, 34, 45, 71.5); DIL = 'tr en de fr nl es it ru ar zh ja'.split()
oku = lambda f: json.load(open(f'{NE}/{f}.geojson'))['features']
def km(a, b):
    r = math.radians; x = math.sin(r(b[1]-a[1])/2)**2 + math.cos(r(a[1]))*math.cos(r(b[1]))*math.sin(r(b[0]-a[0])/2)**2
    return 12742*math.asin(math.sqrt(x))
uz = lambda c: sum(km(a, b) for a, b in zip(c, c[1:]))
P = collections.defaultdict(list)
for f in oku('ne_10m_admin_0_countries'):
    p = f['properties']; i = 'XK' if p['ADM0_A3'] == 'KOS' else 'CY' if p['ADM0_A3'] in ('CYN', 'CYP') else p['ISO_A2_EH']
    if i in ULKE: P[i].append(shape(f['geometry']).buffer(0).intersection(KUTU))
P = {i: unary_union(v) for i, v in P.items()}
AD = list(P); T = STRtree([P[i] for i in AD]); GEN = {i: P[i].buffer(.03) for i in AD}
# 1) yolları ülke sınırında böl
par = []
def ekle(g, i, t):
    for q in (g.geoms if hasattr(g, 'geoms') else [g]):
        if q.geom_type == 'LineString' and len(q.coords) > 1: par.append(([(round(x, 4), round(y, 4)) for x, y, *_ in q.coords], i, t))
for f in oku('ne_10m_roads'):
    if not f['geometry']: continue
    g = shape(f['geometry'])
    if not g.intersects(KUTU): continue
    p = f['properties']; ty = p.get('type') or ''
    t = 2 if 'Ferry' in ty else 0 if p.get('expressway') == 1 or ty in ('Major Highway', 'Beltway', 'Bypass') else 1
    for q in (g.geoms if hasattr(g, 'geoms') else [g]):
        if t == 2: ekle(q, '', 2); continue
        kal = q
        for j in T.query(q):
            i = AD[j]
            if q.intersects(P[i]): ekle(q.intersection(P[i]), i, t); kal = kal.difference(P[i])
        # köprü, kıyı çizgisi payı: denizdeki kısa parça en yakın ülkeye yazılır
        for x in (kal.geoms if hasattr(kal, 'geoms') else [kal]):
            if x.geom_type == 'LineString' and not x.is_empty and x.length > 0:
                j = [i for i in AD if GEN[i].intersects(x)]
                if j: ekle(x, min(j, key=lambda i: P[i].distance(x.centroid)), t)
# Natural Earth'te olmayan geçişler (konum: OpenStreetMap değil, ülke şehir noktaları arasında düz çizgi)
par += [([(22.88, 43.99), (22.9486, 44.0047)], 'BG', 0), ([(22.9486, 44.0047), (23.0, 44.03)], 'RO', 0), ([(1.156, 51.095), (1.81, 50.94)], '', 3),
        ([(9.5167, 47.1337), (9.505, 47.135)], 'LI', 1), ([(9.505, 47.135), (9.49, 47.137)], 'CH', 1),
        # Pelješac Köprüsü (2022): Dubrovnik'e Bosna-Hersek'e girmeden; Natural Earth'te eksik iki Romanya yolu (E58–E583, DN1C)
        ([(17.52, 42.95), (17.535, 42.925), (17.55, 42.90), (17.64, 42.85), (17.71, 42.84)], 'HR', 1),
        # Pozantı'da Ankara otoyolu (O-21) ile Tarsus otoyolu arasındaki bir kilometrelik boşluk; Andorra–Barselona yolu (N-260, La Seu d'Urgell–Puigcerdà)
        ([(34.859, 37.452), (34.863, 37.44)], 'TR', 0), ([(-.39, 39.49), (-.37, 39.5)], 'ES', 0), ([(1.44, 42.35), (1.65, 42.37), (1.78, 42.372), (1.923, 42.373)], 'ES', 1),
        # Lushnjë'de Berat yolu ile ana yol arasındaki boşluk; Gramsh–Elbasan yolu
        ([(19.7236, 40.913), (19.67, 40.92)], 'AL', 1), ([(20.1843, 40.8697), (20.12, 41.0), (20.1, 41.11)], 'AL', 1),
        ([(27.59, 47.16), (27.01, 47.21), (26.91, 47.43), (26.66, 47.74)], 'RO', 1), ([(23.58, 47.65), (23.28, 47.75), (22.88, 47.79)], 'RO', 1)]
# 2) düğümler: uçlar, kesişimler ve 3 km içinde başka yola bakan boş uçların o yoldaki izdüşümü
L = [LineString(c) for c, _, _ in par]; TL = STRtree(L); kes = collections.defaultdict(set); ek = []
yv = lambda p: (round(p[0], 4), round(p[1], 4))
uc = collections.Counter(x for c, _, _ in par for x in (c[0], c[-1]))
for k, g in enumerate(L):
    if par[k][2] < 2:
        for m in TL.query(g, predicate='intersects'):
            if m <= k or par[m][2] >= 2: continue
            q = g.intersection(L[m])
            for x in (q.geoms if hasattr(q, 'geoms') else [q]):
                if x.is_empty: continue
                for p in ([x.coords[0]] if x.geom_type == 'Point' else [x.coords[0], x.coords[-1]] if x.geom_type == 'LineString' else []):
                    p = yv(p); kes[k].add(p); kes[m].add(p)
    for p in (par[k][0][0], par[k][0][-1]):
        if uc[p] > 1 and par[k][2] < 2: continue
        r = 25 if par[k][2] >= 2 else 3; pt = Point(p); en = []
        for m in TL.query(pt.buffer(r/50)):
            if m == k or par[m][2] >= 2: continue
            q = yv(L[m].interpolate(L[m].project(pt)).coords[0]); d = km(p, q)
            if d < r: en.append((d, q, m))
        for d, q, m in sorted(en)[:2 if r == 3 else 1]:
            kes[m].add(q)
            if q != p: ek.append(([p, q], par[m][1], 1))
# şehir, kendi ülkesindeki en yakın yolun ona en yakın noktasına bağlanır
SN = {}
denizde = lambda a, b, i: LineString([a, b]).difference(P[i]).length*100 > 5
for f in oku('ne_10m_populated_places'):
    x, y = f['geometry']['coordinates'][:2]; pt = Point(x, y); p = f['properties']
    i = 'XK' if p['ADM0_A3'] == 'KOS' else 'CY' if p['ADM0_A3'] in ('CYN', 'CYP') else p['ISO_A2']
    if i not in P or i == 'VA' or not KUTU.contains(pt): continue
    en = []
    for m in TL.query(pt.buffer(.7)):
        if par[m][2] < 2 and par[m][1] == i: q = yv(L[m].interpolate(L[m].project(pt)).coords[0]); en.append((km((x, y), q), q, m))
    if en and min(en)[0] <= 40:
        d, q, m = min(en); u_ = min((par[m][0][0], par[m][0][-1], *kes[m]), key=lambda z: km(z, q))
        if km(u_, q) < 1.5: q = u_
        else: kes[m].add(q)
        if d > 9:
            # uzak yola bağlanan şehir: arada deniz varsa (Korfu) listeye girmez, karada aradaki parça ikinci sınıf yol olarak kilometreye girer
            if denizde((x, y), q, i): continue
            s = yv((x, y)); ek.append(([s, q], i, 1)); d, q = 0, s
        SN[x, y] = (d, q)
kenar = []
for k, (c, i, t) in enumerate(par):
    g = L[k]; o = sorted({(g.project(Point(p)), p) for p in kes[k]} | {(0, c[0]), (g.length, c[-1])}); v = [(g.project(Point(p)), p) for p in c]
    if c[0] == c[-1]: v = [(0, c[0])] + v[1:-1] + [(g.length, c[-1])]
    for (a, p), (b, q) in zip(o, o[1:]):
        if p != q: kenar.append(([p] + [x for d, x in v if a < d < b and x not in (p, q)] + [q], i, t))
kenar += ek
G = collections.defaultdict(list)
def bag(c, i, t):
    a, b = c[0], c[-1]
    if a == b: return
    e = [a, b, uz(c), i, t, c]; G[a].append(e); G[b].append(e)
for e in kenar: bag(*e)
# 3) şehirler
S = []
for f in oku('ne_10m_populated_places'):
    p = f['properties']; x, y = f['geometry']['coordinates'][:2]
    if not KUTU.contains(Point(x, y)): continue
    # ülke, şehrin kendi kaydından: sınır şehirleri (Basel, Yergöğü) en yakın yola göre komşuya yazılmasın. Vatikan'a araçla gidilmez, Roma yeter
    i = 'XK' if p['ADM0_A3'] == 'KOS' else 'CY' if p['ADM0_A3'] in ('CYN', 'CYP') else p['ISO_A2']
    if i not in P or i == 'VA': continue
    if (x, y) not in SN: continue
    S.append([i, p, (round(x, 2), round(y, 2)), SN[x, y][1], SN[x, y][0]])
sehir = {s[3] for s in S}
# 4) iki komşulu ara düğümleri erit (aynı ülke, aynı tür)
for n in list(G):
    if n in sehir or len(G[n]) != 2: continue
    e, f = G[n]
    if e is f or e[3:5] != f[3:5]: continue
    a, b = [x[0] if x[1] == n else x[1] for x in (e, f)]
    if a == b or a == n or b == n: continue
    c1 = e[5] if e[5][-1] == n else e[5][::-1]; c2 = f[5] if f[5][0] == n else f[5][::-1]
    g = [a, b, e[2]+f[2], e[3], e[4], c1+c2[1:]]
    G[a] = [g if x is e else x for x in G[a]]; G[b] = [g if x is f else x for x in G[b]]; del G[n]
# 5) çıkmazları at, ana parçayı tut
while True:
    o = [n for n in G if len(G[n]) == 1 and n not in sehir]
    if not o: break
    for n in o:
        if not G[n]: del G[n]; continue
        e = G[n][0]; m = e[0] if e[1] == n else e[1]; G[m] = [x for x in G[m] if x is not e]; del G[n]
gor, en = set(), []
for n in G:
    if n in gor: continue
    q, c = [n], []; gor.add(n)
    while q:
        a = q.pop(); c.append(a)
        for e in G[a]:
            for b in e[:2]:
                if b not in gor: gor.add(b); q.append(b)
    if len(c) > len(en): en = c
en = set(en); no = {n: k for k, n in enumerate(sorted(en))}
E = {}
for n in en:
    for e in G[n]:
        k = tuple(sorted((no[e[0]], no[e[1]]))) + (e[3],)
        if k not in E or e[2]*(1+.35*e[4]) < E[k][2]*(1+.35*E[k][4]): E[k] = e
UL = ['']+ULKE; dug = sorted(en); sat = []
for e in sorted(E.values(), key=lambda e: (no[e[0]], no[e[1]])):
    c = [p for p in LineString(e[5]).simplify(.012).coords][1:-1]
    # ara noktalar bir öncekine göre fark, 0,01 derece
    o, d = [round(v*100) for v in e[0]], []
    for p in c: q = [round(v*100) for v in p]; d += [q[0]-o[0], q[1]-o[1]]; o = q
    # Natural Earth sınırı Basel'in doğusunda otoyolu Almanya'da gösterir; yol İsviçre'dedir
    mx, my = (e[0][0]+e[1][0])/2, (e[0][1]+e[1][1])/2
    if e[3] == 'DE' and 7.64 < mx < 7.67 and 47.55 < my < 47.57: e[3] = 'CH'
    sat.append([no[e[0]], no[e[1]], round(e[2], 1) if e[2] < 10 else round(e[2]), UL.index(e[3]), e[4], d])
# en yakın yolu ana ağa bağlı olmayan şehir, ana ağın kendi ülkesindeki en yakın düğümüne bağlanır
for s_ in S:
    if s_[3] not in no:
        o = sorted((km(s_[2], n), n) for n in en if any(e[4] < 2 and e[3] == s_[0] for e in G[n]))
        if o and o[0][0] <= 40 and not denizde(s_[2], o[0][1], s_[0]):
            s_[3], s_[4] = o[0][1], o[0][0]
            if s_[4] > 9:
                # aradaki parça kilometreye girsin
                no[s_[2]] = len(dug); dug.append(s_[2]); sat.append([no[s_[2]], no[s_[3]], round(s_[4]), UL.index(s_[0]), 1, []]); s_[3], s_[4] = s_[2], 0
atla = [s for s in S if s[3] not in no]
S = [s for s in S if s[3] in no]
S.sort(key=lambda s: -s[1]['POP_MAX'])
duz = {'Komatini': 'Komotini', 'Turnovo': 'Veliko Tarnovo', 'Seres': 'Serres'}
TRH = str.maketrans('șțȘȚţŢ', 'ştŞTtT')
sh = [[UL.index(i), no[n], round(d), [(p.get('NAME_'+l.upper()) or p['NAME']).translate(TRH if l == 'tr' else {}) for l in DIL], duz.get(p['NAME'], p['NAME'])] for i, p, _, n, d in S]
json.dump({'u': UL, 'd': [round(v*100) for n in dug for v in n], 'e': sat, 's': sh}, open(f'{R}/veri/yol/ag.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('düğüm', len(dug), 'kenar', len(sat), 'şehir', len(sh), 'ağa bağlanamayan', [s[1]['NAME'] for s in atla], collections.Counter(s[0] for s in S))
