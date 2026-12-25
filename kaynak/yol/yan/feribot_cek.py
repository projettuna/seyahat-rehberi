# Feribot hatlarının ham verisi: Overture'daki deniz ve ırmak hatları (subtype water) ve bunların OpenStreetMap etiketleri (araba alır mı, süre, mevsim)
# Kullanım: feribot_cek.py <su.parquet> <etiket.json>   İkisi de varsa yalnız eksik yolların etiketini okur. Etiketler bütün dünya dosyasından, dosyayı indirmeden yol numarasıyla ikili aramayla okunur.
import requests,struct,zlib,re,bisect,json,time,threading,sys,os,concurrent.futures as cf,multiprocessing as mp
import pyarrow.compute as pc,pyarrow.dataset as ds,pyarrow.fs as pf,pyarrow.parquet as pq
S='2026-12-16.0'; U='https://osm-pds.s3.amazonaws.com/2026/planet-261221.osm.pbf'; N=96568245666; L=threading.local()   # N: dosyanın boyu; sürüm değişince ikisi birlikte değişir
def al(a,n):
    if not hasattr(L,'s'): L.s=requests.Session()
    for i in range(5):
        try:
            r=L.s.get(U,headers={'Range':f'bytes={a}-{min(N,a+n)-1}'},timeout=60)
            if r.status_code==206: return r.content
        except Exception as e: time.sleep(1+i)
    raise IOError(a)
def vi(b,p):
    r=s=0
    while 1:
        c=b[p];p+=1;r|=(c&127)<<s;s+=7
        if c<128:return r,p
def alan(b):
    p=0
    while p<len(b):
        k,p=vi(b,p);t=k&7
        if t==0:v,p=vi(b,p)
        elif t==2:n,p=vi(b,p);v=b[p:p+n];p+=n
        elif t==5:v=b[p:p+4];p+=4
        elif t==1:v=b[p:p+8];p+=8
        yield k>>3,v
def paket(b):
    p=0;o=[]
    while p<len(b): v,p=vi(b,p);o.append(v)
    return o
def blob(a):
    """a'dan sonraki ilk OSMData blobu: (başı, sonu, türü, ilk id, yol sözlüğü yapıcı)"""
    P0=1<<17;b=al(a,P0)
    while 1:
        i=b.find(b'\x0a\x07OSMData')
        if i>=4: break
        a+=len(b)-16; b=al(a,1<<20)
    hl=struct.unpack('>I',b[i-4:i])[0]; ds=[v for k,v in alan(b[i:i+hl]) if k==3][0]; s=a+i-4; e=a+i+hl+ds; g=b[i+hl:i+hl+ds]
    if len(g)<ds: g+=al(a+len(b),ds-len(g))
    z=[v for k,v in alan(g) if k==3]
    if not z: raise ValueError([k for k,_ in alan(g)])
    return s,e,zlib.decompress(z[0])
def ilk(d):
    for k,v in alan(d):
        if k==2:
            for q,w in alan(v):
                if q==3:
                    return vi(w,1)[0]
                return -1 if q<3 else 1<<60
    return -1
def coz(d,ids):
    ids=set(ids);st=[];o={}
    for k,v in alan(d):
        if k==1: st=v
        elif k==2:
            for q,w in alan(v):
                if q==3:
                    i=vi(w,1)[0]
                    if i in ids: o[i]=w
    if o:
        S=[x for _,x in alan(st)]
        for i,w in o.items():
            f={x:y for x,y in alan(w) if x in(2,3)}; o[i]={S[m].decode():S[n].decode() for m,n in zip(paket(f.get(2,b'')),paket(f.get(3,b'')))}
    return o
def isle(j):
    R={}
    def g(ids,lo,hi):   # lo: blob başı, bu blobun ilk kimliği <= ids[0]
        if not ids: return
        if hi-lo<6<<20:
            while ids and lo<hi:
                s,e,d=blob(lo);R.update(coz(d,ids));ids=[i for i in ids if i not in R];lo=e
            return
        m=(lo+hi)//2;s,e,d=blob(m)
        if s>=hi: return g(ids,lo,m)
        f=ilk(d);g([i for i in ids if i<f],lo,s);g([i for i in ids if i>=f],s,hi)
    def cal(j):
        try: g(*j)
        except Exception as x: print('hata, okunamadı:',j[0],x,flush=True)
    with cf.ThreadPoolExecutor(12) as ex: list(ex.map(cal,j))
    return R
if __name__=='__main__':
    t=time.time();o1,o2=sys.argv[1:3];f=lambda k:pc.field('bbox',k)
    if not os.path.exists(o1):
        D=ds.dataset(f'overturemaps-us-west-2/release/{S}/theme=transportation/type=segment',filesystem=pf.S3FileSystem(region='us-west-2',anonymous=True),format='parquet')
        pq.write_table(D.to_table(filter=(f('xmin')>=-12)&(f('xmin')<46)&(f('ymin')>=34)&(f('ymin')<72)&(pc.field('subtype')=='water')),o1)
    W=sorted({int(re.match(r'w(\d+)',s['record_id'])[1]) for x in pq.read_table(o1,columns=['sources'])['sources'].to_pylist() for s in x or [] if re.match(r'w\d+',s['record_id'] or '')})
    R=json.load(open(o2)) if os.path.exists(o2) else {}; W=[w for w in W if str(w) not in R]; print(len(W),'yol okunacak',flush=True)
    P=[int(N*(.66+.335*i/500)) for i in range(500)]   # kaba dizin: yolların durduğu bölüm
    def b(a): s,e,d=blob(a);return ilk(d),s
    with cf.ThreadPoolExecutor(32) as ex: Q=sorted(set(q for q in ex.map(b,P) if q[0]<1<<60))
    F=[q[0] for q in Q];J={}
    for w in W: J.setdefault(bisect.bisect_right(F,w)-1,[]).append(w)
    JL=[(l,Q[max(i,0)][1],Q[i+1][1] if i+1<len(Q) else int(N*.999)) for i,l in J.items()]
    with mp.Pool(6) as p:
        for r in p.imap_unordered(isle,[JL[k:k+12] for k in range(0,len(JL),12)]): R.update({str(k):v for k,v in r.items()})
    json.dump(R,open(o2,'w'),ensure_ascii=False);print(len(R),'yolun etiketi;',sum(str(w) not in R for w in W),'okunamadı',round(time.time()-t),'sn')
