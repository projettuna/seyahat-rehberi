#!/usr/bin/env python3
"""Yoldayız: resmî yol çalışmaları ve kapanışlar. veri/yol/calisma/<ISO>.json dosyalarını yeniler; her yayında koşar (yayin.yml), ek kurulum gerekmez.
Kaynaklar ve şartları (25.12.2026'da okundu; ekranda ve KAYNAK.txt'de adları yazar):
DE  Autobahn GmbH, verkehr.autobahn.de (yalnız otoyol; yazılı kullanım şartı bulunamadı, Tuna'nın 25.12.2026 kararıyla kaynağı yazılarak kullanılır, itiraz gelirse aynı gün kaldırılır)
ES  DGT, nap.dgt.es (Katalonya ve Bask Bölgesi yok; sayfasında "Licence and Free of charge" yazar, aynı karar)
FR  Bison Futé / DIR, tipi.bison-fute.gouv.fr (Licence Ouverte 2.0; ücretli otoyollar yok)   NL  NDW, opendata.ndw.nu (CC0)
LU  CITA, cita.lu (CC0)   FI  Fintraffic, tie.digitraffic.fi (CC BY 4.0)
Hesap isteyenler (anahtar GitHub gizli değerinde; dosyaları depoda durmaz, yayın sırasında yazılır. Anahtar yoksa ya da kaynak okunamazsa sitedeki son liste kalır):
AT  ASFINAG, content.asfinag.at (CC BY 4.0 + ek şartlar: kaynak yazılır, sınır ve yasak metni değiştirilemez, bu yüzden hız sınırı yazılmaz; yalnız otoyol ve hızlı yol)   YOL_AT_ADRES
SE  Trafikverket, api.trafikinfo.trafikverket.se (CC0; "Suspended" = etkin değil, alınmaz)   YOL_SE_KEY
LV  Latvijas Valsts ceļi, transportdata.gov.lv (CC0; yol numarası vermez)   YOL_LV_CALISMA_KEY, YOL_LV_KAPANIS_KEY (sıraları önemsiz, ikisi de okunur)
SI  NAP SI, b2b.nap.si (CC BY-SA 4.0: SI.json de aynı lisansla sunulur; kullanıcı adı aşağıda, şifre gizli değerde)   YOL_SI_SIFRE
Yazılan kayıt: [yol, yer, tür, süreler, orta nokta, kenarlar, ek]
  tür 1 çalışma (yol açık), 2 yol kapalı, 3 bir gidiş yönü kapalı
  süreler [[başlangıç, bitiş]] ülkenin yerel saatiyle; bitiş "" = bildirilmemiş; haftalık tekrar [ilk gün, son gün, saat, saat, "35"] (1 = pazartesi)
  orta nokta [enlem, boylam]; kenarlar [ağ kenarının sırası (veri/yol/ag.json "e") ya da kasaba yolu "kare:sıra" (veri/yol/yan; dosyanın "g" damgası ağınkiyle aynıysa geçerli), kesimin başı, sonu (binde), …]: sayfa rotanın kenarlarıyla eşler, konuma bakmaz
  ek {k: uzunluk km, h: hız sınırı, g: en dar geçiş m, y: gidiş yönü, t: 1 = baştan sona sıra gidiş yönüdür, z: n yalnız gece, d yalnız gündüz}
Yalnız yol ağımızın (veri/yol/durak/y-*.json) üstündeki kayıtlar yazılır; rampa ve yalnız kamyonu ilgilendiren kayıtlar atlanır.
Kaynak okunamazsa ya da kayıt sayısı birden çok düşerse o ülkenin eski dosyası kalır (dosyadaki tarih ekranda görünür), çıkış 1 olur.
Kullanım: python3 kaynak/yol/calisma-guncelle.py [ISO …] [--ham klasör]   (--ham: inen dosyaları saklar, varsa oradan okur)"""
import concurrent.futures, datetime as Z, glob, gzip, json, math, os, re, sys, time, urllib.parse, urllib.request, zoneinfo
import xml.etree.ElementTree as ET
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."); H = KOK + "/veri/yol/calisma"; SIMDI = Z.datetime.now(Z.timezone.utc)
A = sys.argv[1:]; HAM = A[A.index("--ham") + 1] if "--ham" in A else None; IST = [x for x in A if re.fullmatch("[A-Z]{2}", x)]
UFUK = 400  # gün: daha ilerisi yazılmaz
YER_TUTUCU = str(SIMDI.year + 10)
SAAT = {"DE": "Europe/Berlin", "FR": "Europe/Paris", "NL": "Europe/Amsterdam", "LU": "Europe/Luxembourg", "FI": "Europe/Helsinki", "ES": "Europe/Madrid", "AT": "Europe/Vienna", "SE": "Europe/Stockholm", "LV": "Europe/Riga", "SI": "Europe/Ljubljana"}
KAYNAK = {"DE": ["Autobahn GmbH des Bundes", "https://www.autobahn.de/"], "FR": ["Bison Futé, DIR (Licence Ouverte 2.0)", "https://www.bison-fute.gouv.fr/"],
          "NL": ["NDW (CC0)", "https://opendata.ndw.nu/"], "LU": ["CITA (CC0)", "https://www.cita.lu/"],
          "FI": ["Fintraffic / digitraffic.fi (CC BY 4.0)", "https://www.digitraffic.fi/en/road-traffic/"], "ES": ["DGT", "https://nap.dgt.es/"],
          "AT": ["ASFINAG (CC BY 4.0)", "https://www.asfinag.at/"], "SE": ["Trafikverket (CC0)", "https://www.trafikverket.se/"], "LV": ["Latvijas Valsts ceļi (CC0)", "https://lvceli.lv/"],
          "SI": ["NAP SI, nap.si (CC BY-SA 4.0)", "https://nap.si/"]}
