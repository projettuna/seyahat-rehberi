import sys,time,os,pickle; from saha import *; from graf import *; from dij import *
from scipy.spatial import cKDTree
def blok(core,cik=None,Y=None,isk=None):
    """isk: bu sıradan sonraki yerler iskeledir; verilirse yalnız iskelelerden çevredeki yerlere giden yollar aranır"""
    x0,y0,x1,y1=core; t=time.time(); mx=1.6 if y0<52 else 2.2; my=1.1
    H=ham(x0-mx,y0-my,x1+mx,y1+my); id_,ii=np.unique(np.r_[H['a'],H['b']],return_inverse=True); m=len(H['a']); A,B=ii[:m],ii[m:]; N=len(id_)
    P=np.empty((N,2));P[A]=H['A'];P[B]=H['B']; bil=connected_components(coo_matrix((np.ones(m,bool),(A,B)),shape=(N,N)),directed=False)[1]; boy=np.bincount(bil); nu=np.full(N,-1); y_=H['c']<9; nu[A[y_]]=H['u'][y_];nu[B[y_]]=H['u'][y_]
    X=np.array([(y[2],y[3]) for y in Y]); ic=np.flatnonzero((X[:,0]>=x0-mx)&(X[:,0]<x1+mx)&(X[:,1]>=y0-my)&(X[:,1]<y1+my)); b=np.array([Y[i][4] for i in ic]); k=np.cos(np.radians((y0+y1)/2)); Q=np.c_[X[ic,0]*k,X[ic,1]]*111.2
    # yer -> aynı ülkedeki en yakın düğüm (büyük bileşen)
    yn=np.full(len(ic),-1);yd=np.full(len(ic),99.); yu=np.array([UK.index(Y[i][0]) if Y[i][0] in UK else -9 for i in ic])
    for u in np.unique(yu):
        if u<0: continue
        w=np.flatnonzero(yu==u); nn=np.flatnonzero((nu==u)&(boy[bil]>400))
        if not len(nn): continue
        T=cKDTree(np.c_[P[nn,0]*k,P[nn,1]]*111.2); d,n=T.query(Q[w])
        # yer.json'daki yol noktası (kaba ağda en yakın yol karşı kıyıdaysa) yalnız yerin yanında yol yoksa kullanılır
        for q in np.flatnonzero(d>1.5):
            v=Y[ic[w[q]]][6]
            if v: jj=T.query([v[0]*k*111.2,v[1]*111.2])[1]; e=np.hypot(*(T.data[jj]-Q[w[q]])); d[q],n[q]=(e,jj) if e<=8 else (d[q],n[q])
        yn[w]=nn[n]; yd[w]=d
    yn[yd>8]=-1; isk is not None and yn.__setitem__((ic>=isk)&(yd>2),-1); tut=np.zeros(N,bool); tut[yn[yn>=0]]=True; z,U,V=zincir(A,B,tut,N); dk=np.bincount(z,H['km']/H['v']*60); km=np.bincount(z,H['km']); iy=U>=0
    dug,uv=np.unique(np.r_[U[iy],V[iy]],return_inverse=True); ne=iy.sum(); zi=np.flatnonzero(iy); T=(uv[:ne],uv[ne:]); no=np.full(N+1,-1);no[dug]=np.arange(len(dug))
    cek=(X[ic,0]>=x0)&(X[ic,0]<x1)&(X[ic,1]>=y0)&(X[ic,1]<y1)&(yn>=0)&(ic>=(isk or 0)); S=np.flatnonzero(cek); hs=[set() for _ in ic]
    for mb,kk,en,sb in ((0,6,1.5,0),(3,4,5,0),(5,4,10,0),(7,2,20,1)):
        ho=np.flatnonzero((b>=mb)&(yn>=0)); so=S[b[S]>=sb]
        if len(ho)<2 or not len(so): continue
        d,n=cKDTree(Q[ho]).query(Q[so],k=min(len(ho),kk+14))
        for s,dd,nn in zip(so,d,n):
            q=nn[(dd>=en)&np.isfinite(dd)][:kk]; hs[s].update(ho[q].tolist())
    # her yönde (8 dilim) en yakın yer: aralarında başka yer olmayan komşular kaçmasın
    ho=np.flatnonzero(yn>=0); kk=min(len(ho),70)
    if kk>1 and len(S):
        d,n=cKDTree(Q[ho]).query(Q[S],k=kk)
        for s,dd,nn in zip(S,d,n):
            w=(dd<=30)&(dd>=1); nn=ho[nn[w]]; r=Q[nn]-Q[s]; yo=((np.arctan2(r[:,1],r[:,0])+np.pi)/(2*np.pi)*8).astype(int)%8; hs[s].update(nn[np.unique(yo,return_index=True)[1]].tolist())
    uz=np.flatnonzero((b>=4)&(yn>=0)); kt=cKDTree(Q[uz])
    kk_=np.flatnonzero((b>=3)&(yn>=0)); kn=cKDTree(Q[kk_])
    for s,(uzl,agc,r0,r1) in [(s,(uz,kt,60,100)) for s in S[b[S]>=2]]+[(s,(kk_,kn,30,60)) for s in S]:  # her yönde 60-100 km uzakta bir kasaba (uzun yola çıkış) ve 30-60 km uzakta bir kasaba (köyden orta uzaklığa)
        c=np.array(agc.query_ball_point(Q[s],r1)); 
        if not len(c): continue
        d=Q[uzl[c]]-Q[s]; r=np.hypot(*d.T); c,d=c[r>r0],d[r>r0]; yo=((np.arctan2(d[:,1],d[:,0])+np.pi)/(2*np.pi)*8).astype(int)%8
        for w in range(8):
            f=c[yo==w]
            if len(f): hs[s].add(int(uzl[f[np.argmax(b[uzl[f]])]]))
    src=[s for s in S if hs[s]]; hed=[no[yn[sorted(hs[s])]] for s in src]
    if not src: return None
    sn=[60+2.4*max(np.hypot(*(Q[h]-Q[s])) for h in hs[s]) for s in src]  # dakika: karşı kıyıdaki komşu için bütün bölge aranmasın
    ku=np.zeros(ne,int); w=dk[zi].copy()
    for tur in range(2):
        M=csr(len(dug),*T,w,km[zi]); gw,gk,hb=dij(M,no[yn[src]],hed,sn,True); ku[:]=0
        kullan(ku)
        w=dk[zi]*(1-.06*np.minimum(1,ku/30))
    al=np.flatnonzero(ku>0); f=np.zeros(z.max()+1,bool); f[zi[al]]=True; hm=f[z]
    r=dict(ham=H['id'][hm],yer=ic[S],yn=id_[yn[S]],yd=yd[S],P=P[yn[S]])
    print(core,'ham',m,'zincir',ne,'yer',len(S),'çift',len(gw),'kullanılan',len(al),'km',round(km[zi[al]].sum()),round(time.time()-t,1),flush=True)
    if cik: pickle.dump(r,open(cik,'wb'))
    return r
