"""Yoldayız: ilk ekran (yol özeti) ve sokak haritası metinleri (tr, en). Öbür 9 dil kaynak/araclar/ceviri/<dil>.json'dadır."""
U = {'tr': dict(
    h_buy="Haritayı büyüt", h_kuc="Haritayı küçült", h_yak="Yakınlaştır", h_uz="Uzaklaştır",
    h_net="İnternetsiz çizim. Sokaklar internet varken görünür.",
    h_ac="Sokak haritasını aç", h_ac2="Harita görselleri OpenStreetMap’ten gelir. Açarsanız baktığınız bölge ve IP adresiniz oraya gider; bu, yaklaşık yerinizi gösterebilir.",
    o_geri="Yol özetine dön", o_y="Ülke ülke yol", o_y2="Hız, ücret, kurallar ve sınır", o_g2="Kim yolda, kim molada, görün",
    y_hizn="Hız sınırı ayrıntısı", r_yolm="Yoldan {k} m uzakta", r_yolk="Yoldan {k} km uzakta", r_kusn="Uzaklıklar kuş uçuşudur."),
 'en': dict(
    h_buy="Enlarge the map", h_kuc="Make the map smaller", h_yak="Zoom in", h_uz="Zoom out",
    h_net="Offline drawing. Streets appear when you have internet.",
    h_ac="Show the street map", h_ac2="The map images come from OpenStreetMap. If you open the map, the area you look at and your IP address go there; this can reveal roughly where you are.",
    o_geri="Back to the route overview", o_y="Country by country", o_y2="Speed limits, charges, rules and border", o_g2="See who is driving and who is on a break",
    y_hizn="Speed limit details", r_yolm="{k} m from the road", r_yolk="{k} km from the road", r_kusn="Distances are in a straight line.")}
# formun altındaki gizlilik cümlesine eklenir
GIZ = {'tr': "Harita görselleri OpenStreetMap’ten gelir.", 'en': "Map images come from OpenStreetMap."}
