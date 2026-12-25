#!/usr/bin/env python3
"""Yoldayız durakları, 1. adım: OpenStreetMap dünya dosyasından (ODbL) yalnız yol duraklarını ayırır, dosya diske inmez.
Kaynak: OpenStreetMap'in AWS Open Data'daki resmî kopyası, s3://osm-pds/planet-latest.osm.pbf (haftalık).
Çıktı: <klasör>/osm.jsonl, her satır {"i": "n123"|"w123", "x": boylam, "y": enlem, "t": etiketler} ve <klasör>/osm.meta.json (dosyanın tarihi).
Alan olarak çizilmiş duraklarda konum, çizginin köşelerinin ortasıdır; ikinci okuma bu köşelerin yerini bulmak içindir.
Kullanım: python3 kaynak/yol/durak/osm-cek.py <klasör>     (yaklaşık 97 GB okur; gerekir: pip install osmium numpy)"""
import array, collections, concurrent.futures as cf, email.utils, json, os, subprocess, sys, time, urllib.request
import numpy as np, osmium
from osmium.filter import TagFilter, IdFilter
K = sys.argv[1]; URL = 'https://osm-pds.s3.amazonaws.com/planet-latest.osm.pbf'; P = 16 << 20
ETIKET = [('amenity', a) for a in ('fuel', 'charging_station', 'parking', 'motorcycle_parking', 'towing', 'vehicle_recovery')] + \
         [('highway', a) for a in ('rest_area', 'services')] + \
         [('shop', a) for a in ('car_repair', 'tyres', 'motorcycle_repair', 'motorcycle', 'car', 'battery', 'towing', 'breakdown_recovery')] + \
         [('office', 'towing'), ('craft', 'towing'), ('service', 'towing'), ('emergency', 'towing'), ('emergency_service', 'towing')]
b = urllib.request.urlopen(urllib.request.Request(URL, method='HEAD'), timeout=60)
BOY, TAG = int(b.headers['Content-Length']), b.headers['ETag']
GUN = time.strftime('%Y-%m-%d', email.utils.parsedate(b.headers['Last-Modified']))

def parca(i):
    for d in range(8):
        try:
            q = urllib.request.Request(URL, headers={'Range': f'bytes={i*P}-{min(BOY, (i+1)*P)-1}', 'If-Match': TAG})
            v = urllib.request.urlopen(q, timeout=90).read()
            if len(v) == min(BOY, (i+1)*P) - i*P: return v
        except Exception as x:
            if d == 7: raise
        time.sleep(2 ** d)
    raise IOError(f'parça {i}')

def yaz(f):
    """Dosyayı parça parça, sırayla f'ye yazar."""
    with cf.ThreadPoolExecutor(8) as h:
        n = -(-BOY // P); s = collections.deque(h.submit(parca, i) for i in range(min(16, n))); i = len(s); t = time.time(); o = 0
        while s:
            f.write(s.popleft().result()); o += 1
            if i < n: s.append(h.submit(parca, i)); i += 1
            if o % 300 == 0: print(f'{o*P/1e9:.0f}/{BOY/1e9:.0f} GB, {time.time()-t:.0f} sn', file=sys.stderr, flush=True)

# osmium okurken Python'ı kilitler; indirme bu yüzden ayrı süreçte
if len(sys.argv) > 2 and sys.argv[2] == 'indir':
    try: yaz(sys.stdout.buffer)
    except BrokenPipeError: os._exit(0)
    sys.exit()

def akis():
    s = subprocess.Popen([sys.executable, os.path.abspath(__file__), K, 'indir'], stdout=subprocess.PIPE)
    return s, osmium.io.File(f'/dev/fd/{s.stdout.fileno()}', 'pbf')

# Alanların köşeleri milyonlarca olduğu için sayı dizilerinde tutulur (Python listesi bellek taşırır)
NW = osmium.osm.NODE | osmium.osm.WAY; TUR = array.array
yol, kose, bas = [], TUR('q'), TUR('q', [0]); s, d = akis(); say = 0
with open(f'{K}/osm.jsonl', 'w', encoding='utf-8') as f:
    for o in osmium.FileProcessor(d, NW).with_filter(TagFilter(*ETIKET)):
        t = json.dumps({x.k: x.v for x in o.tags}, ensure_ascii=False)
        if o.is_node(): say += 1; f.write(f'{{"i": "n{o.id}", "x": {o.lon:.6f}, "y": {o.lat:.6f}, "t": {t}}}\n')
        else: kose.extend(dict.fromkeys(n.ref for n in o.nodes)); bas.append(len(kose)); yol.append((o.id, t))
    assert s.wait() == 0, 'indirme yarım kaldı'
    print('nokta', say, 'alan', len(yol), flush=True)
    kose = np.frombuffer(kose, np.int64); ara = np.unique(kose); no, X, Y = TUR('q'), TUR('d'), TUR('d'); s, d = akis()
    for o in osmium.FileProcessor(d, osmium.osm.NODE).with_filter(IdFilter(ara)): no.append(o.id); X.append(o.lon); Y.append(o.lat)
    s.kill(); no, X, Y = np.frombuffer(no, np.int64), np.frombuffer(X), np.frombuffer(Y); print('köşe', len(ara), 'bulunan', len(no), flush=True)
    assert len(no) > .98*len(ara); sr = np.argsort(no); no, X, Y = no[sr], X[sr], Y[sr]
    for k, (i, t) in enumerate(yol):
        n = kose[bas[k]:bas[k+1]]; j = np.minimum(np.searchsorted(no, n), len(no)-1); j = j[no[j] == n]
        if len(j): f.write(f'{{"i": "w{i}", "x": {X[j].mean():.6f}, "y": {Y[j].mean():.6f}, "t": {t}}}\n')
json.dump(dict(gun=GUN, boy=BOY, url=URL), open(f'{K}/osm.meta.json', 'w'))
print('bitti', GUN)
os._exit(0)
