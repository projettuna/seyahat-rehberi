# Site araması

`build.js` modül verilerinden (vize, konsolosluk, başvuru, tavsiye, kontrol, pratik, hava, sağlık, eSIM) indeks üretir ve `motor.js` ile birleştirip `arama/arama.js` yazar. Rehber `build.js` bu dosyayı kabuğun sonuna ayrı script olarak ekler (`/*__ARAMA__*/`).

- API: `VTSearch.search(q, lang)` → `[{tur:"ulke"|"vize"|"ozellik"|"sayfa", baslik, alt, href, skor}]`, sıralı (ülke > vize > diğer).
- 11 dil; ülke adları tarayıcının `Intl.DisplayNames` verisinden her dilde, ek adlar (şehir, ada, kısaltma) `motor.js` içindeki `ALIAS`.
- Yazım hatası toleransı (Damerau-Levenshtein), önek eşleşmesi, kaba kök eşleşmesi.
- Vize bağlantıları ülkeye doğrudan gider: `#vize-turk-gr`, `#vize-giris-de`.
