# Fiyort, ırmak ve göl geçişleri: iki ucu da aynı kara parçasının yollarında olan, araba alan, karadan dolaşmaktan kısa süren feribotlar -> feribot.json
# Kullanım: feribot_sec.py <su.parquet> <etiket.json>   su.parquet: Overture'daki deniz hatları (subtype water); etiket.json: {OSM yol numarası: etiketler} (OKU.md)
# feribot.json satırı: [ad, OSM yolları, km, geçiş dakikası, bekleme dakikası, iki uçtaki yol kavşağının kimliği (Overture), [[boylam, enlem]…]]
import re,collections; from blok import *; import pyarrow.parquet as pq; from multiprocessing import Pool
YOLS={'trunk','primary','secondary','tertiary','unclassified','residential','service','road','yes','local'}
# elle dışarıda bırakılanlar (25.12.2026): yılın bir bölümünde çalışan ya da kışın araba almadığı bilinen hatlar, kıyı gemileri, yolcu botları, birkaç ada iskelesine uğrayan ya da bilgisi çelişkili hatlar; Svishtov–Zimnicea temmuz 2026'dan beri çalışmıyor (actualnosvishtov.com, 11.12.2026)
HARIC=re.compile('^(Hurtigruten|Geiranger|Bodrum - Datça|Odden - Ebeltoft|Mallaig|Ferry boat Moldova|Os–Malkenes|Skutvik|Helgøy|Judaberg|Vetlesand|Nordeide|Storfosna|Trandal|Solvorn|Hodnanes|Horsdal|Oldeide|Utbjoa|Stangnes|Horten - Moss - |Svishtov - Zimnichea)')
AY='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()
def araba(t):
    v=t.get('motorcar') or t.get('motor_vehicle') or t.get('vehicle'); ac=t.get('access')
    if ac=='no' or re.search(r'nur bei Hochwasser|bicycle|[Ss]easonal|[Ss]æson|[Ss]ommer',t.get('description','')+' '+t.get('note','')): return False
    if v: return v in('yes','designated','permissive')
    if ac in('no','private','permit') or t.get('hgv')=='no' and t.get('foot') and not t.get('ferry'): return False
    return t.get('ferry') in YOLS-{'yes','local'} or t.get('hgv')=='yes'
def mevsim(t):  # yılın bir bölümünde duran hat
    s=t.get('seasonal','no'); o=t.get('opening_hours','')+' '+t.get('service_times','')
    if s not in('no',): return True
    a=re.findall(r'\b('+'|'.join(AY)+r')\b(?:\s*\d+)?\s*-\s*(?:'+'|'.join(AY)+r')',o)
    if not a: return False
    g=set()
    for x,y in re.findall(r'\b('+'|'.join(AY)+r')\b(?:\s*\d+)?\s*-\s*\b('+'|'.join(AY)+r')\b',re.sub(r'[^;,]*\boff\b[^;,]*','',o)):
        i,j=AY.index(x),AY.index(y); g|={k%12 for k in range(i,(j if j>=i else j+12)+1)}
    return len(g)<12
def sure(t):
    d=t.get('duration','')
    if m:=re.fullmatch(r'(\d+):(\d+)(?::(\d+))?',d): return int(m[1])*60+int(m[2])+int(m[3] or 0)/60
    if m:=re.fullmatch(r'PT(?:(\d+)H)?(?:(\d+)M)?',d): return int(m[1] or 0)*60+int(m[2] or 0)
    if m:=re.fullmatch(r'(\d+)( ?min.*)?',d): return int(m[1])
    return None
def ara(t):
    d=t.get('interval',''); 
    if m:=re.fullmatch(r'(\d+):(\d+)(?::\d+)?',d): return int(m[1])*60+int(m[2])
    if m:=re.fullmatch(r'(\d+)',d): return int(m[1])
    return None
