# Kışın kapanan dağ geçitleri (veri/yol/gecit.json)

`kaynak.py` 94 geçit ve dağ yolunu, kapandıkları ayları ve kaynaklarını tutar (son okuma 25.12.2026). `gecit.py` her geçidin ağda hangi yolun üstünde olduğunu bulur ve `veri/yol/gecit.json`'u yazar. Kareler (`../yan`), `ag.json` ya da `kaynak.py` değişince yeniden koşulur; damgası tutmayan dosyayı sayfa kullanmaz, `yol-gecit-test.js` hata verir.

- Tür 1: kaynağa göre her kış kapanır. Kapalı olması beklenen aylarda yol başka yerden çizilir ve sayfa bunu yazar; başka uygun yol yoksa geçitten geçer ve uyarır. Kapanış ve açılış aylarında yalnız "kapalı olabilir" denir.
- Tür 2: kışın kapanabilir. Yol değişmez, uyarı çıkar. Kaynağı olmayanlar OpenStreetMap'teki mevsimlik kapanış kaydından gelir; sayfa "resmî kaynaktan doğrulayamadık" der.
- Tür 3: uzun süreli kapalı (Silvretta, 2029'a kadar).
- Hesap: `rota.js`, `yolKis` (geçitten geçen yolu bulur, kapalıysa 600 km cezayla yeniden arar).

Her ekim ve nisanda kaynaklar yeniden okunur: `gun` (o kış kapandığı görülen gün), aylar ve Silvretta'nın açılış yılı güncellenir, `GUN` (gecit.py) değiştirilir.

`../yan` yeniden üretilince ağa yeni geçit girebilir: `python3 kaynak/yol/gecit/tara.py mevsim.json` mevsimlik kapalı olup listede bulunmayanları yazar (25.12.2026'da kalan dört kayıt listedeki geçitlerin uç parçaları ve yazın kapalı görünen bir yoldur).

Tünelli yollar kapalı sayılmaz: Gotthard, San Bernardino, Büyük Sankt Bernhard, Lærdal. Testte örnekleri vardır.
Eksik: Norveç'in il yolları için resmî liste okunamadı (vegvesen.no buluttan açılmıyor), OSM'den gelenler "kapanabilir" diye yazılır.
