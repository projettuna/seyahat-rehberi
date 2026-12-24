# Hukuk departmanı: gizlilik (KVKK/GDPR aydınlatma) ve kullanım koşulları metinleri, TR + EN.
# Diğer diller ceviri_*.py dosyalarında. Çıktı: ../metinler.json (yap.py birleştirir).
# Hukuki dayanaklar (29.11.2026 resmi metinden okundu):
#  - 6698 KVKK md. 5, 9 (7499 s. K. ile değişik, 2/3/2024), 10, 11, 13 (mevzuat.gov.tr)
#  - VERBİS istisnası: Kurul 2018/87, 2023/1154, 2025/1572, 2025/2393 (kvkk.gov.tr/Icerik/7646, /8577)
#  - 5651 md. 3-4 ve İnternet Ortamında Yapılan Yayınların Düzenlenmesine Dair Usul ve Esaslar Hk. Yön. md. 5
#  - Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği değişikliği RG 01.07.2026/33297, yürürlük 01.08.2026 (md. 23/A)
TR = {
 "nav": {"gizlilik": "Gizlilik ve KVKK", "kosullar": "Kullanım koşulları", "cerez": "Çerezler"},
 "guncel": "Son güncelleme",
 "ceviri_notu": "",
 "gizlilik": {
  "baslik": "Gizlilik ve kişisel verilerin korunması (KVKK aydınlatma metni)",
  "desc": "VeroTrip hangi kişisel verileri, hangi amaçla ve hangi hukuki sebeple işler; verilerin kimlere aktarıldığı ve KVKK ile GDPR kapsamındaki haklarınız.",
  "bolumler": [
   ["Veri sorumlusu", [
    "Veri sorumlusu Tuna Coşkun'dur (VeroTrip, verotrip.com). İletişim: iletisim@verotrip.com.",
    "Bu metin 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) md. 10 ve AB Genel Veri Koruma Tüzüğü (GDPR) md. 13 kapsamında hazırlanmıştır."]],
   ["Kısaca", [
    "Siteyi kullanmak için hesap açmanız, adınızı veya e-postanızı vermeniz gerekmez. İzniniz olmadan ölçüm çerezi kullanmayız, reklam çerezi hiç kullanmayız ve verilerinizi satmayız."]],
   ["1. Siteyi ziyaret ettiğinizde (barındırma kayıtları)", [
    "Site GitHub Pages (GitHub, Inc., ABD) üzerinde yayınlanır. Bir sayfayı açtığınızda tarayıcınız, her web sitesinde olduğu gibi, IP adresinizi, istenen sayfa adresini, tarayıcı ve cihaz bilgisini ve zamanı GitHub sunucularına iletir. GitHub bu kayıtları güvenlik ve hizmetin işletilmesi için tutar; VeroTrip bu kayıtlara erişmez.",
    "Amaç: sitenin güvenli ve kesintisiz sunulması. Hukuki sebep: meşru menfaat (KVKK md. 5/2-f, GDPR md. 6/1-f). Toplama yöntemi: otomatik, elektronik."]],
   ["2. Ziyaret istatistikleri (yalnızca izin verirseniz)", [
    "Çerez penceresinde \"Kabul et\"i seçerseniz Google Analytics 4 yüklenir; ziyaret ettiğiniz sayfaları, yaklaşık konumunuzu (ülke/şehir), cihaz ve tarayıcı türünü ve sitede geçirdiğiniz süreyi ölçer. Veriler hangi bilgilerin işe yaradığını görmek için toplu istatistik olarak kullanılır; reklam, profil çıkarma veya satış için kullanılmaz. Google Analytics'te olay verileri en fazla 14 ay saklanır.",
    "Hukuki sebep: açık rızanız (KVKK md. 5/1, GDPR md. 6/1-a). \"Reddet\"i seçerseniz Google Analytics hiç yüklenmez ve site aynı şekilde çalışır. Rızanızı her sayfadaki \"Çerez tercihleri\" düğmesiyle geri alabilirsiniz. Ayrıntılar çerez politikasındadır."]],
   ["3. Yalnızca cihazınızda kalan bilgiler", [
    "Dil, tema ve çerez tercihiniz tarayıcınızın yerel deposunda tutulur. \"Seyahatim\" özelliğine girdiğiniz seyahatler, kontrol listesi işaretleri ve izin kayıtları yalnızca cihazınızda (IndexedDB) saklanır; sunucumuza gönderilmez. Konum izni verirseniz konumunuz cihazınızda yalnızca bulunduğunuz ülkeyi bulmak için kullanılır ve kaydedilmez. Bu bilgileri tarayıcı verilerini silerek ya da \"Seyahatim\"deki silme düğmesiyle istediğiniz an silebilirsiniz."]],
   ["4. Bize e-posta yazdığınızda", [
    "iletisim@verotrip.com adresine yazdığınızda e-posta adresiniz, adınız (yazdıysanız) ve mesajınızın içeriği işlenir. Gelen e-postalar ImprovMX hizmeti üzerinden Google'ın Gmail hizmetindeki kutumuza iletilir.",
    "Amaç: sorunuzu yanıtlamak ve talebinizi yerine getirmek. Hukuki sebep: talebinizin yerine getirilmesi için gerekli olması ve meşru menfaat (KVKK md. 5/2-c ve f, GDPR md. 6/1-b ve f). Yazışmalar, talep sonuçlandıktan sonra en fazla 2 yıl saklanır ve sonra silinir; bir hukuki uyuşmazlık varsa ilgili zamanaşımı süresince saklanabilir."]],
   ["5. Instagram ve diğer dış hizmetler", [
    "@verotrip.official Instagram hesabımızla etkileşime geçerseniz (takip, yorum, mesaj) verileriniz Meta Platforms Ireland Ltd. tarafından kendi gizlilik politikasına göre işlenir; biz yalnızca herkese açık profilinizi ve bize yazdıklarınızı görürüz.",
    "Sitede resmî kurumlara ve firmalara bağlantılar vardır. Bir bağlantıya tıkladığınızda o sitenin kendi gizlilik kuralları geçerlidir. Bir ortaklık (affiliate) bağlantısına tıklarsanız iş ortağı, yönlendirmenin bizden geldiğini kendi sitesinde tanıyabilir; ortakların izleme kodlarını izniniz olmadan kendi sitemize koymayız."]],
   ["6. Verilerin aktarıldığı kişiler ve yurt dışına aktarım", [
    "Yukarıdaki hizmet sağlayıcıların (GitHub, Google, ImprovMX, Web3Forms, OpenStreetMap Foundation, Meta) sunucuları yurt dışında, çoğunlukla ABD'dedir. Kişisel verilerinizi bunlar dışında kimseyle paylaşmayız; kanunen yetkili kamu kurumları usulüne uygun talep ederse yasal yükümlülük gereği paylaşabiliriz.",
    "Türkiye için bu ülkelerle ilgili bir yeterlilik kararı bulunmaması durumunda verileriniz Türkiye'deki kadar korunmayabilir, o ülkelerin yetkili makamları verilere erişebilir ve haklarınızı orada kullanmanız zorlaşabilir. İstatistik ölçümü için yapılan aktarım, bu riskler hakkında bilgilendirildikten sonra verdiğiniz açık rızaya dayanır (KVKK md. 9/6-a). AB/AEA'dan yapılan aktarımlarda sağlayıcıların kendi aktarım güvenceleri (AB standart sözleşme maddeleri, AB-ABD Veri Gizliliği Çerçevesi gibi) uygulanır."]],
   ["7. Haklarınız", [
    "KVKK md. 11 uyarınca; kişisel verinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi isteme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK md. 7'deki şartlarla silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuca itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini isteme haklarına sahipsiniz.",
    "AB'deyseniz GDPR md. 15-22 kapsamında erişim, düzeltme, silme, işlemeyi kısıtlama, veri taşınabilirliği ve itiraz haklarınız ile rızanızı her zaman geri alma hakkınız vardır.",
    "Başvurunuzu iletisim@verotrip.com adresine yazabilirsiniz; kimliğinizi doğrulamak için ek bilgi isteyebiliriz. Başvurunuz en geç 30 gün içinde ücretsiz sonuçlandırılır (KVKK md. 13). Yanıtımızı yeterli bulmazsanız Kişisel Verileri Koruma Kurulu'na, AB'deyseniz bulunduğunuz ülkenin veri koruma otoritesine şikâyette bulunabilirsiniz."]],
   ["8. Güvenlik, çocuklar ve değişiklikler", [
    "Site yalnızca HTTPS ile sunulur ve sunucuda kişisel veri tutan bir veri tabanımız yoktur. Site çocuklara yönelik değildir ve bilerek çocuklardan kişisel veri toplamayız.",
    "Bu metni hizmetlerimiz değiştikçe güncelleriz; en üstteki tarih son güncellemeyi gösterir. Yeni bir veri işleme (ör. bildirim hizmeti, hesap) başlamadan önce bu metin güncellenir."]]
  ]
 },
 "kosullar": {
  "baslik": "Kullanım koşulları ve sorumluluk reddi",
  "desc": "VeroTrip'in niteliği, bilgilerin doğruluğu ve sınırları, reklam ve ortaklık bağlantıları, fikri haklar ve uygulanacak hukuk.",
  "bolumler": [
   ["1. VeroTrip nedir, ne değildir", [
    "VeroTrip ücretsiz bir seyahat bilgi rehberidir. Hiçbir devlet kurumu, büyükelçilik, konsolosluk veya vize başvuru merkezi adına hareket etmez; onlarla bağlantılı değildir. Vize başvurusu almaz, randevu satmaz veya ayarlamaz, belge düzenlemez, sigorta satmaz ve sigorta aracılığı yapmaz."]],
   ["2. Bilgilerin doğruluğu ve sınırları", [
    "Bilgileri resmî kaynaklardan derleriz ve her bilginin yanında kaynağını ve son kontrol tarihini gösteririz. Ancak kurallar, ücretler ve uygulamalar önceden haber verilmeden değişebilir ve resmî kaynakların kendisi de hatalı ya da eksik olabilir.",
    "Sitedeki bilgiler hukuki, göç, vergi, gümrük veya sağlık danışmanlığı değildir. Bir başvuru yapmadan, bilet almadan veya yola çıkmadan önce bilgiyi bağlantısı verilen resmî kaynaktan kontrol edin. Sınırda ve başvuruda son kararı her zaman yetkili makam verir.",
    "Kanunen sınırlandırılamayan sorumluluklar (kast, ağır ihmal ve tüketicinin kanundan doğan hakları) saklı kalmak üzere, sitedeki bilgilere dayanılarak verilen kararlardan doğan zararlardan VeroTrip sorumlu tutulamaz. Bir hata görürseniz iletisim@verotrip.com adresine yazın; en kısa sürede kontrol edip düzeltiriz."]],
   ["3. \"Bu site resmî mi?\" doğrulayıcısı", [
    "Doğrulayıcı, adresleri resmî kaynaklardan derlediğimiz listeyle karşılaştırır. Listede bulunmayan bir site sahte demek değildir, listede bulunan bir site için de tarayıcınızdaki adresi harfi harfine kontrol edin. Ödeme ve kimlik bilgilerinizi yalnızca resmî kurumun kendi sitesinden ulaştığınız adreslere girin."]],
   ["4. Dış bağlantılar", [
    "Sitede başka sitelere bağlantılar vardır. Bu sitelerin içeriğinden, güvenliğinden ve hizmetlerinden o sitelerin sahipleri sorumludur (5651 sayılı Kanun md. 4/2)."]],
   ["5. Reklam, ortaklık bağlantıları ve ücretli listeler", [
    "VeroTrip bazı sayfalarda reklam ve ortaklık (affiliate) bağlantıları gösterebilir. Böyle bir bağlantı üzerinden alışveriş yaparsanız size ek ücret yansımaz; VeroTrip komisyon alabilir. Reklam, sponsorlu içerik ve ortaklık bağlantıları içeriğin başında, kaydırmaya gerek kalmadan görünecek şekilde \"Reklam\" ifadesiyle işaretlenir.",
    "Resmî bilgiler, güvenlik uyarıları ve doğrulayıcı sonuçları satılmaz ve hiçbir ticari ilişkiden etkilenmez. Karşılaştırmalardaki sıralama ölçütleri sayfada açıklanır; ücret ödeyen firma sıralamada öne alınmaz. Bir firmanın \"belgesi doğrulanmış\" olması yalnızca belgesini resmî kaynaktan kontrol ettiğimiz anlamına gelir; hizmet kalitesine garanti değildir."]],
   ["6. Fikri haklar ve kaynaklar", [
    "VeroTrip adı, logosu, tasarımı ve özgün metinleri VeroTrip'e aittir. Kaynak göstererek ve bağlantı vererek kısa alıntı yapabilirsiniz; içeriğin toplu olarak kopyalanması, otomatik olarak toplanması veya yeniden yayımlanması için önce yazılı izin alın. İstisna: açık veri olarak yayımladığımız ülke rehberi ve vize verileri CC BY 4.0 lisansına tabidir; VeroTrip'i kaynak göstererek izin almadan kopyalayabilir ve yeniden kullanabilirsiniz.",
    "Resmî kurumlardan alınan metin ve veriler, kaynağı ve bağlantısı belirtilerek kullanılır; bu içeriklerin hakları ilgili kurumlara aittir. Avrupa Komisyonu ve Eurostat verileri, Komisyonun yeniden kullanım kurallarına (2011/833/AB) göre kaynak gösterilerek kullanılır. Ülke bayrakları flag-icons projesinden MIT lisansıyla alınmıştır. Kurum logolarını kullanmayız."]],
   ["7. Uygulanacak hukuk ve iletişim", [
    "Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır; tüketicilerin kendi ülkelerindeki zorunlu tüketici koruma kuralları saklıdır. Koşulları güncelleyebiliriz; en üstteki tarih son güncellemeyi gösterir.",
    "İletişim: Tuna Coşkun (VeroTrip) · iletisim@verotrip.com. Kişisel verilerle ilgili ayrıntılar için gizlilik metnine bakın."]]
  ]
 }
}

