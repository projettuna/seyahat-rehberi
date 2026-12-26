#!/usr/bin/env python3
"""Yoldayız durakları: yeni üretilen listeyi eskisiyle karşılaştırır; bir tür ya da ülke listesi belirgin küçüldüyse (kaynak eksik geldi, biçim değişti) 1 ile çıkar.
Kullanım: python3 kaynak/yol/durak/denetle.py <eski liste.json> <yeni liste.json>"""
import json, sys
E, Y = (json.load(open(f, encoding='utf-8')) for f in sys.argv[1:3]); kotu = []
sayi = lambda L: {**{f'OSM {k}': v for k, v in L['say'].items()}, **{f'Overture {k}': v for k, v in L['osay'].items()}, 'EPDK': L.get('esay', 0), **{f'resmî şarj {k}': v for k, v in L.get('rsay', {}).items()}, 'durak karesi': len(L['d']), 'yol karesi': len(L['y']), 'ek kare': len(L['o']), 'kasaba yolu karesi': len(L.get('n', []))}
e, y = sayi(E), sayi(Y)
for k, v in e.items():
    n = y.get(k, 0); print(f'{k}: {v} → {n}')
    if n < (.75 if v < 100 else .9)*v: kotu.append(f'{k} {v} → {n}')
    if n > 2*v+50: kotu.append(f'{k} {v} → {n} (iki kattan çok)')
for k in ('t', 'ot', 'et', 'rt'):
    if Y.get(k, '') < E.get(k, ''): kotu.append(f'{k} tarihi geri gitti: {E.get(k)} → {Y.get(k)}')
if kotu: print('::error::yeni durak listesi yayınlanmadı: ' + '; '.join(kotu)); sys.exit(1)
