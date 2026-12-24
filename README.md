# VeroTrip

Travel guide for every passport, in 11 languages: https://verotrip.com
Every fact links to its official source and shows the date it was last checked.

- Yayındaki site (GitHub Pages, verotrip.com) üretilir, elle düzenlenmez. Depo kökünde:
  `node /mnt/project-files/rehber/kaynak/build.js && node /mnt/project-files/seo/kaynak/uret.js /mnt/project-files/rehber/seyahat-rehberi.html .`
  Çıktı: `index.html` (dil seçimi, x-default), `/<dil>/<rota>/` ve ülke sayfaları (`/tr/vize/yunanistan/`, `/en/vize-giris/germany/`),
  `app/` (ortak CSS/JS ve modüller), `404.html`, `sitemap.xml`, `robots.txt`. Üretici `tr/ … ja/` ve `app/` klasörlerini silip yeniden yazar.
- `kaynak/seo/`: SEO üreticisi, sayfa başlıkları ve açıklamaları (`metinler.json`), çerez onayı ve GA4 (`cerez.json`, `cerez.js`).
- `google*.html`: Search Console doğrulama dosyası, silinmemeli.
- `kaynak/`: modüllerin kaynak dosyaları ve veri setleri.
- `.well-known/security.txt`: güvenlik açığı bildirim adresi (Expires yılda bir yenilenmeli).
- `kaynak/nobetci/kaynaklar.json`: günlük nöbetçinin izlediği resmi kaynaklar.
