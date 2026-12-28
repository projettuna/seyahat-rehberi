#!/usr/bin/env python3
"""Yoldayız: İzlanda, Faroe, Man, Jersey ve Guernsey'in yolları ve feribotları (25.12.2026). Overture Maps (OpenStreetMap, ODbL) → ham.json'a eklenir.
Yöntem atlantik.py ile aynı: ana yolların hepsi + her iki yerleşim arasındaki en hızlı yol; her yolun hızı ham satırın son değeridir (rota kısa ama yavaş yolu seçmesin).
İzlanda'da kışın bakım yapılmayan yayla yolları (F ile başlayanlar ve YAYLA'dakilerin toprak kısmı) yalnız bir yerleşimin tek yoluysa alınır. Yapımı süren yol alınmaz.
Kullanım: python3 kaynak/yol/ada/kuzey.py <ham.json> <yeni ham.json> <eksik.json>      sonra ada/uret.js, yer-uret.js (OKU.md)
Gerekir: numpy, scipy, shapely, pyarrow; ağ üzerinden okur (~1 dakika). Yeniden koşmak zararsızdır."""
import json, sys
import numpy as np, pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf, shapely
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
from shapely.ops import substring
HAM, YENI, EKSIK = sys.argv[1:4]
SURUM = '2026-12-16.0'
KUTU = {'IS': (-24.8, 63.2, -13.2, 66.7), 'FO': (-7.8, 61.3, -6.1, 62.5), 'IM': (-4.95, 53.98, -4.25, 54.45), 'JE': (-2.3, 49.14, -1.98, 49.3), 'GG': (-2.72, 49.4, -2.48, 49.53)}
SINIF = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street']
# sınıfın o yerdeki yaklaşık hızı (km/sa); hız sınırı biliniyorsa %90'ı üst sınırdır. Manş Adaları'nda genel sınır 40 ve 35 mil, ara yollar tek şeritli ve dar (çoğu 15 mil)
HIZ = {'IS': [85, 85, 82, 75, 50, 40, 25, 12], 'FO': [72, 72, 70, 58, 42, 35, 25, 12], 'IM': [65, 62, 58, 52, 42, 30, 25, 12], 'JE': [45, 42, 40, 37, 32, 25, 20, 10], 'GG': [40, 38, 37, 34, 30, 24, 18, 10]}
TOPRAK = {'IS': 50}; ANA = {'IS': 3, 'FO': 5, 'IM': 4, 'JE': 5, 'GG': 5}  # ANA: sınıfın ilk kaç basamağı bütünüyle alınır (motorway dahil)
YAYLA = {'35', '52', '95', '550', '864', '917', '939'}
# Arabalı hatlar, 25.12.2026'da işletmeci sayfalarından ikinci kez okundu (kaynaklar OKU.md'de): [Overture'daki ad, uçların kabaca yeri (boylam, enlem), tür]; tür 5: işletmeci yalnız küçük aracı, o da gemiyle anlaşılırsa alıyor
HAT = [('Hirtshals - Tórshavn', (9.976, 57.596), (-6.767, 62.008), 2), ('Tórshavn - Seyðisfjörður', (-6.767, 62.008), (-14.004, 65.263), 2),
       ('Douglas - Heysham', (-4.473, 54.147), (-2.914, 54.034), 2), ('Isle of Man - Liverpool', (-4.472, 54.148), (-3.003, 53.412), 2), ('Larne - Isle of Man', (-4.473, 54.147), (-5.797, 54.848), 2), ('Isle of Man - Dublin', (-4.472, 54.148), (-6.196, 53.345), 2),
       ('Portsmouth (UK) - Jersey (GBJ)', (-1.095, 50.811), (-2.117, 49.178), 2), ('Poole (UK) - Jersey (GBJ)', (-1.991, 50.708), (-2.117, 49.178), 2), ('Saint Malo (F)- St. Helier (GBJ)', (-2.026, 48.642), (-2.117, 49.178), 2),
       ('Guernsey (GBG) - Portsmouth (UK)', (-2.53, 49.457), (-1.095, 50.811), 2), ('Poole (UK) – Guernsey (GBG)', (-1.991, 50.708), (-2.529, 49.457), 2), ('Saint Malo (F) - St. Peter Port (GBG)', (-2.529, 49.457), (-2.026, 48.642), 2), ('Guernsey (GBG) - Jersey (GBJ)', (-2.529, 49.457), (-2.117, 49.178), 2),
       ('Suðuroy - Tórshavn', (-6.817, 61.548), (-6.767, 62.008), 2), ('Klaksvík - Kalsoy', (-6.589, 62.23), (-6.664, 62.246), 2), ('Tórshavn - Nólsoy', (-6.767, 62.008), (-6.672, 62.007), 2), ('Gamlarætt - Hestur', (-6.819, 61.962), (-6.883, 61.957), 2),
       ('Hvannasund - Svínoy', (-6.522, 62.298), (-6.367, 62.283), 5), ('Svínoy - Kirkja', (-6.367, 62.283), (-6.314, 62.317), 5), ('Kirkja - Hattarvík', (-6.314, 62.317), (-6.276, 62.327), 5),
       ('Herjólfur', (-20.117, 63.531), (-20.274, 63.444), 2), ('Baldur', (-23.19, 65.53), (-22.726, 65.08), 2), ('Sæfari - Grímseyjarferja', (-18.018, 66.538), (-18.528, 65.973), 2)]
