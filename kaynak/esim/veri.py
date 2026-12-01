# eSIM / yurt dışı internet karşılaştırması: paketler + kaynaklar. Metinler dil/<dil>.json (_ui + not id -> [başlık, açıklama]).
# Fiyatlar her sağlayıcının kendi sayfasından, 29.11.2026. Engelli sağlayıcılara BAĞLANTI VERİLMEZ (Tuna kararı 29.11.2026).
K = "2026-11-29"
KUR = {"USD": 50.6955, "tarih": "2026-11-27", "kaynak": "https://www.tcmb.gov.tr/kurlar/today.xml"}  # TCMB döviz satış
SAG = {  # id: [ad, tür, url (engelliyse None), kapsam notu]
 "turkcell": ["Turkcell", "op", "https://www.turkcell.com.tr/paket-ve-tarifeler/yurt-disinda-kullanim"],
 "vodafone": ["Vodafone", "op", "https://www.vodafone.com.tr/tarifeler/yurt-disi-paketleri"],
 "tt": ["Türk Telekom", "op", "https://bireysel.turktelekom.com.tr/mobil/yurt-disi/yurt-disinda-faturali-kullanim"],
 "airalo": ["Airalo", "esim", None],
 "holafly": ["Holafly", "esim", None],
 "nomad": ["Nomad", "esim", None],
 "saily": ["Saily", "esim", None],
}
ENGELLI = {"airalo", "holafly", "nomad", "saily"}  # TBMM soru önergesi 14.08.2025 (BTK 10.07.2025 kararı)
# id, sağlayıcı, paket adı, bölge (avrupa|dunya), GB (0 = sınırsız), gün (None = sayfada yok), fiyat, para, dk, sms, ülke sayısı
P = [
 ("tc-avg1", "turkcell", "Avrupa Gezgin 1 GB", "avrupa", 1, 7, 300, "TRY", 200, 100, None),
 ("tc-avg3", "turkcell", "Avrupa Gezgin 3 GB", "avrupa", 3, 14, 600, "TRY", 200, 100, None),
 ("tc-avg10", "turkcell", "Avrupa Gezgin 10 GB", "avrupa", 10, 14, 1200, "TRY", 500, 200, None),
 ("tt-aa2", "tt", "Avrupa Avantaj 2GB", "avrupa", 2, 14, 400, "TRY", 200, 100, None),
 ("tt-aa10", "tt", "Avrupa Avantaj 10GB", "avrupa", 10, 14, 1100, "TRY", 500, 200, None),
 ("airalo-7", "airalo", "Europe", "avrupa", 0, 7, 25.00, "USD", 0, 0, 41),
 ("airalo-15", "airalo", "Europe", "avrupa", 0, 15, 40.00, "USD", 0, 0, 41),
 ("airalo-30", "airalo", "Europe", "avrupa", 0, 30, 60.00, "USD", 0, 0, 41),
 ("holafly-7", "holafly", "Europe", "avrupa", 0, 7, 27.50, "USD", 0, 0, 33),
 ("holafly-15", "holafly", "Europe", "avrupa", 0, 15, 51.50, "USD", 0, 0, 33),
 ("holafly-30", "holafly", "Europe", "avrupa", 0, 30, 76.50, "USD", 0, 0, 33),
 ("nomad-1", "nomad", "Europe 1 GB", "avrupa", 1, 7, 5.50, "USD", 0, 0, 35),
 ("nomad-3", "nomad", "Europe 3 GB", "avrupa", 3, 30, 12.00, "USD", 0, 0, 35),
 ("nomad-10", "nomad", "Europe 10 GB", "avrupa", 10, 30, 29.90, "USD", 0, 0, 35),
 ("saily-1", "saily", "Europe 1 GB", "avrupa", 1, 7, 4.99, "USD", 0, 0, 35),
 ("saily-3", "saily", "Europe 3 GB", "avrupa", 3, 30, 12.49, "USD", 0, 0, 35),
 ("saily-10", "saily", "Europe 10 GB", "avrupa", 10, 30, 35.99, "USD", 0, 0, 35),
 ("tc-gl1", "turkcell", "Global 1 GB", "dunya", 1, 7, 600, "TRY", 100, 100, None),
 ("tc-gl3", "turkcell", "Global 3 GB", "dunya", 3, 14, 1200, "TRY", 300, 200, None),
 ("vf-1", "vodafone", "Yurt Dışı 1 GB", "dunya", 1, None, 299, "TRY", 50, 10, 200),
 ("vf-3", "vodafone", "Yurt Dışı 3 GB", "dunya", 3, None, 699, "TRY", 100, 30, 200),
 ("vf-5", "vodafone", "Yurt Dışı 5 GB", "dunya", 5, None, 999, "TRY", 150, 50, 200),
 ("tt-k1", "tt", "Konforlu Yurt Dışı 1 GB", "dunya", 1, 7, 550, "TRY", 100, 100, 172),
 ("tt-k3", "tt", "Konforlu Yurt Dışı 3 GB", "dunya", 3, 14, 1150, "TRY", 300, 200, None),
]
# Kendi tarifeni yurt dışında kullan (günlük ücret): id, sağlayıcı, ad, ücret TL/gün, ülke sayısı
G = [
 ("tc-tyg", "turkcell", "Tarifen Yurt Dışında Geçerli", 500, 65),
 ("vf-red", "vodafone", "Red Her Şey Dahil Pasaport", 599, None),
]
NOT = [  # id, tür (kural|oneri), kaynak [ad, url]
 ("engel", "kural", ["TBMM yazılı soru önergesi, 14.08.2025 (BTK'nın 10.07.2025 tarihli kararı)", "https://cdn.tbmm.gov.tr/KKBSPublicFile/D28/Y3/T7/WebOnergeMetni/273a13dd-f7b9-4266-89dd-056e646bc2b4.pdf"]),
 ("durdur", "kural", ["Türk Telekom, Yurt Dışı Veri Hizmeti Durdurma Servisi (BTK kurul kararı)", "https://bireysel.turktelekom.com.tr/mobil/yurt-disi/yurt-disinda-faturali-kullanim/yurt-disi-veri-hizmeti-durdurma-servisi"]),
 ("ac", "kural", ["Vodafone; Türk Telekom", "https://www.vodafone.com.tr/tarifeler/yurt-disi-paketleri"]),
 ("uyum", "oneri", None),
 ("kur", "oneri", None),
]
import json, glob, os
D = os.path.dirname(os.path.abspath(__file__))
metin = {os.path.basename(p)[:-5]: json.load(open(p, encoding="utf-8")) for p in sorted(glob.glob(D + "/dil/*.json"))}
ids = [n[0] for n in NOT]; ui0 = set(metin["tr"]["_ui"])
for l, t in metin.items():
    eks = [i for i in ids + ["_ui"] if i not in t]; fazla = [i for i in t if i not in ids and i != "_ui"]
    assert not eks and not fazla and set(t["_ui"]) == ui0, (l, eks, fazla, ui0 ^ set(t["_ui"]))