def oku(su,et):
    T=pq.read_table(su,columns=['names','connectors','geometry','sources']).to_pylist(); E=json.load(open(et)); P={};K=[];s=collections.Counter()
    for x in T:
        w=sorted({m[1] for q in x['sources'] if (m:=re.match(r'w(\d+)',q['record_id'] or ''))}); t=[E[i] for i in w if i in E]
        if not t or not all(map(araba,t)): s['araba almaz ya da bilinmiyor']+=1; continue
        if any(map(mevsim,t)): s['mevsimlik']+=1; continue
        g=shapely.get_coordinates(shapely.force_2d(shapely.from_wkb(x['geometry']))); d=np.hypot(np.diff(g[:,0])*np.cos(np.radians(g[:-1,1])),np.diff(g[:,1]))*111.2;L=np.r_[0,np.cumsum(d)]
        su_=[sure(z) for z in t if sure(z)]; ar=[ara(z) for z in t if ara(z)]; ad=(x['names'] or {}).get('primary') or t[0].get('name') or ''; c=x['connectors']
        for a,b in zip(c,c[1:]):
            u,v=a['at']*L[-1],b['at']*L[-1]
            if v-u<.02: continue
            f=lambda z:(float(np.interp(z,L,g[:,0])),float(np.interp(z,L,g[:,1]))); q=[f(u),*map(tuple,g[(L>u+1e-6)&(L<v-1e-6)].tolist()),f(v)]
            P[a['connector_id']]=q[0];P[b['connector_id']]=q[-1]; K.append((a['connector_id'],b['connector_id'],v-u,su_[0]*(v-u)/L[-1] if su_ else None,ar[0] if ar else None,ad,w,q))
    print(dict(s),'kalan parça',len(K)); return P,K
def bilesen():
    """büyük kara parçaları: düğüm kimliği -> parça (kıta 0, Büyük Britanya 1, İrlanda 2)"""
    a=[];b=[];X=[]
    for f in sorted(os.listdir(W+'/ek')):
        if f.startswith('900_'): continue
        z=np.load(W+'/ham/'+f);e=np.load(W+'/ek/'+f)
        if not len(e['o']): continue
        q=np.flatnonzero(gecer(z,e)); a.append(z['a'][q]);b.append(z['b'][q]); X.append(np.r_[z['xy'][z['n'][:-1][q]],z['xy'][z['n'][1:][q]-1]])
    aa,bb=map(np.concatenate,(a,b)); XX=np.concatenate([x[:len(q)] for x,q in zip(X,a)]+[x[len(q):] for x,q in zip(X,a)]); id_,ii=np.unique(np.r_[aa,bb],return_inverse=True); m=len(aa); N=len(id_); P=np.empty((N,2),'f4'); P[ii]=XX
    c=connected_components(coo_matrix((np.ones(m,bool),(ii[:m],ii[m:])),shape=(N,N)),directed=False)[1]; s=np.argsort(-np.bincount(c)); r=np.full(c.max()+1,9,'i1')
    for i,p in enumerate([(12.54,51.05),(-1.7,55.2),(-8,53)]): r[c[np.argmin((abs(P-p).sum(1))+(np.bincount(c)[c]<1e5)*99)]]=i
    k=r[c]<9; return P[k].astype(float),r[c][k],id_[k]
def karadan(t):
    G=_G[t]; x=np.array([p for g in G for p in(g[7][0],g[7][-1])])
    if not len(x): return []
    H=ham(x[:,0].min()-1.6,x[:,1].min()-1,x[:,0].max()+1.6,x[:,1].max()+1); f=H['c']<9; A_,B_=H['a'][f],H['b'][f]; id_,ii=np.unique(np.r_[A_,B_],return_inverse=True);m=len(A_);N=len(id_); M=csr(N,ii[:m],ii[m:],(H['km']/H['v']*60)[f],H['km'][f])
    ia=np.searchsorted(id_,[g[8] for g in G]);ib=np.searchsorted(id_,[g[9] for g in G]); w,l,_=dij(M,ia,[[z] for z in ib],300); return [(g,float(q),float(z)) for g,q,z in zip(G,w,l)]
