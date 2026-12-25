#!/usr/bin/env python3
"""Finlandiya'daki resmî şarj yerlerinin numarası ve yeri: veri/yol/sarj-fi.json. Sayfa "boş yer var mı" sorusunu bu numarayla sorar (kaynak/yol/canli.js).
Kaynak: Fintraffic / digitraffic.fi, CC BY 4.0. {t: gün, a: [işletmeci adları], y: [[numara, boylam, enlem, ad sırası]]}. Kaynak düşerse eski dosya kalır.
Kullanım: python3 kaynak/yol/durak/canli-fi.py <depo>"""
import gzip, json, os, sys, time, urllib.request
R = sys.argv[1] if len(sys.argv) > 1 else '.'; F = f'{R}/veri/yol/sarj-fi.json'
q = urllib.request.Request('https://afir.digitraffic.fi/api/charging-network/v1/locations?limit=ALL', headers={'Accept-Encoding': 'gzip', 'User-Agent': 'Mozilla/5.0 (compatible; data-check/1.0)'})
with urllib.request.urlopen(q, timeout=90) as r: b = r.read()
j = json.loads(gzip.decompress(b) if b[:2] == b'\x1f\x8b' else b); ad, y = {}, []
for f in j['features']:
    p = f['properties']; x, e = f['geometry']['coordinates'][:2]
    if not (19 < x < 32 and 59 < e < 71): continue
    n = ' '.join((((p.get('operator') or {}).get('details') or {}).get('name') or '').split())[:70]; y.append([p['id'], round(x, 5), round(e, 5), ad.setdefault(n, len(ad))])
assert len(y) > 3000, f'Finlandiya listesi eksik: {len(y)}'
y.sort(); open(F+'.yeni', 'w', encoding='utf-8').write(json.dumps(dict(t=time.strftime('%Y-%m-%d', time.gmtime()), a=list(ad), y=y), ensure_ascii=False, separators=(',', ':'))); os.replace(F+'.yeni', F); print('Finlandiya şarj yeri', len(y))
