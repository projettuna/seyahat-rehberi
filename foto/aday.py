# Fotoğrafı olmayan ülkeler için Commons'ta aday arar, küçük görselleri indirir, kontak sayfası üretir (foto/aday/).
# Seçim otomatik yapılmaz: adaylar gözle kontrol edilir, seçilen dosya kaynak.json'a "onay": true ile yazılır.
import json, os, re, subprocess, sys, time, urllib.parse, urllib.request, html
D = os.path.dirname(os.path.abspath(__file__)); sys.argv = sys.argv[:1]
src = open(os.path.join(D, "sec.py"), encoding="utf-8").read().split("kaynak_p = ")[0]
exec(src)  # get, bilgi, temiz, wd, uygun, OK, KOT, ART, MONTAJ, API, UA
A = os.path.join(D, "aday"); os.makedirs(A, exist_ok=True)
kaynak = json.load(open(os.path.join(D, "kaynak.json")))["ulkeler"]
red = json.load(open(os.path.join(D, "red.json")))["red"]
liste = json.load(open(os.path.join(D, "liste.json")))["ulkeler"]
liste = {**liste, "EU": "European Union"}
# Ülke başına aranacak yer adları (başlıkta geçen): genel arama ülke adını dikkate almadığı için elle yazıldı.
ARA = {"AO": ["Luanda", "Kalandula"], "BD": ["Dhaka", "Sundarbans", "Cox's Bazar"], "BJ": ["Cotonou", "Ganvie", "Ouidah"], "CD": ["Kinshasa", "Nyiragongo", "Virunga"],
 "CI": ["Abidjan", "Yamoussoukro"], "CM": ["Yaoundé", "Douala", "Mount Cameroon"], "DJ": ["Djibouti", "Lake Assal"], "DM": ["Roseau", "Dominica"], "EU": ["Berlaymont", "Brussels skyline"],
 "GA": ["Libreville", "Gabon"], "GQ": ["Malabo", "Bioko"], "GY": ["Kaieteur", "Georgetown Guyana"], "HT": ["Citadelle Laferrière", "Port-au-Prince", "Labadee"],
 "JM": ["Kingston Jamaica", "Negril", "Blue Mountains Jamaica"], "KKTC": ["Kyrenia", "Girne", "Bellapais"], "KW": ["Kuwait Towers", "Kuwait City"], "KZ": ["Almaty", "Astana", "Charyn"],
 "MH": ["Majuro", "Marshall Islands"], "MP": ["Saipan"], "MR": ["Nouakchott", "Chinguetti"], "MW": ["Lake Malawi", "Lilongwe", "Mulanje"], "NI": ["Granada Nicaragua", "Ometepe", "León Nicaragua"],
 "NO": ["Geirangerfjord", "Lofoten", "Bergen Bryggen"], "NR": ["Nauru"], "PW": ["Palau", "Rock Islands"], "PY": ["Asunción", "Encarnación"], "SB": ["Honiara", "Solomon Islands"],
 "SE": ["Stockholm", "Gamla stan"], "SO": ["Mogadishu", "Hargeisa", "Laas Geel"], "SV": ["San Salvador", "Suchitoto", "Santa Ana volcano"], "TL": ["Dili", "Cristo Rei Dili"],
 "UY": ["Montevideo", "Punta del Este", "Colonia del Sacramento"], "UZ": ["Registan", "Samarkand", "Bukhara", "Khiva"], "VU": ["Port Vila", "Vanuatu"], "YE": ["Sana'a", "Shibam", "Socotra"]}
def bul(s, n=30):
    try:
        r = get(API + urllib.parse.urlencode({"action": "query", "format": "json", "list": "search", "srnamespace": 6, "srlimit": n, "srsearch": s}))
        return [x["title"] for x in r.get("query", {}).get("search", [])]
    except Exception as e:
        print("ARAMA HATASI", s, e); return []
