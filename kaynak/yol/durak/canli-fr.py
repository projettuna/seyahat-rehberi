#!/usr/bin/env python3
"""Fransa'daki halka açık şarj noktalarının numarası ve yeri: veri/yol/sarj-fr/<enlem>_<boylam>.json (1 derecelik kareler). Canlı dosyada yer yazmaz; sayfa istasyonu bu numarayla bulur (kaynak/yol/canli.js).
Kaynak: transport.data.gouv.fr, Base nationale consolidée IRVE statique ve dynamique, Licence Ouverte 2.0.
Biçim: {t: gün, a: [ad], y: [[boylam, enlem, işletmeci sırası, tabela sırası, numaraların ortak başı, "kalan kalan"]]}. İşletmeci ekrana yazılır; tabela yalnız listedeki adla eşlemek içindir. Yalnız en az bir noktası canlı dosyada olan yerler yazılır; o yerin bildirmeyen noktaları da durur, "bilinmiyor" sayılır.
Kaynak düşerse ya da eksik gelirse eski dosyalar kalır.
Kullanım: python3 kaynak/yol/durak/canli-fr.py <depo> [statique.csv dynamique.csv]"""
import collections, csv, io, json, math, os, re, shutil, sys, time, urllib.request
R = sys.argv[1] if len(sys.argv) > 1 else '.'; H = f'{R}/veri/yol/sarj-fr'; KOK = 'https://proxy.transport.data.gouv.fr/resource/'; csv.field_size_limit(10**9)
def al(i, ad):
    if len(sys.argv) > 3: return open(sys.argv[2+i], encoding='utf-8-sig', newline='')
    return io.TextIOWrapper(io.BytesIO(urllib.request.urlopen(urllib.request.Request(KOK+ad, headers={'User-Agent': 'Mozilla/5.0 (compatible; data-check/1.0)'}), timeout=120).read()), encoding='utf-8-sig', newline='')
canli = {r['id_pdc_itinerance'] for r in csv.DictReader(al(1, 'consolidation-nationale-irve-dynamique'))}
assert len(canli) > 80000, f'Fransa canlı dosyası eksik: {len(canli)}'
RI = json.load(open(f'{os.path.dirname(os.path.abspath(__file__))}/resmi-isim.json', encoding='utf-8')); ON = {w.lower() for w in RI['onad']}; SIRKET = re.compile(rf"(?:^|[\s,(/.&])(?:{RI['sirket']})(?=$|[\s,)/.&|-])", re.I)
def isim(a):  # listedeki adla aynı kural (resmi-sarj.py): kod ad sayılmaz, kişi adı gibi duran ad yazılmaz
    a = re.sub(r'\s+', ' ', re.sub(r'https?://\S+|www\.\S+|/{2,}| \| .*', ' ', a or '')).strip(' -–|,;:/*"\''); w = a.lower().split()
    return '' if re.fullmatch(r'(?:[A-Z]{1,4})?[\W\d_]*[A-Z]?', a) or 2 <= len(w) <= 3 and w[0] in ON and not SIRKET.search(a) else a[:70]
dogru = lambda s: s.strip().lower() in ('true', '1'); g = collections.defaultdict(set); say = collections.Counter()
for r in csv.DictReader(al(0, 'consolidation-transport-irve-statique')):
    if r['condition_acces'] != 'Accès libre' or dogru(r['station_deux_roues']) or not dogru(r['consolidated_is_lon_lat_correct']): continue
    x, y, n = float(r['consolidated_longitude']), float(r['consolidated_latitude']), r['id_pdc_itinerance']
    if not (41.2 < y < 51.2 and -5.3 < x < 9.7) or not re.fullmatch(r'[A-Z0-9]{5,40}', n): continue  # denizaşırı topraklar rotada yok
    g[round(x, 5), round(y, 5), isim(r['nom_operateur']), isim(r['nom_enseigne'])].add(n)
K = collections.defaultdict(lambda: ({}, []))
for (x, y, ad, ts), n in sorted(g.items()):
    if not n & canli: say['canlı bilgisi yok'] += 1; continue
    a, l = K[f'{math.floor(y)}_{math.floor(x)}']; n = sorted(n); b = os.path.commonprefix(n) if len(n) > 1 else n[0]; l.append([x, y, a.setdefault(ad, len(a)), a.setdefault(ts, len(a)), b, ' '.join(i[len(b):] for i in n)]); say['yer'] += 1; say['nokta'] += len(n); say['bildirmeyen nokta'] += len(set(n)-canli)
assert say['yer'] > 15000, f'Fransa listesi eksik: {say}'
Y = H+'.yeni'; shutil.rmtree(Y, ignore_errors=True); os.makedirs(Y); t = time.strftime('%Y-%m-%d', time.gmtime())
for k, (a, l) in K.items(): json.dump(dict(t=t, a=list(a), y=l), open(f'{Y}/{k}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
shutil.rmtree(H, ignore_errors=True); os.replace(Y, H); print('Fransa şarj yeri', dict(say), len(K), 'kare')
