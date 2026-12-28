#!/usr/bin/env python3
"""Yoldayız durakları, 3. adım: durakları rota ağına, gidiş yönüyle bağlar ve sayfanın okuduğu dosyaları yazar.
1) Ağın her kenarı (kaba Natural Earth çizgisi) iki yönde ayrı ayrı gerçek yola oturtulur: çevredeki yollarda en kısa yol; otoyol ucuz, çizgiden uzaklaşan yol pahalıdır.
2) Otoyoldaki durağa yalnız servis ve bağlantı yolundan ulaşılıyorsa "otoyol üstünde" denir; hangi yönün şeridinden girildiği bu yollardan okunur.
   Öteki yollarda durak, yolun hangi yanında olduğuna göre gidiş yönünün ya da karşı yönün tarafındadır (soldan akan ülkelerde tersi).
3) Yazar: veri/yol/durak/d-<enlem>_<boylam>.json (1 derecelik kare, duraklar) ve y-<enlem>_<boylam>.json (2 derecelik kare, ağ kenarlarının yolu ve üstündeki duraklar), liste.json.
Bundan sonra overture-cek.py ve overture-bagla.py yeniden koşar (o-*.json dosyaları burada silinir).
4) --yan: aynı işi kasaba yolları (veri/yol/yan) için yapar: n-<kare>.json (kare adı yan dosyasınınki; ana.json'unki 2 derecelik a<enlem>_<boylam>). Yukarıdaki dosyalardan sonra koşar,
   durakları d-*.json'daki sırasıyla gösterir; adsız otoparklar d-*.json'da yoksa n dosyasının kendi listesine (s) yazılır. Bölge bölge çalışır, bellek taşmaz.
Kullanım: python3 kaynak/yol/durak/bagla.py <depo> <klasör> [--yeni | --yan]     (önce osm-cek.py ve yol-cek.py, --yan için yol-cek.py --yan; gerekir: numpy, scipy, shapely)"""
import collections, glob, heapq, json, math, multiprocessing, os, re, sys, time
import numpy as np, shapely
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
# işçiler ana sürecin genel tablolarını (A, Y, DU...) kopyalanmış olarak görür. Python 3.14 Linux'ta varsayılan yöntemi forkserver yaptı: işçide o tablolar yok (26.12 koşusu bununla düştü)
mp = multiprocessing.get_context('fork')
R, K = sys.argv[1:3]; t0 = time.time(); NA = os.environ.get('BOLGE') == 'na'; V = f'{R}/veri/yol/' + ('na/' if NA else ''); H = V + 'durak'; YAN = '--yan' in sys.argv and sys.argv[sys.argv.index('--yan')+1:][:1]  # [bölge] | [] | False
ISCI = 2 if NA else 4  # Kuzey Amerika verisi 4 işçiyle belleğe sığmaz
de = lambda *a: print(f'{time.time()-t0:4.0f} sn', *a, flush=True)
A = json.load(open(V + 'ag.json')); SOL = {'GB', 'IE', 'MT', 'CY'}
M = 111200.0  # 1 derece enlem, metre
# ağda henüz yolu olmayan adalar da yazılır (enlem, enlem, boylam, boylam): Kıbrıs, Yunan adaları, Balear, Korsika ve Sardinya, Sicilya ve Malta, Kanarya, Madeira, Azor, Gotland, Åland, Saaremaa, Bornholm, İskoç adaları ve Man
ADALAR = ((34, 36, 32, 35), (34, 41, 19, 29), (38, 41, 1, 5), (38, 44, 8, 10), (35, 39, 11, 16), (27, 30, -19, -13), (32, 34, -18, -16), (36, 40, -32, -24), (56, 59, 16, 20), (59, 61, 19, 22), (57, 60, 21, 24), (54, 56, 14, 16), (54, 61, -8, 0))

