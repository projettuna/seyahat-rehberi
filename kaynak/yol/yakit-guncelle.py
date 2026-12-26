#!/usr/bin/env python3
"""veri/araclar/yol-yakit.json dosyasını AB Haftalık Petrol Bülteni'nden yeniler (perşembe yayımlanır).
Ek kurulum gerekmez. Birleşik Krallık'ı GOV.UK haftalık verisinden, Türkiye'yi EPDK'nın günlük bülteninden, İzlanda'yı Gasvaktin'den, Meksika'yı hükûmetin istasyon fiyat dosyasından, ABD'yi EIA haftalık, Kanada'yı StatCan aylık verisinden yeniler.
Avro karşılığı için kurları Avrupa Merkez Bankası'ndan alır.
Öbür ülkelerin kayıtlarına dokunmaz; onlar elle okunur (gecerli_bitis geçince ekranda gösterilmez).
Kullanım: python3 kaynak/yol/yakit-guncelle.py [--dosya bulten.xlsx]
Şüpheli bülten (eksik ülke, eski tarih, aşırı fiyat ya da değişim) dosyayı değiştirmez, 1 ile çıkar."""
import csv, datetime, html, io, json, os, re, sys, urllib.request, zipfile
import xml.etree.ElementTree as ET

SAYFA = "https://energy.ec.europa.eu/data-and-analysis/weekly-oil-bulletin_en"
LISANS = {"ad": "CC BY 4.0", "url": "https://commission.europa.eu/legal-notice_en"}
CIKTI = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../veri/araclar/yol-yakit.json")
ULKE = dict(Austria="AT", Belgium="BE", Bulgaria="BG", Croatia="HR", Cyprus="CY", Czechia="CZ", Denmark="DK", Estonia="EE",
            Finland="FI", France="FR", Germany="DE", Greece="GR", Hungary="HU", Ireland="IE", Italy="IT", Latvia="LV",
            Lithuania="LT", Luxembourg="LU", Malta="MT", Netherlands="NL", Poland="PL", Portugal="PT", Romania="RO",
            Slovakia="SK", Slovenia="SI", Spain="ES", Sweden="SE")
KUR_SAYFA = "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"
KUR = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml"
AD = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"


def indir(u, ajan="Mozilla/5.0 (compatible; VeroTrip)"):
    r = urllib.request.Request(u, headers={"User-Agent": ajan})
    with urllib.request.urlopen(r, timeout=60) as c:
        return c.read()


def bulten_adresi(sayfa):
    for h in re.findall(r'href="([^"]+\.xlsx[^"]*)"', sayfa):
        h = html.unescape(h)
        if re.search(r"prices(%20|_| )with(%20|_| )taxes", h, re.I):
            return h if h.startswith("http") else "https://energy.ec.europa.eu" + h
    raise SystemExit("HATA: vergili fiyat dosyası sayfada bulunamadı")


def satirlar(veri):
    z = zipfile.ZipFile(io.BytesIO(veri))
    ortak = []
    if "xl/sharedStrings.xml" in z.namelist():
        ortak = ["".join(t.text or "" for t in si.iter(AD + "t")) for si in ET.fromstring(z.read("xl/sharedStrings.xml"))]
    ilk = sorted(n for n in z.namelist() if re.match(r"xl/worksheets/sheet\d+\.xml$", n))[0]
    for r in ET.fromstring(z.read(ilk)).iter(AD + "row"):
        s = {}
        for c in r.iter(AD + "c"):
            v = c.find(AD + "v")
            if c.get("t") == "inlineStr":
                d = "".join(t.text or "" for t in c.iter(AD + "t"))
            elif v is None or v.text is None:
                continue
            else:
                d = ortak[int(v.text)] if c.get("t") == "s" else v.text
            s[re.match(r"[A-Z]+", c.get("r")).group()] = d.strip()
        yield s


def coz(veri):
    t = list(satirlar(veri))
    bas = next(s for s in t if any("95" in v and "super" in v.lower() for v in s.values()))
    sutun = lambda *k: next(h for h, v in bas.items() if all(x in v.lower() for x in k))
    kol = {"benzin95": sutun("super", "95"), "dizel": sutun("automotive"), "lpg": sutun("lpg")}
    alt = t[t.index(bas) + 1]
    if any(alt[h].replace(" ", "") != "1000l" for h in kol.values()):
        raise SystemExit("HATA: birim 1000 l değil: %s" % alt)
    d = alt["A"]
    tarih = d[:10] if "-" in d else (datetime.date(1899, 12, 30) + datetime.timedelta(int(float(d)))).isoformat()
    u = {}
    for s in t:
        iso = ULKE.get(s.get("A", ""))
        if iso:
            u[iso] = {k: round(float(s[h]) / 1000, 3) for k, h in kol.items() if s.get(h)}
    return tarih, u


