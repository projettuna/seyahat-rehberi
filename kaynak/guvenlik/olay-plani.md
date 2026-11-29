# Güvenlik olayı müdahale planı (Siber Güvenlik)

Olay: hesap ele geçirilmesi (GitHub, Gmail, Turkticaret), sitede izinsiz değişiklik, sahte VeroTrip sitesi, kişisel veri sızıntısı.

1. **Fark et**: günlük denetim issue'su ("Güvenlik uyarısı"), uptime issue'su, kullanıcı bildirimi (iletisim@verotrip.com, /.well-known/security.txt) ya da GitHub/Google güvenlik e-postası.
2. **Hukuk'a hemen haber ver**: kişisel veri etkilenmiş olabilecek her olayda (ör. iletisim@ kutusu ya da Gmail ele geçirilmesi) Hukuk departmanına ilk saatte yaz. KVKK md. 12/5: Kurul'a en kısa sürede, Kurul kararına göre en geç 72 saat içinde bildirim; ilgili kişilere de bildirim. Saat, olayın öğrenildiği andan başlar: öğrenme zamanını not et.
3. **Durdur**: ele geçen hesabın şifresini Tuna değiştirir (ajanlar şifre girmez), tüm oturumları kapatır, 2FA'yı kontrol eder. GitHub'da izinsiz commit varsa main'i son temiz commit'e döndüren PR açılır. Sahte site için alan adı kayıt firmasına ve Google Safe Browsing'e (safebrowsing.google.com/safebrowsing/report_phish) şikâyet.
4. **Kanıtı sakla**: issue, log, ekran görüntüsü, zaman damgaları. Hiçbir şeyi silme.
5. **Düzelt ve doğrula**: günlük denetimi elle çalıştır (Actions → Guvenlik → Run workflow), temiz çıktığını gör.
6. **Bildir**: Tuna'ya ve koordinatöre kısa özet; gerekirse Sosyal Medya ile kullanıcılara duyuru (metni Hukuk onaylar).
7. **Ders çıkar**: haftalık rapora "ne oldu, neden, ne değişti" maddesi.
