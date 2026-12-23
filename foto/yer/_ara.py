import sys, os, re, io, json
sys.argv=["x"]; D="foto/yer"
src=open(D+"/aday.py").read().split("L = list(")[0]; __file__=os.path.abspath(D+"/aday.py"); exec(src)
from PIL import Image
G={}
for q in ["Bahrain burial mounds","Aali Bahrain royal mounds","Bahrain tumuli grave","A'ali Bahrain Dilmun", "Burial Mounds in Bahrain 1918", "Janabiyah burial mounds", "Hamad Town burial mounds"]:
    r=api("commons.wikimedia.org",generator="search",gsrsearch=q,gsrnamespace=6,gsrlimit=50,prop="imageinfo",iiprop="url|size|extmetadata",iiurlwidth=330,iiextmetadatafilter="LicenseShortName|Artist|Credit")
    for p in (r.get("pages") or {}).values():
        i=(p.get("imageinfo") or [{}])[0]; e=i.get("extmetadata",{})
        if i.get("width",0)>=900: G[p["title"]]=[i["width"],i["height"],e.get("LicenseShortName",{}).get("value"),re.sub("<[^>]+>","",e.get("Artist",{}).get("value",""))[:80],re.sub("<[^>]+>","",e.get("Credit",{}).get("value",""))[:80],i["thumburl"]]
json.dump(G,open(O+"/ara.json","w"),ensure_ascii=False,indent=1)
K=[k for k in G if re.search("bahr|dilmun|ali|tumul|mound|burial",k,re.I)][:32]
im=Image.new("RGB",(1000,190*8),"white"); d=ImageDraw.Draw(im)
for n,k in enumerate(K):
    b=get(G[k][5])
    if b:
        a=Image.open(io.BytesIO(b)).convert("RGB");a.thumbnail((246,165));im.paste(a,(n%4*250,n//4*190+16));d.text((n%4*250,n//4*190),k[5:45],fill="red")
im.save(O+"/ara.jpg")
