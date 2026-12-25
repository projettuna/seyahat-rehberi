# Adalar, Monako ve feribotlar (veri/yol/ada.json)

`ag.json` (Natural Earth) adaları, Monako'yu ve Kıbrıs'ı içermez. `ada.json` onları ayrı bir ek olarak taşır; sayfa yüklenirken ağın sonuna eklenir (`rota.js`, `adaEkle`). `ag.json` yeniden numaralanmaz, çünkü durak ve yol çalışması verileri kenar sırasına bağlıdır.

## Üretme sırası
0. (büyük adalar değişecekse) `python3 kaynak/yol/ada/buyuk.py <ham.json> <yeni ham.json> veri/yol/yer.json`
1. `node kaynak/yol/ada/uret.js . <ham.json>` → `veri/yol/ada.json`. `ag.json` her değiştiğinde yeniden koşulur; koşulmazsa sayfa eki yok sayar, `yol-test.js` kırmızı olur.
2. `python3 kaynak/yol/harita.py . <Natural Earth klasörü>` → `veri/yol/harita.json`
3. `node kaynak/yol/yer-uret.js . <cities500.json> <admin1.json>` → `veri/yol/yer.json`
4. `python3 kaynak/araclar/yol.py .`

`ham.json` açılınca yaklaşık 100 MB'tır, depoda değildir: `/mnt/project-files/devir/yoldayiz-ada/ham-buyuk-adalar.json.gz` (geçerli olan; eski `ham.json.gz`'ye sırayla `atlantik.py` ve `buyuk.py` uygulanmış hâli). Overture Maps 2026-12-16 ulaşım verisinden ada kesitleri; feribotların araba bilgisi OpenStreetMap etiketlerinden (`motor_vehicle`, `motorcar`). Çıkaran betikler aynı klasörde (`kur2.py`, `bag.py`, `ag1.py`, `feri*.py`, `et2.py`, `etiket.py`).

## Dosyalar
- `adlar.json`: ada ve şehirlerin 11 dilde adı (Wikidata, CC0; yaygın olmayan biçimler elle düzeltildi) ve ana yerleşimin yeri.
- `l` (ada.json, `LIMAN`): en yakın yerleşimin adı yanıltan iskelelerin bilinen adı (Pire, Rosslare).
- `eksik.json`: GeoNames cities500'de olmayan kasabalar (Overture/OpenStreetMap, ODbL): [ülke, bölge kodu, tür, ad, boylam, enlem, nüfus].

