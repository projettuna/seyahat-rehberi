# Meksika'da kırsal yolların çoğu Overture'da "unclassified" sınıfındadır; üçüncü dereceye kadar alınca kasaba arası yol yok sayılıp geniş dolanılıyordu. Bu sınıf yalnız Meksika karelerinde indirilir
# ve ham karelere üçüncü derece gibi (40 km/sa, hız sınırı varsa o) eklenir; ana ağa girmez (na_ag.py ikinci dereceye kadar okur).
# Kullanım: BOLGE=na YAN_IS=/tmp/na python3 na_ek.py   (na_indir.py'den sonra, bir kez; eklenen karenin ek/ dosyası silinir, hazir.py yeniden yazar)
import os, pickle, shapely
from concurrent.futures import ProcessPoolExecutor
from saha import *
import indir
K = W+'-uc'
def al(t):
    indir.W = K; indir.SIN = ['unclassified']; indir.HIZ = [40]
    return indir.bir(t)
if __name__ == '__main__':
    os.makedirs(K+'/ham', exist_ok=True); P = pickle.load(open(W+'/ulke.pkl', 'rb')); M = shapely.union_all(P['MX', 'land']); shapely.prepare(M); B = indir.B
    kare = [tuple(map(int, f[:-4].split('_'))) for f in os.listdir(W+'/ham') if f.endswith('.npz') and not f.startswith('900_') and f.count('.') == 1]
    kare = [(i, j) for i, j in kare if M.intersects(shapely.box(i*B, j*B, (i+1)*B, (j+1)*B))]; print('kare', len(kare), flush=True)
    with ProcessPoolExecutor(4, max_tasks_per_child=20) as X: hata = [r[0] for r in X.map(al, kare) if r[1] == -2]
    assert not hata, hata
    say = 0
    for i, j in kare:
        f = f'{i}_{j}.npz'; z = dict(np.load(W+'/ham/'+f)); y = np.load(K+'/ham/'+f)
        if 'uc' in z or not len(y['a']): continue
        o = {k: np.concatenate([z[k], y[k]]) for k in ('a', 'b', 'km', 'v', 'xy')}; o['c'] = np.concatenate([z['c'], np.full(len(y['a']), 4, 'i1')])
        o['n'] = np.concatenate([z['n'], y['n'][1:]+z['n'][-1]]); o['uc'] = np.array(1); np.savez(W+'/ham/'+f, **o); say += len(y['a'])
        if os.path.exists(W+'/ek/'+f): os.remove(W+'/ek/'+f)
    print('eklenen parça', say)
