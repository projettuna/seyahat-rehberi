# Ülke sınırları (kara) -> veri/yol/na/harita.json (biçim veri/yol/harita.json ile aynı: {ülke: [[x, y, dx, dy…] 0,01 derece]}). ulke.pkl (Overture) ana ağla aynı sınırdır.
import json, pickle, shapely
from saha import W, VERI, UK
P = pickle.load(open(W+'/ulke.pkl', 'rb')); o = {}
for u in UK:
    g = shapely.make_valid(shapely.simplify(shapely.union_all(P[u, 'land']), .03))
    for q in shapely.get_parts(g):
        if q.geom_type != 'Polygon' or q.area < .02: continue
        c = (shapely.get_coordinates(q.exterior)*100).round().astype(int); d = c[1:]-c[:-1]
        if len(c) > 3: o.setdefault(u, []).append([*c[0].tolist(), *d[(d != 0).any(1)].ravel().tolist()])
s = json.dumps(o, separators=(',', ':')); open(VERI+'harita.json', 'w').write(s); print('harita', {u: len(v) for u, v in o.items()}, len(s)//1024, 'KB')
