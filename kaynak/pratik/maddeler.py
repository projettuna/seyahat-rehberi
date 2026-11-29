# Para ve yakıt ipuçları: yapı + kaynaklar. Metinler dil/<dil>.json (id -> [başlık, açıklama]; _ui arayüz).
K = "2026-11-29"
S = {
 "dcc": ["AB Tüzüğü 2019/518 (924/2009 md. 3a)", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019R0518"],
 "euro": ["AB Tüzüğü 2021/1230 md. 3", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R1230"],
 "ym": ["Hazine ve Maliye Bakanlığı, Yetkili Müesseseler Rehberi 2026", "https://ms.hmb.gov.tr/uploads/2026/04/Ek-1-2026-YETKILI-MUESSESELER-REHBERI-aedf4ee1bf55cbb5.pdf"],
 "afid": ["AB Direktifi 2014/94/EU md. 7", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32014L0094"],
 "cen": ["CEN-CENELEC, Avrupa yakıt etiketleri (EN 16942)", "https://www.cencenelec.eu/areas-of-work/fuel/"],
}
M = [  # id, sekme, tür, kaynaklar, rehber bağlantısı
 ("dcc", "para", "kural", ["dcc"], None),
 ("euro", "para", "kural", ["euro"], None),
 ("buro", "para", "kural", ["ym"], None),
 ("nakit", "para", "kural", [], "#kontrol"),
 ("iki-kart", "para", "oneri", [], None),
 ("sokak", "para", "oneri", [], None),
 ("etiket", "yakit", "kural", ["afid", "cen"], None),
 ("uyum", "yakit", "oneri", [], None),
 ("yanlis", "yakit", "oneri", [], None),
 ("fiyat", "yakit", "kural", [], "#kara-yolu"),
]
import json, glob, os
D = os.path.dirname(os.path.abspath(__file__))
metin = {os.path.basename(p)[:-5]: json.load(open(p, encoding="utf-8")) for p in sorted(glob.glob(D + "/dil/*.json"))}
ids = [m[0] for m in M]
ui0 = set(metin["tr"]["_ui"])
for l, t in metin.items():
    eks = [i for i in ids + ["_ui"] if i not in t]; fazla = [i for i in t if i not in ids and i != "_ui"]
    assert not eks and not fazla and set(t["_ui"]) == ui0, (l, eks, fazla, ui0 ^ set(t["_ui"]))
json.dump({"son_kontrol": K, "kaynaklar": S, "maddeler": [dict(id=a, sekme=b, tur=c, kaynak=d, rehber=e) for a,b,c,d,e in M], "metin": metin},
          open(os.path.join(D, "..", "pratik.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(M), "madde,", len(metin), "dil")