## Feribotların ikinci kontrolü (25.12.2026)
`uret.js` içindeki `KAPA` ana ağda çizili ama araba geçirmeyen hatlardır (kenar sırası). Her biri bakıldı:
- Haberi ya da işletmecisi "bitti" diyor: Dún Laoghaire–Holyhead (Stena, 2015), Harwich–Esbjerg (DFDS, 2014), Newcastle–Bergen ve Stavanger (2008), Scrabster–Shetland–Bergen (Smyril, 2008), Egersund–Hanstholm (Fjord Line, 2008), Trelleborg–Sassnitz (Stena, 2020), Sassnitz–Klaipėda (DFDS), Grenaa–Halmstad (Stena, 30.4.2026), Stockholm–Riga (Tallink), Hull–Zeebrugge (P&O), Poole–Cherbourg (Brittany Ferries, 12.10.2026; Portsmouth–Le Havre da eylülde bitti), Trieste–Durrës (bilet sitesinde "işlemiyor"), Bar–Bari ve Bar–Ancona (2026'da sefer yok).
- Yalnız yolcu: Campbeltown–Ballycastle (Kintyre Express).
- İşletmeci ya da liman listesinde yok: Larvik–Frederikshavn (Color Line'ın dört hattı arasında yok), Cagliari–Barselona (İtalya–İspanya hatları yalnız Civitavecchia, Cenova, Porto Torres), Midilli–Agios Konstantinos (gtp.gr Midilli listesi), Kalamata–Kissamos (gtp.gr; işleyen hat Gythio–Kissamos), Poole–Le Havre, Orkney ve Shetland'ın eski çizgileri (NorthLink ve Pentland hatları ayrıca eklendi), Skellefteå–Pietarsaari (Kvarken'de yalnız Umeå–Vaasa).
- Açık mevsimlik: Dubrovnik–Bari (Jadrolinija, haftada bir, 2026'da 21 ekimde bitti). Mevsim tutmadığımız için kapalı. Cork–Roscoff (mart–kasım) de bu yüzden yok.
- Kaynağında kesin cümle bulunamadı, kapalı kaldı: Odesa limanından İstanbul, Burgaz ve Batum (Batum hattı 2025'te yeniden açıldı ama Ukrayna ve Gürcistan kapsamımız dışında), Hurtigruten'in Bodø–Stamsund parçası (araba alır ama ölçü ve yer sınırlı; Bodø–Moskenes feribotu ağda), Haugesund–Florø ekspres botu, Bergen ve Ålesund çevresindeki üç kısa eski çizgi, IJmuiden–Great Yarmouth.

`HATEK` elle eklenen, işletmecisinin sitesinde görülen hatlardır: Scrabster–Stromness, Aberdeen–Kirkwall–Lerwick (NorthLink), Gills Bay–St Margaret's Hope (Pentland Ferries), Pozzallo–Malta (Virtu), Larvik–Hirtshals (Color Line), Hull–Rotterdam (P&O). İki hat işletmecisinden değil sefer sitelerinden görüldü: Ayvalık–Midilli (Seda Jale ve Fokaia gemileri araba alır; feribotseferleri.com.tr, 25.12.2026) ve Bari–Durrës (Adria, GNV, Ventouris; ferryhopper.com, 25.12.2026).

Yıl boyu işleyen uzun hatlar (25.12.2026, işletmeci ya da sefer sitesi): Kiel–Oslo, Kopenhag–Oslo, Newcastle–IJmuiden, Dublin–Cherbourg, Rosslare–Cherbourg, Rosslare–Dunkirk, Rosslare–Bilbao, Portsmouth–Saint-Malo, Civitavecchia–Barselona, Ancona–Durrës, Travemünde–Trelleborg, Malmö ve Liepāja, Paldiski–Kapellskär, Mersin–Gazimağusa, Pire–Kalimnos ve Pire–Kos. Nynäshamn–Gdańsk eklenmedi: sefer günleri kaynakta çelişkili. Karadan ya da kısa feribotla yol varsa sayfa yine onu gösterir; uzun hat, ara ülke "atla" ile çıkarılınca kullanılır.

`TIP5`: ziyaretçi arabası almadığı görülen ya da aldığı doğrulanamayan hatlar. Bodrum–Kos burada: iki sefer sitesi "araba alınmaz", bilet acentesi "genelde olmuyor, araçlı feribot Çeşme–Sakız ve Ayvalık–Midilli'dir" yazıyor; işletmecinin kendi sayfası bulunamadı. Marmaris–Rodos, Kuşadası–Sisam, Turgutreis–Kos ve Fethiye–Rodos yalnız yolcu taşır, listede yoktur. Rota tip 5'i yalnız başka yol yoksa kullanır, sayfa "araba aldığını doğrulayamadık" yazar.

Sayfa sefer günü, fiyat ve araç kuralı yazmaz; şirkete sordurur. Pire–Limasol yalnız mayıs sonundan eylül başına kadar çalışır.

## Azor ve Madeira (25.12.2026)
`atlantik.py` 11 adanın ikincil yola kadar bütün yollarını ve her iki yerleşim arasındaki en hızlı yolu Overture'dan alır, `ham.json`'daki eski kesitin yerine koyar; ada köylerini `eksik.json`'a ekler. Sonra 1. adımdan devam edilir.
Rota bu adalarda kısa değil hızlı yolu seçer: hız yol sınıfından, hız sınırından ve zeminden gelir (`hiz`, ham satırın son değeri), `ada.json`'da `h`, `rota.js`'te `A.h` olur. Köylerin yeri burada 0,001 derecedir (öteki ülkelerde 0,01): köyler sık, yuvarlama 1 km'ye varan hata yapıyordu.
Denetim (25.12.2026): 554 rastgele yol, açık verinin tamamındaki en hızlı yolla karşılaştırıldı: ortanca fark %0,5, onda dokuzunda %5'in altında; büyük farkların çoğu süresi aynı olan iki güzergâh (Curral das Freiras–São Jorge 57 ya da 43 km, ikisi de ~66 dk). Ayrı bir servisle 89 yolda ortanca fark %3 (yalnız karşılaştırma; sonucu veriye girmez). Orada farkı %10'u aşanlar: eş süreli ikinci güzergâh (Lombo do Galego–Achada dos Aparícios, Miragaia–Ribeira Grande, Boavista–Costa, Bandeiras–São João, Ribeirinha–Fenais, Gança–Fajã dos Cubres, Santo Amaro–Atalaia), denizi bizde ayrı yazılan üç feribotlu çift, arabayla inilmeyen ve listemizde olmayan iki fajã, 1 km'den az farklı kısa yollar.

Feribotlar (Atlânticoline): Mavi (Horta–Madalena) ve Yeşil (Horta–São Roque–Velas) yıl boyu araba alır. Beyaz (Velas–Graciosa–Praia da Vitória) ve Lila (Madalena–Calheta–Angra) yalnız yazın; `TIP6`, kenar türü 6: sayfa mevsimi yazar, tarih haziran–eylül dışındaysa ayrıca uyarır. Flores–Corvo yalnız yolcu, ağda yok. Kaynak: byacores.com ve caisdopico.pt, 25.12.2026; işletmecinin sitesi buluttan açılmıyor. Yaz tarihleri her mayısta yeniden bakılır (`f_mev` metninde yıl yazar).
`BAKIM`: duyurulmuş sefer durması. Funchal–Porto Santo (Lobo Marinho) 4 Ocak 2027'den yaklaşık altı hafta yok (dnoticias.pt, 11.12.2026); kayıt 28 Şubat'ta kendiliğinden susar. Bakım her ocakta olur, aralıkta yeniden bakılır.
Ada yolunda sayfa Portekiz'in paralı otoyol, Easytoll ve Lizbon bölgesi bilgisini göstermez (`sayfa.js`, `ptAda`): adalarda ücretli yol yok (RAC, azoresgetaways.com).

## Büyük adalar ve Kanaryalar (25.12.2026)
Girit, Midilli, Rodos, Sardinya, Sicilya, Korsika, Mayorka, İbiza, Malta ve Gotland ana ağda birkaç çizgiydi (Girit 5, Mayorka 8 kenar); köyler arası mesafe ortanca %11-57 yanlıştı. Tenerife, Gran Canaria, Lanzarote, Fuerteventura, La Palma, Menorka ve Elba'da ise rota kısa ama yavaş dağ yolunu seçiyordu.
`buyuk.py`, `buyuk.json`'daki kutularda listedeki her iki yer arasındaki en hızlı yolu alır (hız `atlantik.py` ile aynı). `uret.js` ana ağın o kutudaki kaba yollarını `kap` ile kapatır, şehir ve iskeleleri gerçek yola bağlar; "uzak bağ" satırı, ana ağdaki feribot çizgisinin gerçek limandan uzakta bittiği yerdir (Midilli 12 ve 10 km, Rodos 19, Mayorka 12, Palermo 6): feribotla gelen yolda bu kadar düz çizgi vardır. Kutuya ada eklemek yeter; altıncı değer 1 ise adanın ham.json'daki eski kesiti atılır.
Denetim: 3.264 rastgele yol, açık verinin en hızlı yoluyla: on adada ortanca %0,1-0,6, Kanaryalar, Menorka ve Elba'da %0,7-2,2. Farkı %15'i aşanlar çoğu adada %0-2, Gran Canaria %5, Elba %8, Gotland %7 (tek çift: Roma-Hemse).

## Bilinen eksikler
- ANAKARA: köy ve kasaba arası kısa yollar (15-110 km) seyrek ağ yüzünden bölgeye göre ortanca %8-33 yanlış; şehirler arası %5-8 kısa. Ölçüm ve seçenekler: `/mnt/project-files/devir/yoldayiz-anakara-devir.md`.
- Krk ve karşısındaki kıyı arası yollar ortanca %13 yanlış; sebebi anakara tarafındaki seyrek ağ.
- Azor ve Madeira'ya dışarıdan, Helgoland ve Christiansø'ya hiç araba feribotu yok: açık mesaj çıkar.
- São Miguel–Santa Maria (Isabel C, araba ve en çok 16 yolcu) yalnız 2 Temmuz–1 Ekim 2026'da denendi; 2027 seferi duyurulmadı, ağda yok. Haziran 2027'de yeniden bakılır.
- Azor ve Madeira'nın bölgesel tavan yakıt fiyatı tutulmaz; sayfa Portekiz ortalamasını gösterir ve adada farklı olduğunu yazar.
- İzlanda, Faroe, Man ve Manş Adaları kapsam dışı. Gereken: beş ülkenin (IS, FO, IM, JE, GG) hız, belge, acil numara, yakıt ve giriş kuralı bilgisi 11 dilde kaynağından; sonra yol ağı, harita ve feribotlar (Smyril Hirtshals–Tórshavn–Seyðisfjörður, Heysham–Douglas, Poole–Guernsey, Portsmouth–Jersey; hiçbiri henüz doğrulanmadı).
- Kıbrıs'ın iki yakası arasındaki araç kapıları ağda yok; sayfa bunu açıkça söyler.
- Adalarda durak (yakıt, şarj) listesi yok ya da eksik.
- Ana ağda olmayan büyük hatlar: Newcastle–IJmuiden, Kiel–Klaipėda, Kiel–Oslo ve benzerleri denetlenmedi; karadan yol gösterilir.
