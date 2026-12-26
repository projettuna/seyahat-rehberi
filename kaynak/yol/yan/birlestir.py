import sys,glob,pickle,time,json; from saha import *; from graf import *
import hazir as HZ
from multiprocessing import Pool
def anakara():
    e=np.array([(x[0],x[1]) for x in AG['e'] if x[4]<2 or x[4]==3 or BOLGE and x[4]==2]); c=connected_components(coo_matrix((np.ones(len(e),bool),(e[:,0],e[:,1])),shape=(N0,N0)),directed=False)[1]; s=np.bincount(c); print('ağ parçaları',sorted(s)[-8:]); return np.array([s[c[x[0]]]>=(2 if BOLGE else 100) for x in AG['e']])
def _kare(t):
    ids,s0,s1,kk,om=_B; k=kk[t]; q=ids[s0[t]:s1[t]]; f=f'{k//1000-OF}_{k%1000-OF}.npz'; z=np.load(W+'/ham/'+f);e=np.load(W+'/ek/'+f); w0=np.isin(q,om); q=q%10**7; n=z['n']; xy=z['xy'].astype(float); a_,b_=z['a'],z['b']; o=e['o']; cv=np.unique(np.r_[a_[o],b_[o]])
    qo=q[o[q]]; w=qo[w0[o[q]]]; J=np.full(len(qo),-1)
    if len(qo): i_,j_=HZ.YT.query_nearest(shapely.points(merc(xy[(n[qo]+n[qo+1]-1)//2])),all_matches=False); J[i_]=HZ.YJ[j_]
    w0=w0[~o[q]]; q=q[~o[q]]; bo=n[q+1]-n[q]; ii=np.repeat(n[q]-np.r_[0,np.cumsum(bo)[:-1]],bo)+np.arange(bo.sum())
    return (np.r_[a_[q],a_[qo]],np.r_[b_[q],b_[qo]],np.r_[np.full(len(q),-1),J]),cv,np.r_[a_[w],b_[w]],(w0,a_[q],b_[q],z['km'][q].astype(float),z['v'][q].astype(float),z['c'][q],e['ua'][q]),xy[ii],np.cumsum(bo)[:-1]
def birles(ids,yern,om=np.zeros(0,int)):
    """ids: kullanılan ham parça numaraları; yern: korunacak düğüm kimlikleri -> katman"""
    global _B; ids=np.unique(ids); ks=ids//10**7; kk=np.unique(ks); _B=(ids,np.searchsorted(ks,kk),np.searchsorted(ks,kk,'right'),kk,om); 
    with Pool(4) as p: R=p.map(_kare,range(len(kk)),chunksize=1)
    TUM=[r[0] for r in R]; CV=[r[1] for r in R]; CVO=[r[2] for r in R]; L=[(*r[3],np.split(r[4],r[5]) if len(r[3][0]) else [])  for r in R]; del R
    omb,a,b,km,v,c,u=[np.concatenate([l[k] for l in L]) for k in range(7)]; g=[x for l in L for x in l[7]]; del L
    id_,ii=np.unique(np.r_[a,b,yern],return_inverse=True); m=len(a);A,B,YN=ii[:m],ii[m:2*m],ii[2*m:]; N=len(id_); CV=np.unique(np.concatenate(CV)); bag=np.isin(id_,CV)
    tut=bag.copy(); tut[YN]=True; un=np.full(N,99);un[A]=u; ux=np.zeros(N,bool); ux[A]|=un[A]!=u; ux[B]|=un[B]!=u; un2=un.copy(); un2[B]=u; ux|=(un2!=un)&(un!=99); tut|=ux
    P=np.full((N,2),np.nan); P[A]=[x[0] for x in g];P[B]=[x[-1] for x in g]
    # yalnız anakara ağına (ve GB, IE) karadan bağlı parçalar: ayrı adaların yolları ada.json'da
    ta,tb,tj=[np.concatenate([t[k] for t in TUM]) for k in range(3)]; tid,ti=np.unique(np.r_[ta,tb],return_inverse=True); bl=connected_components(coo_matrix((np.ones(len(ta),bool),(ti[:len(ta)],ti[len(ta):])),shape=(len(tid),)*2),directed=False)[1]
    AK=anakara(); iyi=np.zeros(bl.max()+1,bool); oy=np.zeros((bl.max()+1,2)); w=tj>=0; np.add.at(oy,(bl[ti[:len(ta)]][w],AK[tj[w]].astype(int)),1); iyi=oy[:,1]>oy[:,0]; kal=np.isin(id_,tid[iyi[bl]]); print('ada/kopuk düğüm',(~kal).sum(),'/',N)
    z,U,V=zincir(A,B,tut,N); U[~kal[np.maximum(U,0)]]=-1; return dict(kal=kal,om=np.bincount(z,km*omb)>.5*np.bincount(z,km),bago=np.isin(id_,np.concatenate(CVO)),a=A,b=B,km=km,dk=km/v*60,u=u,c=c,g=g,z=z,U=U,V=V,P=P,bag=bag,YN=YN,N=N,id=id_)
def cizgiler(K,tol=.0015):
    """zincirlerin birleşik çizgisi (U'dan V'ye)"""
    global _K; z=K['z']; o=np.argsort(z,kind='stable'); bas=np.r_[0,np.cumsum(np.bincount(z))]; _K=(K,o,bas,tol); n=len(bas)-1
    with Pool(3) as p: return [x for l in p.imap(_ciz,[(i,min(i+20000,n)) for i in range(0,n,20000)]) for x in l]
def _ciz(ar):
    K,o,bas,tol=_K; R=[None]*(ar[1]-ar[0]); A,B=K['a'],K['b']
    for k in range(*ar):
        if K['U'][k]<0: continue
        e=o[bas[k]:bas[k+1]]; x=K['U'][k]
        if len(e)==1: q=K['g'][e[0]]; R[k-ar[0]]=q if A[e[0]]==x else q[::-1]; continue
        kom={}
        for j in e: kom.setdefault(A[j],[]).append(j);kom.setdefault(B[j],[]).append(j)
        p=[];j=None
        for _ in e:
            j2=[y for y in kom[x] if y!=j][0]; q=K['g'][j2]; q=q if A[j2]==x else q[::-1]; p.append(q if not p else q[1:]); x=B[j2] if A[j2]==x else A[j2]; j=j2
        R[k-ar[0]]=np.concatenate(p)
    return [None if r is None else shapely.get_coordinates(shapely.simplify(shapely.LineString(r),tol)) for r in R]
