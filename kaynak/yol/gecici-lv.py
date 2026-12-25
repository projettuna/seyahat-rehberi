import gzip,json,os,time,urllib.request
os.makedirs('/tmp/lv',exist_ok=True);K='https://www.transportdata.gov.lv/api/v1/'
def al(yol,k,v=None):
    t=time.time();r=urllib.request.urlopen(urllib.request.Request(K+yol,headers={'x-api-key':os.environ[k],'Content-Type':'application/json'},data=v),timeout=90);b=r.read();print(k,yol,r.status,len(b),'sıkışık',len(gzip.compress(b)),round(time.time()-t,2),'sn',{a:c for a,c in r.headers.items() if a.lower() in('content-type','content-encoding','cache-control','access-control-allow-origin','date')});return b
for k in 'DY':
    b=al('metadata/file/info',k);open(f'/tmp/lv/{k}-info.json','wb').write(b);print(b[:1500].decode('utf-8','replace'))
    j=json.loads(b);l=j if isinstance(j,list) else next((v for v in j.values() if isinstance(v,list)),[j]);ids=[q.get('file_id') or q.get('id') for q in l if isinstance(q,dict)];print(ids[:5])
    for i in [ids[0] if ids else '1']+(['1'] if k=='D' else []):
        try:open(f'/tmp/lv/{k}-{i}.dat','wb').write(al('get/file/download-file',k,json.dumps({'file_id':str(i)}).encode()))
        except Exception as e:print('HATA',i,e,getattr(e,'read',lambda:b'')()[:300])
