import io,json,os,re,time,urllib.parse,urllib.request,urllib.error
from PIL import Image,ImageDraw
D=os.path.dirname(os.path.abspath(__file__));O=os.path.join(D,"_aday");os.makedirs(O,exist_ok=True)
UA={"User-Agent":"photo-picker/1.0"};OK=re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL|KOGL Type 1)$",re.I)
def get(u):
    for i in range(5):
        time.sleep(.3)
        try:return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code!=429 or i==4:print("HATA",e.code,u[:90]);return None
            time.sleep(int(e.headers.get("Retry-After") or 0) or 10*(i+1))
def api(**p):
    r=get("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(dict(action="query",format="json",prop="imageinfo",iiprop="url|size|extmetadata",iiurlwidth=330,iiextmetadatafilter="LicenseShortName|Assessments",**p)))
    out=[]
    for x in ((json.loads(r).get("query") or {}).get("pages") or {}).values() if r else []:
        i=(x.get("imageinfo") or [{}])[0];l=(i.get("extmetadata",{}).get("LicenseShortName") or {}).get("value","")
        if OK.match(l) and i.get("width",0)>=1000 and 1.15<i["width"]/i["height"]<2.1 and x["title"].lower().endswith((".jpg",".jpeg",".png")):out.append((x["title"][5:],i["thumburl"],i["width"],bool(i["extmetadata"].get("Assessments"))))
    return sorted(out,key=lambda u:(not u[3],-min(u[2],6000)))
L=json.load(open(os.path.join(D,"aday.json"),encoding="utf-8"));S={};K=list(L.items())
for n in range(0,len(K),7):
    B=K[n:n+7];im=Image.new("RGB",(5*250,186*len(B)),"white");d=ImageDraw.Draw(im)
    for r,(k,v) in enumerate(B):
        c=[]
        for q in v:
            y=api(generator="categorymembers",gcmtitle=q,gcmtype="file",gcmlimit=200) if q.startswith("Category:") else api(generator="search",gsrsearch=q,gsrnamespace=6,gsrlimit=30)
            c+=[u for u in y if u[0] not in [z[0] for z in c]][:5 if len(v)==1 else 3]
        c=c[:5];S[k]=[u[0] for u in c];d.text((2,r*186+2),k,fill="red")
        for j,u in enumerate(c):
            b=get(u[1])
            if b:a=Image.open(io.BytesIO(b)).convert("RGB");a.thumbnail((246,168));im.paste(a,(j*250,r*186+16))
    im.save(os.path.join(O,"sayfa-%d.jpg"%(n//7)),quality=80)
json.dump(S,open(os.path.join(O,"aday.json"),"w",encoding="utf-8"),ensure_ascii=False,indent=1)
