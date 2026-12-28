#!/usr/bin/env python3
"""ABD eyaletleri (DC dahil) ve Kanada eyalet/bölgelerinin sınırları → veri/yol/eyalet-sinir.json (Natural Earth 10m, kamu malı).
Sayfa, rota çizgisinin hangi eyaletlerden geçtiğini bununla internetsiz bulur. Kullanım: python3 kaynak/yol/eyalet-sinir.py <depo> <ne_10m_admin_1_states_provinces.geojson>
Gerekir: shapely"""
import json, sys
from shapely.geometry import shape, Polygon
R, NE = sys.argv[1:3]
S = {}
for f in json.load(open(NE, encoding='utf-8'))['features']:
    p = f['properties']
    if p['iso_a2'] not in ('US', 'CA') or p['iso_3166_2'][-1:] == '~': continue
    g = shape(f['geometry']).simplify(.01)
    halka = []
    for q in getattr(g, 'geoms', [g]):
        if q.area < .002: continue  # küçük adacıklar
        halka.append([[round(x, 3), round(y, 3)] for x, y in q.exterior.coords])
    k = p['iso_3166_2']; S[k] = dict(ad='Washington DC' if k == 'US-DC' else p.get('name_en') or p['name'], h=halka)
assert sum(k.startswith('US-') for k in S) == 51 and sum(k.startswith('CA-') for k in S) == 13, sorted(S)
json.dump(S, open(f'{R}/veri/yol/eyalet-sinir.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(S), 'bölge')
