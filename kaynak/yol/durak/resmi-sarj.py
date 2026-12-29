#!/usr/bin/env python3
"""Yoldayız durakları, 6. adım: Almanya, Fransa ve Hollanda'nın resmî şarj listeleri (25.12.2026). overture-bagla.py'den SONRA koşar; yeniden koşulabilir.
DE: Bundesnetzagentur Ladesäulenregister, CC BY 4.0, ad olarak "Bundesnetzagentur.de" istenir (sayfasında yazılı). Dosya adresi her ay değişir, sayfadan bulunur.
FR: transport.data.gouv.fr, Base nationale consolidée IRVE, Licence Ouverte 2.0 (eski base-nationale-irve veri seti 1 Ocak 2027'den sonra yenilenmez).
NL: NDW DOT-NL, CC0 (docs.ndw.nu/algemeen/data-gebruiksvoorwaarden).
SI: NAP SI (b2b.nap.si), CC BY-SA 4.0; şifre YOL_SI_SIFRE ortam değişkeninde. Lisansı ODbL ile karıştırılamaz: yalnız OSM'de olmayan istasyon ayrı kayıt olarak eklenir,
OSM kaydına SI listesinden bilgi yazılmaz.
Yazar: o-*.json içine tür "e" kayıtları; ek.f = "D" | "F" | "N" | "S" (kaynak). liste.json: rt (indirme günü), rsay {D, F, N, S}.
OSM'de aynı istasyon varsa yalnız soket, güç ve ücret bilgisi eklenir. 60 m içindeki kaynağı belirsiz Overture şarj kaydı resmî kayıtla değişir.
Fiyat ve anlık doluluk yazılmaz: internetsiz dosyada bayatlar.
Kullanım: python3 kaynak/yol/durak/resmi-sarj.py <depo> <klasör> [--indir]     (gerekir: numpy, scipy)"""
import collections, csv, difflib, glob, gzip, io, json, math, os, re, sys, time, unicodedata, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
import numpy as np
from scipy.spatial import cKDTree
R, K = sys.argv[1:3]; H = f'{R}/veri/yol/durak'; csv.field_size_limit(10**9)
DE_SAYFA = 'https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/E-Mobilitaet/start.html'
DE_KOK = 'https://data.bundesnetzagentur.de/Bundesnetzagentur/DE/Fachthemen/ElektrizitaetundGas/E-Mobilitaet/Ladesaeulenregister_BNetzA_'
FR = 'https://proxy.transport.data.gouv.fr/resource/consolidation-transport-irve-statique'; NL = 'https://opendata.ndw.nu/charging_point_locations.geojson.gz'
al = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (compatible; data-check/1.0)'}), timeout=300).read()
def si_indir():
    s = os.environ.get('YOL_SI_SIFRE', '').strip()
    if not s: print('YOL_SI_SIFRE yok: Slovenya listesi indirilmedi'); return
    v = urllib.parse.urlencode(dict(grant_type='password', username='hello@verotrip.com', password=s)).encode()
    t = json.load(urllib.request.urlopen(urllib.request.Request('https://b2b.nap.si/uc/user/token', data=v, headers={'Content-Type': 'application/x-www-form-urlencoded'}), timeout=90))['access_token']
    b = urllib.request.urlopen(urllib.request.Request('https://b2b.nap.si/data/b2b.prometej.energyInfrastructureTablePublication', headers={'Authorization': 'bearer ' + t}), timeout=600).read()
    open(f'{K}/si_sarj.xml', 'wb').write(b); print('si_sarj.xml', len(b))
def indir():
    try: de = re.search(r'https://data\.bundesnetzagentur\.de/[^"\s]+Ladesaeulenregister_BNetzA_[\d-]+\.csv', al(DE_SAYFA).decode('utf-8', 'replace'))[0]
    except Exception:  # sayfa açılmıyorsa son 60 günün dosya adı denenir
        for i in range(60):
            de = DE_KOK + time.strftime('%Y-%m-%d', time.gmtime(time.time()-86400*i)) + '.csv'
            try: urllib.request.urlopen(urllib.request.Request(de, method='HEAD'), timeout=20); break
            except Exception: de = None
        assert de, 'Almanya dosyası bulunamadı'
    for ad, u in (('de_sarj.csv', de), ('fr_irve.csv', FR), ('nl_sarj.geojson.gz', NL)): open(f'{K}/{ad}', 'wb').write(al(u)); print(ad, u)
    si_indir()
    open(f'{K}/resmi.gun', 'w').write(time.strftime('%Y-%m-%d'))
