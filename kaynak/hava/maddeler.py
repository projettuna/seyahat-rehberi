# Hava ve grev uyarıları: yapı + kaynaklar. Metinler dil/<dil>.json (id -> [başlık, açıklama]; _ui arayüz).
# Canlı veri çekilmiyor: her madde resmî canlı uyarı kaynağına bağlanır (bulut ağı ve CORS nedeniyle).
K = "2026-11-29"
S = {
 "mgm": ["Meteoroloji Genel Müdürlüğü, MeteoUyarı Türkiye", "https://www.mgm.gov.tr/Meteouyari/turkiye.aspx"],
 "mgmn": ["MGM, MeteoUyarı nedir?", "https://www.mgm.gov.tr/Meteouyari/meteouyari-nedir.aspx"],
 "ma": ["Meteoalarm (EUMETNET)", "https://meteoalarm.org/"],
 "fmi": ["Finlandiya Meteoroloji Enstitüsü, Meteoalarm tanıtımı", "https://en.ilmatieteenlaitos.fi/meteoalarm"],
 "wmo": ["WMO Severe Weather Information Centre", "https://severeweather.wmo.int/about.html"],
 "c28": ["AB Adalet Divanı, C-28/20 Airhelp, 23.03.2021", "https://fra.europa.eu/en/caselaw-reference/cjeu-case-c-2820-judgment"],
 "mit": ["İtalya Altyapı ve Ulaştırma Bakanlığı, grev takvimi", "https://www.mit.gov.it/calendario-scioperi"],
}
M = [  # id, sekme, tür, kaynaklar, rehber bağlantısı
 ("mgm", "hava", "kural", ["mgm", "mgmn"], None),
 ("meteoalarm", "hava", "kural", ["ma", "fmi"], None),
 ("wmo", "hava", "kural", ["wmo"], None),
 ("yol", "hava", "oneri", [], "#kara-yolu"),
 ("ucak", "hava", "oneri", [], None),
 ("c28", "grev", "kural", ["c28"], None),
 ("italya", "grev", "kural", ["mit"], None),
 ("teyit", "grev", "oneri", [], None),
 ("plan", "grev", "oneri", [], "#kontrol"),
]
import json, glob, os
D = os.path.dirname(os.path.abspath(__file__))
metin = {os.path.basename(p)[:-5]: json.load(open(p, encoding="utf-8")) for p in sorted(glob.glob(D + "/dil/*.json"))}
ids = [m[0] for m in M]
ui0 = set(metin["tr"]["_ui"])
assert len(metin) == 11, list(metin)
for l, t in metin.items():
    eks = [i for i in ids + ["_ui"] if i not in t]; fazla = [i for i in t if i not in ids and i != "_ui"]
    assert not eks and not fazla and set(t["_ui"]) == ui0, (l, eks, fazla, ui0 ^ set(t["_ui"]))
json.dump({"son_kontrol": K, "kaynaklar": S, "maddeler": [dict(id=a, sekme=b, tur=c, kaynak=d, rehber=e) for a,b,c,d,e in M], "metin": metin},
          open(os.path.join(D, "..", "hava.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(M), "madde,", len(metin), "dil")
