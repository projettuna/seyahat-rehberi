# anakara yolları: 2 derecelik karolar halinde parça parça (kavşaktan kavşağa) -> <iş klasörü>/ham/x_y.npz
import json,sys,os,time
import numpy as np, pyarrow as pa, pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf, shapely
from concurrent.futures import ProcessPoolExecutor
from saha import W,R
B=2; S='2026-12-16.0'
SIN=['motorway','trunk','primary','secondary','tertiary']
HIZ=[112,88,68,58,46]
def karolar():
    H=json.load(open(R+'/veri/yol/harita.json')); k=set()
    for u,rs in H.items():
        if u in('IS','FO'): continue
        for r in rs:
            x,y=r[0],r[1]; k.add((x//100//B,y//100//B))
            for j in range(2,len(r),2):
                x+=r[j];y+=r[j+1];k.add((int(x//(100*B)),int(y//(100*B))))
            # iç karolar
            xs=[r[0]];ys=[r[1]]
            for j in range(2,len(r),2): xs.append(xs[-1]+r[j]);ys.append(ys[-1]+r[j+1])
            P=shapely.Polygon(list(zip(xs,ys))).buffer(0) if len(xs)>3 else None
            if P:
                a,b,c,d=P.bounds
                for i in range(int(a//(100*B)),int(c//(100*B))+1):
                    for j in range(int(b//(100*B)),int(d//(100*B))+1):
                        if P.intersects(shapely.box(i*100*B,j*100*B,(i+1)*100*B,(j+1)*100*B)): k.add((i,j))
    return sorted((int(i),int(j)) for i,j in k if -12<=i*B<45.5 and 34<=j*B<72)
def bir(t):
    i,j=t; ad=f'{W}/ham/{i}_{j}.npz'
    if os.path.exists(ad): return t,-1,0
    t0=time.time(); f=lambda k:pc.field('bbox',k)
    x0,y0,x1,y1=i*B,j*B,(i+1)*B,(j+1)*B
    for dene in range(4):
        try:
            D=ds.dataset(f'overturemaps-us-west-2/release/{S}/theme=transportation/type=segment',filesystem=pf.S3FileSystem(region='us-west-2',anonymous=True),format='parquet')
            T=D.to_table(columns={'c':pc.field('class'),'k':pc.field('connectors'),'a':pc.field('access_restrictions'),'h':pc.field('speed_limits'),'f':pc.field('road_flags'),'s':pc.field('road_surface'),'g':pc.field('geometry'),'x':f('xmin'),'y':f('ymin')},
              filter=(f('xmin')>=x0)&(f('xmin')<x1)&(f('ymin')>=y0)&(f('ymin')<y1)&pc.field('class').isin(SIN)&(pc.field('subtype')=='road')); break
        except Exception as e: print('yeniden',t,str(e)[:80],flush=True); time.sleep(3)
    else: return t,-2,0
    A=[];Bk=[];KM=[];V=[];C=[];XY=[];N=[0]; ins=0
    for b in T.to_batches(max_chunksize=20000):
        G=shapely.force_2d(shapely.from_wkb(b.column('g').to_numpy(zero_copy_only=False)))
        for q,(c,k,a,h,fl,s) in enumerate(zip(*(b.column(n).to_pylist() for n in 'ckahfs'))):
            if any(z['access_type']=='denied' and not (z.get('when') and any(z['when'].values())) and not z.get('between') for z in a or []): continue
            ci=SIN.index(c); v=HIZ[ci]
            hs=[z['max_speed']['value']*(1.609 if z['max_speed']['unit']=='mph' else 1)*((z.get('between') or (0,1))[1]-(z.get('between') or (0,1))[0]) for z in h or [] if z.get('max_speed') and not (z.get('when') or {}).get('vehicle') and not (z.get('when') or {}).get('during')]
            hw=[(z.get('between') or (0,1))[1]-(z.get('between') or (0,1))[0] for z in h or [] if z.get('max_speed') and not (z.get('when') or {}).get('vehicle') and not (z.get('when') or {}).get('during')]
            if hw and sum(hw)>0: v=min(v if ci else 125,.9*sum(hs)/sum(hw)+3)
            if any(z['value'] in('unpaved','gravel','dirt') for z in s or []): v=min(v,30)
            yp=[z.get('between') or (0,1) for z in fl or [] if 'is_under_construction' in z['values']]
            p=shapely.get_coordinates(G[q]); d=np.hypot(np.diff(p[:,0])*np.cos(np.radians(p[:-1,1])),np.diff(p[:,1]))*111.2; L=np.r_[0,np.cumsum(d)]
            if L[-1]<=0: continue
            at=[z['at']*L[-1] for z in k]
            for m in range(len(k)-1):
                a0,a1=at[m],at[m+1]
                if a1<=a0 or any(max(a0/L[-1],y[0])<min(a1/L[-1],y[1])-1e-9 for y in yp): ins+=bool(yp); continue
                u0,u1=np.searchsorted(L,a0+1e-9),np.searchsorted(L,a1-1e-9)
                uc=lambda w:(np.interp(w,L,p[:,0]),np.interp(w,L,p[:,1]))
                g=[uc(a0),*map(tuple,p[u0:u1]),uc(a1)]
                A.append(k[m]['connector_id']);Bk.append(k[m+1]['connector_id']);KM.append(a1-a0);V.append(v);C.append(ci)
                if len(g)>2: 
                    e=shapely.get_coordinates(shapely.simplify(shapely.LineString(g),.0015)); 
                else: e=np.array(g)
                XY.append(e);N.append(N[-1]+len(e))
    hs=lambda l:np.array([int(z.replace('-','')[:16],16) for z in l],dtype=np.uint64)
    np.savez(ad+'.t.npz',a=hs(A),b=hs(Bk),km=np.array(KM,'f4'),v=np.array(V,'f4'),c=np.array(C,'i1'),xy=np.concatenate(XY).astype('f4') if XY else np.zeros((0,2),'f4'),n=np.array(N,'i4')); os.rename(ad+'.t.npz',ad)
    return t,len(A),time.time()-t0
if __name__=='__main__':
    os.makedirs(W+'/ham',exist_ok=True)
    k=karolar()
    if len(sys.argv)>1 and sys.argv[1]=='dene': print(len(k)); print(bir((14,18))); sys.exit()
    with ProcessPoolExecutor(4) as X:
        n=0
        for r in X.map(bir,k): n+=1; print(n,len(k),r,flush=True)
