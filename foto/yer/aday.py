# Yer fotoğrafı adayları: foto/yer/aday.json {"ISO": {"kart-kimligi": "Vikipedi maddesi|File:Tek dosya.jpg"}}
# Her kart için maddenin en/de/fr/es/it/nl/pt baş görsellerinden özgür lisanslı en çok 4 fotoğrafı foto/yer/_aday/<ISO>/<kart>_<n>-{800,480}.webp olarak indirir,
# künyeleri _aday/<ISO>/meta.json'a yazar. Seçim gözle yapılır; seçilenler foto/yer/ altına taşınır, _aday/ main'e BİRLEŞTİRİLMEZ.
import json, os, re, subprocess, sys, time, html, urllib.error, urllib.parse, urllib.request
D = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(D, "_aday")
UA = {"User-Agent": "guide-photo-fetcher/1.0 (python-urllib)"}
OK = re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL)$", re.I)
KOTU = re.compile(r"\b(18\d\d|19[0-7]\d)\b|\bmaps?\b|\bplan\b|logo|\bsign\b|flag of|coat of arms|collage|montage|plaque|postcard|protest|\.(tiff?|png|svg)$", re.I)
def get(u):
    for i in range(8):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == 7: raise
            time.sleep(min(int(e.headers.get("Retry-After") or 0) or 10 * (i + 1), 120))
def api(host="commons.wikimedia.org", **q):
    q.update(action="query", format="json", redirects=1)
    return (json.loads(get("https://" + host + "/w/api.php?" + urllib.parse.urlencode(q))).get("query") or {}).get("pages", {}).values()
def basgorsel(madde):
    F = []
    for p in api("en.wikipedia.org", titles=madde, prop="pageimages|langlinks", piprop="name", lllimit=500):
        if p.get("pageimage"): F.append(p["pageimage"])
        dil = {x["lang"]: x["*"] for x in p.get("langlinks", [])}
        for l in ("de", "fr", "es"):
            if l in dil:
                try: F += [r["pageimage"] for r in api(l + ".wikipedia.org", titles=dil[l], prop="pageimages", piprop="name") if r.get("pageimage")]
                except Exception as e: print("api", l, madde, e)
    return F
def ara(q):
    for i in range(6):
        r = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(action="query", format="json", list="search", srnamespace=6, srlimit=12, srsearch=q))))
        if "query" in r: break
        print("ara", q, str(r)[:200]); time.sleep(8 * (i + 1))
    return [x["title"][5:] for x in r["query"]["search"]]
def adaylar(q):
    F = []
    for k in q.split("|"):
        try: F += [k[5:]] if k.startswith("File:") else ara(k[4:]) if k.startswith("ara:") else basgorsel(k)
        except Exception as e: print("api", k, e)
    F = [f.replace("_", " ") for f in dict.fromkeys(F)]; C = []
    for f in F:
        if len(C) == 4: break
        if KOTU.search(f): continue
        try: r = list(api(titles="File:" + f, prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=960, iiextmetadatafilter="LicenseShortName|LicenseUrl|Artist"))
        except Exception as e: print("api", f, e); continue
        for p in r:
            if "imageinfo" not in p: continue
            i = p["imageinfo"][0]; m = i.get("extmetadata", {}); lic = (m.get("LicenseShortName") or {}).get("value", "")
            if i["width"] < 800 or not .5 <= i["width"] / i["height"] <= 3.2 or not OK.match(lic): continue
            art = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", (m.get("Artist") or {}).get("value", "")))).strip()[:80]
            C.append((0, f, i["thumburl"], {"dosya": f, "sahip": art, "lisans": lic, "lisans_url": (m.get("LicenseUrl") or {}).get("value", ""), "sayfa": i["descriptionurl"]}))
    return C
for iso, xs in json.load(open(os.path.join(D, "aday.json"))).items():
    if sys.argv[1:] and iso not in sys.argv[1:]: continue
    d = os.path.join(A, iso); os.makedirs(d, exist_ok=True); mp = os.path.join(d, "meta.json")
    M = json.load(open(mp)) if os.path.exists(mp) else {}
    for k, q in xs.items():
        if M.get(k, {}).get("q") == q and (M[k]["c"] or not q.startswith("ara:")): continue
        L = []
        for n, (_, f, u, v) in enumerate(adaylar(q)):
            try: open("/tmp/_a", "wb").write(get(u))
            except Exception as e: print("inmedi", iso, k, f, e); continue
            for w in (800, 480): subprocess.run(["convert", "/tmp/_a", "-resize", f"{w}x", "-gravity", "center", "-crop", f"{w}x{w*3//4}+0+0", "+repage", "-strip", "-quality", "80", os.path.join(d, f"{k}_{len(L)}-{w}.webp")], check=True)
            L.append(v)
        M[k] = {"q": q, "c": L}; print(iso, k, len(L), flush=True)
        json.dump(M, open(mp, "w"), ensure_ascii=False, indent=1)
    json.dump(M, open(mp, "w"), ensure_ascii=False, indent=1)
