# Yoldayız sunucusu

Arkadaş grubu ve sınırda bekleme ölçümü için küçük sunucu: Cloudflare Workers + D1. Kod `sunucu.mjs`, tablolar `sema.sql`, kapı listesi `../kapilar.json`.

Takma ad ve durum telefonda şifrelenir; anahtar yalnız davet bağlantısındadır, sunucu okuyamaz. Konum, telefon, e-posta ve açık IP adresi hiçbir tabloda yoktur.

## Açılış sırası

1. Cloudflare hesabı ücretsiz açılır (Workers Free yeter). Panelde Workers bölümü bir kez açılır ve alt alan adı `verotrip` yapılır (adres sayfanın kaynağında görünür; kişi adı ya da e-posta kalmasın). Depoya iki gizli değer eklenir: `CLOUDFLARE_API_TOKEN` (yetkiler: Account > Workers Scripts > Edit, Account > D1 > Edit) ve `CLOUDFLARE_ACCOUNT_ID`.
2. `Yoldayız sunucusu` iş akışı main dalında elle başlatılır. Veri tabanını Avrupa Birliği yargı bölgesinde kurar, tabloları yazar, sunucuyu yayına alır, adresi özete yazar.
3. Tuna gizlilik metnini onayladıktan sonra adres `../sunucu.json` dosyasına yazılır ve sayfalar yeniden üretilir:
   - `kaynak/hukuk/kaynak/yol_grup.py` içindeki `GUNCEL` yayın günü yapılır
   - `python3 kaynak/hukuk/kaynak/yap.py`, ardından `node kaynak/seo/uret.js` (yalnız `<dil>/gizlilik/` sayfaları alınır, öbür değişiklikler geri çevrilir)
   - `python3 kaynak/araclar/yol.py .` ve `python3 kaynak/araclar/bicim.py .`
   - testler: `yol-sunucu-test.js`, `yol-grup-test.js`, `yol-test.js`

Adres boşken grup sekmesi, bekleme kutusu ve gizlilik bölümü görünmez, sunucuya hiçbir istek gitmez. Kapatmak için adres boşaltılıp sayfalar yeniden üretilir.

## Sınırlar

- Ücretsiz plan günde 100.000 istek, D1 günde 5 milyon satır okuma ve 100.000 satır yazma verir. Aşılınca 00:00 UTC'ye kadar hata döner; sayfa internetsizmiş gibi davranır.
- Bir ağdan günde en çok 30 grup, 60 katılma isteği, 60 ölçüm. Grupta en çok 12 kişi.
- Süre ancak son 2 saatte en az 5 ölçüm ve 3 ayrı ağ varsa gösterilir (ortanca).

## Silme

Saat başı temizlik: grup son günden sonra 12:00 UTC'de, ağ özeti 24 saatte, günlük sayı ve sayaçlar 48 saatte, ölçümler 365 günde silinir. D1 yedekleri (Time Travel) ücretsiz planda 7, ücretli planda 30 gündür; plan değişirse gizlilik metni de değişir.
