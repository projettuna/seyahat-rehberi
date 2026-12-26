# karo klasörü + ag.json -> veri/yol'a yazar: karolara ve ag.json'a aynı damga (içeriğin özeti) vurulur
import sys,json,glob,os,hashlib
ag,yan,cik=sys.argv[1:4]; A=json.load(open(ag)); H=hashlib.sha1(); F=sorted(glob.glob(yan+'/*.json')); T={}
for f in F:
    d=json.load(open(f)); d['g']=''; s=json.dumps(d,separators=(',',':')); H.update((os.path.basename(f)+s).encode()); T[os.path.basename(f)]=d
A.pop('kr',None); H.update(json.dumps(A,separators=(',',':'),ensure_ascii=False).encode()); g=H.hexdigest()[:10]
os.makedirs(cik+'/yan',exist_ok=True)
for f in glob.glob(cik+'/yan/*.json'): os.path.basename(f) in T or os.remove(f)
for n,d in T.items(): d['g']=g; json.dump(d,open(f'{cik}/yan/{n}','w'),separators=(',',':'))
A['kr']={'g':g,'l':' '+' '.join(n[:-5] for n in T if n!='ana.json')+' '}; json.dump(A,open(cik+'/ag.json','w'),ensure_ascii=False,separators=(',',':')); print(g,len(T))
# ada.json'un böldüğü ana yol parçaları asıl kenarın yeni uzunluğundan payını alır (yol-harita-test bakar)
if not os.path.exists(cik+'/ada.json'): sys.exit()
X=json.load(open(cik+'/ada.json')); p=0
for e in X['e']:
    if len(e)>6 and e[6] and e[4]<2: k=round(max(.1,A['e'][e[6][0]][2]*(e[6][2]-e[6][1])),1); p+=k!=e[2]; e[2]=k
json.dump(X,open(cik+'/ada.json','w'),ensure_ascii=False,separators=(',',':')); print('ada parçası',p)