if '--indir' in sys.argv: indir()
OZEL = str.maketrans({'ı': 'i', 'ł': 'l', 'ø': 'o', 'đ': 'd', 'ß': 'ss', 'æ': 'ae', 'œ': 'oe', '’': "'"})
def sade(s): return re.sub(r'\s+', ' ', ''.join(c for c in unicodedata.normalize('NFD', (s or '').lower()) if not unicodedata.combining(c)).translate(OZEL)).strip()
duz = lambda s: re.sub(r'\s+', ' ', re.sub(r'https?://\S+|www\.\S+|/{2,}', ' ', s or '')).strip(' -–|,;:/*"\'')
isim = lambda a: '' if re.fullmatch(r'(?:[A-Z]{1,4})?[\W\d_]*[A-Z]?', duz(a)) else duz(a)  # "1435", "GF36" gibi kodlar ad sayılmaz
kis = lambda a: a if len(a) <= 60 else a[:58].rsplit(' ', 1)[0]+'…'
def sayi(s):
    try: return float(str(s).replace(',', '.'))
    except ValueError: return 0
# Almanya listesinde özel kişiler de işletmecidir. Ad yalnız kurum olduğu belliyse yazılır (kurallar resmi-isim.json'da, testle ortak); tek kişilik firma, GbR ve anlaşılmayan ad gizlenir, yerine genel ad yazılır.
RI = json.load(open(f'{os.path.dirname(os.path.abspath(__file__))}/resmi-isim.json', encoding='utf-8')); T_, B_, M_, ON_ = (set(w.lower() for w in RI[k]) for k in ('kelime', 'bas', 'marka', 'onad')); DE_ON = set()
SIRKET = re.compile(rf"(?:^|[\s,(/.&])(?:{RI['sirket']})(?=$|[\s,)/.&|-])", re.I); SAHIS, KAMU, KOK = (re.compile(RI[k], re.I) for k in ('sahis', 'kamu', 'kok')); BASHARF = re.compile(RI['basharf'])
soz = lambda a: [w for w in re.split(r'[\s,/|()&+–:;]+|-(?=\s)', a.lower()) if w and w != '-']
kurum = lambda w, i: w.strip('.') in T_ or i == 0 and w in B_ or bool(KOK.search(w))
onadli = lambda w: any(p in ON_ or p in DE_ON for x in w for p in (x, *x.split('-')))
def temiz(a):  # listede ada yapışmış kişi adı ve adres: "… GmbHHans", "Gemeinde XHans"
    a = re.sub(r'(GmbH)(?=[^\W_]).*', r'\1', re.sub(r',? Inh\b.*', '', a) if SIRKET.search(re.split(r',? Inh\b', a)[0]) else a)
    a = re.sub(r'(\bKG)(?!aA)(?=[^\W_]).*', r'\1', a)
    a = re.sub(r'(\be\.?\s?V\.?)(?=[\s,]).*', r'\1', a)
    return duz(re.sub(r'(?<=[a-zäöüß])[A-ZÄÖÜ][a-zäöüß]+$', '', a) if re.match(r'(?:Gemeinde|Markt)', a) else a).replace(' – ', ' - ')
def kuyruk(a):  # "… GmbH, Ad Soyad": şirket adından sonra gelen kişi silinir
    m = re.match(r'(.*(?:GmbH|\bKG|\bAG|\beG|\bUG|\bSE)\)?)[\s,/|–-]+(.+)$', a); return m[1] if m and onadli(soz(m[2])[:1]) else a
