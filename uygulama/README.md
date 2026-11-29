# VeroTrip mobil uygulaması (Android ve iOS)

Capacitor ile aynı kod tabanından. Uygulama içeriği canlı siteden (`https://verotrip.com/`) açılır, böylece site her
güncellendiğinde uygulama da günceldir. Bağlantı yoksa `www/hata.html` görünür.

- **Bildirim:** `/pwa.js` Capacitor içinde çalıştığını anlar; service worker yerine `@capacitor/local-notifications` kullanır.
  Yola çıkmadan 7 ve 1 gün önce 09:00'a ileri tarihli bildirim kurar, açılışta `uyarilar.json` akışını kontrol eder
  (eşleştirme `/uyari-motoru.js`, web ile ortak). Seyahatler ve izinler yalnızca cihazda (IndexedDB).
- **Konum:** WebView'in `navigator.geolocation`'ı; Android'de `ACCESS_COARSE_LOCATION`, iOS'ta `NSLocationWhenInUseUsageDescription`.
- **Derleme:** `.github/workflows/uygulama.yml` her değişiklikte Android test APK'sı ve iOS simülatör derlemesi üretir (Actions > Artifacts).
- **Yerelde:** `npm ci && npm run android && npx cap open android` (Android Studio), `npm run ios && npx cap open ios` (Xcode).
- **İkonlar:** `assets/` içindeki görsellerden `npx @capacitor/assets generate --android --ios ...` (package.json `ikonlar`).
- **Sonraki adım:** Firebase Cloud Messaging konu bildirimleri (ülke bazında, sunucuda kişi verisi yok); mağaza hesapları (Play 25 $, Apple 99 $/yıl).

Uygulama kimliği: `com.verotrip.app`.
