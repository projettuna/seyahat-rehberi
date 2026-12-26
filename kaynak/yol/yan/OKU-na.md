# Kuzey Amerika (ABD, Kanada, Meksika) yol verisi -> veri/yol/na (yayında değil)

Üretim: `bash na_hepsi.sh <yardımcı veri klasörü>` (ne_10m_populated_places.geojson, cities500.json, admin1.json). Ham Overture yolları `$YAN_IS/ham` (yoksa na_indir.py indirir; hazır kopya ortak klasörde yol-calisma/na/). `BOLGE` boşken Avrupa üretimi değişmez.

Dosyalar: na_ag.py ana ağ; na_yer.py şehir ve kasabalar; na_hiz.py ABD/Kanada varsayılan hızları; na_ek.py Meksika "unclassified" yolları; na_feribot.py -> feribot-na.json (commit'li dosya elle yeniden seçilmedikçe kullanılır); sinir-na.json sınır kapıları; na_harita.py; na_olc.js rota ölçümü; na_tomtom.py TomTom karşılaştırması (yalnız denetim, sonuç veriye girmez; `python3 na_tomtom.py 120 90 7`). sinir_bol.py: sınırı geçen yol parçalarına bölme noktası yazar (ag.json ve karolarda `sb`, rota.js okur).

## Sınır kapıları
sinir-na.json elle gözden geçirilerek üretildi: ham veride iki yanı farklı ülke olan parçalar 0,6 km ile kümelendi, Overture border_control noktalarıyla karşılaştırıldı; sınır boyunca giden sokaklar, açılmamış Otay Mesa East, yalnız kamyona açık World Trade Bridge, kapalı Noyes gibi kümeler çıkarıldı. 166 geçiş kümesi (119 ABD–Kanada, 47 ABD–Meksika). Kapı noktası gecer() ile aynı köşedir. Taslak betikler: ortak klasör yol-calisma/na/kapi/ (tek parça bir betik yoktur; liste değişecekse sinir-na.json elle düzenlenir).

## Ölçüm (TomTom'a karşı, 26.12.2026, tohum 7, 447 rota)
Ortanca fark %1,5. %10'dan fazla sapan (ve 3 km'den fazla): %6,3 (ABD %4,2, Kanada %4,2, Meksika %11,8, uzun %4,5). Farklı tohumla (1) 408 rotada %5,4 (yol ağının erken hali). Aynı yöntemle Avrupa: kısa %8,1, uzun %3,3. Karşılaştırmalar arasında yer listesi değişince rastgele çiftler de değişir; küçük farklar gürültüdür.

## Bilinen eksikler
- Kışın kapananlar: veri/yol/na/gecit.json (26.12.2026), liste ve kaynaklar ../gecit/kaynak_na.py, ayrıntı ../gecit/OKU.md. Liste tam olduğu kanıtlanmadı.
- Ketchikan ana ağda yok; Hawaii adaları arasında yol yok (beklenen).
- Meksika kır yollarında sapma yüksek; bir kısmı TomTom'un başka yol seçmesi (ayrıca doğrulanmadı).