W = wd(); out = {}
for iso, ad in liste.items():
    if iso in kaynak and kaynak[iso].get("onay"): continue
    if iso in kaynak and not kaynak[iso].get("oto"): continue
    w = W.get(iso, {}); rd = set(red.get(iso, []))
    ham = []
    for y in ARA.get(iso, [ad]):
        yq = " ".join('intitle:"' + k + '"' if n == 0 and " " not in y else "intitle:" + k for n, k in enumerate(y.split())) if " " in y else 'intitle:"' + y + '"'
        for t in bul(yq + ' incategory:"Featured pictures on Wikimedia Commons" filetype:bitmap', 10): ham.append((3, t))
        for t in bul(yq + ' incategory:"Quality images" filetype:bitmap filew:>2400', 15): ham.append((2, t))
        for t in bul(yq + ' filetype:bitmap filew:>3000', 15): ham.append((1, t))
    for k in ("capimg", "cimg"):
        if w.get(k): ham.append((1.5, "File:" + w[k]))
    gor = {}
    for p, t in ham: gor.setdefault(t, p)
    inf = bilgi(list(gor)) if gor else {}
    ad_l = []
    for t, p in gor.items():
        i = inf.get(t)
        if not i or t[5:] in rd or not uygun(i, True): continue
        m = i.get("extmetadata", {})
        metin = t + " " + re.sub(r"<[^>]+>", " ", m.get("ImageDescription", {}).get("value", ""))[:400]
        if KOT.search(t + " " + m.get("Categories", {}).get("value", "")) or MONTAJ.search(t): continue
        ad_l.append((p + (0.5 if ART.search(metin) else 0) + (0.3 if i["width"] >= 3000 else 0), t))
    ad_l.sort(key=lambda x: -x[0]); sec = [t for _, t in ad_l[:8]]
    if not sec: print("ADAY YOK", iso, ad); out[iso] = []; continue
    # küçük görseller
    r = get(API + urllib.parse.urlencode({"action": "query", "format": "json", "titles": "|".join(sec), "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 330,
        "iiextmetadatafilter": "LicenseShortName|Artist"}))
    th = {p["title"]: p["imageinfo"][0] for p in r["query"]["pages"].values() if p.get("imageinfo")}
    out[iso] = []; dosyalar = []
    for n, t in enumerate(sec, 1):
        i = th.get(t)
        if not i: continue
        f = os.path.join("/tmp", f"{iso}-{n}.jpg")
        try: open(f, "wb").write(urllib.request.urlopen(urllib.request.Request(i["thumburl"], headers=UA), timeout=60).read())
        except Exception as e: print("İNDİRME HATASI", t, e); continue
        m = i.get("extmetadata", {})
        out[iso].append({"n": n, "dosya": t[5:], "lisans": m.get("LicenseShortName", {}).get("value", ""),
                         "sahip": html.unescape(re.sub(r"<[^>]+>", "", m.get("Artist", {}).get("value", ""))).strip().split("\n")[0][:80]})
        dosyalar.append(f)
    if dosyalar:
        subprocess.run(["montage", "-label", "%t", *dosyalar, "-tile", "8x1", "-geometry", "230x150+3+3", "-background", "white", "-pointsize", "16", os.path.join("/tmp", f"satir-{iso}.jpg")], check=True)
    print("ADAY", iso, len(out[iso])); time.sleep(0.5)
json.dump(out, open(os.path.join(A, "adaylar.json"), "w"), ensure_ascii=False, indent=1)
for f in os.listdir(A):
    if f.startswith("sayfa-"): os.remove(os.path.join(A, f))
sat = [os.path.join("/tmp", f"satir-{iso}.jpg") for iso in out if os.path.exists(os.path.join("/tmp", f"satir-{iso}.jpg"))]
for k in range(0, len(sat), 6):
    subprocess.run(["convert", *sat[k:k + 6], "-background", "white", "-append", "-quality", "70", os.path.join(A, f"sayfa-{k // 6 + 1:02d}.jpg")], check=True)
print("sayfa", (len(sat) + 5) // 6)