def yazilir(a, f):
    w = soz(a)
    if not w: return False
    if a.lower() in M_: return True
    if f != 'D': return not (2 <= len(w) <= 3 and w[0] in ON_ and not any(kurum(x, i) for i, x in enumerate(w)) and not SIRKET.search(a))
    if SIRKET.search(a): return not (re.search(r'\bohg\b', a, re.I) and onadli(w))  # OHG adı ortakların adı olabilir
    if SAHIS.search(a) or BASHARF.search(a) and not KAMU.search(a): return False
    if KAMU.search(a): return True
    if onadli(w): return False
    k = [kurum(x, i) for i, x in enumerate(w)]
    if any(k): return k[0] or k.index(True) == 1  # "Ad Soyad Elektrotechnik" yazılmaz
    return len(w) == 1 and bool(re.search(r'\d', a) or a.isupper() and len(a) <= 3 or re.search(r'[a-zäöü][A-ZÄÖÜ]{2}|^[a-z]+[A-ZÄÖÜ]', a))
def oku_de():
    t = open(f'{K}/de_sarj.csv', encoding='utf-8-sig', newline='').read(); t = t[t.index('Ladeeinrichtungs-ID;'):]; g = {}
    for r in csv.DictReader(io.StringIO(t), delimiter=';'):
        if r['Status'] != 'In Betrieb': continue
        y, x, b = sayi(r['Breitengrad']), sayi(r['Längengrad']), duz(r['Anzeigename (Karte)'] or r['Betreiber'])
        if not (47 < y < 55.2 and 5.8 < x < 15.1): continue
        q = g.setdefault((round(y, 4), round(x, 4), sade(b)), dict(y=y, x=x, b=b, yer='', s=set(), sk=0, g=0, k=duz(r['Ort']), h=1, m=1)); q['sk'] += int(sayi(r['Anzahl Ladepunkte']))
        for i in range(1, 7):
            for a, w in ((r[f'Steckertypen{i}'], r[f'Nennleistung Stecker{i}']),):
                if 'CCS' in a: q['s'].add('c')
                if 'Typ 2' in a.replace('Typ Combo 2', ''): q['s'].add('t')
                if 'CHAdeMO' in a: q['s'].add('d')
                q['g'] = max([q['g']] + [sayi(z) for z in (w or '').split(';')])
        if not q['g']: q['g'] = sayi(r['Nennleistung Ladeeinrichtung [kW]'])
        if r['Öffnungszeiten'] != '247': q['h'] = 0
        if 'Kunden' not in (r['Informationen zum Parkraum'] or ''): q['m'] = 0
    return list(g.values()), 'D', 'Ladestation'
def tel(t):
    t = re.sub(r'\D', '', (t or '').split(',')[0]); t = re.sub(r'^(?:00)?33', '', t); t = t[1:] if len(t) == 10 and t[0] == '0' else t
    return '+33'+t if len(t) == 9 and t[0] in '1234567' + '9' and not re.search(r'(\d)\1{5}', t) else ''
def oku_fr():
    g = {}; dogru = lambda s: s.strip().lower() in ('true', '1')
    for r in csv.DictReader(open(f'{K}/fr_irve.csv', encoding='utf-8-sig', newline='')):
        if r['condition_acces'] != 'Accès libre' or dogru(r['station_deux_roues']) or not dogru(r['consolidated_is_lon_lat_correct']): continue
        y, x, b = sayi(r['consolidated_latitude']), sayi(r['consolidated_longitude']), isim(r['nom_enseigne']) or isim(r['nom_operateur'])
        if not (41.2 < y < 51.2 and -5.3 < x < 9.7): continue  # denizaşırı topraklar rotada yok
        q = g.setdefault((r['id_station_itinerance'], round(y, 3), round(x, 3)), dict(y=y, x=x, b=b, yer=duz(r['nom_station']), s=set(), sk=0, g=0, k='', h=1, m=1, n=tel(r['telephone_operateur']), u=set(), pd=set()))
        if r['id_pdc_itinerance'] in q['pd']: continue
        q['pd'].add(r['id_pdc_itinerance']); q['sk'] += 1; w = sayi(r['puissance_nominale']); w = w/1000 if w > 1000 else w; q['g'] = max(q['g'], w)
        for a, k in (('prise_type_combo_ccs', 'c'), ('prise_type_2', 't'), ('prise_type_chademo', 'd')):
            if dogru(r[a]): q['s'].add(k)
        if '24/7' not in r['horaires']: q['h'] = 0
        if 'clientèle' not in r['implantation_station']: q['m'] = 0
        q['u'].add(r['gratuit'].strip().lower())
    for q in g.values(): q['u'] = 0 if q['u'] == {'true'} else 1 if q['u'] == {'false'} else None
    return list(g.values()), 'F', 'Borne de recharge'