ANAHTAR = {"AT": ["YOL_AT_ADRES"], "SE": ["YOL_SE_KEY"], "LV": ["YOL_LV_CALISMA_KEY", "YOL_LV_KAPANIS_KEY"], "SI": ["YOL_SI_SIFRE"]}
anahtar = lambda ad: os.environ.get(ad, "").strip()


def al(u, bas_=None, veri=None, ad=None, dene=6):  # ad: anahtar taşıyan adreslerde saklanacak dosyanın adı
    y = HAM and f"{HAM}/{ad or re.sub(r'[^A-Za-z0-9]+', '_', u)[-90:]}"
    if y and os.path.exists(y): return open(y, "rb").read()
    bas = time.time()
    for i in range(dene):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, data=veri, headers={"User-Agent": "Mozilla/5.0 (compatible; data-check/1.0)", "Accept-Encoding": "gzip", **(bas_ or {})}), timeout=90) as c: b = c.read()
            if b[:2] == b"\x1f\x8b": b = gzip.decompress(b)
            if not b.strip(): raise ValueError("boş yanıt")  # Lüksemburg sunucusu arada boş yanıt verir (25.12.2026)
            if y: open(y, "wb").write(b)
            return b
        except Exception:
            if i == dene - 1 or time.time() - bas > 100: raise  # adımın süresi 6 dakika
            time.sleep(3 + 5 * i)


def yerel(t, iso):  # ISO zaman → "2027-01-06T08:00" yerel
    if not t: return ""
    d = Z.datetime.fromisoformat(re.sub(r"(\.\d{6})\d+", r"\1", t.replace("Z", "+00:00")))
    return (d.astimezone(zoneinfo.ZoneInfo(SAAT[iso])) if d.tzinfo else d).strftime("%Y-%m-%dT%H:%M")


# ---------- Almanya: JSON, süreler Almanca açıklama satırlarında ----------
GUNLER = {a: str(i + 1) for i, a in enumerate("Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag".split())}
gd = lambda s: "20%s-%s-%s" % tuple(reversed(s.split(".")))
def de_sure(l):
    s = []; bas = None; T, S = r"(\d\d\.\d\d\.\d\d)", r"(\d\d:\d\d)"
    for q in l:
        if q.startswith("Die Baustelle gilt nicht"): break
        if m := re.fullmatch(rf"Beginn: {T} um {S} Uhr", q): bas = f"{gd(m[1])}T{m[2]}"
        elif m := re.fullmatch(rf"Ende: {T} um {S} Uhr", q): s.append([bas or "", f"{gd(m[1])}T{m[2]}"])
        elif m := re.fullmatch(rf"{T} von {S} bis {S} Uhr\.?", q): s.append([f"{gd(m[1])}T{m[2]}", f"{gd(m[1])}T{m[3]}"])
        elif m := re.fullmatch(rf"{T} {S}(?: Uhr)? bis zum {T} {S} Uhr\.?", q): s.append([f"{gd(m[1])}T{m[2]}", f"{gd(m[3])}T{m[4]}"])
        elif m := re.fullmatch(rf"Jeden (.+) zwischen dem {T} und dem {T} von {S} bis {S} Uhr\.?", q): s.append([gd(m[2]), gd(m[3]), m[4], "24:00" if m[5] == "00:00" else m[5], "".join(sorted({GUNLER[g] for g in re.findall(r"\w+tag|Mittwoch", m[1])}))])
    return s
def de():
    K = "https://verkehr.autobahn.de/o/autobahn/"; yollar = [y.strip() for y in json.loads(al(K))["roads"]]; assert len(yollar) > 90, "otoyol listesi eksik"
    with concurrent.futures.ThreadPoolExecutor(6) as p: l = list(p.map(lambda a: (a[0], json.loads(al(K + a[0] + "/services/" + a[1]))), [(y, s) for y in yollar for s in ("roadworks", "closure")]))
    o = []; suresiz = 0
    for yol, j in l:
        for x in j.get("roadworks", []) + j.get("closure", []):
            a = [q.strip() for q in x["description"]]; tur = {"ROADWORKS": 1, "SHORT_TERM_ROADWORKS": 1, "CLOSURE": 3}.get(x["display_type"])
            m = next((m for m in (re.match(r"(A\d+\w?): (.+?) -> (.+?), (.+)$", q) for q in a) if m), None)
            if not tur or not m or x["geometry"]["type"] != "LineString": continue  # rampa, park yeri, kamyon sınırı; yolun adı açıklamadan alınır, başlıktaki kavşaklarda öbür yol olabiliyor
            if x["isBlocked"] == "true": tur = 3
            s = de_sure(a)
            if not s: suresiz += 1; continue
            e = {"y": f"{m[2]} → {m[3]}", "t": 1}; uz = next((q for q in a if q.startswith("Länge:")), "")
            if m2 := re.search(r"Länge: ([\d.]+) km", uz): e["k"] = round(float(m2[1]), 1)
            if m2 := re.search(r"Max\. (\d+) km/h", uz): e["h"] = int(m2[1])
            if m2 := re.search(r"Durchfahrtsbreite: ([\d.]+) m", uz): e["g"] = float(m2[1])
            yer = x["title"].split(" | ", 1)[1] if " | " in x["title"] else re.sub(r"[\d.]+ km (?:vor|hinter) |^zwischen |\b(?:AS|AK|AD) ", "", m[4]).replace(" und ", " - ")
            o.append((m[1], yer, tur, s, [(c[1], c[0]) for c in x["geometry"]["coordinates"]], e))
    assert suresiz < len(o) / 20, f"Almanya: {suresiz} kaydın süresi okunamadı"
    return o


