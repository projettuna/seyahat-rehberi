# Fotoğraf adayı toplar (seçim yine gözle yapılır): foto/yer/aday.json {"ISO:kart-id": ["Wikipedia maddesi", "Commons kategorisi", ...]}
# İlk ad İngilizce Wikipedia maddesidir (baş görseli alınır), kalanlar Commons kategorileridir (ödüllü ve yatay fotoğraflar öne).
# Çıktı: foto/yer/_aday/sayfa-N.jpg kontak sayfaları ve aday.json (dosya adları). İş akışında çalışır; _aday klasörü PR'dan önce silinir.
import io, json, os, re, time, urllib.error, urllib.parse, urllib.request
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(D, "_aday"); os.makedirs(O, exist_ok=True)
UA = {"User-Agent": "VeroTripFotoBot/1.0 (https://verotrip.com)"}
OK = re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL|KOGL Type 1)$", re.I)
def get(u):
    for i in range(5):
        time.sleep(0.3)
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == 4: print("HATA", e.code, u[:90]); return None
            time.sleep(int(e.headers.get("Retry-After") or 0) or 10 * (i + 1))
def api(host, **p):
    r = get("https://%s/w/api.php?" % host + urllib.parse.urlencode({"action": "query", "format": "json", **p}))
    return (json.loads(r).get("query") or {}) if r else {}
BILGI = dict(prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=330, iiextmetadatafilter="LicenseShortName|Assessments")
def uygun(x):
    i = (x.get("imageinfo") or [{}])[0]; e = i.get("extmetadata", {})
    if not OK.match((e.get("LicenseShortName") or {}).get("value", "")) or i.get("width", 0) < 1000: return None
    return {"ad": x["title"][5:], "url": i["thumburl"], "oran": i["width"] / i["height"], "gen": i["width"], "odul": bool((e.get("Assessments") or {}).get("value"))}
def kategori(c):
    q = api("commons.wikimedia.org", generator="categorymembers", gcmtitle="Category:" + c, gcmtype="file", gcmlimit=200, **BILGI)
    a = [u for x in (q.get("pages") or {}).values() if x["title"].lower().endswith((".jpg", ".jpeg", ".png")) for u in [uygun(x)] if u and 1.2 < u["oran"] < 2]
    return sorted(a, key=lambda u: (not u["odul"], -min(u["gen"], 6000)))
L = list(json.load(open(os.path.join(D, "aday.json"), encoding="utf-8")).items()); S = {}
madde = sorted({v[0] for _, v in L if v[0]}); bas = {}
for i in range(0, len(madde), 50):
    q = api("en.wikipedia.org", titles="|".join(madde[i:i+50]), prop="pageimages", piprop="name", pilimit=50, redirects=1)
    ad = {p["title"]: p.get("pageimage") for p in (q.get("pages") or {}).values()}
    yon = {x["from"]: x["to"] for x in q.get("normalized", []) + q.get("redirects", [])}
    for m in madde[i:i+50]:
        t = m
        for _ in range(3): t = yon.get(t, t)
        bas[m] = ad.get(t)
for n in range(0, len(L), 8):
    B = L[n:n+8]; im = Image.new("RGB", (4 * 250, 186 * len(B)), "white"); d = ImageDraw.Draw(im)
    for r, (k, v) in enumerate(B):
        c = []
        if bas.get(v[0]):
            q = api("commons.wikimedia.org", titles="File:" + bas[v[0]].replace("_", " "), **BILGI)
            c += [u for x in (q.get("pages") or {}).values() if "imageinfo" in x for u in [uygun(x)] if u]
        # "?kelimeler": gerçek kategori adları aramayla bulunur
        kt = [y for x in v[1:] for y in ([z["title"][9:] for z in (api("commons.wikimedia.org", list="search", srnamespace=14, srlimit=5, srsearch=x[1:]).get("search") or [])] if x[0] == "?" else [x])]
        for ct in kt:
            if len(c) < 4: c += [u for u in kategori(ct) if u["ad"] not in {y["ad"] for y in c}][:4 - len(c)]
        S[k] = [u["ad"] for u in c]; d.text((2, r * 186 + 2), "%s | %s" % (k, "wiki+" if bas.get(v[0]) else "yalniz kategori"), fill="red")
        for j, u in enumerate(c):
            b = get(u["url"])
            if b:
                a = Image.open(io.BytesIO(b)).convert("RGB"); a.thumbnail((246, 168)); im.paste(a, (j * 250, r * 186 + 16))
        print(k, len(c), flush=True)
    im.save(os.path.join(O, "sayfa-%d.jpg" % (n // 8)), quality=80)
json.dump(S, open(os.path.join(O, "aday.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
