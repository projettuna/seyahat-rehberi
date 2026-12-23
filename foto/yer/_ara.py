"""foto-sorgu.json -> /tmp/f/<ISO>-<kart>_<n>.jpg + /tmp/f/meta.json. Tek indirici, seçim gözle."""
import random,json,os,re,sys,time,html,urllib.parse,urllib.request,urllib.error
UA={"User-Agent":"guide-photo-fetcher/1.0 (python-urllib)"}
OK=re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL)$",re.I)
KOTU=re.compile(r"\b(18\d\d|19[0-7]\d)\b|\bmaps?\b|\bplan\b|logo|flag of|coat of arms|collage|montage|plaque|postcard|protest|\.(tiff?|png|svg|pdf|webm|ogv)$",re.I)
def get(u):
    for i in range(40):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code!=429 or i==39: raise
            time.sleep(min(int(e.headers.get("Retry-After") or 0) or 0,120)+15+random.random()*5)
S=json.load(open(sys.argv[1])); mp="/tmp/f/meta.json"; os.makedirs("/tmp/f",exist_ok=True)
M=json.load(open(mp)) if os.path.exists(mp) else {}
for iso,xs in S.items():
    for k,q in xs.items():
        key=iso+"-"+k
        if M.get(key,{}).get("q")==q: continue
        C=[]; gor=set()
        for s in q.split("|"):
            p=dict(action="query",format="json",prop="imageinfo",iiprop="url|size|extmetadata",iiurlwidth=500,iiextmetadatafilter="LicenseShortName|LicenseUrl|Artist")
            if s.startswith("File:"): p["titles"]=s
            else: p.update(generator="search",gsrsearch=s+" filetype:bitmap",gsrnamespace=6,gsrlimit=20)
            for _ in range(10):
                r=json.loads(get("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p)))
                if "error" not in r: break
                print("hata",key,str(r["error"])[:150],flush=True); time.sleep(20)
            time.sleep(2); n=0
            for pg in sorted((r.get("query") or {}).get("pages",{}).values(),key=lambda x:x.get("index",0)):
                f=pg["title"][5:]
                if f in gor or KOTU.search(f) or "imageinfo" not in pg: continue
                i=pg["imageinfo"][0]; m=i.get("extmetadata",{}); lic=(m.get("LicenseShortName") or {}).get("value","")
                if i["width"]<800 or not .6<=i["width"]/i["height"]<=3 or not OK.match(lic): continue
                gor.add(f); n+=1
                art=re.sub(r"\s+"," ",html.unescape(re.sub(r"<[^>]+>","",(m.get("Artist") or {}).get("value","")))).strip()[:80]
                C.append({"u":i["thumburl"],"dosya":f,"sahip":art,"lisans":lic,"lisans_url":(m.get("LicenseUrl") or {}).get("value",""),"sayfa":i["descriptionurl"]})
                if n==(4 if "|" in q else 6): break
        for n,c in enumerate(C):
            try: open(f"/tmp/f/{key}_{n}.jpg","wb").write(get(c["u"])); time.sleep(1)
            except Exception as e: print("inmedi",key,c["dosya"],e)
        M[key]={"q":q,"c":C}; json.dump(M,open(mp,"w"),ensure_ascii=False); print(key,len(C),[c["dosya"][:45] for c in C],flush=True)

        import subprocess
        os.makedirs("foto/yer/_aday",exist_ok=True)
        fs=[f"/tmp/f/{key}_{n}.jpg" for n in range(len(C)) if os.path.exists(f"/tmp/f/{key}_{n}.jpg")]
        if fs: subprocess.run(["montage","-label","%t"]+fs+["-tile","4x","-geometry","330x250+4+4","-quality","75",f"foto/yer/_aday/{key}.jpg"])
        json.dump(M,open("foto/yer/_aday/meta.json","w"),ensure_ascii=False,indent=1)