# ---------- DATEX II: Fransa (v2), Hollanda, Lüksemburg, İspanya (v3) ----------
ad = lambda e: e.tag.rsplit("}", 1)[-1]
def hepsi(e, *n): return [x for x in e.iter() if ad(x) in n]
def ilk(e, *n): return next((x.text.strip() for x in e.iter() if ad(x) in n and x.text and x.text.strip()), "")
tipi = lambda e: next((v.split(":")[-1] for k, v in e.attrib.items() if k.endswith("}type")), "")
KAPA = {"roadClosed": 2, "carriagewayClosures": 3, "closedPermanentlyForTheWinter": 2}
CALIS = {"laneClosures", "narrowLanes", "contraflow", "singleAlternateLineTraffic", "lanesDeviated", "newRoadworksLayout", "intermittentShortTermClosures", "doNotUseSpecifiedLanesOrCarriageways"}
def noktalar(r):
    g = hepsi(r, "posList")
    if g: return max(([(float(v[i]), float(v[i + 1])) for i in range(0, len(v) - 1, 2)] for v in (x.text.split() for x in g)), key=len) if len(g) == 1 else [p for x in g for p in zip(*[iter(map(float, x.text.split()))] * 2)]
    l = []
    for k in ("from", "to"):
        for x in hepsi(r, k)[:1]: l.append((float(ilk(x, "latitude")), float(ilk(x, "longitude"))))
    return l or [(float(ilk(x, "latitude")), float(ilk(x, "longitude"))) for x in hepsi(r, "pointCoordinates")[:1]]
def sureler(r, iso):
    p = [[yerel(ilk(x, "startOfPeriod"), iso), yerel(ilk(x, "endOfPeriod"), iso)] for x in hepsi(r, "validPeriod") if ilk(x, "startOfPeriod")]  # Fransa'da validPeriod yalnız "gece" gibi bir ad taşır
    return p or [[yerel(ilk(r, "overallStartTime"), iso), yerel(ilk(r, "overallEndTime"), iso)]]
def datex(b, iso):
    o = []
    def bir(s):
        R = [r for r in s if ad(r) == "situationRecord"]; isv = any(tipi(r) in ("MaintenanceWorks", "ConstructionWorks") for r in R) or any("roadMaintenance" in (x.text or "") or "constructionWork" in (x.text or "") for r in R for x in hepsi(r, "causeType")); yorum = [x.text or "" for r in R for x in hepsi(r, "value")]
        for r in R:
            t = tipi(r); y = ilk(r, "roadOrCarriagewayOrLaneManagementType"); ar = {x.text for x in hepsi(r, "vehicleType")}; kis = y == "closedPermanentlyForTheWinter"
            tur = KAPA.get(y) or (1 if y in CALIS or t in ("MaintenanceWorks", "ConstructionWorks") else 0)
            if not tur or not (isv or kis) or ar and not ar & {"car", "anyVehicle", "carOrLightVehicle"} or hepsi(r, "grossWeightCharacteristic", "heightCharacteristic", "widthCharacteristic"): continue
            ty = {x.text for x in hepsi(r, "carriageway") if x.text and x.text.strip()}; rampa = ty & {"entrySlipRoad", "exitSlipRoad", "slipRoads", "serviceRoad", "connectingCarriageway"}
            if rampa and (iso != "NL" or not ty & {"mainCarriageway", "parallelCarriageway"}): continue  # yalnız rampayı ilgilendirir
            if tur == 3 and any("beide richtingen" in x for x in yorum): tur = 2
            n = noktalar(r)
            if not n or not ilk(r, "overallStartTime") or iso == "NL" and len(n) < 2: continue  # Hollanda'da tek nokta kaydı işin adresidir; yolu etkileyen kesim ayrı kayıttadır
            if iso == "FR":
                sc = {}
                for x in hepsi(r, "name"): sc.setdefault(ilk(x, "tpegOtherPointDescriptorType"), []).append(ilk(x, "value"))
                yol = (sc.get("linkName") or [ilk(r, "roadNumber")])[0]; yer = " - ".join(dict.fromkeys(reversed(sc.get("townName", [])[:2])))
            elif iso == "NL": 
                # yol numarası açıklamada geçer; "volg A59" gibi yönlendirme sözünden sonrası başka yoldur, alınmaz
                m = {q for x in yorum for q in re.findall(r"\b([AN]\d{1,3})\b", re.split(r"(?i)volg|omleid|omgeleid|richting|\bvia\b|\broute", x)[0])}; yol = m.pop() if len(m) == 1 else ""
                yer = re.sub(r"^(?:Gemeente|Provincie) ", "", next((ilk(q, "value") for q in hepsi(r, "sourceName")), "")); yer = "" if "[" in yer or "beheerder" in yer else yer
            else: yol = ilk(r, "roadName", "roadNumber"); yer = ilk(r, "municipality")
            e = {}; h = ilk(r, "roadDestination"); ne = {ilk(x, "value") for x in hepsi(r, "periodName")}
            if "Uniquement de nuit" in ne: e["z"] = "n"
            elif "Uniquement de jour" in ne: e["z"] = "d"
            if iso == "NL" and tur != 2: e["t"] = 1  # Hollanda çizgileri gidiş yönündedir (25.12.2026: karşılıklı 272 kayıt çiftinin hepsinde doğrulandı)
            if iso == "LU" and h: e["y"] = h
            elif iso == "ES" and h: e["y"] = "→ " + h
            o.append((yol, yer, tur, sureler(r, iso), n, e))
    import io
    for _, s in ET.iterparse(io.BytesIO(b)):
        if ad(s) == "situation": bir(s); s.clear()
    return o


