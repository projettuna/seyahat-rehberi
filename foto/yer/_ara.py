import os, re, io, json, urllib.request
from PIL import Image
D="foto/yer"; src=open(D+"/aday.py").read().split("L = list(")[0]; __file__=os.path.abspath(D+"/aday.py"); exec(src)
G=api("commons.wikimedia.org",titles="File:A'ali Burial Mounds.jpg|File:Dilmun period (3200-320 BC) burial chambers at Saar, Bahrain.JPG|File:Burial Mounds in Bahrain 1918.jpg|File:Ain Umm Sujoor 1.jpg",prop="imageinfo|revisions",rvprop="content",rvslots="main",iiprop="url|size|user|extmetadata",iiurlwidth=500,iiextmetadatafilter="LicenseShortName|Artist|Credit")
json.dump(G,open(O+"/ara.json","w"),ensure_ascii=False,indent=1)
im=Image.new("RGB",(1000,800),"white"); d=ImageDraw.Draw(im)
for n,p in enumerate((G.get("pages") or {}).values()):
    if "imageinfo" not in p: continue
    b=get(p["imageinfo"][0]["thumburl"])
    if b: a=Image.open(io.BytesIO(b)).convert("RGB");a.thumbnail((490,380));im.paste(a,(n%2*500,n//2*400+16));d.text((n%2*500,n//2*400),p["title"],fill="red")
im.save(O+"/ara.jpg")
