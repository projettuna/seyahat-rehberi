#!/usr/bin/env python3
"""/<11 dil>/road-trip/: Yoldayız, arabayla ya da motosikletle ülke ülke giden yolcunun internetsiz çalışan yol arkadaşı (25.12.2026).
Üretir: <dil>/road-trip/index.html ve veri/yol/v-<dil>.json (ülke bilgileri). Betik kaynak/yol/sayfa.js + rota.js, görünüm kaynak/yol/sayfa.css.
Okur: veri/yol/<ISO>.json (hız, ücret, malzeme, alkol, ceza), veri/araclar/yol-belge.json, vinyet.json, vize-harita.json,
veri/ulke-rehber/<ISO>.json (acil numara), kaynak/kontrol/kontrol.json (11 dilde hazır kurallar). Yakıt sayfada doğrudan yol-yakit.json'dan okunur.
Kaydı olmayan bilgi dosyaya yazılmaz; sayfa "henüz yok" der. Ağ ve harita: kaynak/yol/ag.py, buda.js, harita.py.
Kullanım: python3 kaynak/araclar/yol.py <depo>"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, tum, iki, cev, D9, D11, LOC, KKTC, KAYNAK_AD, CSS, BUGUN
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'road-trip'; e = html.escape
oku = lambda f: json.load(open(f'{R}/{f}', encoding='utf-8'))
AG = oku('veri/yol/ag.json')['u'][1:] + ['IS', 'FO', 'IM', 'JE', 'GG']  # son beşi ana ağda yok, yolları ada.json'dadır (kaynak/yol/ada)
NA = oku('veri/yol/na/ag.json')  # Kuzey Amerika ayrı ağdır (ABD, Kanada, Meksika)
AG += NA['u'][1:]

T = {'tr': dict(baslik="Yoldayız: arabayla yurt dışına çıkanların yol arkadaşı", title="Arabayla Yurt Dışı: Belge, Vinyet, Hız, Masraf | VeroTrip",
  desc="Nereden nereye gittiğinizi yazın: geçeceğiniz ülkelerin belgeleri, hız sınırları, yol ücretleri, yakıt fiyatları ve acil numaraları tek ekranda. İnternetsiz de açılır.",
  ana="Ana sayfa", lede="Rotanızı yazın; sınırda isteneni, hız sınırlarını, yol ücretini, yakıtın nerede ucuz olduğunu ve acil numaraları görün. Bir kez açın, internetsiz de çalışır.", rota="Rotam",
  f=dict(a="Nereden", b="Nereye", ip="Şehir, ilçe ya da açık adres", so="Sokak ve kapı numarası (isteğe bağlı)", son="Adresiniz yalnız bu cihazda kalır. Kilometreyi seçtiğiniz yerin merkezinden hesaplarız.", ters="Kalkış ve varışı değiştir", pas="Pasaportunuz", arac="Aracınız", oto="Otomobil", mot="Motosiklet", tar="Yola çıkış", fazla="Plaka, ehliyet ve oturum izni", pl="Aracın plakası", eh="Ehliyetin verildiği ülke", otur="Bir Schengen ülkesinde oturum iznim var", git="Yolu göster", yuk="Yol bilgileri yükleniyor…",
    giz="Seçimleriniz yalnız bu cihazda kalır. Üyelik yok, konumunuz hiçbir yere gönderilmez.", betik="Bu araç için tarayıcınızda JavaScript açık olmalı."),
  u=dict(sec="Ülke seçin", ayni="Pasaportla aynı", hata="Yol bilgileri yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.", syok="Bu adla yer bulamadık. Önce ilçeyi ya da şehri yazıp seçin, sokağı sonra ekleyin.", sehsec="Listeden bir yer seçin.", aynis="Kalkış ve varış aynı yer.", devam="Devam et: {a} – {b}",
    t_h="Hazırlık", t_y="Yol", t_m="Masraf", acil="Acil", oto="otomobil", mot="motosiklet", pasp="{u} pasaportu", kay="Kaynaklar ve kontrol günü", yok="Henüz yok", resmi="Resmî sayfa", kyok="Bu tarayıcı kayıt tutamıyor, gizli pencere olabilir. Sayfayı kapatınca seçimleriniz silinir.",
    h_bas="Yola çıkmadan", ozet="Yaklaşık {k} km. Ülke sayısı: {n}.", tunv="Yolda araç treniyle geçilen Manş Tüneli var.", kac="Bir ülkeden geçmek istemiyor musunuz?", gm="Google Haritalar’da yol tarifi aç", gm2="Düğmeye basınca yazdığınız adresler Google’a gider. Google başka bir yol seçebilir.", kacok="Yeni yol yaklaşık {k} km. Ülke sayısı: {n}. Öncekine göre fark: {f} km.", kacyok="{u} olmadan bu iki yer arasında yol bulamadık.", hz="{n} / {m} hazır", yan="Yanınızda olsun", passec="Pasaportunuzu ilk ekranda seçerseniz vize durumunuz da listeye girer.", cik="Yola çık",
    n_ok="İnternetsiz hazır", n_ok2="Bu yol telefonunuza kaydedildi. İnternet yokken de bu adresten açılır.", n_iph="iPhone kullanıyorsanız", n_iph2="Safari, uzun süre açmadığınız sitelerin kaydını silebilir. Yola çıkmadan bir gün önce bu sayfayı yeniden açın ya da paylaş menüsünden Ana Ekrana Ekle’yi seçin.", n_bek="Telefonunuza kaydediliyor…", n_yok="Henüz internetsiz hazır değil", n_yok2="Yola çıkmadan, internetiniz varken kaydedin.", n_btn="Telefona kaydet",
    upage="{u} sayfası", vz_g="En çok {g} gün.", vz_gd="{d} günde en çok {g} gün.", vz_365="Bir yılda en çok {g} gün.",
    v_ken="Kendi ülkeniz", v_ser="Vize gerekmez", v_ser2="Serbest dolaşım hakkınız var. Kimliğiniz ya da pasaportunuz yanınızda olsun.", v_otur="Oturum izninizle vize gerekmez", v_otur2="Oturum kartınız ve pasaportunuz birlikte yanınızda olsun, ikisinin de süresi dolmamış olsun. İzni veren ülke dışındaki Schengen ülkelerinde 180 günde en çok 90 gün kalabilirsiniz.", v_mu="Vize gerekmez", v_sch90="Bütün Schengen ülkeleri birlikte sayılır.",
    v_schv="Vize gerekir", v_schv2="Vizenizi yola çıkmadan almış olmalısınız. Tek girişli vizeyle Schengen’den çıkarsanız geri giremezsiniz.", v_cok="Vizeniz çok girişli olmalı", v_cok2="Bu yol Schengen bölgesine {n} ayrı giriş gerektiriyor: arada bölgeden çıkıp geri giriyorsunuz. Vizenizde giriş sayısı MULT yazmalı ya da {n} girişe yetmeli.", v_yok="Bu pasaport için kaydımız yok", v_yokU="{u}: bu pasaport için kaydımız yok", v_muU="{u}: vize gerekmez", v_rs="{u}: ayrı vize gerekmez", v_rs2="Geçerli Schengen vizeniz ya da oturum izniniz varsa 6 ayda en çok 90 gün kalabilirsiniz.",
    v_ist="Vizesiz giriş için istisnalar", v_xU="{u}: vize gerekir", v_eU="{u}: internetten e-vize gerekir", v_kU="{u}: vize sınır kapısında alınır, kara kapısında verilip verilmediğini kontrol edin", v_oU="{u}: yola çıkmadan seyahat izni gerekir", v_cU="{u}: e-vize yalnız bazı koşullarda verilir", v_zU="{u}: özel kural var",
    p_sure="Pasaport süresi (Schengen)", p_sure2="Schengen bölgesinden çıkış gününüzden sonra en az 3 ay geçerli olmalı ve son 10 yılda verilmiş olmalı.",
    b_ruh="Ruhsat", b_ruh2="Aracın ruhsatının aslını yanınıza alın.", b_sig="Trafik sigortası ve yeşil kart", b_sigN="Trafik sigortası", b_sig2="Yeşil kartınız varsa geçeceğiniz ülkelerin kodlarının üstü çizilmemiş olmalı.", b_ehl="Ehliyet", b_ehl2="Ehliyetinizin aslını yanınıza alın.", b_vek="Araç başkasının ya da kiralıksa", b_vek2="Sahibinin yazılı izni ya da kira sözleşmesi yanınızda olsun. Kiralık araçta yurt dışına çıkış iznini şirkete sorun.", b_dig="Öteki araç kuralları", b_ulke="Ülke ülke göster", b_ser="{p} plakası yeter, yeşil kart gerekmez.", b_kart="{p} plakalı araçta yeşil kart gerekir. Kartınız bu ülkeyi kapsamalı.", yokU="Bilgimiz olmayan ülkeler:", yokK="Bu yoldaki ülkeler için özel bir kaydımız henüz yok.",
    vin="Vinyetler", vin2="Otoyola çıkmadan alın. Resmî satış:", vinm="Motosiklet fiyatı bizde olmayan ülkelerde fiyatı satış sayfasında görün.", mz="Araçta bulunması gerekenler", mz2="Kurallar ülkeye göre değişir; sayı ve istisnalar için ülkelere tek tek bakın.",
    mzl=dict(ilkyardim="ilk yardım çantası", ucgen="uyarı üçgeni", yelek="reflektörlü yelek", kask="kask (sürücü ve yolcu)", sondurucu="yangın söndürücü", stepne="stepne ve takma aletleri", ampul="yedek ampul seti", halat="çekme halatı", gozluk="koruyucu gözlük", eldiven="koruyucu eldiven"),
    y_yeni="Yeni ülke: {u}", hs="Şehir içi", hd="Şehir dışı", he="Ekspres yol", ho="Otoyol", hot="Otoyol, tavsiye", kmh="Saatte kilometre. Levha her zaman önce gelir.", mph="Saatte mil. Levha her zaman önce gelir.", hyok="Hız sınırı kaydımız henüz yok", hyokm="Motosiklet hız kaydımız henüz yok", tabela="Yoldaki levhaya uyun.",
    y_uc="Yol ücreti", y_vin="Vinyet gerekir, {g} günlük {p}", y_vin0="Vinyet gerekir", y_vinm="Motosiklete vinyet gerekmez", y_ucyok="Ücretsiz", y_gis="Ücretli kesimler var", y_gec="Bu yolda ödenecek", y_gecS="Bu otoyolu seçerseniz", y_para="Para", y_yak="Yakıt", y_yakt="Ülke ortalaması, {t}", y_yakv="Devletin tavan fiyatı, {t}", y_bag="Araçta", y_bag0="Zorunlu malzeme yazmıyor", y_alk="Alkol sınırı", gl="{n} g/L", alk0="sıfır", alky="yeni sürücüde {n}", y_kis="Kış lastiği", y_yard="Yol yardım", y_bolge="Şehre girecekseniz", y_ceza="Ceza yedirenler", ceza="Ceza: {c}", y_son="Son ülkedesiniz", y_son2="{b} için bu ülkede yaklaşık {k} km var.", y_konum="Hangi ülkedeyim?", gps="Konum telefonunuzun GPS’inden okunur, hiçbir yere gönderilmez.", ariyor="Aranıyor…", kvyok="Bu tarayıcı konum veremiyor.", kvhata="Konum alınamadı. Telefonunuzun konum iznini kontrol edin.", neroku="Konumunuz: {u}.", nerdis="Konumunuz {u} görünüyor. Bu ülke yolunuzda yok.", neryok="Konumunuz kapsadığımız ülkelerin dışında.", nersin="Sınıra çok yakınsınız: {u} ya da {v}. Kesin bilgi için levhalara bakın.", nek="Yol ağı ve harita: Natural Earth, kamu malı. Yer adları: GeoNames, CC BY 4.0",
    s_bas="Sırada: {u}", s_gec="Sınırı geçtim: {u}", s_ic="Schengen içi sınır", s_ic2="Olağan pasaport kontrolü yok. Geçici kontrol olabilir, pasaportunuz ya da kimliğiniz elinizin altında olsun.", s_pas="Pasaportunuzu seçmediniz", s_pas2="Seçerseniz vize durumunuz burada yazar.", s_el="Elinizde olsun", s_el2="Pasaport, ruhsat, ehliyet, sigorta belgesi ya da yeşil kart.", s_el2n="Pasaport, ruhsat, ehliyet ve sigorta belgesi.", s_el3="Oturum kartı.", s_ees="Parmak izi ve fotoğraf", s_ees2="AB’nin giriş-çıkış sistemi (EES) ilk girişinizde parmak izinizi ve fotoğrafınızı kaydeder. İlk girişte biraz daha uzun sürebilir.", s_fer="Feribot", s_tun="Manş Tüneli", s_fer2="Saat ve fiyat kaydımız henüz yok. Yerinizi işletmecinin sitesinden önceden ayırın.",
    d_kisa="Depo", d_bas="Yakıt nerede ucuz?", d_yok="Karşılaştıramıyoruz, fiyatı henüz yok: {u}.", d_para="Para birimleri farklı: {a} {x}, {b} {y}.", d_es="İki ülkede fiyat hemen hemen aynı.", d_son="Sınırdan sonra doldurun. {u} 50 litrede {p} daha ucuz.", d_once="Sınırdan önce doldurun. {u} 50 litrede {p} daha pahalı.",
    m_bas="Yol kaça gelir?", ben="Benzin", diz="Dizel", m_tuk="100 km’de litre", m_km="Toplam yol (km)", m_km2="Navigasyonunuz farklı gösteriyorsa kendi sayınızı yazın.", m_fy="{u}: litre fiyatı ({b})", m_fyp="Biliyorsanız yazın", m_bil="Tek yön. Toplama girmeyen kalem sayısı: {n}.", m_kis="Bildiğimiz kısım", m_hic="Bu yol için fiyat kaydımız henüz yok.", m_yakl="yaklaşık {p}", m_kur="Euro karşılığı yaklaşıktır, {t} kurlarıyla hesaplandı.", sayi="{a} ile {b} arasında bir sayı yazın.", sayi2="Yukarıdaki kutuyu düzeltince hesap yeniden yapılır.", tarh="Bugünden başlayarak en çok bir yıl sonrasına bir tarih seçin.", b_plk="Plaka: {u}.", b_eht="Ehliyet: {u}.", b_deg="Farklıysa ilk ekranda değiştirin.", m_tam="Tek yön.", m_lb="{l} litre benzin", m_ld="{l} litre dizel", m_vin="{g} günlük vinyet", m_yakU="{u} yakıtı", m_vinU="{u} vinyeti", m_sin="{u}: sınır sigortası", m_gisU="{u} otoyol ücretleri", m_fer="feribot", m_tun="Manş Tüneli treni", m_kopu="{u}: köprü ya da geçiş ücreti", m_eks="Toplamda olmayanlar",
    m_nasil="Nasıl hesapladık?", m_n2="Yakıt için AB haftalık petrol bülteninin {t} ülke ortalamalarını ve ülkelerin resmî fiyatlarını kullandık. Üç basamağa yuvarladık; istasyona göre değişir.", m_n3="Vinyette her ülke için en ucuz kısa süreli vinyeti aldık. Dönüşü ya da uzun kalışı ayrıca hesaplayın.", m_n4="Yemek, konaklama ve otopark yok.",
    a_bas="Yardım: {u}", a_soz="Gösterin ya da okuyun", a_soz2="Anlamı: Kaza geçirdik. Ambulans lazım.", a_ner="Neredesiniz?", a_koor="Koordinatımı göster", kapat="Kapat", a_yan="Yanlış ülke mi? Yol sekmesinde bayrağa dokunun.", hrt="Harita: {a} – {b}. Ülkeler: {u}.", geri="Kapat ve ilk ekrana dön"),
  sssb="Sık sorulanlar", sss=[
    ("İnternetsiz nasıl çalışıyor?", "Yolu bir kez gösterdiğinizde sayfa, harita, ülke bilgileri ve yakıt fiyatları telefonunuzun tarayıcısına kaydedilir. Hazırlık sekmesinde İnternetsiz hazır yazısını görün, sonra uçak modunda bir kez deneyin."),
    ("Bu bir navigasyon mu?", "Hayır. Geçeceğiniz ülkeleri ve yaklaşık mesafeyi gösterir, sokak sokak yol tarif etmez. Bazı ülkelerde resmî yol çalışmalarını ve kapanışları listeler; canlı trafik bilgisi yoktur."),
    ("Hangi ülkeler var?", ""),
    ("Bilgiler nereden geliyor?", "Devlet kurumları, AB’nin Your Europe sayfaları ve yol işletmecilerinden. Her ekranın altında kaynağı ve kontrol gününü görebilirsiniz.")])}
T['en'] = dict(baslik="On the road: your companion for driving abroad", title="Driving Abroad: Documents, Tolls, Speed Limits, Costs | VeroTrip",
  desc="Enter where you start and finish: documents, speed limits, tolls, fuel prices and emergency numbers for every country on your way, on one screen. Works offline too.",
  ana="Home", lede="Enter your route; see what they ask for at the border, speed limits, road charges, where fuel is cheaper and emergency numbers. Open it once and it also works without internet.", rota="My route",
  f=dict(a="From", b="To", ip="City, town or full address", so="Street and house number (optional)", son="Your address stays on this device. We measure the distance from the centre of the place you chose.", ters="Swap start and destination", pas="Your passport", arac="Your vehicle", oto="Car", mot="Motorcycle", tar="Departure", fazla="Number plate, licence and residence permit", pl="Country of the number plate", eh="Country that issued your licence", otur="I have a residence permit in a Schengen country", git="Show my route", yuk="Loading road data…",
    giz="Your choices stay on this device. No account, and your location is never sent anywhere.", betik="This tool needs JavaScript to be turned on in your browser."),
  u=dict(sec="Choose a country", ayni="Same as passport", hata="The road data could not be loaded. Check your internet connection and reload the page.", syok="No place found with this name. Type and choose the town or city first, then add the street.", sehsec="Choose a place from the list.", aynis="Start and destination are the same place.", devam="Continue: {a} – {b}",
    t_h="Prepare", t_y="Road", t_m="Costs", acil="Emergency", oto="car", mot="motorcycle", pasp="passport: {u}", kay="Sources and check dates", yok="Not available yet", resmi="Official page", kyok="This browser cannot save data; it may be a private window. Your choices are lost when you close the page.",
    h_bas="Before you leave", ozet="About {k} km. Countries: {n}.", tunv="The route includes the Channel Tunnel vehicle train.", kac="Want to avoid a country?", gm="Open directions in Google Maps", gm2="When you tap this, the addresses you typed go to Google. Google may choose a different route.", kacok="The new route is about {k} km. Countries: {n}. Difference from the previous route: {f} km.", kacyok="We could not find a route between these places without {u}.", hz="{n} of {m} ready", yan="Take these with you", passec="Choose your passport on the first screen to add your visa status to the list.", cik="Start driving",
    n_ok="Ready for offline use", n_ok2="This route is saved on your phone. It opens from this address even without internet.", n_iph="If you use an iPhone", n_iph2="Safari may delete the data of sites you have not opened for a while. Open this page again the day before you leave, or choose Add to Home Screen in the share menu.", n_bek="Saving to your phone…", n_yok="Not ready for offline use yet", n_yok2="Save it before you leave, while you have internet.", n_btn="Save to phone",
    upage="{u} page", vz_g="Up to {g} days.", vz_gd="Up to {g} days in any {d} days.", vz_365="Up to {g} days in a year.",
    v_ken="Your own country", v_ser="No visa needed", v_ser2="You have the right of free movement. Carry your ID card or passport.", v_otur="No visa needed with your residence permit", v_otur2="Carry your residence card and passport together, both still valid. In Schengen countries other than the one that issued the permit you can stay up to 90 days in any 180 days.", v_mu="No visa needed", v_sch90="All Schengen countries are counted together.",
    v_schv="Visa needed", v_schv2="You must have your visa before you leave. If you exit Schengen on a single-entry visa, you cannot enter again.", v_cok="You need a multiple-entry visa", v_cok2="This route needs {n} separate entries into the Schengen area, because you leave the area and come back. The number of entries on your visa must be MULT or cover {n} entries.", v_yok="We have no record for this passport", v_yokU="{u}: we have no record for this passport", v_muU="{u}: no visa needed", v_rs="{u}: no separate visa needed", v_rs2="With a valid Schengen visa or residence permit you can stay up to 90 days in 6 months.",
    v_ist="Exceptions for visa-free entry", v_xU="{u}: visa needed", v_eU="{u}: e-visa needed, apply online", v_kU="{u}: visa issued on arrival, check whether land borders issue it", v_oU="{u}: travel authorisation needed before you leave", v_cU="{u}: e-visa only under certain conditions", v_zU="{u}: a special rule applies",
    p_sure="Passport validity (Schengen)", p_sure2="Your passport must be valid for at least 3 months after the day you leave the Schengen area and issued within the last 10 years.",
    b_ruh="Vehicle registration", b_ruh2="Take the original registration certificate.", b_sig="Motor insurance and green card", b_sigN="Motor insurance", b_sig2="If you have a green card, the codes of the countries on your way must not be crossed out.", b_ehl="Driving licence", b_ehl2="Take your original driving licence.", b_vek="If the vehicle is borrowed or rented", b_vek2="Carry the owner’s written permission or the rental contract. Ask the rental company for permission to drive abroad.", b_dig="Other vehicle rules", b_ulke="Show by country", b_ser="A number plate from {p} is enough, no green card needed.", b_kart="Vehicles with a number plate from {p} need a green card. It must cover this country.", yokU="Countries we have no record for:", yokK="We have no specific record yet for the countries on this route.",
    vin="Vignettes", vin2="Buy them before you enter the motorway. Official sales:", vinm="Where we do not have the motorcycle price, see it on the sales page.", mz="What must be in the vehicle", mz2="The rules differ by country; check each country for quantities and exceptions.",
    mzl=dict(ilkyardim="first-aid kit", ucgen="warning triangle", yelek="reflective vest", kask="helmet (rider and passenger)", sondurucu="fire extinguisher", stepne="spare wheel and tools to fit it", ampul="spare bulbs", halat="tow rope", gozluk="protective goggles", eldiven="protective gloves"),
    y_yeni="New country: {u}", hs="In towns", hd="Outside towns", he="Expressway", ho="Motorway", hot="Motorway, advised", kmh="Kilometres per hour. Road signs always come first.", mph="Miles per hour. Road signs always come first.", hyok="We have no speed limits yet", hyokm="We have no motorcycle speed limits yet", tabela="Follow the road signs.",
    y_uc="Road charge", y_vin="Vignette needed, {g}-day price {p}", y_vin0="Vignette needed", y_vinm="No vignette needed for motorcycles", y_ucyok="Free", y_gis="Some sections are tolled", y_gec="To pay on this route", y_gecS="If you take this motorway", y_para="Money", y_yak="Fuel", y_yakt="Country average, {t}", y_yakv="Government price cap, {t}", y_bag="In the vehicle", y_bag0="No required items listed", y_alk="Alcohol limit", gl="{n} g/L", alk0="zero", alky="new drivers {n}", y_kis="Winter tyres", y_yard="Roadside assistance", y_bolge="If you drive into a city", y_ceza="Easy ways to get fined", ceza="Fine: {c}", y_son="This is your last country", y_son2="About {k} km in this country to {b}.", y_konum="Which country am I in?", gps="Your location is read from the phone’s GPS and never sent anywhere.", ariyor="Searching…", kvyok="This browser cannot provide a location.", kvhata="Location not available. Check the location permission on your phone.", neroku="Your location: {u}.", nerdis="You appear to be in {u}. It is not on your route.", neryok="Your location is outside the countries we cover.", nersin="You are very close to a border: {u} or {v}. Check the road signs to be sure.", nek="Road network and map: Natural Earth, public domain. Place names: GeoNames, CC BY 4.0",
    s_bas="Next: {u}", s_gec="I crossed the border: {u}", s_ic="Border inside Schengen", s_ic2="No routine passport control. Temporary checks are possible, so keep your passport or ID card at hand.", s_pas="You have not chosen a passport", s_pas2="Choose it to see your visa status here.", s_el="Have these at hand", s_el2="Passport, vehicle registration, driving licence, insurance papers or green card.", s_el2n="Passport, registration certificate, driving licence and proof of insurance.", s_el3="Residence card.", s_ees="Fingerprints and photo", s_ees2="The EU Entry/Exit System (EES) records your fingerprints and photo on your first entry. The first entry may take a little longer.", s_fer="Ferry", s_tun="Channel Tunnel", s_fer2="We have no timetable or price yet. Book your place on the operator’s site in advance.",
    d_kisa="Fuel stop", d_bas="Where is fuel cheaper?", d_yok="We cannot compare; no price yet for: {u}.", d_para="Different currencies: {a} {x}, {b} {y}.", d_es="The price is almost the same in both countries.", d_son="Fill up after the border. 50 litres cost {p} less in {u}.", d_once="Fill up before the border. 50 litres cost {p} more in {u}.",
    m_bas="What will the drive cost?", ben="Petrol", diz="Diesel", m_tuk="Litres per 100 km", m_km="Total distance (km)", m_km2="If your navigation shows a different figure, type it here.", m_fy="{u}: price per litre ({b})", m_fyp="Type it if you know it", m_bil="One way. Items not included in the total: {n}.", m_kis="The part we know", m_hic="We have no prices for this route yet.", m_yakl="about {p}", m_kur="Euro amounts are approximate, converted at the rates of {t}.", sayi="Enter a number between {a} and {b}.", sayi2="The calculation is updated once you correct the field above.", tarh="Choose a date from today up to one year ahead.", b_plk="Number plate: {u}.", b_eht="Driving licence: {u}.", b_deg="If this is different, change it on the first screen.", m_tam="One way.", m_lb="{l} litres of petrol", m_ld="{l} litres of diesel", m_vin="{g}-day vignette", m_yakU="fuel in {u}", m_vinU="vignette for {u}", m_sin="{u}: border insurance", m_gisU="motorway tolls in {u}", m_fer="ferry", m_tun="Channel Tunnel train", m_kopu="{u}: bridge or crossing charge", m_eks="Not in the total",
    m_nasil="How did we calculate this?", m_n2="For fuel we used the country averages of {t} from the EU Weekly Oil Bulletin and official national prices, rounded to three decimals. Prices vary by station.", m_n3="For vignettes we took the cheapest short-term product in each country. Work out the way back or a longer stay separately.", m_n4="Food, accommodation and parking are not included.",
    a_bas="Help: {u}", a_soz="Show or read this", a_soz2="Meaning: We have had an accident. We need an ambulance.", a_ner="Where are you?", a_koor="Show my coordinates", kapat="Close", a_yan="Wrong country? Tap the flag on the Road tab.", hrt="Map: {a} – {b}. Countries: {u}.", geri="Close and return to the first screen"),
  sssb="Frequently asked questions", sss=[
    ("How does it work offline?", "Once you show your route, the page, map, country information and fuel prices are saved in your phone’s browser. Look for Ready for offline use on the Prepare tab, then try it once in flight mode."),
    ("Is this a navigation app?", "No. It shows the countries on your way and the approximate distance, not street-by-street directions. For some countries it lists official roadworks and closures; it has no live traffic information."),
    ("Which countries are covered?", ""),
    ("Where does the information come from?", "From government bodies, the EU’s Your Europe pages and road operators. You can see the source and check date at the bottom of each screen.")])
# Arkadaş grubu ve sınır bekleme (kaynak/yol/grup.js). Sunucu adresi boşken bölümler görünmez, sayfa metinleri de eski hâlinde kalır
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../yol')); import grup_metin as GM, durak_metin as DM, calisma_metin as CM, sokak_metin as SM, ada_metin as AM, gecit_metin as GCM, harita_metin as HM, canli_metin as BM, trafik_metin as TM; from kaynak_adi import kad; import na_metin as NM; import surus_metin as SUM; import karo_metin as KM; from kara_metin import kg as kara
SRV = os.environ.get('YOL_SUNUCU', oku('kaynak/yol/sunucu.json')['adres']).rstrip('/')
# İsimsiz yol uyarıları ayrı anahtardır: kapalıyken kodu ve metni sayfaya hiç girmez (sunucuda da UYARI kapalı olmalı)
UYR = bool(SRV) and bool(os.environ['YOL_UYARI'] == '1' if 'YOL_UYARI' in os.environ else oku('kaynak/yol/sunucu.json')['uyari'])
# Sokak önerisi (TomTom) ayrı anahtardır: kapalıyken metni sayfaya girmez, sayfa hiçbir sokağı göndermez. Sunucudaki gizli değer TOMTOM silinince de durur
SOK = bool(SRV) and bool(os.environ['YOL_SOKAK'] == '1' if 'YOL_SOKAK' in os.environ else oku('kaynak/yol/sunucu.json').get('sokak'))
# Canlı trafik (TomTom) da ayrı anahtardır; sunucuda aynı gizli değeri (TOMTOM) kullanır
TRF = SOK and bool(os.environ['YOL_TRAFIK'] == '1' if 'YOL_TRAFIK' in os.environ else oku('kaynak/yol/sunucu.json').get('trafik'))
# Kuzey Amerika'da şehirsiz sokak araması ve canlı trafik: sunucu güncellenmeden açılmaz (sunucu.json "na")
NAS = SOK and bool(os.environ['YOL_NA'] == '1' if 'YOL_NA' in os.environ else oku('kaynak/yol/sunucu.json').get('na'))
for l in ('tr', 'en'):
    T[l]['u'].update({k: v for k, v in GM.U[l].items() if UYR or not k.startswith('w_')}); T[l]['liste'] = GM.LISTE[l]; T[l]['u'].update(DM.U[l]); T[l]['u'].update(CM.U[l]); T[l]['u'].update(HM.U[l]); T[l]['u'].update(AM.U[l]); assert not set(GCM.U[l]) & set(T[l]['u']); T[l]['u'].update(GCM.U[l]); T[l]['sss'][2] = (T[l]['sss'][2][0], AM.ULKE[l]); T[l]['sss'].insert(3, AM.SSS[l]); T[l]['sss'].append(DM.SSS[l])
    if SRV: T[l]['f']['giz'] = GM.GIZ[l]; T[l]['sss'][1] = (T[l]['sss'][1][0], GM.NAV[l]); T[l]['sss'].append(GM.SSS[l])
# TomTom sokak haritası (sunucu üzerinden karo) ve trafiğe göre rota: sunucu güncellenmeden açılmaz (sunucu.json "karo", "rota").
# Rota TomTom'un yazılı izni olmadan açılmaz (ücretsiz koşullar anlık yönlendirmeyi kapsamıyor).
KRT = SOK and bool(os.environ['YOL_KARO'] == '1' if 'YOL_KARO' in os.environ else oku('kaynak/yol/sunucu.json').get('karo'))
SURE = KRT and bool(oku('kaynak/yol/sunucu.json').get('sure'))
ROTA = KRT and bool(os.environ['YOL_ROTA'] == '1' if 'YOL_ROTA' in os.environ else oku('kaynak/yol/sunucu.json').get('rota'))
T = tum(T)
for l in D11: assert not T[l]['u'].keys() & BM.U[l].keys(), 'aynı adlı ekran metni'; T[l]['u'].update(BM.U[l])
for l in D11: T[l]['u']['syok'] = SM.SYOK[l]
for l in D11: assert not T[l]['u'].keys() & SUM.U[l].keys(), 'aynı adlı ekran metni'; T[l]['u'].update(SUM.U[l])
import yol_eyalet as EY
for l in D11:
    ek_ = {**KM.U[l], 'kosul': KM.KOSUL[l], **(KM.R[l] if ROTA else {})}; assert not T[l]['u'].keys() & ek_.keys(), 'aynı adlı ekran metni ' + str(T[l]['u'].keys() & ek_.keys())
    T[l]['u'].update(ek_); T[l]['f']['hrt'] = KM.U[l]['f_hrt'] if KRT else ''
for l in D11: assert not T[l]['u'].keys() & EY.U[l].keys(), 'aynı adlı ekran metni'; T[l]['u'].update(EY.U[l])
for l in D11: assert not T[l]['u'].keys() & NM.U[l].keys(), 'aynı adlı ekran metni ' + str(T[l]['u'].keys() & NM.U[l].keys()); T[l]['u'].update(NM.U[l])
if SOK:
    for l in D11: T[l]['u'].update({k: v for k, v in SM.U[l].items() if k not in ('s_kos2',)}); T[l]['f']['giz'] = BM.giz(l, SM.GIZ[l]); T[l]['sss'].append(SM.SSS[l])
if TRF:
    def yeni(m, q, l): assert m.count(q[0]) == 1, (l, q[0]); return m.replace(*q)
    for l in D11: assert not T[l]['u'].keys() & TM.U[l].keys(), 'aynı adlı ekran metni'; T[l]['u'].update(TM.U[l]); T[l]['f']['giz'] = BM.trafikli(l, 2, T[l]['f']['giz']); x = T[l]['sss'][1]; T[l]['sss'][1] = (x[0], yeni(x[1], TM.NAV[l], l))

# Kaza cümlesi, ülkenin dilinde. Çevirileri biz yazdık (ana dili konuşanla teyit edilmedi: devir notunda açık madde).
CUMLE = {'is': "Við lentum í slysi. Við þurfum sjúkrabíl.", 'fo': "Vit hava verið í eini vanlukku. Okkum tørvar ein sjúkrabil.", 'de': "Wir hatten einen Unfall. Wir brauchen einen Krankenwagen.", 'fr': "Nous avons eu un accident. Nous avons besoin d’une ambulance.", 'nl': "We hebben een ongeluk gehad. We hebben een ambulance nodig.", 'it': "Abbiamo avuto un incidente. Ci serve un’ambulanza.", 'es': "Hemos tenido un accidente. Necesitamos una ambulancia.", 'pt': "Tivemos um acidente. Precisamos de uma ambulância.", 'pl': "Mieliśmy wypadek. Potrzebujemy karetki.", 'cs': "Měli jsme nehodu. Potřebujeme sanitku.", 'sk': "Mali sme nehodu. Potrebujeme sanitku.", 'hu': "Balesetünk volt. Mentőre van szükségünk.", 'ro': "Am avut un accident. Avem nevoie de o ambulanță.", 'bg': "Претърпяхме катастрофа. Нуждаем се от линейка.", 'el': "Είχαμε ατύχημα. Χρειαζόμαστε ασθενοφόρο.", 'sr': "Imali smo saobraćajnu nezgodu. Treba nam hitna pomoć.", 'hr': "Imali smo prometnu nesreću. Trebamo hitnu pomoć.", 'bs': "Imali smo saobraćajnu nesreću. Treba nam hitna pomoć.", 'sl': "Imeli smo prometno nesrečo. Potrebujemo reševalno vozilo.", 'mk': "Имавме сообраќајна несреќа. Ни треба брза помош.", 'sq': "Patëm një aksident. Na duhet një ambulancë.", 'tr': "Kaza geçirdik. Ambulans lazım.", 'da': "Vi har haft en ulykke. Vi har brug for en ambulance.", 'sv': "Vi har varit med om en olycka. Vi behöver en ambulans.", 'no': "Vi har vært i en ulykke. Vi trenger en ambulanse.", 'fi': "Olemme joutuneet onnettomuuteen. Tarvitsemme ambulanssin.", 'et': "Juhtus liiklusõnnetus. Vajame kiirabi.", 'lv': "Mēs cietām negadījumā. Mums vajadzīga ātrā palīdzība.", 'lt': "Patekome į avariją. Mums reikia greitosios pagalbos.", 'en': "We have had an accident. We need an ambulance.", 'ca': "Hem tingut un accident. Necessitem una ambulància."}
DILI = dict(AD='ca', AL='sq', AT='de', BA='bs', BE='nl fr', BG='bg', CH='de fr it', CY='el', CZ='cs', DE='de', DK='da', EE='et', ES='es', FI='fi', FR='fr', GB='en', GR='el', FO='fo', GG='en', HR='hr', HU='hu', IE='en', IM='en', IS='is', IT='it', JE='en', LI='de', LT='lt', LU='fr de', LV='lv', MC='fr', MD='ro', ME='sr', MK='mk', MT='en', NL='nl', NO='no', PL='pl', PT='pt', RO='ro', RS='sr', SE='sv', SI='sl', SK='sk', SM='it', TR='tr', VA='it', XK='sq')
PARA = dict(AL='ALL', BA='BAM', CH='CHF', CZ='CZK', DK='DKK', FO='DKK', GB='GBP', GG='GBP', HU='HUF', IM='GBP', IS='ISK', JE='GBP', LI='CHF', MD='MDL', MK='MKD', NO='NOK', PL='PLN', RO='RON', RS='RSD', SE='SEK', TR='TRY', US='USD', CA='CAD', MX='MXN')

# Ücretli kesimlerin yeri (boylam, enlem): yol bütün noktalara yakın geçiyorsa toplama girer. g: aynı gruptan yalnız ilk uyan sayılır.
# se=1: aynı yere ücretsiz ya da başka ücretli yoldan da gidilir; gösterilir ama toplama girmez
YER = {'DK/storebaelt-2026': dict(p=[[11.0, 55.34]]), 'DK/storebaelt-2027': dict(p=[[11.0, 55.34]]), 'GB/dartford': dict(p=[[.26, 51.465]], r=.05), 'GR/ardanio': dict(p=[[26.2, 40.93]], tam=60), 'TR/kmo-kinali-fatih': dict(p=[[27.95, 41.09]], r=.15, se=1), 'TR/kmo-kinali-fatih-2027': dict(p=[[27.95, 41.09]], r=.15, se=1),
       # Avrupa Otoyolu: Tekirdağ üzerinden İpsala'ya giden Kınalı'da çıkar, Edirne'ye giden sonuna kadar kalır
       'TR/o3-mahmutbey-kinali': dict(p=[[28.75, 41.06], [27.95, 41.09], [27.5, 40.98]], r=.15, tam=300), 'TR/o3-mahmutbey-kinali-2027': dict(p=[[28.75, 41.06], [27.95, 41.09], [27.5, 40.98]], r=.15, tam=300), 'TR/o3-mahmutbey-edirne': dict(p=[[28.75, 41.06], [27.95, 41.09], [27.0, 41.45]], r=.2, tam=300), 'TR/o3-mahmutbey-edirne-2027': dict(p=[[28.75, 41.06], [27.95, 41.09], [27.0, 41.45]], r=.2, tam=300),
       # Egnatia (A2) ana hat gişeleri: hangi iki çıkış arasında oldukları okundu. Selanik gişesi kuzey çevre yolunda, yalnız şehri baştan başa geçen öder
       'GR/mesti': dict(p=[[25.65, 40.98]]), 'GR/iasmos': dict(p=[[25.183, 41.133]]), 'GR/kavala': dict(p=[[24.56, 40.96]], r=.08), 'GR/moustheni': dict(p=[[24.13, 40.85]]), 'GR/asprovalta': dict(p=[[23.7, 40.717]]), 'GR/analipsi': dict(p=[[23.1733, 40.7208]]),
       'GR/selanik': dict(p=[[22.66, 40.6], [23.17, 40.72]]), 'GR/malgara': dict(p=[[22.66, 40.6]]), 'GR/polymylos': dict(p=[[22.12, 40.4]]), 'GR/platanos': dict(p=[[22.54, 40.58]], r=.03), 'GR/siatista': dict(p=[[21.67, 40.27]]), 'GR/malakasi': dict(p=[[21.28, 39.79]]), 'GR/pamvotida': dict(p=[[21.05, 39.72]], r=.08), 'GR/tyria': dict(p=[[20.62, 39.52]]),
       'GR/strymoniko': dict(p=[[23.32, 41.05]]), 'GR/ieropigi': dict(p=[[21.08, 40.6]]),
       'AT/a13-brenner': dict(p=[[11.47, 47.09]]), 'AT/a10-tauern': dict(p=[[13.43, 47.17]]), 'AT/a11-karawanken': dict(p=[[14.02, 46.48]]), 'AT/a9-gleinalm': dict(p=[[15.05, 47.22]]), 'AT/a9-bosruck': dict(p=[[14.33, 47.61]]), 'AT/s16-arlberg': dict(p=[[10.2, 47.13]]),
       # Sırbistan: uçtan uca güzergâh ücretleri; aynı gruptan en uzunu sayılır (sıra önemli)
       'RS/belgrad-presevo': dict(p=[[20.6, 44.65], [21.9, 43.3], [21.68, 42.35]], r=.2, g='guney', tam=410), 'RS/belgrad-dimitrovgrad': dict(p=[[20.6, 44.65], [21.95, 43.3], [22.7, 43.03]], r=.2, g='guney', tam=350),
       'RS/belgrad-nis': dict(p=[[20.6, 44.65], [21.85, 43.35]], r=.2, g='guney', tam=250), 'RS/belgrad-subotica': dict(p=[[20.3, 44.9], [19.75, 46.0]], r=.2, tam=200), 'RS/belgrad-preljina': dict(p=[[20.3, 44.65], [20.4, 43.93]], r=.15, tam=140),
       # Faroe deniz altı tünelleri: noktalar deniz altındaki kısımda. Strendur–Runavík arası Streymoy'a inmeden iki kolu kullanır, bu yüzden ana tünelden sonra bakılır
       'FO/vagatunnilin': dict(p=[[-7.099, 62.1]], r=.01), 'FO/nordoyatunnilin': dict(p=[[-6.631, 62.207]], r=.01), 'FO/eysturoyartunnilin': dict(p=[[-6.784, 62.075]], r=.01, g='eysturoy'),
       'FO/eysturoyartunnilin-strendur': dict(p=[[-6.762, 62.105], [-6.741, 62.101]], r=.005, g='eysturoy'), 'FO/sandoyartunnilin': dict(p=[[-6.817, 61.923]], r=.01), 'IS/vadlaheidargong': dict(p=[[-17.985, 65.712]], r=.012),
       'AL/thumane-kashar': dict(p=[[19.66, 41.47]], se=1), 'AL/llogara': dict(p=[[19.58, 40.2]], se=1),
       # Kuzey Makedonya: Üsküp'ten başlayan güzergâh ücretleri; transit geçişte tam mesafeyi karşılamadığı için kalan gişeler bilinmiyor diye yazılır
       'MK/uskup-gevgelija': dict(p=[[21.62, 41.9], [22.45, 41.2]], r=.15, tam=170), 'MK/uskup-kumanova': dict(p=[[21.48, 41.99], [21.7, 42.13]], r=.07, tam=45),
       'MK/uskup-gostivar': dict(p=[[21.35, 42.0], [20.92, 41.82]], r=.12, tam=75), 'MK/uskup-kadrifakovo': dict(p=[[21.62, 41.95], [22.05, 41.8]], r=.12, tam=85),
       'BA/a1-sarajevo-zenica': dict(p=[[18.27, 43.93], [17.95, 44.17]], r=.1), 'BA/a1-sarajevo-bradina': dict(p=[[18.25, 43.82], [17.97, 43.63]], r=.1), 'BA/a1-ljubuski-capljina': dict(p=[[17.55, 43.13], [17.68, 43.1]], r=.06),
       'BA/a1-svilaj-odzak': dict(p=[[18.33, 45.07]], r=.06), 'BA/a1-medakovo-doboj': dict(p=[[18.03, 44.68]], r=.06), 'BA/banja-luka-gradiska': dict(p=[[17.19, 44.85], [17.25, 45.1]], r=.1), 'BA/banja-luka-doboj': dict(p=[[17.3, 44.85], [18.0, 44.77]], r=.12),
       'AL/rruga-e-kombit': dict(p=[[19.75, 41.7], [20.4, 42.08]], r=.2), 'ME/a1-smokovac-matesevo': dict(p=[[19.3, 42.47], [19.55, 42.76]], r=.12, se=1), 'IE/m50-2026': dict(p=[[-6.37, 53.38]], r=.05, se=1), 'IE/m50-2027': dict(p=[[-6.37, 53.38]], r=.05, se=1),
       'HR/a3-zagreb-lipovac': dict(p=[[15.98, 45.77], [19.05, 45.05]], r=.15, tam=330), 'HR/a3-bregana': dict(p=[[15.7, 45.84]]), 'HR/a1-zagreb-karamatici': dict(p=[[15.98, 45.77], [17.42, 43.05]], r=.15, g='a1'), 'HR/a1-zagreb-split': dict(p=[[15.98, 45.77], [16.55, 43.57]], r=.15, g='a1'),
       'HR/a1-zagreb-zadar': dict(p=[[15.98, 45.77], [15.4, 44.13]], r=.15, g='a1'), 'HR/a6-zagreb-rijeka': dict(p=[[15.98, 45.77], [14.5, 45.37]], r=.15), 'NL/a24-blankenburg': dict(p=[[4.23, 51.92]], r=.04), 'NL/a24-blankenburg-2027': dict(p=[[4.23, 51.92]], r=.04)}
KAPI_UC = {'vidin-calafat', 'ruse-giurgiu', 'oresund-2026', 'oresund-2027'}
# Gişe tutarının bir kısmı bilinmiyorsa "toplamda olmayanlar"a yazılacak ülkeler (vinyetli ülkelerin ayrı geçişleri tek tek listede olduğu için girmez)
BILINMEZ = {'FR', 'IT', 'ES', 'PT', 'PL', 'GR', 'HR', 'RS', 'TR', 'IE', 'GB', 'NO', 'SE', 'BA', 'MK', 'AL', 'XK'}

K = oku('kaynak/kontrol/kontrol.json'); KG = oku('veri/ulke-rehber/GR.json')['zengin']['ulasim_ici']; KGI = {x['id']: x for x in KG if 'id' in x}
VN = {u['iso']: u for u in oku('veri/araclar/vinyet.json')['ulkeler']}; VNK = oku('veri/araclar/vinyet.json')['kontrol']
IKINCI = oku('veri/yol/ikinci-okuma.json'); B = oku('veri/araclar/yol-belge.json'); VH = oku('veri/araclar/vize-harita.json')
kk = lambda l, x, g=None: [x['ad'], x['url'], x.get('kontrol') or g]  # ad verideki gibi kalır, dile çevirme en sonda: kaynaklar()
def kkm(l, i): k = next(m for m in K['maddeler'] if m['id'] == i)['kaynak']; return [*K['kaynaklar'][k[0]], K['son_kontrol']] if k else None
def kontrol(l, i, **o): b, t = K['metin'][l][i]; return dict(id=i, b=b, t=e(t), k=kkm(l, i), **o)
# 2027 vinyetleri (sitede iki kez okunan kayıtlar: vinyet.json notları ve AT.json rehberi)
# mx: motosiklete vinyet gerekmez. m / my: motosiklet fiyatı, my y0'dan sonra. mk: motosiklet bilgisinin kaynağı (25.12.2026'da okundu)
VIN_EK = {'HU': dict(u=[[1, 5550], [10, 6900], [30, 11170], [365, 61760]], y=VN['HU']['urun'], y0='2027-01-01', m=[[1, 2770], [10, 3450], [30, 5590], [365, 61760]], my=[[1, 2810], [10, 3490], [30, 5660], [365, 62560]], mk=['Nemzeti Mobilfizetési Zrt.', 'https://nemzetimobilfizetes.gov.hu', '2026-12-25']),
          'AT': dict(y=[[1, 9.8], [10, 13], [61, 32.6], [365, 108.9]], y0='2027-01-01', m=[[1, 3.8], [10, 5.1], [61, 12.8], [365, 42.7]], my=[[1, 3.9], [10, 5.2], [61, 13], [365, 43.5]], mk=['ÖAMTC', 'https://www.oeamtc.at/thema/maut-vignette/die-digitale-vignette-in-oesterreich-25765729', '2026-12-25']), 'MD': dict(dis=1, mx=1),
          'CH': dict(m=[[365, 40]], mk=['ch.ch', 'https://www.ch.ch/en/vehicles-and-traffic/how-to-behave-in-road-traffic/motorway-vignette/', '2026-12-25']),
          'SI': dict(m=[[7, 8], [182, 32], [365, 58.7]], mk=['ADAC: Slovenia', 'https://www.adac.de/fahrzeugwelt/faq/faq-mautportal-en/faq-slovenia', '2026-12-25']),
          'BG': dict(mx=1), 'RO': dict(mx=1), 'CZ': dict(mx=1, mk=['portal.gov.cz', 'https://portal.gov.cz', '2026-12-25']), 'SK': dict(mx=1, mk=['eznamka.sk', 'https://eznamka.sk/en/evignettes/glossary', '2026-12-25'])}
assert VN['HU']['urun'] == [[1, 5630], [10, 6990], [30, 11320], [365, 62560]] and '3,90' in VN['AT']['not']['tr'] and '108,90' in VN['AT']['not']['tr'], 'vinyet.json değişti: VIN_EK yenilenmeli'

# Ülke rehberi olmayan yerler: acil numara ve giriş kuralı burada durur (25.12.2026'da resmî sayfalarından okundu). Sayfa onlara ülke sayfası bağlantısı vermez.
HEPSI = {'tr': 'Polis, ambulans, itfaiye', 'en': 'Police, ambulance, fire'}
ACIL = {'FO': ([('112', HEPSI), ('114', {'tr': 'Polis (acil olmayan)', 'en': 'Police (non-emergency)'})], 'Politiet: Faroe Islands Police', 'https://politi.dk/en/faroe-islands-police'),
        'IM': ([('999', HEPSI)], 'Isle of Man Government', 'https://www.gov.im/ambulance'),
        'JE': ([('999', HEPSI), ('112', HEPSI)], 'Government of Jersey', 'https://www.gov.je/LifeEvents/MovingToJersey/WhenYouArrive/Pages/ContactEmergencyServices.aspx'),
        'GG': ([('999', HEPSI), ('112', HEPSI)], 'States of Guernsey', 'https://www.gov.gg/ambulance')}
ETA = {'tr': 'Seyahat izni (ETA) Birleşik Krallık, Jersey, Guernsey ve Man Adası için ortaktır: birinden alınan izin öbürlerinde de geçer.', 'en': 'The travel authorisation (ETA) is shared by the United Kingdom, Jersey, Guernsey and the Isle of Man: one issued by any of them is valid in the others.'}
# t: her pasaporta, x: yalnız vize gerekene, o: yalnız seyahat izni gerekene, ot: Schengen oturum izni olana yazılır
GIRIS = {'FO': dict(t={'tr': 'Faroe Adaları Schengen bölgesinde değil.', 'en': 'The Faroe Islands are not in the Schengen area.'},
                    x={'tr': 'Schengen vizesi, üzerinde Faroe Adaları için de geçerli olduğu yazmıyorsa yetmez. Vizeye başvururken Faroe’ye de gideceğinizi söyleyin.', 'en': 'A Schengen visa is not enough unless it says it is also valid for the Faroe Islands. When you apply, say that you will visit the Faroes too.'},
                    ot={'tr': 'Danimarka’nın ya da başka bir Schengen ülkesinin verdiği oturum kartıyla ayrı vize gerekmez. Kartın aslı ve pasaport yanınızda olmalı. Uzun süreli (D) vize yetmez.', 'en': 'With a residence card issued by Denmark or another Schengen country you do not need a separate visa. Carry the physical card and your passport. A long-stay (D) visa is not enough.'},
                    k=('Danish Immigration Service (nyidanmark.dk)', 'https://nyidanmark.dk/en-GB/News-Front-Page/2026/03/New-access-to-entry-to-the-Faroe-Islands-and-Greenland-for-third-country-nationals')),
         'IM': dict(o=ETA, k=('Visit Isle of Man', 'https://www.visitisleofman.com/traveltrade/news/read/2026/04/isle-of-man-electronic-travel-authorisation-eta-scheme-b470')),
         'JE': dict(o=ETA, x={'tr': 'Birleşik Krallık, Guernsey ya da Man Adası’nın verdiği geçerli vize Jersey’de de geçer.', 'en': 'A valid visa issued by the United Kingdom, Guernsey or the Isle of Man is accepted in Jersey too.'}, k=('Government of Jersey', 'https://www.gov.je/Travel/InformationAdvice/Visitors/Pages/GetETA.aspx')),
         'GG': dict(o=ETA, x={'tr': 'Geçerli Birleşik Krallık ziyaretçi vizesi Guernsey’de de geçer, ayrı vize gerekmez.', 'en': 'A valid UK visitor visa is accepted in Guernsey too; you do not need a separate one.'}, k=('States of Guernsey', 'https://www.gov.gg/ETA_introduction_2026'))}
def giris(l):
    return {c: {**{a: iki(l, g[a]) for a in ('t', 'x', 'o', 'ot') if a in g}, 'k': [*g['k'], '2026-12-25']} for c, g in GIRIS.items()}

def ulke(l, c):
    o = dict(pr=PARA.get(c, 'EUR')); f = f'veri/ulke-rehber/{c}.json'
    if c in ACIL: n, a, b = ACIL[c]; o['ac'] = [[x, iki(l, y)] for x, y in n]; o['ak'] = [a, b, '2026-12-25']
    if os.path.exists(f'{R}/{f}'):
        a = oku(f).get('acil') or {}
        if a.get('numaralar'): o['ac'] = [[n['no'], iki(l, n['metin'])] for n in a['numaralar']]; o['ak'] = kk(l, a['kaynak'], a['kontrol'])
    if c in VN:
        v = VN[c]; o['vin'] = dict(b=v['birim'], u=v['urun'], al=v['al'], k=[re.sub(r'^https?://(www\.)?', '', v['kaynak'][0]).split('/')[0], v['kaynak'][0], VNK], **{})
        o['vin'].update(VIN_EK.get(c, {}))
    f = f'veri/yol/{c}.json'
    ik = {}  # ikinci kez doğrulanamayan bilgi: yazılmaz, sayfada "kaydımız yok" ve resmî bağlantı çıkar (veri/yol/ikinci-okuma.json)
    if os.path.exists(f'{R}/{f}'):
        d = oku(f)
        for a in IKINCI['ulke'].get(c, []):
            if a.startswith('tuzak/'):
                z = [x for x in d['tuzak'] if x['id'] == a[6:]]; assert z, (c, a); d['tuzak'].remove(z[0])
                k = [z[0]['kaynak']['ad'], z[0]['kaynak']['url']]
                if k not in ik.setdefault('tz', []): ik['tz'].append(k)
            else: x = d.pop(a); ik[{'ucret': 'uc', 'alkol': 'al', 'kis': 'ks'}[a]] = [x['kaynak']['ad'], x['kaynak']['url']]
        G = d['kontrol']; t = lambda x: iki(l, x) if x else None
        h = d.get('hiz')
        if h:
            s = lambda a: [a.get(k) for k in ('sehir', 'kirsal', 'ekspres', 'otoyol')] if a else None
            o['hz'] = {k: v for k, v in dict(a=s(h.get('araba')), m=s(h.get('moto')), tav=h.get('otoyol_tavsiye'), mil=1 if h.get('birim') == 'mph' else None, n=t(h.get('not')), k=kk(l, h['kaynak'], G)).items() if v}
        x = d.get('ucret')
        if x: o['uc'] = dict(tip=x['tip'], t=t(x['metin']), k=kk(l, x['kaynak'], x.get('kontrol', G)), **({'m': t(x['moto'])} if isinstance(x.get('moto'), dict) else {}))
        for g in d.get('gecis', []):
            z = dict(ad=t(g['ad']), a=g['arac'].get('araba'), m=g['arac'].get('moto'), b=g['birim'], k=kk(l, g['kaynak'], g['kontrol']), **{k: g[k] for k in ('bas', 'bit') if g.get(k)})
            y = YER.get(f"{c}/{g['id']}") or YER.get(f"{c}/{g['id']}".removesuffix('-2027')) or (dict(p=[[g['konum'][1], g['konum'][0]]]) if g.get('konum') else None)
            if y and g['id'] not in KAPI_UC: o.setdefault('gc', []).append({**z, **y, 'id': f"{c}/{g['id']}"})
            elif g['id'] not in KAPI_UC and l == 'tr': print('yeri bilinmeyen ücretli kesim, sayfada gösterilmiyor:', c, g['id'])
        sira = list(YER); o.get('gc', []).sort(key=lambda z: sira.index(z['id']) if z['id'] in sira else 99)
        for z in o.get('gc', []): del z['id']
        x = d.get('malzeme')
        if x:
            o['mz'] = {k: [m['id'] for m in x[y] if m.get('zorunlu')] for k, y in (('a', 'araba'), ('m', 'moto')) if x.get(y)}; o['mz'].setdefault('a', [])
            if x.get('metin'): o['mz']['t'] = t(x['metin'])
            if x.get('metin_moto'): o['mz']['tm'] = t(x['metin_moto'])
            o['mzk'] = kk(l, x['kaynak'], x.get('kontrol', G))
            for m in (x.get('araba') or []) + (x.get('moto') or []): assert m['id'] in T['tr']['u']['mzl'], (c, m['id'])
        x = d.get('alkol')
        if x and (x.get('genel') is not None or x.get('eyalete_gore')): o['al'] = {k: v for k, v in dict(b=x['birim'], g=x.get('genel'), y=x.get('yeni'), m=x.get('moto'), t=t(x.get('metin')), k=kk(l, x['kaynak'], x.get('kontrol', G))).items() if v is not None}
        for a, b in (('kis', 'ks'), ('bolge', 'bo')):
            if d.get(a) and d[a].get('metin'): o[b] = dict(t=t(d[a]['metin']), k=kk(l, d[a]['kaynak'], d[a].get('kontrol', G)))
        o['tz'] = [{k: v for k, v in dict(i=x['id'], s=t(x.get('sehir')), t=t(x['metin']), c=t(x.get('ceza')) if isinstance(x.get('ceza'), dict) else x.get('ceza'), al=x.get('al'), bas=x.get('bas'), bit=x.get('bit'), k=kk(l, x['kaynak'], x.get('kontrol', G))).items() if v} for x in d.get('tuzak', [])]
    if c == 'TR' and 'uc' not in o: o['uc'] = dict(tip='karma', t=K['metin'][l]['hgs'][1], k=kkm(l, 'hgs'))
    if c in BILINMEZ and 'uc' in o and o['uc']['tip'] != 'yok': o['uc']['b'] = 1
    x = B['ulkeler'].get(c)
    if x:
        gizli = IKINCI['belge'].get(c, [])
        def z(*ad):
            r = []
            for a in ad:
                for i, y in enumerate(x[a] if isinstance(x.get(a), list) else [x[a]] if a in x else []):
                    r.append({k: v for k, v in dict(t=EY.U[l]['ey_yok'] if a in gizli or f'{a}/{i}' in gizli else iki(l, y), k=kk(l, y['kaynak'], y['kontrol']), el=y.get('ehliyet'), pl=y.get('plaka'), kp=y.get('kart_plaka'), ed=1 if a in ('ehliyet', 'idp') and re.search(r'AEA dışı|AB/EFTA dışı|Cenevre ya da Viyana Sözleşmesi ülkelerinin', y['tr']) else None).items() if v})
            return r
        o['bl'] = {k: v for k, v in dict(ruh=z('ruhsat'), sig=z('sigorta', 'sinir_sigorta'), ehl=z('ehliyet', 'idp'), vek=z('vekalet', 'kiralik'), dig=z('gecici_ithal', 'ek')).items() if v}
        yy = [y for i, y in enumerate(x.get('yol_yardim', [])) if f'yol_yardim/{i}' not in gizli]
        if yy: o['yy'] = [[y['no'], iki(l, y['ad'])] for y in yy]
        elif x.get('yol_yardim'): y = x['yol_yardim'][0]['kaynak']; ik['yy'] = [y['ad'], y['url']]
    if ik: o['ik'] = ik
    return o

KAPI = [dict(id='ipsala', u=['TR', 'GR'], x=26.31, y=40.94, ad='İpsala – Kipoi'), dict(id='pazarkule', u=['TR', 'GR'], x=26.49, y=41.65, ad='Pazarkule – Kastanies'), dict(id='kapikule', u=['TR', 'BG'], x=26.35, y=41.72, ad='Kapıkule – Kapitan Andreevo'),
        dict(id='hamzabeyli', u=['TR', 'BG'], x=26.6, y=41.96, ad='Hamzabeyli – Lesovo'), dict(id='derekoy', u=['TR', 'BG'], x=27.42, y=41.96, ad='Dereköy – Malko Tarnovo'), dict(id='vidin', kop='vidin-calafat', u=['BG', 'RO'], x=22.95, y=43.99, ad='Vidin – Calafat'), dict(id='ruse', kop='ruse-giurgiu', u=['BG', 'RO'], x=25.96, y=43.89, ad='Ruse – Giurgiu'),
        dict(id='oresund', u=['DK', 'SE'], x=12.85, y=55.57, ad='Øresund')]
# Giurgiu → Rusçuk yönü 1 Ekim 2026'dan beri ücretsiz (veri/yol/RO.json); Øresund ücreti DK.json'daki kayıttan
BEDAVA = {('ruse-giurgiu', 'RO')}
IPSALA = {'tr': 'İpsala tarafı 24 saat hizmet verir; hem otomobil hem otobüs geçer.', 'en': 'The Ipsala side works 24 hours a day and handles both cars and buses.'}
assert IPSALA['tr'] in KGI['ipsala']['aciklama']['tr'], 'İpsala kaydı değişti'
HARC27 = {'tr': "Türkiye'den çıkarken yurt dışı çıkış harcı ödenir. Tutar 1 Ocak'ta yenilenir; güncel tutarı ödeme ekranında görün.", 'en': 'An exit fee is paid when leaving Türkiye. The amount is revised on 1 January; check the current amount on the payment screen.'}
HARC27B = {'tr': 'Yurt dışı çıkış harcı', 'en': 'Türkiye exit fee'}
def kapi(l):
    r = []
    for q in KAPI:
        o = dict(q); o.pop('id')
        if q['id'] == 'ipsala': o['t'] = iki(l, IPSALA); o['k'] = kk(l, KGI['ipsala']['kaynak'], KGI['ipsala']['kontrol'])
        if q['id'] == 'oresund': o['uc'] = [dict(ad=iki(l, g['ad']), a=g['arac']['araba'], m=g['arac']['moto'], b=g['birim'], bas=g['bas'], bit=g['bit'], k=kk(l, g['kaynak'], g['kontrol'])) for g in oku('veri/yol/DK.json')['gecis'] if g['id'].startswith('oresund')]
        if q.get('kop'):
            for c in ('BG', 'RO'):
                for g in oku(f'veri/yol/{c}.json').get('gecis', []):
                    if g['id'] == q['kop']: o.setdefault('uc', []).append(dict(ad=iki(l, g['ad']), a=g['arac'].get('araba'), m=g['arac'].get('moto'), b=g['birim'], bas0=c, k=kk(l, g['kaynak'], g['kontrol'])))
                if (q['kop'], c) in BEDAVA: o.setdefault('uc', []).append(dict(ad=o['ad'], a=0, m=0, b='EUR', bas0=c, k=kk(l, oku('veri/yol/RO.json')['ucret']['kaynak'], oku('veri/yol/RO.json')['kontrol'])))
            o.pop('kop')
        r.append(o)
    r.extend({k: v for k, v in q.items() if k != 'id'} for q in oku('kaynak/yol/kapilar-na.json')['kapi'])  # ABD–Kanada ve ABD–Meksika kapılarının adları
    return r

# yol durakları: hangi 1 derecelik karelerin dosyası var (kaynak/yol/durak/bagla.py yazar). İki bölgenin kareleri çakışmaz, liste tektir
BOLGE = [('', 'veri/yol/ag.json'), ('na/', 'veri/yol/na/ag.json')]
DURAK, DURAKO = [], []  # o: Overture kayıtları (overture-bagla.py)
for k, _ in BOLGE:
    f = f'veri/yol/{k}durak/liste.json'
    if os.path.exists(f'{R}/{f}'): x = oku(f); DURAK += x['d']; DURAKO += x['o']
def durak_yok():
    """durak.js durakYan'ın isteyebileceği yol dosyalarından var olmayanlar: telefonda boşuna istenmez"""
    yok = set()
    for b, ag in BOLGE:
        f = f'veri/yol/{b}durak/liste.json'
        if not os.path.exists(f'{R}/{f}'): continue
        i = {k for a, c in (map(int, d.split('_')) for d in oku(f)['d']) for k in (f'y-{a//2*2}_{c//2*2}', f'n-a{a//2*2}_{c//2*2}')} | {'n-' + k for k in oku(ag)['kr']['l'].split()}
        yok |= {k for k in i if not os.path.exists(f'{R}/veri/yol/{b}durak/{k}.json')}
    return sorted(yok)
