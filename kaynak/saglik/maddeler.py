# Salgın ve sağlık modülü: yapı + kaynaklar + CDC anlık görüntüsü. Metinler dil/<dil>.json (id -> [başlık, açıklama]; _ui, _h hastalık, _lv düzey, _yer bölge).
# CDC listesi elle alınır (wwwnc.cdc.gov/travel/notices, tarayıcı/web-fetch); nöbetçi haftalık karşılaştırır. Ülke kodu ISO 3166-1 alpha-2; GLOBAL/SSA özel.
K = "2026-12-22"
S = {
 "cdc": ["ABD CDC, Travel Health Notices", "https://wwwnc.cdc.gov/travel/notices"],
 "ecdc": ["ECDC, Current threats", "https://www.ecdc.europa.eu/en/current-threats"],
 "ecdcph": ["ECDC, Public health events", "https://www.ecdc.europa.eu/en/public-health-events"],
 "ssm": ["T.C. Sağlık Bakanlığı THSSGM, Seyahat Sağlığı: Merkezlerimiz", "https://www.seyahatsagligi.gov.tr/Site/YetkiliMerkezler"],
 "ssl": ["THSSGM, seyahat sağlığı hizmeti veren merkezler listesi", "https://www.seyahatsagligi.gov.tr/Site/YetkiliMerkezListesi"],
 "asi": ["THSSGM, Aşılar", "https://www.seyahatsagligi.gov.tr/Site/Asilar"],
 "hat": ["THSSGM, Seyahat Sağlığı Danışma Hattı", "https://www.seyahatsagligi.gov.tr/Site/DanismaHatti"],
 "rapor": ["THSSGM, 2025 Yılı İdare Faaliyet Raporu", "https://www.hssgm.gov.tr/content/documents/belgeler/2025%20Y%C4%B1l%C4%B1%20%C4%B0dare%20Faaliyet%20Raporu.pdf"],
}
M = [  # id, sekme, tür, kaynaklar, rehber bağlantısı
 ("cdc", "salgin", "kural", ["cdc"], None),
 ("ecdc", "salgin", "kural", ["ecdc", "ecdcph"], None),
 ("teyit", "salgin", "oneri", [], "#tavsiye"),
 ("sigorta", "salgin", "oneri", [], "#kontrol"),
 ("merkez", "asi", "kural", ["ssm", "ssl"], None),
 ("zaman", "asi", "kural", ["ssm", "asi"], None),
 ("sertifika", "asi", "kural", ["ssm", "asi"], None),
 ("hat", "asi", "kural", ["hat"], None),
 ("ucret", "asi", "kural", ["rapor"], None),
 ("giris", "asi", "oneri", [], "#tavsiye"),
 ("ilac", "asi", "oneri", [], None),
]
# CDC Travel Health Notices, 22.12.2026: düzey, hastalık, yerler, bölge ayrıntısı (çevrilmez), CDC tarihi
CDC = [
 (4, "ebola_bdbv", ["CD"], "Ituri, Nord-Kivu", "2026-08-04"),
 (3, "ebola", ["CD"], "Haut-Uélé, Tshopo", "2026-08-04"),
 (2, "chik", ["CU"], "", "2026-12-10"),
 (2, "polio", ["GLOBAL"], "", "2026-12-09"),
 (2, "yf", ["VE"], "La Guaira", "2026-12-02"),
 (2, "yf", ["SS"], "Yei, Morobo", "2026-11-25"),
 (2, "chik", ["HN"], "El Paraíso", "2026-11-25"),
 (2, "malaria", ["PA"], "", "2026-11-17"),
 (2, "yf", ["BF", "CI", "GH"], "", "2026-11-09"),
 (2, "yf", ["CO"], "", "2026-10-16"),
 (2, "chik", ["NI"], "", "2026-09-03"),
 (2, "ebola", ["CD", "UG"], "", "2026-08-28"),
 (2, "zika", ["ID"], "", "2026-08-07"),
 (2, "chik", ["CR"], "", "2026-07-30"),
 (2, "chik", ["GF"], "", "2026-06-04"),
 (2, "malaria", ["YT"], "", "2026-06-02"),
 (2, "mening", ["CD"], "", "2026-03-24"),
 (1, "dengue", ["GLOBAL"], "", "2026-12-16"),
 (1, "nipah", ["IN"], "Telangana", "2026-12-16"),
 (1, "rmsf", ["MX"], "", "2026-12-10"),
 (1, "diph", ["SSA"], "", "2026-12-08"),
 (1, "mdrtyph", ["SN"], "", "2026-11-18"),
 (1, "ebola", ["KE"], "", "2026-10-19"),
 (1, "hepa", ["CR"], "", "2026-09-18"),
 (1, "paraty", ["YE"], "", "2026-08-26"),
 (1, "diph", ["HT"], "", "2026-06-25"),
 (1, "hepa", ["CA"], "", "2026-06-04"),
 (1, "measles", ["GLOBAL"], "", "2025-05-28"),
]
import json, glob, os
D = os.path.dirname(os.path.abspath(__file__))
metin = {os.path.basename(p)[:-5]: json.load(open(p, encoding="utf-8")) for p in sorted(glob.glob(D + "/dil/*.json"))}
ids = [m[0] for m in M]
OZ = ["_ui", "_h", "_lv", "_yer"]
ref = {k: set(metin["tr"][k]) for k in OZ}
assert len(metin) == 11, list(metin)
assert {h for _, h, *_ in CDC} <= ref["_h"], {h for _, h, *_ in CDC} - ref["_h"]
assert ref["_lv"] == {"1", "2", "3", "4"} and ref["_yer"] == {"GLOBAL", "SSA"}
for l, t in metin.items():
    eks = [i for i in ids + OZ if i not in t]; fazla = [i for i in t if i not in ids + OZ]
    assert not eks and not fazla, (l, eks, fazla)
    for k in OZ: assert set(t[k]) == ref[k], (l, k, ref[k] ^ set(t[k]))
    for i in ids: assert len(t[i]) == 2 and all(t[i]), (l, i)
json.dump({"son_kontrol": K, "kaynaklar": S, "maddeler": [dict(id=a, sekme=b, tur=c, kaynak=d, rehber=e) for a,b,c,d,e in M],
           "cdc": [dict(lv=a, h=b, yer=c, bolge=d, t=e) for a,b,c,d,e in CDC], "metin": metin},
          open(os.path.join(D, "..", "saglik.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(M), "madde,", len(CDC), "CDC uyarısı,", len(metin), "dil")
