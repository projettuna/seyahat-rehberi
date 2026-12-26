# Ülke sınırları (kara) -> veri/yol/na/harita.json (biçim veri/yol/harita.json ile aynı: {ülke: [[x, y, dx, dy…] 0,01 derece]}). ulke.pkl (Overture) ana ağla aynı sınırdır.
import json, os, pickle, shapely, pyarrow.dataset as ds, pyarrow.fs as pf, pyarrow.compute as pc
from shapely.geometry.polygon import orient
from saha import W, VERI, UK
P = pickle.load(open(W+'/ulke.pkl', 'rb')); o = {}
# Büyük Göller karadan düşülür (Overture base/water; sürüm ulke.py ile aynı). Göl içte kalırsa ters yönlü halka olur: sayfa bir ülkenin halkalarını tek yolda çizer, delik açılır.
if not os.path.exists(W+'/goller.pkl'):
    D = ds.dataset('overturemaps-us-west-2/release/2026-12-16.0/theme=base/type=water', filesystem=pf.S3FileSystem(region='us-west-2', anonymous=True), format='parquet')
    f = (pc.field('subtype') == 'lake') & (pc.field('bbox', 'xmin') > -93) & (pc.field('bbox', 'xmax') < -75) & (pc.field('bbox', 'ymin') > 40) & (pc.field('bbox', 'ymax') < 50) & (pc.field('bbox', 'xmax') - pc.field('bbox', 'xmin') > 1.5)
    pickle.dump([shapely.from_wkb(g) for g in D.to_table(columns=['geometry'], filter=f)['geometry'].to_pylist()], open(W+'/goller.pkl', 'wb'))
GOL = shapely.union_all(pickle.load(open(W+'/goller.pkl', 'rb'))); assert GOL.area > 20
for u in UK:
    g = shapely.make_valid(shapely.simplify(shapely.union_all(P[u, 'land']).difference(GOL), .03))
    for q in shapely.get_parts(g):
        if q.geom_type != 'Polygon' or q.area < .02: continue
        q = orient(q, 1.0)
        for h in [q.exterior] + [i for i in q.interiors if shapely.Polygon(i).area >= .02]:
            c = (shapely.get_coordinates(h)*100).round().astype(int); d = c[1:]-c[:-1]
            if len(c) > 3: o.setdefault(u, []).append([*c[0].tolist(), *d[(d != 0).any(1)].ravel().tolist()])
s = json.dumps(o, separators=(',', ':')); open(VERI+'harita.json', 'w').write(s); print('harita', {u: len(v) for u, v in o.items()}, len(s)//1024, 'KB')
