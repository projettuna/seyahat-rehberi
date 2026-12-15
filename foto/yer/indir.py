# Ülke sayfası yer/semt fotoğrafları: foto/yer/liste.json'daki Commons dosyalarını indirir (800/480 webp), sahip ve lisansı API'den yazar.
# Yalnız özgür lisanslar; dosya seçimi elle ve kontak sayfasında gözle kontrol edilerek yapılır.
import json, os, re, subprocess, urllib.error, urllib.parse, urllib.request, html
D = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "VeroTripFotoBot/1.0 (https://verotrip.com)"}
OK = re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL|KOGL Type 1)$", re.I)  # KOGL Type 1: Kore kamu lisansı, yalnız atıf (CC BY eşdeğeri)
import time
def get(u):
    for i in range(6):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == 5: raise
            time.sleep(int(e.headers.get("Retry-After") or 0) or 10 * (i + 1))
src = json.load(open(os.path.join(D, "liste.json")))
try: eski = json.load(open(os.path.join(D, "kaynak.json")))
except Exception: eski = {}
out = {}
for iso, xs in src.items():
    for k, f in xs.items():
        b = os.path.join(D, iso.lower()+"-"+k)
        e = eski.get(iso, {}).get(k)
        if isinstance(f, dict):
            # Flickr (15.12.2026): {"flickr": sayfa, "img": live.staticflickr.com adresi, "sahip", "lisans", "lisans_url", "kirp": "GxY+X+Y" (isteğe bağlı)}.
            # Lisans sayfadan denetlenir: sayfada lisans_url yoksa indirilmez. Kırpılınca lisans metnine ", cropped" eklenir.
            if e and e.get("sayfa") == f["flickr"] and all(os.path.exists(f"{b}-{w}.webp") for w in (800, 480)):
                out.setdefault(iso, {})[k] = e; continue
            if not OK.match(f["lisans"]) or not f["img"].startswith("https://live.staticflickr.com/"): print("RED", k); continue
            sayfa = get(f["flickr"]).decode("utf-8", "replace")
            if f["lisans_url"].split("://")[1].rstrip("/") not in sayfa: print("RED lisans sayfada yok", k); continue
            raw = os.path.join(D, "_tmp"); open(raw, "wb").write(get(f["img"]))
            kirp = ["-crop", f["kirp"], "+repage"] if f.get("kirp") else []
            for w in (800, 480):
                subprocess.run(["convert", raw] + kirp + ["-resize", f"{w}x", "-strip", "-quality", "80", f"{b}-{w}.webp"], check=True)
            os.remove(raw)
            out.setdefault(iso, {})[k] = {"dosya": f["img"], "sahip": f["sahip"], "lisans": f["lisans"] + (", cropped" if kirp else ""), "lisans_url": f["lisans_url"], "sayfa": f["flickr"]}
            print("ok flickr", k); continue
        # Aynı dosya zaten indirilmişse Commons'a tekrar sorma (429 sınırı)
        if e and e.get("dosya") == f and all(os.path.exists(f"{b}-{w}.webp") for w in (800, 480)):
            out.setdefault(iso, {})[k] = e; continue
        q = urllib.parse.urlencode({"action":"query","format":"json","titles":"File:"+f,"prop":"imageinfo","iiprop":"url|extmetadata","iiurlwidth":1200,"iiextmetadatafilter":"LicenseShortName|LicenseUrl|Artist"})
        p = list(json.loads(get("https://commons.wikimedia.org/w/api.php?"+q))["query"]["pages"].values())[0]
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        lic = (m.get("LicenseShortName") or {}).get("value", "")
        if not OK.match(lic): print("RED lisans", k, lic); continue
        art = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", (m.get("Artist") or {}).get("value", "")))).strip()
        art = re.sub(r"^This Photo was taken by (.+?)\..*$", r"\1", art)[:80]
        raw = os.path.join(D, "_tmp"); open(raw, "wb").write(get(ii["thumburl"]))
        for w in (800, 480):
            subprocess.run(["convert", raw, "-resize", f"{w}x", "-strip", "-quality", "80", f"{b}-{w}.webp"], check=True)
        os.remove(raw)
        out.setdefault(iso, {})[k] = {"dosya": f, "sahip": art, "lisans": lic, "lisans_url": (m.get("LicenseUrl") or {}).get("value", ""), "sayfa": ii["descriptionurl"]}
        print("ok", k, lic, art)
json.dump(out, open(os.path.join(D, "kaynak.json"), "w"), ensure_ascii=False, indent=1)