# ---------- Finlandiya ----------
def fi():
    o = []
    for f in json.loads(al("https://tie.digitraffic.fi/api/traffic-message/v2/roadworks"))["features"]:
        g = f["geometry"]
        if not g: continue
        c = g["coordinates"]; cok = g["type"] == "MultiLineString" and len(c) > 1; c = max(c, key=len) if g["type"] == "MultiLineString" else c if g["type"] == "LineString" else [c]
        for a in f["properties"]["announcements"][:1]:
            for p in a["roadWorkPhases"] or []:
                l = ((p.get("locationDetails") or a.get("locationDetails") or {}).get("roadAddressLocation") or {}); u = l.get("primaryPoint") or {}; v = l.get("secondaryPoint") or {}; kis = {r["type"]: r["restriction"] for r in p["restrictions"]}; e = {}
                if "speed limit" in kis: e["h"] = int(kis["speed limit"]["quantity"])
                if "vehicle width limit" in kis: e["g"] = kis["vehicle width limit"]["quantity"]
                if cok: e["k"] = 0  # parçalı çizginin uzunluğu bilinmez
                yer = " - ".join(dict.fromkeys(x for x in ((q.get("alertCLocation") or {}).get("name") for q in (u, v)) if x)) or u.get("municipality") or ""; no = (u.get("roadAddress") or {}).get("road")
                o.append((str(no or ""), yer, 2 if "road closed" in kis else 3 if "single carriageway closed" in kis else 1, [[yerel(p["timeAndDuration"]["startTime"], "FI"), yerel(p["timeAndDuration"].get("endTime"), "FI")]], [(q[1], q[0]) for q in c], e))
    return o


# ---------- Avusturya: DATEX II v2, otoyol ve hızlı yollar; her kaydın yalnız iki ucu vardır, çizim gidiş yönündedir ----------
AT_GUN = {g: str(i + 1) for i, g in enumerate("monday tuesday wednesday thursday friday saturday sunday".split())}
def at_sure(r):
    s = []
    for p in hepsi(r, "validPeriod"):
        a, b = yerel(ilk(p, "startOfPeriod"), "AT"), yerel(ilk(p, "endOfPeriod"), "AT"); h = [(ilk(x, "startTimeOfPeriod")[:5], ilk(x, "endTimeOfPeriod")[:5]) for x in hepsi(p, "recurringTimePeriodOfDay")]; g = "".join(sorted({AT_GUN[x.text.strip()] for x in hepsi(p, "applicableDay")})) or "1234567"
        if not h and g == "1234567": s.append([a, b])
        for u, v in h or [("00:00", "24:00")]:  # gece aşan aralıkta son gün, son başlangıç günüdür
            if h or g != "1234567": s.append([a[:10], (Z.date.fromisoformat(b[:10]) - Z.timedelta(1)).isoformat() if v <= u and b[11:] <= v else b[:10], u, "24:00" if v == "00:00" else v, g])
    return s or sureler(r, "AT")