EN = {
 "nav": {"gizlilik": "Privacy", "kosullar": "Terms of use", "cerez": "Cookies"},
 "guncel": "Last updated",
 "ceviri_notu": "This is a translation for information. If it differs from the Turkish text, the Turkish text prevails.",
 "gizlilik": {
  "baslik": "Privacy and personal data notice",
  "desc": "Which personal data VeroTrip processes, why and on what legal basis, who receives it, and your rights under Turkish data protection law (KVKK) and the GDPR.",
  "bolumler": [
   ["Controller", [
    "The controller is Tuna Coşkun (VeroTrip, verotrip.com). Contact: iletisim@verotrip.com.",
    "This notice is given under Article 10 of Turkish Law No. 6698 on the Protection of Personal Data (KVKK) and Article 13 of the EU General Data Protection Regulation (GDPR)."]],
   ["In short", [
    "You do not need an account, your name or your email to use the site. We do not use analytics cookies without your consent, we use no advertising cookies at all, and we do not sell your data."]],
   ["1. When you visit the site (hosting logs)", [
    "The site is served by GitHub Pages (GitHub, Inc., USA). As with any website, when you open a page your browser sends your IP address, the requested address, browser and device information and the time to GitHub's servers. GitHub keeps these logs for security and to operate the service; VeroTrip has no access to them.",
    "Purpose: delivering the site securely and reliably. Legal basis: legitimate interest (KVKK Art. 5(2)(f), GDPR Art. 6(1)(f)). Collection: automatic, electronic."]],
   ["2. Visit statistics (only with your consent)", [
    "If you choose \"Accept\" in the cookie banner, Google Analytics 4 is loaded. It measures the pages you visit, your approximate location (country/city), device and browser type and time spent on the site. The data is used as aggregate statistics to see which information is useful; it is not used for advertising, profiling or sale. Google Analytics keeps event data for at most 14 months.",
    "Legal basis: your explicit consent (KVKK Art. 5(1), GDPR Art. 6(1)(a)). If you choose \"Reject\", Google Analytics is never loaded and the site works the same. You can withdraw consent at any time with the \"Cookie preferences\" button on every page. See the cookie policy for details."]],
   ["3. Information that stays on your device", [
    "Your language, theme and cookie choice are kept in your browser's local storage. Trips, checklist ticks and consent records you enter in \"My trips\" are stored only on your device (IndexedDB) and are not sent to our server. If you allow location, it is used on your device only to find the country you are in and is not stored. You can delete this information at any time by clearing your browser data or with the delete button in \"My trips\"."]],
   ["4. When you email us", [
    "When you write to iletisim@verotrip.com we process your email address, your name (if given) and the content of your message. Incoming email is forwarded through the ImprovMX service to our mailbox at Google's Gmail.",
    "Purpose: answering your question and handling your request. Legal basis: necessity for handling your request and legitimate interest (KVKK Art. 5(2)(c) and (f), GDPR Art. 6(1)(b) and (f)). Correspondence is kept for at most 2 years after the request is closed and then deleted; if there is a legal dispute it may be kept for the relevant limitation period."]],
   ["5. Instagram and other external services", [
    "If you interact with our Instagram account @verotrip.official (follow, comment, message), your data is processed by Meta Platforms Ireland Ltd. under its own privacy policy; we only see your public profile and what you send us.",
    "The site links to official bodies and companies. When you follow a link, that site's own privacy rules apply. If you click an affiliate link, the partner may recognise on its own site that you came from us; we do not place partners' tracking code on our site without your consent."]],
   ["6. Recipients and transfers abroad", [
    "The servers of the providers above (GitHub, Google, ImprovMX, Web3Forms, OpenStreetMap Foundation, Meta) are located abroad, mostly in the USA. We share your personal data with no one else, except where competent public authorities lawfully require it.",
    "Where there is no adequacy decision for these countries under Turkish law, your data may not be protected as well as in Turkey, authorities there may access it and it may be harder for you to exercise your rights there. The transfer for visit statistics relies on the explicit consent you give after being informed of these risks (KVKK Art. 9(6)(a)). For transfers from the EU/EEA, the providers' own transfer safeguards apply (such as EU standard contractual clauses or the EU-U.S. Data Privacy Framework)."]],
   ["7. Your rights", [
    "Under KVKK Art. 11 you may learn whether your personal data is processed and request information about it, learn the purpose of processing and whether it is used accordingly, know the third parties in Turkey or abroad to whom it is transferred, request correction of incomplete or inaccurate data, request erasure or destruction under KVKK Art. 7, request that such actions be notified to recipients, object to a result against you arising solely from automated analysis, and claim compensation for damage caused by unlawful processing.",
    "If you are in the EU, you have the rights of access, rectification, erasure, restriction, data portability and objection under GDPR Arts. 15-22, and the right to withdraw consent at any time.",
    "Send your request to iletisim@verotrip.com; we may ask for information to verify your identity. Requests are answered free of charge within 30 days at the latest (KVKK Art. 13). If you are not satisfied with our answer, you may complain to the Turkish Personal Data Protection Board or, in the EU, to the data protection authority of your country."]],
   ["8. Security, children and changes", [
    "The site is served only over HTTPS and we run no server database holding personal data. The site is not directed at children and we do not knowingly collect personal data from children.",
    "We update this notice as our services change; the date at the top shows the last update. It will be updated before any new processing (for example a notification service or accounts) starts."]]
  ]
 },
 "kosullar": {
  "baslik": "Terms of use and disclaimer",
  "desc": "What VeroTrip is, how accurate the information is and its limits, advertising and affiliate links, intellectual property and governing law.",
  "bolumler": [
   ["1. What VeroTrip is and is not", [
    "VeroTrip is a free travel information guide. It does not act for, and is not affiliated with, any government body, embassy, consulate or visa application centre. It does not accept visa applications, sell or arrange appointments, issue documents, sell insurance or act as an insurance intermediary."]],
   ["2. Accuracy and limits of the information", [
    "We compile information from official sources and show the source and the last-checked date next to each item. However, rules, fees and practices can change without notice, and official sources themselves may be wrong or incomplete.",
    "The information on this site is not legal, immigration, tax, customs or medical advice. Before applying, booking or travelling, check the information at the linked official source. At the border and in any application the competent authority always makes the final decision.",
    "Except for liability that cannot be limited by law (intent, gross negligence and consumers' statutory rights), VeroTrip cannot be held liable for damage arising from decisions made on the basis of information on the site. If you spot an error, write to iletisim@verotrip.com and we will check and correct it as soon as possible."]],
   ["3. The \"Is this site official?\" checker", [
    "The checker compares addresses with a list we compile from official sources. A site that is not on the list is not necessarily fake, and for a site on the list you should still check the address in your browser letter by letter. Enter payment and identity details only on addresses you reached from the official body's own website."]],
   ["4. External links", [
    "The site links to other websites. Their owners are responsible for their content, security and services (Turkish Law No. 5651, Art. 4(2))."]],
   ["5. Advertising, affiliate links and paid listings", [
    "VeroTrip may show advertising and affiliate links on some pages. If you buy through such a link it costs you nothing extra; VeroTrip may earn a commission. Advertising, sponsored content and affiliate links are labelled \"Ad\" (in Turkish \"Reklam\") at the start of the content, visible without scrolling.",
    "Official information, safety alerts and checker results are not for sale and are not influenced by any commercial relationship. Ranking criteria in comparisons are explained on the page; paying companies are not moved up. A company marked \"documents verified\" only means we checked its licence at an official source; it is not a guarantee of service quality."]],
   ["6. Intellectual property and sources", [
    "The VeroTrip name, logo, design and original texts belong to VeroTrip. You may quote short extracts with attribution and a link; ask for written permission before bulk copying, automated collection or republishing of the content. Exception: the country guide and visa data we publish as open data are under the CC BY 4.0 licence; you may copy and reuse them without asking, as long as you credit VeroTrip.",
    "Texts and data from official bodies are used with their source and a link; the rights in them belong to those bodies. European Commission and Eurostat data are reused with attribution under the Commission's reuse rules (Decision 2011/833/EU). Country flags come from the flag-icons project under the MIT licence. We do not use official bodies' logos."]],
   ["7. Governing law and contact", [
    "These terms are governed by the law of the Republic of Türkiye; mandatory consumer protection rules of the consumer's own country remain unaffected. We may update these terms; the date at the top shows the last update.",
    "Contact: Tuna Coşkun (VeroTrip) · iletisim@verotrip.com. See the privacy notice for details on personal data."]]
  ]
 }
}