def oku_nl():
    g = {}
    for f in json.load(gzip.open(f'{K}/nl_sarj.geojson.gz'))['features']:
        p = f['properties']; x, y = f['geometry']['coordinates'][:2]
        if p['country'] != 'NLD' or not (50.7 < y < 53.6 and 3.3 < x < 7.3) or not p['availabilities']: continue
        b = duz(p['operator_name'] or p['suboperator_name'] or p['owner_name'] or ''); q = g.setdefault((round(y, 4), round(x, 4), sade(b)), dict(y=y, x=x, b=b, yer='', s=set(), sk=0, g=0, k='', h=0, m=0))
        for a in p['availabilities']:
            t = a['connector_type']; q['sk'] += a['total'] or 0; q['g'] = max(q['g'], (a['power_max'] or 0)/1000)
            for z, k in (('IEC_62196_T2_COMBO', 'c'), ('IEC_62196_T2', 't'), ('CHADEMO', 'd')):
                if t == z: q['s'].add(k)
    return list(g.values()), 'N', 'Laadpaal'
ad_x = lambda e: e.tag.rsplit('}', 1)[-1]
def alt(e, *yol):  # doğrudan alt öğeler boyunca
    l = [e]
    for n in yol: l = [c for x in l for c in x if ad_x(c) == n]
    return l
hepsi = lambda e, n: [x for x in e.iter() if ad_x(x) == n]
metin = lambda l: next((x.text.strip() for e in l for x in e.iter() if ad_x(x) == 'value' and x.text and x.text.strip()), '')
def oku_si():
    l = []
    for q in hepsi(ET.parse(f'{K}/si_sarj.xml').getroot(), 'energyInfrastructureSite'):
        arac = {x.text for a in alt(q, 'applicableForVehicles') for x in alt(a, 'vehicleType')}
        if arac and arac <= {'bicycle'}: continue
        k = hepsi(q, 'coordinatesForDisplay')
        if not k: continue
        y, x = (sayi(alt(k[0], n)[0].text) for n in ('latitude', 'longitude'))
        if not (45.3 < y < 47 and 13.3 < x < 16.7): continue
        # "Elektro Ljubljana d.d.", "Allego, električne polnilnice, d.o.o." → marka
        b = duz(re.sub(r'(?i)[ ,]+(?:d\.?o\.?o|d\.?d|k\.?d|gmbh|s\.?r\.?l)\.?(?=$|[ ,-]).*', '', metin(alt(q, 'operator', 'legalName'))).split(',')[0])
        nk = hepsi(q, 'refillPoint'); s = set(); g = 0
        for c in (c for n in nk for c in alt(n, 'connector')):
            s.add({'iec62196T2COMBO': 'c', 'iec62196T2': 't', 'chademo': 'd'}.get(''.join(t.text or '' for t in alt(c, 'connectorType')), ''))
            g = max([g] + [sayi(w.text)/1000 for w in alt(c, 'maxPowerAtSocket')])
        saat = [(metin(alt(p, 'periodName')), ''.join(t.text[:5] for t in hepsi(p, 'startTimeOfPeriod')), ''.join(t.text[:5] for t in hepsi(p, 'endTimeOfPeriod'))) for p in hepsi(q, 'validPeriod')]
        h = len({a for a, u, v in saat if u == '00:00' and v in ('23:59', '24:00', '00:00')}) == 7
        l.append(dict(y=y, x=x, b=b, yer='', s=s - {''}, sk=len(nk), g=g, k=duz(metin(hepsi(q, 'city'))), h=int(h), m=0))
    return l, 'S', 'Polnilnica'