if __name__=='__main__':
    P,K=oku(*sys.argv[1:3]); ad=list(P); no={k:i for i,k in enumerate(ad)}; X=np.array([P[k] for k in ad]); BP,BC,BI=bilesen(); U3=lambda p:np.c_[np.cos(np.radians(p[:,1]))*np.cos(np.radians(p[:,0])),np.cos(np.radians(p[:,1]))*np.sin(np.radians(p[:,0])),np.sin(np.radians(p[:,1]))]*6371.
    d,n=cKDTree(U3(BP)).query(U3(X)); der=collections.Counter(no[z] for k in K for z in k[:2]); uc=(d<.25)|((d<1.5)&np.array([der[i]==1 for i in range(len(ad))])); kom=collections.defaultdict(list)
    for j,k in enumerate(K): kom[no[k[0]]].append((no[k[1]],j,1)); kom[no[k[1]]].append((no[k[0]],j,0))
    import heapq; R={}
    for s in np.flatnonzero(uc):  # iskeleden iskeleye, arada başka iskeleye uğramadan
        q=[(0.,int(s),())]; g=set()
        while q:
            km,x,yo=heapq.heappop(q)
            if x in g or km>70: continue
            g.add(x)
            if x!=s and uc[x]:
                if BC[n[s]]==BC[n[x]] and s<x: R[int(s),x]=(km,yo)
                continue
            for y,j,yn in kom[x]: heapq.heappush(q,(km+K[j][2],y,yo+((j,yn),)))
    G=[]
    for (a,b),(km,yo) in R.items():
        L=[K[j] for j,_ in yo]; g=[]; [g.extend(k[7] if yn else k[7][::-1]) for k,(_,yn) in zip(L,yo)]
        dk=sum(k[3] if k[3] else k[2]/(9 if km<1.5 else 18)*60 for k in L)+(0 if any(k[3] for k in L) else 2); ar=[k[4] for k in L if k[4]]; bek=min(60,max(8,ar[0]/2+4)) if ar else 12 if km<1.5 else 18 if km<8 else 25
        dk=max(dk,km/(28 if km<12 else 50)*60+2); ad_=' / '.join(dict.fromkeys(k[5] for k in L if k[5]))
        if HARIC.match(ad_) or not ad_ and km>2.5: continue
        G.append((ad_,sorted({int(w) for k in L for w in k[6]}),round(km,2),round(dk,1),round(bek),0,0,g,BI[n[a]],BI[n[b]],round(float(d[a]),2),round(float(d[b]),2)))
    kar=collections.defaultdict(list); [kar[int(g[7][0][0]//2),int(g[7][0][1]//2)].append(g) for g in G]; _G=list(kar.values()); os.environ['OMP_NUM_THREADS']='1'; print('iskele çifti',len(G),flush=True)
    with Pool(4) as p: S=[r for l in p.imap_unordered(karadan,range(len(_G)),chunksize=1) for r in l]
    S=[(g,w,l) for g,w,l in S if not w<=g[3]+g[4]+3]; S.sort(key=lambda s:(s[0][3]+s[0][4])); T=[]
    for s in S:  # aynı hattın gidiş ve dönüş çizgisi bir kez
        p,q=np.array(s[0][7][0]),np.array(s[0][7][-1])
        if not any(min(max(abs(p-a).max(),abs(q-b).max()),max(abs(p-b).max(),abs(q-a).max()))<.004 for a,b in((np.array(t[0][7][0]),np.array(t[0][7][-1])) for t in T)): T.append(s)
    S=sorted(T,key=lambda s:(s[0][0],s[0][7][0]))
    f=lambda z:[[round(x,4),round(y,4)] for x,y in z]
    J_=[[g[0],g[1],g[2],g[3],g[4],str(int(g[8])),str(int(g[9])),f(shapely.get_coordinates(shapely.simplify(shapely.LineString(g[7]),.001)))] for g,_,_ in S]
    open(os.path.join(BU,'feribot.json'),'w').write('[\n'+',\n'.join(json.dumps(j,ensure_ascii=False,separators=(',',':')) for j in J_)+'\n]\n'); print('seçilen',len(S),'karadan yolsuz',sum(w!=w for _,w,_ in S))
