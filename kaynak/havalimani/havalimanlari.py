# Havalimanı rehberi ve uçuş durumu yönlendirmesi (ücretsiz sürüm; canlı veri yok, resmî sayfalara bağlantı).
# Mobil (Seyahatim) ve rehber okur. Çıktı: ../havalimanlari.json. Yalnız resmî sitede okunan bilgi.
import json, os
D = os.path.dirname(os.path.abspath(__file__))
K = "2026-11-29"
IGA = "https://www.istairport.com"; SAW = "https://www.sabihagokcen.aero"
H = {
 "IST": {"ad": {"tr": "İstanbul Havalimanı", "en": "Istanbul Airport"}, "ulke": "TR", "sehir": "İstanbul",
         "resmi_site": IGA + "/",
         "resmi_ucus_durumu_url": {"giden": IGA + "/ucuslar/ucus-bilgileri/giden-ucuslar", "gelen": IGA + "/ucuslar/ucus-bilgileri/gelen-ucuslar"},
         "canli_bekleme_url": IGA + "/#beklemenoktalari",
         "otopark_url": IGA + "/havalimani/havalimani-ulasim/havalimani-otopark",
         "ulasim_url": IGA + "/havalimani/havalimani-ulasim/sehir-ici",
         "harita_url": IGA + "/havalimani/haritalar/havalimani-haritasi",
         "onerilen_varis_dk": {"ic": 120, "dis": 180},
         "cagri_merkezi": "444 1 442",
         "notlar": {"tr": ["Kalkış ve varışları resmî sitedeki Giden ve Gelen Uçuşlar sayfalarından ya da İstanbul Airport uygulamasından (\"uçuşu takip et\") izleyebilirsiniz.",
                           "Güvenlik ve pasaport noktalarındaki canlı bekleme süreleri resmî sitede yayımlanıyor.",
                           "Otoparkta 7 günden uzun kalışlar için 15 günlük, 15 günden uzun kalışlar için 30 günlük abonelik, otoparka girişten sonraki 3 saat içinde yapılabiliyor.",
                           "Katlı otoparkın çıkış bariyerlerinde HGS ile ödeme var; uygulamadan yapılan otopark ödemelerinde %10 indirim (15 ve 30 günlük abonelikler hariç)."],
                    "en": ["Follow departures and arrivals on the official Departures and Arrivals pages or in the Istanbul Airport app (\"track flight\").",
                           "Live waiting times at security and passport control are published on the official site.",
                           "For stays over 7 days a 15-day car park subscription, and for over 15 days a 30-day subscription, can be bought within 3 hours of entering the car park.",
                           "HGS payment is available at the multi-storey car park exit barriers; 10% off car park payments made in the app (not for 15- and 30-day subscriptions)."]},
         "kaynak": [["İGA, Sıkça Sorulan Sorular (Diğer)", IGA + "/sikca-sorulan-sorular"], ["İGA, Otopark", IGA + "/havalimani/havalimani-ulasim/havalimani-otopark"]],
         "son_kontrol": K},
 "SAW": {"ad": {"tr": "İstanbul Sabiha Gökçen Havalimanı", "en": "Istanbul Sabiha Gökçen Airport"}, "ulke": "TR", "sehir": "İstanbul",
         "resmi_site": SAW + "/",
         "resmi_ucus_durumu_url": {"giden": SAW + "/yolcu-ve-ziyaretciler/yolcu-rehberi/ucus-bilgi-ekrani", "gelen": SAW + "/yolcu-ve-ziyaretciler/yolcu-rehberi/ucus-bilgi-ekrani"},
         "otopark_url": SAW + "/yolcu-ve-ziyaretciler/ulasim-ve-otopark/otopark",
         "ulasim_url": SAW + "/yolcu-ve-ziyaretciler/ulasim-ve-otopark/ulasim",
         "onerilen_varis_dk": {"ic": 120, "dis": 180},
         "kontuar_kapanis_dk": {"ic": 45, "dis": 60},
         "notlar": {"tr": ["Biniş kartı iç hatlarda kalkıştan en geç 45 dakika, dış hatlarda 60 dakika önce alınmış olmalı; havayolları check-in kontuarlarını bu sürelerde kapatır.",
                           "İç hat uçuşlarda kimlik kontrolü için nüfus cüzdanı, ehliyet ya da pasaport yanınızda olmalı."],
                    "en": ["Your boarding pass must be issued at least 45 minutes before departure on domestic and 60 minutes on international flights; airlines close check-in counters at these times.",
                           "On domestic flights carry your national ID card, driving licence or passport for the ID check."]},
         "kaynak": [["Sabiha Gökçen Havalimanı, Check-in", SAW + "/yolcu-ve-ziyaretciler/ucustan-once/check-in"]],
         "son_kontrol": K},
}

