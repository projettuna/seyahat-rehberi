import sys,glob,pickle,time,json,os; from birlestir import *
def kis(K,G,esik=.15):
    """zincirlerden kenar listesi; esik km'den kısa kenarların uçları birleştirilir, sonra yeniden eritilir"""
    iy=np.flatnonzero(K['U']>=0); km=np.bincount(K['z'],K['km']);dk=np.bincount(K['z'],K['dk']); ot=np.full(len(km),9);np.minimum.at(ot,K['z'],K['c']); uu=np.zeros(len(km),int);uu[K['z']]=K['u']
    E=[(km[k],dk[k],uu[k],ot[k],G[k],K['U'][k],K['V'][k],K['om'][k]) for k in iy]; N=K['N']; ata=np.arange(N); boy=np.zeros(N)
    def bul(x):
        while ata[x]!=x: ata[x]=ata[ata[x]]; x=ata[x]
        return x
    for e in sorted((e for e in E if e[0]<esik and e[2]<len(UK)),key=lambda e:e[0]):
        a,b=bul(e[5]),bul(e[6])
        if a!=b and boy[a]+boy[b]+e[0]<=.3:
            if K['bag'][b] and not K['bag'][a]: a,b=b,a
            ata[b]=a; boy[a]+=boy[b]+e[0]
    kok=np.array([bul(x) for x in range(N)]); bag=np.zeros(N,bool); bag[kok[K['bag']]]=True; YN=kok[K['YN']]
    K['kok']=kok; P=K['P']; en={}
    for e in E:
        a,b=kok[e[5]],kok[e[6]]
        if a==b: continue
        g=e[4]; 
        if a>b: a,b=b,a; g=g[::-1]
        f=en.get((a,b)); om=e[7] or bool(f and f[5])
        if not f or f[1]>e[1]: en[a,b]=(e[0],e[1],e[2],e[3],g[1:-1],om)
        elif om!=f[5]: en[a,b]=(*f[:5],om)
    tut=bag.copy(); tut[YN]=True; erit(en,tut,P); return en,bag,YN
def erit(en,tut,P):
    kom={}
    for (a,b) in en: kom.setdefault(a,set()).add(b);kom.setdefault(b,set()).add(a)
    for x in list(kom):
        if tut[x] or len(kom[x])!=2: 
            continue
        a,b=kom[x]
        if (min(a,b),max(a,b)) in en: 
            continue
        e=en[min(a,x),max(a,x)];f=en[min(x,b),max(x,b)]
        if e[2]!=f[2]: continue
        g=np.concatenate([e[4] if a<x else e[4][::-1],P[x][None],f[4] if x<b else f[4][::-1]]); en.pop((min(a,x),max(a,x)));en.pop((min(x,b),max(x,b))); g=g if a<b else g[::-1]
        en[min(a,b),max(a,b)]=(e[0]+f[0],e[1]+f[1],e[2],min(e[3],f[3]),g,e[5] or f[5]); kom[a].discard(x);kom[a].add(b);kom[b].discard(x);kom[b].add(a);del kom[x]
    # çıkmaz sokaklar (birleşme artığı)
    for x in list(kom):
        while x in kom and len(kom[x])==1 and not tut[x]: y=kom[x].pop(); en.pop((min(x,y),max(x,y))); kom[y].discard(x); del kom[x]; x=y
