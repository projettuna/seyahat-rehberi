# Fotoğraf adayı seçici: kaynak.json'da fotoğrafı olmayan ülkeler için Wikimedia Commons'ta
# sırasıyla ülkenin "Featured pictures of …" kategorisindeki manzara/şehir görsellerini, başkentin ve ülkenin Wikidata görselini dener;
# en uygun yatay görseli kaynak.json'a "oto": true ile ekler. Gözle kontrol edilenler "onay": true alır ve korunur.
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
def wd():
    q = """SELECT ?iso ?cat ?cimg ?capimg WHERE { ?c wdt:P297 ?iso . OPTIONAL{?c wdt:P373 ?cat} OPTIONAL{?c wdt:P18 ?cimg}
      OPTIONAL{?c wdt:P36 ?cap . ?cap wdt:P18 ?capimg} }"""
    r = json.loads(urllib.request.urlopen(urllib.request.Request("https://query.wikidata.org/sparql?" + urllib.parse.urlencode({"query": q, "format": "json"}), headers=UA), timeout=120).read())
    out = {}
    for b in r["results"]["bindings"]:
        o = out.setdefault(b["iso"]["value"], {})
        for k in ("cat", "cimg", "capimg"):
            if k in b and k not in o: o[k] = urllib.parse.unquote(b[k]["value"].rsplit("/", 1)[-1]).replace("_", " ")
    return out
MONTAJ = re.compile(r"collage|montage|montaje|montagem|collatge|mosaic|composite|skyline-?mont", re.I)
def uygun(i, gevsek=False):
    m = i.get("extmetadata", {}); lic = m.get("LicenseShortName", {}).get("value", "")
    w, h = i["width"], i["height"]; oran = w / max(h, 1)
    return OK.match(lic) and (1.2 if gevsek else 1.35) <= oran <= 2.8 and w >= (1600 if gevsek else 2400)
kaynak_p = os.path.join(D, "kaynak.json"); kaynak = json.load(open(kaynak_p))
# Önceki otomatik seçimler yeniden değerlendirilir; elle girilenler (oto yok) korunur.
kaynak["ulkeler"] = {k: v for k, v in kaynak["ulkeler"].items() if not v.get("oto") or v.get("onay")}
red = json.load(open(os.path.join(D, "red.json")))["red"] if os.path.exists(os.path.join(D, "red.json")) else {}
liste = json.load(open(os.path.join(D, "liste.json")))["ulkeler"]
W = wd(); print("wikidata", len(W))
yeni = 0
for iso, ad in liste.items():
    if iso in kaynak["ulkeler"]: continue
    try:
        w = W.get(iso, {}); rd = red.get(iso, []); best = None
        # 1) Ülkenin "Featured pictures of …" kategorisi: yalnız manzara/şehir/yapı (ART) olanlar
        if w.get("cat"):
            r = get(API + urllib.parse.urlencode({"action": "query", "format": "json", "list": "search", "srnamespace": 6, "srlimit": 50,
                "srsearch": 'incategory:"Featured_pictures_of_' + w["cat"].replace(" ", "_") + '" filetype:bitmap'}))
            ts = [x["title"] for x in r.get("query", {}).get("search", [])]
            inf = bilgi(ts) if ts else {}
            for sira, t in enumerate(ts):
                i = inf.get(t)
                if not i or t[5:] in rd or not uygun(i): continue
                m = i.get("extmetadata", {})
                metin = t + " " + re.sub(r"<[^>]+>", " ", m.get("ImageDescription", {}).get("value", ""))[:400]
                if KOT.search(t + " " + m.get("Categories", {}).get("value", "")) or MONTAJ.search(t) or not ART.search(metin): continue
                s = 10 - sira * 0.1
                if not best or s > best[0]: best = (s, t, i, "fp")
        # 2) Başkentin Wikidata görseli, 3) ülkenin Wikidata görseli
        if not best:
            for k in ("capimg", "cimg"):
                f = w.get(k)
                if not f or f in rd or MONTAJ.search(f) or KOT.search(f): continue
                i = bilgi(["File:" + f]).get("File:" + f)
                if i and uygun(i, True): best = (1, "File:" + f, i, k); break
        if not best: print("ADAY YOK", iso, ad); continue
        _, t, i, nereden = best
        ob = re.sub(r"<[^>]+>", "", i.get("extmetadata", {}).get("ObjectName", {}).get("value", "")) or t
        kaynak["ulkeler"][iso] = {"dosya": t[5:], "yer": temiz(ob), "oto": True, "nereden": nereden}
        yeni += 1; print("SEÇİLDİ", iso, nereden, t[5:])
    except Exception as e:
        print("HATA", iso, e)
    time.sleep(0.3)
json.dump(kaynak, open(kaynak_p, "w"), ensure_ascii=False, indent=1)
print("yeni", yeni)
