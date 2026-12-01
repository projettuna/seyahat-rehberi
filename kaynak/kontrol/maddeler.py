# Kontrol listesi maddeleri: yapı + kaynaklar. Metinler kaynak/dil/<dil>.json içinde (id -> [başlık, açıklama]).
# kim: tr = Türk vatandaşı (Türkiye'den çıkış), yab = Türkiye'ye gelen ziyaretçi
# ulasim: None = hepsi; yoksa liste (ucak, arac, otobus, feribot)
# sch: None = her zaman; True = yalnız Schengen'e gidiyorsa; False = yalnız Schengen dışı
# tur: kural (resmî kaynaklı) / oneri (kaynak gerekmez, öneri olarak işaretlenir)
K = "2026-11-29"
S = {
 "sbc": ["AB Schengen Sınırlar Kodu (2016/399) md. 6", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0399"],
 "vk": ["AB Vize Kodu (810/2009) md. 15", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02009R0810-20200202"],
 "harc26": ["Resmî Gazete 31.12.2025 (33124, 5. Mük.)", "https://www.resmigazete.gov.tr/eskiler/2025/12/20251231M5-17.pdf"],
 "harcteb": ["Yurt Dışına Çıkış Harcı Uygulama Genel Tebliği (RG 28.12.2024)", "https://www.resmigazete.gov.tr/eskiler/2024/12/20241228-24.htm"],
 "nakittr": ["32 Sayılı Karara İlişkin Tebliğ md. 3 ve 4 (Hazine ve Maliye Bakanlığı)", "https://ms.hmb.gov.tr/uploads/2025/07/Turk-Parasi-Kiymetini-Koruma-Hakkinda-32-Sayili-Karara-Iliskin-Teblig-d2e065a8155e81ed.pdf"],
 "nakittr2": ["Resmî Gazete 28.03.2025 (25.000 TL → 185.000 TL)", "https://www.resmigazete.gov.tr/eskiler/2025/03/20250328-4.htm"],
 "nakitab": ["AB Tüzüğü 2018/1672 md. 3", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32018R1672"],
 "cob": ["Council of Bureaux (Yeşil Kart sistemi)", "https://www.cobx.org/article/4130/green-card-system-final"],
 "mfagr": ["Yunanistan Dışişleri Bakanlığı, 31.03.2026", "https://www.mfa.gr/en/briefing-of-diplomatic-correspondents-by-the-spokesperson-of-the-ministry-of-foreign-affairs-lana-zochiou-athens-31-03-2026/"],
 "gumruk": ["Ticaret Bakanlığı, yolcu muafiyetleri", "https://ticaret.gov.tr/gumruk-islemleri/sikca-sorulan-sorular/bireysel/yolcu-muafiyetleri"],
 "6458": ["6458 sayılı Kanun md. 7", "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6458.pdf"],
 "mfavize": ["T.C. Dışişleri Bakanlığı, yabancılar için vize bilgisi", "https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa"],
 "mfatr": ["T.C. Dışişleri Bakanlığı, Türk vatandaşları için vize bilgisi", "https://www.mfa.gov.tr/turk-vatandaslarinin-tabi-oldugu-vize-uygulamalari.tr.mfa"],
 "kgm": ["Karayolları Genel Müdürlüğü, yabancı plakalı araçlar", "https://www.kgm.gov.tr/SiteCollectionDocuments/KGMdocuments/Otoyollar/YabanciPlakaliAraclar.pdf"],
}
M = [
 # id, kim, ulasim, sch, tur, grup, kaynaklar, rehber bağlantısı
 ("pas-sch", ["tr"], None, True,  "kural", "belge", ["sbc"], "#vize"),
 ("pas-tr",  ["tr"], None, False, "oneri", "belge", [], "#vize"),
 ("vize-tr", ["tr"], None, None,  "kural", "belge", ["mfatr"], "#vize"),
 ("ada",     ["tr"], ["feribot"], None, "kural", "belge", ["mfagr"], "#vize"),
 ("sig-sch", ["tr"], None, True,  "kural", "belge", ["vk"], None),
 ("sig",     ["tr","yab"], None, False, "oneri", "belge", [], None),
 ("vize-yab",["yab"], None, None, "kural", "belge", ["mfavize"], "#vize-giris"),
 ("pas-yab", ["yab"], None, None, "kural", "belge", ["6458"], None),
 ("bilet",   ["tr","yab"], None, None, "oneri", "belge", [], None),
 ("harc",    ["tr"], None, None,  "kural", "para", ["harc26","harcteb"], None),
 ("nakit",   ["tr","yab"], None, None, "kural", "para", ["nakittr","nakittr2","nakitab"], None),
 ("yesil-tr",["tr"], ["arac"], None, "kural", "arac", ["cob"], "#kara-yolu-liste"),
 ("yol-tr",  ["tr"], ["arac"], None, "oneri", "arac", [], "#kara-yolu"),
 ("hgs",     ["yab"], ["arac"], None, "kural", "arac", ["kgm"], None),
 ("yesil-yab",["yab"], ["arac"], None, "oneri", "arac", [], None),
 ("tavsiye", ["tr","yab"], None, None, "oneri", "guven", [], "#tavsiye"),
 ("kons-tr", ["tr"], None, None, "oneri", "guven", [], "#konsolosluk"),
 ("kons-yab",["yab"], None, None, "oneri", "guven", [], "#konsolosluk-turkiyede"),
 ("dogrula", ["tr","yab"], None, None, "oneri", "guven", [], "#dogrulayici"),
 ("gumruk-tr",["tr"], None, None, "kural", "donus", ["gumruk"], None),
 ("gumruk-yab",["yab"], None, None, "kural", "donus", ["gumruk"], None),
 ("etkinlik",["yab"], None, None, "oneri", "guven", [], "#etkinlik"),
]
import json, glob, os
D = os.path.dirname(os.path.abspath(__file__))
metin = {os.path.basename(p)[:-5]: json.load(open(p, encoding="utf-8")) for p in sorted(glob.glob(D + "/dil/*.json"))}
ids = [m[0] for m in M]
for l, t in metin.items():
    eks = [i for i in ids + ["_ui"] if i not in t]
    fazla = [i for i in t if i not in ids and i != "_ui"]
    assert not eks and not fazla, (l, eks, fazla)
out = {"son_kontrol": K, "kaynaklar": S,
       "maddeler": [dict(id=a, kim=b, ulasim=c, sch=d, tur=e, grup=f, kaynak=g, rehber=h) for a,b,c,d,e,f,g,h in M],
       "metin": metin}
json.dump(out, open(os.path.join(D, "..", "kontrol.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(M), "madde,", len(metin), "dil")