bol = lambda x, y: next((u for u, (a, b, c, d) in KUTU.items() if a < x < c and b < y < d), None)
S = pf.S3FileSystem(region='us-west-2', anonymous=True); f = lambda k: pc.field('bbox', k)
F = None
for a, b, c, d in KUTU.values(): q = (f('xmax') > a) & (f('xmin') < c) & (f('ymax') > b) & (f('ymin') < d); F = q if F is None else F | q
oku = lambda tur, s: ds.dataset(f'overturemaps-us-west-2/release/{SURUM}/{tur}', filesystem=S, format='parquet').to_table(columns=s, filter=F).to_pylist()
TOP = ('unpaved', 'gravel', 'dirt')
toprak = lambda r: any(z['value'] in TOP for z in r['road_surface'] or [])
def hiz(r, u, p, q):  # parçanın p–q arasındaki ortalama hızı; sınır ve kaplama yolun içinde değişebilir (kısa tünel ya da köy bütün yolu yavaşlatmaz)
    ara = lambda z: z.get('between') or (0, 1)
    s = [(*ara(z), z['max_speed']['value'] * (1.609 if z['max_speed']['unit'] == 'mph' else 1)) for z in r['speed_limits'] or [] if z.get('max_speed') and not (z.get('when') or {}).get('vehicle')]
    t = [ara(z) for z in r['road_surface'] or [] if z['value'] in TOP]
    k = sorted({p, q, *(x for z in s + t for x in z[:2] if p < x < q)}); sure = 0
    for a, b in zip(k, k[1:]):
        m = (a + b) / 2; v = min([HIZ[u][SINIF.index(r['class'])]] + [.9 * h for x, y, h in s if x <= m <= y])
        if any(x <= m <= y for x, y in t): v = min(v, TOPRAK.get(u, 25))
        sure += (b - a) / v
    return (q - p) / sure
def kapali(r):  # herkese her zaman kapalı yol (özel, yasak); tek yönlü yol sayılmaz
    return any(a['access_type'] == 'denied' and not (a.get('when') and any(a['when'].values())) and not a.get('between') for a in r['access_restrictions'] or [])
def insaat(r, p, q):  # henüz açılmamış yol (örnek: 60 numaranın Djúpifjörður köprüleri, Vegagerðin'e göre 2028)
    return any('is_under_construction' in z['values'] and max(p, (z.get('between') or (0, 1))[0]) < min(q, (z.get('between') or (0, 1))[1]) - 1e-9 for z in r['road_flags'] or [])
def yayla(r, u):
    k = {q['ref'] for q in r['routes'] or [] if q.get('ref')}; return u == 'IS' and (any(x[0] == 'F' for x in k) or bool(k & YAYLA) and toprak(r))
