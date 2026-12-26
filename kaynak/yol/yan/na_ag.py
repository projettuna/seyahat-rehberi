# Kuzey Amerika ana ağı -> veri/yol/na/ag.json (biçim veri/yol/ag.json ile aynı). Avrupa'daki gibi kaba Natural Earth çizgisi değil, doğrudan Overture yolları:
# büyük şehirler (Natural Earth populated places, 11 dil) arasındaki en hızlı yolların parçaları; km gerçek uzunluk, h hızdan.
# Ayrıca: <iş>/y.json (kenarların gerçek çizgisi, saha.yciz okur), ek/*.npz 'o' (ağın üstündeki ham parçalar), omurga.pkl (boş).
# Kullanım: BOLGE=na YAN_IS=/tmp/na python3 na_ag.py <ne_10m_populated_places.geojson> <cities500.json>   (önce hazir.py, feribot.py; sonra blok.py)
import gc, json, pickle, sys, time
from saha import *; from graf import *; from dij import *; from karo import kis
from birlestir import cizgiler
from scipy.spatial import cKDTree
DIL = 'tr en de fr nl es it ru ar zh ja'.split(); t0 = time.time(); de = lambda *a: print(f'{time.time()-t0:5.0f}', *a, flush=True)
def oku():
    L = []; T = []
    # iskele yolları çoğu kez 4. sınıftır: iskeleye 3 km içindeki 4. sınıf parçalar da ana ağa alınır, yoksa feribot karaya bağlanmaz (Digby–Saint John)
    ul = np.array([p for f in json.load(open(os.path.join(BU, 'feribot-na.json'), encoding='utf-8')) for p in (f[7][0], f[7][-1])]); kk = cKDTree(np.c_[ul[:, 0]*np.cos(np.radians(ul[:, 1])), ul[:, 1]]*111.2)
    for f in sorted(os.listdir(W+'/ek')):
        z = np.load(W+'/ham/'+f); e = np.load(W+'/ek/'+f)
        if not len(e['o']): continue
        i, j = map(int, f[:-4].split('_')); p0 = z['xy'][z['n'][:-1]]; yakin = z['c'] == 4; w = np.flatnonzero(yakin); yakin[w] = kk.query(np.c_[p0[w, 0]*np.cos(np.radians(p0[w, 1])), p0[w, 1]]*111.2, distance_upper_bound=3)[0] < 3
        q = np.flatnonzero(((z['c'] <= 3) | (z['c'] == 9) | yakin) & gecer(z, {k: (np.zeros_like(e[k]) if k == 'o' else e[k]) for k in ('ua', 'ub', 'o')}))
        L.append((z['a'][q], z['b'][q], z['km'][q], z['v'][q], z['c'][q], np.where(z['c'][q] == 9, len(UK), e['ua'][q]).astype('i1')))
        T.append((np.int64(i+OF)*1000+j+OF)*10**7+q)
    return [np.concatenate([l[k] for l in L]) for k in range(6)], np.concatenate(T)
def cizgi_al(ids):
    """ham parça kimlikleri (sıralı) -> çizgiler"""
    o = [None]*len(ids); ks = ids//10**7
    for k in np.unique(ks):
        f = f'{k//1000-OF}_{k % 1000-OF}.npz'; z = np.load(W+'/ham/'+f); n = z['n']; xy = z['xy'].astype(float)
        for i in range(np.searchsorted(ks, k), np.searchsorted(ks, k, 'right')): q = ids[i] % 10**7; o[i] = xy[n[q]:n[q+1]]
    return o