def at():
    o = []
    for r in hepsi(ET.fromstring(al("https://content.asfinag.at/services/resource/" + anahtar("YOL_AT_ADRES"), ad="at.xml")), "situationRecord"):
        t = tipi(r); y = ilk(r, "roadOrCarriagewayOrLaneManagementType"); yol = ilk(r, "roadNumber"); m = next((ilk(x, "value") for x in hepsi(r, "generalPublicComment")), "")
        if t not in ("MaintenanceWorks", "ConstructionWorks", "RoadOrCarriagewayOrLaneManagement") or not re.fullmatch(r"[AS]\d+", yol): continue  # hız kaydı işin ek kaydıdır; "A07.7.4" gibi numaralar rampadır
        if any("slipRoad" in (x.text or "") for x in hepsi(r, "carriageway")) or re.search(r"(?:Auf|Ab)fahrtsrampe|Rampe\b", m) and "zwischen" not in m: continue
        serit = {x.text for x in hepsi(r, "lane")}
        if serit == {"hardShoulder"} or re.search(r"ist der Pannenstreifen gesperrt", m): continue  # yalnız emniyet şeridi
        n = [(float(ilk(x, "latitude")), float(ilk(x, "longitude"))) for g in hepsi(r, "linearByCoordinates")[:1] for k in ("start", "end") for x in hepsi(g, k)]
        if len(n) != 2 or n[0] == n[1]: continue
        e = {"t": 1}; u = [float(ilk(x, "distanceAlong")) for k in ("fromPoint", "toPoint") for x in hepsi(r, k)[:1]]
        if len(u) == 2 and abs(u[0] - u[1]) >= 100: e["k"] = round(abs(u[0] - u[1]) / 1000, 1)
        if q := re.search(r"In Fahrtrichtung von (.+?) nach (.+?) (?:zwischen|bei|von|im|in|auf|vor|nach)\b", m): e["y"] = f"{q[1]} → {q[2]}"
        elif q := re.search(r"in Fahrtrichtung (.+?) zwischen\b", m): e["y"] = "→ " + q[1]
        kav = r"(?:Anschlussstelle|Knoten|Halbanschlussstelle|Raststation|Rastplatz|Grenze|Tunnel) "; yer = ""; dur = r"(?:ist|sind|der|die|Die|Der|Das|gesperrt|veränderte|Verkehr|wird|werden|Gegenverkehr|auf|kommt|gilt|kein|keine|Bei|\d+)\b"
        if q := re.search(rf"zwischen (?:{kav})?(.+?) und (?:{kav})?(.+?) {dur}", m): yer = f"{q[1]} - {q[2]}"
        elif q := re.search(rf"bei {kav}(.+?) {dur}", m): yer = q[1]
        o.append(("A" + yol[1:].lstrip("0") if yol[0] == "A" else "S" + yol[1:].lstrip("0"), yer, 3 if y in ("roadClosed", "carriagewayClosures") else 1, at_sure(r), n, e, u))
    # aynı işin art arda gelen ya da üst üste binen parçaları (şerit şerit bildirilir) tek kesim olur; 1 km'den çok ara varsa ayrı kalır
    gr = {}; son = []
    for x in o: gr.setdefault((x[0], x[1], x[2], str(sorted(x[3])), x[5].get("y"), len(x[6]) == 2 and x[6][0] <= x[6][1]), []).append(x)
    for g in gr.values():
        yon = 1 if g[0][6] and g[0][6][0] <= g[0][6][-1] else -1; g.sort(key=lambda x: [v * yon for v in x[6]]); b = None
        for x in g:
            u = [v * yon for v in x[6]]
            if b and len(u) == 2 and u[0] - b[1] <= 1000:
                if u[1] > b[1]: b[1] = u[1]; son[-1][4][1] = x[4][1]
            else: b = u if len(u) == 2 else None; son.append([x[0], x[1], x[2], x[3], list(x[4]), dict(x[5])])
            if b and b[1] - b[0] >= 100: son[-1][5]["k"] = round((b[1] - b[0]) / 1000, 1)
    return son


# ---------- İsveç: JSON ----------
def se():
    soru = '<REQUEST><LOGIN authenticationkey="%s"/><QUERY objecttype="Situation" namespace="Road.TrafficInfo" schemaversion="1.6" limit="50000"><FILTER><ELEMENTMATCH><EQ name="Deviation.MessageType" value="Vägarbete"/></ELEMENTMATCH></FILTER></QUERY></REQUEST>' % re.sub(r"[^A-Za-z0-9-]", "", anahtar("YOL_SE_KEY"))
    o = []
    for d in json.loads(al("https://api.trafikinfo.trafikverket.se/v2/data.json", {"Content-Type": "text/xml"}, soru.encode(), "se.json"))["RESPONSE"]["RESULT"][0]["Situation"]:
        D = [x for x in d["Deviation"] if not x.get("Suspended")]; sinir = [x.get("TemporaryLimit") or "" for x in D]; e = {}
        if h := [int(q[1]) for v in sinir if (q := re.fullmatch(r"Hastighet: (\d+) ?km/h", v))]: e["h"] = min(h)  # "Rekommenderad hastighet" öneridir, sınır diye yazılmaz
        if g := [float(q[1].replace(",", ".")) for v in sinir if (q := re.fullmatch(r"fordonsbredd ([\d.,]+) ?m", v))]: e["g"] = min(g)
        for x in D:
            k = x["MessageCodeValue"]; c = ((x.get("Geometry") or {}).get("Line") or {}).get("WGS84") or ""; no = x.get("RoadNumber") or ""; l = x.get("LocationDescriptor") or ""; m = x.get("Message") or ""
            if d.get("Deleted") or k in ("speedRestrictionInOperation", "followDiversionSigns", "noOvertaking", "weightRestrictionInOperation") or not no or not c.startswith("LINESTRING"): continue  # numarasız kayıt belediye sokağıdır, çoğunun çizgisi yoktur
            if k == "roadClosed" and x.get("TemporaryLimit"): continue  # yalnız geniş ya da ağır araca kapalı; yol açıktır (25.12.2026: E45 ve 46 numaralı yol böyle geliyordu)
            if re.search(r"(?i)\bav-?(?:/| och )-?på-?fart|\b(?:av|på)farte?n?\b", l + " " + m) and re.search(r"(?i)avstäng|stäng", m): continue  # kapalı olan yalnız rampadır
            q = re.search(r"från (.+?) till (.+?)(?:,| (?:i )?båda riktningarna| i riktning| i [^ ]+(?: [^ ]+)? [Ll]än|$)", l); temiz = lambda v: re.sub(r"^(?:Trafikplats|Cirkulationsplats|Tpl) | \(\d+\w?\)", "", v).strip()
            a, b = yerel(x["StartTime"], "SE"), yerel(x.get("EndTime"), "SE"); gunler = "12345" if re.search(r"(?i)vardag|måndag ?(?:-|–|till) ?fredag", m) else "1234567"
            s = [[yerel(p["StartOfPeriod"], "SE")[:10], yerel(p["EndOfPeriod"], "SE")[:10], u["Start"], u["End"], "1234567"] for p in x.get("Schedule") or [] for u in p.get("RecurringTimePeriodOfDay") or []]
            if not s and k == "roadClosed" and b and (u := re.search(r"(\d\d)[.:](\d\d) ?(?:-|–|och|till) ?(\d\d)[.:](\d\d)", m)): s = [[a[:10], b[:10], f"{u[1]}:{u[2]}", f"{u[3]}:{u[4]}", gunler]]  # "Vägen avstängd mellan 07:00-16:00"
            yon = re.search(r"i riktning mot (.+?)(?:\.| i [^ ]+(?: [^ ]+)? [Ll]än|$)", l)
            o.append((re.sub(r"^Väg ", "", no), f"{temiz(q[1])} - {temiz(q[2])}" if q else "", (2 if x["AffectedDirectionValue"] == "BothDirections" else 3) if k == "roadClosed" else 1, s or [[a, b]],
                      [tuple(map(float, reversed(p.split()[:2]))) for p in c[c.index("(") + 1:c.rindex(")")].split(",")], {**e, **({"y": "→ " + yon[1]} if yon else {})}))
    return o