no, NX, K, SU = {}, [], [], []  # düğüm sırası, yeri, kenarlar (a, b, km, sınıf, çizgi, hız, ülke, yayla), deniz hatları
for r in oku('theme=transportation/type=segment', ['class', 'subtype', 'names', 'routes', 'connectors', 'access_restrictions', 'speed_limits', 'road_surface', 'road_flags', 'geometry']):
    if r['subtype'] == 'water': SU.append(((r['names'] or {}).get('primary'), shapely.from_wkb(r['geometry']), r['connectors'])); continue
    if r['subtype'] != 'road' or r['class'] not in SINIF or kapali(r): continue
    g = shapely.from_wkb(r['geometry']); k = r['connectors']; u = bol(*g.coords[0][:2])
    if not u: continue
    yy = yayla(r, u)
    for p, q in zip(k, k[1:]):
        if q['at'] <= p['at'] or insaat(r, p['at'], q['at']): continue
        v = hiz(r, u, p['at'], q['at'])
        c = [t[:2] for t in substring(g, p['at'], q['at'], normalized=True).coords]; n = []
        for z, t in ((p, c[0]), (q, c[-1])):
            if z['connector_id'] not in no: no[z['connector_id']] = len(NX); NX.append(t)
            n.append(no[z['connector_id']])
        km = sum(np.hypot((s[0] - t[0]) * np.cos(np.radians(s[1])), s[1] - t[1]) * 111.2 for s, t in zip(c, c[1:]))
        if n[0] != n[1]: K.append((*n, km, SINIF.index(r['class']), c, v / 4 if yy else v, u, yy))
N = len(NX); NX = np.array(NX); a = np.array([k[0] for k in K]); b = np.array([k[1] for k in K]); W = np.array([k[2] / k[5] * 50 + 1e-6 for k in K])
UL = [None] * N
for k in K: UL[k[0]] = UL[k[1]] = k[6]
bil = connected_components(coo_matrix((np.ones(len(a)), (a, b)), shape=(N, N)), directed=False)[1]; boy = np.bincount(bil)
uz = lambda x, y, i: np.hypot((NX[i, 0] - x) * np.cos(np.radians(y)), NX[i, 1] - y) * 111.2
# deniz hatları: adı ve iki ucu tutan çizgi, uçlar arası alınır (ara iskele araba almıyorsa atlanır: Flatey)
H = json.load(open(HAM)); AD = {h[0] for h in HAT}
H['hat'] = [h for h in H['hat'] if h['ad'] not in AD]; hat, uc = [], {}
for ad, p, q, t in HAT:
    en = None
    for n, g, c in SU:
        if n != ad: continue
        i, j = (g.project(shapely.Point(z)) for z in (p, q)); m = g.distance(shapely.Point(p)) + g.distance(shapely.Point(q))
        if en is None or m < en[0]: en = (m, g, min(i, j), max(i, j), i > j)
    assert en and en[0] < .03, (ad, en and en[0]); l = list(substring(en[1], en[2], en[3]).coords); l = l[::-1] if en[4] else l; ks = []
    for z in (l[0], l[-1]):  # iskele: aynı limanın (600 m) uçları tek iskeledir
        i = next((i for i, w in uc.items() if np.hypot((w[0] - z[0]) * np.cos(np.radians(z[1])), w[1] - z[1]) * 111.2 < .6), None)
        if i is None: i = f'kuzey-{len(uc)}'; uc[i] = [round(z[0], 7), round(z[1], 7)]
        ks.append(i)
    l[0], l[-1] = uc[ks[0]], uc[ks[1]]; hat.append(dict(ad=ad, t=t, c=ks, at=[0.0, 1.0], g=[[round(x, 4), round(y, 4)] for x, y, *_ in l]))
# yerleşimler ve iskeleler en yakın yola; yol parçası, ülkesinin en büyüğü ya da feribotla gidilen ada olmalı
ANAP = {u: int(np.bincount(bil[[i for i in range(N) if UL[i] == u]]).argmax()) for u in KUTU}; LM = {}; iyi = set(ANAP.values()); buyuk = np.flatnonzero(boy[bil] > 3)
for c, (x, y) in uc.items():
    if not bol(x, y): continue
    d = uz(x, y, buyuk); z = int(d.argmin()); assert d[z] < 1.5, ('iskele yola uzak', c, x, y, d[z]); LM[c] = int(buyuk[z]); iyi.add(int(bil[buyuk[z]]))
hedef = {n: 'iskele' for n in LM.values()}; ii = np.flatnonzero(np.isin(bil, list(iyi)))
YER = [r for r in oku('theme=divisions/type=division', ['names', 'subtype', 'class', 'country', 'population', 'region', 'geometry']) if r['subtype'] == 'locality' and r['country'] in KUTU and (r['names'] or {}).get('primary')]
YOLSUZ = set()
for i, r in enumerate(YER):
    x, y = shapely.from_wkb(r['geometry']).coords[0][:2]
    if bol(x, y) != r['country']: YOLSUZ.add(i); continue
    d = uz(x, y, ii); z = int(d.argmin())
    if d[z] < 3: hedef.setdefault(int(ii[z]), r['names']['primary'])
    else: YOLSUZ.add(i); print('yola uzak yerleşim', r['country'], r['names']['primary'], round(x, 3), round(y, 3), round(float(d[z]), 1))
