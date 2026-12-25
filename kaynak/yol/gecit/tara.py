#!/usr/bin/env python3
"""Yoldayız: ağa giren ama kaynak.py'de olmayan mevsimlik kapalı yolları bulur. yan/ yeniden üretilince gecit.py'den sonra koşulur (Col de la Cayolle böyle bulundu).
Kullanım: python3 kaynak/yol/gecit/tara.py <mevsim.json>   Dosya yoksa Overture'dan (OpenStreetMap) bütün Avrupa taranır, ~4 dakika. Çıkanlara elle bakılır, kaynak.py'ye eklenir.
Haritada mevsim kaydı olmayan geçit burada çıkmaz; onlar kaynak.py'deki resmî listelerden okunur."""
import json, sys, os, re, glob, collections, numpy as np, shapely
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'); DOSYA = sys.argv[1]; S = '2026-12-16.0'
def indir():
    import pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf
    f = lambda k: pc.field('bbox', k); O = []; n = 0
    D = ds.dataset(f'overturemaps-us-west-2/release/{S}/theme=transportation/type=segment', filesystem=pf.S3FileSystem(region='us-west-2', anonymous=True), format='parquet')
    suz = (f('xmin') >= -11) & (f('xmin') < 45) & (f('ymin') >= 35) & (f('ymin') < 71.5) & pc.field('class').isin(['trunk', 'primary', 'secondary', 'tertiary', 'unclassified']) & pc.field('access_restrictions').is_valid()
    for b in D.scanner(columns=['class', 'access_restrictions', 'names', 'geometry'], filter=suz, batch_size=65536).to_batches():
        n += b.num_rows
        for i, r in enumerate(b.column('access_restrictions').to_pylist()):
            for q in r:
                d = (q.get('when') or {}).get('during') or ''
                if q.get('access_type') == 'denied' and re.search(r'Jan|Feb|Mar|Apr|Nov|Dec|Oct|week|winter', d) and not re.search(r'\d\d:\d\d', d):
                    O.append((b.column('class')[i].as_py(), d, (b.column('names')[i].as_py() or {}).get('primary'), b.column('geometry')[i].as_py().hex())); break
    json.dump(O, open(DOSYA, 'w')); print(n, 'yol tarandı')
if not os.path.exists(DOSYA): indir()
G = json.load(open(R + '/veri/yol/gecit.json')); M = json.load(open(DOSYA)); L = []; K = []
for f in glob.glob(R + '/veri/yol/yan/*.json'):  # ağın yolları: çizgi, gecit.json'daki anahtar
    J = json.load(open(f)); d = np.cumsum(np.array(J['d']).reshape(-1, 2), 0); e = J['e']; i = 0
    while i < len(e):
        g = e[i + 5]; a, b = d[e[i]], d[e[i + 1]]; q = np.array(e[i + 6:i + 6 + 2 * g], float).reshape(-1, 2) * 10
        L.append(shapely.LineString(np.vstack([a + np.vstack([[0, 0], np.cumsum(q, 0)]) if g else [a], [b]]) / 1e4)); K.append('%d,%d,%d,%d,%d' % (*a, *b, e[i + 2])); i += 6 + 2 * g
T = shapely.STRtree(L); o = collections.defaultdict(list)
for c, w, ad, h in M:
    g = shapely.force_2d(shapely.from_wkb(bytes.fromhex(h))); s = None
    for t in (.15, .5, .85):  # üç noktası da aynı ağ yolunun ~200 m içinde
        p = g.interpolate(t, normalized=True); k = {int(j) for j in T.query(p.buffer(.004)) if L[j].distance(p) < .0022}; s = k if s is None else s & k
    if s and not any(K[j] in G['y'] for j in s): m = g.interpolate(.5, normalized=True); o[ad or '?', w].append((round(m.x, 4), round(m.y, 4), round(g.length * 90, 1), c))
print(len(M), 'mevsimlik parça; ağda olup listede olmayan', len(o))
for k, v in sorted(o.items(), key=lambda z: -sum(x[2] for x in z[1])): print(k, 'yaklaşık km', round(sum(x[2] for x in v), 1), v[0])