listeler = (oku_de(), oku_fr(), oku_nl())
if os.path.exists(f'{K}/si_sarj.xml'): listeler += (oku_si(),)
for q in listeler[0][0]: q['b'] = temiz(q['b'])
for a in {q['b'] for q in listeler[0][0]}:  # kişi adı gibi duran adların ilk sözcüğü ön ad sayılır
    w = soz(a)
    if a.lower() not in M_ and 2 <= len(w) <= 4 and not SIRKET.search(a) and not KAMU.search(a) and not any(kurum(x, i) for i, x in enumerate(w)) and all(re.fullmatch(r"[^\W\d_][^\W\d_'’-]+(?:['’-][^\W\d_]+)*", x) for x in w): DE_ON.update((w[0], *w[0].split('-')))
for q in listeler[0][0]: q['b'] = kuyruk(q['b'])
L = json.load(open(f'{H}/liste.json')); KARE = set(L['d']); kare = lambda y, x: f'{math.floor(y)}_{math.floor(x)}'; Y = []
for l, f, genel in listeler:
    at = collections.Counter()
    for q in l:
        if not q['s'] and q['g'] < 3: at['soketsiz'] += 1; continue
        if kare(q['y'], q['x']) not in KARE: at['yoldan uzak'] += 1; continue
        gizli = not yazilir(q['b'], f); at['adı gizlenen'] += gizli and bool(q['b']); b = genel if gizli else q['b']; hiz = q['g'] >= 50
        yer = q['yer'] if f == 'F' and hiz and not gizli and len(q['yer']) > 3 and not re.fullmatch(r'[\W\dA-Z]*\d[\W\dA-Z]*', q['yer']) else q['k'] if hiz or gizli else ''
        ad = b if not yer else yer if f != 'D' and sade(b) in sade(yer) else f'{b} – {yer}'
        x = dict(f=f)
        if q['s']: x['s'] = ''.join(k for k in 'ctd' if k in q['s'])
        if q['sk']: x['sk'] = q['sk']
        if 1 <= q['g'] <= 1500: x['g'] = round(q['g'])
        if q.get('u') is not None: x['u'] = q['u']
        if q['h']: x['h'] = 1
        if q['m']: x['m'] = 1
        if q.get('n'): x['n'] = q['n']
        Y.append(dict(y=q['y'], x=q['x'], b=q['b'], ad=kis(ad), e=x))
    print(f, len(l), 'istasyon,', sum(q['sk'] for q in l), 'nokta; yazılmayan', dict(at)); assert len(l) > (1000 if f == 'S' else 20000), f'{f} listesi eksik geldi'
# ---------- önceki koşunun izi silinir; OSM ve Overture ile karşılaştırılır ----------
RK = ('s', 'sk', 'g', 'u', 'h', 'm', 'f'); O = []; D = {}; DG = {}  # DG: d dosyasının liste damgası
for k in L['d']:
    d = json.load(open(f'{H}/d-{k}.json', encoding='utf-8')); DG[k] = {'g': d['g']} if 'g' in d else {}; a, b = map(int, k.split('_')); p = f'{H}/o-{k}.json'; o = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else dict(m=[], s=[], e={})
    o['s'] = [s for s in o['s'] if not (len(s) > 4 and 'f' in s[4])]; o['e'] = {i: z for i, z in ((i, {q: w for q, w in z.items() if q not in RK} if 'f' in z else z) for i, z in o['e'].items()) if z}; D[k] = o
    O += [(k, i, 0, d['m'][s[3]] if s[3] >= 0 else '', a+s[2]/1e5, b+s[1]/1e5, s[4] if len(s) > 4 else {}) for i, s in enumerate(d['s']) if s[0] == 'e'] + [(k, i, 1, o['m'][s[3]], a+s[2]/1e5, b+s[1]/1e5, {}) for i, s in enumerate(o['s']) if s[0] == 'e']
