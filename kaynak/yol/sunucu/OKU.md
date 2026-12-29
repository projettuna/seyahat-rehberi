# Yoldayız sunucusu

Arkadaş grubu ve sınırda bekleme ölçümü için küçük sunucu: Cloudflare Workers + D1. Kod `sunucu.mjs`, tablolar `sema.sql`, kapı listesi `../kapilar.json`.

Takma ad, durum ve son yer telefonda şifrelenir; anahtar yalnız gruptakilerin telefonunda ve davet bağlantısındadır, sunucu okuyamaz. Yalnız son yer durur, geçmiş tutulmaz. Biri ayrılınca anahtar yenilenir. Telefon, e-posta ve açık IP adresi hiçbir tabloda yoktur.

`calistir.mjs` aynı kodu Cloudflare olmadan, Node 24 ve tek SQLite dosyasıyla çalıştırır. Testler onu kullanır; ileride Türkiye'deki bir sunucuya taşınırken de o kullanılır (önüne HTTPS veren ve gerçek adresi `cf-connecting-ip` başlığıyla ileten bir vekil sunucu konur, istek günlüğü kapatılır, D1 dökümü alınıp dosyaya yüklenir).

## Açılış sırası

1. Cloudflare hesabı ücretsiz açılır (Workers Free yeter). Panelde Workers bölümü bir kez açılır ve alt alan adı `verotrip` yapılır (adres sayfanın kaynağında görünür; kişi adı ya da e-posta kalmasın). Depoya tek gizli değer eklenir: `CLOUDFLARE_API_TOKEN` (yetkiler: Workers Scripts > Edit, D1 > Edit). Hesap numarası gizli değildir, iş akışında yazar.
2. `Yoldayız sunucusu` iş akışı main dalında elle başlatılır. Veri tabanını Avrupa Birliği yargı bölgesinde kurar, tabloları yazar, sunucuyu yayına alır, adresi özete yazar.
3. Tuna gizlilik metnini ve kalan KVKK riskini görüp açmayı onayladıktan sonra (Cloudflare standart sözleşmeyi imzalarsa metindeki "henüz imzalanmamıştır" cümlesi değişir) adres `../sunucu.json` dosyasına yazılır ve sayfalar yeniden üretilir:
   - `kaynak/hukuk/kaynak/yol_grup.py` içindeki `GUNCEL` yayın günü yapılır
   - `python3 kaynak/hukuk/kaynak/yap.py`, ardından `python3 kaynak/hukuk/gizlilik-yaz.py`
   - `python3 kaynak/araclar/yol.py .` ve `python3 kaynak/araclar/bicim.py .`
   - testler: `yol-sunucu-test.js`, `yol-grup-test.js`, `yol-test.js`

Adres boşken grup sekmesi, bekleme kutusu ve gizlilik bölümü görünmez, sunucuya hiçbir istek gitmez. Kapatmak için adres boşaltılıp sayfalar yeniden üretilir.

İsimsiz yol uyarıları (`../uyari.js`) ayrı anahtardır ve kapalıdır: `../sunucu.json` içindeki `uyari` ile `wrangler.toml` içindeki `UYARI` birlikte açılır. Açmak Tuna'nın ayrı kararıdır; önce 5651 ve DSA koşulları (devir/yoldayiz-hukuk-devir.md) karşılanır ve gizlilik metnine paragraf eklenir.

## Sokak önerisi (TomTom)

`/v1/sokak` yazarken öneri, `/v1/adres` adresin yerini verir. Anahtar GitHub'da `TOMTOM_KEY`, Cloudflare'de `TOMTOM` gizli değeridir; sayfada, depoda ve günlükte görünmez. Yanıtlar hiçbir yere yazılmaz (TomTom şartı 11.4), ziyaretçinin IP adresi TomTom'a gitmez.

