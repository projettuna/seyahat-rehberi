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

## Feribot iskeleleri ve küçük adalar
`ada.json`'daki hatların anakaradaki ucu kendi kaba yoluna bağlıydı; kareler o yolu tanımayınca feribottan inen araç yolun ucuna kadar gidiyordu (Kéa–Lávrio 10 yerine 102 km). `blok.py iskele` her iskeleden çevredeki yerlere giden yolu arar, `karo.py` iskeleyi `K.y`'ye [-9998, düğüm] yazar, `rota.js` `karoEkle` bağlar; bu yüzden `karoEkle`, `adaEkle`'den sonra çağrılır.
Karelerde küçük adaların yolu yoktur: adadaki yer karşı kıyıya, denizin ötesine bağlanıp feribotsuz yol verirdi (Heybeliada, Groix, Ýdra; 38 ada). `karo.py` `denizasiri` bunları kareye yazmaz, `ada.json`'daki kendi yollarında kalırlar.

## Üretme
`bash kaynak/yol/yan/hepsi.sh`, sonra durak bağı (aşağıda), `python3 kaynak/yol/gecit/gecit.py`, `python3 kaynak/yol/gecit/tara.py mevsim.json` ve `python3 kaynak/araclar/yol.py .`. Gerekenler: numpy, scipy, shapely, pyarrow, node, g++. Overture sürümü `indir.py` içindedir (`S`).
Yılda bir iki kez ya da yeni otoyol açılınca yeniden koşulur. `sehir.json`: ag.json'daki şehirlerin gerçek yeri (GeoNames, CC BY 4.0; ana ağda en yakın kaba düğüme bağlıydılar).

## Durak bağı (`veri/yol/yan` her değiştiğinde zorunlu)
Yakıt, şarj, otopark ve dinlenme yerleri, haritadaki gerçek çizgi, canlı trafik ve yol çalışmaları kasaba yollarında `veri/yol/durak/n-<kare>.json` dosyalarından okunur. Dosyalar karenin kenar sırasına bağlıdır; `yan` değişip bunlar değişmezse duraklar yanlış yolda görünür.
```
K=/tmp/yol-durak; mkdir -p $K
python3 kaynak/yol/durak/osm-cek.py $K            # ~50 dk, 97 GB okur, diske inmez; osm.jsonl varsa yeniden gerekmez
python3 kaynak/yol/durak/yol-cek.py . $K --yan    # ~8 dk, yan çevresindeki yollar
python3 kaynak/yol/durak/bagla.py . $K --yan      # ~12 dk
python3 kaynak/yol/calisma-guncelle.py            # yol çalışmaları (ağ gerekir; yayında kendiliğinden koşar)
```
`d-`, `y-`, `o-` dosyalarına dokunmaz; `ag.json`'da kenar sırası değişmediyse onlar geçerli kalır. Aylık iş (`yol-durak.yml`) hepsini birlikte üretir. Biçim: `bagla.py` başında ve `durak.js` `dkKur`'da.

## Denetim
- `node kaynak/test/yol-mesafe-test.js`: bilinen yollar (`yol-mesafe.json`), dosya bütünlüğü, sayfada ve internetsiz deneme.
- `python3 kaynak/yol/yan/olc_rastgele.py 27,36,30,39 100`: bölgedeki rastgele çiftler, açık verinin tamamındaki en hızlı yolla (iş klasörü gerekir).
- `python3 kaynak/yol/yan/olc_tomtom.py 5 60 1`: her ülkeden 5 rastgele ve 60 uzun yol, TomTom ile. TomTom sonucu yalnız karşılaştırmadır, siteye yazılmaz.
- `node kaynak/yol/yan/olc_iskele.js <eski depo> <yeni depo>`: bütün araba feribotu hatlarının iki ucundaki en yakın yerler arası, iki sürüm karşılaştırılır (~4 dk). Uzayan ve feribotsuz kalan her satır açıklanmadan yayına verilmez.

## Bilinen sınırlar (25.12.2026)
- Feribotların sefer saati, gece arası ve hava iptali izlenmez; ortalama bekleme eklenir. Yalnız yazın çalışan hatlar (ör. Geiranger–Hellesylt) yoktur: yazın yol uzun çıkabilir.
- Süreleri birbirine çok yakın iki yolda TomTom ile farklı yol seçilebilir.
- Yolun geniş dolandığı yerlerde yakın çevrenin karesi dışında kalan yol görülmez.
- Kışın kapanan dağ geçitleri ayrı listededir (`../gecit/OKU.md`). Overture'da o gün kapalı işaretli geçit (ör. Galibier) ağa hiç girmez: kışın doğrudur, yazın yol uzun çıkar.
- Ana ağdan kasaba yoluna her geçiş 0,3 km sayılır (`rota.js`, `A.bd`): aynı uzunluktaki kavşak kolu için otoyoldan çıkılmaz; çıkılırsa oradaki dinlenme tesisi listeden düşer.
- Durak dosyaları ~100 MB'dir (yarısına yakını adsız otopark). Site paketinin sınırı 1.020 MB: yer daralırsa önce adsız otoparklar azaltılır.
- Kareler ağa hep aynı sırayla eklenir (`sayfa.js`, `krKat`): iki karede de duran yolun hangi dosyadan okunacağı sıraya bağlıdır. İnternetsiz kayıtta durak dosyaları baştan kurulan ağdan bulunur (`netYol`).
- Pozzuoli–Procida ve Pozzuoli–Ischia hatları `ada.json`'da yoktur: Monte di Procida'dan Ischia'ya yol Napoli'den verilir.
- Vågaholmen (Norveç) iskelesinin düğümü yerleşimden 9 km uzaktadır ve yola bağlı değildir; oradan kalkan hatlar kullanılmaz.
