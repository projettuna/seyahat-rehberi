# Yer fotoğrafı adayları: foto/yer/aday.json {"ISO": {"kart-kimligi": "Commons Kategorisi A|Kategori B|File:Tek dosya.jpg"}}
# Her kart için kategorilerden özgür lisanslı, yatay en çok 3 fotoğrafı foto/yer/_aday/<ISO>/<kart>_<n>-{800,480}.webp olarak indirir,
# künyeleri _aday/<ISO>/meta.json'a yazar. Seçim gözle yapılır; seçilenler foto/yer/ altına taşınır, _aday/ main'e BİRLEŞTİRİLMEZ.
import json, os, re, subprocess, time, html, urllib.error, urllib.parse, urllib.request
D = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(D, "_aday")
UA = {"User-Agent": "VeroTripFotoBot/1.0 (https://verotrip.com)"}
OK = re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL)$", re.I)
KOTU = re.compile(r"\b(18|19[0-7])\d\d?\b|\bmaps?\b|\bplan\b|logo|\bsign\b|plaque|postcard|protest|\.(tiff?|png|svg)$", re.I)
def get(u):
    for i in range(8):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == 7: raise
            time.sleep(min(int(e.headers.get("Retry-After") or 0) or 10 * (i + 1), 120))
def api(**q):
    q.update(action="query", format="json", prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=960, iiextmetadatafilter="LicenseShortName|LicenseUrl|Artist")
    return json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(q)))
def adaylar(q):
    c = {}
    for k in q.split("|"):
        try: r = api(titles=k) if k.startswith("File:") else api(generator="categorymembers", gcmtitle="Category:" + k, gcmtype="file", gcmlimit=100)
        except Exception as e: print("api", k, e); continue
        for p in (r.get("query") or {}).get("pages", {}).values():
            if "imageinfo" not in p: continue
            i = p["imageinfo"][0]; f = p["title"][5:]; m = i.get("extmetadata", {}); lic = (m.get("LicenseShortName") or {}).get("value", "")
            if KOTU.search(f) or i["width"] < 1000 or not 1.15 <= i["width"] / i["height"] <= 2.4 or not OK.match(lic): continue
            art = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", (m.get("Artist") or {}).get("value", "")))).strip()[:80]
            c[f] = (-min(i["width"] * i["height"], 2e7), f, i["thumburl"], {"dosya": f, "sahip": art, "lisans": lic, "lisans_url": (m.get("LicenseUrl") or {}).get("value", ""), "sayfa": i["descriptionurl"]})
    c = sorted(c.values()); n = len(c)
    return [c[j] for j in sorted({0, n // 3, 2 * n // 3}) if j < n]
for iso, xs in json.load(open(os.path.join(D, "aday.json"))).items():
    d = os.path.join(A, iso); os.makedirs(d, exist_ok=True); mp = os.path.join(d, "meta.json")
    M = json.load(open(mp)) if os.path.exists(mp) else {}
    for k, q in xs.items():
        if M.get(k, {}).get("q") == q: continue
        L = []
        for n, (_, f, u, v) in enumerate(adaylar(q)):
            try: open("/tmp/_a", "wb").write(get(u))
            except Exception as e: print("inmedi", iso, k, f, e); continue
            for w in (800, 480): subprocess.run(["convert", "/tmp/_a", "-resize", f"{w}x", "-strip", "-quality", "80", os.path.join(d, f"{k}_{len(L)}-{w}.webp")], check=True)
            L.append(v)
        M[k] = {"q": q, "c": L}; print(iso, k, len(L), flush=True)
    json.dump(M, open(mp, "w"), ensure_ascii=False, indent=1)
