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
HY = {
 "TK": {"ad": "Türk Hava Yolları", "ucus_durumu_url": "https://www.turkishairlines.com/tr-int/ucak-bileti/ucus-durumu/", "parametreli": False,
        "not": {"tr": "Sayfada \"Uçuş no\" seçip numarayı girin.", "en": "Choose \"Flight no\" on the page and enter the number."}, "son_kontrol": K},
 "PC": {"ad": "Pegasus Hava Yolları", "ucus_durumu_url": "https://www.flypgs.com/", "parametreli": False,
        "not": {"tr": "Ana sayfadaki \"Uçuş Durumu Sorgulama\" bölümünü kullanın.", "en": "Use the \"Flight status\" section on the home page."},
        "online_checkin": {"acilis_gun": 7, "kapanis_dk": {"ic": 45, "dis": 60}, "kaynak": "https://www.flypgs.com/faydali-bilgiler/diger-bilgiler/sikca-sorulan-sorular/check-in"}, "son_kontrol": K},
}
json.dump({"_not": "Ücretsiz sürüm: canlı uçuş verisi yok, resmî sayfalara yönlendirme. parametreli=false ise ucus_durumu_url uçuş numarası almaz ({no} yer tutucusu yok). onerilen_varis_dk havalimanının resmî tavsiyesi.",
           "son_kontrol": K, "havalimanlari": H, "havayollari": HY},
          open(os.path.join(D, "..", "havalimanlari.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(H), "havalimanı,", len(HY), "havayolu")
