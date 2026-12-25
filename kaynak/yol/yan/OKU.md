# Kasaba ve köy yolları (veri/yol/yan, ag.json'da h, uc, kr)

`ag.json` (Natural Earth) yalnız büyük şehirler arasındaki yolları kabaca çizer. Kasabalar arasında mesafeler sık sık yanlıştı: Fethiye–Kaş 172 km (doğrusu ~106), Split–Trogir 54 (~29); Portekiz ve Batı İspanya'da rastgele kasaba yollarının yarısı (25.12.2026). Bu klasör eksik yolları Overture'dan (OpenStreetMap, ODbL) üretir. `ag.json` yeniden numaralanmaz: durak, yol çalışması ve ada verileri kenar sırasına bağlıdır.

## Dosyalar
- `veri/yol/yan/<enlem>_<boylam>.json`: bir derecelik karede, listedeki komşu yerler arasındaki en hızlı yolların ana ağda olmayan parçaları (üçüncü derece yola kadar). Sayfa yalnız seçilen iki yerin çevresini, yakınsa arasını indirir (`sayfa.js`, `karoDosya`) ve yolla birlikte internetsiz kullanım için saklar.
- `veri/yol/yan/ana.json`: büyük şehirler arasındaki en hızlı yolların ana ağda olmayan parçaları (yeni otoyollar, ana yollar). İki yer arası kuş uçuşu 90 km'den uzunsa iner.
- `ag.json` ekleri: `e[2]` gerçek uzunluk (durak dosyalarındaki gerçek yol çizgisinden); `h` km başına maliyet ×100 (95 / km/sa; 0: bilinmiyor); `uc` [kenar, baş, son…] ×10: kenarın gerçek çizgisi düğüme gelmeden bitiyorsa aradaki km (`e[2]`'nin içinde); `kr` {g: üretimin damgası, l: kare listesi}. Damgası tutmayan kare kullanılmaz.
- Kare biçimi `rota.js`'te `karoEkle`'nin üstünde yazılıdır.
Kare inmezse sayfa yolu yalnız ana ağdan hesaplar.

## Kurallar
- Yapımı süren (`is_under_construction`) ve herkese kapalı yol alınmaz. Hız: yol sınıfı, hız sınırı, kaplama (`indir.py`).
- Schengen dışı sınırlar yalnız ana ağın sınır yollarından ve `sinir.json`'daki kapılardan geçilir (GB–IE serbest): köy yolundaki kapalı sınırdan yol çizilmesin. `sinir.json` Overture'da sınır kapısı (`border_control`) işaretli yollardır: birincil ve üstü yolda kapı 5 km, ikincil yolda 600 m içinde. Yalnız yerlilere açık olabilen Bosna–Hırvatistan ikincil kapıları (Gunja–Brčko dışında), Sırbistan–Kosova ikincil kapıları ve durumu kesinleşmeyen Vitina–Šula alınmadı.
- Adalar burada yoktur, `ada.json`'dadır (`../ada/OKU.md`). Yalnız ana ağın büyük kara parçalarına (kıta, Büyük Britanya, İrlanda) karadan bağlı yollar alınır.
- `yer.json`, `ada.json` ya da `ag.json` değişince yeniden üretilir: kareler yerleri koordinatından tanır, koordinatı değişen yer eski usulle en yakın yola bağlanır.

## Üretme
`bash kaynak/yol/yan/hepsi.sh`, sonra durak bağı (aşağıda), `python3 kaynak/yol/gecit/gecit.py` ve `python3 kaynak/araclar/yol.py .`. Gerekenler: numpy, scipy, shapely, pyarrow, node, g++. Overture sürümü `indir.py` içindedir (`S`).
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

## Bilinen sınırlar (25.12.2026)
- Fiyort ve ırmak feribotlarının çoğu veride yok (ör. Moss–Horten, Glückstadt–Wischhafen; denetimde görüldü): sayfa oralarda feribotsuz kara yolunu verir; yol doğrudur ama uzundur.
- Süreleri birbirine çok yakın iki yolda TomTom ile farklı yol seçilebilir.
- Yolun geniş dolandığı yerlerde yakın çevrenin karesi dışında kalan yol görülmez (ör. Oryahovo–Oboga 328 km, doğrusu 264).
- Kışın kapanan dağ geçitleri ayrı listededir (`../gecit/OKU.md`). Overture'da o gün kapalı işaretli geçit (ör. Galibier) ağa hiç girmez: kışın doğrudur, yazın yol uzun çıkar.
- Süresi yakın iki yoldan hızlısı seçilir: İzmir–Edirne İstanbul üzerinden 714 km çıkar, Çanakkale üzerinden 555 km yalnız ~10 dakika uzundur. Kısa yolu kayıran maliyet 340 yolda denendi (25.12.2026), TomTom'a yaklaştırmadı, eklenmedi.
- Ana ağdan kasaba yoluna her geçiş 0,3 km sayılır (`rota.js`, `A.bd`): aynı uzunluktaki kavşak kolu için otoyoldan çıkılmaz; çıkılırsa oradaki dinlenme tesisi listeden düşer.
- Durak dosyaları ~100 MB'dir (yarısına yakını adsız otopark). Site paketinin sınırı 1.020 MB: yer daralırsa önce adsız otoparklar azaltılır.
- Kareler ağa hep aynı sırayla eklenir (`sayfa.js`, `krKat`): iki karede de duran yolun hangi dosyadan okunacağı sıraya bağlıdır. İnternetsiz kayıtta durak dosyaları baştan kurulan ağdan bulunur (`netYol`).
