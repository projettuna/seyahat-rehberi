# Fotoğraflar iş akışı: foto/kaynak.json'daki Commons dosyalarını indirir, webp'ye çevirir, lisans bilgisini yazar.
# Yalnızca özgür lisanslar kabul edilir; sahip ve lisans Commons API'sinden alınır (elle yazılmaz).
import json, os, re, subprocess, urllib.parse, urllib.request, html
D = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "VeroTripFotoBot/1.0 (https://verotrip.com)"}
OK = re.compile(r"^(CC0|Public domain|CC BY(-SA)? \d\.\d.*|FAL)$", re.I)
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
src = json.load(open(os.path.join(D, "kaynak.json")))["ulkeler"]
FJ = os.path.join(D, "fotolar.json")
eski = json.load(open(FJ))["ulkeler"] if os.path.exists(FJ) else {}
out = {}
for iso, s in src.items():
    e = eski.get(iso)
    if e and e["dosya"] == s["dosya"] and all(os.path.exists(os.path.join(D, f"{iso.lower()}-{w}.webp")) for w in (480, 800, 1600)):
        out[iso] = dict(e, yer=s["yer"]); continue
    try:
        q = urllib.parse.urlencode({"action": "query", "format": "json", "titles": "File:" + s["dosya"], "prop": "imageinfo",
            "iiprop": "url|size|extmetadata", "iiurlwidth": 1920, "iiextmetadatafilter": "LicenseShortName|LicenseUrl|Artist|Credit"})
        p = next(iter(json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]["pages"].values()))
        i = p["imageinfo"][0]; m = i.get("extmetadata", {})
        lic = m.get("LicenseShortName", {}).get("value", "")
        if not OK.match(lic): print("ATLANDI (lisans)", iso, lic); continue
        artist = html.unescape(re.sub(r"<[^>]+>", "", m.get("Artist", {}).get("value", ""))).strip().split("\n")[0].strip()
        raw = os.path.join("/tmp", iso + ".jpg"); open(raw, "wb").write(get(i["thumburl"]))
        for w, q, kb in ((1600, "52", 230), (800, "60", 90), (480, "62", 40)):
            # Hız: kalite + üst sınır (webp:target-size), büyük dosya sitenin açılışını yavaşlatmasın
            subprocess.run(["convert", raw, "-resize", f"{w}x>", "-strip", "-quality", q, "-define", "webp:method=6", "-define", f"webp:target-size={kb * 1000}", "-define", "webp:pass=6",
                            os.path.join(D, f"{iso.lower()}-{w}.webp")], check=True)
        out[iso] = {"dosya": s["dosya"], "yer": s["yer"], "sahip": s.get("sahip") or artist[:120], "lisans": lic,
                    "lisans_url": m.get("LicenseUrl", {}).get("value", ""), "sayfa": i["descriptionurl"], "en": i["width"], "boy": i["height"]}
        print("OK", iso, lic, artist[:40])
    except Exception as ex:
        print("HATA", iso, ex)
for f in os.listdir(D):
    m = re.match(r"^([a-z]+)-(480|800|1600)\.webp$", f)
    if m and m.group(1).upper() not in out: os.remove(os.path.join(D, f))
json.dump({"kaynak": "Wikimedia Commons", "ulkeler": out}, open(os.path.join(D, "fotolar.json"), "w"), ensure_ascii=False, indent=1)