# ---------- Letonya: DATEX II v3, OpenLR noktaları ----------
def lv():
    o = []
    for i, k in enumerate(ANAHTAR["LV"]):
        if not anahtar(k): raise ValueError(k + " yok")
        b = al("https://www.transportdata.gov.lv/api/v1/get/file/download-file", {"x-api-key": anahtar(k), "Content-Type": "application/json"}, b'{"file_id": "1", "format": "xml"}', f"lv{i}.xml")
        for r in hepsi(ET.fromstring(b), "situationRecord"):
            t = tipi(r); y = ilk(r, "roadOrCarriagewayOrLaneManagementType"); tur = KAPA.get(y) or (1 if t in ("MaintenanceWorks", "ConstructionWorks") or y in CALIS else 0); g = hepsi(r, "firstDirection")
            n = [(float(ilk(x, "latitude")), float(ilk(x, "longitude"))) for x in hepsi(g[0] if g else r, "openlrCoordinates")]; n = [p if p[0] > p[1] else p[::-1] for p in n]  # örnek dosyada enlem ve boylam yer değiştirmişti
            if not tur or not n or ilk(r, "validityStatus") == "suspended": continue
            if not all(55 < p[0] < 59 and 20 < p[1] < 29 for p in n): raise ValueError("konum Letonya dışında")
            h = ilk(r, "temporarySpeedLimit"); o.append(("", "", tur, sureler(r, "LV"), n, {"h": int(float(h))} if h and float(h) > 0 else {}))
    return o


# ---------- Slovenya: DATEX II v3; kayıtların çoğu tek noktadır. Kullanıcı adı gizli değildir (kayıtlı adres), şifre gizli değerde ----------
SI_KULLANICI = "hello@verotrip.com"
def si_al(kume):
    y = HAM and f"{HAM}/si-{kume}"
    if y and os.path.exists(y): return open(y, "rb").read()
    v = urllib.parse.urlencode({"grant_type": "password", "username": SI_KULLANICI, "password": anahtar("YOL_SI_SIFRE")}).encode()
    t = json.loads(al("https://b2b.nap.si/uc/user/token", {"Content-Type": "application/x-www-form-urlencoded"}, v, "si-token", 3))["access_token"]
    if HAM and os.path.exists(f"{HAM}/si-token"): os.remove(f"{HAM}/si-token")
    return al("https://b2b.nap.si/data/" + kume, {"Authorization": "bearer " + t}, ad="si-" + kume, dene=3)
def si():
    o = []
    for r in hepsi(ET.fromstring(si_al("b2b.roadworks.datexii33")), "situationRecord"):
        t = tipi(r); y = ilk(r, "roadOrCarriagewayOrLaneManagementType"); tur = KAPA.get(y) or (1 if t in ("MaintenanceWorks", "ConstructionWorks") or y in CALIS else 0)
        if not tur or ilk(r, "validityStatus") == "suspended" or any(x.text == "slipRoad" for x in hepsi(r, "openlrFormOfWay")): continue  # rampa kaydı yazılmaz
        if ilk(r, "capacityRemaining") == "0": tur = 2
        n = noktalar(r) if hepsi(r, "posList") else [(float(ilk(x, "latitude")), float(ilk(x, "longitude"))) for x in hepsi(r, "coordinatesForDisplay")[:1]]
        if not n or not ilk(r, "overallStartTime"): continue
        if not all(45 < p[0] < 47.1 and 13 < p[1] < 16.8 for p in n): raise ValueError("konum Slovenya dışında")
        yer = next((v.text.strip() for x in hepsi(r, "locationDescription") for v in hepsi(x, "value") if v.get("lang") == "sl" and v.text), ""); yol = ""
        # tam yol numarası yer adının başında gelir ("R1-201, …", "A1-E61, E70, …"); roadName çoğunlukla yalnız yol sınıfıdır ("R1") ve yazılmaz
        if m := re.match(r"(?:([AH]\d+)(?:-E\d+)?(?:, E\d+)*|([GR]\d-\d+)), *(.+)$", yer): yol, yer = m[1] or m[2], m[3]
        o.append((yol, yer, tur, sureler(r, "SI"), n, {}))
    return o