if __name__ == '__main__':
    (a, b, km, v, c, u), ids = oku(); de('ham parça', len(a))
    id_, ii = np.unique(np.r_[a, b], return_inverse=True); m = len(a); A, B = ii[:m].astype(np.int32), ii[m:].astype(np.int32); N = len(id_); del a, b, id_, ii; gc.collect()
    P = np.full((N, 2), np.nan, 'f4'); uc_ = np.zeros((N, 2), 'f4')
    for f_i in np.unique(ids//10**7):
        f = f'{f_i//1000-OF}_{f_i % 1000-OF}.npz'; z = np.load(W+'/ham/'+f); n = z['n']; xy = z['xy']
        w = np.flatnonzero(ids//10**7 == f_i); q = ids[w] % 10**7; P[A[w]] = xy[n[q]]; P[B[w]] = xy[n[q+1]-1]
    de('düğüm', N)
    bil = connected_components(coo_matrix((np.ones(m, bool), (A, B)), shape=(N, N)), directed=False)[1]; boy = np.bincount(bil)
    buyuk = np.flatnonzero(boy[bil] > 300)
    U3 = lambda p: np.c_[np.cos(np.radians(p[:, 1]))*np.cos(np.radians(p[:, 0])), np.cos(np.radians(p[:, 1]))*np.sin(np.radians(p[:, 0])), np.sin(np.radians(p[:, 1]))]*6371.
    S = []
    for f in json.load(open(sys.argv[1], encoding='utf-8'))['features']:
        p = f['properties']; i = p['ISO_A2']
        if i in UK: S.append((p['POP_MAX'], i, p, *f['geometry']['coordinates'][:2]))
    S.sort(key=lambda s: -s[0]); X = np.array([(s[3], s[4]) for s in S])
    kara = np.zeros(N, bool); kara[A[c != 9]] = True; kara[B[c != 9]] = True; buyuk = buyuk[kara[buyuk]]
    kt = cKDTree(U3(P[buyuk].astype(float))); d, nn = kt.query(U3(X)); al = d < 40
    yok = [s[2]['NAME'] for s, z in zip(S, al) if not z]; de('şehir', len(S), 'yola uzak (alınmadı)', len(yok), yok)
    S = [s for s, z in zip(S, al) if z]; X = X[al]; yn = buyuk[nn[al]]; yd = d[al]
    # Hawaii ve Alaska'nın kıyı kasabalarında Natural Earth şehri ada başına bir ya da iki: yollar çıksın diye şehir listesine yazılmayan ek noktalar (boylam, enlem)
    EK = [(-157.858, 21.307), (-157.80, 21.409), (-158.104, 21.593), (-158.186, 21.446), (-158.022, 21.482), (-159.371, 21.981), (-159.50, 22.204), (-159.670, 21.956), (-156.473, 20.889), (-156.678, 20.878), (-155.990, 20.757), (-156.445, 20.760),
          (-155.087, 19.707), (-155.997, 19.640), (-155.672, 20.023), (-155.586, 19.063), (-131.646, 55.342), (-135.330, 57.053), (-134.420, 58.301)]
    d, nn = kt.query(U3(np.array(EK))); al = d < 8; X = np.vstack([X, np.array(EK)[al]]); yn = np.r_[yn, buyuk[nn[al]]]; de('ek nokta', int(al.sum()))
    n_s = len(S)
    # şehirden uzak bölgeler (Newfoundland'in güneyi, Sierra Madre…): 0,5 derecelik her karede, en yakın ağ noktası 40 km'den uzaksa en kalabalık yerleşim de ek nokta olur
    G_ = {}
    for q in sorted((q for q in json.load(open(sys.argv[2], encoding='utf-8')).values() if q['countrycode'] in UK), key=lambda q: -q['population']):
        G_.setdefault((int(q['longitude']//.5), int(q['latitude']//.5)), (q['longitude'], q['latitude']))
    aday = np.array(list(G_.values())); es = cKDTree(U3(X)); uzak = aday[es.query(U3(aday))[0] > 40]
    d, nn = kt.query(U3(uzak)); al = d < 8; X = np.vstack([X, uzak[al]]); yn = np.r_[yn, buyuk[nn[al]]]; de('uzak bölge noktası', int(al.sum()))
    # 3 km'den uzun her feribot ana ağda bulunur (Digby–Saint John gibi): iki iskelesi de ek nokta olur, yoksa uzun yolda denizden geçiş görülmez
    F = [f for f in json.load(open(os.path.join(BU, 'feribot-na.json'), encoding='utf-8')) if f[2] >= 3]
    uc3 = np.array([p for f in F for p in (f[7][0], f[7][-1])]); d, nn = kt.query(U3(uc3)); al = d < 3; X = np.vstack([X, uc3[al]]); yn = np.r_[yn, buyuk[nn[al]]]; de('iskele noktası', int(al.sum()))
    ux = np.zeros(N, bool); un = np.full(N, 99, 'i1'); un[A] = u; ux[A] |= un[A] != u; ux[B] |= (un[B] != 99) & (un[B] != u); un[B] = u; ux[A] |= un[A] != u
    tut = ux.copy(); tut[yn] = True
    z, U, V = zincir(A, B, tut, N); dk = np.bincount(z, km/v*60); kk = np.bincount(z, km); iy = np.flatnonzero((U >= 0) & (U != V))
    dug, uv = np.unique(np.r_[U[iy], V[iy]], return_inverse=True); ne = len(iy); no = np.full(N, -1); no[dug] = np.arange(len(dug)); de('zincir', ne, 'kavşak', len(dug))
    Q = U3(X); ks = cKDTree(Q); hed = []
    for s in range(len(X)):
        d, n = ks.query(Q[s], k=min(160, len(X))); h = set(n[d > 15][:10].tolist())
        yo = (((np.arctan2(X[n, 1]-X[s, 1], (X[n, 0]-X[s, 0])*np.cos(np.radians(X[s, 1])))+np.pi)/(2*np.pi)*8).astype(int)) % 8
        for w in range(8):
            f = n[(yo == w) & (d > 120)]
            if len(f): h.add(int(f[0]))
        hed.append(sorted(h))
    assert (no[yn] >= 0).all()
    M = csr(len(dug), uv[:ne], uv[ne:], dk[iy], kk[iy]); gw, gk, hb = dij(M, no[yn], [no[yn[h]] for h in hed], 2600, True)
    ku = np.zeros(ne, int); import blok; blok.kullan(ku)
    f = np.zeros(z.max()+1, bool); f[iy[ku > 0]] = True; hm = f[z] | ((c == 9) & (km >= 3)); de('çift', len(gw), 'yolsuz', int(np.isnan(gw).sum()), 'kullanılan km', round(kk[iy[ku > 0]].sum()))
    al = np.flatnonzero(hm); al = al[np.argsort(ids[al])]; kid = ids[al]
    ida, ii = np.unique(np.r_[A[al], B[al], yn], return_inverse=True); m2 = len(al); A2, B2, YN = ii[:m2], ii[m2:2*m2], ii[2*m2:]; N2 = len(ida)
    g = cizgi_al(kid); P2 = P[ida].astype(float); km2, v2, c2, u2 = km[al].astype(float), v[al].astype(float), c[al], u[al]
    del A, B, km, v, c, u, P, z, M, ids; gc.collect()
    ux = np.zeros(N2, bool); un = np.full(N2, 99, 'i1'); un[A2] = u2; ux[A2] |= un[A2] != u2; ux[B2] |= (un[B2] != 99) & (un[B2] != u2); un[B2] = u2; ux[A2] |= un[A2] != u2
    tut = ux.copy(); tut[YN] = True; z, U, V = zincir(A2, B2, tut, N2); de('seçilen parça', m2)
    K = dict(z=z, U=U, V=V, km=km2, dk=km2/v2*60, c=c2, u=u2, a=A2, b=B2, g=g, om=np.zeros(z.max()+1, bool), N=N2, bag=np.zeros(N2, bool), YN=YN, P=P2)
    G = cizgiler(K); en, _, YN = kis(K, G); P2 = K['P']; de('kenar', len(en))
    no = {}; D = []; E = []; Y = {}
    def dn(n):
        if n not in no: no[n] = len(D); D.append((round(P2[n][0]*100), round(P2[n][1]*100)))
        return no[n]
    UL = ['']+UK
    for j, ((x, y), (k, dak, uu, sinif, ic, _)) in enumerate(sorted(en.items())):
        q = np.vstack([P2[x], ic, P2[y]]) if len(ic) else np.vstack([P2[x], P2[y]])
        kaba = shapely.get_coordinates(shapely.simplify(shapely.LineString(q), .012))[1:-1]; o = np.array([round(P2[x][0]*100), round(P2[x][1]*100)]); dd = []
        for p in np.round(kaba*100).astype(int): dd += (p-o).tolist(); o = p
        E.append([dn(x), dn(y), round(k, 1) if k < 10 else round(k), 0 if uu >= len(UK) else int(uu)+1, 2 if uu >= len(UK) else 0 if sinif == 0 else 1, dd])
        ince = np.round(q*1e4).astype(int); Y[str(j)] = [np.vstack([ince[:1], np.diff(ince, axis=0)]).ravel().tolist(), round(k*10)]
    # h (km başına maliyet ×100): hızdan; feribotta süre
    H = [int(max(80, round(95/(e_[0]/e_[1]*60)*100))) if e_[1] > 0 else 0 for _, e_ in sorted(en.items())]
    SH = []; atla = []
    for s, n, d in zip(S, YN[:n_s], yd):
        if int(n) not in no: atla.append(s[2]['NAME']); continue
        p = s[2]; SH.append([UL.index(s[1]), no[int(n)], round(d), [p.get('NAME_'+l.upper()) or p['NAME'] for l in DIL], p['NAME']])
    os.makedirs(VERI, exist_ok=True)
    json.dump({'u': UL, 'd': [x for p in D for x in p], 'e': E, 's': SH, 'h': H, 'uc': []}, open(VERI+'ag.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'), default=int)
    json.dump({'e': Y}, open(W+'/y.json', 'w'), separators=(',', ':'))
    pickle.dump(dict(ham=np.zeros(0, int), yer=np.zeros(0, int), yn=np.zeros(0, int), yd=np.zeros(0), P=np.zeros((0, 2))), open(W+'/omurga.pkl', 'wb'))
    ks_ = kid//10**7
    for f in os.listdir(W+'/ek'):
        if f.startswith('900_'): continue
        e = dict(np.load(W+'/ek/'+f)); i, j = map(int, f[:-4].split('_')); k = (i+OF)*1000+j+OF
        if not len(e['o']): continue
        e['o'] = np.zeros(len(e['o']), bool); w = kid[np.searchsorted(ks_, k):np.searchsorted(ks_, k, 'right')] % 10**7; e['o'][w] = True
        np.savez(W+'/ek/'+f, **e)
    de('düğüm', len(D), 'kenar', len(E), 'şehir', len(SH), 'birleşen/düşen şehir', atla, {l: sum(x[0] == UL.index(l) for x in SH) for l in UK})
