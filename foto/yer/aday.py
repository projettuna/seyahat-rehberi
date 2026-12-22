import json,os,urllib.parse,urllib.request,time
D=os.path.dirname(os.path.abspath(__file__));os.makedirs(D+"/_aday",exist_ok=True)
k=json.load(open(D+"/kaynak.json"));L=[(c,i,e) for c in k for i,e in k[c].items() if not e.get("sahip") or len(e["sahip"])>45 or "File:" in e["sahip"]]
o={}
for c,i,e in L:
    t=urllib.parse.unquote(e["sayfa"].split("/wiki/")[1])
    q=urllib.parse.urlencode(dict(action="query",format="json",titles=t,prop="imageinfo",iiprop="user|extmetadata",iilimit=20,iiextmetadatafilter="Artist|Credit|Attribution"))
    r=json.loads(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+q,headers={"User-Agent":"photo-picker/1.0"}),timeout=60).read())
    p=list(r["query"]["pages"].values())[0]["imageinfo"];m=p[0].get("extmetadata",{})
    o[c+":"+i]=dict(yukleyen=[x.get("user") for x in p],**{a:(m.get(a) or {}).get("value","")[:900] for a in ("Artist","Credit","Attribution")});time.sleep(.3)
json.dump(o,open(D+"/_aday/sahip.json","w"),ensure_ascii=False,indent=1)