al = {j for j, k in enumerate(K) if bil[k[0]] in iyi and k[3] < ANA[k[6]] and not k[7]}
en = {}
for j in range(len(K)):
    k = (min(a[j], b[j]), max(a[j], b[j]))
    if k not in en or W[j] < W[en[k]]: en[k] = j
ks = list(en); M = coo_matrix(([W[en[k]] for k in ks], ([k[0] for k in ks], [k[1] for k in ks])), shape=(N, N)).tocsr()
for e in iyi:
    jj = [j for j in al if bil[a[j]] == e]; h = sorted(z for z in hedef if bil[z] == e); n = sorted({int(z) for j in jj for z in (a[j], b[j])})
    if n:  # ana yolların birbirinden kopuk parçaları da bağlanır
        s = {z: i for i, z in enumerate(n)}; c = connected_components(coo_matrix((np.ones(len(jj)), ([s[int(a[j])] for j in jj], [s[int(b[j])] for j in jj])), shape=(len(n), len(n))), directed=False)[1]; h += [n[int(np.flatnonzero(c == q)[0])] for q in set(c)]
    for i in range(0, len(h), 50):
        _, on = dijkstra(M, directed=False, indices=h[i:i + 50], return_predecessors=True)
        for r in on:
            for z in h:
                while r[z] >= 0: al.add(en[min(z, r[z]), max(z, r[z])]); z = int(r[z])
    k0 = K[next(j for j in range(len(K)) if bil[a[j]] == e)]; print(k0[6], 'ana yol', len(jj), 'yerleşim ve iskele', len(h), 'km', round(sum(K[j][2] for j in al if bil[a[j]] == e)), 'yayla yolu', round(sum(K[j][2] for j in al if bil[a[j]] == e and K[j][7])))
B0 = 3_000_000_000  # düğüm numaraları ham.json ve atlantik.py'dekilerle çakışmaz
eski = lambda n: B0 <= int(n) < B0 + 10 ** 9
H['yol'] = [r for r in H['yol'] if not eski(r[0]) and r[3] not in KUTU]; H['nk'] = {k: v for k, v in H['nk'].items() if not eski(k)}
H['liman'] = [l for l in H['liman'] if not eski(l[2]) and not str(l[0]).startswith('kuzey-')]; H['uc'] = {k: v for k, v in H['uc'].items() if not k.startswith('kuzey-')}; H['dogrudan'] = [c for c in H['dogrudan'] if not c.startswith('kuzey-')]
mev = set(H['nk'].values()) | {v[2] for v in H['ky'].values()} | {l[1] for l in H['liman']}; bos = iter(z for z in range(max(H['nk'].values()) - 1, 0, -1) if z not in mev); TB = {e: next(bos) for e in sorted(iyi)}  # en büyük parça numarası Melilla'nındır (uret.js "son")
for j in sorted(al):
    k = K[j]; H['yol'].append([B0 + int(k[0]), B0 + int(k[1]), k[2], k[6], 0 if k[3] < 2 else 1, [[round(x * 100, 2), round(y * 100, 2)] for x, y in k[4]], round(k[5], 1)])  # son değer: km/sa
    for n in k[:2]: H['nk'][str(B0 + int(n))] = TB[int(bil[n])]
H['hat'] += hat; H['uc'].update(uc); H['liman'] += [[c, TB[int(bil[n])], B0 + n] for c, n in LM.items()]; H['dogrudan'] += [c for c in uc if c not in LM]
json.dump(H, open(YENI, 'w'))
# yer listesi: şehir, kasaba, köy ve Man ile İzlanda'nın mezraları; GeoNames'te olanı yer-uret.js eler
E = json.load(open(EKSIK)); o = []
for i, r in enumerate(YER):
    x, y = shapely.from_wkb(r['geometry']).coords[0][:2]; ad = r['names']['primary']
    if i in YOLSUZ or any(e[0] == r['country'] and e[3] == ad and abs(e[4] - x) < .03 and abs(e[5] - y) < .03 for e in E + o): continue
    o.append([r['country'], r['region'], r['class'] or 'hamlet', ad, round(x, 4), round(y, 4), r['population']])
E += sorted(o, key=lambda e: (e[0], e[3], e[4])); open(EKSIK, 'w').write('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False, separators=(',', ':')) for e in E) + '\n]\n'); print('yol', len(al), 'yeni yerleşim', len(o))