def yaz(en,bag,YN,K,yid,yd,dam,cik,TOL=.004,ad=None):
    P=K['P']; kal=np.zeros(K['N'],bool); kal[K['kok'][K['kal']]]=True; no=[]; N=K['N']; pn=np.full((N,2),np.nan); ok=~np.isnan(P[:,0]); pn[ok]=P[ok]
    KR={}
    def kr(n): return ad or (int(np.floor(pn[n,1])),int(np.floor(pn[n,0])))
    def al(t):
        if t not in KR: KR[t]=dict(n={},e=[],b=[],y=[])
        return KR[t]
    def dn(t,n): d=al(t)['n']; return d.setdefault(int(n),len(d))
    B=np.flatnonzero(bag&kal); bag=np.zeros(N,bool); bag[B]=True
    for (a,b),(km,dk,u,c,g,_) in sorted(en.items()):
        if a==b: continue
        t=kr(a); q=shapely.get_coordinates(shapely.simplify(shapely.LineString(np.vstack([pn[a],g,pn[b]])),TOL))[1:-1]; q=np.round(q*1e3).astype(int); o=np.round(pn[a]*1e3).astype(int); dd=np.diff(np.vstack([o,q]),axis=0).ravel().tolist() if len(q) else []
        al(t)['e'].append([dn(t,a),dn(t,b),max(1,round(km*100)),AG['u'].index(UK[u]) if u<len(UK) else 0,max(80,round(95/(km/dk*60)*100)) if dk>0 else 135,len(dd)//2,*dd])
    B=np.flatnonzero(bag); X=merc(P[B]); a,j=HZ.YT.query_nearest(shapely.points(X),all_matches=False); t_=shapely.line_locate_point(HZ.YL[j],shapely.points(X[a]),normalized=True); BG={}
    for i,jj,tt in zip(a,j,t_):
        e=int(HZ.YJ[jj]); L=HZ.YD[str(e)][1]/10; tt=float(tt); tt=0. if tt*L<.15 else 1. if (1-tt)*L<.15 else tt; BG[int(B[i])]=(e,round(tt*1e4))
    for t,k in KR.items():
        for n,i in list(k['n'].items()):
            if n in BG: k['b'].append([i,*BG[n]])
    for (h,n,d) in zip(yid,YN,yd):
        if np.isnan(pn[n,0]) or not kal[n]: continue
        t=kr(n); i=dn(t,n); k=al(t); k['y'].append([*h,i,max(0,round(d*100))])
        if n in BG and all(q[0]!=i for q in k['b']): k['b'].append([i,*BG[n]])
    os.makedirs(cik,exist_ok=True); top=0
    for t,k in KR.items():
        d=np.round(pn[list(k['n'])]*1e4).astype(int); dd=np.vstack([d[:1],np.diff(d,axis=0)]).ravel().tolist()
        s=json.dumps(dict(g=dam,ad=ad or '%d_%d'%t,d=dd,e=[x for e in k['e'] for x in e],b=[x for b in k['b'] for x in b],y=[x for y in k['y'] for x in y]),separators=(',',':'),ensure_ascii=False); top+=len(s); open(f'{cik}/{ad or "%d_%d"%t}.json','w').write(s)
    print('karo',len(KR),'bayt',top,'kenar',sum(len(k['e']) for k in KR.values()),'bağ',sum(len(k['b']) for k in KR.values())); return KR
def yanahtar(Y,i,ns):  # yer.json yeri: [x*100, y*100]; şehir: [-9999, sıra]; feribot iskelesi: [-9998, ada.json eklenmiş ağdaki düğüm]
    y=Y[i]; return (-9999,int(i)) if i<ns else (-9998,int(y[5])) if y[1]=='iskele' else (round(y[2]*100),round(y[3]*100))
def denizasiri(A,Y,yi,yd,kk):
    """karadan ulaşılmayan küçük adadaki yer ve iskele (True): karolarda adanın yolu olmadığından karşı kıyıya, denizin ötesine bağlanırlardı (Heybeliada, Ýdra, Groix); ada.json'daki kendi yollarında kalırlar. İskelesi anakara yolunun 200 m yakınında olan parça ada değildir (Bergen). kk: karodaki düğümü anakaraya karadan bağlı"""
    if BOLGE: return np.zeros(len(yi),bool)  # na: yer listesi yalnız yola ya da feribota bağlı yerlerdir (na_yer.py), ada yolları karelerdedir
    d=np.array(A['d']).reshape(-1,2)/100; E=[x for x in A['e'] if x[4]<2 or x[4]==3]; a,b=np.array([x[:2] for x in E]).T; c=connected_components(coo_matrix((np.ones(len(a),bool),(a,b)),shape=(len(d),)*2),directed=False)[1]; kuc=np.bincount(c)[c]<=100
    kuc&=~np.isin(c,[c[Y[i][5]] for i,k,q in zip(yi,yd,kk) if q and k<=.2 and Y[i][1]=='iskele'])
    def ciz(x): q=np.vstack([d[x[0]][None],np.array(x[5][:2*(len(x[5])//2)],float).reshape(-1,2)/100]).cumsum(0); return np.vstack([q,d[x[1]]])
    L=[shapely.linestrings(merc(ciz(x))) for x in E if x[4]<2 and kuc[x[0]]]; T=shapely.STRtree(L); o=[]
    for i,k in zip(yi,yd):
        y=Y[i]
        if y[1]=='iskele': o.append(bool(kuc[y[5]])); continue
        q=y[6] or y[2:4]; o.append(k>.3 and T.query_nearest(shapely.points(merc(q))[0],return_distance=True)[1][0]*111.2*np.cos(np.radians(q[1]))<k-.3)
    o=np.array(o,bool)&kk; print('deniz aşırı',sorted({(Y[i][0],Y[i][1]) for i in np.asarray(yi)[o]})); return o
if __name__=='__main__':
    t=time.time(); Y=yerler(ag_yukle()); Y+=iskeleler(ag_yukle()); ns=len(AG['s']); F=[f for f in (pickle.load(open(f,'rb')) for f in glob.glob(W+'/blok/*.pkl')) if f]; om=np.unique(pickle.load(open(W+'/omurga.pkl','rb'))['ham']); ids=np.concatenate([f['ham'] for f in F]+[om]); yn,yi,yd,yP=[np.concatenate([f[k] for f in F]) for k in('yn','yer','yd','P')]; del F
    K=birles(ids,yn,om); K['P'][K['YN']]=yP; print('birles',time.time()-t,flush=True); G=cizgiler(K); K['g']=None; print('çizgi',time.time()-t,flush=True); en,bag,YN=kis(K,G); print('kenar',len(en),time.time()-t,flush=True); cik=sys.argv[1]
    kk=np.zeros(K['N'],bool); kk[K['kok'][K['kal']]]=True; kr=~denizasiri(ag_yukle(),Y,yi,yd,kk[YN]); yaz(en,bag,YN[kr],K,[yanahtar(Y,i,ns) for i in yi[kr]],yd[kr],'x',cik); print(time.time()-t,flush=True)
    # ana.json: büyük şehirler arası yollar; ana ağa yalnız kullanılan kavşaklarda bağlanır
    bo=np.zeros(K['N'],bool); bo[K['kok'][K['bago']]]=True; ea={k:v for k,v in en.items() if v[5]}; erit(ea,bo&bag,K['P']); gor=np.zeros(K['N'],bool); gor[[x for k in ea for x in k]]=True; print('ana kenar',len(ea),'km',sum(e[0] for e in ea.values()))
    yaz(ea,bag&bo&gor,YN[:0],K,[],yd[:0],'x',cik,ad='ana'); print(time.time()-t)
