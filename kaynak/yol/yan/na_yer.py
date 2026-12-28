# Kuzey Amerika ilçe, kasaba ve köy listesi -> veri/yol/na/yer.json (biçim veri/yol/yer.json ile aynı; yer-uret.js'e bak). GeoNames cities500 (CC BY 4.0).
# Yalnız ana ağa karadan ya da araba feribotuyla bağlı bir yola 8 km'den yakın yerler yazılır (uçakla gidilen köyler ve feribotsuz adalar düşer).
# Kullanım: BOLGE=na YAN_IS=/tmp/na python3 na_yer.py <cities500.json> <admin1.json>   (na_ag.py'den sonra, blok.py'den önce)
#   cities500.json: PyPI geonamescache paketindeki veri; admin1.json: npm cities.json paketindeki veri
import json, math, re, sys, unicodedata
from saha import *; from graf import *
from scipy.spatial import cKDTree
def yol_dugumleri():
    a, b, P1, P2, ag = [], [], [], [], []
    for f in sorted(os.listdir(W+'/ek')):
        z = np.load(W+'/ham/'+f); e = np.load(W+'/ek/'+f)
        if not len(e['o']): continue
        q = np.flatnonzero(gecer(z, e)); n = z['n']; xy = z['xy']
        a.append(z['a'][q]); b.append(z['b'][q]); P1.append(xy[n[:-1][q]]); P2.append(xy[n[1:][q]-1]); ag.append(e['o'][q])
    a, b, P1, P2, ag = map(np.concatenate, (a, b, P1, P2, ag)); m = len(a)
    id_, ii = np.unique(np.r_[a, b], return_inverse=True); N = len(id_); P = np.empty((N, 2), 'f4'); P[ii] = np.concatenate([P1, P2])
    c = connected_components(coo_matrix((np.ones(m, bool), (ii[:m], ii[m:])), shape=(N, N)), directed=False)[1]
    say = np.bincount(c[ii[:m]][ag], minlength=c.max()+1)  # ana ağın parçasını taşıyan yol adaları
    return P[say[c] > 0].astype(float)
U3 = lambda p: np.c_[np.cos(np.radians(p[:, 1]))*np.cos(np.radians(p[:, 0])), np.cos(np.radians(p[:, 1]))*np.sin(np.radians(p[:, 0])), np.sin(np.radians(p[:, 1]))]*6371.
def nrm(s): return ' '.join(re.sub(r"[.,'’()&-]", ' ', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if not unicodedata.combining(c))).split())
if __name__ == '__main__':
    C = [c for c in json.load(open(sys.argv[1], encoding='utf-8')).values() if c['countrycode'] in UK]
    BA = {x['code']: x['name'] for x in json.load(open(sys.argv[2], encoding='utf-8'))}
    P = yol_dugumleri(); kt = cKDTree(U3(P)); d, _ = kt.query(U3(np.array([(c['longitude'], c['latitude']) for c in C], float)))
    A = json.load(open(VERI+'ag.json', encoding='utf-8')); S = [(A['u'][s[0]], A['d'][2*s[1]]/100, A['d'][2*s[1]+1]/100, {nrm(s[4]), *map(nrm, s[3])}) for s in A['s']]
    il = ['']; o = {}; say = dict(uzak=0, sehir=0, ayni=0)
    for c, k in sorted(zip(C, d), key=lambda z: -z[0]['population']):
        u = c['countrycode']; lo, la = c['longitude'], c['latitude']; ad = re.sub(r'\s*[,(].*$', '', c['name']).strip()
        if k > 8: say['uzak'] += 1; continue
        if any(s[0] == u and abs(s[2]-la) < .25 and nrm(ad) in s[3] and math.hypot((lo-s[1])*math.cos(math.radians(la)), la-s[2])*111.2 < 25 for s in S): say['sehir'] += 1; continue
        b = BA.get(u+'.'+c['admin1code'], '')
        if b not in il: il.append(b)
        x, y = round(lo*100), round(la*100); l = o.setdefault(u, {}).setdefault((nrm(ad), il.index(b)), [])
        if any(math.hypot((w[1]-x)*math.cos(math.radians(la)), w[2]-y)*1.112 < 6 for w in l): say['ayni'] += 1; continue
        l.append([ad, x, y, il.index(b), max(0, min(9, int(math.log2(c['population']/500)))) if c['population'] else 4])
    # sık aranan park ve vadi adları (26.12.2026 denetimi): "Yosemite" parkın vadisini, "Jackson Hole" Jackson WY'yi bulur
    for u, ad, x, y, b, ara in (('US', 'Yosemite Valley', -11958, 3774, 4, ['Yosemite', 'Yosemite National Park']), ('US', 'Jackson', -11076, 4348, 4, ['Jackson Hole'])):
        for l in o[u].values():
            for z in l:
                if z[:3] == [ad, x, y]: z[4] = b; z.append(ara)
    u_ = {u: sorted((z for l in g.values() for z in l), key=lambda z: z[0]) for u, g in o.items()}
    s = json.dumps(dict(_kaynak='GeoNames cities500, CC BY 4.0 (geonames.org)', i=il, s={}, u=u_), ensure_ascii=False, separators=(',', ':'))
    open(VERI+'yer.json', 'w', encoding='utf-8').write(s); print('yer', {u: len(v) for u, v in u_.items()}, 'bölge', len(il)-1, say, 'KB', len(s.encode())//1024)
