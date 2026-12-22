import json,re,html,time,sys,subprocess,urllib.request,urllib.parse,urllib.error,os
UA={"User-Agent":"guide-photo-fetcher/1.0 (python-urllib)"}
OK=re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL)$",re.I)
KOTU=re.compile(r"\b(18\d\d|19[0-7]\d)\b|\bmaps?\b|\bplan\b|logo|\bsign\b|flag of|coat of arms|collage|montage|plaque|postcard|protest|\.(tiff?|png|svg|pdf|webm|ogv)$",re.I)
D=os.path.dirname(os.path.abspath(__file__));iso=sys.argv[1];A=os.path.join(D,"_aday",iso);os.makedirs(A,exist_ok=True);mp=os.path.join(A,"meta.json")
M=json.load(open(mp)) if os.path.exists(mp) else {}
for xs in [json.load(open(os.path.join(D,"aday.json"))).get(iso,{})]:
  for k,q in xs.items():
    if M.get(k,{}).get("c") and M[k]["q"]==q: continue
    p=dict(action="query",format="json",generator="search",gsrnamespace=6,gsrlimit=14,gsrsearch=q[4:]+" filetype:bitmap",prop="imageinfo",iiprop="url|size|extmetadata",iiurlwidth=960,iiextmetadatafilter="LicenseShortName|LicenseUrl|Artist",maxlag=5)
    for i in range(4):
      try:
        r=json.loads(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p),headers=UA),timeout=40).read())
        if "query" in r: break
        print(k,str(r)[:120],flush=True)
      except urllib.error.HTTPError as e: print(k,e.code,e.headers.get("Retry-After"),flush=True)
      time.sleep(15*(i+1))
    else: continue
    C=[]
    for x in sorted(r["query"]["pages"].values(),key=lambda x:x["index"]):
      f=x["title"][5:];i=(x.get("imageinfo") or [0])[0]
      if not i or KOTU.search(f): continue
      m=i["extmetadata"];l=(m.get("LicenseShortName")or{}).get("value","")
      if i["width"]<1000 or not 1.3<=i["width"]/i["height"]<=2.4 or not OK.match(l): continue
      a=re.sub(r"\s+"," ",html.unescape(re.sub(r"<[^>]+>","",(m.get("Artist")or{}).get("value","")))).strip()[:80]
      C.append({"dosya":f,"sahip":a,"lisans":l,"lisans_url":(m.get("LicenseUrl")or{}).get("value",""),"sayfa":i["descriptionurl"],"url":i["url"],"t":i["thumburl"]})
    L=[]
    for c in C[:5]:
      try: open("/tmp/_a","wb").write(urllib.request.urlopen(urllib.request.Request(c.pop("t"),headers=UA),timeout=60).read())
      except Exception as e: print("inmedi",k,e,flush=True); time.sleep(5); continue
      c.pop("url",None)
      for w in (800,480): subprocess.run(["convert","/tmp/_a","-resize",f"{w}x","-gravity","center","-crop",f"{w}x{w*3//4}+0+0","+repage","-strip","-quality","80",os.path.join(A,f"{k}_{len(L)}-{w}.webp")],check=True)
      L.append(c); time.sleep(.5)
    M[k]={"q":q,"c":L}; json.dump(M,open(mp,"w"),ensure_ascii=False,indent=1); print(iso,k,len(L),flush=True)
    time.sleep(2)
