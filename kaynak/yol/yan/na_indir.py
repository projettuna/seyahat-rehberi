# Kuzey Amerika (US, CA, MX) ham yolları: ülke sınırları -> <iş klasörü>/ulke.pkl, yollar -> <iş klasörü>/ham/x_y.npz (biçim ve süzgeç indir.py ile aynı).
# Kullanım: YAN_IS=/tmp/na python3 na_indir.py   (yarıda kalırsa yeniden koşulur, biten kare atlanır)
import os, sys, pickle
from concurrent.futures import ProcessPoolExecutor
import pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf, shapely
from indir import bir, W, S, B
KUTU = (-170, 14, -52, 72)  # Aleut adalarının 180. boylamı aşan ucu yolsuz sayılır

def ulkeler():
    f = W + '/ulke.pkl'
    if os.path.exists(f): return pickle.load(open(f, 'rb'))
    D = ds.dataset(f'overturemaps-us-west-2/release/{S}/theme=divisions/type=division_area', filesystem=pf.S3FileSystem(region='us-west-2', anonymous=True), format='parquet')
    T = D.to_table(columns=['country', 'class', 'geometry'], filter=(pc.field('subtype') == 'country') & pc.field('country').isin(['US', 'CA', 'MX']))
    o = {}
    for r in T.to_pylist():
        g = shapely.make_valid(shapely.simplify(shapely.clip_by_rect(shapely.from_wkb(r['geometry']), *KUTU), .0002))
        o.setdefault((r['country'], r['class']), []).append(g)
    pickle.dump(o, open(f, 'wb'))
    return o

def kareler(o):
    P = shapely.union_all([g for (u, c), l in o.items() if c == 'land' for g in l]); shapely.prepare(P)
    x0, y0, x1, y1 = KUTU
    return [(i, j) for i in range(x0 // B, x1 // B) for j in range(y0 // B, y1 // B) if P.intersects(shapely.box(i*B, j*B, (i+1)*B, (j+1)*B))]

if __name__ == '__main__':
    os.makedirs(W + '/ham', exist_ok=True)
    k = kareler(ulkeler()); print('kare', len(k), flush=True)
    kalan = [t for t in k if not os.path.exists(f'{W}/ham/{t[0]}_{t[1]}.npz')]
    print('kalan', len(kalan), flush=True)
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 4  # bellek: yoğun karede süreç başına ~3 GB; "process terminated" olursa azalt
    with ProcessPoolExecutor(n, max_tasks_per_child=20) as X:
        hata = [r[0] for r in X.map(bir, kalan) if r[1] == -2]
    print('hata', hata, flush=True)
