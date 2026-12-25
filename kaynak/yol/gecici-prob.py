# GEÇİCİ: iki AT kaydının dönemleri ve EIPA adreslerinin denemesi; adres/anahtar yazılmaz. Teslimden önce silinir.
import urllib.parse, os, re, json, subprocess, sys, collections, gzip, time, urllib.request, urllib.error, xml.etree.ElementTree as ET
h = os.environ.get('EIPA_KEY', ''); U = re.findall(r'https?://[^\s"<>,;]+', h); print('EIPA uzunluk', len(h) > 0, 'adres sayısı', len(U), 'satır', len(h.splitlines()))
D = {}
for u in U:
    ev = urllib.parse.urlsplit(u); y = next((a for a in ('dictionary', 'operator', 'pool', 'station', 'point', 'dynamic') if a in u.lower()), '?')
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'charging-fetch/1.0', 'Accept-Encoding': 'gzip'}), timeout=120) as c: b = c.read(); t = (c.status, c.headers.get('content-type'), len(b), {k: v for k, v in c.headers.items() if 'limit' in k.lower() or k.lower() in ('cache-control', 'etag', 'last-modified', 'access-control-allow-origin')})
        b = gzip.decompress(b) if b[:2] == b'\x1f\x8b' else b; j = json.loads(b); D[y] = j; l = j.get('data') if isinstance(j, dict) else j
        print(y, ev.hostname, t, 'ham', len(b), 'üst', list(j)[:8] if isinstance(j, dict) else 'liste', 'kayıt', len(l) if hasattr(l, '__len__') else '-', 'üretim', j.get('generated') if isinstance(j, dict) else '')
    except urllib.error.HTTPError as e: print(y, ev.hostname, 'HTTP', e.code)
    except Exception as e: print(y, ev.hostname, type(e).__name__)
if 'dynamic' in D:
    l = D['dynamic'].get('data', []); print('anlık alanlar', list(l[0]) if l else '', 'dağılım', collections.Counter(json.dumps({k: v for k, v in (q.get('status') or {}).items() if k != 'ts'}, sort_keys=True) for q in l).most_common(6)); ts = sorted(str((q.get('status') or {}).get('ts')) for q in l); print('durum zamanı', ts[:1], ts[len(ts) // 10:][:1], ts[len(ts) // 2:][:1], ts[-1:]); print('fiyatı olan', sum(bool(q.get('prices')) for q in l), 'örnek', json.dumps(next((q for q in l if q.get('prices')), {}), ensure_ascii=False)[:500])

for a in ('pool', 'station', 'point', 'operator'):
    l = (D.get(a) or {}).get('data', []); print(a, len(l), 'alanlar', list(l[0]) if l else ''); 
P = {q['id']: q for q in (D.get('point') or {}).get('data', []) if 'id' in q}; S = {q['id']: q for q in (D.get('station') or {}).get('data', []) if 'id' in q}; K = {q['id']: q for q in (D.get('pool') or {}).get('data', []) if 'id' in q}
print('istasyon türü', collections.Counter(str(q.get('type')) for q in S.values())); dy = [q.get('point_id') for q in (D.get('dynamic') or {}).get('data', [])]; print('anlık kaydın noktası listede', sum(i in P for i in dy), '/', len(dy), 'nokta', len(P))
def yer(q): return (q.get('latitude'), q.get('longitude'))
print('konum PL dışında', sum(not (q.get('latitude') and 48.9 < float(q['latitude']) < 54.95 and 14 < float(q['longitude']) < 24.2) for q in K.values()), '/', len(K)); print('örnek istasyon', json.dumps({k: v for k, v in next(iter(S.values()), {}).items() if k in ('id', 'type', 'latitude', 'longitude', 'location', 'payment_methods')}, ensure_ascii=False)[:400])