def denetle(tarih, u, eski):
    h = []
    if len(u) != 27: h.append("27 ülke yerine %d" % len(u))
    bugun = datetime.date.today()
    if not (bugun - datetime.timedelta(35)).isoformat() <= tarih <= bugun.isoformat(): h.append("bülten tarihi " + tarih)
    if tarih < eski.get("tarih", ""): h.append("bülten eldekinden eski")
    for iso, f in u.items():
        for k in ("benzin95", "dizel"):
            if k not in f: h.append("%s %s yok" % (iso, k))
        for k, v in f.items():
            e = eski.get("ulkeler", {}).get(iso, {}).get(k)
            if not (0.3 if k == "lpg" else 0.8) <= v <= 3.5: h.append("%s %s %s" % (iso, k, v))
            elif e and abs(v / e - 1) > 0.3: h.append("%s %s %s -> %s" % (iso, k, e, v))
    return h


def krallik():
    """GOV.UK haftalık pompa fiyatı (peni/litre) → GBP/L. Lisans: Open Government Licence v3.0."""
    d = json.loads(indir("https://www.gov.uk/api/content/government/statistics/weekly-road-fuel-prices"))
    u = next(a["url"] for a in d["details"]["attachments"] if "CSV" in a["title"] and "2018" in a["title"])
    t = [x.split(",") for x in indir(u).decode("utf-8-sig").splitlines() if x.strip()]
    b = [x.lower() for x in t[0]]
    if "ulsp" not in b[1] or "ulsd" not in b[2] or "pump" not in b[1] + b[2]:
        raise ValueError("GOV.UK sütunları değişmiş: %s" % t[0][:3])
    son = [x for x in t if re.match(r"\d\d/\d\d/\d{4}$", x[0]) and x[1] and x[2]][-1]
    g, a, y = son[0].split("/")
    p, z = round(float(son[1]) / 100, 3), round(float(son[2]) / 100, 3)
    if not (0.8 <= p <= 3 and 0.8 <= z <= 3): raise ValueError("GOV.UK fiyatı aralık dışı: %s" % son[:3])
    return gb_kayit(p, z, "%s-%s-%s" % (y, a, g), datetime.date.today().isoformat())


def gb_kayit(p, z, tarih, kontrol):
    return {"benzin95": p, "dizel": z, "birim": "GBP/L", "tarih": tarih, "kontrol": kontrol,
            "kaynak": {"ad": "GOV.UK: Weekly road fuel prices", "url": "https://www.gov.uk/government/statistics/weekly-road-fuel-prices",
                       "lisans": {"ad": "Open Government Licence v3.0", "url": "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"}}}


def turkiye(eski):
    """EPDK Petrol Piyasası Bayi Satış Fiyatı Bülteni (halka açık web servisi): en çok satış yapan 8 firmanın günlük ortalaması, TL/litre.
    Servis art arda isteği 429 ile çevirir; koşu başına tek istek atılır. Kayıt 7 gün yenilenmezse ekrandan düşer."""
    gun = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=3)).date()
    r = urllib.request.Request("https://apigateway.epdk.gov.tr/petrolBayiSatisFiyatBulten", json.dumps({"raporTarihi": gun.strftime("%d.%m.%Y")}).encode(),
                               {"User-Agent": "Mozilla/5.0 (compatible; VeroTrip)", "Content-Type": "application/json"}, method="GET")
    with urllib.request.urlopen(r, timeout=60) as c:
        return tr_kayit(json.loads(c.read()), gun, eski)


def tr_kayit(d, gun, eski):
    f = {x["Yakıt"]: x for x in d["data"]}
    y = {}
    for k, ad in (("benzin95", "Kurşunsuz Benzin 95 Oktan"), ("dizel", "Motorin")):
        x = f[ad]
        if x["Tarih"] != gun.isoformat() or x["Ölçü Birimi"] != "Litre": raise ValueError("EPDK kaydı beklenen gibi değil: %s" % x)
        y[k] = round(float(x["Fiyat"]), 2)
        if not 20 <= y[k] <= 300 or eski and abs(y[k] / eski[k] - 1) > 0.3: raise ValueError("EPDK fiyatı aralık dışı: %s" % x)
    return {**y, "birim": "TRY/L", "tarih": gun.isoformat(), "gecerli_bitis": (gun + datetime.timedelta(7)).isoformat(), "kontrol": gun.isoformat(),
            "kaynak": {"ad": "EPDK: Petrol Piyasası Bayi Satış Fiyatı Bülteni", "url": "https://www.epdk.gov.tr/Detay/Icerik/21-48-1008/akaryakit-fiyatlari"}}


