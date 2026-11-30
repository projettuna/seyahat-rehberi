# Tek tek ülke için aday listesi: foto/aday-istek.json'daki ülkeler için Commons'ta birden çok uygun görsel bulur,
# 480 px küçük resimlerini foto/aday/<ISO>-<n>.jpg olarak indirir ve foto/aday/adaylar.json'a yazar. Seçim gözle yapılır;
# seçilen dosya kaynak.json'a elle (oto olmadan) eklenir, 'Fotoğraflar' iş akışı indirir.
import json, os, re, sys, urllib.parse, urllib.request
sys.argv = [sys.argv[0]]
D = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(D, "sec.py")).read().split("kaynak_p = ")[0]
exec(src)
ist = json.load(open(os.path.join(D, "aday-istek.json")))
red = json.load(open(os.path.join(D, "red.json")))["red"]
HAYVAN = re.compile(r"gorilla|lemur|microcebus|syncerus|buffalo|búfalo|hippopotamus|hipopótamo|ñu|chacal|jackal|chameleon|camaleón|calumma|facocero|warthog|leopard|cheetah|rhino|wildebeest|primate|mammal|mamífero|animal|fauna|ave |reptil|ropeway|cable car|teleférico|mud volcano|volcanes de lodo|mine|mina|pipeline|gasoducto|iss\d|from space|satellite", re.I)
W = wd(); os.makedirs(os.path.join(D, "aday"), exist_ok=True); out = {}
for iso, ekler in ist.items():
    w = W.get(iso, {}); cat = (w.get("cat") or "").replace(" ", "_"); ts = []
    qs = ['incategory:"Featured_pictures_of_%s" filetype:bitmap' % cat, 'incategory:"Quality_images_of_%s" filetype:bitmap' % cat,
          'incategory:"Valued_images_of_%s" filetype:bitmap' % cat] + ['"%s" %s filetype:bitmap filew:>2400' % (e, w.get("cat", "")) for e in ekler]
    for q in qs:
        try:
            r = get(API + urllib.parse.urlencode({"action": "query", "format": "json", "list": "search", "srnamespace": 6, "srlimit": 50, "srsearch": q}))
            ts += [x["title"] for x in r.get("query", {}).get("search", []) if x["title"] not in ts]
        except Exception as e: print("HATA", iso, q, e)
    inf = bilgi(ts) if ts else {}; sec = []
    for t in ts:
        i = inf.get(t)
        if not i or t[5:] in red.get(iso, []) or not uygun(i): continue
        m = i.get("extmetadata", {}); kat = m.get("Categories", {}).get("value", "")
        if KOT.search(t + " " + kat) or HAYVAN.search(t + " " + kat) or MONTAJ.search(t): continue
        sec.append(t)
        if len(sec) >= 10: break
    out[iso] = []
    for n, t in enumerate(sec):
        r = get(API + urllib.parse.urlencode({"action": "query", "format": "json", "titles": t, "prop": "imageinfo", "iiprop": "url", "iiurlwidth": 480}))
        u = list(r["query"]["pages"].values())[0]["imageinfo"][0]["thumburl"]
        open(os.path.join(D, "aday", "%s-%d.jpg" % (iso, n)), "wb").write(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read())
        out[iso].append(t[5:]); print(iso, n, t[5:])
json.dump(out, open(os.path.join(D, "aday", "adaylar.json"), "w"), ensure_ascii=False, indent=1)
