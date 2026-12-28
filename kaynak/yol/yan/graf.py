import numpy as np, os, json, shapely
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from saha import W,BU,UK,SCH,OF,EK_AD
def izin(a,b):  # sınırı ara yoldan geçilebilir mi (Schengen içi, GB-IE)
    s=np.array([u in SCH for u in UK]+[False]); g=np.array([u in('GB','IE') for u in UK]+[False]); return (a==b)&(a>=0)|(s[a]&s[b])|(g[a]&g[b])
# Schengen dışı sınırda ara yoldan geçilebilen kapılar (sinir.json: açık veride sınır kapısı işaretli, birincil ve üstü yollar ile elle bakılmış ikincil ve üçüncü derece yollar)
KAPI=shapely.STRtree(shapely.points([k[1:3] for k in json.load(open(os.path.join(BU,f'sinir{EK_AD}.json')))]))
def gecer(z,e):
    ua,ub=e['ua'],e['ub']; ok=izin(ua,ub)|(e['o']&(ua>=0)&(ub>=0)); q=np.flatnonzero(~ok&(ua>=0)&(ub>=0)&(z['c']<=4))
    if len(q): n=z['n']; m=z['xy'][n[q]+(n[q+1]-n[q])//2]; i=KAPI.query(shapely.points(m),predicate='dwithin',distance=.0001 if EK_AD else .003)[0]; ok[q[i]]=True
    return ok&(z['a']!=z['b'])
def ham(x0,y0,x1,y1):
    L=[];T=[]
    # 900_900: arabalı geçişler (feribot.py), sınıfı 9, ülkesi len(UK)
    for i,j in [(900,900)]+[(i,j) for i in range(int(np.floor(x0/2)),int(np.ceil(x1/2))) for j in range(int(np.floor(y0/2)),int(np.ceil(y1/2)))]:
            f=f'{i}_{j}.npz'
            if not os.path.exists(W+'/ek/'+f): continue
            z=np.load(W+'/ham/'+f); e=np.load(W+'/ek/'+f)
            if not len(e['o']): continue
            n=z['n'];xy=z['xy']; ua,ub,o=e['ua'],e['ub'],e['o']; ok=gecer(z,e)
            if i==900: p,r=xy[n[:-1]],xy[n[1:]-1]; ok&=(np.minimum(p[:,0],r[:,0])>=x0)&(np.maximum(p[:,0],r[:,0])<=x1)&(np.minimum(p[:,1],r[:,1])>=y0)&(np.maximum(p[:,1],r[:,1])<=y1)
            q=np.flatnonzero(ok); L.append((z['a'][q],z['b'][q],z['km'][q],z['v'][q],z['c'][q],ua[q],o[q],xy[n[:-1][q]],xy[n[1:][q]-1])); T.append((np.int64(i+OF)*1000+j+OF)*10**7+q)
    r=[np.concatenate([l[k] for l in L]) for k in range(9)]; return dict(a=r[0],b=r[1],km=r[2].astype(float),v=r[3].astype(float),c=r[4],u=r[5],o=r[6],A=r[7].astype(float),B=r[8].astype(float),id=np.concatenate(T))
HK=np.array([0,0,0,0,0])
def hizla(v,c): return v
def zincir(A,B,tut,N):
    """iki komşulu (ve tut olmayan) düğümler üzerinden zincir numarası ve uçları"""
    m=len(A); der=np.bincount(np.r_[A,B],minlength=N); ara=(der==2)&~tut
    # aynı ara düğümdeki iki kenarı birleştir
    o=np.argsort(np.r_[A,B],kind='stable'); bas=np.r_[0,np.cumsum(der)]; x=np.flatnonzero(ara); p=o[bas[x]]%m; q=o[bas[x]+1]%m
    k,z=connected_components(coo_matrix((np.ones(len(x),bool),(p,q)),shape=(m,m)),directed=False)
    s=np.r_[A,B]; ue=~ara[s]; zz=np.r_[z,z][ue]; ss=s[ue]; oo=np.lexsort((ss,zz)); zz,ss=zz[oo],ss[oo]; say=np.bincount(zz,minlength=k); ilk=np.r_[0,np.cumsum(say)][:-1]
    iyi=say==2; U=np.full(k,-1);V=np.full(k,-1); U[iyi]=ss[ilk[iyi]];V[iyi]=ss[ilk[iyi]+1]; return z,U,V