import ctypes as C
def kullan(ku):
    import dij as D
    D._l.kullan(ku.ctypes.data_as(C.c_void_p))
def is_iskele(q): a,n=q; blok((a[0],a[1],a[0]+3,a[1]+3),f'{W}/blok/iskele-{a[0]},{a[1]}.pkl',Y,n)
if __name__=='__main__':
    Y=yerler(ag_yukle()); os.makedirs(W+'/blok',exist_ok=True)
    if sys.argv[1:]==['iskele']:  # feribot iskeleleri: blok/iskele-*.pkl, karo.py ötekilerle birlikte okur
        n=len(Y); Y+=iskeleler(ag_yukle()); K=sorted({(int(y[2]//3)*3,int(y[3]//3)*3) for y in Y[n:]}); print('iskele',len(Y)-n,'bölge',len(K))
        from multiprocessing import get_context
        with get_context('fork').Pool(4) as p: p.map(is_iskele,[(a,n) for a in K],chunksize=1)
        sys.exit()
    if len(sys.argv)<2:  # kalan bölgelerin listesi: yer sayısı, bölge
        import collections
        for (x,y),n in collections.Counter((int(y[2]//3)*3,int(y[3]//3)*3) for y in Y if y[0] in UK).items():
            a=f'{x},{y},{x+3},{y+3}'
            if (BOLGE or x>=-12 and y>=33) and not os.path.exists(f'{W}/blok/{a}.pkl'): print(n,a)
    for a in sys.argv[1:]: blok(tuple(map(float,a.split(','))),W+'/blok/'+a+'.pkl',Y)
