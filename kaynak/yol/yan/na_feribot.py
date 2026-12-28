# Kuzey Amerika araba feribotları -> feribot-na.json (biçim feribot.json ile aynı). Avrupa'dan farkı: ada.json yoktur, adalara giden hatlar da buradadır (Vancouver Adası, Newfoundland, Alaska kıyısı).
# Kullanım: BOLGE=na YAN_IS=/tmp/na python3 na_feribot.py <su.parquet> <etiket.json>   (ham veri: feribot_cek.py'nin na kutusuyla koşusu; önce hazir.py)
import collections, heapq, json, os, re, sys
import feribot_sec as F
from feribot_sec import *
# elle dışarıda: yolcu botları, kıyı gemileri, yılın bir bölümünde duran ya da araba almadığı bilinen hatlar
HARIC = re.compile('Argentia|^Duke Point ↔ Tsawwassen / Swartz|^Departure Bay ↔ Horseshoe Bay / (Bowen|Langdale)|^Rockland - Vinalhaven /')  # Argentia yalnız yazın; ötekiler sudaki yaklaşma noktasından birbirine eklenmiş iki hat
def dugumler():
    I, P = [], []
    for f in sorted(os.listdir(W+'/ek')):
        if f.startswith('900_'): continue
        z = np.load(W+'/ham/'+f); e = np.load(W+'/ek/'+f)
        if not len(e['o']): continue
        q = z['c'] <= 4; n = z['n']; xy = z['xy']
        I.append(z['a'][q]); P.append(xy[n[:-1][q]]); I.append(z['b'][q]); P.append(xy[n[1:][q]-1])
    I = np.concatenate(I); P = np.concatenate(P); I, i = np.unique(I, return_index=True)
    return P[i].astype(float), I
if __name__ == '__main__':
    P, K = F.oku(*sys.argv[1:3]); ad = list(P); no = {k: i for i, k in enumerate(ad)}; X = np.array([P[k] for k in ad])
    BP, BI = dugumler()
    U3 = lambda p: np.c_[np.cos(np.radians(p[:, 1]))*np.cos(np.radians(p[:, 0])), np.cos(np.radians(p[:, 1]))*np.sin(np.radians(p[:, 0])), np.sin(np.radians(p[:, 1]))]*6371.
    d, n = cKDTree(U3(BP)).query(U3(X)); der = collections.Counter(no[z] for k in K for z in k[:2])
    uc = (d < .25) | ((d < 1.5) & np.array([der[i] == 1 for i in range(len(ad))])); kom = collections.defaultdict(list)
    for j, k in enumerate(K): kom[no[k[0]]].append((no[k[1]], j, 1)); kom[no[k[1]]].append((no[k[0]], j, 0))
    R = {}
    for s in np.flatnonzero(uc):
        q = [(0., int(s), ())]; g = set()
        while q:
            km, x, yo = heapq.heappop(q)
            if x in g or km > 900: continue
            g.add(x)
            if x != s and uc[x]:
                if s < x: R[int(s), x] = (km, yo)
                continue
            for y, j, yn in kom[x]: heapq.heappush(q, (km+K[j][2], y, yo+((j, yn),)))
    G = []
    for (a, b), (km, yo) in R.items():
        L = [K[j] for j, _ in yo]; g = []; [g.extend(k[7] if yn else k[7][::-1]) for k, (_, yn) in zip(L, yo)]
        dk = sum(k[3] if k[3] else k[2]/(9 if km < 1.5 else 18)*60 for k in L)+(0 if any(k[3] for k in L) else 2); ar = [k[4] for k in L if k[4]]; bek = min(60, max(8, ar[0]/2+4)) if ar else 12 if km < 1.5 else 18 if km < 8 else 25 if km < 60 else 60
        dk = max(dk, km/(28 if km < 12 else 50)*60+2); ad_ = ' / '.join(dict.fromkeys(k[5] for k in L if k[5]))
        if HARIC.search(ad_) or not ad_ and km > 2.5: continue
        G.append((ad_, sorted({int(w) for k in L for w in k[6]}), round(km, 2), round(dk, 1), round(bek), 0, 0, g, BI[n[a]], BI[n[b]], round(float(d[a]), 2), round(float(d[b]), 2)))
    G = [g for g in G if g[8] != g[9]]
    kar = collections.defaultdict(list); [kar[int(g[7][0][0]//2), int(g[7][0][1]//2)].append(g) for g in G]; F._G = list(kar.values()); os.environ['OMP_NUM_THREADS'] = '1'; print('iskele çifti', len(G), flush=True)
    with Pool(4) as p: S = [r for l in p.imap_unordered(F.karadan, range(len(F._G)), chunksize=1) for r in l]
    S = [(g, w, l) for g, w, l in S if not w <= g[3]+g[4]+3]; S.sort(key=lambda s: (s[0][3]+s[0][4])); T = []
    for s in S:
        p, q = np.array(s[0][7][0]), np.array(s[0][7][-1])
        if not any(min(max(abs(p-a).max(), abs(q-b).max()), max(abs(p-b).max(), abs(q-a).max())) < .004 for a, b in ((np.array(t[0][7][0]), np.array(t[0][7][-1])) for t in T)): T.append(s)
    S = sorted(T, key=lambda s: (s[0][0], s[0][7][0]))
    f = lambda z: [[round(x, 4), round(y, 4)] for x, y in z]
    J_ = [[g[0], g[1], g[2], g[3], g[4], str(int(g[8])), str(int(g[9])), f(shapely.get_coordinates(shapely.simplify(shapely.LineString(g[7]), .001)))] for g, _, _ in S]
    open(os.path.join(BU, 'feribot-na.json'), 'w').write('[\n'+',\n'.join(json.dumps(j, ensure_ascii=False, separators=(',', ':')) for j in J_)+'\n]\n'); print('seçilen', len(S), 'karadan yolsuz', sum(w != w for _, w, _ in S))