assert len(metin) == 11, list(metin)
# Kaynaksız satırlar Kalite kararıyla gizli (30.11.2026): resmi paket sayfası doğrulanınca buradan çıkar.
GIZLI = {"tt-aa2", "tt-k1", "tt-k3"}  # tt-aa10 resmî sayfası doğrulandı (Kalite/Ayla 30.11.2026), açıldı; paket url: https://bireysel.turktelekom.com.tr/mobil/yurt-disi/yurt-disinda-faturali-kullanim/avrupa-avantaj-10gb1
for p in P: assert p[1] in SAG
out = {"son_kontrol": K, "kur": KUR, "saglayici": {k: dict(ad=v[0], tur=v[1], url=v[2], engelli=k in ENGELLI) for k, v in SAG.items()},
 "paketler": [dict(id=a, s=b, ad=c, b=d, gb=e, gun=f, fiyat=g, para=h, dk=i, sms=j, ulke=k, **({'gizli': True} if a in GIZLI else {})) for a,b,c,d,e,f,g,h,i,j,k in P],
 "gunluk": [dict(id=a, s=b, ad=c, fiyat=d, ulke=e) for a,b,c,d,e in G],
 "notlar": [dict(id=a, tur=b, kaynak=c) for a,b,c in NOT], "metin": metin}
json.dump(out, open(os.path.join(D, "..", "esim.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(P), "paket,", len(metin), "dil")