def sehir_na():
    """Kuzey Amerika şehirleri ağ inmeden aranabilsin: [ülke sırası, boylam×100, enlem×100, büyüklük, 11 dilde ad, İngilizce ad, eyalet/il]. Eyalet aynı adlı şehirleri ayırır (kaynak/yol/yan/na_il.py)"""
    d = NA['d']; il = oku('kaynak/yol/na-il.json')
    # Natural Earth'te yanlış ad taşıyan şehirler (Mazatlán yerine "Juarez", Sonora'daki Mazatán'a "Mazatlán", Celaya'ya "Guanajuato"…): aranan şehrin yerine başkası çıkmasın
    DOGRU = {'-10642,2322': 'Mazatlán', '-11014,2901': 'Mazatán', '-10080,2053': 'Celaya', '-9787,2230': 'Tampico', '-9807,2292': 'Aldama', '-7967,4751': 'New Liskeard', '-8194,4597': 'Little Current', '-8695,4972': 'Geraldton'}
    dil = {'Mazatán': ['Масатан', 'مازاتان', '马萨坦', 'マサタン']}
    def adi(s):
        a = DOGRU.get(f"{d[2*s[1]]},{d[2*s[1]+1]}")
        return ([a]*7 + dil.get(a, s[3][7:]), a) if a else (s[3], s[4])
    json.dump(dict(u=NA['u'], s=[[s[0], d[2*s[1]], d[2*s[1]+1], s[2], *adi(s), il[f"{d[2*s[1]]},{d[2*s[1]+1]}"]] for s in NA['s']]), open(f'{R}/veri/yol/na/sehir.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
sehir_na()
def vize():
    """Pasaport → ağdaki ülkelerin vize durumu; biçim vize-harita.json ile aynı."""
    r = {}
    for p, s in VH['p'].items():
        o = ' '.join(t for t in s.split(' ') if re.match(r'(KKTC|[A-Z]{2})', t) and re.match(r'(KKTC|[A-Z]{2})', t)[1] in AG)
        # Man, Jersey ve Guernsey Birleşik Krallık'ın listesini uygular; Faroe'de Danimarka'nın vizesiz uyrukları geçerli, süre yazılmaz (Schengen'in 90 gününden ayrı sayılır)
        for t in s.split(' '):
            m = re.match(r'(GB|DK)([a-z])', t)
            if m: o += ''.join(f' {c}{m[2] if m[1] == "DK" else t[2:]}' for c in (['FO'] if m[1] == 'DK' else ['IM', 'JE', 'GG']))
        if p in ('GB', 'DK'): o += ' FOs' if p == 'DK' else ' IMs JEs GGs'
        if o: r[p] = o.strip().replace('|', '')
    return r

# Karadağ Vize Rejimi Yönetmeliği (Resmî Gazete 158/2026), madde 5; gov.me "Visas" sayfası (25.12.2026'da okundu)
VN_ME = {'tr': 'Geçerli Schengen vizesi ya da ABD, Birleşik Krallık, Kanada, Avustralya, Japonya, Yeni Zelanda veya İrlanda vizesi olanlar vizesiz girip en çok 30 gün kalabilir. Bu ülkelerden birinin oturma izni de geçerlidir. Vize ya da izin daha erken bitiyorsa o gün çıkmak gerekir.',
         'en': 'Holders of a valid Schengen visa or a valid visa of the United States, the United Kingdom, Canada, Australia, Japan, New Zealand or Ireland can enter without a Montenegrin visa and stay up to 30 days. A residence permit of one of these countries is accepted too. If the visa or permit expires earlier, you must leave by that day.'}
def kaynaklar(l, o):
    """Verideki bütün [ad, adres, gün] kaynaklarının adını l diline çevirir (kaynak/yol/kaynak-adi.json)."""
    if isinstance(o, dict): return {k: kaynaklar(l, v) for k, v in o.items()}
    if not isinstance(o, (list, tuple)): return o
    if len(o) > 1 and isinstance(o[0], str) and isinstance(o[1], str) and o[1].startswith('http'): return [kad(l, o[0]), *o[1:]]
    return [kaynaklar(l, v) for v in o]
# sayfanın çalışırken okuduğu dosyalardaki adlar (yakıt fiyatı, kur, yol çalışması): dilde farklı yazılanlar V.kn ile gider
def anlik():
    Y = oku('veri/araclar/yol-yakit.json'); r = {Y['kaynak']['ad'], Y['kur']['kaynak']['ad'], *(u['kaynak']['ad'] for u in Y['ulkeler'].values() if 'kaynak' in u), *re.findall(r'"[A-Z]{2}": \["([^"]+)", "http', open(os.path.dirname(os.path.abspath(__file__)) + '/../yol/calisma-guncelle.py', encoding='utf-8').read())}
    return sorted(r)
ANLIK = anlik()
# kaynak listesindeki vize haritası bağlantısının adı (vize sonucunu söylemez)
VH_AD = dict(tr='vize haritası', en='visa map', de='Visumkarte', fr='carte des visas', nl='visumkaart', es='mapa de visados', it='mappa dei visti', ru='карта виз', ar='خريطة التأشيرات', zh='签证地图', ja='ビザマップ')
for l in D11:
    vn = {}
    for c in ('AL', 'MK', 'ME', 'BA', 'XK', 'MD', 'TR', 'GB', 'IE'):
        n = oku(f'veri/rotalar/{c}.json').get('not_genel')
        if n and c in ('AL', 'MK'): vn[c] = n[l]
    vn['ME'] = iki(l, VN_ME)
    ek = [kontrol(l, 'harc', pas=['TR'], cik='TR', t1='2026-12-31'), dict(id='harc', b=iki(l, HARC27B), t=e(iki(l, HARC27)), k=kkm(l, 'harc'), pas=['TR'], cik='TR', t0='2027-01-01'), kontrol(l, 'nakit', cik='TR'), kontrol(l, 'hgs', plD=['TR'], var='TR'), kontrol(l, 'yesil-yab', plD=['TR'], gir='TR'), kontrol(l, 'pas-yab', pasD=['TR', 'KKTC'], gir='TR')]
    x = KGI['dd-arac-belge']; ek.append(dict(id='tr-gr', b=x['ad'] if l == 'tr' else iki(l, {'tr': x['ad'], 'en': x['ad_en']}), t=e(iki(l, x['aciklama'])), k=kk(l, x['kaynak'], x['kontrol']), pl=['TR'], gir='GR'))
    V = dict(gun=BUGUN, p=vize(), pl=sorted(VH['p']), vn=vn, gv=giris(l), kg=kara(l), ek=ek, kapi=kapi(l), kv=['VeroTrip: ' + VH_AD[l], f'https://verotrip.com/{l}/visa-free-map/', VH['son_kontrol']],
             gr=dict(s=B['plaka_grup']['serbest'], k=B['plaka_grup']['kartli'], ky=kk(l, B['plaka_grup']['kaynak'], B['plaka_grup']['kontrol']), eh=iki(l, B['ortak']['ehliyet']), ek=kk(l, B['ortak']['ehliyet']['kaynak'], B['ortak']['ehliyet']['kontrol'])),
             u={c: ulke(l, c) for c in AG},
             dk=dict(k=DURAK, o=DURAKO, yok=durak_yok(), m={k: v['url'] for k, v in oku('kaynak/yol/durak/marka.json')['liste'].items() if v.get('url')}, mu={k: v['ul'] for k, v in oku('kaynak/yol/durak/marka.json')['liste'].items() if v.get('ul')}, sol=['GB', 'IE', 'MT', 'CY', 'IM', 'JE', 'GG']),
             cl=sorted({f[:-5] for f in os.listdir(f'{R}/veri/yol/calisma') if f.endswith('.json')} | {'AT', 'LV', 'SE', 'SI'}))  # resmî yol çalışması listesi olan ülkeler (calisma-guncelle.py); AT, LV, SE, SI anahtarlıdır, dosyaları yayında yazılır
    kv = V.pop('kv'); V = {**kaynaklar(l, V), 'kv': kv, 'kn': {a: kad(l, a) for a in ANLIK if kad(l, a) != a}}
    json.dump(V, open(f'{R}/veri/yol/v-{l}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    if l == 'tr': print('v-tr.json', os.path.getsize(f'{R}/veri/yol/v-{l}.json') // 1024, 'KB')

EY.yaz(R, D11)

Y = f'{os.path.dirname(os.path.abspath(__file__))}/../yol/'
JS = open(Y + 'rota.js', encoding='utf-8').read() + open(Y + 'sayfa.js', encoding='utf-8').read(); CSS2 = open(Y + 'sayfa.css', encoding='utf-8').read()
JS = JS.replace('__GRUP__', open(Y + 'grup.js', encoding='utf-8').read()).replace('__UYARI__', open(Y + 'uyari.js', encoding='utf-8').read() if UYR else '').replace('__CALISMA__', open(Y + 'calisma.js', encoding='utf-8').read()).replace('__HARITA__', open(Y + 'harita.js', encoding='utf-8').read()).replace('__DURAK__', open(Y + 'durak.js', encoding='utf-8').read() + open(Y + 'canli.js', encoding='utf-8').read()).replace('__SOKAK__', open(Y + 'sokak.js', encoding='utf-8').read()).replace('__TRAFIK__', open(Y + 'trafik.js', encoding='utf-8').read() if TRF else '').replace('__SURUS__', open(Y + 'surus.js', encoding='utf-8').read())
JS = re.sub(r'^\s*//.*\n', '', JS, flags=re.M)
KPI = json.dumps({k: v for k, v in oku('kaynak/yol/kapilar.json').items() if k != '_not'}, ensure_ascii=False, separators=(',', ':'))
for i, l in enumerate(D11):
    t = T[l]; f = t['f']; j = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    b = JS.replace('__SRV__', j(SRV)).replace('__UYR__', j(UYR)).replace('__SOK__', j(SOK)).replace('__TRF__', j(TRF)).replace('__NAS__', j(NAS)).replace('__KRT__', j(KRT)).replace('__ROTA__', j(ROTA)).replace('__SURE__', j(SURE)).replace('__KAPI__', KPI).replace('__UI__', j({**t['u'], 'nrd': f['a'], 'nry': f['b']})).replace('__LG__', j(LOC[l])).replace('__L__', j(l)).replace('__KK__', j(KKTC[l])).replace('__DI__', str(D11.index(l))).replace('__SOZ__', j({'u': {c: s.split() for c, s in DILI.items()}, 'd': CUMLE}))
    izin = '' if not SOK else (lambda q: f'<div id="ym-sk"><p class="ym-skl"><span id="ym-ska" hidden>{e(q["s_ac2"])} <button type="button" id="ym-skac">{e(q["s_ac"])}</button></span><span id="ym-skk">{e(q["s_acik"])} <button type="button" id="ym-skkap">{e(q["s_kap"])}</button></span> <button type="button" id="ym-skko" aria-expanded="false" aria-controls="ym-skm">{e(q["s_kos"])}</button></p><div id="ym-skm" hidden><p>{e(q["s_kos1"])}</p><ul>{"".join(f"<li>{e(m)}</li>" for m in q["s_kos2"])}</ul><p><a href="/{l}/gizlilik/">{e(q["s_giz"])}</a></p></div><p id="ym-skh" class="kotu" role="status"></p></div>')(SM.U[l])
    grs = '' if not SRV else f'<div class="ym-sek"><a href="#ym" aria-current="true">{e(t["rota"])}</a><button type="button" id="ym-grup">{e(t["u"]["g_bas"])}</button></div><p id="ym-gs" role="status"></p>\n'
    sehir = lambda k, ad: f'<div class="ym-s"><label for="ym-{k}">{e(ad)}</label><input id="ym-{k}" type="text" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="ym-{k}-l" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="{e(f["ip"])}"><ul id="ym-{k}-l" role="listbox" aria-label="{e(ad)}" hidden></ul></div>'
    govde = f'''{CSS}<style>{CSS2}</style><script>if(/^#g=/.test(location.hash)){{window.vtDavet=location.hash;history.replaceState(null,"",location.pathname+location.search)}}</script><p class="arac-lede">{e(t["lede"])}</p>
<div id="ym-devam" hidden><button type="button" class="ana"></button></div>
{grs}<form id="ym" class="arac-kutu" novalidate>{sehir("a", f["a"])}<button type="button" id="ym-konum"><span aria-hidden="true">◎</span> {e(KM.U[l]["su_konumum"])}</button><p id="ym-kh" class="not" role="status"></p><button type="button" id="ym-ters" aria-label="{e(f["ters"])}" title="{e(f["ters"])}">⇅</button>{sehir("b", f["b"])}<p id="ym-son" class="not" hidden>{e(f["son"])}</p>{izin}
<div><label for="ym-pas">{e(f["pas"])}</label><select id="ym-pas"></select></div>
<div><span class="ym-et" id="ym-ar">{e(f["arac"])}</span><div class="ym-iki" role="group" aria-labelledby="ym-ar"><button type="button" data-arac="a" aria-pressed="true">{e(f["oto"])}</button><button type="button" data-arac="m" aria-pressed="false">{e(f["mot"])}</button></div></div>
<div><label for="ym-tar">{e(f["tar"])}</label><input type="date" id="ym-tar" aria-describedby="ym-tarh"><p id="ym-tarh" class="kotu" role="alert"></p></div>
<details><summary>{e(f["fazla"])}</summary><div><label for="ym-pl">{e(f["pl"])}</label><select id="ym-pl"></select></div><div><label for="ym-eh">{e(f["eh"])}</label><select id="ym-eh"></select></div><label id="ym-ok" class="ym-kt"><input type="checkbox" id="ym-otur"> {e(f["otur"])}</label></details>
<button type="submit" id="ym-git" class="ana" disabled>{e(f["git"])}</button><p id="ym-durum" class="kotu" role="alert"></p><p id="ym-yuk" class="not" role="status">{e(f["yuk"])}</p><noscript><p class="kotu">{e(f["betik"])}</p></noscript><p class="not">{e(f["giz"])} {e(f["hrt"])}</p></form>
<section id="ym-sinir" hidden><h2>{e(t["liste"]["b"])}</h2><p>{e(t["liste"]["t"])}</p><button type="button" id="ym-sb" class="ana">{e(t["u"]["k_gos"])}</button><p id="ym-sd" role="status" tabindex="-1"></p><ul id="ym-sl"></ul></section>
{sss_html(t["sssb"], t["sss"], KAYNAK_AD[l])}
<dialog id="yd" aria-labelledby="y-bas"><div id="y-kay"><header class="y-top"><button type="button" class="y-x" id="y-geri" data-a="cik" aria-label="{e(t["u"]["geri"])}">×</button><div><strong id="y-bas" class="y-h1"></strong><small id="y-alt"></small></div><button type="button" id="y-acil" data-a="acil">{e(t["u"]["acil"])}</button></header><div id="y-m"></div></div></dialog>
<script>{b}</script>'''
    sayfa(R, l, SLUG, t, govde, [faq_ld(t['sss'])])
    if SRV:  # CSP: sunucu adresi yalnız bu sayfada açılır, sitenin geri kalanı ona istek gönderemez. Konum görünen bu sayfada Google Analytics hiç yüklenmez
        yer = f'{R}/{l}/{SLUG}/index.html'; h = open(yer, encoding='utf-8').read(); assert h.count("connect-src 'self' ") == 1, yer
        h = h.replace("connect-src 'self' ", f"connect-src 'self' {SRV} ").replace('https://tile.openstreetmap.org', SRV); c = re.search(r'<meta http-equiv="Content-Security-Policy"[^>]*>', h)[0]
        h = h.replace(c, re.sub(r' https://(www\.googletagmanager|\*\.google-analytics|\*\.analytics\.google|\*\.googletagmanager)\.com', '', c) + '<script>window.vtAnaliz0=1</script>'); assert 'google' not in h[:h.index('window.vtAnaliz0')], yer
        open(yer, 'w', encoding='utf-8').write(h)
sitemap(R, SLUG)
print('road-trip: 11 dil')