if YAN == []:  # bölgeler ayrı süreçlerde, sonra dosyalar
    for f in glob.glob(f'{K}/n-*.pkl'): os.remove(f)
    for f in sorted(glob.glob(f'{K}/yan-servis-*.npz')): __import__('subprocess').run([sys.executable, __file__, R, K, '--yan', os.path.basename(f)[11:-4]], check=True)
    import pickle; GUN = json.load(open(sorted(glob.glob(f'{H}/d-*.json'))[0], encoding='utf-8')).get('g'); N = collections.defaultdict(lambda: dict(k={}, s=[], sn={}, e={}))
    for f in sorted(glob.glob(f'{K}/n-*.pkl')):
        for ad, i, v, u, dr in pickle.load(open(f, 'rb')):
            n = N[ad]; e = [v, u]
            for w in dr:
                o = []
                for ref, h, kod in w or []:
                    if ref[0] == 'z':  # d-*.json'da olmayan otopark
                        if ref not in n['sn']: n['sn'][ref] = len(n['s']); n['s'].append(['p', ref[1], ref[2], -1] + ([dict(ref[3])] if ref[3] else []))
                        o += [-1, n['sn'][ref], h, kod]
                    else: o += [n['k'].setdefault(ref[0], len(n['k'])), ref[1], h, kod]
                e.append(0 if w is None else o)
            n['e'][i] = e
    for f in glob.glob(f'{H}/n-*.json'): os.remove(f)
    for ad, n in N.items(): open(f'{H}/n-{ad}.json', 'w', encoding='utf-8').write(json.dumps(dict(**({'g': GUN} if GUN else {}), k=list(n['k']), s=n['s'], e=n['e']), ensure_ascii=False, separators=(',', ':')))
    L = json.load(open(f'{H}/liste.json')); L['n'] = sorted(N); open(f'{H}/liste.json', 'w', encoding='utf-8').write(json.dumps(L, ensure_ascii=False, separators=(',', ':')))
    b = [os.path.getsize(f) for f in glob.glob(f'{H}/n-*.json')]; de('kasaba yolu dosyası', len(b), 'toplam MB', round(sum(b)/1e6, 1), 'en büyük KB', max(b)//1024); sys.exit()

# ---------- yollar: bağlantı noktalarında bölünmüş parçalar ----------
def yollar(ad):
    z = np.load(f'{K}/{ad}.npz'); xy, bas, c, bn, at = z['xy'], z['bas'], z['c'], z['bn'], z['at']
    d = np.diff(xy, axis=0); k = np.cos(np.radians(xy[:-1, 1])); u = np.hypot(d[:, 0]*k, d[:, 1])*M; u[bas[1:-1]-1] = 0
    cum = np.concatenate([[0], np.cumsum(u)]); s = np.repeat(np.arange(len(c)), np.diff(bn)); L = cum[bas[1:]-1]-cum[bas[:-1]]
    h = cum[bas[s]] + at*L[s]; i = np.searchsorted(cum, h); i = np.clip(i, bas[s], bas[s+1]-1); j = np.maximum(i-1, bas[s]); v = np.where(np.abs(cum[j]-h) < np.abs(cum[i]-h), j, i)
    ay = (s[1:] == s[:-1]) & (v[1:] > v[:-1]); a, b, q = v[:-1][ay], v[1:][ay], s[:-1][ay]
    return dict(xy=xy, a=a, b=b, len=cum[b]-cum[a], s=c[q, 0], l=c[q, 1], y=c[q, 2], x=c[q, 3])
Y = yollar(f'yan-{YAN[0]}' if YAN else 'ana'); W = yollar(f'yan-servis-{YAN[0]}' if YAN else 'servis'); de('ana yol parçası', len(Y['a']), 'servis yolu parçası', len(W['a']))
def anahtar(p): p = np.round(p*1e7).astype(np.int64); return p[:, 0]*4000000000 + p[:, 1]
uc = np.concatenate([anahtar(Y['xy'][Y[k]]) for k in 'ab'] + [anahtar(W['xy'][W[k]]) for k in 'ab'])
hep, no = np.unique(uc, return_inverse=True); n = len(Y['a']); m = len(W['a'])
Y['u'], Y['v'], W['u'], W['v'] = no[:n], no[n:2*n], no[2*n:2*n+m], no[2*n+m:]
orta = (Y['xy'][Y['a']] + Y['xy'][Y['b']])/2
if YAN:  # kasaba yolu bilinen bir yoldur, çizgisi ~600 m doğrudur: dar koridorda aranır, kıvrımlı yolda uçların ortası yetmez
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from yan_oku import kenarlar
    KE = [e for e in kenarlar(R) if e['bolge'] == YAN[0]]; A['e'] = [[None, e['c'], e['km'], e['u'], 1] for e in KE]; orta = Y['xy'][(Y['a']+Y['b'])//2]
DX = np.empty(len(hep)); DY = np.empty(len(hep)); DX[Y['u']], DY[Y['u']] = Y['xy'][Y['a']].T; DX[Y['v']], DY[Y['v']] = Y['xy'][Y['b']].T
CEZA = np.array([1, 1.08, 1.3, 1.7])[np.minimum(Y['s'], 3)]*np.where(Y['l'] == 1, 1.05, 1)
AG = shapely.STRtree(shapely.points(orta))

# ---------- 1) kenarı gerçek yola oturt ----------
def cizgi(e):
    if e[0] is None: return np.array(e[1])
    x, y = A['d'][2*e[0]], A['d'][2*e[0]+1]; o = [(x, y)]
    for i in range(0, len(e[5]), 2): x += e[5][i]; y += e[5][i+1]; o.append((x, y))
    o.append((A['d'][2*e[1]], A['d'][2*e[1]+1])); return np.array(o)/100
def duzlem(p, k): return np.column_stack([p[:, 0]*k*M, p[:, 1]*M])
def oturt(j, D, uc=120):
    e = A['e'][j]; c = cizgi(e); k = math.cos(math.radians(c[:, 1].mean())); g = shapely.LineString(c); kutu = shapely.box(c[:, 0].min()-D/M/k, c[:, 1].min()-D/M, c[:, 0].max()+D/M/k, c[:, 1].max()+D/M)
    q = AG.query(kutu); q = q[Y['x'][q] == 0]
    if not len(q): return None
    G = shapely.LineString(duzlem(c, k)); uz = shapely.distance(shapely.points(duzlem(orta[q], k)), G); q, uz = q[uz < D], uz[uz < D]
    if not len(q): return None
    w = Y['len'][q]*CEZA[q]*(1+(uz/(D/2.4))**2)+.1; il, ge = Y['y'][q] != 2, Y['y'][q] != 1
    dug, z = np.unique(np.concatenate([Y['u'][q], Y['v'][q]]), return_inverse=True); u, v = z[:len(q)], z[len(q):]; N = len(dug)
    P = duzlem(np.column_stack([DX[dug], DY[dug]]), k); U = duzlem(c[[0, -1]], k); r = []; o = []
    for p in U:
        d = np.hypot(*(P-p).T); i = np.flatnonzero(d < (max(uc, d.min()+30) if YAN else max(min(4000, 400+e[2]*350), d.min()+300))); r.append((i, d[i]*3))
    for yon in (0, 1):
        s, t = (0, 1) if yon == 0 else (1, 0)
        ka = np.concatenate([u[il], v[ge], np.full(len(r[s][0]), N), r[t][0]]); va = np.concatenate([v[il], u[ge], r[s][0], np.full(len(r[t][0]), N+1)])
        ag = np.concatenate([w[il], w[ge], r[s][1]+.1, r[t][1]+.1]); pr = np.concatenate([q[il], -q[ge]-1, np.zeros(len(r[s][0])+len(r[t][0]), int)])
        sr = np.lexsort((ag, va, ka)); ka, va, ag, pr = ka[sr], va[sr], ag[sr], pr[sr]; ilk = np.concatenate([[True], (ka[1:] != ka[:-1]) | (va[1:] != va[:-1])]); ka, va, ag, pr = ka[ilk], va[ilk], ag[ilk], pr[ilk]
        ds, on = dijkstra(csr_matrix((ag, (ka, va)), shape=(N+2, N+2)), indices=N, return_predecessors=True)
        if not np.isfinite(ds[N+1]): o.append(None); continue
        yol = [N+1]
        while yol[-1] != N: yol.append(on[yol[-1]])
        yol = yol[::-1]; key = ka.astype(np.int64)*(N+2)+va; ar = [int(pr[np.searchsorted(key, int(a)*(N+2)+int(b))]) for a, b in zip(yol[1:-2], yol[2:-1])]; o.append(ar)
    return o
def nokta(ar):
    """Parça dizisi (x ≥ 0 çizim yönünde, −x−1 ters) → köşeler ve her köşe aralığının parça numarası"""
    p, f = [], []
    for x in ar:
        i = x if x >= 0 else -x-1; g = Y['xy'][Y['a'][i]:Y['b'][i]+1]; g = g if x >= 0 else g[::-1]
        if p: g = g[1:]
        p.append(g); f += [i]*(len(g) if len(p) > 1 else len(g)-1)
    return np.concatenate(p), np.array(f)
def is_(j):
    e = A['e'][j]
    if e[4] >= 2: return j, None, None
    en = None
    if YAN: ALT, UST, DD = min(.97*e[2]-.15, e[2]-.05), 1.03*e[2]+.15, (700, 1500, 4000)
    for D, oran in [(D, 0) for D in DD] if YAN else ((6000, 1.5), (14000, 1.5), (30000, 2.2)):
        o = oturt(j, D)
        if o is None: continue
        r = []
        for ar in o:
            km = sum(Y['len'][x if x >= 0 else -x-1] for x in ar)/1000 if ar else 0; r.append(ar if ar and (ALT <= km <= UST if YAN else e[2] < 8 or .6*e[2] < km < oran*e[2]+3) else None)
        if en is None or sum(x is not None for x in r) > sum(x is not None for x in en): en = r
        if all(x is not None for x in r): break
    if YAN and (en is None or None in en):
        # bir yönü (ya da hiçbiri) bilinen uzunlukta bulunmadı: öbür şerit kavşakta uzaktan ayrılabilir, uçlar 600 m'ye ve uzunluk biraz geniş tutulur
        for D, uc, alt, ust in ((700, 250, .95*e[2]-.3, 1.05*e[2]+.3), (700, 600, .95*e[2]-.3, 1.05*e[2]+.3), *((D, 600, .85*e[2]-1, 1.15*e[2]+1.5) for D in (700, 1500, 4000))):
            r = []
            for ar in oturt(j, D, uc) or (None, None):
                km = sum(Y['len'][x if x >= 0 else -x-1] for x in ar)/1000 if ar else 0; r.append(ar if ar and alt <= km <= ust else None)
            en = [a or b for a, b in zip(en or (None, None), r)]
            if None not in en: break
    return (j, *(en or (None, None)))

# ---------- duraklar ----------
B = lambda s: re.sub(r'\s+', ' ', s or '').strip()
def isim(*aday):
    """İlk dolu ad; ad yerine web adresi yazılmışsa sıradaki ad, hiçbiri yoksa adresin yalın hâli"""
    aday = [a for a in aday if a]; WEB = r'\S*://\S*|\bwww\.\S+'
    for a in aday:
        if not re.search(WEB, a, re.I): return a
        y = B(re.sub(WEB, ' ', a, flags=re.I)).strip(' -–|,;:/()')
        if y: return y
    return re.sub(r'^.*?://|^www\.', '', re.sub(r'^.*?://', '', aday[0]), flags=re.I).split('/')[0] if aday else ''
KAPALI = {'private', 'permit', 'no', 'employees', 'residents', 'customers', 'delivery', 'military', 'staff', 'permissive;private'}
SOKET = (('type2_combo', 'c'), ('type2_cable', 't'), ('type2', 't'), ('chademo', 'd'), ('tesla_supercharger', 's'), ('nacs', 's'))
def kw(v):
    m_ = re.match(r'\s*(\d+(?:[.,]\d+)?)\s*(k?)\s*(?:w|va)?', v or '', re.I); return 0 if not m_ else float(m_[1].replace(',', '.'))/(1 if m_[2] else 1000 if float(m_[1].replace(',', '.')) > 1500 else 1)
def tel(t):
    v = B(t.get('phone') or t.get('contact:phone') or t.get('mobile') or t.get('contact:mobile')).split(';')[0].strip(); return v if re.fullmatch(r'\+?[\d ()./-]{5,24}', v) else ''
MARKA = json.load(open(os.path.dirname(os.path.abspath(__file__))+'/marka.json', encoding='utf-8')); MK = {**{k.lower(): k for k in MARKA['liste']}, **MARKA['yazim']}
def sv(t, *a): return any(t.get('service:vehicle:'+x) in ('yes', 'only') for x in a)
def durak(o):
    """OSM kaydı → [tür, ad, {ek bilgi}] ya da None. Türler: f yakıt, e şarj, p otopark, s servis, l lastikçi, c çekici, d dinlenme tesisi"""
    t = o['t']; a, h, s = t.get('amenity'), t.get('highway'), t.get('shop'); er = t.get('access')
    if any(k in t for k in ('disused', 'abandoned')) and t.get('disused') != 'no' or t.get('opening_hours') in ('closed', 'off') or t.get('operational_status') in ('closed', 'broken', 'out_of_order'): return None
    ad, marka, isl = B(t.get('name')), B(t.get('brand')), B(t.get('operator')); x = {}
    if t.get('opening_hours') == '24/7': x['h'] = 1
    if a == 'fuel':
        if er in KAPALI-{'customers'} or t.get('aeroway') or t.get('boat') == 'yes' and t.get('motorcar') != 'yes' or t.get('automated') == 'aircraft': return None
        y = {k: t.get('fuel:'+k) for k in ('lpg', 'cng', 'diesel')}; y = ''.join(k for k, q in (('l', 'lpg'), ('c', 'cng')) if y[q] == 'yes')
        if t.get('fuel:diesel') == 'no' and t.get('fuel:octane_95') != 'yes' and t.get('fuel:e10') != 'yes': return None  # yalnız LPG, hidrojen ya da odun satan yer
        if y: x['y'] = y
        return ['f', isim(marka, ad, isl), x]
    if a == 'charging_station':
        if er in KAPALI-{'customers'} or t.get('motorcar') == 'no' or t.get('car') == 'no' or t.get('bicycle') == 'yes' and t.get('motorcar') != 'yes' and not any(k.startswith('socket:type2') or k.startswith('socket:chademo') for k in t): return None
        so = ''.join(dict.fromkeys(k for q, k in SOKET if t.get('socket:'+q) not in (None, 'no', '0'))); g = max([kw(v) for k, v in t.items() if re.fullmatch(r'socket:\w+:output|charging_station:output|maxpower', k)] or [0])
        if so: x['s'] = so
        if 1 <= g <= 1000: x['g'] = round(g)
        if re.fullmatch(r'[1-9]\d?', t.get('capacity', '')): x['k'] = int(t['capacity'])
        if t.get('fee') in ('yes', 'no'): x['u'] = int(t['fee'] == 'yes')
        if er == 'customers': x['m'] = 1
        return ['e', isim(marka, B(t.get('network')), isl, ad), x]
    if a in ('parking', 'motorcycle_parking'):
        if er in KAPALI or t.get('parking') in ('street_side', 'lane', 'on_kerb', 'half_on_kerb', 'carports', 'garage_boxes', 'sheds') and not t.get('fee'): return None
        f = t.get('fee'); x['u'] = 1 if f and f not in ('no', 'unknown', 'none') else 0 if f == 'no' else -1
        c = B(t.get('charge'))
        if c and re.search(r'\d', c) and len(c) <= 60 and not re.search(r'://|www\.', c, re.I): x['t'] = c; x['u'] = 1
        if re.fullmatch(r'[1-9]\d{0,4}', t.get('capacity', '')): x['k'] = int(t['capacity'])
        if t.get('parking') in ('underground', 'multi-storey'): x['b'] = 1
        v = t.get('maxheight', '')
        if re.fullmatch(r'\d(?:\.\d+)?', v): x['y'] = float(v)
        if a == 'motorcycle_parking': x['m'] = 1
        elif not (x['u'] >= 0 or ad or x.get('k', 0) >= 20 or t.get('park_ride') not in (None, 'no')): x['z'] = 1  # hakkında hiçbir şey bilinmiyor: yalnız yolun üstündeyse yazılır
        if NA and not ad: return None  # Kuzey Amerika'da 1,2 milyon otopark var, paket sınırına sığmaz: adsız otopark yazılmaz
        return ['p', isim(ad, isl), x]
    if h in ('rest_area', 'services'):
        if er in ('private', 'no'): return None
        if re.match(r'naplatna postaja|toll plaza', ad, re.I): return None  # ücret gişesi, tesis değil
        if h == 'services': x['g'] = 1
        if t.get('toilets') == 'yes': x['w'] = 1
        return ['d', isim(ad, marka), x]
    n = tel(t)
    if n: x['n'] = n
    if 'towing' in (a, s, t.get('office'), t.get('craft'), t.get('service'), t.get('emergency'), t.get('emergency_service')) or a == 'vehicle_recovery' or s == 'breakdown_recovery': return ['c', isim(ad, marka, isl), x]
    ce = sv(t, 'towing', 'breakdown_recovery', 'breakdown', 'recovery', 'roadside_assistance')
    if ce: x['c'] = 1
    if sv(t, 'electrical', 'electrics', 'auto_electrics', 'diagnostics', 'electric'): x['q'] = 1
    if sv(t, 'batteries', 'battery') or s == 'battery': x['a'] = 1
    if s == 'tyres':
        if sv(t, 'motorcycle_repair') or 'motorcycle' in t.get('service', ''): x['m'] = 2
        return ['l', isim(ad, marka, isl), x]
    if sv(t, 'tyres'): x['l'] = 1
    # marka: "Renault;Dacia" gibi; çok markalı listeler (6+) marka servisi sayılmaz
    mk = [B(q) for q in re.split(r'[;,]', t.get('service:vehicle:brand') or marka) if B(q)]; mk = list(dict.fromkeys(MK[q.lower()] for q in mk if q.lower() in MK)) if len(mk) <= 5 else []
    if s in ('car', 'motorcycle') and not (sv(t, 'car_repair', 'motorcycle_repair', 'repair', 'mechanical') or t.get('service') and 'repair' in t['service'] or t.get('motorcycle:repair') == 'yes' or t.get('motorcycle:repair', '').startswith('brand') or ce): return None
    if s in ('car_repair', 'motorcycle_repair', 'car', 'motorcycle', 'battery'):
        mo = s.startswith('motorcycle'); x['m'] = 1 if mo else 2 if sv(t, 'motorcycle_repair') else 0
        if not x['m']: del x['m']
        if s in ('car', 'motorcycle'): x['y'] = 1  # satış yeri de var: bayi
        if mk: x['r'] = mk
        return ['s', isim(ad, marka, isl), x]
    return None

# ---------- 2) duraktan geriye: hangi otoyol noktalarından, yalnız servis ve bağlantı yoluyla girilir ----------
def geri_kur():
    """Ters komşuluk: servis yolları (herkese kapalı olmayan) ile otoyol ve ana yol bağlantıları"""
    a1 = (W['s'] == 4) & (W['x'] == 0); a2 = (Y['l'] == 1) & (Y['s'] < 2) & (Y['x'] == 0)
    f, t, w = [], [], []
    for Z, q in ((W, a1), (Y, a2)):
        i, g = q & (Z['y'] != 2), q & (Z['y'] != 1); f += [Z['v'][i], Z['u'][g]]; t += [Z['u'][i], Z['v'][g]]; w += [Z['len'][i], Z['len'][g]]
    f, t, w = map(np.concatenate, (f, t, w)); s = np.argsort(f, kind='stable'); return np.searchsorted(f[s], np.arange(len(hep)+1)), t[s], w[s]
def giris(k):
    """Durak k → {otoyol düğümü: durağa kadar metre}"""
    x, y = DU[k][1:3]; c = math.cos(math.radians(y)); q = SA.query(shapely.box(x-90/M/c, y-90/M, x+90/M/c, y+90/M)); q = q[W['x'][q] == 0]
    if not len(q): return k, {}
    d = {}
    P = shapely.Point(x*c*M, y*M)
    for i in q:
        if W['s'][i] != 4: continue
        g = duzlem(W['xy'][W['a'][i]:W['b'][i]+1], c); z = shapely.distance(P, shapely.LineString(g))
        if z > 80: continue
        # durakla servis yolu arasında otoyol varsa bu yol karşı yönün tesisine aittir
        b = shapely.shortest_line(P, shapely.LineString(g)); b = shapely.transform(b, lambda q: q/[c*M, M])
        if len(OY.query(b, predicate='intersects')): continue
        if W['y'][i] != 2: d[int(W['u'][i])] = min(d.get(int(W['u'][i]), 1e9), z+W['len'][i])
        if W['y'][i] != 1: d[int(W['v'][i])] = min(d.get(int(W['v'][i]), 1e9), z+W['len'][i])
    h = [(v, u) for u, v in d.items()]; heapq.heapify(h); son = set(); o = {}
    while h:
        v, u = heapq.heappop(h)
        if u in son or v > 2500: continue
        son.add(u)
        if ANA[u]: o[u] = round(v); continue
        for i in range(GB[u], GB[u+1]):
            t, w = int(GT[i]), v+GW[i]
            if t not in son and w < d.get(t, 1e9): d[t] = w; heapq.heappush(h, (w, t))
    return k, o

# ---------- 3) her kenarın üstündeki duraklar ----------
def otoyol_geri(e, sinir=2500):
    """Parçanın başından aynı şeritte geriye: 2,5 km içindeki otoyol düğümleri"""
    son = {}; h = [(0., int(Y['u'][e] if e >= 0 else Y['v'][-e-1]))]
    while h:
        v, u = heapq.heappop(h)
        if u in son or v > sinir: continue
        son[u] = v
        for t, w in GERI.get(u, ()): heapq.heappush(h, (v+w, t))
    return son
def yol_durak(x):
    j, *ar = x; r = []
    for a in ar:
        if a is None: r.append(None); continue
        p, f = nokta(a); k = math.cos(math.radians(p[:, 1].mean())); c = duzlem(p, k); u = np.hypot(*np.diff(c, axis=0).T); km = np.concatenate([[0], np.cumsum(u)]); g = shapely.LineString(c)
        dug = {}; h = 0.
        for e_ in a:
            i = e_ if e_ >= 0 else -e_-1; dug[int(Y['u'][i] if e_ >= 0 else Y['v'][i])] = h; h += Y['len'][i]; dug[int(Y['v'][i] if e_ >= 0 else Y['u'][i])] = h
        # kutular: uzun yolda 40 köşede bir
        once = None; q = set()
        for i in range(0, len(p)-1, 40): b = p[i:i+41]; q.update(DT.query(shapely.box(b[:, 0].min()-700/M/k, b[:, 1].min()-700/M, b[:, 0].max()+700/M/k, b[:, 1].max()+700/M)).tolist())
        o = []; ters = -1 if A['u'][A['e'][j][3]] in SOL else 1
        if q:
            q = np.array(sorted(q)); N = duzlem(np.array([DU[z][1:3] for z in q]), k); pt = shapely.points(N); uz = shapely.distance(pt, g); yer = shapely.line_locate_point(g, pt)
            for z, d, l, n_ in zip(q.tolist(), uz, yer, N):
                if d > 700: continue
                i = min(max(int(np.searchsorted(km, l, 'right'))-1, 0), len(f)-1); s, tek = Y['s'][f[i]], Y['y'][f[i]] > 0; gr = GI.get(z)
                a_, b_ = c[i], c[i+1]; yan = ((b_[0]-a_[0])*(n_[1]-a_[1])-(b_[1]-a_[1])*(n_[0]-a_[0]))*ters  # artı: gidiş yönünün karşı yanında
                m_ = [(v, dug[n]) for n, v in gr.items() if n in dug] if gr else []
                kol = Y['l'][f[i]] == 1 or l < 1 or l > km[-1]-1  # en yakın parça bağlantı kolu ya da kenarın ucu: yan buradan okunmaz
                if m_ and kol:
                    # girişin ayrıldığı noktada, ana yolun gidiş çizgisine göre bakılır
                    h_ = min(m_)[1]; a_ = np.array(shapely.line_interpolate_point(g, max(0, h_-150)).coords[0]); b_ = np.array(shapely.line_interpolate_point(g, h_).coords[0])
                    if np.hypot(*(b_-a_)) > 20: yan = min(yan, ((b_[0]-a_[0])*(n_[1]-a_[1])-(b_[1]-a_[1])*(n_[0]-a_[0]))*ters)
                if m_:
                    # karşı yandaki tesise arka servis yolundan dolaşılarak varılıyorsa (öteki yönün girişinden çok uzunsa) "ulaşılır" denmez
                    v = min(m_); o.append((z, round(v[1]/100), 3 if yan <= 0 or d <= 7 else 5 if v[0] <= 1.6*min(gr.values())+150 else 4)); continue
                if l < 1 or l > km[-1]-1: continue  # kenarın ucundan ötede: komşu kenarın durağı
                if YAN and gr and s == 0 and d <= 250 and not kol:
                    # kısa parça: girişi parçanın ucundan önce ayrılan tesis; aynı otoyol şeridinde geriye gidilerek aranır
                    if once is None: once = otoyol_geri(a[0])
                    if any(n in once for n in gr): o.append((z, round(l/100), 3 if yan <= 0 or d <= 7 else 4)); continue
                if gr and (s == 0 or tek and s == 1):
                    # "karşı yön" yalnız giriş bu yolun öteki şeridindeyse; başka bir otoyolun tesisiyse yol dışı sayılır
                    gn = np.fromiter(gr, int); gn = shapely.points(duzlem(np.column_stack([DX[gn], DY[gn]]), k))
                    if shapely.distance(gn, g).min() < 60: o.append((z, round(l/100), 4 if yan > 0 and not kol else 0))
                    continue
                if s == 0 or d > 150: continue
                o.append((z, round(l/100), 0 if d < 7 else 1 if yan < 0 else 2))
        # yolun çizgisi: 25 m sapmayla sadeleşir, 0,0001 derece (yaklaşık 10 m)
        b = np.round(shapely.get_coordinates(shapely.simplify(g, 25))/[k*M, M]*1e4).astype(int); b = b[np.concatenate([[True], (np.diff(b, axis=0) != 0).any(axis=1)])]
        # sayfa iki yönde de tek çizgi (r[0]) kullanır: dönüş şeridinin uzunluğu ayrıysa durakların yeri o çizgide ölçülür
        if r and r[0]: o = [(z, round((G0[1]-shapely.line_locate_point(G0[0], shapely.transform(shapely.line_interpolate_point(g, h*100), lambda q: q*[G0[2]/k, 1])))/100), w) for z, h, w in o]
        else: G0 = g, km[-1], k
        r.append((b, sorted(o, key=lambda z: (z[1], z[0])), round(km[-1]/100)))
    return j, r

def ustundekiler(S):
    """Kenarların oturtulmuş yolları → her kenarın üstündeki duraklar (DU sırasıyla)"""
    global DT, GB, GT, GW, ANA, SA, OY, GI, GERI
    GERI = collections.defaultdict(list)
    for i in np.flatnonzero((Y['l'] == 0) & (Y['s'] == 0) & (Y['x'] == 0) & (Y['y'] > 0)) if YAN else ():
        a, b = (Y['u'][i], Y['v'][i]) if Y['y'][i] == 1 else (Y['v'][i], Y['u'][i]); GERI[int(b)].append((int(a), float(Y['len'][i])))
    DT = shapely.STRtree(shapely.points([(d[1], d[2]) for d in DU])); GB, GT, GW = geri_kur(); ANA = np.zeros(len(hep), bool); q = (Y['l'] == 0) & ((Y['s'] == 0) | (Y['s'] == 1) & (Y['y'] > 0)); ANA[Y['u'][q]] = ANA[Y['v'][q]] = True
    SA = shapely.STRtree(shapely.box(*[f([W['xy'][W['a'], i], W['xy'][W['b'], i]], axis=0) for f in (np.min, np.max) for i in (0, 1)]))
    OY = shapely.STRtree(np.array([shapely.LineString(Y['xy'][Y['a'][i]:Y['b'][i]+1]) for i in np.flatnonzero(q)], object))
    # otoyola 700 m içindeki duraklar
    q = np.flatnonzero(q & (Y['x'] == 0)); c = np.cos(np.radians(orta[q, 1])); ya = set()
    ok = shapely.STRtree(shapely.points(np.column_stack([orta[q, 0]*c, orta[q, 1]]))); P = np.array([(d[1]*math.cos(math.radians(d[2])), d[2]) for d in DU]); ya = np.unique(ok.query(shapely.points(P), predicate='dwithin', distance=1200/M)[0]).tolist()
    with mp.Pool(ISCI) as h: GI = {k: v for k, v in h.imap_unordered(giris, ya, 200) if v}
    de('otoyola yakın durak', len(ya), 'otoyoldan doğrudan girilen', len(GI))
    with mp.Pool(ISCI) as h: Z = h.map(yol_durak, S, 20)
    return Z

def yan_bolge():
    """--yan: bir bölgenin kasaba yolları; duraklar yazılmış d-*.json'dan, adsız otoparklar osm.jsonl'den"""
    global DU
    with mp.Pool(ISCI) as h: S = h.map(is_, range(len(A['e'])), 100)
    say = [sum(a is None and b is None for _, a, b in S), sum((a is None) != (b is None) for _, a, b in S)]; km = lambda q: round(sum(A['e'][j][2] for j, a, b in S if q(a, b)))
    de(YAN[0], 'kenar', len(S), 'km', km(lambda a, b: 1), 'oturmayan', say[0], 'km', km(lambda a, b: a is None and b is None), 'tek yönü oturan', say[1], 'km', km(lambda a, b: (a is None) != (b is None)))
    kare = {(math.floor(y+a), math.floor(x+b)) for e in A['e'] for x, y in e[1][::3]+e[1][-1:] for a in (-.2, 0, .2) for b in (-.2, 0, .2)}; DU = []; REF = []; var = set()
    for a, b in sorted(kare):
        if not os.path.exists(f'{H}/d-{a}_{b}.json'): continue
        for n, q in enumerate(json.load(open(f'{H}/d-{a}_{b}.json', encoding='utf-8'))['s']):
            DU.append((q[0], b+q[1]/1e5, a+q[2]/1e5, '', {}, '')); REF.append((f'{a}_{b}', n))
            if q[0] == 'p': var.add((b*100000+q[1], a*100000+q[2]))
    for l in open(f'{K}/osm.jsonl', encoding='utf-8'):
        if 'parking' not in l: continue
        o = json.loads(l)
        if (math.floor(o['y']), math.floor(o['x'])) not in kare: continue
        r = durak(o); q = (math.floor(o['x'])*100000+round((o['x']-math.floor(o['x']))*1e5), math.floor(o['y'])*100000+round((o['y']-math.floor(o['y']))*1e5))
        if r and r[0] == 'p' and r[2].pop('z', 0) and q not in var: DU.append(('p', o['x'], o['y'], '', {}, '')); REF.append(('z', *q, r[2])); var.add(q)
    de('durak', len(DU), 'yalnız yolun üstündeyse yazılacak otopark', sum(r[0] == 'z' for r in REF)); Z = ustundekiler(S); o = []
    for (j, r), e in zip(Z, KE):
        if not r or not any(r): continue
        ad = e['ad'] if e['ad'] != 'ana' else f"a{math.floor(e['c'][0][1]/2)*2}_{math.floor(e['c'][0][0]/2)*2}"; b = r[0][0] if r[0] else r[1][0][::-1]
        o.append((ad, e['i'], [*b[0].tolist(), *np.diff(b, axis=0).ravel().tolist()], r[0][2] if r[0] else r[1][2], [w and [(REF[z][:3] + (tuple(sorted(REF[z][3].items())),) if REF[z][0] == 'z' else REF[z], u, kod) for z, u, kod in w[1]] for w in r]))
    __import__('pickle').dump(o, open(f'{K}/n-{YAN[0]}.pkl', 'wb')); de(YAN[0], 'bitti')

if __name__ == '__main__':
    if YAN: yan_bolge(); sys.exit()
    pk = f'{K}/kenar.pkl'; pickle = __import__('pickle')
    if os.path.exists(pk) and '--yeni' not in sys.argv: S = pickle.load(open(pk, 'rb'))
    else:
        with mp.Pool(ISCI) as h: S = h.map(is_, range(len(A['e'])), 20)
        pickle.dump(S, open(pk, 'wb'))
    yok = [j for j, a, b in S if A['e'][j][4] < 2 and (a is None or b is None)]; yk = lambda l: round(sum(A['e'][j][2] for j in l))
    de('kenar', len(S), 'gerçek yola oturmayan (iki yönden en az biri)', len(yok), 'km', yk(yok), 'ikisi de', len([1 for j, a, b in S if A['e'][j][4] < 2 and a is None and b is None]))
    # duraklar: yalnız ağın çevresindeki 1 derecelik kareler
    kare = set()
    for e in A['e']:
        if e[4] < 2:
            c = cizgi(e); c = np.concatenate([np.linspace(a, b, 2+int(np.abs(b-a).max()/.3)) for a, b in zip(c[:-1], c[1:])])
            for x, y in c: kare |= {(math.floor(y+a), math.floor(x+b)) for a in (-.2, 0, .2) for b in (-.3, 0, .3)}
    for a0, a1, b0, b1 in () if NA else ADALAR: kare |= {(a, b) for a in range(a0, a1) for b in range(b0, b1)}
    # ada.json'un kara yollarının geçtiği kareler (kutuların dışında kalanlar: Lastovo, Île d'Yeu, Andøya, Polonya'nın güneydoğusu)
    X = dict(d=[], e=[]) if NA else json.load(open(f'{R}/veri/yol/ada.json', encoding='utf-8')); XD = A['d'] + X['d']
    for e in X['e']:
        if e[4] < 2:
            c = np.array([XD[2*e[0]:2*e[0]+2]] + [v for v in np.reshape(e[5], (-1, 2)).tolist()]); c = np.vstack([np.cumsum(c, 0), [XD[2*e[1]:2*e[1]+2]]])/100
            for x, y in np.concatenate([np.linspace(a, b, 2+int(np.abs(b-a).max()/.3)) for a, b in zip(c[:-1], c[1:])]): kare |= {(math.floor(y+a), math.floor(x+b)) for a in (-.1, 0, .1) for b in (-.1, 0, .1)}
    DU = []; say = collections.Counter()
    for l in open(f'{K}/osm.jsonl', encoding='utf-8'):
        o = json.loads(l)
        if (math.floor(o['y']), math.floor(o['x'])) not in kare: continue
        r = durak(o)
        if r: DU.append((r[0], o['x'], o['y'], r[1], r[2], o['i'])); say[r[0]] += 1
    de('durak', len(DU), dict(say))
    Z = ustundekiler(S)
    usten = {z for j, r in Z for w in r if w for z, _, _ in w[1]}
    de('yol üstünde', len(usten), dict(collections.Counter(DU[z][0] for z in usten)), dict(collections.Counter(k for j, r in Z for w in r if w for _, _, k in w[1])))
    pickle.dump((DU, Z, GI), open(f'{K}/bag.pkl', 'wb'))
    # ---------- 4) dosyalar ----------
    os.makedirs(H, exist_ok=True)
    for f in glob.glob(f'{H}/*.json'): os.remove(f)
    kisa = lambda a: a if len(a) <= 60 else a[:58].rsplit(' ', 1)[0]+'…'
    yaz = lambda f, o: open(f'{H}/{f}.json', 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
    # g: dosyanın çıktığı liste. y ve o dosyaları durakları d dosyasındaki sırasıyla gösterir; telefonda eski ve yeni dosya karışırsa durak.js bunu buradan anlar
    GUN = json.load(open(f'{K}/osm.meta.json'))['gun']; g = collections.defaultdict(list); no = {}
    for i, d in enumerate(DU):
        if not d[4].pop('z', 0) or i in usten: g[math.floor(d[2]), math.floor(d[1])].append(i)
    for (a, b), l in g.items():
        l.sort(key=lambda i: (DU[i][0], DU[i][2], DU[i][1])); m = {}; o = []
        for n_, i in enumerate(l):
            t, x, y, ad, ek, _ = DU[i]; no[i] = f'{a}_{b}', n_; r = [t, round((x-b)*1e5), round((y-a)*1e5), m.setdefault(kisa(ad), len(m)) if ad else -1]; o.append(r+[ek] if ek else r)
        yaz(f'd-{a}_{b}', dict(g=GUN, m=list(m), s=o))
    y = collections.defaultdict(dict); kn = collections.defaultdict(dict)
    for j, r in Z:
        if not r or not any(r): continue
        e = A['e'][j]; k = math.floor(A['d'][2*e[0]+1]/200)*2, math.floor(A['d'][2*e[0]]/200)*2; b = r[0][0] if r[0] else r[1][0][::-1]
        c = [*b[0].tolist(), *np.diff(b, axis=0).ravel().tolist()]
        y[k][j] = [c, r[0][2] if r[0] else r[1][2]] + [[v for z, u, kod in w[1] if z in no for v in (kn[k].setdefault(no[z][0], len(kn[k])), no[z][1], u, kod)] if w else 0 for w in r]
    for k, v in y.items(): yaz(f'y-{k[0]}_{k[1]}', dict(g=GUN, k=list(kn[k]), e=v))
    yaz('liste', dict(t=GUN, yol=json.load(open(f'{K}/yol.meta.json'))['surum'], d=sorted(f'{a}_{b}' for a, b in g), y=sorted(f'{a}_{b}' for a, b in y), say=dict(collections.Counter(DU[i][0] for i in no))))
    b = [os.path.getsize(f) for f in glob.glob(f'{H}/*.json')]; de('dosya', len(b), 'toplam MB', round(sum(b)/1e6, 1), 'en büyük KB', max(b)//1024)
