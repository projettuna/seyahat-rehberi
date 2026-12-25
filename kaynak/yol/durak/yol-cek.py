#!/usr/bin/env python3
"""Yoldayız durakları, 2. adım: rota ağının (veri/yol/ag.json) çevresindeki gerçek yolları indirir.
Kaynak: Overture Maps, transportation/segment (OpenStreetMap verisi, ODbL), s3://overturemaps-us-west-2.
Çıktı: <klasör>/ana.npz (otoyol, ana yol, birinci ve ikinci derece yol; ağdan en çok 9 km) ve <klasör>/servis.npz (otoyola ve bağlantı yollarına en çok 600 m uzaktaki servis yolları).
Kullanım: python3 kaynak/yol/durak/yol-cek.py <depo> <klasör> [--servis: yalnız ikinci dosya]     (gerekir: pyarrow, shapely, numpy)"""
import json, sys, time
import numpy as np, shapely
import pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf
R, K = sys.argv[1:3]; S3 = pf.S3FileSystem(region='us-west-2', anonymous=True); F = pc.field; t0 = time.time()
surum = sorted(x.base_name for x in S3.get_file_info(pf.FileSelector('overturemaps-us-west-2/release')))[-1]
D = ds.dataset(f'overturemaps-us-west-2/release/{surum}/theme=transportation/type=segment', filesystem=S3, format='parquet')
A = json.load(open(f'{R}/veri/yol/ag.json'))
def cizgi(e):
    x, y = A['d'][2*e[0]], A['d'][2*e[0]+1]; o = [(x, y)]
    for i in range(0, len(e[5]), 2): x += e[5][i]; y += e[5][i+1]; o.append((x, y))
    o.append((A['d'][2*e[1]], A['d'][2*e[1]+1])); return [(a/100, b/100) for a, b in o]
SINIF = ['motorway', 'trunk', 'primary', 'secondary', 'service']
# boylam derecesi enleme göre daralır: uzaklık, enlemin kosinüsüyle ölçeklenmiş düzlemde ölçülür (60° kuzeyde 1° boylam ≈ yarısı); burada kaba süzgeç yeter
def olcek(g): return shapely.transform(g, lambda c: np.column_stack([c[:, 0]*np.cos(np.radians(c[:, 1])), c[:, 1]]))
def cek(siniflar, yakin, m, ad):
    ag = shapely.STRtree(yakin); kutu = shapely.total_bounds(shapely.multilinestrings(yakin)) if ad == 'ana' else None
    f = F('class').isin(siniflar) & (F('bbox', 'xmin') > -11) & (F('bbox', 'xmin') < 45) & (F('bbox', 'ymin') > 34) & (F('bbox', 'ymin') < 71.5)
    G, C, N, AT = [], [], [], []; top = 0
    for b in D.to_batches(columns=['class', 'subclass', 'access_restrictions', 'connectors', 'geometry'], filter=f, batch_size=50000, batch_readahead=4, fragment_readahead=3):
        if not b.num_rows: continue
        top += b.num_rows; g = shapely.from_wkb(b['geometry'].to_numpy(zero_copy_only=False)); q = np.unique(ag.query(olcek(g), predicate='dwithin', distance=m/111200)[0])
        if not len(q): continue
        b = b.take(q); G.append(g[q]); sn = [SINIF.index(x) for x in b['class'].to_pylist()]; ln = [x == 'link' for x in b['subclass'].to_pylist()]
        o, n, h = [], [], []
        for s, l, ar, bg in zip(sn, ln, b['access_restrictions'].to_pylist(), b['connectors'].to_pylist()):
            yon = 0; yasak = 0  # yon: 1 yalnız çizim yönünde, 2 yalnız ters yönde; yasak: herkese kapalı (inşaat, özel)
            for x in ar or []:
                w = x.get('when') or {}
                if x['access_type'] == 'denied' and not w.get('during') and not w.get('using') and not w.get('recognized') and not w.get('vehicle') and (not w.get('mode') or 'car' in w['mode'] or 'motor_vehicle' in w['mode'] or 'vehicle' in w['mode']):
                    if w.get('heading') == 'backward': yon |= 1
                    elif w.get('heading') == 'forward': yon |= 2
                    else: yasak = 1
            o.append((s, l, 0 if yon == 3 else yon, yasak or yon == 3)); n.append(len(bg)); h += [x['at'] for x in bg]
        C.append(np.array(o, np.int8)); N += n; AT.append(np.array(h))
    G = np.concatenate(G); C = np.concatenate(C); c, ix = shapely.get_coordinates(G, return_index=True)
    np.savez(f'{K}/{ad}.npz', xy=c, bas=np.concatenate([[0], np.cumsum(np.bincount(ix, minlength=len(G)))]), c=C, bn=np.concatenate([[0], np.cumsum(N)]), at=np.concatenate(AT))
    print(ad, 'okunan', top, 'alınan', len(G), f'{time.time()-t0:.0f} sn', flush=True)
json.dump(dict(surum=surum), open(f'{K}/yol.meta.json', 'w'))
if '--servis' not in sys.argv: cek(SINIF[:4], olcek(np.array([shapely.LineString(cizgi(e)) for e in A['e'] if e[4] < 2], object)), 9000, 'ana')
z = np.load(f'{K}/ana.npz'); xy, bas, C = z['xy'], z['bas'], z['c']; q = np.flatnonzero((C[:, 0] == 0) | (C[:, 1] == 1) & (C[:, 0] < 2))
yol = shapely.simplify(olcek(np.array([shapely.LineString(xy[bas[i]:bas[i+1]]) for i in q], object)), 50/111200); del z, xy, bas
cek(['service'], yol, 600, 'servis')
