# Fotoğraf adayı seçici: kaynak.json'da fotoğrafı olmayan ülkeler için Wikimedia Commons'ta
# seçkin (Featured) ya da kaliteli (Quality) görsel arar, en uygun yatay manzarayı kaynak.json'a "oto": true ile ekler.
# Reddedilen dosyalar red.json'a yazılır; bir sonraki çalışmada sıradaki aday seçilir. Seçimler yayından önce gözle kontrol edilir.
import json, os, re, time, urllib.parse, urllib.request
D = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "VeroTripFotoBot/1.0 (https://verotrip.com)"}
API = "https://commons.wikimedia.org/w/api.php?"
OK = re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL)$", re.I)
KOT = re.compile(r"portrait|woman|women|\bman\b|\bmen\b|girl|boy|child|people|person|flag|\bmap\b|coat of arms|emblem|stamp|coin|banknote|insect|spider|butterfly|moth|beetle|\bbee\b|\bfly\b|dragonfly|bird|\bowl\b|eagle|heron|parrot|duck|flower|blossom|orchid|macro|interior|food|dish|dog|\bcat\b|lizard|snake|frog|gecko|fish|shell|museum|statue|sculpture|painting|soldier|\bwar\b|military|army|aircraft|airplane|airbus|boeing|locomotive|\btrain\b|\bcars?\b|truck|\bbus\b|\bships?\b|vessel|\bboats?\b|\btanks?\b|weapon|mosaic|fresco|ceiling|altar|organ|stained|manuscript|skull|fossil|mushroom|fungus|leaf|tree trunk|monkey|lion|elephant|giraffe|zebra|antelope|deer|horse|cow|sheep|goat|camel|crocodile|turtle|whale|seal|dolphin|night sky|milky way|moon|eclipse|cemetery|grave|ruins of war|protest|ceremony|parade|wedding|festival|market|street vendor|hdr|selfie|logo|diagram|chart|drawing|engraving|lithograph", re.I)
ART = re.compile(r"panorama|view|skyline|landscape|old town|lake|mountain|\bbay\b|beach|harbou?r|valley|national park|desert|river|waterfall|castle|cathedral|mosque|temple|palace|aerial|coast|island|cliff|canyon|volcano|fjord|glacier|sunset|sunrise|city|town|village|square|bridge|fort", re.I)
def get(u):
    for n in range(4):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read())
        except Exception as e:
            if n == 3: raise
            time.sleep(3 * (n + 1))
def ara(q, kat):
    s = f'"{q}" incategory:{kat} filew:>2000 filetype:bitmap'
    r = get(API + urllib.parse.urlencode({"action": "query", "format": "json", "list": "search", "srsearch": s, "srnamespace": 6, "srlimit": 40}))
    return [x["title"] for x in r.get("query", {}).get("search", [])]
def bilgi(titles):
    out = {}
    for k in range(0, len(titles), 40):
        r = get(API + urllib.parse.urlencode({"action": "query", "format": "json", "titles": "|".join(titles[k:k + 40]), "prop": "imageinfo",
            "iiprop": "size|extmetadata", "iiextmetadatafilter": "LicenseShortName|ImageDescription|ObjectName|Categories"}))
        for p in r.get("query", {}).get("pages", {}).values():
            if p.get("imageinfo"): out[p["title"]] = p["imageinfo"][0]
    return out
def temiz(t):
    t = re.sub(r"^File:|\.(jpe?g|png|tiff?|webp)$", "", t, flags=re.I).replace("_", " ")
    t = re.sub(r"\b(IMG|DSC|DSCF|P)\s?\d+\b|\b\d{4}[-.]\d{2}[-.]\d{2}\b|\(\d+\)|\b\d{6,}\b", "", t)
    t = re.sub(r"\s*[-–,]\s*$", "", re.sub(r"\s{2,}", " ", t)).strip(" -–,")
    return t[:70]
kaynak_p = os.path.join(D, "kaynak.json"); kaynak = json.load(open(kaynak_p))
red = json.load(open(os.path.join(D, "red.json")))["red"] if os.path.exists(os.path.join(D, "red.json")) else {}
liste = json.load(open(os.path.join(D, "liste.json")))["ulkeler"]
yeni = 0
for iso, ad in liste.items():
    if iso in kaynak["ulkeler"]: continue
    try:
        adaylar = []
        for kat, puan in (("Featured_pictures_on_Wikimedia_Commons", 3), ("Quality_images", 2), ("Valued_images_sorted_by_promotion_date", 1)):
            t = [x for x in ara(ad, kat) if x not in adaylar]
            adaylar += [(x, puan) for x in t]
            if len(adaylar) >= 25: break
        inf = bilgi([a for a, _ in adaylar])
        best = None
        for sira, (t, puan) in enumerate(adaylar):
            i = inf.get(t)
            if not i or t[5:] in red.get(iso, []): continue
            m = i.get("extmetadata", {}); lic = m.get("LicenseShortName", {}).get("value", "")
            w, h = i["width"], i["height"]; oran = w / max(h, 1)
            metin = t + " " + re.sub(r"<[^>]+>", " ", m.get("ImageDescription", {}).get("value", ""))[:400] + " " + m.get("Categories", {}).get("value", "")
            if not OK.match(lic) or not (1.35 <= oran <= 2.6) or w < 2400 or KOT.search(t + " " + m.get("Categories", {}).get("value", "")): continue
            if ad.split()[0].lower() not in metin.lower(): continue
            s = puan * 2 + (3 if ART.search(metin) else 0) - sira * 0.08
            if not best or s > best[0]: best = (s, t, i)
        if not best: print("ADAY YOK", iso, ad); continue
        _, t, i = best
        ob = re.sub(r"<[^>]+>", "", i.get("extmetadata", {}).get("ObjectName", {}).get("value", "")) or t
        kaynak["ulkeler"][iso] = {"dosya": t[5:], "yer": temiz(ob), "oto": True}
        yeni += 1; print("SEÇİLDİ", iso, t[5:])
    except Exception as e:
        print("HATA", iso, e)
    time.sleep(0.5)
json.dump(kaynak, open(kaynak_p, "w"), ensure_ascii=False, indent=1)
print("yeni", yeni)
