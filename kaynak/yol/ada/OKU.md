# Adalar, Monako ve feribotlar (veri/yol/ada.json)

`ag.json` (Natural Earth) adaları, Monako'yu ve Kıbrıs'ı içermez. `ada.json` onları ayrı bir ek olarak taşır; sayfa yüklenirken ağın sonuna eklenir (`rota.js`, `adaEkle`). `ag.json` yeniden numaralanmaz, çünkü durak ve yol çalışması verileri kenar sırasına bağlıdır.

## Üretme sırası
1. `node kaynak/yol/ada/uret.js . <ham.json>` → `veri/yol/ada.json`. `ag.json` her değiştiğinde yeniden koşulur; koşulmazsa sayfa eki yok sayar, `yol-test.js` kırmızı olur.
2. `python3 kaynak/yol/harita.py . <Natural Earth klasörü>` → `veri/yol/harita.json`
3. `node kaynak/yol/yer-uret.js . <cities500.json> <admin1.json>` → `veri/yol/yer.json`
4. `python3 kaynak/araclar/yol.py .`

`ham.json` 31 MB'tır, depoda değildir: `/mnt/project-files/devir/yoldayiz-ada/ham.json.gz`. Overture Maps 2026-12-16 ulaşım verisinden ada kesitleri; feribotların araba bilgisi OpenStreetMap etiketlerinden (`motor_vehicle`, `motorcar`). Çıkaran betikler aynı klasörde (`kur2.py`, `bag.py`, `ag1.py`, `feri*.py`, `et2.py`, `etiket.py`).

## Dosyalar
- `adlar.json`: ada ve şehirlerin 11 dilde adı (Wikidata, CC0; yaygın olmayan biçimler elle düzeltildi) ve ana yerleşimin yeri.
- `eksik.json`: GeoNames cities500'de olmayan kasabalar (Overture/OpenStreetMap, ODbL): [ülke, bölge kodu, tür, ad, boylam, enlem, nüfus].

## Feribotların ikinci kontrolü (25.12.2026)
`uret.js` içindeki `KAPA` ana ağda çizili ama artık olmayan hatlardır (kenar sırası). İşletmecisinden ya da haberinden görülenler: Poole–Cherbourg (Ekim 2026'da bitti), Grenaa–Halmstad (Stena, 30.4.2026'da bitti), Stockholm–Riga (Tallink yeniden başlatmıyor), Hull–Zeebrugge (P&O kaldırdı), Sassnitz–Klaipėda (DFDS kapattı). Trieste–Durrës işletmecinin sitesinde hat sayfası ve sefer olmadığı için kapalı. Kalanlar (İngiltere–Norveç, Newcastle, Kalamata–Girit, Odesa hatları gibi) bildiğimiz kadarıyla yıllardır işlemiyor ya da yalnız yolcu taşıyor; bunların her biri ayrı ayrı kaynağından görülmedi. Açık olduğu anlaşılan hat listeden çıkarılır.

`HATEK` elle eklenen, işletmecisinin sitesinde görülen hatlardır: Scrabster–Stromness, Aberdeen–Kirkwall–Lerwick (NorthLink), Gills Bay–St Margaret's Hope (Pentland Ferries), Pozzallo–Malta (Virtu), Larvik–Hirtshals (Color Line), Hull–Rotterdam (P&O). İki hat işletmecisinden değil sefer sitelerinden görüldü: Ayvalık–Midilli (Seda Jale ve Fokaia gemileri araba alır; feribotseferleri.com.tr, 25.12.2026) ve Bari–Durrës (Adria, GNV, Ventouris; ferryhopper.com, 25.12.2026).

`TIP5`: ziyaretçi arabası almadığı görülen ya da aldığı doğrulanamayan hatlar. Bodrum–Kos burada: iki sefer sitesi "araba alınmaz", biri "alınır" yazıyor. Marmaris–Rodos, Kuşadası–Sisam, Turgutreis–Kos ve Fethiye–Rodos yalnız yolcu taşır, listede yoktur. Rota bunları yalnız başka yol yoksa kullanır, sayfa "araba aldığını doğrulayamadık" yazar.

Sayfa sefer günü, fiyat ve araç kuralı yazmaz; şirkete sordurur. Pire–Limasol yalnız mayıs sonundan eylül başına kadar çalışır.

## Bilinen eksikler
- Karadan ya da kısa feribotla da gidilebilen yerlere işleyen uzun hatların hepsi yok (Kiel–Oslo, Newcastle–IJmuiden, İrlanda–Fransa gibi): sayfa öteki yolu gösterir, kısa yol kaçırılmaz ama seçenek eksiktir. Bu üç hattın 2026 durumu ayrıca kontrol edilmedi.
- Azor, Madeira, Helgoland ve Christiansø'ya araba feribotu yok: yol bulunamadı mesajı çıkar.
- İzlanda, Faroe, Man ve Manş Adaları kapsam dışı.
- Kıbrıs'ın iki yakası arasındaki araç kapıları ağda yok; sayfa bunu açıkça söyler.
- Adalarda durak (yakıt, şarj) listesi yok ya da eksik.
- Ana ağda olmayan büyük hatlar: Newcastle–IJmuiden, Kiel–Klaipėda, Kiel–Oslo ve benzerleri denetlenmedi; karadan yol gösterilir.