GASVAKTIN = "https://raw.githubusercontent.com/gasvaktin/gasvaktin/master/vaktin/"


def izlanda(eski):
    """Gasvaktin: İzlanda'daki bütün istasyonların liste fiyatı (MIT lisansı, istasyon sitelerinden günde birkaç kez toplanır) → istasyonların düz ortalaması, ISK/L.
    Dosyada tarih yok; gün, şirket fiyat geçmişindeki son değişiklikten okunur: toplama durursa tarih eskir, kayıt yenilenmez ve ekrandan düşer."""
    return is_kayit(json.loads(indir(GASVAKTIN + "gas.min.json")), json.loads(indir(GASVAKTIN + "trends.min.json")), datetime.date.today(), eski)


def is_kayit(d, gecmis, gun, eski):
    son = max(v[-1]["timestamp"] for v in gecmis.values() if v)[:10]
    if not (gun - datetime.timedelta(21)).isoformat() <= son <= (gun + datetime.timedelta(1)).isoformat(): raise ValueError("Gasvaktin verisi eski: " + son)
    y = {}
    for k, a in (("benzin95", "bensin95"), ("dizel", "diesel")):
        f = [s[a] for s in d["stations"] if s.get(a)]
        if len(f) < 150: raise ValueError("Gasvaktin istasyon sayısı düşük: %d" % len(f))
        y[k] = round(sum(f) / len(f), 1)
        if not 100 <= y[k] <= 600 or eski and abs(y[k] / eski[k] - 1) > 0.3: raise ValueError("Gasvaktin fiyatı aralık dışı: %s %s" % (k, y[k]))
    return {**y, "birim": "ISK/L", "tarih": min(son, gun.isoformat()), "gecerli_bitis": (gun + datetime.timedelta(14)).isoformat(), "kontrol": gun.isoformat(),
            "kaynak": {"ad": "Gasvaktin", "url": "https://github.com/gasvaktin/gasvaktin", "lisans": {"ad": "MIT", "url": "https://github.com/gasvaktin/gasvaktin/blob/master/LICENSE"}}}


MX_DOSYA = "https://publicacionexterna.azurewebsites.net/publicaciones/prices"


def meksika(eski):
    """Meksika hükûmetinin (CRE/CNE) yayımladığı istasyon fiyat dosyası → istasyonların düz ortalaması (regular ve dizel), MXN/L.
    Dosyada tarih yok, gün indirildiği gündür. Kayıt 7 gün yenilenmezse ekrandan düşer."""
    return mx_kayit(indir(MX_DOSYA), datetime.date.today(), eski)


def mx_kayit(xml, gun, eski):
    k = ET.fromstring(xml)
    y = {}
    for a, tur in (("benzin95", "regular"), ("dizel", "diesel")):
        f = [v for v in (float(x.text) for x in k.iter("gas_price") if x.get("type") == tur) if 10 < v < 60]
        if len(f) < 5000: raise ValueError("Meksika istasyon sayısı düşük: %s %d" % (tur, len(f)))
        y[a] = round(sum(f) / len(f), 2)
        if eski and abs(y[a] / eski[a] - 1) > 0.3: raise ValueError("Meksika fiyatı aralık dışı: %s %s" % (tur, y[a]))
    return {**y, "birim": "MXN/L", "tarih": gun.isoformat(), "gecerli_bitis": (gun + datetime.timedelta(7)).isoformat(), "kontrol": gun.isoformat(),
            "kaynak": {"ad": "Gobierno de México (CNE)", "url": MX_DOSYA}}


EIA = "https://www.eia.gov/petroleum/gasdiesel/includes/gas_diesel_rss.xml"
GALON = 3.785411784


def abd(eski):
    """ABD Enerji Bilgi İdaresi (EIA) haftalık ülke ortalaması (kamu malı): normal benzin ve otoyol dizeli, USD/galon → USD/L.
    Kayıt 15 gün yenilenmezse ekrandan düşer."""
    return us_kayit(indir(EIA, "VeroTrip/1.0 (+https://verotrip.com)").decode("latin-1"), datetime.date.today(), eski)


