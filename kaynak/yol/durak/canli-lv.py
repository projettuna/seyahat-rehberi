#!/usr/bin/env python3
"""Letonya'daki resmî şarj yerlerinin numarası ve yeri: veri/yol/sarj-lv.json. Canlı dosyada yer yazmaz; sayfa istasyonu bu numarayla bulur (kaynak/yol/canli.js).
Kaynak: transportdata.gov.lv, veri seti 342436 (Eco-Movement), CC0. {t: gün, a: [işletmeci adları], y: [[numara, boylam, enlem, ad sırası]]}. Kaynak düşerse eski dosya kalır.
Anahtar: YOL_LV_SARJ_YER_KEY (GitHub gizli değeri).   Kullanım: python3 kaynak/yol/durak/canli-lv.py <depo> [hazır.xml]"""
import json, os, sys, time, urllib.request
import xml.etree.ElementTree as E
R = sys.argv[1] if len(sys.argv) > 1 else '.'; F = f'{R}/veri/yol/sarj-lv.json'; K = 'https://www.transportdata.gov.lv/api/v1/'
al = lambda yol, v=None: urllib.request.urlopen(urllib.request.Request(K+yol, headers={'x-api-key': os.environ['YOL_LV_SARJ_YER_KEY'], 'Content-Type': 'application/json'}, data=v), timeout=60).read()
b = open(sys.argv[2], 'rb').read() if len(sys.argv) > 2 else al('get/file/download-file', json.dumps({'file_id': json.loads(al('metadata/file/info'))['files'][0]['file_id']}).encode())
ad, y = {}, []; tum = lambda e, a: [q for q in e.iter() if q.tag.endswith('}'+a)]
for s in tum(E.fromstring(b), 'energyInfrastructureSite'):
    x, e = float(tum(s, 'longitude')[0].text), float(tum(s, 'latitude')[0].text); o = [v.text for q in tum(s, 'operator')[:1] for v in tum(q, 'value')[:1]]
    if not (20.5 < x < 28.5 and 55.5 < e < 58.3): continue
    n = ' '.join((o[0] if o and o[0] else '').split())[:70]; y.append([s.get('id'), round(x, 5), round(e, 5), ad.setdefault(n, len(ad))])
assert len(y) > 400, f'Letonya listesi eksik: {len(y)}'
y.sort(); open(F+'.yeni', 'w', encoding='utf-8').write(json.dumps(dict(t=time.strftime('%Y-%m-%d', time.gmtime()), a=list(ad), y=y), ensure_ascii=False, separators=(',', ':'))); os.replace(F+'.yeni', F); print('Letonya şarj yeri', len(y))
