# bağımsız rastgele çiftler: gerçek ağdaki en hızlı ve en kısa yol; site ile karşılaştırma
import sys,json,subprocess; from blok import *
import os; PID=str(os.getpid())
def sina(core,n,yan=R+'/veri/yol/yan',tohum=5,agf=R+'/veri/yol/ag.json',yaz=8,enaz=0):
    x0,y0,x1,y1=core; Y=yerler(ag_yukle()); ns=len(AG['s']); X=np.array([(y[2],y[3]) for y in Y]); b=np.array([y[4] for y in Y]); rg=np.random.default_rng(tohum)
    ic=np.flatnonzero((X[:,0]>x0)&(X[:,0]<x1)&(X[:,1]>y0)&(X[:,1]<y1)&(b>=enaz)&np.array([y[0] in UK for y in Y])); H=ham(x0-1,y0-.7,x1+1,y1+.7); id_,ii=np.unique(np.r_[H['a'],H['b']],return_inverse=True); m=len(H['a']);A,B=ii[:m],ii[m:];N=len(id_)
    P=np.empty((N,2));P[A]=H['A'];P[B]=H['B']; bil=connected_components(coo_matrix((np.ones(m,bool),(A,B)),shape=(N,N)),directed=False)[1]; boy=np.bincount(bil); buy=np.flatnonzero(boy[bil]>400); k=np.cos(np.radians((y0+y1)/2))
    d,nn=cKDTree(P[buy]*[k*111.2,111.2]).query(X[ic]*[k*111.2,111.2]); yn=buy[nn]; al=d<4; ic,yn,d=ic[al],yn[al],d[al]
    a=rg.integers(0,len(ic),n*6);c=rg.integers(0,len(ic),n*6); D=np.hypot((X[ic[a],0]-X[ic[c],0])*k,X[ic[a],1]-X[ic[c],1])*111.2; q=np.flatnonzero((D>8)&(D<110))[:n]; a,c=a[q],c[q]
    hiz=csr(N,A,B,H['km']/H['v']*60,H['km']); kis_=csr(N,A,B,H['km'],H['km']); _,g,_=dij(hiz,yn[a],[[x] for x in yn[c]],600); _,s,_=dij(kis_,yn[a],[[x] for x in yn[c]],600); pay=1.25*(d[a]*(d[a]>.3)+d[c]*(d[c]>.3)); g+=pay;s+=pay
    L=[]
    for i,j in zip(ic[a],ic[c]): L.append([Y[i][0],round(X[i,0]*100),round(X[i,1]*100),Y[j][0],round(X[j,0]*100),round(X[j,1]*100),0,int(i) if i<ns else -1,int(j) if j<ns else -1])
    json.dump(L,open(W+'/cift'+PID+'.json','w')); q_=subprocess.run(['node',os.path.join(BU,'olc.js'),R,agf,yan,W+'/cift'+PID+'.json',W+'/cik'+PID+'.json'],capture_output=True,text=True); q_.returncode and print(q_.stderr[-500:]); r=json.load(open(W+'/cik'+PID+'.json'))
    r=np.array([np.nan if z is None else z[0] for z in r]); ok=np.isfinite(g); f=r[ok]/g[ok]-1
    bad=(r>g*1.1+2)|(r<s*.93-1.5); print(core,'n',ok.sum(),'yolsuz',np.isnan(r[ok]).sum(),'ortanca %',round(np.nanmedian(abs(f))*100,1),'%90lık',round(np.nanpercentile(abs(f),90)*100,1),'yanlış',round(np.mean(bad[ok]),3),'uzun',round(np.mean((r>g*1.1+2)[ok]),3))
    o=[i for i in np.argsort(-abs(r-g)) if bad[i] and ok[i]][:yaz]; print([(Y[ic[a[i]]][1],Y[ic[c[i]]][1],round(r[i]),round(g[i]),round(s[i])) for i in o])
if __name__=='__main__': sina(tuple(map(float,sys.argv[1].split(','))),int(sys.argv[2]),*(sys.argv[3:4]))
