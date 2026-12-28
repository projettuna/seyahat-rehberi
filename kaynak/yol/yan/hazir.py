# karo başına: uç ülkeleri (ua, ub) ve ana ağ çizgisi üstünde mi (o)
import sys,os,pickle,time
from saha import *
from multiprocessing import Pool
PO=pickle.load(open(W+'/ulke.pkl','rb')); POL={u:shapely.union_all(PO.get((u,'maritime'),[])+PO.get((u,'land'),[])) for u in UK}
YL=[];YJ=[]
for j,e in enumerate(AG['e']):
    if e[4]<2:
        q=yciz(j)
        if q is not None: YL.append(shapely.LineString(merc(q)));YJ.append(j)
YL=np.array(YL,dtype=object);YJ=np.array(YJ,dtype=int);YT=shapely.STRtree(YL)
def bir(f):
    ad=W+'/ek/'+f
    if os.path.exists(ad): return
    z=np.load(W+'/ham/'+f); n=z['n']; xy=z['xy'].astype(float); m=len(n)-1
    if not m: np.savez(ad,ua=np.zeros(0,'i1'),ub=np.zeros(0,'i1'),o=np.zeros(0,bool)); return
    P=xy[n[:-1]];Q=xy[n[1:]-1]; mi=(n[:-1]+n[1:]-1)//2; O=(xy[mi]+xy[np.minimum(mi+1,n[1:]-1)])/2
    kt=shapely.box(min(P[:,0].min(),Q[:,0].min())-.01,min(P[:,1].min(),Q[:,1].min())-.01,max(P[:,0].max(),Q[:,0].max())+.01,max(P[:,1].max(),Q[:,1].max())+.01); u=[np.full(m,-1,'i1'),np.full(m,-1,'i1')]
    for i,c in enumerate(UK):
        g=shapely.intersection(POL[c],kt)
        if g.is_empty: continue
        tam=g.equals(kt); shapely.prepare(g)
        for a,X in zip(u,(P,Q)): a[(a<0)&(True if tam else shapely.contains_xy(g,X))]=i
    o=np.ones(m,bool); lat=np.radians(P[:,1].mean())
    for X in (P,Q,O):
        s=np.flatnonzero(o); 
        if not len(s): break
        h=np.zeros(len(s),bool); h[YT.query(shapely.points(merc(X[s])),predicate='dwithin',distance=80/111200/np.cos(lat))[0]]=True; o[s]=h
    np.savez(ad+'.t.npz',ua=u[0],ub=u[1],o=o); os.rename(ad+'.t.npz',ad)
if __name__=='__main__':
    os.makedirs(W+'/ek',exist_ok=True); t=time.time(); F=[f for f in os.listdir(W+'/ham') if f.count('.')==1 and not os.path.exists(W+'/ek/'+f)]
    with Pool(int(sys.argv[1])) as p: p.map(bir,F,chunksize=1)
    print(len(F),time.time()-t)
