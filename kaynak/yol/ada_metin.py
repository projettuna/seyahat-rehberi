"""Yoldayız: adalar ve feribot metinleri (tr, en; dokuz dil kaynak/araclar/ceviri/). yol.py okur."""
U = {'tr': dict(
    ryok="Bu iki yer arasında kara yolu ya da araba alan feribot bulamadık.",
    ferv="Bu sayı yalnız kara yoludur; deniz yolu aşağıda ayrı yazar.",
    f_km="{a} – {b}: denizde yaklaşık {k} km",
    f_km0="Denizde yaklaşık {k} km",
    f_bel="Bu hattın araba aldığını doğrulayamadık.",
    f_cok="Bu yolda {n} feribot var; aralarındaki bekleme süresini hesaba katın.",
    f_not="Deniz mesafesini açık haritadaki feribot hattından ölçtük, toplam kilometreye katmadık. Hattın bu tarihte çalışıp çalışmadığını, fiyatını ve aracınızı alıp almadığını şirkete sorun. Bazı hatlar yalnız yazın çalışır, bazılarında araç yeri azdır.",
    f_ada="Capri gibi bazı adalar yılın bir bölümünde dışarıdan gelen araçları almaz. Kuralı adanın belediyesinden öğrenin.",
    y_kk="Kıbrıs’ın kuzeyi ile güneyi arasında araçla geçilen kapılar var, ama bu yolu henüz hesaplamıyoruz.",
    r_ada="Adalarda durak listemiz eksik. Listede yer çıkmaması orada durak olmadığı anlamına gelmez.",
    m_n1="Mesafeyi Natural Earth açık yol haritasından, adalarda ve Monako’da OpenStreetMap ile Overture Maps verisinden ölçtük. Yaklaşıktır, yol tarifi değildir. Deniz yolu kilometreye ve yakıta katılmaz."),
     'en': dict(
    ryok="We could not find a road or a car ferry between these two places.",
    ferv="This is the road distance only; the sea crossing is listed separately below.",
    f_km="{a} – {b}: about {k} km by sea",
    f_km0="About {k} km by sea",
    f_bel="We could not confirm that this line takes cars.",
    f_cok="This route has {n} ferries; allow for the waiting time between them.",
    f_not="We measured the sea distance along the ferry line on the open map and did not add it to the total kilometres. Ask the company whether the line runs on your date, what it costs and whether it takes your vehicle. Some lines run only in summer and some have little room for vehicles.",
    f_ada="Some islands, such as Capri, do not admit visitors’ vehicles for part of the year. Check the rule with the island’s municipality.",
    y_kk="There are vehicle crossings between the north and the south of Cyprus, but we do not calculate this route yet.",
    r_ada="Our list of stops is incomplete on the islands. An empty list does not mean there are none.",
    m_n1="We measured the distance on the open Natural Earth road map and, for the islands and Monaco, on OpenStreetMap and Overture Maps data. It is approximate and not a route description. The sea crossing is not counted in the kilometres or the fuel.")}
# "Hangi ülkeler var?" sorusunun cevabı ve feribot sorusu
ULKE = {'tr': "Avrupa ve Türkiye: yaklaşık 98 bin şehir, ilçe, kasaba ve köy. Araba feribotuyla gidilen adalar da var. İzlanda, Faroe Adaları, Man Adası ve Manş Adaları yok. Azor Adaları ve Madeira’ya araba feribotu bulamadığımız için yol gösteremiyoruz. Her ülkede her bilgi yok; kaydımız olmayan yerde henüz yok yazar, tahmin yazmayız.",
        'en': "Europe and Türkiye: about 98,000 cities, towns and villages, including islands you can reach by car ferry. Iceland, the Faroe Islands, the Isle of Man and the Channel Islands are not covered. We cannot show a route to the Azores or Madeira because we found no car ferry to them. Not every detail exists for every country; where we have no record it says so, and we never guess."}
SSS = {'tr': ("Yolda feribot varsa mesafe nasıl hesaplanıyor?", "Toplam kilometre yalnız kara yoludur. Deniz yolunu ayrı yazarız ve açık haritadaki feribot hattından ölçeriz; geminin gerçek yolu biraz farklı olabilir. Sefer günü, fiyat ve araç kuralı kaydımız yok, hattı işleten şirkete sorun."),
       'en': ("How is the distance calculated if there is a ferry?", "The total is the road distance only. We list the sea crossing separately and measure it along the ferry line on the open map; the ship’s actual route may differ slightly. We have no record of sailing days, prices or vehicle rules, so ask the company that runs the line.")}
