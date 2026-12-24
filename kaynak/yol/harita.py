#!/usr/bin/env python3
"""veri/yol/harita.json: Yoldayız haritasının ülke sınırları (Natural Earth 10m, kamu malı).
Biçim: {ISO: [[x*100, y*100, dx, dy, …], …]}; yalnız ağdaki ülkeler ve çevresi, ~1,5 km sadeleştirilmiş.
Kullanım: python3 kaynak/yol/harita.py <depo> <Natural Earth klasörü>"""
import json, sys
from shapely.geometry import shape, box
R, N = sys.argv[1], sys.argv[2]
KUTU = box(-25, 33, 46, 72)
o = {}; ek = 0
for f in json.load(open(f'{N}/ne_10m_admin_0_countries.geojson'))['features']:
    p = f['properties']; k = p['ISO_A2_EH'] if p['ISO_A2_EH'] != '-99' else ('XK' if p['ADM0_A3'] == 'KOS' else 'KKTC' if p['ADM0_A3'] == 'CYN' else p['ADM0_A3'])
    g = shape(f['geometry'])
    if not g.intersects(KUTU): continue
    g = g.intersection(KUTU).simplify(.015)
    for q in getattr(g, 'geoms', [g]):
        if q.geom_type != 'Polygon' or q.area < .004 and k not in ('MC', 'VA', 'SM', 'LI', 'AD', 'MT'): continue
        c = [(round(x * 100), round(y * 100)) for x, y in q.exterior.coords]; r = list(c[0])
        for a, b in zip(c, c[1:]):
            if a != b: r += [b[0] - a[0], b[1] - a[1]]
        if len(r) > 6: o.setdefault(k, []).append(r)
json.dump(o, open(f'{R}/veri/yol/harita.json', 'w'), separators=(',', ':'))
import gzip, os
b = open(f'{R}/veri/yol/harita.json', 'rb').read(); print(len(o), 'ülke', len(b) // 1024, 'KB, gzip', len(gzip.compress(b)) // 1024)
