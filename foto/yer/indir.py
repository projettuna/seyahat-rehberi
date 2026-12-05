# Ülke sayfası yer/semt fotoğrafları: foto/yer/liste.json'daki Commons dosyalarını indirir (800/480 webp), sahip ve lisansı API'den yazar.
# Yalnız özgür lisanslar; dosya seçimi elle ve kontak sayfasında gözle kontrol edilerek yapılır.
import json, os, re, subprocess, urllib.parse, urllib.request, html
D = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "VeroTripFotoBot/1.0 (https://verotrip.com)"}
OK = re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL)$", re.I)
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
src = json.load(open(os.path.join(D, "liste.json")))
out = {}
for iso, xs in src.items():
    for k, f in xs.items():
        q = urllib.parse.urlencode({"action":"query","format":"json","titles":"File:"+f,"prop":"imageinfo","iiprop":"url|extmetadata","iiurlwidth":1200,"iiextmetadatafilter":"LicenseShortName|LicenseUrl|Artist"})
        p = list(json.loads(get("https://commons.wikimedia.org/w/api.php?"+q))["query"]["pages"].values())[0]
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        lic = (m.get("LicenseShortName") or {}).get("value", "")
        if not OK.match(lic): print("RED lisans", k, lic); continue
        art = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", (m.get("Artist") or {}).get("value", "")))).strip()
        art = re.sub(r"^This Photo was taken by (.+?)\..*$", r"\1", art)[:80]
        raw = os.path.join(D, "_tmp"); open(raw, "wb").write(get(ii["thumburl"]))
        b = os.path.join(D, iso.lower()+"-"+k)
        for w in (800, 480):
            subprocess.run(["convert", raw, "-resize", f"{w}x", "-strip", "-quality", "80", f"{b}-{w}.webp"], check=True)
        os.remove(raw)
        out.setdefault(iso, {})[k] = {"dosya": f, "sahip": art, "lisans": lic, "lisans_url": (m.get("LicenseUrl") or {}).get("value", ""), "sayfa": ii["descriptionurl"]}
        print("ok", k, lic, art)
json.dump(out, open(os.path.join(D, "kaynak.json"), "w"), ensure_ascii=False, indent=1)