def us_kayit(t, gun, eski):
    a, y, g = re.search(r"Data For (\d\d)/(\d\d)/(\d\d)", t).groups()[0:3]
    tarih = datetime.date(2000 + int(g), int(a), int(y))
    if not gun - datetime.timedelta(20) <= tarih <= gun: raise ValueError("EIA verisi eski: %s" % tarih)
    benzin, dizel = t.split("On-Highway Diesel")
    if "Regular Gasoline" not in benzin or "Gallon" not in dizel: raise ValueError("EIA dosyasının biçimi değişmiş")
    u = {}
    for k, b in (("benzin95", benzin), ("dizel", dizel)):
        u[k] = round(float(re.search(r"(\d\.\d{3})\s*\.\.\s*U\.S\.", b).group(1)) / GALON, 3)
        if not 0.4 <= u[k] <= 3 or eski and abs(u[k] / eski[k] - 1) > 0.3: raise ValueError("EIA fiyatı aralık dışı: %s %s" % (k, u[k]))
    return {**u, "birim": "USD/L", "tarih": tarih.isoformat(), "gecerli_bitis": (tarih + datetime.timedelta(15)).isoformat(), "kontrol": gun.isoformat(),
            "kaynak": {"ad": "U.S. Energy Information Administration", "url": "https://www.eia.gov/petroleum/gasdiesel/"}}


STATCAN = "https://www150.statcan.gc.ca/n1/tbl/csv/18100001-eng.zip"


def kanada(eski):
    """Statistics Canada, tablo 18-10-0001-01 (aylık): tabloda dizelin ülke ortalaması yok, iki yakıtta da listedeki şehirlerin düz ortalaması alınır, CAD/L.
    Ayın verisi ertesi ayın ortasında çıkar; ayın sonundan 60 gün sonra ekrandan düşer."""
    z = zipfile.ZipFile(io.BytesIO(indir(STATCAN)))
    return ca_kayit(z.read("18100001.csv").decode("utf-8-sig"), datetime.date.today(), eski)


def ca_kayit(metin, gun, eski):
    s = [x for x in csv.DictReader(io.StringIO(metin)) if x["GEO"] != "Canada" and x["VALUE"]]
    ay = max(x["REF_DATE"] for x in s)
    bas = datetime.date.fromisoformat(ay + "-01")
    son = (bas + datetime.timedelta(32)).replace(day=1) - datetime.timedelta(1)
    if not gun - datetime.timedelta(60) <= son <= gun: raise ValueError("StatCan verisi eski: " + ay)
    u = {}
    for k, tur in (("benzin95", "Regular unleaded gasoline at self service filling stations"), ("dizel", "Diesel fuel at self service filling stations")):
        f = [float(x["VALUE"]) / 100 for x in s if x["REF_DATE"] == ay and x["Type of fuel"] == tur]
        if len(f) < 12: raise ValueError("StatCan şehir sayısı düşük: %s %d" % (tur, len(f)))
        u[k] = round(sum(f) / len(f), 3)
        if not 0.7 <= u[k] <= 4 or eski and abs(u[k] / eski[k] - 1) > 0.3: raise ValueError("StatCan fiyatı aralık dışı: %s %s" % (k, u[k]))
    return {**u, "birim": "CAD/L", "tarih": son.isoformat(), "gecerli_bitis": (son + datetime.timedelta(60)).isoformat(), "kontrol": gun.isoformat(),
            "kaynak": {"ad": "Adapted from Statistics Canada, Table 18-10-0001-01. This does not constitute an endorsement by Statistics Canada of this product.", "url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000101",
                       "lisans": {"ad": "Statistics Canada Open Licence", "url": "https://www.statcan.gc.ca/en/reference/licence"}}}


