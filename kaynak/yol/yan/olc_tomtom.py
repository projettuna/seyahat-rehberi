# ttsina.py <ülke başına çift> <uzun çift> <tohum> [yan]: her ülkeden rastgele çiftler, sayfa ile TomTom (yalnız denetim; sonucu veriye girmez)
import sys,json,subprocess,os; from saha import *; import tomtom as tt
nu,nz,to=map(int,sys.argv[1:4]); yan=sys.argv[4] if len(sys.argv)>4 else R+'/veri/yol/yan'
Y=yerler(ag_yukle()); ns=len(AG['s']); X=np.array([(y[2],y[3]) for y in Y]); b=np.array([y[4] for y in Y]); u=np.array([y[0] for y in Y]); rg=np.random.default_rng(to); L=[]
D=lambda i,J:np.hypot((X[J,0]-X[i,0])*np.cos(np.radians(X[i,1])),X[J,1]-X[i,1])*111.2
kara=np.array(json.load(open(W+'/kara.json')),bool) if os.path.exists(W+'/kara.json') else np.ones(len(Y),bool)
for c in UK:
    I=np.flatnonzero((u==c)&kara)
    if not len(I): continue
    for _ in range(nu*30):
        i=rg.choice(I); J=np.flatnonzero(kara&np.isin(u,UK)&(abs(X[:,1]-X[i,1])<1)&(abs(X[:,0]-X[i,0])<2)); d=D(i,J); J=J[(d>8)&(d<110)]
        if len(J): L.append((i,int(rg.choice(J)),c))
        if sum(l[2]==c for l in L)>=nu: break
I=np.flatnonzero((b>=8)&kara&np.isin(u,UK))
for _ in range(nz):
    i=rg.choice(I); J=I; d=D(i,J); J=J[(d>150)&(d<1000)]; L.append((i,int(rg.choice(J)),'uzun'))
P=[]
for i,j,_ in L: P.append([Y[i][0],round(X[i,0]*100),round(X[i,1]*100),Y[j][0],round(X[j,0]*100),round(X[j,1]*100),0,int(i) if i<ns else -1,int(j) if j<ns else -1])
json.dump(P,open(W+'/ttp.json','w')); q=subprocess.run(['node',os.path.join(BU,'olc.js'),R,R+'/veri/yol/ag.json',yan,W+'/ttp.json',W+'/ttc.json'],capture_output=True,text=True); print(q.stdout,q.stderr[-300:]); R=json.load(open(W+'/ttc.json'))
T=[(tuple(X[i]),tuple(X[j])) for i,j,_ in L]; f=tt.toplu(T); s=tt.toplu(T,'short'); G={}; K=[]
for (i,j,c),r,a,z in zip(L,R,f,s):
    if not a or not z: continue
    if not r: K.append((99,c,Y[i][1],Y[i][0],Y[j][1],Y[j][0],None,round(a[0]))); continue
    fk=0 if min(z[0],a[0])*.95<=r[0]<=max(z[0],a[0])*1.05 else min(abs(r[0]/a[0]-1),abs(r[0]/z[0]-1)); G.setdefault(c,[]).append((abs(r[0]/a[0]-1),fk)); 
    if fk>.1 and min(abs(r[0]-a[0]),abs(r[0]-z[0]))>3: K.append((round(fk,2),c,Y[i][1],Y[i][0],Y[j][1],Y[j][0],round(r[0]),round(a[0]),round(z[0]),r[1]))
A=[x for g in G.values() for x in g]; print('n',len(A),'ortanca %',round(np.median([a[0] for a in A])*100,1),'aralık dışı >%10',round(np.mean([a[1]>.1 for a in A]),3)); print({c:(len(g),round(np.median([a[0] for a in g])*100,1),sum(a[1]>.1 for a in g)) for c,g in G.items()})
for k in sorted(K,key=lambda k:-k[0]): print(*k)
