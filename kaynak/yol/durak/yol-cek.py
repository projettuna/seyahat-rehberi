#!/usr/bin/env python3
"""Yoldayız durakları, 2. adım: rota ağının (veri/yol/ag.json) çevresindeki gerçek yolları indirir.
Kaynak: Overture Maps, transportation/segment (OpenStreetMap verisi, ODbL), s3://overturemaps-us-west-2.
Çıktı: <klasör>/ana.npz (otoyol, ana yol, birinci ve ikinci derece yol; ağdan en çok 9 km) ve <klasör>/servis.npz (otoyola ve bağlantı yollarına en çok 600 m uzaktaki servis yolları).
--yan: kasaba yollarının (veri/yol/yan) çevresi, üçüncü derece yollarla birlikte; bölge bölge yan-<bölge>.npz ve yan-servis-<bölge>.npz (bagla.py --yan okur).
Kullanım: python3 kaynak/yol/durak/yol-cek.py <depo> <klasör> [--servis: yalnız ikinci dosya | --yan]     (gerekir: pyarrow, shapely, numpy)"""
import collections, json, os, sys, time
import numpy as np, shapely
import pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf
R, K = sys.argv[1:3]; S3 = pf.S3FileSystem(region='us-west-2', anonymous=True); F = pc.field; t0 = time.time()
surum = sorted(x.base_name for x in S3.get_file_info(pf.FileSelector('overturemaps-us-west-2/release')))[-1]
D = ds.dataset(f'overturemaps-us-west-2/release/{surum}/theme=transportation/type=segment', filesystem=S3, format='parquet')
NA = os.environ.get('BOLGE') == 'na'  # ABD, Kanada, Meksika (veri/yol/na); K klasörü Avrupa'nınkinden ayrı olmalı
A = json.load(open(f'{R}/veri/yol/{"na/" if NA else ""}ag.json'))
KUTU = (-170, -50, 14, 72) if NA else (-11, 45, 34, 71.5)  # boylam, boylam, enlem, enlem
def cizgi(e):
    x, y = A['d'][2*e[0]], A['d'][2*e[0]+1]; o = [(x, y)]
    for i in range(0, len(e[5]), 2): x += e[5][i]; y += e[5][i+1]; o.append((x, y))
    o.append((A['d'][2*e[1]], A['d'][2*e[1]+1])); return [(a/100, b/100) for a, b in o]
