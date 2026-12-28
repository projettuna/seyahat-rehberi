# Kuzey Amerika mesafe ölçümü (yalnız denetim; TomTom sonucu veriye ve siteye girmez).
# Kullanım: BOLGE=na YAN_IS=/tmp/na python3 na_tomtom.py <ülke başına kasaba çifti> <uzun yol> <tohum>
import json, os, subprocess, sys
from saha import *; import tomtom as tt
nu, nz, to = map(int, sys.argv[1:4]); Y = yerler(ag_yukle()); ns = len(AG['s']); X = np.array([(y[2], y[3]) for y in Y]); b = np.array([y[4] for y in Y]); u = np.array([y[0] for y in Y]); rg = np.random.default_rng(to); L = []
D = lambda i, J: np.hypot((X[J, 0]-X[i, 0])*np.cos(np.radians(X[i, 1])), X[J, 1]-X[i, 1])*111.2
for c in UK:
    I = np.flatnonzero(u == c); say = 0
    while say < nu:
        i = rg.choice(I); J = np.flatnonzero((abs(X[:, 1]-X[i, 1]) < 1) & (abs(X[:, 0]-X[i, 0]) < 2)); d = D(i, J); J = J[(d > 8) & (d < 110)]
        if len(J): L.append((int(i), int(rg.choice(J)), c)); say += 1
I = np.flatnonzero(b >= 9)
while len(L) < 3*nu+nz:
    i = rg.choice(I); d = D(i, I); J = I[(d > 150) & (d < 2500)]
    if len(J): L.append((int(i), int(rg.choice(J)), 'uzun'))
P = [[Y[i][0], round(X[i, 0]*100), round(X[i, 1]*100), Y[j][0], round(X[j, 0]*100), round(X[j, 1]*100), i if i < ns else -1, j if j < ns else -1] for i, j, _ in L]
json.dump(P, open(W+'/ttp.json', 'w')); q = subprocess.run(['node', os.path.join(BU, 'na_olc.js'), R, W+'/ttp.json', W+'/ttc.json'], capture_output=True, text=True); print(q.stdout, q.stderr[-500:]); r_ = json.load(open(W+'/ttc.json'))
T = [(tuple(X[i]), tuple(X[j])) for i, j, _ in L]; f = tt.toplu(T); s = tt.toplu(T, 'short'); G = {}; K = []; yok = []
for (i, j, c), r, a, z in zip(L, r_, f, s):
    if not a or not z: yok.append(('TomTom yolsuz', Y[i][1], Y[j][1], r and r[0])); continue
    if not r: K.append((99, c, Y[i][1], Y[i][0], Y[j][1], Y[j][0], None, round(a[0]), round(z[0]))); G.setdefault(c, []).append((None, 1)); continue
    fk = 0 if min(z[0], a[0])*.95 <= r[0] <= max(z[0], a[0])*1.05 else min(abs(r[0]/a[0]-1), abs(r[0]/z[0]-1))
    kotu = fk > .1 and min(abs(r[0]-a[0]), abs(r[0]-z[0])) > 3; G.setdefault(c, []).append((abs(r[0]/a[0]-1), int(kotu)))
    if kotu: K.append((round(fk, 2), c, Y[i][1], Y[i][0], round(X[i, 1], 3), round(X[i, 0], 3), Y[j][1], Y[j][0], round(X[j, 1], 3), round(X[j, 0], 3), round(r[0]), round(a[0]), round(z[0]), r[1], r[3]))
json.dump(K, open(W+'/sapan.json', 'w'), ensure_ascii=False)
def oz(g): v = [x[0] for x in g if x[0] is not None]; return (len(g), 'ortanca %', round(float(np.median(v))*100, 1), 'sapan', sum(x[1] for x in g), '%', round(100*np.mean([x[1] for x in g]), 1))
print('hepsi', oz([x for g in G.values() for x in g])); [print(c, oz(g)) for c, g in G.items()]
print('TomTom yol vermedi', len(yok), yok[:10])
for k in sorted(K, key=lambda k: -k[0]): print(*k)
