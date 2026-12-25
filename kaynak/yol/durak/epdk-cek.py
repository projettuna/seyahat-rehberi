#!/usr/bin/env python3
"""Yoldayız durakları: Türkiye'nin şarj istasyonları, EPDK'nın halka açık web servisinden (epdk.gov.tr > Web Servisler > Enerji Dönüşüm Piyasası).
Servis bütün listeyi tek cevapta verir ve art arda isteği 429 ile çevirir: günde TEK istek. Yazılı kullanım şartı yok (25.12.2026'da bakıldı); kaynak adı ve tarih sayfada yazılır.
Çıktı: <klasör>/epdk.json, <klasör>/epdk.meta.json. Sonra overture-bagla.py koşar.
Kullanım: python3 kaynak/yol/durak/epdk-cek.py <klasör>"""
import gzip, json, sys, time, urllib.request
K = sys.argv[1]
q = urllib.request.Request('https://apigateway.epdk.gov.tr/sarjIstasyonlari', data=b'{}', method='GET', headers={'Content-Type': 'application/json', 'Accept': 'application/json', 'Accept-Encoding': 'gzip', 'User-Agent': 'Mozilla/5.0 (compatible; data-check/1.0)'})
v = urllib.request.urlopen(q, timeout=120).read(); v = gzip.decompress(v) if v[:2] == b'\x1f\x8b' else v; j = json.loads(v)
assert j.get('statusCode') == 200 and len(j['data']) > 10000, 'liste eksik geldi'
open(f'{K}/epdk.json', 'wb').write(v); json.dump(dict(gun=time.strftime('%Y-%m-%d')), open(f'{K}/epdk.meta.json', 'w')); print('EPDK istasyon', len(j['data']))
