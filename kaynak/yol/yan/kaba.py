# ana ağın gerçek yolu bulunamamış çizgileri: Natural Earth uzunluğu yanıltır (Prizren–Tetovo 17 km görünürdü, yol yoktur). Uzunluk ve hız, iki ucu arasındaki gerçek en hızlı yoldan yazılır.
# Ucu yola uzaksa ya da arada yol yoksa hız 5 km/sa: yalnız başka hiçbir yol yoksa kullanılır, ağ kopmaz
from blok import *; from multiprocessing import Pool
KAP=set(J('ada.json')['kap']); D_=AG['d']; ucu=lambda k:(D_[2*k]/100,D_[2*k+1]/100)
def _kaba(j):
    e=AG['e'][j]; a,b=ucu(e[0]),ucu(e[1]); mx=max(.5,abs(a[0]-b[0])*.5); my=max(.35,abs(a[1]-b[1])*.5); yok=(j,None)
    try: H=ham(min(a[0],b[0])-mx,min(a[1],b[1])-my,max(a[0],b[0])+mx,max(a[1],b[1])+my)
    except ValueError: return yok
    if not len(H['a']): return yok
    id_,ii=np.unique(np.r_[H['a'],H['b']],return_inverse=True); m=len(H['a']);A,B=ii[:m],ii[m:];N=len(id_);Z=np.empty((N,2));Z[A]=H['A'];Z[B]=H['B']
    bil=connected_components(coo_matrix((np.ones(m,bool),(A,B)),shape=(N,N)),directed=False)[1]; buy=np.flatnonzero(np.bincount(bil)[bil]>400)
    if not len(buy): return yok
    k=np.cos(np.radians(a[1])); d,n=cKDTree(Z[buy]*[k*111.2,111.2]).query(np.array([a,b])*[k*111.2,111.2]); w,l,_=dij(csr(N,A,B,H['km']/H['v']*60,H['km']),buy[n[:1]],[[buy[n[1]]]],2000); kus=np.hypot((a[0]-b[0])*k,a[1]-b[1])*111.2
    if d.max()>3 or not np.isfinite(w[0]): return yok
    km=float(l[0]+d.sum()*1.25); return j,(max(km,kus),float(w[0]+d.sum()*1.25/40*60)/max(km,.1))
def kaba(h):
    """h: kenarların maliyeti -> {kenar: (km, km başına dakika) ya da None}"""
    L=[j for j,e in enumerate(AG['e']) if e[4]<2 and j not in KAP and e[2]>1 and not(YD.get(str(j)) and YD[str(j)][0] and h[j])]
    with Pool(4) as p: return dict(p.imap_unordered(_kaba,L,chunksize=2))