def kurlar(xml, eski):
    """Avrupa Merkez Bankası günlük referans kurları (1 avro = kaç birim). Bosna-Hersek markı avroya sabit (1,95583).
    Sırp dinarı AMB listesinde yok: elle okunan NBS orta kuru 60 gün kullanılır, sonra düşer (sayfa o tutarı ayrı yazar)."""
    k = ET.fromstring(xml)
    c = [x for x in k.iter() if x.tag.endswith("}Cube")]
    tarih = next(x.get("time") for x in c if x.get("time"))
    r = {x.get("currency"): float(x.get("rate")) for x in c if x.get("currency") in ("TRY", "CZK", "DKK", "GBP", "HUF", "PLN", "RON", "SEK", "CHF", "NOK", "ISK", "MXN", "USD", "CAD")}
    bugun = datetime.date.today()
    if len(r) != 14 or not (bugun - datetime.timedelta(10)).isoformat() <= tarih <= bugun.isoformat(): raise ValueError("AMB kuru eksik ya da eski: %s %s" % (tarih, r))
    e = eski.get("kur", {}).get("r", {})
    for b, v in r.items():
        if e.get(b) and abs(v / e[b] - 1) > 0.2: raise ValueError("AMB kuru aralık dışı: %s %s -> %s" % (b, e[b], v))
    r["BAM"] = 1.95583
    elle = {b: x for b, x in eski.get("kur", {}).get("elle", {}).items() if x["tarih"] >= (bugun - datetime.timedelta(60)).isoformat()}
    r.update({b: x["r"] for b, x in elle.items()})
    return {"tarih": tarih, "kaynak": {"ad": "European Central Bank: euro reference rates", "url": KUR_SAYFA}, "r": r, "elle": elle}


def main():
    veri = open(sys.argv[2], "rb").read() if sys.argv[1:2] == ["--dosya"] else indir(bulten_adresi(indir(SAYFA).decode("utf-8", "replace")))
    eski = json.load(open(CIKTI, encoding="utf-8")) if os.path.exists(CIKTI) else {}
    tarih, u = coz(veri)
    h = denetle(tarih, u, eski)
    if h:
        raise SystemExit("HATA, dosya değişmedi: " + "; ".join(h))
    try:
        u["GB"] = krallik()
        if u["GB"]["tarih"] == eski.get("ulkeler", {}).get("GB", {}).get("tarih"): u["GB"] = eski["ulkeler"]["GB"]
    except Exception as x:   # AB verisi yine de yazılır, eldeki GB kaydı kalır
        print("::warning::GB yakıt fiyatı okunamadı: %s" % x)
    try:
        u["TR"] = turkiye(eski.get("ulkeler", {}).get("TR"))
    except Exception as x:   # eldeki TR kaydı süresi dolana kadar kalır
        print("::warning::TR yakıt fiyatı okunamadı: %s" % x)
    try:
        u["IS"] = izlanda(eski.get("ulkeler", {}).get("IS"))
    except Exception as x:   # eldeki IS kaydı süresi dolana kadar kalır
        print("::warning::IS yakıt fiyatı okunamadı: %s" % x)
    try:
        u["MX"] = meksika(eski.get("ulkeler", {}).get("MX"))
    except Exception as x:   # eldeki MX kaydı süresi dolana kadar kalır
        print("::warning::MX yakıt fiyatı okunamadı: %s" % x)
    for iso, oku in (("US", abd), ("CA", kanada)):
        try:
            u[iso] = oku(eski.get("ulkeler", {}).get(iso))
        except Exception as x:   # eldeki kayıt süresi dolana kadar kalır
            print("::warning::%s yakıt fiyatı okunamadı: %s" % (iso, x))
    kur = eski.get("kur")
    try:
        kur = kurlar(indir(KUR), eski)
    except Exception as x:   # eldeki kur kalır; sayfa kurun gününü yazar
        print("::warning::AMB kuru okunamadı: %s" % x)
    if kur == eski.get("kur") and tarih == eski.get("tarih") and all(eski["ulkeler"].get(i) == f for i, f in u.items()):
        print("değişiklik yok (%s)" % tarih); return
    # kendi kaynağı olan (AB dışı) kayıtlar korunur
    diger = {i: f for i, f in eski.get("ulkeler", {}).items() if i not in u}
    yeni = {"tarih": tarih, "kontrol": datetime.date.today().isoformat(), "birim": "EUR/L",
            "kaynak": {"ad": "European Commission, Weekly Oil Bulletin", "url": SAYFA, "lisans": LISANS}, "kur": kur, "ulkeler": {**u, **diger}}
    with open(CIKTI, "w", encoding="utf-8") as f:
        json.dump(yeni, f, ensure_ascii=False, separators=(",", ":"))
    print("yazıldı: %s, %d ülke; TR %s" % (tarih, len(yeni["ulkeler"]), {k: v for k, v in yeni["ulkeler"].get("TR", {}).items() if k != "kaynak"}))


if __name__ == "__main__":
    main()
