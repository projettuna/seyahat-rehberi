import json,os,urllib.parse,urllib.request,urllib.error,time
D=os.path.dirname(os.path.abspath(__file__));os.makedirs(D+"/_aday",exist_ok=True)
k=json.load(open(D+"/kaynak.json"));L={urllib.parse.unquote(e["sayfa"].split("/wiki/")[1]).replace("_"," "):c+":"+i for c in k for i,e in k[c].items() if not e.get("sahip") or len(e["sahip"])>45 or "File:" in e["sahip"]}
o={};T=list(L)
for n in range(0,len(T),40):
    q=urllib.parse.urlencode(dict(action="query",format="json",titles="|".join(T[n:n+40]),prop="imageinfo",iiprop="user|extmetadata",iiextmetadatafilter="Artist|Credit|Attribution"))
    for a in range(8):
        try:r=json.loads(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php",data=q.encode(),headers={"User-Agent":"photo-picker/1.0"}),timeout=60).read());break
        except urllib.error.HTTPError as e:print(e.code);time.sleep(int(e.headers.get("Retry-After") or 0) or 10*(a+1))
    for p in r["query"]["pages"].values():
        i=(p.get("imageinfo") or [{}])[0];m=i.get("extmetadata") or {}
        o[L.get(p["title"],p["title"])]=dict(yukleyen=[i.get("user")],**{a:(m.get(a) or {}).get("value","")[:900] for a in ("Artist","Credit","Attribution")})
json.dump(o,open(D+"/_aday/sahip.json","w"),ensure_ascii=False,indent=1)