ara = lambda l, y, x: np.array([(x(q)*math.cos(math.radians(y(q))), y(q)) for q in l])*111200
KO = cKDTree(ara(O, lambda q: q[4], lambda q: q[5])); P = ara(Y, lambda q: q['y'], lambda q: q['x']); GENEL = set('gmbh ag co kg se sas sarl sa bv b.v the de la le les et und charging charge ladestation ladesaule laadpaal borne bornes recharge station stations public mobility mobilite energie energy ev e'.split())
oz = lambda s: {w for w in re.split(r'[^\w]+', sade(s)) if len(w) > 1 and w not in GENEL}
def benzer(a, b):
    x, y = oz(a), oz(b); return bool(x and y) and (len(x & y)/min(len(x), len(y)) >= .5 or difflib.SequenceMatcher(None, ''.join(sorted(x)), ''.join(sorted(y))).ratio() >= .85)
kul = {}; say = collections.Counter(); sil = collections.defaultdict(set); yeni = collections.defaultdict(list)
ad_ = sorted(((float(np.hypot(*(P[j]-KO.data[i]))), j, i) for j, l in enumerate(KO.query_ball_point(P, 100)) for i in l), key=lambda q: q[0]); esl = {}
for z, j, i in ad_:  # en yakın eşten başlayarak bire bir eşleme
    o, r = O[i], Y[j]
    if o[2]:
        if z <= 60: sil[o[0]].add(o[1])
        continue
    if j in esl or i in kul: continue
    if o[6].get('g', 0) and (o[6]['g'] >= 50) != (r['e'].get('g', 0) >= 50): continue  # hızlı ile yavaş ayrı istasyondur
    if z <= 35 or benzer(r['b'], o[3]) or not o[3]: esl[j] = i; kul[i] = j
for j, r in enumerate(Y):
    if j not in esl: yeni[kare(r['y'], r['x'])].append(r); say[r['e']['f'] + ' yeni'] += 1; continue
    if r['e']['f'] == 'S': say['S OSM\'de var'] += 1; continue  # CC BY-SA bilgisi ODbL kaydına karıştırılmaz
    o = O[esl[j]]; ayni = not o[3] or benzer(r['b'], o[3]); z = {k: v for k, v in r['e'].items() if k in RK and (ayni or k in ('s', 'sk', 'g', 'f') and k not in o[6]) and not (k in ('u', 'h', 'm') and k in o[6])}
    if r['e'].get('n') and ayni and not o[6].get('n'): z['n'] = r['e']['n']
    if set(z) - {'f'}: q = D[o[0]]['e'].setdefault(str(o[1]), {}); q.update({k: v for k, v in z.items() if k != 'n' or 'n' not in q})
    say[r['e']['f'] + ' OSM\'de var'] += 1
for f in glob.glob(f'{H}/o-*.json'): os.remove(f)
kal = []
for k, o in D.items():
    a, b = map(int, k.split('_')); s = [[*s[:3], o['m'][s[3]], *s[4:]] for i, s in enumerate(o['s']) if i not in sil[k]]
    s += [['e', round((r['x']-b)*1e5), round((r['y']-a)*1e5), r['ad'], r['e']] for r in yeni[k]]; s.sort(key=lambda s: (s[0], s[2], s[1], s[3])); m = {}
    for q in s: q[3] = m.setdefault(q[3], len(m))
    if s or o['e']: kal.append(k); json.dump(dict(**DG[k], m=list(m), s=s, e={i: o['e'][i] for i in sorted(o['e'], key=int)}), open(f'{H}/o-{k}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
L['o'] = sorted(kal); L['osay']['e'] = sum(s[0] == 'e' for k in kal for s in json.load(open(f'{H}/o-{k}.json', encoding='utf-8'))['s'])
L['rt'] = open(f'{K}/resmi.gun').read().strip(); L['rsay'] = {f: sum(r['e']['f'] == f and (f != 'S' or j not in esl) for j, r in enumerate(Y)) for f in 'DFNS' if any(r['e']['f'] == f for r in Y)}
json.dump(L, open(f'{H}/liste.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
b = sorted((os.path.getsize(f), f[-14:], len(gzip.compress(open(f, 'rb').read()))) for f in glob.glob(f'{H}/o-*.json')); print(dict(say), 'yerine geçen Overture', sum(map(len, sil.values())), 'MB', round(sum(q[0] for q in b)/1e6, 1), 'en büyükler', b[-4:])