- **Açmak:** `Yoldayız sunucusu` iş akışı `sokak: aç` ile başlatılır; `../sunucu.json` içinde `"sokak": true` olmalı (sayfadaki kutu ve gizlilik metni buna bağlı).
- **Hemen kapatmak:** aynı iş akışı `sokak: kapat` ile başlatılır (ya da anahtar my.tomtom.com'da silinir). Sayfa "şu an çalışmıyor" der, mesafe yerin merkezinden hesaplanır.
- **Tamamen kaldırmak:** ayrıca `"sokak": false` yapılır; `yap.py`, `gizlilik-yaz.py`, `yol.py`, `bicim.py` koşulur ve yayımlanır.

Eşleşme kuralı (`sokakUyar`, `kapiUyar`, `adresSec`): yol türü ve adın her sözcüğü tutmalı, yazım hatası kabul edilmez; tutmazsa yer verilmez, mesafe ilçe merkezinden kalır. TomTom sokaklarda ilçeyi yazmadığı için ilçe posta kodundan bulunur: `posta.json`, PTT listesinden `posta-uret.py` ile üretilir. Aynı ad ve numara iki yerdeyse ziyaretçiye söylenir. 25.12.2026'da kural yazılırken hiç kullanılmamış 300 Türkiye adresinde: yalnız yazınca 198'inde, listeden seçince 220'sinde doğru kapı (250 m içinde).

**Canlı trafik** (`/v1/trafik`, 25.12.2026) aynı gizli değeri kullanır: `sokak: kapat` ikisini birden durdurur. Yalnız trafiği kaldırmak için `../sunucu.json` içinde `"trafik": false` yapılır ve yukarıdaki dört betik koşulur. TomTom'a yalnız harita karesinin numarası gider. Ücretsiz sınır ayda 200 bin kare, aşılırsa 429 döner, ücret çıkmaz. TomTom'un trafik vermediği ülkeler `../trafik.js` TRYOK listesindedir. TomTom yoldaki sıkışıklığı verir, pasaport ve gümrük süresini vermez.

Son kullanıcı koşulları `../sokak_metin.py` KOSUL listesindedir (tomtom.com/en_gb/thirdpartyproductterms, 2026.12). TomTom'a kullanım izni 25.12.2026'da soruldu; olumsuz cevap gelirse kapatılır (Tuna, 25.12.2026).

## Şarjda boş yer

`/v1/sarj` ülkenin açık kaynağına sorar ve cevabı olduğu gibi verir; ayıklamayı telefon yapar (ücretsiz planda istek başına 10 ms işlem süresi var). Kaynaklar: DE MobiData BW, NL NDW, FI Fintraffic, LT Via Lietuva, LU Chargy, FR transport.data.gouv.fr, LV transportdata.gov.lv; adresleri `sunucu.mjs` içinde `SARJ`. Letonya dışında anahtar istemez, veri tabanına istasyon yazılmaz, aynı cevap 60 saniye bellekte kalır. Almanya'da yalnız lisansı yazılı kaynaklar sorulur (`SARJ_DE`). Kaynak saatleri "son değişiklik" saatidir: 24 saatten eski bildirim ekranda "bilinmiyor" olur. Lüksemburg'un yönlendirdiği adreste anahtar vardır, depoya yazılmaz; yalnız data.public.lu adresi kullanılır.

Fransa'nın dosyası bütün ülkedir (10 MB, sıkışık 2 MB). Sunucu okumadan akıtır, telefon ayıklar; istasyonların numarası ve yeri `veri/yol/sarj-fr/` karelerindedir (`../durak/canli-fr.py`, her yayında yenilenir). Saat dilimi yazmayan kayıt "bilinmiyor" sayılır.

Letonya anahtar ister: GitHub'daki `YOL_LV_SARJ_DURUM_KEY`, `Yoldayız sunucusu` iş akışı her koştuğunda Cloudflare'e `LV_SARJ` adıyla konur. Yer listesi `veri/yol/sarj-lv.json` (`../durak/canli-lv.py`).

Bir ülkeyi kapatmak: `../canli.js` içindeki `CBK` listesinden çıkarılır, sayfalar yeniden üretilir. Hemen kapatmak: `SARJ` satırı silinip `Yoldayız sunucusu` iş akışı başlatılır; sayfa "şu an alınamadı" der.

## Harita ve trafiğe göre rota (TomTom, 29.12.2026)

`GET /v1/karo/<a|k>/<z>/<x>/<y>` Yoldayız'ın harita karosunu verir (aynı `TOMTOM` anahtarı, yalnız Avrupa, Türkiye çevresi ve Kuzey Amerika, karo saklanmaz). Ücretsiz sınır ayda 200 bin raster karo (hesap geneli), bitince 429 döner ve sayfa çizime döner; ön ödeme yüklenmediği sürece ücret çıkmaz. **Sunucu sayfadan önce yayınlanır**, yoksa harita yerine yalnız çizim görünür. `sokak: kapat` haritayı da kapatır. Sayfada kapatmak için `../sunucu.json` `"karo": false`.

`/v1/rota` (trafiğe göre rota, "daha kısa yol var") kodda hazır ama KAPALI: `wrangler.toml` `ROTA` ve `../sunucu.json` `"rota"`. TomTom ücretsiz koşulları 2.1 anlık yönlendirmeyi ayrı yazılı anlaşma olmadan kapsamaz; TomTom yazılı izin vermeden ve Tuna onaylamadan açılmaz. Açılırsa gizlilik metnine rota paragrafı eklenir (konum ve varış TomTom'a gider).

`/v1/sure` (yola çıkmadan önce rota seçeneklerinin şu anki trafikle süresi) AÇIK: `wrangler.toml` `SURE` ve `../sunucu.json` `"sure"`. Yeni rota önermez; kalkış, varış ve en çok üç ara nokta TomTom'a gider. Karar: Tuna, 29.12.2026; TomTom'un Türkiye distribütörü "trafik verisine dayalı rota önerisi" için yazılı anlaşma istediğini yazdı, soru yanıt bekliyor. **İtiraz gelirse aynı gün kapatma:** `Yoldayız sunucusu` iş akışı, `sure: kapat` (siteyi yayımlamak gerekmez, sonraki kurulumlarda da kapalı kalır; sayfa trafiksiz süreyi gösterir). Ayda 20 bin sorgu ücretsiz.

## Sınırlar

- Ücretsiz plan günde 100.000 istek, D1 günde 5 milyon satır okuma ve 100.000 satır yazma verir. Aşılınca 00:00 UTC'ye kadar hata döner; sayfa internetsizmiş gibi davranır.
- Bir ağdan günde en çok 30 grup, 60 katılma isteği, 60 ölçüm, 10 yol uyarısı, 150 sokak önerisi, 40 adres, 80 şarj sorgusu, 3000 trafik karesi (İstanbul–Dedeağaç bir yenilemede 42 kare). Grupta en çok 12 kişi.
- Süre ancak son 2 saatte en az 5 ölçüm ve 3 ayrı ağ varsa gösterilir (ortanca).

## Silme

15 dakikada bir temizlik: grup son günün ertesi 09:30 UTC'de, paylaşılan yer süresi dolunca, ağ özeti 24 saatte, günlük sayı ve sayaçlar 48 saatte, ölçümler 365 günde silinir.

## Trafik eşiği

`gunluk` tablosu yalnız her gün kurulan grup sayısını tutar (400 gün). `Yoldayız grup sayısı` iş akışı (`yol-sayac.yml`) her pazartesi son 30 günü toplar; 50 grubu geçince GitHub'da kayıt açar. O zaman Türkiye'de sunucu ve AB temsilcisi yeniden konuşulur (Tuna, 25.12.2026). D1 yedekleri (Time Travel) ücretsiz planda 7, ücretli planda 30 gündür; plan değişirse gizlilik metni de değişir.
