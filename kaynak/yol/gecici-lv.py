import base64,gzip,json,os,urllib.request,re,collections,time
K='https://www.transportdata.gov.lv/api/v1/'
def al(yol,k,v=None): return urllib.request.urlopen(urllib.request.Request(K+yol,headers={'x-api-key':os.environ[k],'Content-Type':'application/json'},data=v),timeout=90).read()
for k in 'DY':
    i=json.loads(al('metadata/file/info',k))['files'][0]['file_id'];b=al('get/file/download-file',k,json.dumps({'file_id':i}).encode())
    z=base64.b64encode(gzip.compress(b,9)).decode();print('BAS',k,len(z))
    for j in range(0,len(z),4000):print('PRC',k,z[j:j+4000])