def tav(kod, ad_tr, ad_en, sehir, host):
    u = "https://" + host + "/en"
    return {"ad": {"tr": ad_tr, "en": ad_en}, "ulke": "TR", "sehir": sehir, "resmi_site": u,
            "resmi_ucus_durumu_url": {"giden": u + "/departure-flights", "gelen": u + "/arrival-flights"},
            "ulasim_url": u + "/transports", "harita_url": u + "/terminal-map",
            "onerilen_varis_dk": {"ic": 120, "dis": 180}, "onerilen_varis_aralik_dk": {"ic": [90, 120], "dis": [120, 180]},
            "notlar": {"tr": ["Resmî tavsiye: iç hatlarda kalkıştan en az 1,5–2 saat, dış hatlarda 2–3 saat önce havalimanında olun; kesin süreyi havayolunuza sorun."],
                       "en": ["Official advice: be at the airport at least 1.5–2 hours before domestic and 2–3 hours before international departures; check the exact time with your airline."]},
            "kaynak": [[ad_tr + ", Departure Guide", u + "/departure-guide"]], "son_kontrol": K}
H["ESB"] = tav("ESB", "Ankara Esenboğa Havalimanı", "Ankara Esenboğa Airport", "Ankara", "esenbogaairport.com")
H["ADB"] = tav("ADB", "İzmir Adnan Menderes Havalimanı", "İzmir Adnan Menderes Airport", "İzmir", "izmirairport.com")
AYT = "https://www.antalya-airport.aero/passengers-visitors"
H["AYT"] = {"ad": {"tr": "Antalya Havalimanı", "en": "Antalya Airport"}, "ulke": "TR", "sehir": "Antalya", "resmi_site": "https://www.antalya-airport.aero/homepage",
    "resmi_ucus_durumu_url": {"giden": AYT + "/flight-info/international-departures", "gelen": AYT + "/flight-info/international-arrivals",
                              "ic_giden": AYT + "/flight-info/domestic-departures", "ic_gelen": AYT + "/flight-info/domestic-arrivals"},
    "terminal_listesi_url": AYT + "/flight-info/terminals",
    "otopark_url": AYT + "/parking", "ulasim_url": AYT + "/transportation",
    "onerilen_varis_dk": {"ic": 180, "dis": 180}, "onerilen_varis_aralik_dk": {"ic": [120, 180], "dis": [120, 180]},
    "notlar": {"tr": ["Resmî tavsiye: kalkıştan en az 2–3 saat önce check-in yapın.", "Havalimanında birden fazla terminal var (Terminal 1, Terminal 2, İç Hatlar); havayolunuzun terminalini resmî terminal listesinden kontrol edin.", "Terminal önünde yolcu indirme için duraklama 2 dakikayla sınırlı."],
               "en": ["Official advice: check in at least 2–3 hours before departure.", "The airport has several terminals (Terminal 1, Terminal 2, Domestic); check your airline's terminal in the official terminal list.", "Drop-off stops in front of the terminal are limited to 2 minutes."]},
    "kaynak": [["Antalya Havalimanı, Departing from AYT", AYT + "/passenger-guide/departing-from-ayt"], ["Antalya Havalimanı, Terminals", AYT + "/flight-info/terminals"]], "son_kontrol": K}
HY = {
 "TK": {"ad": "Türk Hava Yolları", "ucus_durumu_url": "https://www.turkishairlines.com/tr-int/ucak-bileti/ucus-durumu/", "parametreli": False,
        "not": {"tr": "Sayfada \"Uçuş no\" seçip numarayı girin.", "en": "Choose \"Flight no\" on the page and enter the number."}, "son_kontrol": K},
 "PC": {"ad": "Pegasus Hava Yolları", "ucus_durumu_url": "https://www.flypgs.com/", "parametreli": False,
        "not": {"tr": "Ana sayfadaki \"Uçuş Durumu Sorgulama\" bölümünü kullanın.", "en": "Use the \"Flight status\" section on the home page."},
        "online_checkin": {"acilis_gun": 7, "kapanis_dk": {"ic": 45, "dis": 60}, "kaynak": "https://www.flypgs.com/faydali-bilgiler/diger-bilgiler/sikca-sorulan-sorular/check-in"}, "son_kontrol": K},
}
# 9 dil (İçerik): ceviri.json; tr/en yukarıda. Havayolu adı: tr dışında resmî İngilizce ad (ad_en).
C = json.load(open(os.path.join(D, "ceviri.json"), encoding="utf-8"))
for k, a in H.items():
    a["ad"].update(C["ad"][k]); a["notlar"].update(C["notlar"][k])
    if a["sehir"] in C["sehir"]: a["sehir_l"] = C["sehir"][a["sehir"]]
for k, h in HY.items():
    h["ad_en"] = C["havayolu_ad_en"][k]; h["not"].update(C["havayolu_not"][k])
json.dump({"_not": "Ücretsiz sürüm: canlı uçuş verisi yok, resmî sayfalara yönlendirme. parametreli=false ise ucus_durumu_url uçuş numarası almaz ({no} yer tutucusu yok). onerilen_varis_dk havalimanının resmî tavsiyesi (aralık verilmişse üst sınır; aralık onerilen_varis_aralik_dk).",
           "son_kontrol": K, "havalimanlari": H, "havayollari": HY},
          open(os.path.join(D, "..", "havalimanlari.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(H), "havalimanı,", len(HY), "havayolu")