OKU = {"DE": de, "AT": at, "SE": se, "LV": lv, "SI": si, "FI": fi, "FR": lambda: datex(al("https://tipi.bison-fute.gouv.fr/bison-fute-ouvert/publicationsDIR/Evenementiel-DIR/grt/RRN/content.xml"), "FR"),
       "NL": lambda: datex(al("https://opendata.ndw.nu/planningsfeed_wegwerkzaamheden_en_evenementen.xml.gz"), "NL"), "LU": lambda: datex(al("https://cita.lu/info_trafic/datex/situationrecord36"), "LU"),
       "ES": lambda: datex(al("https://nap.dgt.es/datex2/v3/dgt/SituationPublication/datex2_v37.xml"), "ES")}
EN_AZ = {"DE": 400, "FR": 15, "NL": 100, "LU": 1, "FI": 40, "ES": 60, "AT": 50, "SE": 200, "LV": 3, "SI": 30}
# ---------- yol ağının gerçek çizgileri: 0,01 derecelik karelerde parçalar (kenar sırası ve kenardaki yeriyle) ----------
# kasaba yollarının (veri/yol/yan) çizgileri n-*.json'dadır, sırası "kare:sıra" yazılır; çok yer tuttuğu için yalnız kayıtların geçtiği kareleri okunur
AG = {}; BOY = {}; KASABA = {}
def kenar_ekle(no, c, kare=None):
    x, y = c[0], c[1]; u = 0
    for i in range(2, len(c), 2):
        a, b = x + c[i], y + c[i + 1]; n = max(abs(c[i]), abs(c[i + 1])) // 80 + 1; w = math.hypot(c[i] * math.cos(math.radians(y / 1e4)), c[i + 1])
        for q in {(int((x + (a - x) * j / n) // 100), int((y + (b - y) * j / n) // 100)) for j in range(n + 1)}:
            if kare is None or q in kare: AG.setdefault(q, []).append((x, y, a, b, no, u, w))
        x, y = a, b; u += w
    BOY[no] = u
def ag():
    for f in glob.glob(KOK + "/veri/yol/durak/y-*.json"):
        for no, v in json.load(open(f, encoding="utf-8"))["e"].items():
            if v[0]: kenar_ekle(int(no), v[0])
def kasaba(N):  # N: kayıtların çizgileri
    for q in [q for q in AG if isinstance(AG[q][-1][4], str)]: AG[q] = [z for z in AG[q] if not isinstance(z[4], str)]  # önceki ülkeninki
    for q in [q for q in AG if not AG[q]]: del AG[q]
    kare = {(int(p[1] * 100 // 1) + i, int(p[0] * 100 // 1) + j) for n in N for p in ornek(n, 9) for i in (-1, 0, 1) for j in (-1, 0, 1)}
    # kare dosyası kenarın ilk ucuna göredir: komşu kareler de okunur
    b1 = {f"{y // 100 + i}_{x // 100 + j}" for x, y in kare for i in (-1, 0, 1) for j in (-1, 0, 1)}; b2 = {f"a{(y // 100 // 2 + i) * 2}_{(x // 100 // 2 + j) * 2}" for x, y in kare for i in (-1, 0, 1) for j in (-1, 0, 1)}
    for ad_ in sorted(b1 | b2):
        f = f"{KOK}/veri/yol/durak/n-{ad_}.json"
        if not os.path.exists(f): continue
        for no, v in json.load(open(f, encoding="utf-8"))["e"].items(): kenar_ekle(("ana" if ad_[0] == "a" else ad_) + ":" + no, v[0], kare)
def yakin(p):  # {kenar: (metre, kenardaki yeri 0-1)}
    x, y = p[1] * 1e4, p[0] * 1e4; k = math.cos(math.radians(p[0])); X, Y = int(x // 100), int(y // 100); en = {}
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            for a, b, c, d, no, bas, w0 in AG.get((X + i, Y + j), ()):
                u, v, w, z = (c - a) * k, d - b, (x - a) * k, y - b; t = max(0, min(1, (w * u + z * v) / (u * u + v * v or 1))); m = math.hypot(w - t * u, z - t * v) * 11.12
                if m < en.get(no, (9e9,))[0]: en[no] = (m, (bas + t * w0) / (BOY[no] or 1))
    return en
def boy(n): return sum(math.hypot((a[0] - b[0]) * 111200, (a[1] - b[1]) * 111200 * math.cos(math.radians(a[0]))) for a, b in zip(n, n[1:]))
def ornek(n, k):
    if len(n) <= 2: return list(n)
    m = [0]
    for a, b in zip(n, n[1:]): m.append(m[-1] + boy([a, b]))
    o = []
    for q in range(k):
        h = m[-1] * q / (k - 1); i = next((i for i in range(1, len(m)) if m[i] >= h - 1e-9), len(m) - 1); t = (h - m[i - 1]) / (m[i] - m[i - 1] or 1); o.append(tuple(n[i - 1][z] + (n[i][z] - n[i - 1][z]) * t for z in (0, 1)))
    return o
def agda(n, iso):  # kesimin üstünde olduğu kenarlar [sıra, baş, son, …] ya da []
    esik = {"NL": 45, "SE": 45, "LV": 45, "SI": 45}.get(iso, 120)
    if iso == "NL" and boy(n) < 200: return []  # kısa sokak kapanışı kavşakta ana yola değer
    s = [yakin(p) for p in ornek(n, 9)]; var = [q for q in s if q and min(m for m, _ in q.values()) <= esik]
    if len(var) < math.ceil(len(s) * .85): return []
    k = {}
    for q in var:
        e = min(m for m, _ in q.values())
        for no, (m, f) in q.items():
            if m <= e + 25 and m <= esik: k.setdefault(no, []).append(f)  # aynı yolu paylaşan kenarların hepsi
    az = 1 if len(var) < 3 else 2; k = {no: f for no, f in k.items() if len(f) >= az} or k
    return [z for no, f in sorted(k.items(), key=lambda q: (isinstance(q[0], str), q[0])) for z in (no, round(f[0] * 1000), round(f[-1] * 1000))]


def canlidan(iso):  # anahtarlı ülkenin depoda dosyası yok: "eski dosya" sitede duran son listedir
    y = f"{H}/{iso}.json"
    if os.path.exists(y) or not os.environ.get("GITHUB_ACTIONS"): return
    try:
        b = al(f"https://verotrip.com/veri/yol/calisma/{iso}.json?{int(time.time())}", dene=2); j = json.loads(b)
        if j["n"] == KENAR and j["l"]: os.makedirs(H, exist_ok=True); open(y, "wb").write(b)
    except Exception as e: print(f"Yol çalışması {iso}: sitede eski liste yok ({type(e).__name__} {str(e)[:60]})")


def yenile(iso):
    ham = OKU[iso](); bugun = SIMDI.strftime("%Y-%m-%d"); son = (SIMDI + Z.timedelta(UFUK)).strftime("%Y-%m-%d"); o = {}; at = {"süresi dolmuş": 0, "yol ağı dışında": 0}
    kasaba([q[4] for q in ham])
    for yol, yer, tur, s, n, e in ham:
        s = [[q[0], "" if q[1] >= YER_TUTUCU else q[1]] + list(q[2:]) for q in s]  # "2050-01-01" gibi bitişler yer tutucudur
        s = sorted({tuple(q) for q in s if (not q[1] or q[1] >= bugun) and q[0][:10] <= son})[:40]
        if not s: at["süresi dolmuş"] += 1; continue
        kn = agda(n, iso)
        if not kn: at["yol ağı dışında"] += 1; continue
        if len(n) == 2 and e.get("t") and any(kn[i + 1] == kn[i + 2] for i in range(0, len(kn), 3)): e = {a: b for a, b in e.items() if a != "t"}  # iki ucu ayrı kenarlarda: yön kenardan okunamaz, yazıyla söylenir
        ort = ornek(n, 3)[len(ornek(n, 3)) // 2]; yer = re.sub(r"\s+", " ", re.sub(r"[<>]|https?://\S+", "", yer)).strip(" -")[:90]; k = (yol, tuple(round(v * 1e3) for p in (n[0], n[-1]) for v in p), tuple(s))
        if k in o and (o[k][2] != 1 or tur == 1): continue  # aynı kesimin en ağır kaydı kalır
        if "k" not in e and len(n) > 1 and boy(n) >= 100: e = {**e, "k": round(boy(n) / 1000, 1)}
        if not e.get("k", 1): e = {a: b for a, b in e.items() if a != "k"}
        o[k] = [yol[:20], yer, tur, [list(q) for q in s], [round(v, 4) for v in ort], kn, e]
    l = sorted(o.values(), key=lambda q: (q[0], q[4], q[3], q[2], str(q[5]))); assert len(ham) >= EN_AZ[iso] and l or iso in ("LU", "LV") and ham, f"{iso}: yalnız {len(ham)} kayıt okundu"
    y = f"{H}/{iso}.json"
    if os.path.exists(y):
        d = json.load(open(y, encoding="utf-8")); yas = (SIMDI - Z.datetime.fromisoformat(d["t"].replace("Z", "+00:00"))).days
        assert len(l) >= len(d["l"]) * .4 or len(d["l"]) < 15 or yas > 4, f"{iso}: kayıt sayısı {len(d['l'])} iken {len(l)} oldu, eski dosya kaldı"
    os.makedirs(H, exist_ok=True); json.dump({"t": SIMDI.strftime("%Y-%m-%dT%H:%MZ"), "n": KENAR, "g": DAMGA, "k": KAYNAK[iso], "l": l}, open(y + ".yeni", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":")); os.replace(y + ".yeni", y)
    print(f"Yol çalışması {iso}: {len(ham)} kayıttan {len(l)} yazıldı ({sum(q[2] != 1 for q in l)} kapanış), {os.path.getsize(y) // 1024} KB; {at}")


if __name__ == "__main__":
    if HAM: os.makedirs(HAM, exist_ok=True)
    _ = json.load(open(KOK + "/veri/yol/ag.json", encoding="utf-8")); KENAR = len(_["e"]); DAMGA = (_.get("kr") or {}).get("g", ""); ag(); assert AG, "yol ağı okunamadı"; hata = 0
    for iso in IST or list(OKU):
        if iso in ANAHTAR: canlidan(iso)
        if not all(map(anahtar, ANAHTAR.get(iso, []))): print(f"Yol çalışması {iso}: anahtar yok, atlandı"); continue
        try: yenile(iso)
        except Exception as e: hata = 1; print(f"::warning::yol çalışması {iso} yenilenemedi, eski dosya kaldı: {type(e).__name__} {str(e)[:200]}")
    sys.exit(hata)
