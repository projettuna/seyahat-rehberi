# ag.json: gerçek km ve hız (h: km başına maliyet x100, 0 bilinmiyor) -> çıktı
import sys,glob; import hazir as HZ; from saha import *
kk=np.zeros(E0);dd=np.zeros(E0);PJ=[]
for f in glob.glob(W+'/ek/*.npz'):
    e=np.load(f); q=np.flatnonzero(e['o'])
    if not len(q): continue
    z=np.load(W+'/ham/'+f.split('/')[-1]); n=z['n']; q=q[z['km'][q]>.02]; 
    if not len(q): continue
    m=(n[q]+n[q+1]-1)//2; (a,j),u=HZ.YT.query_nearest(shapely.points(merc(z['xy'][m])),all_matches=False,return_distance=True); u*=111.2*np.cos(np.radians(z['xy'][m][a,1]))
    # yalnız yolun kendisi (kenarın gerçek çizgisine 60 m): bağlantı kolları ve yandaki eski yol otoyolu yavaş gösterir
    y=u<.06; a,j=a[y],j[y]; j=HZ.YJ[j]; PJ.append(np.c_[j,z['km'][q][a],z['v'][q][a]])
# her kenarda en hızlı parçalar, yolun boyu (çift yolda iki katı) dolana kadar: fazlası bağlantı kolları, gişe ve yan yollardır
P=np.concatenate(PJ); P=P[np.lexsort((-P[:,2],P[:,0]))]; J=P[:,0].astype(int); top=np.bincount(J,P[:,1],E0); boy=np.array([YD[str(j)][1]/10 if YD.get(str(j)) and YD[str(j)][0] else 1e9 for j in range(E0)])
sin=np.where(top>1.5*boy,2,1)*boy; ilk=np.searchsorted(J,np.arange(E0)); K=np.r_[0,np.cumsum(P[:,1])]; al=np.clip(sin[J]-(K[:-1]-K[ilk[J]]),0,P[:,1]); np.add.at(kk,J,al); np.add.at(dd,J,al/P[:,2])
from uclar import uclar
UC=uclar(); h=[]
for j,e in enumerate(AG['e']):
    v=YD.get(str(j)); h.append(int(max(80,round(95/(kk[j]/dd[j])*100))) if e[4]<2 and v and v[0] and dd[j]>0 and kk[j]>.5*v[1]/10*.5 else 0)
    if e[4]<2 and v and v[0]: g=sum(UC.get(j,(0,0))); e[2]=round(v[1]/10+g,1) if g or v[1]<100 else round(v[1]/10)
from kaba import kaba
KB=kaba(h)
for j,r in KB.items():
    v=YD.get(str(j)); gercek=v and v[0]
    if r is None: h[j]=0 if gercek else 1900
    else: h[j]=int(min(1900,max(80,round(r[1]*95/60*100)))); AG['e'][j][2]=AG['e'][j][2] if gercek else round(r[0],1)
print('kaba kenar',len(KB),'yolu olmayan',sum(r is None for r in KB.values()))
A={k:v for k,v in AG.items() if k not in('h','uc','kr')}; A['h']=h; A['uc']=[x for j,v in sorted(UC.items()) for x in(j,round(v[0]*10),round(v[1]*10))]; json.dump(A,open(sys.argv[1],'w'),ensure_ascii=False,separators=(',',':')); h=np.array(h); print((h>0).sum(),np.percentile(h[h>0],[5,25,50,75,95]))
