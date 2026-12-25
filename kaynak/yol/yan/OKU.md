# Kasaba ve köy yolları (veri/yol/yan, ag.json'da h, uc, kr)

`ag.json` (Natural Earth) yalnız büyük şehirler arasındaki yolları kabaca çizer. Kasabalar arasında mesafeler sık sık yanlıştı: Fethiye–Kaş 172 km (doğrusu ~106), Split–Trogir 54 (~29); Portekiz ve Batı İspanya'da rastgele kasaba yollarının yarısı (25.12.2026). Bu klasör eksik yolları Overture'dan (OpenStreetMap, ODbL) üretir. `ag.json` yeniden numaralanmaz: durak, yol çalışması ve ada verileri kenar sırasına bağlıdır.

## Dosyalar
- `veri/yol/yan/<enlem>_<boylam>.json`: bir derecelik karede, listedeki komşu yerler arasındaki en hızlı yolların ana ağda olmayan parçaları (üçüncü derece yola kadar). Sayfa yalnız seçilen iki yerin çevresini, yakınsa arasını indirir (`sayfa.js`, `karoDosya`) ve yolla birlikte internetsiz kullanım için saklar.
- `veri/yol/yan/ana.json`: büyük şehirler arasındaki en hızlı yolların ana ağda olmayan parçaları (yeni otoyollar, ana yollar). İki yer arası kuş uçuşu 90 km'den uzunsa iner.
- `ag.json` ekleri: `e[2]` gerçek uzunluk (durak dosyalarındaki gerçek yol çizgisinden); `h` km başına maliyet ×100 (95 / km/sa; 0: bilinmiyor); `uc` [kenar, baş, son…] ×10: kenarın gerçek çizgisi düğüme gelmeden bitiyorsa aradaki km (`e[2]`'nin içinde); `kr` {g: üretimin damgası, l: kare listesi}. Damgası tutmayan kare kullanılmaz.
- Kare biçimi `rota.js`'te `karoEkle`'nin üstünde yazılıdır.
- Kare ve ana.json'daki feribot parçasının ülkesi 0'dır, maliyeti geçiş ve bekleme süresinden gelir (km başına maliyet 2000'i aşabilir).
Kare inmezse sayfa yolu yalnız ana ağdan hesaplar.

## Kurallar
- Yapımı süren (`is_under_construction`) ve herkese kapalı yol alınmaz. Hız: yol sınıfı, hız sınırı, kaplama (`indir.py`).
- Schengen dışı sınırlar yalnız ana ağın sınır yollarından ve `sinir.json`'daki kapılardan geçilir (GB–IE serbest): köy yolundaki kapalı sınırdan yol çizilmesin. `sinir.json` Overture'da sınır kapısı (`border_control`) işaretli yollardır: birincil ve üstü yolda kapı 5 km, ikincil yolda 600 m içinde. Yalnız yerlilere açık olabilen Bosna–Hırvatistan ikincil kapıları (Gunja–Brčko dışında), Sırbistan–Kosova ikincil kapıları ve durumu kesinleşmeyen Vitina–Šula alınmadı.
- Uzunluğu ya da hızı doğrulanmamış ana ağ yolu (1 km'den uzun) gerçek ağdaki en hızlı yolun uzunluğunu ve hızını alır (`kaba.py`, `agduz.py` çağırır). Uçları arasında gerçek yol bulunmayanın hızı çok düşük yazılır: yalnız başka yol yoksa kullanılır.
- Yakın sürede kısa yol (`rota.js`, `yolBul`): en fazla %5 ve 15 dakika uzun süren, en az %8 kısa ve kaybedilen dakika başına en az 3 km kazandıran yol varsa o verilir (İzmir–Edirne İstanbul üzerinden değil, Çanakkale üzerinden).
- Adalar burada yoktur, `ada.json`'dadır (`../ada/OKU.md`). Yalnız ana ağın büyük kara parçalarına (kıta, Büyük Britanya, İrlanda) karadan bağlı yollar alınır.
- `yer.json`, `ada.json` ya da `ag.json` değişince yeniden üretilir: kareler yerleri koordinatından tanır, koordinatı değişen yer eski usulle en yakın yola bağlanır.

## Fiyort ve ırmak feribotları
`feribot.json`: iki ucu da aynı kara parçasında olan, araba alan ve karadan dolaşmaktan kısa süren hatlar [ad, OSM yolları, km, geçiş dakikası, bekleme dakikası, iki uçtaki kavşak, çizgi]. Araba bilgisi, süre ve sıklık OpenStreetMap etiketlerinden; süre yoksa hızdan, sıklık yoksa uzunluğa göre 12, 18 ya da 25 dakika bekleme. Mevsimlik hat, yolcu botu, kıyı gemisi ve bilgisi çelişkili hat alınmaz (`feribot_sec.py`, `HARIC`).
Yeniden seçme (yılda bir): `python3 feribot_cek.py su.parquet etiket.json` (ham veri; 25.12.2026 kopyası `/mnt/project-files/yol-calisma/feribot/`), sonra `python3 feribot_sec.py su.parquet etiket.json` (iş klasöründe `ham` ve `ek` gerekir) ve üretimin tamamı.

## Üretme
`bash kaynak/yol/yan/hepsi.sh`, sonra `python3 kaynak/yol/gecit/gecit.py`, `python3 kaynak/yol/gecit/tara.py mevsim.json` ve `python3 kaynak/araclar/yol.py .`. Gerekenler: numpy, scipy, shapely, pyarrow, node, g++. Overture sürümü `indir.py` içindedir (`S`).
Yılda bir iki kez ya da yeni otoyol açılınca yeniden koşulur. `sehir.json`: ag.json'daki şehirlerin gerçek yeri (GeoNames, CC BY 4.0; ana ağda en yakın kaba düğüme bağlıydılar).

## Denetim
- `node kaynak/test/yol-mesafe-test.js`: bilinen yollar (`yol-mesafe.json`), dosya bütünlüğü, sayfada ve internetsiz deneme.
- `python3 kaynak/yol/yan/olc_rastgele.py 27,36,30,39 100`: bölgedeki rastgele çiftler, açık verinin tamamındaki en hızlı yolla (iş klasörü gerekir).
- `python3 kaynak/yol/yan/olc_tomtom.py 5 60 1`: her ülkeden 5 rastgele ve 60 uzun yol, TomTom ile. TomTom sonucu yalnız karşılaştırmadır, siteye yazılmaz.

## Bilinen sınırlar (25.12.2026)
- Feribotların sefer saati, gece arası ve hava iptali izlenmez; ortalama bekleme eklenir. Yalnız yazın çalışan hatlar (ör. Geiranger–Hellesylt) yoktur: yazın yol uzun çıkabilir.
- Yol çalışması listesi yalnız ana ağ yollarını izler.
- Kışın kapanan dağ geçitleri ayrı listededir (`../gecit/OKU.md`). Overture'da o gün kapalı işaretli geçit (ör. Galibier) ağa hiç girmez: kışın doğrudur, yazın yol uzun çıkar.