SINIF = ['motorway', 'trunk', 'primary', 'secondary', 'service']
# boylam derecesi enleme göre daralır: uzaklık, enlemin kosinüsüyle ölçeklenmiş düzlemde ölçülür (60° kuzeyde 1° boylam ≈ yarısı); burada kaba süzgeç yeter
def olcek(g): return shapely.transform(g, lambda c: np.column_stack([c[:, 0]*np.cos(np.radians(c[:, 1])), c[:, 1]]))
def cek(siniflar, yakin, m, ad, bol=None):
    """yakin çizgilerine en çok m metre uzaktaki yollar; bol verilirse (her çizginin bölgesi) her bölge ayrı dosyaya yazılır"""
    ag = shapely.STRtree(yakin); bol = np.array(['']*len(yakin) if bol is None else bol); BA = sorted(set(bol.tolist())); bn = np.searchsorted(BA, bol)
    ek = NA and ad == 'yan'  # Meksika kır yolları "unclassified" sınıfındadır (na_ek.py ağa ekler); üçüncü derece gibi sayılır
    f = (F('class').isin(siniflar) | (F('class') == 'unclassified') & (F('bbox', 'ymin') < 32.8) & (F('bbox', 'xmin') > -118) & (F('bbox', 'xmin') < -86) & ek) & (F('bbox', 'xmin') > KUTU[0]) & (F('bbox', 'xmin') < KUTU[1]) & (F('bbox', 'ymin') > KUTU[2]) & (F('bbox', 'ymin') < KUTU[3])
    X = [([], [], [], []) for _ in BA]; top = 0
    for b in D.to_batches(columns=['class', 'subclass', 'access_restrictions', 'connectors', 'geometry'], filter=f, batch_size=50000, batch_readahead=4, fragment_readahead=3):
        if not b.num_rows: continue
        top += b.num_rows; g = shapely.from_wkb(b['geometry'].to_numpy(zero_copy_only=False)); i, j = ag.query(olcek(g), predicate='dwithin', distance=m/111200)
        if not len(i): continue
        ik = np.unique(i.astype(np.int64)*len(BA)+bn[j]); q, qi = np.unique(ik//len(BA), return_inverse=True); bb = ik % len(BA)
        b = b.take(q); g = g[q]; sn = [4 if x == 'unclassified' else SINIF.index(x) for x in b['class'].to_pylist()]; ln = [x == 'link' for x in b['subclass'].to_pylist()]
        o, n, h = [], [], []
        for s, l, ar, bg in zip(sn, ln, b['access_restrictions'].to_pylist(), b['connectors'].to_pylist()):
            yon = 0; yasak = 0  # yon: 1 yalnız çizim yönünde, 2 yalnız ters yönde; yasak: herkese kapalı (inşaat, özel)
            for x in ar or []:
                w = x.get('when') or {}
                if x['access_type'] == 'denied' and not w.get('during') and not w.get('using') and not w.get('recognized') and not w.get('vehicle') and (not w.get('mode') or 'car' in w['mode'] or 'motor_vehicle' in w['mode'] or 'vehicle' in w['mode']):
                    if w.get('heading') == 'backward': yon |= 1
                    elif w.get('heading') == 'forward': yon |= 2
                    else: yasak = 1
            o.append((s, l, 0 if yon == 3 else yon, yasak or yon == 3)); n.append(len(bg)); h.append(np.array([x['at'] for x in bg]))
        o = np.array(o, np.int8); n = np.array(n)
        for k in np.unique(bb):
            z = qi[bb == k]; X[k][0].append(g[z]); X[k][1].append(o[z]); X[k][2].append(n[z]); X[k][3].append(np.concatenate([h[y] for y in z]))
    for k, (G, C, N, AT) in zip(BA, X):
        if G: G, C, N, AT = map(np.concatenate, (G, C, N, AT))
        else: G, C, N, AT = np.array([], object), np.zeros((0, 4), np.int8), np.zeros(0, int), np.zeros(0)
        c, ix = shapely.get_coordinates(G, return_index=True)
        np.savez(f'{K}/{ad}{k and "-"+k}.npz', xy=c, bas=np.concatenate([[0], np.cumsum(np.bincount(ix, minlength=len(G)))]).astype(int), c=C, bn=np.concatenate([[0], np.cumsum(N)]).astype(int), at=AT)
        print(ad, k, 'okunan', top, 'alınan', len(G), f'{time.time()-t0:.0f} sn', flush=True)
def otoyol(ad):
    z = np.load(f'{K}/{ad}.npz'); xy, bas, C = z['xy'], z['bas'], z['c']; q = np.flatnonzero((C[:, 0] == 0) | (C[:, 1] == 1) & (C[:, 0] < 2))
    return shapely.simplify(olcek(np.array([shapely.LineString(xy[bas[i]:bas[i+1]]) for i in q], object)), 50/111200)
if '--yan' in sys.argv:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from yan_oku import kenarlar; SINIF[4:] = ['tertiary', 'service']  # sınıf numarası 4: üçüncü derece; servis yolu ayrı dosyada, bagla.py onu da 4 okur
    g, b = collections.defaultdict(list), []
    for e in kenarlar(R): g[e['bolge']].append(shapely.LineString(e['c']) if len(e['c']) > 1 else shapely.Point(e['c'][0]))
    BO = sorted(g); cek(SINIF[:5], olcek(np.array([x for k in BO for x in g[k]], object)), 700, 'yan', [k for k in BO for _ in g[k]])
    y = [otoyol('yan-'+k) for k in BO]; SINIF[4] = 'service'; cek(['service'], np.concatenate(y), 600, 'yan-servis', [k for k, l in zip(BO, y) for _ in l]); sys.exit()
json.dump(dict(surum=surum), open(f'{K}/yol.meta.json', 'w'))
if '--servis' not in sys.argv: cek(SINIF[:4], olcek(np.array([shapely.LineString(cizgi(e)) for e in A['e'] if e[4] < 2], object)), 9000, 'ana')
cek(['service'], otoyol('ana'), 600, 'servis')
