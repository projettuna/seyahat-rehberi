
const MODULES = {"seyahatim":{"ad":"Seyahatim","bolum":"uyarilar","src":"/app/m/seyahatim.073173f39b.html"},"dogrulayici":{"ad":"Bu site resmi mi?","bolum":"guven","src":"/app/m/dogrulayici.489a5e9a36.html"},"kara-yolu":{"ad":"Avrupa kara yolu ve sıla yolu rehberi","bolum":"yol","src":"/app/m/kara-yolu.014b89cc9d.html"},"vize":{"ad":"Vize bilgisi","bolum":"guven","src":"/app/m/vize.797cdd3191.html"},"konsolosluk":{"ad":"Konsolosluklar","bolum":"guven","src":"/app/m/konsolosluk.d5da8c4f72.html"},"basvuru":{"ad":"Resmi başvuru adresleri","bolum":"guven","src":"/app/m/basvuru.ca7fa5731c.html"},"dil":{"ad":"Dil bilme oranları","bolum":"planlama","src":"/app/m/dil.de59c92d45.html"},"etkinlik":{"ad":"Güncel etkinlikler","bolum":"planlama","src":"/app/m/etkinlik.397783bdef.html"},"tavsiye":{"ad":"Resmi seyahat tavsiyeleri","bolum":"guven","src":"/app/m/tavsiye.58b7645d47.html"},"kontrol":{"ad":"Yolculuk kontrol listesi","bolum":"guven","src":"/app/m/kontrol.7f36ad1c78.html"},"pratik":{"ad":"Para ve yakıt","bolum":"planlama","src":"/app/m/pratik.654edd2df1.html"},"etias-eta":{"ad":"ETIAS ve UK ETA","bolum":"guven","src":"/app/m/etias-eta.54ff5070cc.html"},"esim":{"ad":"eSIM ve yurt dışında internet","bolum":"planlama","src":"/app/m/esim.306179c376.html"},"hava":{"ad":"Hava ve grev uyarıları","bolum":"uyarilar","src":"/app/m/hava.30f09ce4ca.html"},"saglik":{"ad":"Salgın ve sağlık","bolum":"uyarilar","src":"/app/m/saglik.83e4debb48.html"},"havalimani":{"ad":"Havalimanı rehberi","bolum":"planlama","src":"/app/m/havalimani.c4cfe1834c.html"},"yol-uyari":{"ad":"Yolda uyarı gönder","bolum":"topluluk","src":"/app/m/yol-uyari.a43a70c16b.html"}};
const DEF_SUB = {"seyahatim":"","kara-yolu":"rota","vize":"turk","konsolosluk":"yurtdisi","basvuru":"liste","dil":"ingilizce","etkinlik":"","tavsiye":"","kontrol":"","pratik":"para","esim":"","hava":"hava","saglik":"salgin","havalimani":"","yol-uyari":"","etias-eta":""};
const VERIFIER_URL = "https://claude.ai/artifact/YBwzNF57b6jaxjG8JMbK4d";
const CEVIRI = {"tr":{"ad":"Türkçe","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"Ana sayfa","nav":"Bölümler","lang":"Dil","live":"Yayında","prep":"Hazırlanıyor","plan":"Planlandı","eyebrow":"Her pasaport ve her rota için","h1":"Seyahat bilgisi, resmi kaynağından","lede":"Vize, sınır, yol ve planlama bilgilerini tek yerde topluyoruz. Her bilginin yanında resmi kaynağı ve son kontrol tarihi var.","now":"Şimdi kullanabilecekleriniz","sections":"Rehberin bölümleri","principle":"<b>İlkemiz:<\/b> Kaynağını resmi bir sitede doğrulayamadığımız bilgiyi yayınlamayız; doğrulanamayanı açıkça \"doğrulanacak\" diye işaretleriz. Sigorta ve yeşil kart satmıyoruz, yalnızca karşılaştırıyoruz.","secEyebrow":"Rehberin bölümü","legLive":"kullanılabilir","legPrep":"üzerinde çalışılıyor","legPlan":"sıraya alındı","open":"Aç","footer":"VeroTrip prototipi. Her bilgi resmi bir kaynağa bağlıdır; kaynağı bulunamayan bilgi \"doğrulanacak\" diye işaretlenir. VeroTrip hiçbir resmi kurumla bağlantılı değildir.","onlyIn":"Bu bölüm şimdilik şu dillerde:","back":"Geri","navs":{"guven":"Güven","yol":"Yol","planlama":"Planlama","topluluk":"Topluluk","firmalar":"Firmalar"},"trust":["Her bilgi resmi kaynağa bağlı","Her satırda son kontrol tarihi","Vize ya da bilet satmıyoruz; reklamlar açıkça işaretli"],"skip":"İçeriğe geç","theme":{"auto":"Tema: otomatik","light":"Tema: açık","dark":"Tema: koyu"}}},"en":{"ad":"English","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"Home","nav":"Sections","lang":"Language","live":"Live","prep":"In progress","plan":"Planned","eyebrow":"For every passport and every route","h1":"Travel facts, straight from the source","lede":"Visas, borders, roads and trip planning in one place. Every piece of information comes with its official source and the date we last checked it.","now":"Available now","sections":"Sections of the guide","principle":"<b>Our principle:<\/b> We do not publish information we cannot verify on an official website; anything not yet verified is clearly marked “to be verified”. We do not sell insurance or green cards; we only compare them.","secEyebrow":"Section of the guide","legLive":"available","legPrep":"being worked on","legPlan":"queued","open":"Open","footer":"VeroTrip prototype. Every piece of information is linked to an official source; anything without one is marked “to be verified”. VeroTrip is not affiliated with any official body.","onlyIn":"This section is currently available in:","back":"Back","navs":{"guven":"Trust","yol":"Roads","planlama":"Planning","topluluk":"Community","firmalar":"Companies"},"trust":["Every fact linked to an official source","Last-checked date on every line","We don't sell visas or tickets; ads are clearly labelled"],"skip":"Skip to content","theme":{"auto":"Theme: automatic","light":"Theme: light","dark":"Theme: dark"}},"sec":{"guven":["Trust and official information","Visas, visa-free countries, official websites, customs, insurance and travel warnings."],"yol":["Roads and the route home","Travelling by car and plane: routes, tolls, border crossings, weather and strike alerts."],"planlama":["Planning","Flight deals, currency, accommodation, food and drink, events and places to see."],"topluluk":["Community","Channels where travellers share experiences and recommend places."],"firmalar":["Businesses","Agencies and companies with verified licences; how this site earns money."]},"mod":{"dogrulayici":"Is this site official?","kara-yolu":"European roads and the route home","vize":"Visa information","konsolosluk":"Consulates","basvuru":"Official visa application addresses","dil":"Language skills","etkinlik":"Current events","tavsiye":"Official travel advice","kontrol":"Travel checklist","pratik":"Money and fuel","esim":"Mobile data abroad","hava":"Weather and strikes","saglik":"Outbreaks and health","havalimani":"When to get to the airport","yol-uyari":"Send an on-the-road alert","etias-eta":"ETIAS is not live yet, UK ETA is"},"f":{"dogrulayici":["Is this site official?","Check whether the site you opened for a visa appointment, vignette or e-visa is the official one."],"gumruk":["Customs allowances","Limits on cigarettes, alcohol, perfume, phones and gifts when entering Türkiye; from the Turkish Ministry of Trade."],"basvuru":["For residents of Türkiye: where to apply for a Schengen visa","25 Schengen countries: official visa page, where to apply, official domains and missions in Türkiye."],"evrak":["Visa document lists","Required documents by country and visa type; each line with its official source and date."],"sigorta":["Travel health insurance prices","No sales; insurers' prices compared with source and date."],"vize-turk":["For Turkish citizens: visa rules for 198 countries","Visa-free, visa on arrival, e-visa or consulate visa with a Turkish passport; the Turkish Foreign Ministry's text word for word."],"yunan-adalari":["For Turkish citizens: visa on arrival on the Greek islands","12 islands, up to 7 days, for one year from 31 March 2026; according to the Greek Foreign Ministry."],"vize-giris":["Visiting Türkiye: which passports need a visa","For every nationality: visa-free, e-visa or consulate visa to enter Türkiye; the Turkish Foreign Ministry's text, in 5 languages."],"tr-konsolosluk":["Turkish consulates and embassies","256 Turkish missions in 146 countries, searchable by country or city, each linked to its official website. Turkish Foreign Ministry list."],"yabanci-konsolosluk":["Foreign consulates in Türkiye","Embassies and consulates of 169 countries in Türkiye: address, phone, email and opening hours; filter by city."],"uyari-turk":["Travel warnings for Turkish citizens","The Turkish Foreign Ministry's country warnings: security, epidemics, natural disasters."],"tavsiye":["Governments' official travel advice","Advice the US, UK, German and Canadian governments give their own citizens, country by country and dated (238 countries). If a government says “do not travel” (e.g. Afghanistan), you see it here."],"uyari-yabanci":["Advice for visitors to Türkiye","Current warnings and practical tips for tourists coming to Türkiye, in many languages."],"pratik":["Practical topics by country","Direct links to official advice on money, scams, taxis, alcohol, dress, photography and crime for 226 countries; money and cash notes for selected countries."],"kontrol":["Checklist by type of trip","Choose plane, car, bus or ferry; steps such as passport, visa, Türkiye's exit fee (1,250 TL), cash declaration, Green Card and customs allowances are listed with official sources. Separate lists for Turkish citizens and visitors to Türkiye."],"giris-sorun":["Problems at entry","Common problems at borders and airports and the official ways to solve them."],"esim":["Mobile data abroad and eSIM","Turkish operators' roaming packages and eSIM apps with prices, sorted by lira value; providers blocked in Türkiye are flagged."],"sila":["Vignettes, tolls and speed limits by country","Official vignette and toll prices, speed limits, required equipment and weekly fuel prices in Europe's transit countries; three routes reaching Türkiye."],"kapilar":["Between Türkiye and Europe: border crossings","Türkiye's land crossings with Bulgaria and Greece, with their names on the other side."],"yol-liste":["Between Türkiye and Europe: pre-departure checklist","Passport, green card, vignettes, HGS tag for Turkish motorways, equipment; tick off as you go."],"yakit":["Buying fuel abroad","EU pump labels (circle petrol, square diesel, diamond gas), choosing the right fuel for your car, what to do after a misfuel; from official sources."],"kapi-yogunluk":["Border queue alerts and notifications","Alerts like “İpsala is busy, use Pazarkule”. Looking for an official real-time data source."],"yesil-kart":["Green card prices","No sales; prices compared with source and date."],"meteoroloji":["Weather warnings","Official live warning maps for Türkiye (MGM), Europe (Meteoalarm) and worldwide (WMO), what the colours mean, and tips for drivers and flyers."],"grev":["Strikes and transport disruption","Your right to compensation in the EU when airline staff strike (EU Court ruling), Italy's official strike calendar, and what to do on strike days."],"firmalar-ulasim":["Trusted bus and ferry companies","Companies with verified licences."],"ucus":["Flight deal tracker","We follow airline promotions and let you know."],"doviz":["Currency","Critical tips such as bank or exchange office, card or cash; current rates and using money on the road."],"otel":["Trusted hotels","Places to stay in Europe recommended by travellers."],"yemek":["Food and drink","Trusted places to eat along the route."],"turistik":["Historic sites and attractions","Places to see on the route and in cities."],"etkinlik":["Current events, city by city","Upcoming concerts, festivals, exhibitions and sports events in Türkiye, city by city (Turkish Ministry of Culture and Tourism, GoTürkiye). Other countries will follow as official tourism sources are verified."],"ingilizce":["How many people speak English","Share of people who can speak English in the 27 EU countries (European Commission, Eurobarometer 2024) and foreign-language skills in 31 countries including Türkiye (Eurostat 2022)."],"guvenli-yerler":["Trusted places and areas in Türkiye","Trusted places by city and region, starting with Istanbul; for foreign visitors too, in many languages."],"sohbet":["Chat channels","Channels for green passport holders, Turks abroad, countries and routes."],"yol-uyari":["Send an on-the-road alert","Seen a long border queue, an outbreak, a strike, a fake website or a closed road? Tell us; we publish what we confirm with an official source. No personal details needed."],"bulusma":["Meetups","City-by-city meetups for groups such as Erasmus and university students."],"paylasim":["Place and route sharing","Travellers share hotels, routes and places to eat; moderated."],"acente":["Agencies with verified licences","Agencies whose TÜRSAB licence number has been checked; paid subscription."],"ortaklik":["Affiliate links","Official sales channels and partnerships clearly disclosed in neutral comparisons."],"para-ipucu":["Money on the road: card or cash, bank or exchange office","The EU rule on card currency-conversion charges, euro payments, licensed exchange offices in Türkiye, cash declaration limits; from official sources."],"salgin":["Outbreak and health notices","The US CDC's current outbreak notices (23) with their levels, searchable by country or disease; ECDC for Europe. Official sources, dated."],"seyahat-asi":["Travel vaccines and health centres","Türkiye's Ministry of Health travel health centres, applying 4–6 weeks before travel, the international certificate of vaccination and the 444 77 34 advice line."],"seyahatim":["My trips: alerts for your trip","Enter the country, dates and how you travel; visa, government travel advice, border crossings, weather, strikes and newly found official changes on one screen. Optional notifications and location; your data stays on your device."],"yesil-pasaport":["For Turkish citizens: green, grey and black passports","Visas with Turkish special (green), service (grey) and diplomatic (black) passports; Foreign Ministry text and the EU's official exemption list."],"havalimani":["When to get to the airport","Official arrival advice for Istanbul, Sabiha Gökçen, Ankara, İzmir and Antalya airports, a latest-arrival calculator and links to flights, parking and maps."],"etias-eta":["ETIAS is not live yet, UK ETA is","Europe's ETIAS has not started, so any site charging for it today is not official. The UK ETA costs 20 pounds and only via official channels; EU and GOV.UK sources."]}},"de":{"ad":"Deutsch","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"Startseite","nav":"Bereiche","lang":"Sprache","live":"Online","prep":"In Arbeit","plan":"Geplant","eyebrow":"Für jeden Pass und jede Strecke","h1":"Reiseinfos direkt aus amtlicher Quelle","lede":"Visa, Grenzen, Straßen und Reiseplanung an einem Ort. Zu jeder Angabe nennen wir die amtliche Quelle und das Datum der letzten Prüfung.","now":"Jetzt verfügbar","sections":"Bereiche des Reiseführers","principle":"<b>Unser Grundsatz:<\/b> Was wir nicht auf einer amtlichen Website prüfen können, veröffentlichen wir nicht; noch Ungeprüftes ist deutlich als „wird geprüft“ gekennzeichnet. Wir verkaufen keine Versicherungen und keine Grünen Karten, wir vergleichen nur.","secEyebrow":"Bereich des Reiseführers","legLive":"verfügbar","legPrep":"in Arbeit","legPlan":"eingeplant","open":"Öffnen","footer":"VeroTrip-Prototyp. Jede Angabe ist mit einer amtlichen Quelle verknüpft; Angaben ohne Quelle sind als „wird geprüft“ gekennzeichnet. VeroTrip steht mit keiner Behörde in Verbindung.","onlyIn":"Dieser Bereich ist derzeit verfügbar auf:","back":"Zurück","navs":{"guven":"Vertrauen","yol":"Straße","planlama":"Planung","topluluk":"Community","firmalar":"Firmen"},"trust":["Jede Angabe mit amtlicher Quelle","Prüfdatum in jeder Zeile","Wir verkaufen keine Visa oder Tickets; Werbung ist klar gekennzeichnet"],"skip":"Zum Inhalt","theme":{"auto":"Design: automatisch","light":"Design: hell","dark":"Design: dunkel"}},"sec":{"guven":["Vertrauen und amtliche Infos","Visa, visumfreie Länder, offizielle Websites, Zoll, Versicherung und Reisewarnungen."],"yol":["Straße und Heimreise","Mit Auto und Flugzeug: Routen, Maut, Grenzübergänge, Wetter- und Streikwarnungen."],"planlama":["Planung","Flugangebote, Währung, Unterkunft, Essen und Trinken, Veranstaltungen und Sehenswürdigkeiten."],"topluluk":["Community","Kanäle, in denen Reisende Erfahrungen teilen und Orte empfehlen."],"firmalar":["Unternehmen","Agenturen und Firmen mit geprüfter Lizenz; wie sich diese Website finanziert."]},"mod":{"dogrulayici":"Ist diese Seite offiziell?","kara-yolu":"Europas Straßen und die Heimreise","vize":"Visa-Informationen","konsolosluk":"Konsulate","basvuru":"Offizielle Visa-Antragsstellen","dil":"Sprachkenntnisse","etkinlik":"Aktuelle Veranstaltungen","tavsiye":"Amtliche Reisehinweise","kontrol":"Reise-Checkliste","pratik":"Geld und Kraftstoff","esim":"Mobiles Internet im Ausland","hava":"Wetter und Streiks","saglik":"Ausbrüche und Gesundheit","havalimani":"Wann zum Flughafen?","yol-uyari":"Warnung von unterwegs senden","etias-eta":"ETIAS gibt es noch nicht, UK ETA schon"},"f":{"dogrulayici":["Ist diese Seite offiziell?","Prüfen Sie, ob die Website für Visatermin, Vignette oder E-Visum die offizielle ist."],"gumruk":["Zollfreimengen","Grenzen für Zigaretten, Alkohol, Parfüm, Handys und Geschenke bei der Einreise in die Türkei; laut türkischem Handelsministerium."],"basvuru":["Für Einwohner der Türkei: wo man ein Schengen-Visum beantragt","25 Schengen-Länder: offizielle Visaseite, Antragsstelle, offizielle Domains und Vertretungen in der Türkei."],"evrak":["Visa-Unterlagenlisten","Erforderliche Unterlagen nach Land und Visumart; jede Zeile mit amtlicher Quelle und Datum."],"sigorta":["Preise für Reisekrankenversicherung","Kein Verkauf; Preise der Versicherer mit Quelle und Datum im Vergleich."],"vize-turk":["Für türkische Staatsangehörige: Visaregeln für 198 Länder","Visumfrei, Visum bei Ankunft, E-Visum oder Konsulatsvisum mit türkischem Pass; Text des türkischen Außenministeriums im Wortlaut."],"yunan-adalari":["Für türkische Staatsangehörige: Visum bei Ankunft auf griechischen Inseln","12 Inseln, höchstens 7 Tage, ein Jahr ab 31. März 2026; laut griechischem Außenministerium."],"vize-giris":["Reise in die Türkei: welche Pässe ein Visum brauchen","Für jede Staatsangehörigkeit: visumfrei, E-Visum oder Konsulatsvisum für die Türkei; Text des türkischen Außenministeriums in 5 Sprachen."],"tr-konsolosluk":["Türkische Konsulate und Botschaften","256 türkische Vertretungen in 146 Ländern, nach Land oder Stadt durchsuchbar, jeweils mit offizieller Website. Liste des türkischen Außenministeriums."],"yabanci-konsolosluk":["Ausländische Konsulate in der Türkei","Botschaften und Konsulate von 169 Ländern in der Türkei: Adresse, Telefon, E-Mail, Öffnungszeiten; nach Stadt filterbar."],"uyari-turk":["Reisewarnungen für türkische Staatsbürger","Länderwarnungen des türkischen Außenministeriums: Sicherheit, Epidemien, Naturkatastrophen."],"tavsiye":["Amtliche Reisehinweise der Regierungen","Hinweise der Regierungen der USA, des Vereinigten Königreichs, Deutschlands und Kanadas an ihre Bürger, Land für Land und datiert (238 Länder). Rät eine Regierung von Reisen ab (z. B. Afghanistan), sehen Sie es hier."],"uyari-yabanci":["Hinweise für Besucher der Türkei","Aktuelle Warnungen und praktische Tipps für Touristen in der Türkei, in vielen Sprachen."],"pratik":["Praktische Themen nach Land","Direkte Links zu offiziellen Hinweisen zu Geld, Betrug, Taxis, Alkohol, Kleidung, Fotografieren und Kriminalität für 226 Länder; Bargeld-Hinweise für ausgewählte Länder."],"kontrol":["Checkliste nach Reiseart","Flugzeug, Auto, Bus oder Fähre wählen; Schritte wie Reisepass, Visum, türkische Ausreisegebühr (1.250 TL), Bargeldanmeldung, Grüne Karte und Zollfreimengen erscheinen mit amtlichen Quellen. Getrennte Listen für türkische Staatsbürger und Türkei-Besucher."],"giris-sorun":["Probleme bei der Einreise","Häufige Probleme an Grenzen und Flughäfen und die offiziellen Lösungswege."],"esim":["Mobiles Internet im Ausland und eSIM","Auslandspakete türkischer Netzbetreiber und eSIM-Apps mit Preisen, sortiert nach Lira-Wert; in der Türkei gesperrte Anbieter sind markiert."],"sila":["Vignetten, Maut und Tempolimits nach Land","Offizielle Vignetten- und Mautpreise, Tempolimits, Pflichtausrüstung und wöchentliche Spritpreise in Europas Transitländern; drei Routen bis in die Türkei."],"kapilar":["Zwischen der Türkei und Europa: Grenzübergänge","Die Landübergänge der Türkei nach Bulgarien und Griechenland, mit ihren Namen auf der anderen Seite."],"yol-liste":["Zwischen der Türkei und Europa: Checkliste vor der Abfahrt","Pass, Grüne Karte, Vignetten, HGS-Gerät für türkische Autobahnen, Ausrüstung; zum Abhaken."],"yakit":["Tanken im Ausland","EU-Säulenkennzeichnung (Kreis Benzin, Quadrat Diesel, Raute Gas), den richtigen Kraftstoff wählen, was tun bei Falschbetankung; aus amtlichen Quellen."],"kapi-yogunluk":["Wartezeit-Warnungen an Grenzen","Hinweise wie „İpsala ist voll, nehmen Sie Pazarkule“. Wir suchen eine amtliche Echtzeit-Datenquelle."],"yesil-kart":["Preise für die Grüne Karte","Kein Verkauf; Preisvergleich mit Quelle und Datum."],"meteoroloji":["Wetterwarnungen","Amtliche Live-Warnkarten für die Türkei (MGM), Europa (Meteoalarm) und weltweit (WMO), Bedeutung der Farben, Tipps für Auto- und Flugreisende."],"grev":["Streiks und Verkehrsstörungen","Entschädigungsanspruch in der EU bei Streik des Airline-Personals (EuGH-Urteil), Italiens amtlicher Streikkalender, was an Streiktagen zu tun ist."],"firmalar-ulasim":["Verlässliche Bus- und Fährgesellschaften","Firmen mit geprüfter Lizenz."],"ucus":["Flugangebote verfolgen","Wir beobachten Aktionen der Airlines und melden uns."],"doviz":["Geld und Währung","Wichtige Tipps: Bank oder Wechselstube, Karte oder Bargeld; aktuelle Kurse und Geld unterwegs."],"otel":["Verlässliche Hotels","Von Reisenden empfohlene Unterkünfte in Europa."],"yemek":["Essen und Trinken","Verlässliche Lokale entlang der Route."],"turistik":["Historische Orte und Sehenswürdigkeiten","Sehenswertes auf der Route und in den Städten."],"etkinlik":["Aktuelle Veranstaltungen nach Stadt","Kommende Konzerte, Festivals, Ausstellungen und Sportereignisse in der Türkei, nach Stadt (türkisches Kultur- und Tourismusministerium, GoTürkiye). Weitere Länder folgen, sobald amtliche Quellen geprüft sind."],"ingilizce":["Wie viele Menschen Englisch sprechen","Anteil der Menschen, die in den 27 EU-Staaten Englisch sprechen (Europäische Kommission, Eurobarometer 2024), und Fremdsprachenkenntnisse in 31 Ländern einschließlich der Türkei (Eurostat 2022)."],"guvenli-yerler":["Verlässliche Orte und Gegenden in der Türkei","Verlässliche Orte nach Stadt und Region, angefangen mit Istanbul; auch für ausländische Gäste, in vielen Sprachen."],"sohbet":["Chat-Kanäle","Kanäle für Inhaber grüner Pässe, Türkeistämmige im Ausland, Länder und Routen."],"yol-uyari":["Warnung von unterwegs senden","Lange Grenzwartezeit, Krankheitsausbruch, Streik, gefälschte Website oder gesperrte Straße? Melden Sie es uns; wir veröffentlichen, was wir mit amtlicher Quelle bestätigen. Keine persönlichen Daten nötig."],"bulusma":["Treffen","Treffen nach Stadt für Gruppen wie Erasmus- und Studierende."],"paylasim":["Orte und Routen teilen","Reisende teilen Hotels, Routen und Lokale; moderiert."],"acente":["Agenturen mit geprüfter Lizenz","Agenturen, deren TÜRSAB-Lizenznummer geprüft wurde; kostenpflichtiges Abonnement."],"ortaklik":["Partnerlinks","Offizielle Verkaufskanäle und in neutralen Vergleichen klar ausgewiesene Partnerschaften."],"para-ipucu":["Geld unterwegs: Karte oder bar, Bank oder Wechselstube","EU-Regel zu Umrechnungsgebühren bei Kartenzahlung, Euro-Zahlungen, zugelassene Wechselstuben in der Türkei, Grenzen der Bargeldanmeldung; aus amtlichen Quellen."],"salgin":["Ausbruchs- und Gesundheitshinweise","Die aktuellen Ausbruchshinweise der US-CDC (23) mit Stufen, nach Land oder Krankheit durchsuchbar; ECDC für Europa. Offizielle Quellen, datiert."],"seyahat-asi":["Reiseimpfungen und Gesundheitszentren","Reisemedizinische Zentren des türkischen Gesundheitsministeriums, 4–6 Wochen vor der Reise hingehen, internationale Impfbescheinigung und Beratungstelefon 444 77 34."],"seyahatim":["Meine Reisen: Hinweise für Ihre Reise","Land, Daten und Verkehrsmittel eingeben; Visum, Reisehinweise der Regierungen, Grenzübergänge, Wetter, Streiks und neu gefundene amtliche Änderungen auf einem Bildschirm. Benachrichtigungen und Standort optional; Ihre Daten bleiben auf Ihrem Gerät."],"yesil-pasaport":["Für türkische Staatsangehörige: grüner, grauer und schwarzer Pass","Visa mit türkischem Sonder- (grün), Dienst- (grau) und Diplomatenpass (schwarz); Text des Außenministeriums und offizielle EU-Befreiungsliste."],"havalimani":["Wann zum Flughafen?","Offizielle Ankunftsempfehlung für die Flughäfen Istanbul, Sabiha Gökçen, Ankara, İzmir und Antalya, Rechner für die späteste Ankunft und Links zu Flügen, Parken und Plänen."],"etias-eta":["ETIAS gibt es noch nicht, UK ETA schon","Das europäische ETIAS ist nicht gestartet, wer heute Geld verlangt, ist nicht offiziell. Die UK ETA kostet 20 Pfund, nur über offizielle Wege; Quellen EU und GOV.UK."]}},"fr":{"ad":"Français","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"Accueil","nav":"Rubriques","lang":"Langue","live":"En ligne","prep":"En cours","plan":"Prévu","eyebrow":"Pour chaque passeport et chaque itinéraire","h1":"L'info voyage, à la source officielle","lede":"Visas, frontières, routes et préparation du voyage réunis au même endroit. Chaque information indique sa source officielle et la date de notre dernière vérification.","now":"Disponible maintenant","sections":"Les rubriques du guide","principle":"<b>Notre principe :<\/b> nous ne publions aucune information que nous ne pouvons pas vérifier sur un site officiel ; ce qui n’est pas encore vérifié est clairement signalé « à vérifier ». Nous ne vendons ni assurance ni carte verte, nous comparons seulement.","secEyebrow":"Rubrique du guide","legLive":"disponible","legPrep":"en préparation","legPlan":"prévu","open":"Ouvrir","footer":"Prototype VeroTrip. Chaque information renvoie à une source officielle ; à défaut, elle est marquée « à vérifier ». VeroTrip n’est affilié à aucun organisme officiel.","onlyIn":"Cette rubrique est pour l’instant disponible en :","back":"Retour","navs":{"guven":"Confiance","yol":"Route","planlama":"Planifier","topluluk":"Communauté","firmalar":"Entreprises"},"trust":["Chaque information liée à une source officielle","Date de dernière vérification sur chaque ligne","Nous ne vendons ni visas ni billets ; la publicité est clairement signalée"],"skip":"Aller au contenu","theme":{"auto":"Thème : automatique","light":"Thème : clair","dark":"Thème : sombre"}},"sec":{"guven":["Confiance et informations officielles","Visas, pays sans visa, sites officiels, douane, assurance et alertes aux voyageurs."],"yol":["La route et le retour au pays","En voiture et en avion : itinéraires, péages, postes-frontières, alertes météo et grèves."],"planlama":["Préparation","Promotions aériennes, devises, hébergement, restauration, événements et lieux à visiter."],"topluluk":["Communauté","Des canaux où les voyageurs partagent leurs expériences et recommandent des lieux."],"firmalar":["Entreprises","Agences et entreprises à licence vérifiée ; le modèle économique du site."]},"mod":{"dogrulayici":"Ce site est-il officiel ?","kara-yolu":"Routes d’Europe et retour au pays","vize":"Informations visa","konsolosluk":"Consulats","basvuru":"Adresses officielles de demande de visa","dil":"Connaissance des langues","etkinlik":"Événements à venir","tavsiye":"Conseils officiels aux voyageurs","kontrol":"Liste de contrôle du voyage","pratik":"Argent et carburant","esim":"Internet mobile à l'étranger","hava":"Météo et grèves","saglik":"Épidémies et santé","havalimani":"Quand arriver à l’aéroport ?","yol-uyari":"Signaler un problème en route","etias-eta":"L'ETIAS n'existe pas encore, l'ETA britannique oui"},"f":{"dogrulayici":["Ce site est-il officiel ?","Vérifiez si le site ouvert pour un rendez-vous visa, une vignette ou un e-visa est bien le site officiel."],"gumruk":["Franchises douanières","Limites pour cigarettes, alcool, parfum, téléphones et cadeaux à l’entrée en Turquie ; selon le ministère turc du Commerce."],"basvuru":["Pour les résidents en Turquie : où demander un visa Schengen","25 pays Schengen : page visa officielle, lieu de dépôt, domaines officiels et représentations en Turquie."],"evrak":["Listes de documents pour le visa","Documents requis par pays et type de visa ; chaque ligne avec sa source officielle et sa date."],"sigorta":["Prix de l’assurance santé voyage","Pas de vente ; prix des assureurs comparés avec source et date."],"vize-turk":["Pour les citoyens turcs : règles de visa pour 198 pays","Sans visa, visa à l'arrivée, e-visa ou visa consulaire avec un passeport turc ; texte du ministère turc des Affaires étrangères, mot pour mot."],"yunan-adalari":["Pour les citoyens turcs : visa à l'arrivée dans les îles grecques","12 îles, 7 jours maximum, pendant un an à partir du 31 mars 2026 ; selon le ministère grec des Affaires étrangères."],"vize-giris":["Voyager en Turquie : quels passeports ont besoin d'un visa","Pour chaque nationalité : sans visa, e-visa ou visa consulaire pour entrer en Turquie ; texte du ministère turc, en 5 langues."],"tr-konsolosluk":["Consulats et ambassades de Turquie","256 représentations turques dans 146 pays, recherche par pays ou ville, chacune avec son site officiel. Liste du ministère turc des Affaires étrangères."],"yabanci-konsolosluk":["Consulats étrangers en Turquie","Ambassades et consulats de 169 pays en Turquie : adresse, téléphone, e-mail, horaires ; filtre par ville."],"uyari-turk":["Alertes voyage pour les citoyens turcs","Alertes par pays du ministère turc des Affaires étrangères : sécurité, épidémies, catastrophes naturelles."],"tavsiye":["Conseils officiels des gouvernements aux voyageurs","Les conseils des gouvernements américain, britannique, allemand et canadien à leurs citoyens, pays par pays et datés (238 pays). Si un gouvernement dit « n’y allez pas » (ex. Afghanistan), vous le voyez ici."],"uyari-yabanci":["Conseils pour les visiteurs en Turquie","Alertes actuelles et conseils pratiques pour les touristes en Turquie, en plusieurs langues."],"pratik":["Sujets pratiques par pays","Liens directs vers les conseils officiels sur l'argent, les arnaques, les taxis, l'alcool, la tenue, la photo et la criminalité pour 226 pays ; notes sur l'argent liquide pour certains pays."],"kontrol":["Liste selon le type de voyage","Choisissez avion, voiture, bus ou ferry ; passeport, visa, taxe de sortie turque (1 250 TL), déclaration d’espèces, carte verte et franchises douanières sont listés avec leurs sources officielles. Listes distinctes pour les citoyens turcs et les visiteurs de la Turquie."],"giris-sorun":["Problèmes à l’entrée","Problèmes fréquents aux frontières et aux aéroports, et les solutions officielles."],"esim":["Internet mobile à l'étranger et eSIM","Forfaits à l'étranger des opérateurs turcs et applications eSIM avec leurs prix, classés en livres ; les fournisseurs bloqués en Turquie sont signalés."],"sila":["Vignettes, péages et limitations par pays","Prix officiels des vignettes et péages, limitations de vitesse, équipement obligatoire et prix hebdomadaires du carburant dans les pays de transit ; trois itinéraires jusqu'en Türkiye."],"kapilar":["Entre la Türkiye et l'Europe : postes-frontières","Les postes terrestres de la Türkiye avec la Bulgarie et la Grèce, avec leur nom de l'autre côté."],"yol-liste":["Entre la Türkiye et l'Europe : liste avant le départ","Passeport, carte verte, vignettes, badge HGS pour les autoroutes turques, équipement ; à cocher."],"yakit":["Faire le plein à l’étranger","Étiquettes européennes (cercle essence, carré gazole, losange gaz), choisir le bon carburant, que faire en cas d’erreur ; sources officielles."],"kapi-yogunluk":["Alertes d’attente aux frontières","Des alertes comme « İpsala est saturé, passez par Pazarkule ». Nous cherchons une source officielle en temps réel."],"yesil-kart":["Prix de la carte verte","Pas de vente ; comparaison des prix avec source et date."],"meteoroloji":["Alertes météo","Cartes officielles d'alertes en direct pour la Turquie (MGM), l'Europe (Meteoalarm) et le monde (OMM), sens des couleurs, conseils en voiture et en avion."],"grev":["Grèves et perturbations","Droit à indemnisation dans l'UE en cas de grève du personnel de la compagnie (arrêt de la CJUE), calendrier officiel des grèves en Italie, que faire les jours de grève."],"firmalar-ulasim":["Compagnies de bus et de ferry fiables","Entreprises à licence vérifiée."],"ucus":["Suivi des promotions aériennes","Nous suivons les promotions des compagnies et vous prévenons."],"doviz":["Argent et devises","Conseils essentiels : banque ou bureau de change, carte ou espèces ; taux actuels et argent en voyage."],"otel":["Hôtels fiables","Hébergements en Europe recommandés par des voyageurs."],"yemek":["Où manger","Restaurants fiables le long de l’itinéraire."],"turistik":["Sites historiques et touristiques","Lieux à voir sur la route et en ville."],"etkinlik":["Événements, ville par ville","Concerts, festivals, expositions et événements sportifs à venir en Turquie, ville par ville (ministère turc de la Culture et du Tourisme, GoTürkiye). D’autres pays suivront à mesure que les sources officielles seront vérifiées."],"ingilizce":["Qui parle anglais ?","Part des habitants qui parlent anglais dans les 27 pays de l’UE (Commission européenne, Eurobaromètre 2024) et connaissance des langues étrangères dans 31 pays dont la Turquie (Eurostat 2022)."],"guvenli-yerler":["Lieux et quartiers fiables en Turquie","Lieux fiables par ville et région, à commencer par Istanbul ; aussi pour les visiteurs étrangers, en plusieurs langues."],"sohbet":["Canaux de discussion","Canaux pour titulaires de passeport vert, diaspora turque, pays et itinéraires."],"yol-uyari":["Signaler un problème en route","Longue attente à la frontière, épidémie, grève, faux site ou route fermée ? Prévenez-nous ; nous publions ce que nous confirmons avec une source officielle. Aucune donnée personnelle requise."],"bulusma":["Rencontres","Rencontres ville par ville pour des groupes comme les étudiants Erasmus et universitaires."],"paylasim":["Partage de lieux et d’itinéraires","Les voyageurs partagent hôtels, itinéraires et restaurants ; modéré."],"acente":["Agences à licence vérifiée","Agences dont le numéro de licence TÜRSAB a été vérifié ; abonnement payant."],"ortaklik":["Liens partenaires","Canaux de vente officiels et partenariats clairement indiqués dans des comparaisons neutres."],"para-ipucu":["L’argent en voyage : carte ou espèces, banque ou bureau de change","Règle européenne sur les frais de conversion par carte, paiements en euros, bureaux de change agréés en Turquie, seuils de déclaration ; sources officielles."],"salgin":["Avis d'épidémie et de santé","Les avis d'épidémie actuels des CDC américains (23) avec leur niveau, à chercher par pays ou maladie ; l'ECDC pour l'Europe. Sources officielles, datées."],"seyahat-asi":["Vaccins du voyageur et centres de santé","Centres de santé du voyageur du ministère turc de la Santé, consulter 4 à 6 semaines avant, certificat international de vaccination et ligne 444 77 34."],"seyahatim":["Mes voyages : alertes pour votre voyage","Indiquez le pays, les dates et le moyen de transport ; visa, conseils des gouvernements, postes-frontières, météo, grèves et nouveaux changements officiels sur un seul écran. Notifications et localisation facultatives ; vos données restent sur votre appareil."],"yesil-pasaport":["Pour les citoyens turcs : passeports vert, gris et noir","Visas avec les passeports turcs spécial (vert), de service (gris) et diplomatique (noir) ; texte du ministère et liste officielle d'exemption de l'UE."],"havalimani":["Quand arriver à l’aéroport ?","Conseils officiels d’arrivée pour les aéroports d’Istanbul, Sabiha Gökçen, Ankara, İzmir et Antalya, calcul de l’heure d’arrivée et liens vers vols, parkings et plans."],"etias-eta":["L'ETIAS n'existe pas encore, l'ETA britannique oui","L'ETIAS européen n'a pas démarré : un site qui le fait payer aujourd'hui n'est pas officiel. L'ETA britannique coûte 20 livres, uniquement par les canaux officiels ; sources UE et GOV.UK."]}},"nl":{"ad":"Nederlands","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"Home","nav":"Onderdelen","lang":"Taal","live":"Online","prep":"In ontwikkeling","plan":"Gepland","eyebrow":"Voor elk paspoort en elke route","h1":"Reisinformatie, rechtstreeks van de officiële bron","lede":"Visa, grenzen, wegen en reisplanning op één plek. Bij elk gegeven staan de officiële bron en de datum van onze laatste controle.","now":"Nu beschikbaar","sections":"Onderdelen van de gids","principle":"<b>Ons principe:<\/b> we publiceren geen informatie die we niet op een officiële website kunnen controleren; wat nog niet gecontroleerd is, staat duidelijk als „nog te controleren”. We verkopen geen verzekeringen of groene kaarten; we vergelijken alleen.","secEyebrow":"Onderdeel van de gids","legLive":"beschikbaar","legPrep":"wordt aan gewerkt","legPlan":"ingepland","open":"Openen","footer":"VeroTrip-prototype. Elk gegeven is gekoppeld aan een officiële bron; zonder bron staat het als „nog te controleren”. VeroTrip is niet verbonden aan een officiële instantie.","onlyIn":"Dit onderdeel is nu beschikbaar in:","back":"Terug","navs":{"guven":"Vertrouwen","yol":"Weg","planlama":"Planning","topluluk":"Community","firmalar":"Bedrijven"},"trust":["Elk gegeven met een officiële bron","Controledatum bij elke regel","We verkopen geen visa of tickets; advertenties zijn duidelijk gemarkeerd"],"skip":"Naar de inhoud","theme":{"auto":"Thema: automatisch","light":"Thema: licht","dark":"Thema: donker"}},"sec":{"guven":["Betrouwbare officiële informatie","Visa, visumvrije landen, officiële websites, douane, verzekering en reiswaarschuwingen."],"yol":["De weg en de reis naar huis","Met auto en vliegtuig: routes, tol, grensovergangen, weer- en stakingswaarschuwingen."],"planlama":["Planning","Vliegacties, valuta, verblijf, eten en drinken, evenementen en bezienswaardigheden."],"topluluk":["Community","Kanalen waar reizigers ervaringen delen en plekken aanraden."],"firmalar":["Bedrijven","Bureaus en bedrijven met gecontroleerde vergunning; het verdienmodel van de site."]},"mod":{"dogrulayici":"Is deze site officieel?","kara-yolu":"Europese wegen en de reis naar huis","vize":"Visuminformatie","konsolosluk":"Consulaten","basvuru":"Officiële adressen voor visumaanvragen","dil":"Talenkennis","etkinlik":"Actuele evenementen","tavsiye":"Officiële reisadviezen","kontrol":"Reischecklist","pratik":"Geld en brandstof","esim":"Mobiel internet in het buitenland","hava":"Weer en stakingen","saglik":"Uitbraken en gezondheid","havalimani":"Wanneer naar het vliegveld?","yol-uyari":"Waarschuwing van onderweg sturen","etias-eta":"ETIAS bestaat nog niet, de Britse ETA wel"},"f":{"dogrulayici":["Is deze site officieel?","Controleer of de site voor een visumafspraak, vignet of e-visum de officiële is."],"gumruk":["Douanevrijstellingen","Grenzen voor sigaretten, alcohol, parfum, telefoons en cadeaus bij aankomst in Turkije; volgens het Turkse ministerie van Handel."],"basvuru":["Voor inwoners van Turkije: waar je een Schengenvisum aanvraagt","25 Schengenlanden: officiële visumpagina, aanvraaglocatie, officiële domeinen en vertegenwoordigingen in Turkije."],"evrak":["Documentenlijsten voor visa","Benodigde documenten per land en visumtype; elke regel met officiële bron en datum."],"sigorta":["Prijzen van reisziekteverzekeringen","Geen verkoop; prijzen van verzekeraars vergeleken met bron en datum."],"vize-turk":["Voor Turkse staatsburgers: visumregels voor 198 landen","Visumvrij, visum bij aankomst, e-visum of consulair visum met een Turks paspoort; de tekst van het Turkse ministerie van Buitenlandse Zaken letterlijk."],"yunan-adalari":["Voor Turkse staatsburgers: visum bij aankomst op Griekse eilanden","12 eilanden, maximaal 7 dagen, een jaar vanaf 31 maart 2026; volgens het Griekse ministerie van Buitenlandse Zaken."],"vize-giris":["Naar Turkije: welke paspoorten een visum nodig hebben","Voor elke nationaliteit: visumvrij, e-visum of consulair visum voor Turkije; tekst van het Turkse ministerie, in 5 talen."],"tr-konsolosluk":["Turkse consulaten en ambassades","256 Turkse vertegenwoordigingen in 146 landen, te zoeken op land of stad, elk met officiële website. Lijst van het Turkse ministerie van Buitenlandse Zaken."],"yabanci-konsolosluk":["Buitenlandse consulaten in Turkije","Ambassades en consulaten van 169 landen in Turkije: adres, telefoon, e-mail, openingstijden; filter op stad."],"uyari-turk":["Reiswaarschuwingen voor Turkse burgers","Landenwaarschuwingen van het Turkse ministerie van Buitenlandse Zaken: veiligheid, epidemieën, natuurrampen."],"tavsiye":["Officiële reisadviezen van regeringen","Adviezen van de Amerikaanse, Britse, Duitse en Canadese regering aan hun burgers, per land en gedateerd (238 landen). Zegt een regering „niet reizen” (bv. Afghanistan), dan zie je dat hier."],"uyari-yabanci":["Tips voor bezoekers van Turkije","Actuele waarschuwingen en praktische tips voor toeristen in Turkije, in veel talen."],"pratik":["Praktische onderwerpen per land","Directe links naar officieel advies over geld, oplichting, taxi's, alcohol, kleding, fotograferen en criminaliteit voor 226 landen; notities over contant geld voor geselecteerde landen."],"kontrol":["Checklist per soort reis","Kies vliegtuig, auto, bus of veerboot; paspoort, visum, Turkse vertrekheffing (1.250 TL), aangifte van contant geld, groene kaart en douanevrijstellingen staan erbij met officiële bronnen. Aparte lijsten voor Turkse burgers en bezoekers van Turkije."],"giris-sorun":["Problemen bij binnenkomst","Veelvoorkomende problemen aan grenzen en op luchthavens en de officiële oplossingen."],"esim":["Mobiel internet in het buitenland en eSIM","Buitenlandbundels van Turkse providers en eSIM-apps met prijzen, gesorteerd op lirawaarde; in Turkije geblokkeerde aanbieders zijn gemarkeerd."],"sila":["Vignetten, tol en snelheidslimieten per land","Officiële vignet- en tolprijzen, snelheidslimieten, verplichte uitrusting en wekelijkse brandstofprijzen in Europese transitlanden; drie routes tot in Turkije."],"kapilar":["Tussen Turkije en Europa: grensovergangen","De landgrensovergangen van Turkije met Bulgarije en Griekenland, met hun naam aan de andere kant."],"yol-liste":["Tussen Turkije en Europa: checklist voor vertrek","Paspoort, groene kaart, vignetten, HGS-tag voor Turkse snelwegen, uitrusting; afvinken."],"yakit":["Tanken in het buitenland","EU-pomplabels (cirkel benzine, vierkant diesel, ruit gas), de juiste brandstof kiezen, wat te doen bij verkeerd tanken; uit officiële bronnen."],"kapi-yogunluk":["Wachttijdmeldingen aan de grens","Meldingen als „İpsala is druk, neem Pazarkule”. We zoeken een officiële realtime bron."],"yesil-kart":["Prijzen groene kaart","Geen verkoop; prijsvergelijking met bron en datum."],"meteoroloji":["Weerwaarschuwingen","Officiële live waarschuwingskaarten voor Turkije (MGM), Europa (Meteoalarm) en wereldwijd (WMO), betekenis van de kleuren, tips voor auto en vliegtuig."],"grev":["Stakingen en verstoringen","Recht op compensatie in de EU bij staking van luchtvaartpersoneel (uitspraak EU-Hof), de officiële stakingskalender van Italië, wat te doen op stakingsdagen."],"firmalar-ulasim":["Betrouwbare bus- en veerbootmaatschappijen","Bedrijven met gecontroleerde vergunning."],"ucus":["Vliegacties volgen","We volgen acties van luchtvaartmaatschappijen en laten het je weten."],"doviz":["Geld en valuta","Belangrijke tips: bank of wisselkantoor, pin of contant; actuele koersen en geld onderweg."],"otel":["Betrouwbare hotels","Door reizigers aanbevolen verblijven in Europa."],"yemek":["Eten en drinken","Betrouwbare eetgelegenheden langs de route."],"turistik":["Historische plekken en bezienswaardigheden","Wat je kunt zien onderweg en in steden."],"etkinlik":["Actuele evenementen per stad","Komende concerten, festivals, tentoonstellingen en sportevenementen in Turkije, per stad (Turks ministerie van Cultuur en Toerisme, GoTürkiye). Andere landen volgen zodra officiële bronnen zijn gecontroleerd."],"ingilizce":["Hoeveel mensen Engels spreken","Aandeel mensen dat Engels spreekt in de 27 EU-landen (Europese Commissie, Eurobarometer 2024) en kennis van vreemde talen in 31 landen, waaronder Turkije (Eurostat 2022)."],"guvenli-yerler":["Betrouwbare plekken en buurten in Turkije","Betrouwbare plekken per stad en regio, te beginnen met Istanbul; ook voor buitenlandse bezoekers, in veel talen."],"sohbet":["Chatkanalen","Kanalen voor houders van een groen paspoort, Turken in het buitenland, landen en routes."],"yol-uyari":["Waarschuwing van onderweg sturen","Lange wachtrij aan de grens, uitbraak, staking, nepwebsite of afgesloten weg? Laat het ons weten; we publiceren wat we met een officiële bron bevestigen. Geen persoonsgegevens nodig."],"bulusma":["Meetups","Meetups per stad voor groepen zoals Erasmus- en universiteitsstudenten."],"paylasim":["Plekken en routes delen","Reizigers delen hotels, routes en eetgelegenheden; gemodereerd."],"acente":["Reisbureaus met gecontroleerde vergunning","Bureaus waarvan het TÜRSAB-vergunningsnummer is gecontroleerd; betaald abonnement."],"ortaklik":["Partnerlinks","Officiële verkoopkanalen en duidelijk vermelde partnerschappen in neutrale vergelijkingen."],"para-ipucu":["Geld onderweg: kaart of contant, bank of wisselkantoor","EU-regel over omrekenkosten bij kaartbetaling, europayments, erkende wisselkantoren in Turkije, grenzen voor aangifte van contant geld; uit officiële bronnen."],"salgin":["Uitbraak- en gezondheidsmeldingen","De actuele uitbraakmeldingen van de Amerikaanse CDC (23) met niveau, te zoeken op land of ziekte; ECDC voor Europa. Officiële bronnen, gedateerd."],"seyahat-asi":["Reisvaccinaties en gezondheidscentra","Reisgezondheidscentra van het Turkse ministerie van Volksgezondheid, 4–6 weken voor vertrek gaan, internationaal vaccinatiebewijs en informatielijn 444 77 34."],"seyahatim":["Mijn reizen: meldingen voor uw reis","Vul land, data en vervoer in; visum, reisadviezen, grensovergangen, weer, stakingen en nieuwe officiële wijzigingen op één scherm. Meldingen en locatie optioneel; uw gegevens blijven op uw apparaat."],"yesil-pasaport":["Voor Turkse staatsburgers: groen, grijs en zwart paspoort","Visa met Turkse bijzondere (groen), dienst- (grijs) en diplomatieke (zwart) paspoorten; tekst van het ministerie en de officiële EU-vrijstellingslijst."],"havalimani":["Wanneer naar het vliegveld?","Officieel aankomstadvies voor de luchthavens van Istanbul, Sabiha Gökçen, Ankara, İzmir en Antalya, rekenhulp voor de laatste aankomsttijd en links naar vluchten, parkeren en kaarten."],"etias-eta":["ETIAS bestaat nog niet, de Britse ETA wel","Het Europese ETIAS is niet gestart; een site die er nu geld voor vraagt is niet officieel. De Britse ETA kost 20 pond, alleen via officiële kanalen; bronnen EU en GOV.UK."]}},"es":{"ad":"Español","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"Inicio","nav":"Secciones","lang":"Idioma","live":"Disponible","prep":"En preparación","plan":"Previsto","eyebrow":"Para cada pasaporte y cada ruta","h1":"Información de viaje, de la fuente oficial","lede":"Visados, fronteras, carreteras y planificación del viaje en un solo lugar. Cada dato indica su fuente oficial y la fecha de nuestra última comprobación.","now":"Disponible ahora","sections":"Secciones de la guía","principle":"<b>Nuestro principio:<\/b> no publicamos información que no podamos comprobar en un sitio oficial; lo que aún no está comprobado se marca claramente como «por verificar». No vendemos seguros ni cartas verdes; solo los comparamos.","secEyebrow":"Sección de la guía","legLive":"disponible","legPrep":"en preparación","legPlan":"en cola","open":"Abrir","footer":"Prototipo de VeroTrip. Cada dato está vinculado a una fuente oficial; lo que no la tiene se marca «por verificar». VeroTrip no está afiliado a ningún organismo oficial.","onlyIn":"Esta sección está disponible por ahora en:","back":"Volver","navs":{"guven":"Confianza","yol":"Carretera","planlama":"Planificar","topluluk":"Comunidad","firmalar":"Empresas"},"trust":["Cada dato enlazado a una fuente oficial","Fecha de última revisión en cada línea","No vendemos visados ni billetes; la publicidad está claramente señalada"],"skip":"Ir al contenido","theme":{"auto":"Tema: automático","light":"Tema: claro","dark":"Tema: oscuro"}},"sec":{"guven":["Confianza e información oficial","Visados, países sin visado, sitios oficiales, aduanas, seguros y avisos de viaje."],"yol":["La carretera y el viaje a casa","En coche y en avión: rutas, peajes, pasos fronterizos, avisos meteorológicos y de huelgas."],"planlama":["Planificación","Ofertas de vuelos, divisas, alojamiento, comida, eventos y lugares que ver."],"topluluk":["Comunidad","Canales donde los viajeros comparten experiencias y recomiendan lugares."],"firmalar":["Empresas","Agencias y empresas con licencia verificada; cómo se financia este sitio."]},"mod":{"dogrulayici":"¿Es oficial este sitio?","kara-yolu":"Carreteras de Europa y el viaje a casa","vize":"Información de visados","konsolosluk":"Consulados","basvuru":"Direcciones oficiales para solicitar visado","dil":"Conocimiento de idiomas","etkinlik":"Eventos actuales","tavsiye":"Recomendaciones oficiales de viaje","kontrol":"Lista de comprobación del viaje","pratik":"Dinero y combustible","esim":"Internet móvil en el extranjero","hava":"Tiempo y huelgas","saglik":"Brotes y salud","havalimani":"¿Cuándo llegar al aeropuerto?","yol-uyari":"Enviar un aviso desde la carretera","etias-eta":"ETIAS aún no existe, la ETA británica sí"},"f":{"dogrulayici":["¿Es oficial este sitio?","Comprueba si el sitio que abriste para una cita de visado, viñeta o e-visado es el oficial."],"gumruk":["Franquicias aduaneras","Límites de tabaco, alcohol, perfume, teléfonos y regalos al entrar en Turquía; según el Ministerio de Comercio turco."],"basvuru":["Para residentes en Turquía: dónde solicitar el visado Schengen","25 países Schengen: página oficial de visados, lugar de solicitud, dominios oficiales y representaciones en Turquía."],"evrak":["Listas de documentos para visados","Documentos necesarios por país y tipo de visado; cada línea con su fuente oficial y fecha."],"sigorta":["Precios de seguros médicos de viaje","Sin venta; precios de las aseguradoras comparados con fuente y fecha."],"vize-turk":["Para ciudadanos turcos: requisitos de visado de 198 países","Sin visado, visado a la llegada, visado electrónico o consular con pasaporte turco; texto del Ministerio turco de Exteriores, palabra por palabra."],"yunan-adalari":["Para ciudadanos turcos: visado a la llegada en islas griegas","12 islas, hasta 7 días, durante un año desde el 31 de marzo de 2026; según el Ministerio griego de Exteriores."],"vize-giris":["Viajar a Turquía: qué pasaportes necesitan visado","Para cada nacionalidad: sin visado, visado electrónico o consular para entrar en Turquía; texto del Ministerio turco, en 5 idiomas."],"tr-konsolosluk":["Consulados y embajadas de Turquía","256 representaciones turcas en 146 países, por país o ciudad, cada una con su web oficial. Lista del Ministerio de Asuntos Exteriores turco."],"yabanci-konsolosluk":["Consulados extranjeros en Turquía","Embajadas y consulados de 169 países en Turquía: dirección, teléfono, correo y horario; filtro por ciudad."],"uyari-turk":["Avisos de viaje para ciudadanos turcos","Avisos por país del Ministerio de Asuntos Exteriores turco: seguridad, epidemias, desastres naturales."],"tavsiye":["Recomendaciones oficiales de viaje de los gobiernos","Lo que los gobiernos de EE. UU., Reino Unido, Alemania y Canadá recomiendan a sus ciudadanos, país por país y con fecha (238 países). Si un gobierno dice «no viaje» (p. ej. Afganistán), lo verás aquí."],"uyari-yabanci":["Consejos para visitantes de Turquía","Avisos actuales y consejos prácticos para turistas en Turquía, en varios idiomas."],"pratik":["Temas prácticos por país","Enlaces directos a los avisos oficiales sobre dinero, estafas, taxis, alcohol, vestimenta, fotos y delincuencia en 226 países; notas sobre efectivo en países seleccionados."],"kontrol":["Lista según el tipo de viaje","Elige avión, coche, autobús o ferri; pasaporte, visado, tasa de salida de Turquía (1250 TL), declaración de efectivo, carta verde y franquicias aduaneras aparecen con sus fuentes oficiales. Listas distintas para ciudadanos turcos y visitantes de Turquía."],"giris-sorun":["Problemas a la entrada","Problemas frecuentes en fronteras y aeropuertos y las vías oficiales de solución."],"esim":["Internet móvil en el extranjero y eSIM","Paquetes internacionales de operadores turcos y apps de eSIM con precios, ordenados por valor en liras; se marcan los proveedores bloqueados en Turquía."],"sila":["Viñetas, peajes y límites de velocidad por país","Precios oficiales de viñetas y peajes, límites de velocidad, equipo obligatorio y precios semanales del combustible en los países de tránsito; tres rutas hasta Turquía."],"kapilar":["Entre Turquía y Europa: pasos fronterizos","Los pasos terrestres de Turquía con Bulgaria y Grecia, con su nombre al otro lado."],"yol-liste":["Entre Turquía y Europa: lista antes de salir","Pasaporte, carta verde, viñetas, etiqueta HGS para autopistas turcas, equipo; márquelo al avanzar."],"yakit":["Repostar en el extranjero","Etiquetas europeas (círculo gasolina, cuadrado diésel, rombo gas), elegir el combustible adecuado, qué hacer si te equivocas; fuentes oficiales."],"kapi-yogunluk":["Avisos de espera en fronteras","Avisos como «İpsala está saturado, usa Pazarkule». Buscamos una fuente oficial en tiempo real."],"yesil-kart":["Precios de la carta verde","Sin venta; comparación de precios con fuente y fecha."],"meteoroloji":["Avisos meteorológicos","Mapas oficiales de avisos en directo para Turquía (MGM), Europa (Meteoalarm) y el mundo (OMM), qué significan los colores y consejos para coche y avión."],"grev":["Huelgas y alteraciones del transporte","Derecho a compensación en la UE si hace huelga el personal de la aerolínea (sentencia del TJUE), calendario oficial de huelgas de Italia y qué hacer en días de huelga."],"firmalar-ulasim":["Empresas de autobús y ferri fiables","Empresas con licencia verificada."],"ucus":["Seguimiento de ofertas de vuelos","Seguimos las promociones de las aerolíneas y te avisamos."],"doviz":["Dinero y divisas","Consejos clave: banco o casa de cambio, tarjeta o efectivo; tipos actuales y dinero durante el viaje."],"otel":["Hoteles de confianza","Alojamientos en Europa recomendados por viajeros."],"yemek":["Comer y beber","Sitios de confianza para comer a lo largo de la ruta."],"turistik":["Lugares históricos y turísticos","Qué ver en la ruta y en las ciudades."],"etkinlik":["Eventos, ciudad por ciudad","Próximos conciertos, festivales, exposiciones y eventos deportivos en Turquía, por ciudad (Ministerio de Cultura y Turismo de Turquía, GoTürkiye). Otros países se añadirán al verificar fuentes oficiales de turismo."],"ingilizce":["Cuánta gente habla inglés","Porcentaje de personas que hablan inglés en los 27 países de la UE (Comisión Europea, Eurobarómetro 2024) y conocimiento de idiomas extranjeros en 31 países, incluida Turquía (Eurostat 2022)."],"guvenli-yerler":["Lugares y zonas de confianza en Turquía","Lugares de confianza por ciudad y región, empezando por Estambul; también para visitantes extranjeros, en varios idiomas."],"sohbet":["Canales de chat","Canales para titulares de pasaporte verde, la diáspora turca, países y rutas."],"yol-uyari":["Enviar un aviso desde la carretera","¿Larga espera en la frontera, brote, huelga, web falsa o carretera cortada? Avísanos; publicamos lo que confirmamos con una fuente oficial. Sin datos personales."],"bulusma":["Encuentros","Encuentros por ciudad para grupos como estudiantes Erasmus y universitarios."],"paylasim":["Compartir lugares y rutas","Los viajeros comparten hoteles, rutas y sitios para comer; moderado."],"acente":["Agencias con licencia verificada","Agencias cuyo número de licencia TÜRSAB se ha comprobado; suscripción de pago."],"ortaklik":["Enlaces de afiliados","Canales oficiales de venta y colaboraciones indicadas claramente en comparaciones neutrales."],"para-ipucu":["Dinero en ruta: tarjeta o efectivo, banco o casa de cambio","Norma de la UE sobre comisiones de conversión con tarjeta, pagos en euros, casas de cambio autorizadas en Turquía, límites de declaración de efectivo; fuentes oficiales."],"salgin":["Avisos de brotes y salud","Los avisos de brotes actuales de los CDC de EE. UU. (23) con su nivel, por país o enfermedad; el ECDC para Europa. Fuentes oficiales, con fecha."],"seyahat-asi":["Vacunas del viajero y centros de salud","Centros de salud del viajero del Ministerio de Sanidad turco, acudir 4–6 semanas antes, certificado internacional de vacunación y línea 444 77 34."],"seyahatim":["Mis viajes: avisos para su viaje","Indique país, fechas y medio de transporte; visado, avisos de los gobiernos, pasos fronterizos, meteorología, huelgas y nuevos cambios oficiales en una pantalla. Notificaciones y ubicación opcionales; sus datos se quedan en su dispositivo."],"yesil-pasaport":["Para ciudadanos turcos: pasaportes verde, gris y negro","Visados con pasaportes turcos especial (verde), de servicio (gris) y diplomático (negro); texto del Ministerio y lista oficial de exención de la UE."],"havalimani":["¿Cuándo llegar al aeropuerto?","Recomendación oficial de llegada para los aeropuertos de Estambul, Sabiha Gökçen, Ankara, Esmirna y Antalya, cálculo de la hora límite y enlaces a vuelos, aparcamiento y planos."],"etias-eta":["ETIAS aún no existe, la ETA británica sí","ETIAS no ha empezado: una web que cobra por él hoy no es oficial. La ETA británica cuesta 20 libras y solo por canales oficiales; fuentes UE y GOV.UK."]}},"it":{"ad":"Italiano","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"Home","nav":"Sezioni","lang":"Lingua","live":"Online","prep":"In lavorazione","plan":"Previsto","eyebrow":"Per ogni passaporto e ogni rotta","h1":"Info di viaggio, dalla fonte ufficiale","lede":"Visti, frontiere, strade e pianificazione del viaggio in un unico posto. Ogni informazione riporta la fonte ufficiale e la data dell’ultimo controllo.","now":"Disponibile ora","sections":"Le sezioni della guida","principle":"<b>Il nostro principio:<\/b> non pubblichiamo informazioni che non possiamo verificare su un sito ufficiale; ciò che non è ancora verificato è indicato chiaramente come «da verificare». Non vendiamo assicurazioni né carte verdi: le confrontiamo soltanto.","secEyebrow":"Sezione della guida","legLive":"disponibile","legPrep":"in lavorazione","legPlan":"in programma","open":"Apri","footer":"Prototipo di VeroTrip. Ogni informazione è collegata a una fonte ufficiale; se manca, è indicata come «da verificare». VeroTrip non è affiliato ad alcun ente ufficiale.","onlyIn":"Questa sezione è per ora disponibile in:","back":"Indietro","navs":{"guven":"Fiducia","yol":"Strada","planlama":"Pianificare","topluluk":"Comunità","firmalar":"Aziende"},"trust":["Ogni dato collegato a una fonte ufficiale","Data dell'ultimo controllo su ogni riga","Non vendiamo visti né biglietti; la pubblicità è chiaramente indicata"],"skip":"Vai al contenuto","theme":{"auto":"Tema: automatico","light":"Tema: chiaro","dark":"Tema: scuro"}},"sec":{"guven":["Affidabilità e informazioni ufficiali","Visti, paesi senza visto, siti ufficiali, dogana, assicurazione e avvisi di viaggio."],"yol":["La strada e il viaggio verso casa","In auto e in aereo: itinerari, pedaggi, valichi di frontiera, allerte meteo e scioperi."],"planlama":["Pianificazione","Offerte di volo, valuta, alloggi, cibo, eventi e luoghi da visitare."],"topluluk":["Comunità","Canali in cui i viaggiatori condividono esperienze e consigliano luoghi."],"firmalar":["Aziende","Agenzie e aziende con licenza verificata; il modello di ricavo del sito."]},"mod":{"dogrulayici":"Questo sito è ufficiale?","kara-yolu":"Strade d’Europa e viaggio verso casa","vize":"Informazioni sui visti","konsolosluk":"Consolati","basvuru":"Indirizzi ufficiali per la domanda di visto","dil":"Conoscenza delle lingue","etkinlik":"Eventi in corso","tavsiye":"Avvisi di viaggio ufficiali","kontrol":"Lista di controllo del viaggio","pratik":"Denaro e carburante","esim":"Internet mobile all'estero","hava":"Meteo e scioperi","saglik":"Epidemie e salute","havalimani":"Quando arrivare in aeroporto?","yol-uyari":"Invia una segnalazione dalla strada","etias-eta":"ETIAS non c'è ancora, l'ETA britannica sì"},"f":{"dogrulayici":["Questo sito è ufficiale?","Verifica se il sito aperto per un appuntamento per il visto, una vignetta o un e-visa è quello ufficiale."],"gumruk":["Franchigie doganali","Limiti per sigarette, alcol, profumi, telefoni e regali all’ingresso in Turchia; secondo il Ministero del Commercio turco."],"basvuru":["Per chi vive in Turchia: dove chiedere il visto Schengen","25 paesi Schengen: pagina ufficiale dei visti, luogo di presentazione, domini ufficiali e rappresentanze in Turchia."],"evrak":["Elenchi dei documenti per il visto","Documenti richiesti per paese e tipo di visto; ogni riga con fonte ufficiale e data."],"sigorta":["Prezzi delle assicurazioni sanitarie di viaggio","Nessuna vendita; prezzi delle compagnie confrontati con fonte e data."],"vize-turk":["Per i cittadini turchi: regole sui visti per 198 paesi","Senza visto, visto all'arrivo, e-visa o visto consolare con passaporto turco; testo del Ministero degli Esteri turco, parola per parola."],"yunan-adalari":["Per i cittadini turchi: visto all'arrivo nelle isole greche","12 isole, massimo 7 giorni, per un anno dal 31 marzo 2026; secondo il Ministero degli Esteri greco."],"vize-giris":["Viaggio in Turchia: quali passaporti richiedono il visto","Per ogni nazionalità: senza visto, e-visa o visto consolare per entrare in Turchia; testo del Ministero turco, in 5 lingue."],"tr-konsolosluk":["Consolati e ambasciate turchi","256 rappresentanze turche in 146 paesi, per paese o città, ciascuna con il proprio sito ufficiale. Elenco del Ministero degli Esteri turco."],"yabanci-konsolosluk":["Consolati stranieri in Turchia","Ambasciate e consolati di 169 paesi in Turchia: indirizzo, telefono, e-mail, orari; filtro per città."],"uyari-turk":["Avvisi di viaggio per i cittadini turchi","Avvisi per paese del Ministero degli Esteri turco: sicurezza, epidemie, calamità naturali."],"tavsiye":["Avvisi di viaggio ufficiali dei governi","Gli avvisi dei governi di Stati Uniti, Regno Unito, Germania e Canada ai propri cittadini, paese per paese e datati (238 paesi). Se un governo dice «non andate» (es. Afghanistan), lo vedi qui."],"uyari-yabanci":["Consigli per chi visita la Turchia","Avvisi attuali e consigli pratici per i turisti in Turchia, in molte lingue."],"pratik":["Temi pratici per paese","Link diretti agli avvisi ufficiali su denaro, truffe, taxi, alcol, abbigliamento, foto e criminalità per 226 paesi; note sui contanti per alcuni paesi."],"kontrol":["Lista per tipo di viaggio","Scegli aereo, auto, autobus o traghetto; passaporto, visto, tassa di uscita turca (1.250 TL), dichiarazione dei contanti, carta verde e franchigie doganali sono elencati con fonti ufficiali. Liste separate per cittadini turchi e visitatori della Turchia."],"giris-sorun":["Problemi all’ingresso","Problemi frequenti a frontiere e aeroporti e le soluzioni ufficiali."],"esim":["Internet mobile all'estero ed eSIM","Pacchetti estero degli operatori turchi e app eSIM con prezzi, ordinati in lire; segnalati i fornitori bloccati in Turchia."],"sila":["Vignette, pedaggi e limiti per paese","Prezzi ufficiali di vignette e pedaggi, limiti di velocità, dotazioni obbligatorie e prezzi settimanali del carburante nei paesi di transito; tre percorsi fino alla Turchia."],"kapilar":["Tra Turchia ed Europa: valichi di frontiera","I valichi terrestri della Turchia con Bulgaria e Grecia, con il loro nome dall'altra parte."],"yol-liste":["Tra Turchia ed Europa: lista prima di partire","Passaporto, carta verde, vignette, HGS per le autostrade turche, dotazioni; spunta man mano."],"yakit":["Fare rifornimento all’estero","Etichette UE (cerchio benzina, quadrato gasolio, rombo gas), scegliere il carburante giusto, cosa fare se si sbaglia; fonti ufficiali."],"kapi-yogunluk":["Avvisi di attesa ai valichi","Avvisi come «İpsala è congestionato, usa Pazarkule». Stiamo cercando una fonte ufficiale in tempo reale."],"yesil-kart":["Prezzi della carta verde","Nessuna vendita; confronto dei prezzi con fonte e data."],"meteoroloji":["Allerte meteo","Mappe ufficiali di allerta in tempo reale per Turchia (MGM), Europa (Meteoalarm) e mondo (OMM), significato dei colori, consigli per auto e aereo."],"grev":["Scioperi e disagi nei trasporti","Diritto alla compensazione nell'UE in caso di sciopero del personale della compagnia (sentenza della Corte UE), calendario ufficiale degli scioperi in Italia, cosa fare nei giorni di sciopero."],"firmalar-ulasim":["Compagnie di autobus e traghetti affidabili","Aziende con licenza verificata."],"ucus":["Monitoraggio offerte di volo","Seguiamo le promozioni delle compagnie aeree e ti avvisiamo."],"doviz":["Soldi e valuta","Consigli chiave: banca o cambiavalute, carta o contanti; tassi attuali e denaro in viaggio."],"otel":["Hotel affidabili","Alloggi in Europa consigliati dai viaggiatori."],"yemek":["Mangiare e bere","Locali affidabili lungo il percorso."],"turistik":["Luoghi storici e turistici","Cosa vedere lungo il percorso e in città."],"etkinlik":["Eventi, città per città","Prossimi concerti, festival, mostre ed eventi sportivi in Turchia, per città (Ministero turco della Cultura e del Turismo, GoTürkiye). Altri paesi seguiranno quando le fonti turistiche ufficiali saranno verificate."],"ingilizce":["Quante persone parlano inglese","Quota di persone che parlano inglese nei 27 paesi UE (Commissione europea, Eurobarometro 2024) e conoscenza delle lingue straniere in 31 paesi, Turchia inclusa (Eurostat 2022)."],"guvenli-yerler":["Luoghi e zone affidabili in Turchia","Luoghi affidabili per città e regione, a partire da Istanbul; anche per i visitatori stranieri, in molte lingue."],"sohbet":["Canali di chat","Canali per titolari di passaporto verde, turchi all’estero, paesi e itinerari."],"yol-uyari":["Invia una segnalazione dalla strada","Lunga attesa al confine, focolaio, sciopero, sito falso o strada chiusa? Segnalacelo; pubblichiamo ciò che confermiamo con una fonte ufficiale. Nessun dato personale."],"bulusma":["Incontri","Incontri città per città per gruppi come studenti Erasmus e universitari."],"paylasim":["Condivisione di luoghi e itinerari","I viaggiatori condividono hotel, itinerari e locali; moderato."],"acente":["Agenzie con licenza verificata","Agenzie il cui numero di licenza TÜRSAB è stato controllato; abbonamento a pagamento."],"ortaklik":["Link di affiliazione","Canali di vendita ufficiali e partnership indicate chiaramente nei confronti neutrali."],"para-ipucu":["Denaro in viaggio: carta o contanti, banca o cambiavalute","Regola UE sulle commissioni di conversione con carta, pagamenti in euro, cambiavalute autorizzati in Turchia, soglie di dichiarazione dei contanti; fonti ufficiali."],"salgin":["Avvisi di epidemia e salute","Gli avvisi di epidemia attuali dei CDC statunitensi (23) con il livello, cercabili per paese o malattia; l'ECDC per l'Europa. Fonti ufficiali, datate."],"seyahat-asi":["Vaccini per il viaggio e centri sanitari","Centri di medicina dei viaggi del ministero della Salute turco, rivolgersi 4–6 settimane prima, certificato internazionale di vaccinazione e linea 444 77 34."],"seyahatim":["I miei viaggi: avvisi per il tuo viaggio","Inserisci paese, date e mezzo; visto, avvisi dei governi, valichi, meteo, scioperi e nuove modifiche ufficiali in un'unica schermata. Notifiche e posizione facoltative; i dati restano sul tuo dispositivo."],"yesil-pasaport":["Per i cittadini turchi: passaporti verde, grigio e nero","Visti con passaporti turchi speciale (verde), di servizio (grigio) e diplomatico (nero); testo del Ministero e lista ufficiale UE di esenzione."],"havalimani":["Quando arrivare in aeroporto?","Consiglio ufficiale di arrivo per gli aeroporti di Istanbul, Sabiha Gökçen, Ankara, Smirne e Antalya, calcolo dell’orario limite e link a voli, parcheggi e mappe."],"etias-eta":["ETIAS non c'è ancora, l'ETA britannica sì","L'ETIAS europeo non è partito: un sito che oggi lo fa pagare non è ufficiale. L'ETA britannica costa 20 sterline, solo dai canali ufficiali; fonti UE e GOV.UK."]}},"ru":{"ad":"Русский","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"Главная","nav":"Разделы","lang":"Язык","live":"Доступно","prep":"В работе","plan":"Запланировано","eyebrow":"Для любого паспорта и любого маршрута","h1":"Информация для поездки — из официальных источников","lede":"Визы, границы, дороги и планирование поездки в одном месте. У каждого сведения указан официальный источник и дата нашей последней проверки.","now":"Доступно сейчас","sections":"Разделы путеводителя","principle":"<b>Наш принцип:<\/b> мы не публикуем сведения, которые не можем проверить на официальном сайте; непроверенное явно помечено «требует проверки». Мы не продаём страховки и «зелёные карты», а только сравниваем их.","secEyebrow":"Раздел путеводителя","legLive":"доступно","legPrep":"в работе","legPlan":"в очереди","open":"Открыть","footer":"Прототип VeroTrip. Каждое сведение связано с официальным источником; без источника оно помечено «требует проверки». VeroTrip не связан ни с одним государственным органом.","onlyIn":"Этот раздел пока доступен на:","back":"Назад","navs":{"guven":"Доверие","yol":"Дорога","planlama":"Планы","topluluk":"Сообщество","firmalar":"Компании"},"trust":["Каждый факт со ссылкой на официальный источник","Дата последней проверки в каждой строке","Мы не продаём визы и билеты; реклама чётко помечена"],"skip":"К содержанию","theme":{"auto":"Тема: авто","light":"Тема: светлая","dark":"Тема: тёмная"}},"sec":{"guven":["Надёжная официальная информация","Визы, безвизовые страны, официальные сайты, таможня, страховка и предупреждения для путешественников."],"yol":["Дороги и путь домой","На машине и самолёте: маршруты, платные дороги, пункты пропуска, предупреждения о погоде и забастовках."],"planlama":["Планирование","Акции авиакомпаний, валюта, жильё, еда, мероприятия и достопримечательности."],"topluluk":["Сообщество","Каналы, где путешественники делятся опытом и советуют места."],"firmalar":["Компании","Агентства и компании с проверенной лицензией; как зарабатывает сайт."]},"mod":{"dogrulayici":"Это официальный сайт?","kara-yolu":"Дороги Европы и путь домой","vize":"Визовая информация","konsolosluk":"Консульства","basvuru":"Официальные адреса подачи на визу","dil":"Знание языков","etkinlik":"Текущие мероприятия","tavsiye":"Официальные рекомендации для путешественников","kontrol":"Чек-лист поездки","pratik":"Деньги и топливо","esim":"Мобильный интернет за границей","hava":"Погода и забастовки","saglik":"Вспышки и здоровье","havalimani":"Когда приезжать в аэропорт?","yol-uyari":"Сообщить о проблеме в пути","etias-eta":"ETIAS ещё не работает, британская ETA уже действует"},"f":{"dogrulayici":["Это официальный сайт?","Проверьте, официальный ли сайт, который вы открыли для записи на визу, виньетки или электронной визы."],"gumruk":["Таможенные нормы","Нормы ввоза сигарет, алкоголя, парфюмерии, телефонов и подарков в Турцию; по данным Министерства торговли Турции."],"basvuru":["Для живущих в Турции: где подавать на шенгенскую визу","25 стран Шенгена: официальная визовая страница, место подачи, официальные домены и представительства в Турции."],"evrak":["Списки документов на визу","Необходимые документы по стране и типу визы; у каждой строки официальный источник и дата."],"sigorta":["Цены на медицинскую страховку для поездок","Без продаж; цены страховщиков сравниваются с источником и датой."],"vize-turk":["Для граждан Турции: визовые правила 198 стран","Без визы, виза по прибытии, электронная или консульская виза с турецким паспортом; текст МИД Турции дословно."],"yunan-adalari":["Для граждан Турции: виза по прибытии на греческие острова","12 островов, до 7 дней, на год с 31 марта 2026 года; по данным МИД Греции."],"vize-giris":["Поездка в Турцию: каким паспортам нужна виза","Для каждого гражданства: без визы, с электронной или консульской визой; текст МИД Турции на 5 языках."],"tr-konsolosluk":["Консульства и посольства Турции","256 турецких представительств в 146 странах, поиск по стране или городу, у каждого ссылка на официальный сайт. Список МИД Турции."],"yabanci-konsolosluk":["Иностранные консульства в Турции","Посольства и консульства 169 стран в Турции: адрес, телефон, e-mail, часы работы; фильтр по городу."],"uyari-turk":["Предупреждения для граждан Турции","Предупреждения МИД Турции по странам: безопасность, эпидемии, стихийные бедствия."],"tavsiye":["Официальные рекомендации правительств","Рекомендации правительств США, Великобритании, Германии и Канады своим гражданам, по странам и с датами (238 стран). Если правительство говорит «не ездите» (например, Афганистан), вы увидите это здесь."],"uyari-yabanci":["Советы для гостей Турции","Актуальные предупреждения и практические советы для туристов в Турции на многих языках."],"pratik":["Практические темы по странам","Прямые ссылки на официальные рекомендации о деньгах, мошенничестве, такси, алкоголе, одежде, фотосъёмке и преступности для 226 стран; заметки о наличных для отдельных стран."],"kontrol":["Чек-лист по типу поездки","Выберите самолёт, автомобиль, автобус или паром; паспорт, виза, сбор за выезд из Турции (1 250 TL), декларация наличных, Зелёная карта и беспошлинные нормы перечислены с официальными источниками. Отдельные списки для граждан Турции и гостей страны."],"giris-sorun":["Проблемы при въезде","Частые проблемы на границах и в аэропортах и официальные способы их решения."],"esim":["Мобильный интернет за границей и eSIM","Роуминг-пакеты турецких операторов и eSIM-приложения с ценами, по возрастанию в лирах; заблокированные в Турции провайдеры отмечены."],"sila":["Виньетки, платные дороги и лимиты скорости по странам","Официальные цены виньеток и платных дорог, ограничения скорости, обязательное снаряжение и еженедельные цены на топливо в транзитных странах; три маршрута до Турции."],"kapilar":["Между Турцией и Европой: пункты пропуска","Сухопутные пункты пропуска Турции на границе с Болгарией и Грецией, с названиями на другой стороне."],"yol-liste":["Между Турцией и Европой: список перед выездом","Паспорт, зелёная карта, виньетки, HGS для турецких автомагистралей, снаряжение; отмечайте по ходу."],"yakit":["Заправка за границей","Маркировка на колонках ЕС (круг — бензин, квадрат — дизель, ромб — газ), выбор подходящего топлива, что делать, если залили не то; из официальных источников."],"kapi-yogunluk":["Предупреждения об очередях на границе","Сообщения вроде «в Ипсале очередь, езжайте через Пазаркуле». Ищем официальный источник данных в реальном времени."],"yesil-kart":["Цены на «зелёную карту»","Без продаж; сравнение цен с источником и датой."],"meteoroloji":["Погодные предупреждения","Официальные карты предупреждений в реальном времени для Турции (MGM), Европы (Meteoalarm) и мира (ВМО), значение цветов, советы для автомобилистов и авиапассажиров."],"grev":["Забастовки и сбои транспорта","Право на компенсацию в ЕС при забастовке персонала авиакомпании (решение Суда ЕС), официальный календарь забастовок Италии, что делать в дни забастовок."],"firmalar-ulasim":["Надёжные автобусные и паромные компании","Компании с проверенной лицензией."],"ucus":["Отслеживание акций авиакомпаний","Следим за акциями авиакомпаний и сообщаем вам."],"doviz":["Деньги и валюта","Важные советы: банк или обменник, карта или наличные; актуальные курсы и деньги в дороге."],"otel":["Надёжные отели","Жильё в Европе по рекомендациям путешественников."],"yemek":["Где поесть","Надёжные заведения по маршруту."],"turistik":["Исторические места и достопримечательности","Что посмотреть по пути и в городах."],"etkinlik":["Мероприятия по городам","Ближайшие концерты, фестивали, выставки и спортивные события в Турции по городам (Министерство культуры и туризма Турции, GoTürkiye). Другие страны добавим по мере проверки официальных источников."],"ingilizce":["Сколько людей говорят по-английски","Доля говорящих по-английски в 27 странах ЕС (Европейская комиссия, Евробарометр 2024) и владение иностранными языками в 31 стране, включая Турцию (Евростат 2022)."],"guvenli-yerler":["Надёжные места и районы Турции","Надёжные места по городам и регионам, начиная со Стамбула; и для иностранных гостей, на многих языках."],"sohbet":["Чаты","Каналы для владельцев зелёного паспорта, турок за рубежом, по странам и маршрутам."],"yol-uyari":["Сообщить о проблеме в пути","Долгая очередь на границе, вспышка болезни, забастовка, поддельный сайт или закрытая дорога? Сообщите нам; публикуем то, что подтверждено официальным источником. Личные данные не нужны."],"bulusma":["Встречи","Встречи по городам для групп, например студентов Erasmus и университетов."],"paylasim":["Обмен местами и маршрутами","Путешественники делятся отелями, маршрутами и заведениями; с модерацией."],"acente":["Агентства с проверенной лицензией","Агентства, чей номер лицензии TÜRSAB проверен; платная подписка."],"ortaklik":["Партнёрские ссылки","Официальные каналы продаж и партнёрства, явно указанные в нейтральных сравнениях."],"para-ipucu":["Деньги в дороге: карта или наличные, банк или обменник","Правило ЕС о комиссии за конвертацию по картам, платежи в евро, лицензированные обменники в Турции, лимиты декларирования наличных; из официальных источников."],"salgin":["Предупреждения о вспышках и здоровье","Текущие предупреждения CDC США о вспышках (23) с уровнями, поиск по стране или болезни; ECDC для Европы. Официальные источники с датой."],"seyahat-asi":["Прививки для поездок и центры здоровья","Центры здоровья путешественников Минздрава Турции, обращение за 4–6 недель, международное свидетельство о вакцинации и линия 444 77 34."],"seyahatim":["Мои поездки: предупреждения для вашей поездки","Укажите страну, даты и транспорт: виза, рекомендации правительств, пункты пропуска, погода, забастовки и новые официальные изменения на одном экране. Уведомления и геолокация по желанию; данные остаются на устройстве."],"yesil-pasaport":["Для граждан Турции: зелёный, серый и чёрный паспорта","Визы для турецких специальных (зелёных), служебных (серых) и дипломатических (чёрных) паспортов; текст МИД и официальный список ЕС."],"havalimani":["Когда приезжать в аэропорт?","Официальные рекомендации по времени прибытия для аэропортов Стамбула, Сабихи Гёкчен, Анкары, Измира и Антальи, расчёт крайнего времени и ссылки на рейсы, парковку и схемы."],"etias-eta":["ETIAS ещё не работает, британская ETA уже действует","Европейское ETIAS не запущено: сайт, который берёт за него деньги, неофициальный. Британская ETA стоит 20 фунтов, только через официальные каналы; источники ЕС и GOV.UK."]}},"ar":{"ad":"العربية","dir":"rtl","ui":{"brand":"Vero<i>Trip<\/i>","home":"الرئيسية","nav":"الأقسام","lang":"اللغة","live":"متاح","prep":"قيد الإعداد","plan":"مخطط له","eyebrow":"لكل جواز سفر ولكل وجهة","h1":"معلومات السفر من مصدرها الرسمي","lede":"التأشيرات والحدود والطرق وتخطيط الرحلة في مكان واحد. مع كل معلومة نذكر مصدرها الرسمي وتاريخ آخر تحقق.","now":"متاح الآن","sections":"أقسام الدليل","principle":"<b>مبدؤنا:<\/b> لا ننشر معلومة لا نستطيع التحقق منها على موقع رسمي، وما لم يُتحقق منه بعد نضع عليه علامة «قيد التحقق» بوضوح. لا نبيع التأمين ولا البطاقة الخضراء، بل نقارن فقط.","secEyebrow":"قسم من الدليل","legLive":"متاح","legPrep":"قيد العمل","legPlan":"في القائمة","open":"فتح","footer":"نسخة تجريبية من VeroTrip. كل معلومة مرتبطة بمصدر رسمي، وما ليس له مصدر يحمل علامة «قيد التحقق». ‏VeroTrip غير تابع لأي جهة رسمية.","onlyIn":"هذا القسم متاح حاليًا بـ:","back":"رجوع","navs":{"guven":"الثقة","yol":"الطريق","planlama":"التخطيط","topluluk":"المجتمع","firmalar":"الشركات"},"trust":["كل معلومة مرتبطة بمصدر رسمي","تاريخ آخر تحقق في كل سطر","لا نبيع تأشيرات أو تذاكر؛ والإعلانات موضّحة بوضوح"],"skip":"انتقل إلى المحتوى","theme":{"auto":"المظهر: تلقائي","light":"المظهر: فاتح","dark":"المظهر: داكن"}},"sec":{"guven":["الثقة والمعلومات الرسمية","التأشيرات، والدول المعفاة من التأشيرة، والمواقع الرسمية، والجمارك، والتأمين، وتحذيرات السفر."],"yol":["الطريق والعودة إلى الوطن","السفر بالسيارة والطائرة: المسارات، ورسوم الطرق، والمعابر الحدودية، وتنبيهات الطقس والإضرابات."],"planlama":["التخطيط","عروض الطيران، والعملات، والإقامة، والطعام، والفعاليات، والأماكن السياحية."],"topluluk":["المجتمع","قنوات يتبادل فيها المسافرون تجاربهم ويقترحون الأماكن."],"firmalar":["الشركات","وكالات وشركات موثّقة الترخيص، ونموذج دخل الموقع."]},"mod":{"dogrulayici":"هل هذا الموقع رسمي؟","kara-yolu":"طرق أوروبا والعودة إلى الوطن","vize":"معلومات التأشيرة","konsolosluk":"القنصليات","basvuru":"العناوين الرسمية لطلبات التأشيرة","dil":"إتقان اللغات","etkinlik":"الفعاليات الحالية","tavsiye":"نصائح السفر الرسمية","kontrol":"قائمة تحقق السفر","pratik":"المال والوقود","esim":"الإنترنت في الخارج","hava":"الطقس والإضرابات","saglik":"الأوبئة والصحة","havalimani":"متى أصل إلى المطار؟","yol-uyari":"أرسل تنبيهًا من الطريق","etias-eta":"نظام ETIAS لم يبدأ بعد، أما ETA البريطاني فقائم"},"f":{"dogrulayici":["هل هذا الموقع رسمي؟","تحقق مما إذا كان الموقع الذي فتحته لموعد التأشيرة أو الملصق أو التأشيرة الإلكترونية هو الموقع الرسمي."],"gumruk":["الحدود الجمركية","الحدود المسموح بها للسجائر والكحول والعطور والهواتف والهدايا عند دخول تركيا؛ وفق وزارة التجارة التركية."],"basvuru":["للمقيمين في تركيا: أين تقدّم طلب تأشيرة شنغن","25 دولة من شنغن: صفحة التأشيرة الرسمية ومكان التقديم والنطاقات الرسمية والبعثات في تركيا."],"evrak":["قوائم مستندات التأشيرة","المستندات المطلوبة حسب الدولة ونوع التأشيرة؛ لكل سطر مصدر رسمي وتاريخ."],"sigorta":["أسعار التأمين الصحي للسفر","لا بيع؛ مقارنة أسعار شركات التأمين مع المصدر والتاريخ."],"vize-turk":["للمواطنين الأتراك: قواعد التأشيرة في 198 دولة","دون تأشيرة أو تأشيرة عند الوصول أو تأشيرة إلكترونية أو قنصلية بجواز السفر التركي؛ نص وزارة الخارجية التركية حرفيًا."],"yunan-adalari":["للمواطنين الأتراك: تأشيرة عند الوصول إلى الجزر اليونانية","12 جزيرة، حتى 7 أيام، لمدة عام من 31 مارس 2026؛ وفق وزارة الخارجية اليونانية."],"vize-giris":["السفر إلى تركيا: أي الجوازات تحتاج تأشيرة","لكل جنسية: دخول تركيا دون تأشيرة أو بتأشيرة إلكترونية أو قنصلية؛ نص وزارة الخارجية التركية بخمس لغات."],"tr-konsolosluk":["القنصليات والسفارات التركية","256 بعثة تركية في 146 دولة، بحث حسب الدولة أو المدينة، ولكل منها رابط موقعها الرسمي. قائمة وزارة الخارجية التركية."],"yabanci-konsolosluk":["القنصليات الأجنبية في تركيا","سفارات وقنصليات 169 دولة في تركيا: العنوان والهاتف والبريد وساعات العمل؛ تصفية حسب المدينة."],"uyari-turk":["تحذيرات السفر للمواطنين الأتراك","تحذيرات وزارة الخارجية التركية حسب الدولة: الأمن، والأوبئة، والكوارث الطبيعية."],"tavsiye":["نصائح السفر الرسمية للحكومات","ما تنصح به حكومات الولايات المتحدة والمملكة المتحدة وألمانيا وكندا مواطنيها، حسب البلد ومع التاريخ (238 دولة). إذا قالت حكومة «لا تسافر» (مثل أفغانستان) فستراه هنا."],"uyari-yabanci":["نصائح لزوار تركيا","تحذيرات حالية ونصائح عملية للسياح في تركيا، بعدة لغات."],"pratik":["مواضيع عملية حسب البلد","روابط مباشرة إلى النصائح الرسمية عن المال والاحتيال وسيارات الأجرة والكحول واللباس والتصوير والجريمة في 226 بلدًا؛ وملاحظات عن النقد لبلدان مختارة."],"kontrol":["قائمة تحقق حسب نوع الرحلة","اختر الطائرة أو السيارة أو الحافلة أو العبّارة؛ تظهر خطوات مثل الجواز والتأشيرة ورسم الخروج من تركيا (1٬250 ليرة) والتصريح بالنقود والبطاقة الخضراء والإعفاءات الجمركية مع مصادرها الرسمية. قوائم منفصلة للمواطنين الأتراك وزوار تركيا."],"giris-sorun":["مشكلات عند الدخول","مشكلات شائعة على الحدود وفي المطارات وطرق حلها الرسمية."],"esim":["الإنترنت في الخارج وeSIM","باقات التجوال لدى المشغّلين الأتراك وتطبيقات eSIM بأسعارها مرتّبة بالليرة؛ مع تمييز المزوّدين المحجوبين في تركيا."],"sila":["الملصقات ورسوم الطرق وحدود السرعة حسب البلد","أسعار الملصقات ورسوم الطرق الرسمية وحدود السرعة والمعدات الإلزامية وأسعار الوقود الأسبوعية في دول العبور الأوروبية؛ ثلاثة طرق حتى تركيا."],"kapilar":["بين تركيا وأوروبا: المعابر الحدودية","المعابر البرية لتركيا مع بلغاريا واليونان، بأسمائها على الجانب الآخر."],"yol-liste":["بين تركيا وأوروبا: قائمة ما قبل الانطلاق","جواز السفر، البطاقة الخضراء، الملصقات، HGS للطرق السريعة التركية، المعدات؛ ضع علامة أثناء التقدم."],"yakit":["التزود بالوقود في الخارج","ملصقات المضخات الأوروبية (دائرة للبنزين، مربع للديزل، معين للغاز)، واختيار الوقود المناسب، وما العمل عند الخطأ؛ من مصادر رسمية."],"kapi-yogunluk":["تنبيهات الازدحام على الحدود","تنبيهات مثل «إبسالا مزدحم، استخدم بازاركولي». نبحث عن مصدر رسمي للبيانات اللحظية."],"yesil-kart":["أسعار البطاقة الخضراء","لا بيع؛ مقارنة الأسعار مع المصدر والتاريخ."],"meteoroloji":["تحذيرات الطقس","خرائط تحذير رسمية مباشرة لتركيا (MGM) وأوروبا (Meteoalarm) والعالم (WMO)، ومعنى الألوان، ونصائح للمسافرين بالسيارة والطائرة."],"grev":["الإضرابات واضطراب النقل","حقك في التعويض في الاتحاد الأوروبي عند إضراب موظفي شركة الطيران (حكم محكمة العدل الأوروبية)، والتقويم الرسمي للإضرابات في إيطاليا، وما تفعله في أيام الإضراب."],"firmalar-ulasim":["شركات حافلات وعبّارات موثوقة","شركات موثّقة الترخيص."],"ucus":["متابعة عروض الطيران","نتابع عروض شركات الطيران ونخبرك بها."],"doviz":["المال والعملات","نصائح أساسية: البنك أم مكتب الصرافة، البطاقة أم النقد؛ الأسعار الحالية واستخدام المال أثناء السفر."],"otel":["فنادق موثوقة","أماكن إقامة في أوروبا يوصي بها المسافرون."],"yemek":["الطعام والشراب","أماكن موثوقة لتناول الطعام على طول المسار."],"turistik":["الأماكن التاريخية والسياحية","ما يمكن زيارته على الطريق وفي المدن."],"etkinlik":["الفعاليات حسب المدينة","الحفلات والمهرجانات والمعارض والفعاليات الرياضية القادمة في تركيا حسب المدينة (وزارة الثقافة والسياحة التركية، GoTürkiye). تُضاف دول أخرى بعد التحقق من مصادر السياحة الرسمية."],"ingilizce":["كم شخصًا يتحدث الإنجليزية","نسبة من يتحدثون الإنجليزية في دول الاتحاد الأوروبي الـ27 (المفوضية الأوروبية، يوروباروميتر 2024) ومعرفة اللغات الأجنبية في 31 دولة منها تركيا (يوروستات 2022)."],"guvenli-yerler":["أماكن ومناطق موثوقة في تركيا","أماكن موثوقة حسب المدينة والمنطقة، بدءًا من إسطنبول؛ للزوار الأجانب أيضًا، بعدة لغات."],"sohbet":["قنوات الدردشة","قنوات لحاملي الجواز الأخضر، والأتراك في الخارج، والدول والمسارات."],"yol-uyari":["أرسل تنبيهًا من الطريق","انتظار طويل على الحدود، أو تفشّي مرض، أو إضراب، أو موقع مزيف، أو طريق مغلق؟ أخبرنا؛ ننشر ما نؤكده بمصدر رسمي. لا نحتاج إلى بيانات شخصية."],"bulusma":["لقاءات","لقاءات في كل مدينة لمجموعات مثل طلاب إيراسموس والجامعات."],"paylasim":["مشاركة الأماكن والمسارات","يشارك المسافرون الفنادق والمسارات وأماكن الطعام؛ مع إشراف."],"acente":["وكالات موثّقة الترخيص","وكالات تم التحقق من رقم ترخيصها لدى TÜRSAB؛ اشتراك مدفوع."],"ortaklik":["روابط الشراكة","قنوات البيع الرسمية والشراكات المعلنة بوضوح في المقارنات المحايدة."],"para-ipucu":["المال في الطريق: بطاقة أم نقد، بنك أم صرافة","قاعدة الاتحاد الأوروبي لرسوم التحويل بالبطاقة، ومدفوعات اليورو، ومكاتب الصرافة المرخّصة في تركيا، وحدود التصريح بالنقود؛ من مصادر رسمية."],"salgin":["تنبيهات التفشي والصحة","تنبيهات التفشي الحالية من CDC الأمريكية (23) بمستوياتها، مع البحث حسب البلد أو المرض؛ وECDC لأوروبا. مصادر رسمية مؤرخة."],"seyahat-asi":["لقاحات السفر والمراكز الصحية","مراكز صحة المسافرين التابعة لوزارة الصحة التركية، والمراجعة قبل السفر بـ4–6 أسابيع، والشهادة الدولية للتطعيم، وخط الاستشارات 444 77 34."],"seyahatim":["رحلاتي: تنبيهات خاصة برحلتك","أدخل البلد والتواريخ ووسيلة السفر؛ التأشيرة ونصائح الحكومات والمعابر والطقس والإضرابات والتغييرات الرسمية الجديدة في شاشة واحدة. الإشعارات والموقع اختيارية؛ تبقى بياناتك على جهازك."],"yesil-pasaport":["للمواطنين الأتراك: الجواز الأخضر والرمادي والأسود","التأشيرات للجوازات التركية الخاصة (الأخضر) والخدمة (الرمادي) والدبلوماسية (الأسود)؛ نص الوزارة وقائمة الإعفاء الرسمية للاتحاد الأوروبي."],"havalimani":["متى أصل إلى المطار؟","توصيات رسمية لوقت الوصول إلى مطارات إسطنبول وصبيحة كوكجن وأنقرة وإزمير وأنطاليا، وحاسبة لآخر موعد للوصول، وروابط للرحلات والمواقف والخرائط."],"etias-eta":["نظام ETIAS لم يبدأ بعد، أما ETA البريطاني فقائم","لم يبدأ ETIAS الأوروبي، وأي موقع يطلب مالاً مقابله اليوم ليس رسمياً. تكلفة ETA البريطاني 20 جنيهاً وعبر القنوات الرسمية فقط؛ المصادر: الاتحاد الأوروبي وGOV.UK."]}},"zh":{"ad":"中文","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"首页","nav":"栏目","lang":"语言","live":"已上线","prep":"准备中","plan":"计划中","eyebrow":"适用于每本护照、每条路线","h1":"出行信息，源自官方","lede":"签证、边境、道路和行程规划集中在一处。每条信息都注明官方来源和我们最近一次核实的日期。","now":"现在可用","sections":"指南栏目","principle":"<b>我们的原则：<\/b>无法在官方网站上核实的信息我们不发布；尚未核实的内容会明确标注“待核实”。我们不销售保险或绿卡，只做比较。","secEyebrow":"指南栏目","legLive":"可用","legPrep":"制作中","legPlan":"已排期","open":"打开","footer":"VeroTrip 原型版本。每条信息都链接到官方来源；没有来源的标注为“待核实”。VeroTrip 与任何官方机构无关。","onlyIn":"本栏目目前提供的语言：","back":"返回","navs":{"guven":"可信信息","yol":"公路","planlama":"规划","topluluk":"社区","firmalar":"企业"},"trust":["每条信息都链接官方来源","每行都注明最后核对日期","我们不出售签证或机票；广告均有明确标注"],"skip":"跳到正文","theme":{"auto":"主题：自动","light":"主题：浅色","dark":"主题：深色"}},"sec":{"guven":["可靠的官方信息","签证、免签国家、官方网站、海关、保险和旅行警告。"],"yol":["公路与回乡之路","自驾和航空出行：路线、通行费、边境口岸、天气和罢工提醒。"],"planlama":["行程规划","机票优惠、货币、住宿、餐饮、活动和景点。"],"topluluk":["社区","旅行者分享经验、推荐地点的频道。"],"firmalar":["企业","经过执照核实的旅行社和公司；本站的收入模式。"]},"mod":{"dogrulayici":"这个网站是官方的吗？","kara-yolu":"欧洲公路与回乡之路","vize":"签证信息","konsolosluk":"领事馆","basvuru":"官方签证申请地址","dil":"语言能力","etkinlik":"近期活动","tavsiye":"官方旅行建议","kontrol":"旅行清单","pratik":"钱与燃油","esim":"境外上网","hava":"天气与罢工","saglik":"疫情与健康","havalimani":"什么时候到机场？","yol-uyari":"发送路上提醒","etias-eta":"ETIAS 尚未启用，英国 ETA 已实施"},"f":{"dogrulayici":["这个网站是官方的吗？","检查您打开的签证预约、公路通行证或电子签证网站是否为官方网站。"],"gumruk":["海关免税限额","入境土耳其时香烟、酒类、香水、手机和礼品的限额；来自土耳其贸易部。"],"basvuru":["在土耳其居住者：申根签证在哪里申请","25 个申根国家：官方签证页面、递交地点、官方域名及驻土耳其使领馆。"],"evrak":["签证材料清单","按国家和签证类型列出所需材料；每一行都有官方来源和日期。"],"sigorta":["旅行医疗保险价格","不销售；按来源和日期比较各保险公司价格。"],"vize-turk":["土耳其公民：198 个国家的签证规定","持土耳其护照免签、落地签、电子签或领馆签证；逐字采用土耳其外交部文本。"],"yunan-adalari":["土耳其公民：希腊岛屿落地签","12 个岛屿，最多 7 天，自 2026 年 3 月 31 日起一年；依据希腊外交部。"],"vize-giris":["前往土耳其：哪些护照需要签证","各国公民入境土耳其免签、电子签或领馆签证；土耳其外交部文本，5 种语言。"],"tr-konsolosluk":["土耳其领事馆和大使馆","146个国家的256个土耳其使领馆，可按国家或城市搜索，均附官方网站链接。土耳其外交部名单。"],"yabanci-konsolosluk":["外国驻土耳其领事馆","169个国家驻土耳其的使领馆：地址、电话、电子邮件、办公时间；可按城市筛选。"],"uyari-turk":["土耳其公民旅行警告","土耳其外交部按国家发布的警告：安全、疫情、自然灾害。"],"tavsiye":["各国政府的官方旅行建议","美国、英国、德国和加拿大政府给本国公民的建议，按国家列出并注明日期（238个国家和地区）。如果某国政府要求“不要前往”（如阿富汗），您会在这里看到。"],"uyari-yabanci":["来土耳其游客须知","面向在土耳其游客的最新警告和实用建议，多种语言。"],"pratik":["按国家的实用主题","226 个国家关于货币、诈骗、出租车、酒精、着装、拍照和犯罪的官方建议直达链接；部分国家附现金提示。"],"kontrol":["按出行方式的清单","选择飞机、自驾、大巴或渡轮；护照、签证、土耳其出境费（1,250里拉）、现金申报、绿卡和免税额等事项连同官方来源一并列出。土耳其公民与赴土访客分别列出。"],"giris-sorun":["入境常见问题","边境和机场的常见问题及官方解决途径。"],"esim":["境外上网与 eSIM","土耳其运营商境外套餐与 eSIM 应用的价格，按里拉排序；标出在土耳其被屏蔽的服务商。"],"sila":["各国高速贴纸、通行费与限速","欧洲过境国家的官方高速贴纸和通行费、限速、必备装备及每周油价；通往土耳其的三条路线。"],"kapilar":["土耳其与欧洲之间：边境口岸","土耳其与保加利亚、希腊之间的陆路口岸，附对方一侧名称。"],"yol-liste":["土耳其与欧洲之间：出发前清单","护照、绿卡保险、高速贴纸、土耳其高速 HGS 标签、装备；逐项勾选。"],"yakit":["在国外加油","欧盟加油机标识（圆形汽油、方形柴油、菱形燃气）、为车辆选对燃油、加错油怎么办；来自官方来源。"],"kapi-yogunluk":["口岸排队提醒","例如“伊普萨拉拥堵，请走帕扎尔库莱”。正在寻找官方实时数据来源。"],"yesil-kart":["绿卡价格","不销售；按来源和日期比较价格。"],"meteoroloji":["天气预警","土耳其（MGM）、欧洲（Meteoalarm）和全球（WMO）的官方实时预警地图、颜色含义，以及自驾和乘机建议。"],"grev":["罢工与交通中断","航空公司员工罢工时在欧盟的赔偿权利（欧盟法院判决）、意大利官方罢工日历，以及罢工日的应对方法。"],"firmalar-ulasim":["可靠的大巴和渡轮公司","经过执照核实的公司。"],"ucus":["机票优惠追踪","我们关注航空公司的促销并通知您。"],"doviz":["钱与货币","关键建议：银行还是兑换处，刷卡还是现金；实时汇率和旅途中的用钱方式。"],"otel":["可靠的酒店","旅行者推荐的欧洲住宿。"],"yemek":["餐饮","沿途值得信赖的餐馆。"],"turistik":["历史与旅游景点","沿途和城市中值得一看的地方。"],"etkinlik":["各城市近期活动","土耳其各城市即将举行的音乐会、节庆、展览和体育赛事（土耳其文化和旅游部，GoTürkiye）。其他国家将在核实官方旅游来源后加入。"],"ingilizce":["多少人会说英语","欧盟27国会说英语的人口比例（欧盟委员会，2024年欧洲晴雨表）以及包括土耳其在内31国的外语能力（欧盟统计局2022）。"],"guvenli-yerler":["土耳其可靠的地点和区域","按城市和地区列出可靠地点，从伊斯坦布尔开始；也面向外国游客，多种语言。"],"sohbet":["聊天频道","面向绿色护照持有者、海外土耳其人、国家和路线的频道。"],"yol-uyari":["发送路上提醒","边境排长队、疫情、罢工、假冒网站或道路封闭？告诉我们；经官方来源核实后发布。无需个人信息。"],"bulusma":["聚会","按城市组织的聚会，例如伊拉斯谟交换生和大学生。"],"paylasim":["地点和路线分享","旅行者分享酒店、路线和餐馆；有人工审核。"],"acente":["执照已核实的旅行社","TÜRSAB执照号已核实的旅行社；付费订阅。"],"ortaklik":["合作链接","官方销售渠道，以及在中立比较中明确标注的合作关系。"],"para-ipucu":["途中用钱：刷卡还是现金，银行还是兑换点","欧盟刷卡货币兑换费用规定、欧元支付、土耳其持牌兑换点、现金申报限额；来自官方来源。"],"salgin":["疫情与健康通告","美国 CDC 当前的疫情通告（23 条）及其级别，可按国家或疾病搜索；欧洲参见 ECDC。官方来源，附日期。"],"seyahat-asi":["旅行疫苗与健康中心","土耳其卫生部旅行健康中心、出发前 4–6 周前往、国际预防接种证书及 444 77 34 咨询热线。"],"seyahatim":["我的行程：专属行程提醒","填写国家、日期和出行方式；签证、各国政府建议、边境口岸、天气、罢工和新发现的官方变更集中在一个页面。通知和定位可选；数据仅保存在您的设备上。"],"yesil-pasaport":["土耳其公民：绿色、灰色和黑色护照","土耳其特别（绿色）、公务（灰色）和外交（黑色）护照的签证；外交部文本及欧盟官方免签名单。"],"havalimani":["什么时候到机场？","伊斯坦布尔、萨比哈·格克琴、安卡拉、伊兹密尔和安塔利亚机场的官方到达建议、最晚到达时间计算，以及航班、停车和地图链接。"],"etias-eta":["ETIAS 尚未启用，英国 ETA 已实施","欧洲 ETIAS 尚未启动，今天为其收费的网站都不是官方网站。英国 ETA 费用 20 英镑，只能通过官方渠道申请；来源：欧盟和 GOV.UK。"]}},"ja":{"ad":"日本語","dir":"ltr","ui":{"brand":"Vero<i>Trip<\/i>","home":"ホーム","nav":"セクション","lang":"言語","live":"公開中","prep":"準備中","plan":"予定","eyebrow":"すべてのパスポート、すべてのルートに","h1":"旅の情報を、公式の情報源から","lede":"ビザ、国境、道路、旅行の計画を一か所にまとめています。すべての情報に公式の出典と最終確認日を記載しています。","now":"今すぐ使える機能","sections":"ガイドのセクション","principle":"<b>私たちの方針：<\/b>公式サイトで確認できない情報は掲載しません。未確認の内容には「確認中」とはっきり表示します。保険やグリーンカードは販売せず、比較のみを行います。","secEyebrow":"ガイドのセクション","legLive":"利用可能","legPrep":"作業中","legPlan":"予定","open":"開く","footer":"VeroTrip 試作版です。すべての情報は公式の出典にリンクしています。出典のないものは「確認中」と表示します。VeroTrip はいかなる公的機関とも関係ありません。","onlyIn":"このセクションの対応言語：","back":"戻る","navs":{"guven":"信頼","yol":"道路","planlama":"計画","topluluk":"コミュニティ","firmalar":"企業"},"trust":["すべての情報に公式の出典","各行に最終確認日","ビザや航空券は販売しません。広告は明確に表示します"],"skip":"本文へ移動","theme":{"auto":"テーマ：自動","light":"テーマ：ライト","dark":"テーマ：ダーク"}},"sec":{"guven":["信頼できる公式情報","ビザ、ビザ免除国、公式サイト、税関、保険、渡航警告。"],"yol":["道路と帰省ルート","車と飛行機の旅：ルート、通行料、国境検問所、天候とストライキの警報。"],"planlama":["旅の計画","航空券セール、通貨、宿泊、食事、イベント、観光地。"],"topluluk":["コミュニティ","旅行者が体験を共有し、場所をすすめ合うチャンネル。"],"firmalar":["事業者","免許を確認済みの旅行会社と企業。このサイトの収益モデル。"]},"mod":{"dogrulayici":"このサイトは公式？","kara-yolu":"ヨーロッパの道路と帰省ルート","vize":"ビザ情報","konsolosluk":"領事館","basvuru":"公式ビザ申請先","dil":"語学力","etkinlik":"最新イベント","tavsiye":"公式の渡航情報","kontrol":"旅行チェックリスト","pratik":"お金と燃料","esim":"海外でのネット","hava":"天気とストライキ","saglik":"感染症と健康","havalimani":"空港にはいつ着けばいい？","yol-uyari":"道中の情報を送る","etias-eta":"ETIASはまだ始まっていません、英国ETAは実施中"},"f":{"dogrulayici":["このサイトは公式？","ビザ予約、ビニエット、電子ビザのために開いたサイトが公式かどうかを確認できます。"],"gumruk":["免税範囲","トルコ入国時のたばこ、酒類、香水、携帯電話、土産品の上限。トルコ貿易省による。"],"basvuru":["トルコ在住者向け：シェンゲンビザの申請先","シェンゲン25か国：公式ビザページ、申請場所、公式ドメイン、トルコ国内の在外公館。"],"evrak":["ビザ必要書類リスト","国とビザの種類ごとの必要書類。各行に公式の出典と日付。"],"sigorta":["海外旅行保険の価格","販売はしません。保険会社の価格を出典と日付つきで比較します。"],"vize-turk":["トルコ国民向け：198か国のビザ規定","トルコ旅券でのビザ免除、到着ビザ、電子ビザ、領事館ビザ。トルコ外務省の文言をそのまま掲載。"],"yunan-adalari":["トルコ国民向け：ギリシャの島での到着ビザ","12の島、最長7日、2026年3月31日から1年間。ギリシャ外務省の発表による。"],"vize-giris":["トルコへ行く：ビザが必要な旅券","各国籍のトルコ入国：ビザ免除、電子ビザ、領事館ビザ。トルコ外務省の文言、5言語。"],"tr-konsolosluk":["トルコの領事館と大使館","146か国にある256のトルコ在外公館。国名や都市名で検索でき、それぞれ公式サイトへリンク。トルコ外務省のリスト。"],"yabanci-konsolosluk":["トルコにある外国の領事館","トルコにある169か国の大使館・領事館：住所、電話、メール、受付時間。都市で絞り込み可能。"],"uyari-turk":["トルコ国民向け渡航警告","トルコ外務省の国別警告：治安、感染症、自然災害。"],"tavsiye":["各国政府の公式渡航情報","米国・英国・ドイツ・カナダの政府が自国民に出している渡航情報を国別・日付付きで表示（238か国・地域）。ある政府が「渡航中止」としていれば（例：アフガニスタン）ここで分かります。"],"uyari-yabanci":["トルコを訪れる人への注意","トルコに来る旅行者向けの最新の警告と実用的なヒント。多言語対応。"],"pratik":["国別の実用トピック","226か国について、お金・詐欺・タクシー・酒類・服装・撮影・犯罪に関する公式情報への直接リンク。一部の国は現金メモ付き。"],"kontrol":["旅のタイプ別チェックリスト","飛行機・車・バス・フェリーを選ぶと、パスポート、ビザ、トルコ出国税（1,250リラ）、現金申告、グリーンカード、免税範囲などを公式の出典付きで表示。トルコ国民とトルコを訪れる人で別リスト。"],"giris-sorun":["入国時のトラブル","国境や空港でよくあるトラブルと公式の解決方法。"],"esim":["海外でのネットとeSIM","トルコの通信会社の海外パックとeSIMアプリを料金付きでリラ換算順に比較。トルコでブロックされている提供会社を表示。"],"sila":["国別のビニエット、通行料、制限速度","ヨーロッパの通過国の公式ビニエット・通行料、制限速度、必携装備、週ごとの燃料価格。トルコへの3ルート。"],"kapilar":["トルコとヨーロッパの間：国境検問所","ブルガリア・ギリシャとのトルコの陸路国境と、相手側での名称。"],"yol-liste":["トルコとヨーロッパの間：出発前チェックリスト","パスポート、グリーンカード、ビニエット、トルコの高速道路用HGS、装備。チェックしながら準備。"],"yakit":["海外での給油","EUの給油機ラベル（円はガソリン、四角はディーゼル、ひし形はガス）、車に合った燃料の選び方、給油を間違えたときの対処。公式ソースから。"],"kapi-yogunluk":["国境の混雑警報","「イプサラは混雑、パザルクレへ」といった警報。公式のリアルタイム情報源を探しています。"],"yesil-kart":["グリーンカードの価格","販売はしません。出典と日付つきの価格比較。"],"meteoroloji":["気象警報","トルコ（MGM）、欧州（Meteoalarm）、世界（WMO）の公式リアルタイム警報マップ、色の意味、車と飛行機で移動する人へのヒント。"],"grev":["ストライキと交通の乱れ","航空会社従業員のストライキ時のEUでの補償の権利（EU司法裁判所の判断）、イタリアの公式ストライキ日程、ストライキの日の対処法。"],"firmalar-ulasim":["信頼できるバス・フェリー会社","免許を確認済みの会社。"],"ucus":["航空券セールの追跡","航空会社のキャンペーンを追い、お知らせします。"],"doviz":["お金と両替","銀行か両替所か、カードか現金かといった重要な情報。最新レートと旅先でのお金の使い方。"],"otel":["信頼できるホテル","旅行者がすすめるヨーロッパの宿。"],"yemek":["飲食","ルート沿いの信頼できる飲食店。"],"turistik":["史跡と観光地","ルート上や都市の見どころ。"],"etkinlik":["都市別の最新イベント","トルコ各都市で予定されているコンサート、フェスティバル、展覧会、スポーツイベント（トルコ文化観光省、GoTürkiye）。他の国は公式観光情報の確認後に追加します。"],"ingilizce":["英語を話せる人の割合","EU27か国で英語を話せる人の割合（欧州委員会、ユーロバロメーター2024）と、トルコを含む31か国の外国語能力（ユーロスタット2022）。"],"guvenli-yerler":["トルコの信頼できる場所と地域","イスタンブールをはじめ、都市・地域ごとの信頼できる場所。外国人旅行者向けにも、多言語で。"],"sohbet":["チャットチャンネル","緑色の旅券の保持者、海外在住のトルコ人、国やルートごとのチャンネル。"],"yol-uyari":["道中の情報を送る","国境の長い待ち時間、感染症、ストライキ、偽サイト、通行止めなどをお知らせください。公式情報で確認できたものを公開します。個人情報は不要です。"],"bulusma":["交流会","エラスムスの学生や大学生などのグループの、都市ごとの交流会。"],"paylasim":["場所とルートの共有","旅行者がホテル、ルート、飲食店を共有。モデレーションあり。"],"acente":["免許確認済みの旅行会社","TÜRSAB登録番号を確認した旅行会社。有料サブスクリプション。"],"ortaklik":["アフィリエイトリンク","公式の販売チャネルと、中立的な比較の中で明示した提携。"],"para-ipucu":["旅先のお金：カードか現金か、銀行か両替所か","カード決済時の両替手数料に関するEUルール、ユーロ送金、トルコの認可両替所、現金申告の上限。公式ソースから。"],"salgin":["感染症・健康情報","米国CDCの現在の流行情報（23件）をレベルつきで、国名や病名で検索できます。欧州はECDC。公式情報源、日付つき。"],"seyahat-asi":["渡航ワクチンと健康センター","トルコ保健省の渡航者健康センター、出発4〜6週間前の相談、国際予防接種証明書、相談電話444 77 34。"],"seyahatim":["マイ旅行：あなたの旅行への注意情報","国、日程、移動手段を入力すると、ビザ、各国政府の渡航情報、国境検問所、天気、ストライキ、新たな公式の変更を1画面で確認できます。通知と位置情報は任意。データは端末内にのみ保存されます。"],"yesil-pasaport":["トルコ国民向け：緑・灰・黒の旅券","トルコの特別（緑）、公用（灰）、外交（黒）旅券のビザ。外務省の文言とEUの公式免除リスト。"],"havalimani":["空港にはいつ着けばいい？","イスタンブール、サビハ・ギョクチェン、アンカラ、イズミル、アンタルヤ各空港の公式な到着目安、最終到着時刻の計算、フライト・駐車場・地図へのリンク。"],"etias-eta":["ETIASはまだ始まっていません、英国ETAは実施中","欧州のETIASは未開始で、現在料金を求めるサイトは公式ではありません。英国ETAは20ポンドで公式窓口のみ。出典はEUとGOV.UK。"]}}};
const LANGS = ["tr","en","de","fr","nl","es","it","ru","ar","zh","ja"];
// Modüllerin hangi dillerde hazır olduğu; "*" tüm alt sekmeler. Hazır olmayan dilde modül Türkçe açılır ve not gösterilir.
const ALL = LANGS;
const MODLANG = {"seyahatim":{"*":ALL}, "dogrulayici":{"*":ALL}, "kara-yolu":{"*":ALL}, "basvuru":{"*":["tr"]},
  "vize":{"turk":["tr"], "giris":ALL}, "konsolosluk":{"yurtdisi":["tr"], "turkiyede":ALL},
  "dil":{"*":ALL}, "etkinlik":{"*":ALL}, "tavsiye":{"*":ALL}, "kontrol":{"*":ALL}, "pratik":{"*":ALL}, "esim":{"*":ALL}, "hava":{"*":ALL}, "saglik":{"*":ALL}, "havalimani":{"*":["tr","en"]}, "yol-uyari":{"*":ALL}, "etias-eta":{"*":ALL}};
let L = "tr";
try { const v = localStorage.getItem("site-lang") || localStorage.getItem("vize-lang"); if (LANGS.includes(v)) L = v; else { const n = (navigator.language||"").slice(0,2).toLowerCase(); if (LANGS.includes(n)) L = n; else L = "en"; } } catch(e) {}
// Yol tabanlı adresler (SEO): verotrip.com statik sayfaları window.VT_PAGE tanımlar, adres /<dil>/<rota>/ olur.
// Artifact önizlemesinde VT_PAGE yoktur, eski # adresleri kullanılır. Ayrıntı: kaynak/seo/uret.js
const VT = window.VT_PAGE || null, PATHS = !!VT;
const pathSeg = () => location.pathname.split("/").filter(Boolean);
if (PATHS && LANGS.includes(pathSeg()[0])) L = pathSeg()[0];
const pathFor = k => "/"+L+"/"+(k&&k!=="ana" ? k+"/" : "");
const toUrl = k => PATHS ? pathFor(k) : "#"+k;
const T = () => CEVIRI[L] || CEVIRI.tr;
const ui = k => (T().ui[k] ?? CEVIRI.en.ui[k] ?? CEVIRI.tr.ui[k]);
const fAd = f => f.k==="sihirbaz" && typeof WZ_UI!=="undefined" ? wz("t") : L==="tr" ? f.ad : ((T().f||{})[f.k]||(CEVIRI.en.f[f.k])||[f.ad])[0];
const fD = f => f.k==="sihirbaz" && typeof WZ_UI!=="undefined" ? wz("d") : L==="tr" ? f.d : ((T().f||{})[f.k]||(CEVIRI.en.f[f.k])||[0,f.d])[1];
// Ekrandaki bölüm ve grup düzeni yapi.json'dan gelir (tasarım katmanı). SECTIONS aşağıda özellik envanteridir.
const YAPI = {"_not":"Bilgi mimarisi: ekrandaki bölümler, gruplar ve kitle yolları. SECTIONS (shell.html) özellik envanteridir; burada her özellik anahtarı (k) bir gruba yerleştirilir. Yerleştirilmeyen özellik eski bölümüne denk gelen yeni bölümün \"Diğer\" grubunda görünür. Tasarım thread'i yönetir; yeni özellik eklerken k anahtarını uygun grubun ozellik listesine yazın.","bolumler":[{"id":"ulkeler","eski":[],"ad":{"tr":"Ülkeler","en":"Countries","de":"Länder","fr":"Pays","nl":"Landen","es":"Países","it":"Paesi","ru":"Страны","ar":"الدول","zh":"国家","ja":"国"},"nav":{"tr":"Ülkeler","en":"Countries","de":"Länder","fr":"Pays","nl":"Landen","es":"Países","it":"Paesi","ru":"Страны","ar":"الدول","zh":"国家","ja":"国"},"kisa":{"tr":"203 ülke, her biri tek sayfada: vize, başvuru, temsilcilik, uyarılar, para ve acil numara.","en":"203 countries, each on one page: visas, where to apply, embassies, advice, money and emergency number.","de":"203 Länder, jedes auf einer Seite: Visum, Antrag, Vertretungen, Hinweise, Geld und Notruf.","fr":"203 pays, chacun sur une page : visa, demande, ambassades, conseils, argent et urgences.","nl":"203 landen, elk op één pagina: visum, aanvraag, ambassades, adviezen, geld en noodnummer.","es":"203 países, cada uno en una página: visado, solicitud, embajadas, avisos, dinero y emergencias.","it":"203 paesi, ognuno in una pagina: visto, domanda, ambasciate, avvisi, soldi ed emergenze.","ru":"203 страны, каждая на одной странице: визы, подача, посольства, предупреждения, деньги и экстренный номер.","ar":"203 دولة، لكل منها صفحة واحدة: التأشيرة والتقديم والسفارات والتحذيرات والعملة ورقم الطوارئ.","zh":"203 个国家，每国一页：签证、申请、使领馆、提醒、货币和紧急电话。","ja":"203か国を1ページずつ：ビザ、申請先、在外公館、注意情報、通貨、緊急番号。"},"gruplar":[]},{"id":"pasaport","eski":["guven"],"ad":{"tr":"Vize ve pasaport","en":"Visas and passports","de":"Visum und Pass","fr":"Visas et passeports","nl":"Visum en paspoort","es":"Visados y pasaportes","it":"Visti e passaporti","ru":"Визы и паспорта","ar":"التأشيرات وجوازات السفر","zh":"签证与护照","ja":"ビザとパスポート"},"nav":{"tr":"Vize","en":"Visas","de":"Visum","fr":"Visas","nl":"Visum","es":"Visados","it":"Visti","ru":"Визы","ar":"التأشيرات","zh":"签证","ja":"ビザ"},"kisa":{"tr":"Hangi ülke vize ister, nereye başvurulur, açtığınız site resmi mi.","en":"Which countries need a visa, where to apply, and whether a website is official.","de":"Wo ein Visum nötig ist, wo man es beantragt und ob eine Website amtlich ist.","fr":"Quels pays exigent un visa, où déposer la demande et si un site est officiel.","nl":"Welke landen een visum vragen, waar u aanvraagt en of een site officieel is.","es":"Qué países exigen visado, dónde solicitarlo y si una web es oficial.","it":"Quali paesi chiedono il visto, dove fare domanda e se un sito è ufficiale.","ru":"Где нужна виза, куда подавать документы и официален ли сайт.","ar":"أي الدول تطلب تأشيرة، وأين تقدّم الطلب، وهل الموقع رسمي.","zh":"哪些国家需要签证、去哪里申请，以及网站是否官方。","ja":"どの国でビザが必要か、どこで申請するか、そのサイトが公式か。"},"gruplar":[{"id":"durum","ad":{"tr":"Vize durumu","en":"Visa requirements","de":"Visumpflicht","fr":"Obligation de visa","nl":"Visumplicht","es":"Requisitos de visado","it":"Obbligo di visto","ru":"Визовый режим","ar":"متطلبات التأشيرة","zh":"签证要求","ja":"ビザの要否"},"ozellik":["vize-turk","yesil-pasaport","yunan-adalari","vize-giris","etias-eta"]},{"id":"basvuru","ad":{"tr":"Başvuru ve evrak","en":"Applications and documents","de":"Antrag und Unterlagen","fr":"Demande et documents","nl":"Aanvraag en documenten","es":"Solicitud y documentos","it":"Domanda e documenti","ru":"Подача и документы","ar":"الطلب والمستندات","zh":"申请与材料","ja":"申請と書類"},"ozellik":["sihirbaz","basvuru","dogrulayici"]}]},{"id":"ucus","eski":[],"ad":{"tr":"Uçuş ve havalimanı","en":"Flights and airports","de":"Flug und Flughafen","fr":"Vols et aéroports","nl":"Vluchten en luchthavens","es":"Vuelos y aeropuertos","it":"Voli e aeroporti","ru":"Перелёты и аэропорты","ar":"الرحلات والمطارات","zh":"航班与机场","ja":"飛行機と空港"},"nav":{"tr":"Uçuş","en":"Flights","de":"Flug","fr":"Vols","nl":"Vluchten","es":"Vuelos","it":"Voli","ru":"Перелёты","ar":"الرحلات","zh":"航班","ja":"飛行機"},"kisa":{"tr":"Havalimanına ne zaman gitmeli, grevler ve uçuş aksamaları.","en":"When to leave for the airport, strikes and flight disruptions.","de":"Wann zum Flughafen, Streiks und Flugausfälle.","fr":"Quand partir pour l'aéroport, grèves et perturbations.","nl":"Wanneer naar de luchthaven, stakingen en verstoringen.","es":"Cuándo ir al aeropuerto, huelgas e incidencias.","it":"Quando andare in aeroporto, scioperi e disagi.","ru":"Когда ехать в аэропорт, забастовки и сбои рейсов.","ar":"متى تتوجه إلى المطار، والإضرابات واضطرابات الرحلات.","zh":"何时出发去机场、罢工与航班延误。","ja":"空港へ出る時間、ストライキと欠航・遅延。"},"gruplar":[{"id":"havalimani","ad":{"tr":"Havalimanı","en":"Airport","de":"Flughafen","fr":"Aéroport","nl":"Luchthaven","es":"Aeropuerto","it":"Aeroporto","ru":"Аэропорт","ar":"المطار","zh":"机场","ja":"空港"},"ozellik":["havalimani"]},{"id":"aksama","ad":{"tr":"Grevler ve aksamalar","en":"Strikes and disruptions","de":"Streiks und Störungen","fr":"Grèves et perturbations","nl":"Stakingen en verstoringen","es":"Huelgas e incidencias","it":"Scioperi e disagi","ru":"Забастовки и сбои","ar":"الإضرابات والاضطرابات","zh":"罢工与延误","ja":"ストと運航障害"},"ozellik":["grev"]}]},{"id":"yol","eski":[],"ad":{"tr":"Arabayla Avrupa'da yolculuk","en":"Driving in Europe","de":"Mit dem Auto durch Europa","fr":"L'Europe en voiture","nl":"Met de auto door Europa","es":"Europa en coche","it":"Europa in auto","ru":"На машине по Европе","ar":"أوروبا بالسيارة","zh":"自驾欧洲","ja":"車でヨーロッパ"},"nav":{"tr":"Kara yolu","en":"Road trip","de":"Autoreise","fr":"En voiture","nl":"Auto","es":"En coche","it":"In auto","ru":"Авто","ar":"بالسيارة","zh":"自驾","ja":"車"},"kisa":{"tr":"Ülke ülke vinyet ve otoyol ücretleri, hız limitleri, yakıt fiyatları ve pompa etiketleri; Türkiye ile Avrupa arasında yolculuk edenler için sınır kapıları ve kontrol listesi.","en":"Vignettes and tolls, speed limits, fuel prices and pump labels country by country; border crossings and a checklist for driving between Türkiye and Europe.","de":"Vignetten und Maut, Tempolimits, Spritpreise und Zapfsäulen-Kennzeichnung Land für Land; Grenzübergänge und Checkliste für Fahrten zwischen der Türkei und Europa.","fr":"Vignettes et péages, limitations de vitesse, prix et étiquettes du carburant pays par pays ; frontières et liste pour rouler entre la Türkiye et l'Europe.","nl":"Vignetten en tol, snelheidslimieten, brandstofprijzen en pomplabels per land; grensovergangen en checklist voor rijden tussen Turkije en Europa.","es":"Viñetas y peajes, límites de velocidad, precios y etiquetas del combustible por país; fronteras y lista para viajar en coche entre Turquía y Europa.","it":"Vignette e pedaggi, limiti di velocità, prezzi ed etichette del carburante paese per paese; valichi e lista per chi guida tra Turchia ed Europa.","ru":"Виньетки и платные дороги, ограничения скорости, цены и маркировка топлива по странам; границы и список для поездок между Турцией и Европой.","ar":"الملصقات ورسوم الطرق وحدود السرعة وأسعار الوقود وملصقات المضخات حسب البلد؛ المعابر وقائمة التحقق للسفر بالسيارة بين تركيا وأوروبا.","zh":"各国高速贴纸与通行费、限速、油价与加油枪标识；往返土耳其与欧洲的边境口岸和出发清单。","ja":"国別のビニエットと通行料、制限速度、燃料価格と給油ノズル表示。トルコとヨーロッパを車で行き来する人向けの国境とチェックリスト。"},"gruplar":[{"id":"kara","ad":{"tr":"Avrupa'da araç kullanmak","en":"Driving in Europe","de":"Autofahren in Europa","fr":"Conduire en Europe","nl":"Autorijden in Europa","es":"Conducir en Europa","it":"Guidare in Europa","ru":"Вождение в Европе","ar":"القيادة في أوروبا","zh":"在欧洲驾车","ja":"ヨーロッパでの運転"},"ozellik":["sila","yakit"]},{"id":"tr-avrupa","ad":{"tr":"Türkiye ile Avrupa arası","en":"Between Türkiye and Europe","de":"Zwischen der Türkei und Europa","fr":"Entre la Türkiye et l'Europe","nl":"Tussen Turkije en Europa","es":"Entre Turquía y Europa","it":"Tra Turchia ed Europa","ru":"Между Турцией и Европой","ar":"بين تركيا وأوروبا","zh":"土耳其与欧洲之间","ja":"トルコとヨーロッパの間"},"ozellik":["kapilar","yol-liste"]}]},{"id":"hazirlik","eski":["planlama"],"ad":{"tr":"Yolculuğa hazırlık","en":"Getting ready","de":"Reisevorbereitung","fr":"Préparer le voyage","nl":"Voorbereiding","es":"Preparar el viaje","it":"Prepararsi al viaggio","ru":"Подготовка к поездке","ar":"الاستعداد للسفر","zh":"行前准备","ja":"旅の準備"},"nav":{"tr":"Hazırlık","en":"Prepare","de":"Planen","fr":"Préparer","nl":"Plannen","es":"Preparar","it":"Preparare","ru":"Сборы","ar":"الاستعداد","zh":"准备","ja":"準備"},"kisa":{"tr":"Kişisel kontrol listesi, para ve döviz, gümrük, internet, aşılar ve şehir şehir etkinlikler.","en":"Personal checklist, money and exchange, customs, mobile data, vaccines and city events.","de":"Persönliche Checkliste, Geld und Umtausch, Zoll, Internet, Impfungen und Veranstaltungen.","fr":"Liste personnelle, argent et change, douane, internet, vaccins et événements.","nl":"Persoonlijke checklist, geld en wisselen, douane, internet, vaccinaties en evenementen.","es":"Lista personal, dinero y cambio, aduana, internet, vacunas y eventos.","it":"Lista personale, soldi e cambio, dogana, internet, vaccini ed eventi.","ru":"Личный список, деньги и обмен, таможня, связь, прививки и события.","ar":"قائمة شخصية، المال والصرف، الجمارك، الإنترنت، اللقاحات والفعاليات.","zh":"个人清单、货币与兑换、海关、上网、疫苗和城市活动。","ja":"個人チェックリスト、お金と両替、税関、通信、予防接種、イベント。"},"gruplar":[{"id":"liste","ad":{"tr":"Kontrol listesi","en":"Checklist","de":"Checkliste","fr":"Liste de contrôle","nl":"Checklist","es":"Lista de control","it":"Lista di controllo","ru":"Чек-лист","ar":"قائمة التحقق","zh":"清单","ja":"チェックリスト"},"ozellik":["kontrol"]},{"id":"para","ad":{"tr":"Para, gümrük ve internet","en":"Money, customs and data","de":"Geld, Zoll und Internet","fr":"Argent, douane et internet","nl":"Geld, douane en internet","es":"Dinero, aduana e internet","it":"Soldi, dogana e internet","ru":"Деньги, таможня и связь","ar":"المال والجمارك والإنترنت","zh":"货币、海关与上网","ja":"お金・税関・通信"},"ozellik":["para-ipucu","gumruk","esim"]},{"id":"saglik","ad":{"tr":"Sağlık","en":"Health","de":"Gesundheit","fr":"Santé","nl":"Gezondheid","es":"Salud","it":"Salute","ru":"Здоровье","ar":"الصحة","zh":"健康","ja":"健康"},"ozellik":["seyahat-asi"]},{"id":"gezi","ad":{"tr":"Gezi","en":"Things to do","de":"Erleben","fr":"À faire","nl":"Te doen","es":"Qué hacer","it":"Cosa fare","ru":"Чем заняться","ar":"ماذا تفعل","zh":"玩什么","ja":"楽しむ"},"ozellik":["etkinlik","ingilizce"]}]},{"id":"fiyat","ad":{"tr":"Fiyat karşılaştır","en":"Compare prices","de":"Preise vergleichen","fr":"Comparer les prix","nl":"Prijzen vergelijken","es":"Comparar precios","it":"Confronta i prezzi","ru":"Сравнение цен","ar":"مقارنة الأسعار","zh":"比较价格","ja":"料金を比較"},"nav":{"tr":"Fiyat","en":"Prices","de":"Preise","fr":"Prix","nl":"Prijzen","es":"Precios","it":"Prezzi","ru":"Цены","ar":"الأسعار","zh":"比价","ja":"料金"},"kisa":{"tr":"Araç kiralama fiyatlarını karşılaştırın. Rezervasyon ve sözleşme firmanın kendi sitesinde yapılır.","en":"Compare car rental prices. Booking and contract are made on the company's own website.","de":"Mietwagenpreise vergleichen. Buchung und Vertrag erfolgen auf der Website des Anbieters.","fr":"Comparez les prix de location de voiture. La réservation et le contrat se font sur le site de l'entreprise.","nl":"Vergelijk autohuurprijzen. Boeking en contract lopen via de website van het bedrijf.","es":"Compare precios de alquiler de coches. La reserva y el contrato se hacen en la web de la empresa.","it":"Confronta i prezzi del noleggio auto. Prenotazione e contratto avvengono sul sito dell'azienda.","ru":"Сравнение цен на аренду авто. Бронирование и договор оформляются на сайте компании.","ar":"قارن أسعار تأجير السيارات. يتم الحجز والعقد على موقع الشركة نفسها.","zh":"比较租车价格。预订和合同在该公司自己的网站上完成。","ja":"レンタカー料金を比較。予約と契約は各社のサイトで行われます。"},"gruplar":[]},{"id":"uyarilar","eski":[],"ad":{"tr":"Güvenlik ve uyarılar","en":"Safety and alerts","de":"Sicherheit und Warnungen","fr":"Sécurité et alertes","nl":"Veiligheid en waarschuwingen","es":"Seguridad y alertas","it":"Sicurezza e avvisi","ru":"Безопасность и предупреждения","ar":"السلامة والتنبيهات","zh":"安全与提醒","ja":"安全と警報"},"nav":{"tr":"Güvenlik","en":"Safety","de":"Sicherheit","fr":"Sécurité","nl":"Veiligheid","es":"Seguridad","it":"Sicurezza","ru":"Защита","ar":"السلامة","zh":"安全","ja":"安全"},"kisa":{"tr":"Kişisel uyarılar, resmî seyahat tavsiyeleri, hava ve salgın uyarıları, konsolosluklar.","en":"Personal alerts, official travel advice, weather and outbreak alerts, consulates.","de":"Persönliche Hinweise, amtliche Reisehinweise, Wetter- und Gesundheitswarnungen, Konsulate.","fr":"Alertes personnelles, conseils officiels, météo et épidémies, consulats.","nl":"Persoonlijke meldingen, officiële reisadviezen, weer- en gezondheidswaarschuwingen, consulaten.","es":"Alertas personales, avisos oficiales, clima y brotes, consulados.","it":"Avvisi personali, consigli ufficiali, meteo ed epidemie, consolati.","ru":"Личные оповещения, официальные рекомендации, погода и эпидемии, консульства.","ar":"تنبيهات شخصية، نصائح السفر الرسمية، الطقس والأوبئة، القنصليات.","zh":"个人提醒、官方旅行建议、天气与疫情、领事馆。","ja":"個人向け通知、公式渡航情報、気象・感染症、領事館。"},"gruplar":[{"id":"uyari","ad":{"tr":"Seyahat uyarıları","en":"Travel advice","de":"Reisehinweise","fr":"Conseils aux voyageurs","nl":"Reisadviezen","es":"Recomendaciones de viaje","it":"Consigli di viaggio","ru":"Рекомендации","ar":"نصائح السفر","zh":"旅行提醒","ja":"渡航情報"},"ozellik":["seyahatim","tavsiye","pratik","yol-uyari"]},{"id":"hava","ad":{"tr":"Hava ve sağlık","en":"Weather and health","de":"Wetter und Gesundheit","fr":"Météo et santé","nl":"Weer en gezondheid","es":"Clima y salud","it":"Meteo e salute","ru":"Погода и здоровье","ar":"الطقس والصحة","zh":"天气与健康","ja":"気象と健康"},"ozellik":["meteoroloji","salgin"]},{"id":"yardim","ad":{"tr":"Konsolosluk ve yardım","en":"Consulates and help","de":"Konsulate und Hilfe","fr":"Consulats et aide","nl":"Consulaten en hulp","es":"Consulados y ayuda","it":"Consolati e aiuto","ru":"Консульства и помощь","ar":"القنصليات والمساعدة","zh":"领事馆与求助","ja":"領事館と支援"},"ozellik":["tr-konsolosluk","yabanci-konsolosluk"]}]},{"id":"yakinda","gizli":1,"eski":["topluluk","firmalar"],"ad":{"tr":"Yakında","en":"Coming soon","de":"Demnächst","fr":"Bientôt","nl":"Binnenkort","es":"Próximamente","it":"Prossimamente","ru":"Скоро","ar":"قريباً","zh":"即将推出","ja":"近日公開"},"nav":{"tr":"Yakında","en":"Coming soon","de":"Demnächst","fr":"Bientôt","nl":"Binnenkort","es":"Próximamente","it":"Prossimamente","ru":"Скоро","ar":"قريباً","zh":"即将推出","ja":"近日公開"},"kisa":{"tr":"Üzerinde çalıştığımız özellikler. Hazır olan her şey menüde.","en":"Features we are working on. Everything that is ready is in the menu.","de":"Funktionen, an denen wir arbeiten. Alles Fertige steht im Menü.","fr":"Fonctions en préparation. Tout ce qui est prêt est dans le menu.","nl":"Functies waaraan we werken. Alles wat klaar is staat in het menu.","es":"Funciones en preparación. Todo lo que está listo está en el menú.","it":"Funzioni in lavorazione. Tutto ciò che è pronto è nel menu.","ru":"Функции в работе. Всё готовое — в меню.","ar":"ميزات نعمل عليها. كل ما هو جاهز موجود في القائمة.","zh":"我们正在开发的功能。已上线的都在菜单中。","ja":"準備中の機能です。公開済みのものはメニューにあります。"},"gruplar":[{"id":"plan","ad":null,"ozellik":["evrak","sigorta","uyari-turk","uyari-yabanci","giris-sorun","kapi-yogunluk","yesil-kart","firmalar-ulasim","ucus","doviz","otel","yemek","turistik","guvenli-yerler","sohbet","paylasim","bulusma","acente","ortaklik"]}]}],"kitle":[{"id":"cikis","ad":{"tr":"Türkiye'den yurt dışına","en":"Travelling from Türkiye","de":"Aus der Türkei ins Ausland","fr":"De la Türkiye vers l’étranger","nl":"Vanuit Türkiye naar het buitenland","es":"Desde Türkiye al extranjero","it":"Dalla Türkiye all’estero","ru":"Из Турции за границу","ar":"من تركيا إلى الخارج","zh":"从土耳其出境","ja":"トルコから海外へ"},"d":{"tr":"Türk pasaportuyla vize, başvuru adresi ve resmi uyarılar.","en":"Visas for Turkish passport holders, where to apply, official advice.","de":"Visa für türkische Pässe, Antragsstellen, amtliche Hinweise.","fr":"Visas pour passeports turcs, lieux de dépôt, conseils officiels.","nl":"Visa voor Turkse paspoorten, aanvraagadressen, officiële adviezen.","es":"Visados para pasaporte turco, dónde solicitar, avisos oficiales.","it":"Visti per passaporto turco, dove fare domanda, avvisi ufficiali.","ru":"Визы для турецкого паспорта, где подавать, официальные советы.","ar":"تأشيرات لحاملي الجواز التركي، أماكن التقديم، النصائح الرسمية.","zh":"土耳其护照签证、申请地点、官方提醒。","ja":"トルコ旅券のビザ、申請先、公式の注意情報。"},"ozellik":["vize-turk","yesil-pasaport","yunan-adalari","basvuru","dogrulayici","tavsiye","kontrol"]},{"id":"sila","ad":{"tr":"Arabayla Avrupa ve sıla yolu","en":"Driving between Europe and Türkiye","de":"Mit dem Auto zwischen Europa und der Türkei","fr":"En voiture entre l’Europe et la Türkiye","nl":"Met de auto tussen Europa en Türkiye","es":"En coche entre Europa y Türkiye","it":"In auto tra Europa e Türkiye","ru":"На машине между Европой и Турцией","ar":"بالسيارة بين أوروبا وتركيا","zh":"欧洲与土耳其之间自驾","ja":"車でヨーロッパとトルコを往復"},"d":{"tr":"Rota, vinyet ve otoyol ücretleri, sınır kapıları, gümrük.","en":"Routes, vignettes and tolls, border crossings, customs.","de":"Routen, Vignetten und Maut, Grenzübergänge, Zoll.","fr":"Itinéraires, vignettes et péages, frontières, douane.","nl":"Routes, vignetten en tol, grensovergangen, douane.","es":"Rutas, viñetas y peajes, fronteras, aduana.","it":"Percorsi, vignette e pedaggi, valichi, dogana.","ru":"Маршруты, виньетки и платные дороги, границы, таможня.","ar":"الطرق والرسوم، المعابر الحدودية، الجمارك.","zh":"路线、通行费、边境口岸、海关。","ja":"ルート、通行料、国境、税関。"},"ozellik":["sila","kapilar","gumruk","yakit","yol-liste"]},{"id":"gelen","ad":{"tr":"Türkiye'ye geliyorum","en":"Visiting Türkiye","de":"Reise in die Türkei","fr":"Venir en Türkiye","nl":"Naar Türkiye","es":"Viajar a Türkiye","it":"Venire in Türkiye","ru":"Поездка в Турцию","ar":"زيارة تركيا","zh":"前往土耳其","ja":"トルコを訪れる"},"d":{"tr":"Giriş vizesi, ülkenizin temsilciliği, etkinlikler, para.","en":"Entry visa, your country’s mission, events, money.","de":"Einreisevisum, Ihre Vertretung, Veranstaltungen, Geld.","fr":"Visa d’entrée, votre représentation, événements, argent.","nl":"Inreisvisum, uw ambassade, evenementen, geld.","es":"Visado de entrada, su embajada, eventos, dinero.","it":"Visto d’ingresso, la vostra ambasciata, eventi, soldi.","ru":"Въездная виза, ваше посольство, события, деньги.","ar":"تأشيرة الدخول، سفارة بلدك، الفعاليات، المال.","zh":"入境签证、本国使领馆、活动、货币。","ja":"入国ビザ、自国の公館、イベント、お金。"},"ozellik":["vize-giris","yabanci-konsolosluk","kontrol","etkinlik","para-ipucu"]}],"ui":{"tr":{"search":"Ne arıyorsunuz?","searchPh":"Ör. Yunanistan vizesi, gümrük, vinyet","none":"Bu aramayla eşleşen bir şey yok. Başka bir kelime deneyin.","start":"Size göre başlayın","soon":"Yakında","other":"Diğer","more":"tümü","ready":"hazır","planned":"planlı"},"en":{"search":"What are you looking for?","searchPh":"e.g. Greece visa, customs, vignette","none":"Nothing matches that search. Try another word.","start":"Start with your trip","soon":"Coming soon","other":"Other","more":"all","ready":"ready","planned":"planned"},"de":{"search":"Was suchen Sie?","searchPh":"z. B. Visum Griechenland, Zoll, Vignette","none":"Keine Treffer. Versuchen Sie ein anderes Wort.","start":"Ihre Reise zuerst","soon":"Demnächst","other":"Sonstiges","more":"alle","ready":"bereit","planned":"geplant"},"fr":{"search":"Que cherchez-vous ?","searchPh":"ex. visa Grèce, douane, vignette","none":"Aucun résultat. Essayez un autre mot.","start":"Selon votre voyage","soon":"Bientôt","other":"Autres","more":"tout","ready":"prêts","planned":"prévus"},"nl":{"search":"Waar zoekt u naar?","searchPh":"bijv. visum Griekenland, douane, vignet","none":"Geen resultaten. Probeer een ander woord.","start":"Begin bij uw reis","soon":"Binnenkort","other":"Overig","more":"alles","ready":"klaar","planned":"gepland"},"es":{"search":"¿Qué busca?","searchPh":"p. ej. visado Grecia, aduana, viñeta","none":"No hay resultados. Pruebe otra palabra.","start":"Según su viaje","soon":"Próximamente","other":"Otros","more":"todo","ready":"listos","planned":"previstos"},"it":{"search":"Che cosa cercate?","searchPh":"es. visto Grecia, dogana, vignetta","none":"Nessun risultato. Provate un’altra parola.","start":"In base al viaggio","soon":"Prossimamente","other":"Altro","more":"tutto","ready":"pronti","planned":"previsti"},"ru":{"search":"Что вы ищете?","searchPh":"напр. виза в Грецию, таможня, виньетка","none":"Ничего не найдено. Попробуйте другое слово.","start":"Начните со своей поездки","soon":"Скоро","other":"Другое","more":"все","ready":"готово","planned":"в планах"},"ar":{"search":"عمّ تبحث؟","searchPh":"مثلًا: تأشيرة اليونان، الجمارك","none":"لا توجد نتائج. جرّب كلمة أخرى.","start":"ابدأ حسب رحلتك","soon":"قريبًا","other":"أخرى","more":"الكل","ready":"جاهز","planned":"مخطط"},"zh":{"search":"您在找什么？","searchPh":"例如：希腊签证、海关、通行费","none":"没有匹配结果，请换个词试试。","start":"按行程开始","soon":"即将推出","other":"其他","more":"全部","ready":"可用","planned":"计划中"},"ja":{"search":"何をお探しですか？","searchPh":"例：ギリシャ ビザ、税関、通行料","none":"該当する項目がありません。別の言葉でお試しください。","start":"旅のタイプから探す","soon":"近日公開","other":"その他","more":"すべて","ready":"公開中","planned":"予定"}},"guncel":[{"t":"2026-03-31","href":"#vize","ad":{"tr":"Yunan adalarında kapıda vize bir yıl daha uzatıldı: 12 ada, en fazla 7 gün.","en":"Visa on arrival on 12 Greek islands extended for another year, up to 7 days (for Turkish citizens)."}},{"t":"2026-07","href":"#kara-yolu-giris","ad":{"tr":"Yabancı plakalı araçta ödenmemiş HGS borcu varsa Türkiye'den çıkış yapılamıyor.","en":"Foreign-plated cars with unpaid HGS toll debt cannot leave Türkiye."}},{"t":"2026-01-06","href":"#kara-yolu-kapilar","ad":{"tr":"AB Giriş-Çıkış Sistemi (EES) Bulgaristan kara kapılarında başladı; beklemeler uzayabilir.","en":"EU Entry/Exit System (EES) started at Bulgarian land borders; expect longer waits."}},{"t":"2025-07-10","href":"#esim","ad":{"tr":"Airalo, Holafly, Nomad ve Saily gibi eSIM sağlayıcılarına Türkiye'den erişim engellendi.","en":"eSIM providers such as Airalo, Holafly, Nomad and Saily are blocked in Türkiye."}}],"populer":["GR","IT","DE","FR","ES","NL","GB","US","GE","AE","JP","TH"]};
const yT = o => o ? (o[L] ?? o.en ?? o.tr) : "";
const yui = k => ((YAPI.ui[L]||{})[k] ?? YAPI.ui.en[k]);
const sAd = s => yT(s.ad);
const sKisa = s => yT(s.kisa);
const mAd = id => L==="tr" ? MODULES[id].ad : ((T().mod||{})[id] || MODULES[id].ad);
const modLangs = (id, sub) => { const m = MODLANG[id]||{"*":["tr"]}; return m[sub || DEF_SUB[id]] || m[String(sub||"").split("-")[0]] || m["*"] || ["tr"]; };
// Bu dilde olmayan modüle giden bağlantıyı gösterme (kart ise bağlantısız kutuya çevir).
const tkAd = x => L!=="tr" && x[3] ? x[3] : x[0];
const okL = k => { const id = Object.keys(MODULES).filter(m=>k===m||k.indexOf(m+"-")===0).sort((a,b)=>b.length-a.length)[0]; return !id || modLangs(id, k.slice(id.length+1)||undefined).includes(L); };
const langLinks = h => h.replace(/<a ([^>]*?)href="#([a-z0-9-]+)"([^>]*)>([\s\S]*?)<\/a>/g, (m, a1, k, a2, inner)=> okL(k) ? m : (/class="kpi/.test(a1+a2) ? '<div '+a1+a2+'>'+inner+'</div>' : ''));
const ST = {live:["live","live"], prep:["prep","prep"], plan:["plan","plan"]};
// Bölümler ve özellikler: Tuna'nın tüm fikirleri burada; hiçbiri elenmedi.
const SECTIONS = [
  {id:"guven", ad:"Güven ve resmi bilgi", kisa:"Vize, vizesiz ülkeler, resmi siteler, gümrük, sigorta ve seyahat uyarıları.", ozellik:[
    {k:"etias-eta", ad:"ETIAS henüz yok, UK ETA var: ödeme yapmadan önce okuyun", d:"Avrupa'nın ETIAS izni başlamadı, bugün ücret isteyen site resmî değil. Birleşik Krallık ETA'sı 20 sterlin ve yalnız resmî adresten; AB ve GOV.UK kaynaklı, 11 dilde.", s:"live", mod:"etias-eta"},
    {k:"dogrulayici", ad:"Bu site resmi mi?", d:"Vize randevusu, vinyet ya da e-vize için açtığınız sitenin resmi olup olmadığını kontrol edin.", s:"live", mod:"dogrulayici"},
    {k:"gumruk", ad:"Gümrük limitleri", d:"Türkiye'ye girişte sigara, alkol, parfüm, telefon ve hediyelik eşya sınırları; Ticaret Bakanlığı kaynaklı.", s:"live", mod:"kara-yolu", hash:"giris"},
    {k:"basvuru", kitle:"cikis", ad:"Türkiye'de oturanlar için: Schengen vizesi başvuru adresleri", d:"25 Schengen ülkesi: resmî vize sayfası, başvurunun yapıldığı yer, resmî alan adları ve Türkiye'deki temsilcilikler.", s:"live", mod:"basvuru", hash:"liste"},
    {k:"evrak", ad:"Vize evrak listeleri", d:"Ülkeye ve başvuru türüne göre evrak listesi; her satırda resmi kaynak ve tarih.", s:"plan"},
    {k:"sigorta", ad:"Seyahat sağlık sigortası fiyatları", d:"Satış yok; şirketlerin fiyatlarını kaynak ve tarihle karşılaştırma.", s:"plan"},
    {k:"vize-turk", kitle:"cikis", ad:"Türk vatandaşları için: 198 ülkenin vize durumu", d:"Türk pasaportuyla vizesiz, kapıda vize, e-vize ya da konsolosluktan vize; Dışişleri Bakanlığı'nın metni kelimesi kelimesine.", s:"live", mod:"vize", hash:"turk"},
    {k:"yesil-pasaport", kitle:"cikis", ad:"Türk vatandaşları için: yeşil, gri ve siyah pasaport", d:"Türk hususi (yeşil), hizmet (gri) ve diplomatik (siyah) pasaportla vize; Dışişleri metni ve AB'nin resmî muafiyet listesi.", s:"live", mod:"vize", hash:"yesil"},
    {k:"yunan-adalari", kitle:"cikis", ad:"Türk vatandaşları için: Yunan adalarında kapıda vize", d:"12 ada, en fazla 7 gün, 31 Mart 2026'dan itibaren bir yıl; Yunanistan Dışişleri'nin duyurusuna göre.", s:"live", mod:"vize", hash:"turk"},
    {k:"vize-giris", kitle:"gelen", ad:"Türkiye'ye gelenler: hangi pasaporta vize gerekir", d:"Her ülkenin vatandaşı için Türkiye'ye vizesiz, e-vizeyle ya da konsolosluk vizesiyle giriş; Dışişleri'nin metni, 5 dilde.", s:"live", mod:"vize", hash:"giris"},
    {k:"tr-konsolosluk", ad:"Türk konsoloslukları ve büyükelçilikleri", d:"146 ülkedeki 256 Türk temsilciliği, ülke ya da şehirle arayın; her birinin resmi sitesine bağlantı. Dışişleri Bakanlığı listesi.", s:"live", mod:"konsolosluk", hash:"yurtdisi"},
    {k:"yabanci-konsolosluk", ad:"Türkiye'deki yabancı konsolosluklar", d:"169 ülkenin Türkiye'deki büyükelçilik ve konsoloslukları: adres, telefon, e-posta, saatler; şehre göre süzülür. Türkçe, İngilizce, Almanca, Rusça, Arapça.", s:"live", mod:"konsolosluk", hash:"turkiyede"},
    {k:"uyari-turk", ad:"Türklere yurt dışı seyahat uyarıları", d:"Dışişleri'nin ülke uyarıları; güvenlik, salgın, doğal afet.", s:"plan"},
    {k:"seyahatim", ad:"Seyahatim: seyahatinize özel uyarılar", d:"Ülkeyi, tarihleri ve nasıl gideceğinizi girin; vize, hükümetlerin seyahat uyarıları, sınır kapıları, hava, grev ve nöbetçinin bulduğu resmi değişiklikler tek ekranda. İsterseniz bildirim ve konum; bilgileriniz yalnızca cihazınızda.", s:"live", mod:"seyahatim"},
    {k:"tavsiye", ad:"Ülkelerin resmi seyahat tavsiyeleri", d:"ABD, Birleşik Krallık, Almanya ve Kanada'nın kendi vatandaşlarına verdiği tavsiyeler, ülke ülke ve tarihli (238 ülke). Bir hükümet \"gitmeyin\" diyorsa (ör. Afganistan) burada görünür. T.C. Dışişleri uyarıları için konsolosluk.gov.tr.", s:"live", mod:"tavsiye"},
    {k:"uyari-yabanci", ad:"Yabancılara Türkiye uyarıları", d:"Türkiye'ye gelen turistler için güncel uyarılar ve dikkat edilecekler, birçok dilde.", s:"plan"},
    {k:"salgin", ad:"Salgın ve sağlık uyarıları", d:"ABD CDC'nin güncel salgın uyarıları (23) düzeyleriyle, ülkeye ya da hastalığa göre aranır; Avrupa için ECDC. Resmî kaynaklı ve tarihli.", s:"live", mod:"saglik", hash:"salgin"},
    {k:"pratik", ad:"Ülke ülke pratik uyarılar", d:"226 ülke için para, dolandırıcılık, taksi, alkol, kıyafet, fotoğraf ve suç gibi konularda resmî tavsiyeye doğrudan bağlantı; seçili ülkelerde para ve nakit notu.", s:"live", mod:"tavsiye"},
    {k:"kontrol", ad:"Yolculuk türüne göre kontrol listesi", d:"Uçak, araç, otobüs ya da feribot seçin; pasaport, vize, yurt dışı çıkış harcı (1.250 TL), nakit beyanı, yeşil kart, gümrük muafiyeti gibi adımlar resmî kaynaklarıyla listelenir. Türk vatandaşları ve Türkiye'ye gelen ziyaretçiler için ayrı.", s:"live", mod:"kontrol"},
    {k:"seyahat-asi", ad:"Seyahat aşıları ve sağlık merkezleri", d:"Sağlık Bakanlığı seyahat sağlığı merkezleri, yolculuktan 4–6 hafta önce başvuru, uluslararası aşı sertifikası ve 444 77 34 danışma hattı.", s:"live", mod:"saglik", hash:"asi"},
    {k:"giris-sorun", ad:"Girişte yaşanan sorunlar", d:"Sınırda ve havalimanında sık yaşanan sorunlar ve resmi çözüm yolları.", s:"plan"},
    {k:"esim", ad:"eSIM ve yurt dışında internet", d:"Türk operatörlerinin yurt dışı paketleri ve eSIM uygulamaları fiyatlarıyla, TL karşılığına göre sıralı; Türkiye'den erişimi engelli sağlayıcılar işaretli.", s:"live", mod:"esim"}
  ]},
  {id:"yol", ad:"Arabayla Avrupa'da yolculuk", kisa:"Arabayla ve uçakla yolculuk: rotalar, ücretler, sınır kapıları, hava durumu ve grev uyarıları.", ozellik:[
    {k:"sila", ad:"Ülke ülke vinyet, otoyol ücreti ve hız limitleri", d:"Avrupa'nın transit ülkelerinde resmî vinyet ve otoyol ücretleri, hız limitleri, zorunlu ekipman ve haftalık yakıt fiyatları; Türkiye'ye uzanan üç rota.", s:"live", mod:"kara-yolu", hash:"rota"},
    {k:"kapilar", ad:"Türkiye ile Avrupa arası: sınır kapıları", d:"Türkiye'nin Bulgaristan ve Yunanistan kara kapıları, karşı taraftaki adlarıyla.", s:"live", mod:"kara-yolu", hash:"kapilar"},
    {k:"yol-liste", ad:"Türkiye ile Avrupa arası: yola çıkmadan kontrol listesi", d:"Pasaport, yeşil kart, vinyet, Türkiye otoyolları için HGS, ekipman; işaretleyerek ilerleyin.", s:"live", mod:"kara-yolu", hash:"liste"},
    {k:"yakit", ad:"Yakıt alırken dikkat edilecekler", d:"AB pompa etiketleri (daire benzin, kare dizel, eşkenar dörtgen gaz), aracınıza uygun yakıtı seçme, yanlış yakıtta ne yapılır; resmî kaynaklardan.", s:"live", mod:"pratik", hash:"yakit"},
    {k:"kapi-yogunluk", ad:"Kapı yoğunluğu uyarıları ve anlık bildirim", d:"\"İpsala yoğun, Pazarkule'yi kullanın\" gibi uyarılar. Resmi anlık veri kaynağı aranıyor.", s:"plan"},
    {k:"yesil-kart", ad:"Yeşil kart fiyatları", d:"Satış yok; fiyat karşılaştırması, kaynak ve tarihle.", s:"plan"},
    {k:"meteoroloji", ad:"Meteoroloji uyarıları", d:"Türkiye (MGM), Avrupa (Meteoalarm) ve dünya (WMO) için resmî canlı uyarı haritaları, renklerin anlamı; araçla ve uçakla gidenlere öneriler.", s:"live", mod:"hava", hash:"hava"},
    {k:"grev", ad:"Grevler ve ulaşım aksamaları", d:"AB'de havayolu personeli grevinde tazminat hakkı (AB Adalet Divanı kararı), İtalya'nın resmî grev takvimi, grev günlerinde yapılacaklar.", s:"live", mod:"hava", hash:"grev"},
    {k:"firmalar-ulasim", ad:"Güvenilir otobüs ve feribot firmaları", d:"Belgesi doğrulanmış firmalar listesi.", s:"plan"}
  ]},
  {id:"planlama", ad:"Planlama", kisa:"Uçuş kampanyaları, döviz, konaklama, yeme içme, etkinlikler ve gezilecek yerler.", ozellik:[
    {k:"havalimani", ad:"Havalimanına ne zaman gitmeli?", d:"İstanbul, Sabiha Gökçen, Ankara, İzmir ve Antalya havalimanları: resmî varış önerisi, en geç varış saati hesabı; uçuş, otopark, ulaşım ve harita bağlantıları.", s:"live", mod:"havalimani", hash:""},
    {k:"ucus", ad:"Uçuş kampanya takibi", d:"Havayollarının kampanyalarını izleyip haber verme.", s:"plan"},
    {k:"doviz", ad:"Döviz", d:"Banka mı döviz bürosu mu, kart mı nakit mi gibi kritik bilgiler; güncel kurlar ve yolculukta para kullanımı.", s:"plan"},
    {k:"para-ipucu", ad:"Yolda para: kart mı nakit mi, banka mı döviz bürosu mu", d:"AB'de kartla öderken dönüşüm ücreti kuralı, euro ödemeleri, Türkiye'de yetkili döviz büroları, nakit beyan sınırları; resmî kaynaklardan.", s:"live", mod:"pratik", hash:"para"},
    {k:"otel", ad:"Güvenilir oteller", d:"Avrupa'da gezginlerin önerdiği konaklama yerleri.", s:"plan"},
    {k:"yemek", ad:"Yeme içme", d:"Rotadaki güvenilir yemek yerleri.", s:"plan"},
    {k:"turistik", ad:"Tarihi ve turistik yerler", d:"Rotadaki ve şehirlerdeki görülecek yerler.", s:"plan"},
    {k:"etkinlik", ad:"Güncel etkinlikler, şehir şehir", d:"Türkiye'de yaklaşan konser, festival, sergi ve spor etkinlikleri, şehir şehir, Türkçe ve İngilizce (Kültür ve Turizm Bakanlığı, GoTürkiye). Diğer ülkeler resmi turizm kaynakları doğrulandıkça eklenecek.", s:"live", mod:"etkinlik"},
    {k:"ingilizce", ad:"İngilizce bilme oranı", d:"AB'nin 27 ülkesinde İngilizce konuşabilenlerin yüzdesi (Avrupa Komisyonu, Eurobarometer 2024) ve Türkiye dahil 31 ülkede yabancı dil bilenler (Eurostat 2022).", s:"live", mod:"dil", hash:"ingilizce"},
    {k:"guvenli-yerler", ad:"Türkiye'de güvenilir yerler ve bölgeler", d:"İstanbul başta olmak üzere şehir ve bölgelere göre güvenilir yerler; yabancı turistler için de, birçok dilde.", s:"plan"}
  ]},
  {id:"topluluk", ad:"Topluluk", kisa:"Gezginlerin deneyim paylaştığı kanallar ve yer önerileri.", ozellik:[
    {k:"sohbet", ad:"Sohbet kanalları", d:"Yeşil pasaportlular, gurbetçiler, ülke ve rota kanalları.", s:"plan"},
    {k:"yol-uyari", ad:"Yolda uyarı gönder", d:"Sınır kapısında uzun bekleme, salgın, grev, sahte site ya da kapanan yol gördüyseniz bize yazın; resmî kaynakla doğruladıklarımızı yayınlıyoruz. Kişisel bilgi istemiyoruz.", s:"live", mod:"yol-uyari", hash:""},
    {k:"bulusma", ad:"Buluşmalar", d:"Erasmus ve üniversite öğrencileri gibi grupların şehir şehir buluşmaları.", s:"plan"},
    {k:"paylasim", ad:"Yer ve rota paylaşımı", d:"Otel, rota ve yemek önerilerini gezginlerin kendisi paylaşır; moderasyonlu.", s:"plan"}
  ]},
  {id:"firmalar", ad:"Firmalar", kisa:"Belgesi doğrulanmış acenteler ve firmalar; sitenin gelir modeli.", ozellik:[
    {k:"acente", ad:"Belgesi doğrulanmış acenteler", d:"TÜRSAB belge numarası kontrol edilmiş acenteler; ücretli abonelik.", s:"plan"},
    {k:"ortaklik", ad:"Ortaklık bağlantıları", d:"Resmi satış kanalları ve tarafsız karşılaştırmalarda açıkça belirtilen ortaklıklar.", s:"plan"}
  ]}
];

// Simgeler (çizgi, 24px). Bölüm kimliğine göre.
const IC = {
  ana:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',
  guven:'<path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>',
  yol:'<path d="M8 3L4 21"/><path d="M16 3l4 18"/><path d="M12 4v2.5M12 10.5v3M12 17.5V20"/>',
  planlama:'<path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  topluluk:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3 20c.6-3.4 3-5.4 6-5.4s5.4 2 6 5.4"/><path d="M15.5 5.6a3 3 0 010 5.8M17.6 14.9c1.8.7 3 2.5 3.4 5.1"/>',
  pasaport:'<rect x="5" y="3" width="14" height="18" rx="2.2"/><circle cx="12" cy="10.5" r="3.2"/><path d="M8.8 10.5h6.4M12 7.3c-1 1-1.4 2-1.4 3.2s.4 2.2 1.4 3.2c1-1 1.4-2 1.4-3.2S13 8.3 12 7.3M9 17h6"/>',
  uyarilar:'<path d="M12 3.5L21 19.5H3z"/><path d="M12 10v4.2"/><path d="M12 17.1v.1"/>',
  ucak:'<path d="M10.5 13.5L3 11l1.5-1.5 7 1 4.6-4.6c.8-.8 2.2-.9 2.9-.2s.6 2.1-.2 2.9L14.2 13.2l1 7L13.7 21.7l-2.5-7.5-3.4 3.4.3 2.4-1.3 1.3-1.4-3.2-3.2-1.4 1.3-1.3 2.4.3z"/>',
  pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  bell:'<path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  firmalar:'<path d="M4 21V5l8-2v18"/><path d="M12 9h8v12"/><path d="M7.5 8h1M7.5 12h1M7.5 16h1M15.5 13h1M15.5 17h1"/><path d="M2.5 21h19"/>',
  arrow:'<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  back:'<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="M8.5 12.3l2.4 2.4 4.6-4.9"/>',
  ulkeler:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5s1.2-6.2 3.6-8.5z"/>',
  ucus:'<path d="M2.5 19.5h19"/><path d="M4 14.5l2.2-.6 2.6 1.6 9.6-2.9c1.2-.4 2-1.5 1.6-2.4-.3-.9-1.6-1.2-2.8-.8l-3.1.9-5-4.3-2 .6 2.7 4.8-3.5 1-1.9-1.4-1.4.4z"/>',
  hazirlik:'<rect x="5" y="4" width="14" height="17" rx="2.2"/><path d="M9 4V2.8h6V4"/><path d="M8.5 10l1.4 1.4 2.6-2.7M8.5 15.5l1.4 1.4 2.6-2.7M14.5 10.2h2M14.5 15.7h2"/>',
  yakinda:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  fiyat:'<path d="M3.5 12.2V4.5a1 1 0 011-1h7.7l8.3 8.3-8.7 8.7z"/><circle cx="8" cy="8" r="1.4"/>'
};
const NAV1 = ["ulkeler","pasaport","ucus"];
const ico = (k, cls) => '<svg class="i'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';
const navAd = id => { const s = DSEC.find(x=>x.id===id); return s ? (yT(s.nav) || sAd(s)) : id; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pill = s => '<span class="pill '+s+'">'+esc(ui(s))+'</span>';
const featLink = f => f.href ? f.href : f.mod ? '#'+f.mod+(f.hash&&f.hash!==DEF_SUB[f.mod]?'-'+f.hash:'') : null;

// Masaüstü menü: hiçbir dilde metin kesilmez. Sığmayan bölümler sondan başlayarak gizlenir ve "Menü" düğmesi açılır (hepsi orada listelenir).
function fitMenu(){
  const m = document.getElementById("menu"), mm = document.getElementById("mmore"); if (!m || !mm) return;
  const xs = [...m.querySelectorAll("a[data-s]")]; xs.forEach(a=>a.classList.remove("hid")); mm.classList.remove("need");
  if (innerWidth < 720 || m.scrollWidth <= m.clientWidth + 1) return;
  mm.classList.add("need");
  const HIDE = ["uyarilar","hazirlik","fiyat","yol","ucus","pasaport","ulkeler"], rank = a => { const i = HIDE.indexOf(a.dataset.s); return i<0 ? -1 : i; };
  for (const a of xs.slice().sort((x,y)=>rank(x)-rank(y))){ if (m.scrollWidth <= m.clientWidth + 1) break; if (a.getAttribute("aria-current")!=="page") a.classList.add("hid"); }
  mm.classList.toggle("on", xs.some(a=>a.classList.contains("hid") && a.getAttribute("aria-current")==="page"));
}
let fitT; addEventListener("resize", ()=>{ cancelAnimationFrame(fitT); fitT = requestAnimationFrame(fitMenu); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitMenu);
function renderChrome(){
  const t = T(); document.documentElement.lang = L; document.documentElement.dir = t.dir || "ltr";
  document.getElementById("brand").innerHTML = ui("brand");
  document.title = "VeroTrip · " + ui("h1");
  document.getElementById("brand").parentNode.setAttribute("aria-label", document.getElementById("brand").textContent);
  document.getElementById("skip").textContent = ui("skip");
  const m = document.getElementById("menu"); m.setAttribute("aria-label", ui("nav"));
  // Telefonda alt çubuk: Ana sayfa + 3 ana bölüm + Menü (tüm bölümler açılır sayfada). Masaüstünde hepsi üst menüde.
  m.innerHTML = '<a href="#ana" class="mhome" title="'+esc(ui("home"))+'">'+ico("ana")+'<span>'+esc(ui("home"))+'</span></a>'+
    DSEC.filter(s=>!s.gizli).map(s=>'<a href="#'+s.id+'" data-s="'+s.id+'" title="'+esc(sAd(s))+'"'+(NAV1.includes(s.id)?'':' class="mx"')+'>'+ico(s.id)+'<span>'+esc(navAd(s.id))+'</span></a>').join("")+
    '<button type="button" class="mmore" id="mmore" aria-haspopup="true" aria-expanded="false">'+ico("menu")+'<span>'+esc(uu("more"))+'</span></button>';
  document.getElementById("langlbl").textContent = ui("lang");
  document.getElementById("sitelang").innerHTML = LANGS.map(l=>'<option value="'+l+'" lang="'+l+'"'+(l===L?' selected':'')+'>'+esc(CEVIRI[l].ad)+'</option>').join("");
  document.getElementById("foot").textContent = ui("footer");
  document.getElementById("footbrand").innerHTML = document.querySelector(".brand .mark").innerHTML + '<span>'+ui("brand")+'</span>';
  document.getElementById("footnav").innerHTML = DSEC.map(s=>'<a href="#'+s.id+'">'+esc(sAd(s))+'</a>').join("");
  if (document.getElementById("themebtn").firstChild) renderThemeBtn();
}
function langNote(id, sub){
  const ls = modLangs(id, sub); if (ls.includes(L)) return "";
  return '<span class="langnote">'+esc(ui("onlyIn"))+' '+ls.map(l=>esc(CEVIRI[l].ad)).join(", ")+'</span>';
}
function setSiteLang(l){
  if (!LANGS.includes(l)) return; L = l;
  try { localStorage.setItem("site-lang", l); localStorage.setItem("vize-lang", l); } catch(e) {}
  if (PATHS) history.replaceState(null,"",pathFor(routeKey()));
  renderChrome();
  Object.values(frames).forEach(f=>{ try { f.contentDocument.documentElement.lang = l; f.contentWindow.postMessage({siteLang:l}, "*"); } catch(e) {} });
  show(true);
}
document.getElementById("sitelang").addEventListener("change", e=>setSiteLang(e.target.value));

const shell = document.getElementById("shell"), host = document.getElementById("modhost"), view = document.getElementById("view");
// --- Bilgi mimarisi: envanter (SECTIONS) + yerleşim (YAPI) -> ekrandaki bölümler (DSEC) ---
const INV = {}; SECTIONS.forEach(s=>s.ozellik.forEach(f=>{ INV[f.k] = Object.assign({orig:s.id}, f); }));
const OLDSEC = {}; YAPI.bolumler.forEach(b=>{ OLDSEC[b.id]=b.id; (b.eski||[]).forEach(o=>OLDSEC[o]=b.id); });
const PLACED = new Set(YAPI.bolumler.flatMap(b=>b.gruplar.flatMap(g=>g.ozellik)));
const DSEC = YAPI.bolumler.map(b=>{
  const gr = b.gruplar.map(g=>({id:g.id, ad:g.ad, feats:g.ozellik.map(k=>INV[k]).filter(Boolean)}));
  // Envantere eklenip yapi.json'a yerleştirilmemiş özellik kaybolmasın: eski bölümüne denk gelen bölümde "Diğer".
  const rest = Object.values(INV).filter(f=>!PLACED.has(f.k) && OLDSEC[f.orig]===b.id);
  if (rest.length) gr.push({id:"diger", ad:null, feats:rest});
  return Object.assign({}, b, {gruplar:gr.filter(g=>g.feats.length)});
});
const gAd = g => g.ad ? yT(g.ad) : yui("other");
const LOC = {}; DSEC.forEach(s=>s.gruplar.forEach(g=>g.feats.forEach(f=>{ if(!LOC[f.k]) LOC[f.k] = {s, g}; })));
INV.sihirbaz = {k:"sihirbaz", s:"live", href:"#sihirbaz", ad:"Vize başvuru sihirbazı", d:"Birkaç soruya cevap verin; size özel evrak listesini, başvuru yerini ve uyarıları görün.", orig:"pasaport"};
DSEC.forEach(s=>s.gruplar.forEach(g=>{ const o = ((YAPI.bolumler.find(b=>b.id===s.id)||{}).gruplar||[]).find(x=>x.id===g.id); if (o && o.ozellik.includes("sihirbaz") && !g.feats.some(f=>f.k==="sihirbaz")) g.feats.splice(o.ozellik.filter(k=>INV[k]).indexOf("sihirbaz"), 0, INV.sihirbaz); }));
DSEC.forEach(s=>s.gruplar.forEach(g=>g.feats.forEach(f=>{ if(!LOC[f.k]) LOC[f.k] = {s, g}; })));
const isLive = f => f && f.s==="live" && (f.mod || f.href);
function featCard(f){
  const ls = modLangs(f.mod, f.hash);
  return '<a class="card" href="'+featLink(f)+'"><b>'+esc(fAd(f))+'</b><span class="d">'+esc(fD(f))+'</span><span class="more">'+esc(ui("open"))+ico("arrow","arrow")+(ls.includes(L)?'':'<span class="tag">'+esc(ls.map(x=>CEVIRI[x].ad).join(", "))+'</span>')+'</span></a>';
}
const SCENE = '<svg class="scene" viewBox="0 80 1200 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="vt-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a9ad6"/><stop offset="1" stop-color="#0b5cad"/></linearGradient></defs><path d="M0 170 L120 120 L190 150 L290 90 L380 140 L470 110 L560 160 L1200 160 L1200 300 L0 300Z" fill="#c9dbee" opacity=".55"/><circle cx="910" cy="150" r="62" fill="#f0955c" opacity=".92"/><rect x="0" y="178" width="1200" height="122" fill="url(#vt-sea)"/><path d="M640 205h120M820 232h160M560 258h90M1010 268h110" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><path d="M0 300 L0 196 C70 176 140 168 210 172 C300 176 360 150 430 148 C470 147 500 160 520 178 L560 300Z" fill="#f2e4cc"/><g fill="#fff"><rect x="120" y="150" width="46" height="34" rx="3"/><rect x="176" y="140" width="40" height="44" rx="3"/><rect x="232" y="152" width="52" height="30" rx="3"/><rect x="300" y="128" width="44" height="52" rx="3"/><rect x="356" y="138" width="40" height="40" rx="3"/></g><g fill="#0b5cad"><path d="M176 140a20 20 0 0 1 40 0z"/><path d="M300 128a22 22 0 0 1 44 0z"/></g><g fill="#c45a2c"><rect x="132" y="162" width="9" height="12" rx="4"/><rect x="244" y="162" width="9" height="12" rx="4"/><rect x="366" y="152" width="9" height="12" rx="4"/></g><path d="M760 214 L760 170 L790 212Z" fill="#fff"/><path d="M752 216 L800 216 L794 224 L758 224Z" fill="#fff"/></svg>';
function viewHome(){
  const c1 = INV["dogrulayici"];
  let h = '<section class="hero"><div class="hbg" id="hbg" aria-hidden="true"></div><div class="hcap" id="hcap"></div><div class="hgrid"><div class="hcopy"><div class="eyebrow">'+esc(ui("eyebrow"))+'</div><h1>'+esc(ui("h1"))+'</h1><p class="lede">'+esc(ui("lede"))+'</p>';
  h += '<form class="search" role="search" onsubmit="return false"><label class="vh" for="q">'+esc(yui("search"))+'</label>'+ico("search")+'<input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="'+esc(yui("searchPh"))+'"></form><div id="results" class="results" aria-live="polite"></div>';
  h += '<ul class="trust">'+(ui("trust")||[]).map(t=>'<li>'+ico("check")+'<span>'+esc(t)+'</span></li>').join("")+'</ul></div>';
  h += '<div class="rtwrap">'+viewRoute()+'</div></div></section>';
  h += viewPopular() + viewNews();
  // Kitle yolları: üç kitle eşit ağırlıkta; Türkçe dışındaki dillerde ziyaretçi yolu önce.
  const ks = YAPI.kitle.slice(); if (L!=="tr") ks.sort((a,b)=>(b.id==="gelen")-(a.id==="gelen"));
  const KI = {cikis:"ucak", sila:"yol", gelen:"pin"};
  h += '<section><div class="shead"><h2>'+esc(yui("start"))+'</h2></div><div class="paths">'+ks.map(k=>{
    const fs = k.ozellik.map(x=>INV[x]).filter(isLive).slice(0,4);
    return '<div class="path p-'+k.id+'"><span class="pi">'+ico(KI[k.id]||"ana")+'</span><h3>'+esc(yT(k.ad))+'</h3><p>'+esc(yT(k.d))+'</p><ul>'+fs.map(f=>'<li><a href="'+featLink(f)+'"><span>'+esc(fAd(f))+'</span>'+ico("arrow","arrow")+'</a></li>').join("")+'</ul></div>';
  }).join("")+'</div></section>';
  // Araçlar: sihirbaz, doğrulayıcı, Seyahatim (üçü eşit, kendi renkleriyle)
  const c3 = INV["seyahatim"], tools = [];
  if (SHZ) tools.push('<a class="tool2 t-wiz" href="#sihirbaz"><span class="ti">'+ico("pasaport")+'</span><h3>'+esc(wz("t"))+'</h3><p>'+esc(wz("d"))+'</p><span class="go">'+esc(ui("open"))+ico("arrow","arrow")+'</span></a>');
  if (c1) tools.push('<a class="tool2 t-ver" href="'+featLink(c1)+'"><span class="ti">'+ico("guven")+'</span><h3>'+esc(fAd(c1))+'</h3><p>'+esc(fD(c1))+'</p><span class="go">'+esc(ui("open"))+ico("arrow","arrow")+'</span></a>');
  if (isLive(c3)) tools.push('<a class="tool2 t-my" href="'+featLink(c3)+'"><span class="ti">'+ico("bell")+'</span><h3>'+esc(fAd(c3).split(":")[0])+'</h3><p>'+esc(fD(c3).split(";")[0])+'.</p><span class="go">'+esc(ui("open"))+ico("arrow","arrow")+'</span></a>');
  const c4 = INV["havalimani"]; if (isLive(c4)) tools.push('<a class="tool2 t-air" href="'+featLink(c4)+'"><span class="ti">'+ico("ucus")+'</span><h3>'+esc(fAd(c4))+'</h3><p>'+esc((HOWTO.havalimani[L]||HOWTO.havalimani.en)[1][2].split(";")[0])+'.</p><span class="go">'+esc(ui("open"))+ico("arrow","arrow")+'</span></a>');
  if (tools.length) h += '<section class="tools2">'+tools.join("")+'</section>';
  h += '<section><div class="shead"><h2>'+esc(ui("sections"))+'</h2></div><ul class="seclist">' + DSEC.filter(s=>!s.gizli&&s.gruplar.length).map(s=>
    '<li><a class="sec" href="#'+s.id+'"><span class="si">'+ico(s.id)+'</span><h3>'+esc(sAd(s))+'</h3><p>'+esc(sKisa(s))+'<span class="gl">'+s.gruplar.map(g=>esc(gAd(g))).join(" · ")+'</span></p>'+ico("arrow","arrow")+'</a></li>').join("") + '</ul></section>';
  h += '<p class="principle">'+ico("guven")+'<span>'+ui("principle")+'</span></p>';
  return h;
}
const norm = x => String(x||"").toLocaleLowerCase(L).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ı/g,"i");
function runSearch(q){
  const r = document.getElementById("results"); if(!r) return;
  const w = norm(q).split(/\s+/).filter(Boolean);
  if (!w.length){ r.innerHTML = ""; r.hidden = true; return; }
  r.hidden = false;
  // Arama motoru (arama/arama.js) yüklüyse onu kullan. Sözleşme: sıralı dizi, her öğe {tur, baslik, alt, href, skor}.
  if (window.VTSearch && window.VTSearch.search){
    let res = []; try { res = window.VTSearch.search(q, L) || []; } catch(e) {}
    r.innerHTML = res.length ? '<ul>'+res.slice(0,8).map(x=>{ const m = /#ulke-([a-z]{2})$/.exec(x.href||"");
      return '<li><a href="'+esc(x.href)+'"'+(m?' class="hc"':'')+'>'+(m?flag(m[1].toUpperCase()):'')+'<b>'+esc(x.baslik)+'</b><span class="w">'+esc(x.alt||"")+'</span></a></li>'; }).join("")+'</ul>' : '<p class="none">'+esc(yui("none"))+'</p>';
    return;
  }
  const cs = countryHits(q).map(({i})=>{ const o = ULKE.ulkeler[i], d = L==="tr" ? (o.vt||[])[0] : (o.vg||[])[0];
    return '<li><a class="hc" href="'+ulkeLink(i)+'">'+flag(i)+'<b>'+esc(cName(i))+'</b><span class="w">'+esc(uu("country"))+'</span>'+stPill(d)+'</a></li>'; });
  const hits = Object.values(INV).map(f=>{ const loc = LOC[f.k]; const hay = norm([fAd(f), fD(f), f.ad, loc?sAd(loc.s):"", loc?gAd(loc.g):""].join(" "));
    return {f, loc, ok: w.every(x=>hay.includes(x)), sc:(isLive(f)?0:1) + (norm(fAd(f)).includes(w[0])?0:.5)}; }).filter(x=>x.ok).sort((a,b)=>a.sc-b.sc).slice(0, cs.length ? 4 : 8);
  const fs = hits.map(({f,loc})=>{ const where = loc ? esc(sAd(loc.s))+' · '+esc(gAd(loc.g)) : '';
    const inner = '<b>'+esc(fAd(f))+'</b><span class="w">'+where+'</span>'+(isLive(f)?'':'<span class="pill plan">'+esc(yui("soon"))+'</span>');
    return '<li>'+(isLive(f)?'<a href="'+featLink(f)+'">'+inner+'</a>':'<a href="#'+(loc?loc.s.id:"ana")+'">'+inner+'</a>')+'</li>'; });
  r.innerHTML = (cs.length||fs.length) ? '<ul>'+cs.join("")+fs.join("")+'</ul>' : '<p class="none">'+esc(yui("none"))+'</p>';
}
// Ülkeler: arama + A–Z liste (ülke sayfalarının girişi)
function viewCountries(s){
  const all = Object.keys(ULKE.ulkeler).sort((a,b)=>cName(a).localeCompare(cName(b), L));
  return '<section class="sechead"><div class="eyebrow">'+esc(ui("secEyebrow"))+'</div><h1>'+esc(sAd(s))+'</h1><p class="lede">'+esc(sKisa(s))+'</p>'+
    '<form class="search" role="search" onsubmit="return false"><label class="vh" for="cq">'+esc(yui("search"))+'</label>'+ico("search")+'<input id="cq" type="search" autocomplete="off" enterkeyhint="search" placeholder="'+esc(uu("findC"))+'"></form></section>'+
    viewPopular()+'<section><div class="shead"><h2>A–Z</h2><p>'+all.length+'</p></div><ul class="clist" id="clist">'+all.map(i=>{ const o = ULKE.ulkeler[i], d = L==="tr" ? (o.vt||[])[0] : (o.vg||[])[0];
      return '<li data-n="'+esc(norm([cName(i), o.ad, o.en].join(" ")))+'"><a href="'+ulkeLink(i)+'">'+flag(i)+'<span>'+esc(cName(i))+'</span>'+stPill(d)+'</a></li>'; }).join("")+'</ul></section>';
}
view.addEventListener("input", e=>{ if (e.target.id!=="cq") return; const w = norm(e.target.value).trim();
  document.querySelectorAll("#clist li").forEach(li=>{ li.hidden = !!w && !li.dataset.n.includes(w); }); });
// Fiyat karşılaştır (Hukuk şartları): sayfanın en başında "Reklam" + komisyon açıklaması; her kartta firma adı ve "Ortaklık bağlantısı"; yalnız düz bağlantı.
// Yalnız aktif ortaklığı olan kategori görünür (Ticaret: ortaklar.json kategori + yer.bolum "fiyat").
function viewPrices(s){
  const ads = (ULKE.ort||[]).filter(a=>((a.yer||{}).bolum||[]).includes("fiyat"));
  const KAT = [["arac","fyCar","yol"]];
  let h = '<section class="sechead"><p class="fydisc" role="note"><b>'+esc(uu("fyAd"))+'</b> · '+esc(uu("fyDisc"))+'</p><span class="secico">'+ico("fiyat")+'</span><h1>'+esc(sAd(s))+'</h1><p class="lede">'+esc(sKisa(s))+'</p></section>';
  KAT.forEach(([k, t, ic])=>{ const xs = ads.filter(a=>a.kategori===k); if (!xs.length) return;
    h += '<section class="grp" id="g-'+k+'"><h2>'+esc(uu(t))+'</h2><div class="cards">'+xs.map(a=>'<div class="card fycard"><span class="vt-ad-tag">'+esc(uu("adTag"))+'</span><b>'+esc(a.ad)+'</b><span class="fyad">'+esc(fmt(uu("adD"),{a:a.ad}))+'</span><span class="d">'+esc(uu(k==="arac"?"fyCarD":t))+'</span>'+
      '<a class="fygo" href="'+esc(a.url)+'" target="_blank" rel="sponsored nofollow noopener">'+esc((a.cta||{})[L]||(a.cta||{}).en||a.ad)+' ↗</a></div>').join("")+'</div></section>'; });
  return h;
}
function viewSection(id){
  const s = DSEC.find(x=>x.id===id); if(!s) return viewHome();
  if (id==="ulkeler") return viewCountries(s);
  if (s.gizli) return '<section class="sechead"><div class="eyebrow">'+esc(ui("secEyebrow"))+'</div><h1>'+esc(sAd(s))+'</h1><p class="lede">'+esc(sKisa(s))+'</p></section><section class="grp"><ul class="soonlist">'+s.gruplar.flatMap(g=>g.feats).map(f=>'<li><b>'+esc(fAd(f))+'</b><span>'+esc(fD(f))+'</span></li>').join("")+'</ul></section>';
  if (id==="fiyat") return viewPrices(s);
  let h = '<section class="sechead"><span class="secico">'+ico(id)+'</span><div class="eyebrow">'+esc(ui("secEyebrow"))+'</div><h1>'+esc(sAd(s))+'</h1><p class="lede">'+esc(sKisa(s))+'</p>';
  let gruplar = s.gruplar;
  if (id==="pasaport"){ const f = RS.from || "";
    if (f && f!=="TR"){ const tr = []; gruplar = s.gruplar.map(g=>({...g, feats:g.feats.filter(x=>x.kitle==="cikis" ? (tr.push(x), false) : true)})).filter(g=>g.feats.length);
      if (tr.length) gruplar = gruplar.concat([{id:"tr", ad:Object.fromEntries(Object.keys(ULKEUI).map(l=>[l, ULKEUI[l].forTR])), feats:tr}]); }
    else if (f==="TR") gruplar = s.gruplar.map(g=>({...g, feats:g.feats.slice().sort((a,b)=>(b.kitle==="cikis")-(a.kitle==="cikis"))})); }
  if (gruplar.length>1) h += '<nav class="jump" aria-label="'+esc(sAd(s))+'">'+gruplar.map(g=>'<button type="button" data-jump="g-'+g.id+'">'+esc(gAd(g))+'</button>').join("")+'</nav>';
  h += '</section>';
  if (id==="pasaport"){ h += viewPass(); setTimeout(ppShow, 0); }
  const sads = (ULKE.ort||[]).filter(a=>((a.yer||{}).bolum||[]).includes(id));
  h += gruplar.map(g=>{
    const live = g.feats.filter(isLive), soon = g.feats.filter(f=>!isLive(f));
    return '<section class="grp" id="g-'+g.id+'"><h2>'+esc(gAd(g))+'</h2>'+(live.length?'<div class="cards">'+live.map(featCard).join("")+'</div>':'')+
      (soon.length?'<details class="soon"'+(live.length?'':' open')+'><summary>'+esc(yui("soon"))+' <span class="n">'+soon.length+'</span></summary><ul>'+soon.map(f=>'<li><b>'+esc(fAd(f))+'</b><span>'+esc(fD(f))+'</span></li>').join("")+'</ul></details>':'')+'</section>';
  }).join("");
  if (sads.length) h += '<section class="grp">'+sads.map(adBox).join("")+'</section>';
  return h;
}
view.addEventListener("input", e=>{ if (e.target.id==="q") runSearch(e.target.value); });
view.addEventListener("click", e=>{ const b = e.target.closest && e.target.closest("[data-jump]"); if(!b) return; const el = document.getElementById(b.dataset.jump); if (el) el.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start"}); });
let frames = {};
function themeAttr(){ return document.documentElement.getAttribute("data-theme"); }
function frameFor(id){
  if (frames[id]) return frames[id];
  const m = MODULES[id];
  const f = document.createElement("iframe");
  f.className = "frame"; f.title = mAd(id);
  const t = themeAttr();
  // Dil seçimi rehberin üst çubuğunda; modül kendi dil seçicisini gizler, SITE_LANG ve postMessage ile dili alır.
  const pre = '<script>window.SITE_LANG='+JSON.stringify(L)+';window.addEventListener("message",function(e){if(e.data&&e.data.siteLang){window.SITE_LANG=e.data.siteLang;if(window.onSiteLang)window.onSiteLang(e.data.siteLang);}});<\/script><style>#lang,#langlbl,.modlang{display:none!important}</style>';
  const doc = h => '<!doctype html><html class="vtm" lang="'+L+'"'+(t?' data-theme="'+t+'"':'')+'><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+pre+'</head><body style="margin:0">'+h+'</body></html>';
  // Sitede modül HTML'i ayrı dosyadan, ilk açılışta yüklenir (m.src); artifact'te gömülüdür (m.html).
  if (m.html != null) f.srcdoc = doc(m.html); else fetch(m.src).then(r=>r.text()).then(h=>{ m.html = h; f.srcdoc = doc(h); });
  f.addEventListener("load", ()=>{
    const d = f.contentDocument; if(!d || String(f.contentWindow.location.href).indexOf("srcdoc")<0) return;
    const fit = ()=>{ f.style.height = Math.ceil(d.body.getBoundingClientRect().height) + "px"; };
    new ResizeObserver(fit).observe(d.body); fit();
    // Modül içindeki doğrulayıcı bağlantısı rehberin içinde açılsın.
    d.addEventListener("click", e=>{
      const a = e.target.closest && e.target.closest("a"); if(!a) return;
      const raw = a.getAttribute("href")||"";
      // srcdoc belgesinde "#x" bağlantısı rehberin adresine gider; modülün içinde kalsın diye yakalıyoruz.
      // data-rehber="#modul" bağlantısı rehberin başka bir bölümünü açar.
      const g = a.getAttribute("data-rehber"); if (g){ e.preventDefault(); location.hash = g; return; }
      if (raw.charAt(0)==="#"){ e.preventDefault(); f.contentWindow.location.hash = raw; return; }
      if (a.href.indexOf(VERIFIER_URL)===0){ e.preventDefault(); location.hash = "#dogrulayici"; }
    }, true);
    // Modülün kendi sekmesi değişince rehberin adresi de değişsin.
    f.contentWindow.addEventListener("hashchange", ()=>{ if (Date.now() < topUntil) window.scrollTo(0,0); const k=(f.contentWindow.location.hash||"").slice(1); const key=id+(k&&k!==DEF_SUB[id]?"-"+k:""); if (PATHS ? routeKey()!==key : location.hash!=="#"+key) history.replaceState(null,"",toUrl(key)); });
    if (f.dataset.pending){ f.contentWindow.location.hash = f.dataset.pending; delete f.dataset.pending; window.scrollTo(0,0); }
  });
  host.appendChild(f); frames[id] = f; return f;
}
function isRoute(k){ return k==="ana" || k==="sihirbaz" || /^sihirbaz-[a-z]{2}$/.test(k) || DSEC.some(s=>s.id===k) || !!OLDSEC[k] || Object.keys(MODULES).some(id=>k===id||k.indexOf(id+"-")===0) || (/^ulke-[a-z]{2}$/.test(k) && typeof ULKE!=="undefined" && !!ULKE.ulkeler[k.slice(5).toUpperCase()]); }
function routeKey(){
  const h = (location.hash||"").slice(1);
  if (!PATHS) return h || "ana";
  if (h && isRoute(h)){ history.replaceState(null,"",pathFor(h)); return h; }
  const s = pathSeg(); return (LANGS.includes(s[0]) ? s[1] : s[0]) || "ana";
}
// Ekrandaki # bağlantılarını gerçek adrese çevirir (arama motoru bağlantıları izleyebilsin).
function pathLinks(){ if (!PATHS) return; document.querySelectorAll('a[href^="#"]').forEach(a=>{ const k = a.getAttribute("href").slice(1); if (k && isRoute(k)) a.setAttribute("href", pathFor(k)); }); }
// ===== Ülke sayfaları (#ulke-gr): vize, başvuru, temsilcilik, uyarı ve yolculuk bilgisi tek sayfada. Veri: ulke-ozet.js çıktısı. =====
const ULKE = {"ort":[{"id":"discovercars","aktif":true,"ad":"DiscoverCars","url":"https://www.discovercars.com/?a_aid=verotrip","yer":{"ulke":["*"],"bolum":["yol","fiyat"]},"cta":{"tr":"Araç kiralama fiyatlarını karşılaştır","en":"Compare car rental prices","de":"Mietwagenpreise vergleichen","fr":"Comparer les prix de location de voiture","es":"Comparar precios de alquiler de coches","it":"Confronta i prezzi del noleggio auto","nl":"Vergelijk autohuurprijzen","ru":"Сравнить цены на аренду авто","ar":"قارن أسعار تأجير السيارات","ja":"レンタカー料金を比較","zh":"比较租车价格"},"kategori":"arac"}],"pt":{"turler":{"umuma":{"renk":"bordo","ad":"Umuma mahsus"},"hususi":{"renk":"yeşil","ad":"Hususi damgalı"},"hizmet":{"renk":"gri","ad":"Hizmet damgalı"},"diplomatik":{"renk":"siyah","ad":"Diplomatik"}},"kaynaklar":{"mfa":{"url":"https://www.mfa.gov.tr/turk-vatandaslarinin-tabi-oldugu-vize-uygulamalari.tr.mfa","ad":"T.C. Dışişleri Bakanlığı, Türk Vatandaşlarının Tabi Olduğu Vize Uygulamaları","son_kontrol":"2026-11-29"},"ab":{"url":"https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:C:2023:340:FULL","ad":"AB Resmî Gazetesi C 340, 27.9.2023: üye devletlerin ulusal vize muafiyetleri (Tüzük 2018/1806 md. 6)","tarih":"2023-09-27","son_kontrol":"2026-11-29","not":"Üye devletlerin 11.7.2023 itibarıyla bildirdiği liste; daha yeni bir birleşik liste bulunamadı. Yeni bildirimler AB Resmî Gazetesinde ayrıca yayımlanır."}},"kanun":{"ad":"5682 sayılı Pasaport Kanunu","url":"https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5682&MevzuatTur=1&MevzuatTertip=3","son_kontrol":"2026-11-29"},"son_kontrol":"2026-11-29"},"son_kontrol":"2026-11-29","ulkeler":{"AF":{"ad":"Afganistan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Afghanistan","vg":["kosullu_evize",null,"Diplomatic, ordinary, special and service passport holders are required to have visa to enter Türkiye. Ordinary, special and service passport holders with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their single entry e-Visas valid for one month e-Visas via the website www.evisa.gov.tr, provided that they meet certain conditions."],"tk":[["Kabil Büyükelçiliği","Büyükelçilik","https://kabil-be.mfa.gov.tr/","Embassy of Türkiye, Kabul"],["Mezar-ı Şerif Başkonsolosluğu","Başkonsolosluk","https://mserif-bk.mfa.gov.tr/","Consulate General of Türkiye, Mazar-i-Sharif"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[4,"2026-11-24"],"ft":["Kabul","Sven Dirks","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Kabul_TV_Hill_view.jpg"]},"DE":{"ad":"Almanya Federal Cumhuriyeti","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Germany","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"bv":{"nereye":"Schengen vizesi başvuruları, Almanya'nın vize bölümleri adına yalnızca iDATA tarafından alınır.","en":"Schengen visa applications are accepted only by iDATA on behalf of Germany's visa sections.","araci":"iDATA","resmi":{"ad":"Almanya'nın Türkiye temsilcilikleri, Vize başvurusu","url":"https://tuerkei.diplo.de/tr-de/service/05-visaeinreise/2729790-2729790"}},"tk":[["Berlin Başkonsolosluğu","Başkonsolosluk","https://berlin-bk.mfa.gov.tr/","Consulate General of Türkiye, Berlin"],["Berlin Büyükelçiliği","Büyükelçilik","https://berlin-be.mfa.gov.tr/","Embassy of Türkiye, Berlin"],["Düsseldorf Başkonsolosluğu","Başkonsolosluk","https://dusseldorf-bk.mfa.gov.tr/","Consulate General of Türkiye, Düsseldorf"],["Essen Başkonsolosluğu","Başkonsolosluk","https://essen-bk.mfa.gov.tr/","Consulate General of Türkiye, Essen"],["Frankfurt Başkonsolosluğu","Başkonsolosluk","https://frankfurt-bk.mfa.gov.tr/","Consulate General of Türkiye, Frankfurt"],["Hamburg Başkonsolosluğu","Başkonsolosluk","https://hamburg-bk.mfa.gov.tr/","Consulate General of Türkiye, Hamburg"],["Hannover Başkonsolosluğu","Başkonsolosluk","https://hannover-bk.mfa.gov.tr/","Consulate General of Türkiye, Hanover"],["Karlsruhe Başkonsolosluğu","Başkonsolosluk","https://karlsruhe-bk.mfa.gov.tr/","Consulate General of Türkiye, Karlsruhe"],["Kassel Başkonsolosluğu","Başkonsolosluk","https://kassel-bk.mfa.gov.tr/","Consulate General of Türkiye, Kassel"],["Köln Başkonsolosluğu","Başkonsolosluk","https://koln-bk.mfa.gov.tr/","Consulate General of Türkiye, Cologne"],["Mainz Başkonsolosluğu","Başkonsolosluk","https://mainz-bk.mfa.gov.tr/","Consulate General of Türkiye, Mainz"],["Münih Başkonsolosluğu","Başkonsolosluk","https://munih-bk.mfa.gov.tr/","Consulate General of Türkiye, Munich"],["Münster Başkonsolosluğu","Başkonsolosluk","https://munster-bk.mfa.gov.tr/","Consulate General of Türkiye, Münster"],["Nürnberg Başkonsolosluğu","Başkonsolosluk","https://nurnberg-bk.mfa.gov.tr/","Consulate General of Türkiye, Nuremberg"],["Stuttgart Başkonsolosluğu","Başkonsolosluk","https://stuttgart-bk.mfa.gov.tr/","Consulate General of Türkiye, Stuttgart"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","İzmir"],["k","Antalya"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-05-13"],"sch":1,"eu":1,"sila":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Brandenburger Tor, Berlin","Thomas Wolf (www.foto-tw.de)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_morgens.jpg"]},"US":{"ad":"Amerika Birleşik Devletleri","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"United States of America","vg":["vizesiz",90,"Ordinary passport holders are exempted from visa up to 90 days in any 180-day period."],"tk":[["Boston Başkonsolosluğu","Başkonsolosluk","https://boston-bk.mfa.gov.tr/","Consulate General of Türkiye, Boston"],["Chicago Başkonsolosluğu","Başkonsolosluk","https://sikago-bk.mfa.gov.tr/","Consulate General of Türkiye, Chicago"],["Houston Başkonsolosluğu","Başkonsolosluk","https://houston-bk.mfa.gov.tr/","Consulate General of Türkiye, Houston"],["Los Angeles Başkonsolosluğu","Başkonsolosluk","https://losangeles-bk.mfa.gov.tr/","Consulate General of Türkiye, Los Angeles"],["Miami Başkonsolosluğu","Başkonsolosluk","https://miami-bk.mfa.gov.tr/","Consulate General of Türkiye, Miami"],["New York Başkonsolosluğu","Başkonsolosluk","https://newyork-bk.mfa.gov.tr/","Consulate General of Türkiye, New York"],["Turkuno Daimi Temsilciliği","Daimi Temsilcilik","https://turkuno-dt.mfa.gov.tr/","Permanent Mission of Türkiye to the United Nations, New York"],["Washington Büyükelçiliği","Büyükelçilik","https://vasington-be.mfa.gov.tr/","Embassy of Türkiye, Washington"]],"yk":[["be","Ankara"],["bk","İstanbul"],["k","Adana"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"ft":["Lower Manhattan, New York","King of Hearts","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Lower_Manhattan_from_Jersey_City_July_2014_002.jpg"]},"AD":{"ad":"Andorra","vt":["vize",null,"Schengen bölgesine dahil olmayan Andorra’ya doğrudan seyahat imkanı bulunmamakta olup, ülkeye giriş İspanya ya da Fransa üzerinden yapılabilmektedir. Bu çerçevede, vatandaşlarımızın Andorra’ya seyahat edebilmek için çift girişli veya müteaddit girişli Schengen vizesi alması gerekmektedir."],"en":"Andorra","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"tv":[1,"2026-05-21"],"ft":["Pyrenees, Andorra","Krzysztof Golik","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Pyrenees_in_Andorra_(10).jpg"]},"AO":{"ad":"Angola","vt":["vizesiz","30 gün","Umuma Mahsus Pasaport hamili Türk vatandaşları 30 gün süreyle vizeden muaftır."],"en":"Angola","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Luanda Büyükelçiliği","Büyükelçilik","https://luanda-be.mfa.gov.tr/","Embassy of Türkiye, Luanda"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-03-05"]},"AG":{"ad":"Antigua-Barbuda","vt":["vizesiz","90 gün","Umuma mahsus pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Antigua-Barbuda","vg":["evize",90,"Ordinary and official passport holders are required to have visa to enter Türkiye. Ordinary passport holders can obtain three month-multiple entry e-Visas via the website www.evisa.gov.tr."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-05-20"],"ft":["St. John's","Matt H. Wade","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:St_Johns_Antigua_2012.jpg"]},"AR":{"ad":"Arjantin","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri anılan ülkeye yapacakları 90 güne kadar ikamet süreli seyahatlerinde vizeden muaftır."],"en":"Argentina","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Buenos Aires Büyükelçiliği","Büyükelçilik","https://buenosaires-be.mfa.gov.tr/","Embassy of Türkiye, Buenos Aires"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-07-10"],"ft":["Tierra del Fuego","Godot13","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:ARG-2016-Aerial-Tierra_del_Fuego_(Ushuaia)%E2%80%93Valle_Carbajal_01.jpg"]},"AL":{"ad":"Arnavutluk","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Albania","vg":["vizesiz",90,"Official and ordinary passport holders are exempted from visa for their travels with touristic purposes and transit from Türkiye, up to 90 days within six months starting from the first entry date."],"tk":[["Tiran Büyükelçiliği","Büyükelçilik","https://tiran-be.mfa.gov.tr/","Embassy of Türkiye, Tirana"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-26"],"ft":["Lake Shkopet","Pudelek","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Lake_Shkopeti,_Albania.jpg"]},"AU":{"ad":"Avustralya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Australia","vg":["vizesiz",90,"Holders of ordinary passports are exempt from visa requirements for touristic visits and transit travel for a period of 90 days within any 180-day period."],"tk":[["Kanberra Büyükelçiliği","Büyükelçilik","https://kanberra-be.mfa.gov.tr/","Embassy of Türkiye, Canberra"],["Melbourne Başkonsolosluğu","Başkonsolosluk","https://melburn-bk.mfa.gov.tr/","Consulate General of Türkiye, Melbourne"],["Sidney Başkonsolosluğu","Başkonsolosluk","https://sidney-bk.mfa.gov.tr/","Consulate General of Türkiye, Sydney"]],"yk":[["be","Ankara"],["bk","İstanbul"],["k","Çanakkale"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[1,"2026-08-18"],"ft":["Sydney Opera House","Diliff","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_-_Dec_2008.jpg"]},"AT":{"ad":"Avusturya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Austria","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"bv":{"nereye":"Avusturya'nın Türkiye'deki tüm vize işlerini İstanbul Başkonsolosluğu yürütür; bütün vize başvuruları VFS Global üzerinden yapılır (İstanbul, Bursa, Edirne, Ankara, Antalya, İzmir, Muğla-Bodrum, Gaziantep, Trabzon).","en":"All of Austria's visa matters in Türkiye are handled by its Consulate General in Istanbul; all visa applications go through VFS Global (Istanbul, Bursa, Edirne, Ankara, Antalya, Izmir, Muğla-Bodrum, Gaziantep, Trabzon).","araci":"VFS Global","resmi":{"ad":"Avusturya İstanbul Başkonsolosluğu, Wie stelle ich einen Antrag?","url":"https://www.bmeia.gv.at/gk-istanbul/reisen-nach-oesterreich/einreise-und-aufenthalt/wie-stelle-ich-einen-antrag"}},"tk":[["AGİT Daimi Temsilciliği","Daimi Temsilcilik","https://agit-dt.mfa.gov.tr/","Permanent Mission of Türkiye to OSCE"],["Birleşmiş Milletler Viyana Ofisi Nezdinde Türkiye Daimi Temsilciliği","Daimi Temsilcilik","https://bmviyana-dt.mfa.gov.tr/","Permanent Mission of Türkiye to the UN Office at Vienna"],["Bregenz Başkonsolosluğu","Başkonsolosluk","https://bregenz-bk.mfa.gov.tr/","Consulate General of Türkiye, Bregenz"],["Salzburg Başkonsolosluğu","Başkonsolosluk","https://salzburg-bk.mfa.gov.tr/","Consulate General of Türkiye, Salzburg"],["Viyana Başkonsolosluğu","Başkonsolosluk","https://viyana-bk.mfa.gov.tr/","Consulate General of Türkiye, Vienna"],["Viyana Büyükelçiliği","Büyükelçilik","https://viyana-be.mfa.gov.tr/","Embassy of Türkiye, Vienna"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-08-21"],"sch":1,"eu":1,"sila":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Schönbrunn, Wien","Dietmar Rabich","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Wien,_Schloss_Sch%C3%B6nbrunn,_Schlossgarten_--_2018_--_3229.jpg"]},"AZ":{"ad":"Azerbaycan","vt":["vizesiz","90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 90 güne kadar vizeden muaftır. Vatandaşlarımız turistik amaçlı seyahatlerinde, doğrudan ülkemizden Azerbaycan’a seyahat etmek koşuluyla, kimlik kartlarıyla da giriş yapabilmektedirler."],"en":"Azerbaijan","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180 day period."],"tk":[["Bakü Büyükelçiliği","Büyükelçilik","https://baku-be.mfa.gov.tr/","Embassy of Türkiye, Baku"],["Gence Başkonsolosluğu","Başkonsolosluk","https://gence-bk.mfa.gov.tr/","Consulate General of Türkiye, Ganja"],["Nahçıvan Başkonsolosluğu","Başkonsolosluk","https://nahcivan-bk.mfa.gov.tr/","Consulate General of Türkiye, Nakhchivan"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Kars"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-04-28"],"ft":["Baku Bay","AlixSaz","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:A_view_of_the_Baku_bay,_Azerbaijan.jpg"]},"WS":{"ad":"Bağımsız Samoa","vt":["vizesiz","90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Western Samoa","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-07-07"],"ft":["Upolu","Stephen Glauser","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Beach_on_Upolu_Island,_Samoa,_2009.jpg"]},"BS":{"ad":"Bahamalar","vt":["vizesiz",null,"Umuma Mahsus Pasaport hamilleri vizeden muaftır."],"en":"Bahamas","vg":["evize",90,"Ordinary passport holders are required to have visa to enter Türkiye. They can obtain three month multiple e-Visas via the website www.evisa.gov.tr."],"yk":[["fk","Antalya"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-28"],"ft":["Nassau","Der-wuppertaler","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:BHA_Nassau,_Paradise_Island,_Atlantis_Bridge_001.jpg"]},"BH":{"ad":"Bahreyn","vt":["evize","30 gün","Umuma mahsus pasaport hamilleri vizeye tabi olup, 30 gün süreli vizelerini Bahreyn’e seyahatlerinden önce e-vize olarak alabilmektedirler."],"en":"Bahrain","vg":["vizesiz",90,"Ordinary passport holders are exempted from visa up to 90 days in any 180-day period."],"tk":[["Manama Büyükelçiliği","Büyükelçilik","https://manama-be.mfa.gov.tr/","Embassy of Türkiye, Manama"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-10-23"],"ft":["Bahrain Fort","Martin Falbisoner","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Bahrain_Fort_March_2015.JPG"]},"BD":{"ad":"Bangladeş","vt":["vize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir."],"en":"Bangladesh","vg":["kosullu_evize",null,"Ordinary passport holders are required to have visa. These passport holders with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their single entry e-Visas valid for one month e-Visas via the website www.evisa.gov.tr, provided that they meet certain conditions."],"tk":[["Dakka Büyükelçiliği","Büyükelçilik","https://dakka-be.mfa.gov.tr/","Embassy of Türkiye, Dhaka"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-30"]},"BB":{"ad":"Barbados","vt":["vizesiz","6 ay","Umuma mahsus pasaport hamilleri 6 aya kadar vizeden muaftır."],"en":"Barbados","vg":["evize",90,"Ordinary passport holders are required to have visa to enter Türkiye. They can obtain three month multiple entry e-Visas via the website www.evisa.gov.tr."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-04-10"],"ft":["Barbados","Patdoy","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Barbados_(50).jpg"]},"BY":{"ad":"Belarus","vt":["vizesiz","30 gün","Umuma mahsus, hizmet, hususî ve diplomatik pasaport hamili Türk vatandaşları 30 gün süreyle vizeden muaftır. Toplam kalış süresi ilk giriş tarihinden itibaren 1 yıl içerisinde 90 günü geçemez."],"en":"Belarus","vg":["vizesiz",30,"Ordinary and official passport holders are exempted from visa for their travels up to 30 days. Total period of stay should be no longer than 90 days within 1 year."],"tk":[["Minsk Büyükelçiliği","Büyükelçilik","https://minsk-be.mfa.gov.tr/","Embassy of Türkiye, Minsk"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2025-12-29"],"ft":["Brest Fortress","Mike1979 Russia","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Brest_Fortress_Church_of_Saint_Nicholas_2023-04-23_3554.jpg"]},"BE":{"ad":"Belçika","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Umuma mahsus pasaport hamili Türk vatandaşları 1 Aralık 2022 tarihi itibariyle Belçika üzerinden yapacakları transit uçuşlarda havalimanı transit vizeye tabidir."],"en":"Belgium","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"bv":{"nereye":"Başvuru formu Visa on Web'de (visaonweb.diplomatie.be) doldurulur, dosya VFS Global merkezine teslim edilir.","en":"The application form is completed on Visa on Web (visaonweb.diplomatie.be) and the file is submitted to a VFS Global centre.","araci":"VFS Global","resmi":{"ad":"Belçika'nın Türkiye Büyükelçiliği, Visa for Belgium","url":"https://turkiye.diplomatie.belgium.be/en/travel-belgium/visa-belgium"}},"tk":[["Anvers Başkonsolosluğu","Başkonsolosluk","https://anvers-bk.mfa.gov.tr/","Consulate General of Türkiye, Antwerp"],["AVBİR Daimi Temsilciliği","Daimi Temsilcilik","https://avbir-dt.mfa.gov.tr/","Permanent Mission of Türkiye to the European Union"],["Brüksel Başkonsolosluğu","Başkonsolosluk","https://bruksel-bk.mfa.gov.tr/","Consulate General of Türkiye, Brussels"],["Brüksel Büyükelçiliği","Büyükelçilik","https://bruksel-be.mfa.gov.tr/","Embassy of Türkiye, Brussels"],["NATO Daimi Temsilciliği","Daimi Temsilcilik","https://nato-dt.mfa.gov.tr/","Permanent Mission of Türkiye to NATO"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-23"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Grand-Place, Bruxelles","Celuici","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Grand-Place,_Brussels_-_panorama,_June_2018.jpg"]},"BZ":{"ad":"Belize","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Belize","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-03-12"],"ft":["Caye Caulker","dronepicr","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Caye_Caulker_Belize_aerial_(20688990128).jpg"]},"BJ":{"ad":"Benin","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Benin","vg":["vize",null,"Ordinary, special and service passport holders are required to have visa to enter Türkiye."],"tk":[["Kotonu Büyükelçiliği","Büyükelçilik","https://kotonu-be.mfa.gov.tr/","Embassy of Türkiye, Cotonou"]],"yk":[["fk","İstanbul"],["fk","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-01-07"]},"AE":{"ad":"Birleşik Arap Emirlikleri","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"United Arab Emirates","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"tk":[["Abu Dabi Büyükelçiliği","Büyükelçilik","https://abudhabi-be.mfa.gov.tr/","Embassy of Türkiye, Abu Dhabi"],["Dubai Başkonsolosluğu","Başkonsolosluk","https://dubai-bk.mfa.gov.tr/","Consulate General of Türkiye, Dubai"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-10-23"],"ft":["Burj Khalifa, Dubai","Tim Reckmann from Hamm, Deutschland","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_(cropped).jpg"]},"BO":{"ad":"Bolivya","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Bolivia","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["La Paz Büyükelçiliği","Büyükelçilik","https://lapaz-be.mfa.gov.tr/","Embassy of Türkiye, La Paz"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-18"],"ft":["Laguna Honda","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Laguna_Honda,_Bolivia,_2016-02-03,_DD_34.JPG"]},"BA":{"ad":"Bosna-Hersek","vt":["vizesiz","180 günde 90 gün","Umuma mahsus pasaport hamilleri 180 gün içinde 90 günü aşmamak kaydıyla vizeden muaftır."],"en":"Bosnia-Herzegovina","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days within 180 days."],"tk":[["Banja Luka Başkonsolosluğu","Başkonsolosluk","https://banjaluka-bk.mfa.gov.tr/","Consulate General of Türkiye, Banja Luka"],["Mostar Başkonsolosluğu","Başkonsolosluk","https://mostar-bk.mfa.gov.tr/","Consulate General of Türkiye, Mostar"],["Saraybosna Büyükelçiliği","Büyükelçilik","https://saraybosna-be.mfa.gov.tr/","Embassy of Türkiye, Sarajevo"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-27"],"ft":["Arslanagić Bridge, Trebinje","Diego Delso","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Puente_Arslanagi%C4%87,_Trebinje,_Bosnia_y_Herzegovina,_2014-04-14,_DD_28.jpg"]},"BW":{"ad":"Botsvana","vt":["vizesiz","365 günde 90 gün","Umuma mahsus, hizmet, hususî ve diplomatik pasaport hamilleri Botsvana’ya girişlerinden itibaren 365 gün içinde 90 günü aşmamak şartıyla vizeden muaftır."],"en":"Botswana","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Gaboron Büyükelçiliği","Büyükelçilik","https://gaboron-be.mfa.gov.tr/","Embassy of Türkiye, Gaborone"]],"yk":[["fk","İzmir"],["fk","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-06-17"],"ft":["Makgadikgadi Pans","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Baobab_(Adansonia_digitata),_parque_nacional_Makgadikgadi_Pans,_Botsuana,_2018-07-30,_DD_03-08_PAN.jpg"]},"BR":{"ad":"Brezilya","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri anılan ülkeye yapacakları 90 güne kadar ikamet süreli seyahatlerinde vizeden muaftır."],"en":"Brazil","vg":["vizesiz",90,"Official and ordinary passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Brasilia Büyükelçiliği","Büyükelçilik","https://brezilya-be.mfa.gov.tr/","Embassy of Türkiye, Brasília"],["Sao Paulo Başkonsolosluğu","Başkonsolosluk","https://saopaulo-bk.mfa.gov.tr/","Consulate General of Türkiye, São Paulo"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-31"],"ft":["Brasília","Arturdiasr","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Planalto_Central_(cropped).jpg"]},"BN":{"ad":"Brunei","vt":["vizesiz","30 gün","Diplomatik, hususi, hizmet ve umuma mahsus pasaport hamilleri, Brunei’ye giriş, çıkış, transit geçişlerinde, ilk giriş tarihinden itibaren otuz (30) günü geçmeyen seyahatlerinde vizeden muaftırlar."],"en":"Brunei","vg":["vizesiz",30,"Diplomatic, Official and Ordinary passport holders are exempted from visa to enter into and transit through and stay in Türkiye for a period not exceeding 30 days."],"tk":[["Bandar Seri Begavan Büyükelçiliği","Büyükelçilik","https://bandar-be.mfa.gov.tr/","Embassy of Türkiye, Bandar Seri Begawan"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-05-14"],"ft":["Sultan Omar Ali Saifuddin Mosque","sam garza from Los Angeles, USA","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Sultan_Omar_Ali_Saifuddin_Mosque_02.jpg"]},"BG":{"ad":"Bulgaristan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Bulgaria","vg":["vizesiz",90,"Identity card and ordinary passport holders are exempt from visa for their travels up to 90 days in any 180-day period."],"bv":{"nereye":"Bulgaristan C tipi (Schengen) vize başvuruları yalnızca VFS Global vize merkezlerine yapılır (Ankara, Bursa, Edirne, Gaziantep, İstanbul). Büyükelçiliğin 23 Ekim 2025 duyurusu da C vizelerinin VFS Global ofislerinde alındığını teyit eder.","en":"Bulgarian type C (Schengen) visa applications are accepted only at VFS Global visa centres (Ankara, Bursa, Edirne, Gaziantep, Istanbul). The embassy's notice of 23 October 2025 confirms that C visas are received at VFS Global offices.","araci":"VFS Global","resmi":{"ad":"Bulgaristan Ankara Büyükelçiliği, Consular services","url":"https://www.mfa.bg/en/embassies/turkey/messages/39674"}},"tk":[["Burgaz Başkonsolosluğu","Başkonsolosluk","https://burgaz-bk.mfa.gov.tr/","Consulate General of Türkiye, Burgas"],["Filibe Başkonsolosluğu","Başkonsolosluk","https://filibe-bk.mfa.gov.tr/","Consulate General of Türkiye, Plovdiv"],["Sofya Büyükelçiliği","Büyükelçilik","https://sofya-be.mfa.gov.tr/","Embassy of Türkiye, Sofia"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Edirne"]],"pt":{"hususi":["vizesiz","mfa","Dikkat: AB'nin 2023 tarihli ulusal muafiyet listesinde bu ülke için durum farklı (vize); seyahatten önce ülkenin temsilciliğinden teyit edin."],"hizmet":["vizesiz","mfa","30 güne kadar kalış için."],"diplomatik":["vizesiz","mfa","30 güne kadar kalış için."]},"tv":[1,"2025-10-09"],"sch":1,"eu":1,"sila":1,"kapi":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Alexander Nevsky Cathedral, Sofia","Plamen Agov (user:MrPanyGoff)","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:AlexanderNevskyCathedral-Sofia-6.jpg"]},"BF":{"ad":"Burkina Faso","vt":["vize",null,"Umuma Mahsus Pasaport hamili Türk vatandaşları vizeye tabidir."],"en":"Burkina Faso","vg":["vize",null,"Official/service and ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Vagadugu Büyükelçiliği","Büyükelçilik","https://ugudugu-be.mfa.gov.tr/","Embassy of Türkiye, Ouagadougou"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-05-04"],"sg":[[2,"2026-11-09"]],"ft":["Ouagadougou","The black photographer","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:Monument_aux_h%C3%A9ros_nationaux_-_Ouagadougou_-_2024.jpg"]},"BI":{"ad":"Burundi","vt":["vize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir."],"en":"Burundi","vg":["vize",null,"Special, service and ordinary passport holders are required to have visa to enter into Türkiye."],"tk":[["Bujumbura Büyükelçiliği","Büyükelçilik","https://bujumbura-be.mfa.gov.tr/","Embassy of Türkiye, Bujumbura"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2025-04-29"],"ft":["Gitega","NIHEREWENIMANA Richard","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:Centre_ville_de_Gitega.jpg"]},"BT":{"ad":"Butan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Bhutan","vg":["kosullu_evize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye. Ordinary and official passport holders can get their visas from Turkish diplomatic or consular representations abroad. Ordinary passport holders who hold a valid Schengen members or USA, UK, Ireland visa or residence permit may get their visas via the website www.evisa.gov.tr provided that they meet certain conditions."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[1,"2026-09-04"],"ft":["Paro Taktsang","Nina R","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Paro_Taktsang,_Bhutan_(edited).jpg"]},"CV":{"ad":"Cabo Verde","vt":["kapida",null,"Diplomatik, hizmet, hususî ve umuma mahsus pasaport hamili vatandaşlarımız vizeye tabidir. Vatandaşlarımız Cabo Verde’ye vardıklarında sınır kapılarında veya seyahatlerinden önce Cabo Verde Büyükelçiliklerinden veya Konsolosluklarından vize alabilmektedirler."],"en":"Cape Verde","vg":["kosullu_evize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye. Ordinary passport holder Cape Verde citizens with a valid Schengen members or USA, UK, Ireland visa or residence permit, provided that certain conditions are fulfilled, may obtain 30-day single-entry e-visas via the website www.evisa.gov.tr."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["kapida","mfa",null],"hizmet":["kapida","mfa",null],"diplomatik":["kapida","mfa",null]},"tv":[1,"2025-12-18"],"ft":["Praia","Xandu","Public domain","","https://commons.wikimedia.org/wiki/File:Praia_Harbor.jpg"]},"DZ":{"ad":"Cezayir","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Algeria","vg":["ozel",null,"Ordinary passport holder Algerian citizens, under the age of 15 and above the age of 50 are exempted from visa up to 90 days within any 180 day period for their touristic visits. Ordinary passport holders between the age of 15 and 50 are required to have visa. Ordinary passport holder Algerian citiziens between the ages of 15-18 and 35-50 with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their one month period single entry e-Visas via the website www.evisa.gov.tr."],"tk":[["Cezayir Büyükelçiliği","Büyükelçilik","https://cezayir-be.mfa.gov.tr/","Embassy of Türkiye, Algiers"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-25"],"ft":["Assekrem, Hoggar","IssamBarhoumi","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Sunrise_from_Assekrem_refuge.jpg"]},"DJ":{"ad":"Cibuti","vt":["evize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Vatandaşlarımız www.evisa.gouv.dj adresi üzerinden alacakları e-vizeyle Cibuti’ye seyahat edilebilmektedir."],"en":"Djibouti","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Cibuti Büyükelçiliği","Büyükelçilik","https://cibuti-be.mfa.gov.tr/","Embassy of Türkiye, Djibouti"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-03-06"]},"TD":{"ad":"Çad","vt":["vize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir."],"en":"Chad","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Encemine Büyükelçiliği","Büyükelçilik","https://encemine-be.mfa.gov.tr/","Embassy of Türkiye, N'Djamena"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-04-28"],"ft":["N'Djamena","Yacoub","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Place_de_la_nation4_(Tchad).jpg"]},"CZ":{"ad":"Çek Cumhuriyeti","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Czech Republic","vg":["vizesiz",90,"Official and ordinary passport holders are exempted from visa for their travels up to 90 days."],"bv":{"nereye":"Schengen vizesi başvuruları VFS Global merkezlerinden yapılır; başvurunun durumu frs.gov.cz'den sorgulanır.","en":"Schengen visa applications are made at VFS Global centres; the application status can be checked at frs.gov.cz.","araci":"VFS Global","resmi":{"ad":"Çekya Ankara Büyükelçiliği, Visas","url":"https://mzv.gov.cz/ankara/en/visa_and_consular_information/visas/index.html"}},"tk":[["Prag Büyükelçiliği","Büyükelçilik","https://prag-be.mfa.gov.tr/","Embassy of Türkiye, Prague"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-01-08"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"]],"son_kontrol":"2026-11-29"},"ft":["Karlův most, Praha","DXR","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:North_view_of_Charles_Bridge_from_M%C3%A1nes%C5%AFv_most,_Prague_20160808_1.jpg"]},"CN":{"ad":"Çin Halk Cumhuriyeti","vt":["vize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir. Turistik grup vizesi alarak Çin’e seyahat eden vatandaşlarımıza Çin Halk Cumhuriyeti konsoloslukları tarafından biri Çin’e girişte, diğeri ise çıkışta ibraz edilmek üzere 2 adet grup vize belgesi verilmektedir. Ülkeye girişte veya çıkışta sorun yaşanmaması için belgelerin girişte ve çıkışta ibraz edilmesi gerekmektedir. Buna ilaveten, grup vizesiyle seyahat edenlerin Çin’e girişte ve çıkışta birlikte hareket etmeleri beklenmekte, çok acil durumlar dışında gruptan ayrı hareket edilmesine izin verilmemektedir."],"en":"People's Republic of China","vg":["vizesiz",90,"Ordinary passport holder People’s Republic of China nationals are exempt from visa up to 90 days in any 180 day period as of 2 January 2026."],"tk":[["Çengdu Başkonsolosluğu","Başkonsolosluk","https://cengdu-bk.mfa.gov.tr/","Consulate General of Türkiye, Chengdu"],["Guanco Başkonsolosluğu","Başkonsolosluk","https://guangzhou-bk.mfa.gov.tr/","Consulate General of Türkiye, Guangzhou"],["Hong Kong Başkonsolosluğu","Başkonsolosluk","https://hongkong-bk.mfa.gov.tr/","Consulate General of Türkiye, Hong Kong"],["Pekin Büyükelçiliği","Büyükelçilik","https://pekin-be.mfa.gov.tr/","Embassy of Türkiye, Beijing"],["Şanhay Başkonsolosluğu","Başkonsolosluk","https://sanghay-bk.mfa.gov.tr/","Consulate General of Türkiye, Shanghai"],["Taipei Türk Ticaret Ofisi","Ticaret Ofisi","https://taipei.to.mfa.gov.tr/","Turkish Trade Office, Taipei"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-10-19"],"ft":["Zhangjiajie","chensiyuan","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg"]},"DK":{"ad":"Danimarka","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Denmark","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"bv":{"nereye":"Başvuru için VFS Global'den randevu alınır; başvurular VFS Global'in Türkiye'deki merkezlerinde yapılır.","en":"Book an appointment with VFS Global; applications are made at VFS Global's centres in Türkiye.","araci":"VFS Global","resmi":{"ad":"Danimarka'nın Türkiye temsilciliği","url":"https://um.dk/tyrkiet"}},"tk":[["Kopenhag Büyükelçiliği","Büyükelçilik","https://kopenhag-be.mfa.gov.tr/","Embassy of Türkiye, Copenhagen"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-11-23"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"]],"son_kontrol":"2026-11-29"},"ft":["Nørre Vorupør","Colin","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:N%C3%B8rre_Vorup%C3%B8r_beach,_2017-04-14_4.jpg"]},"TL":{"ad":"Doğu Timor","vt":["kapida","30 gün","Umuma Mahsus Pasaport Hamilleri vizeye tabidir. Bu ülkeye seyahat edecek vatandaşlarımıza, Doğu Timor sınır kapılarında 30 gün ikamet süreli vize verilmektedir."],"en":"East Timor","vg":["evize",30,"Ordinary and official passport holders are required to have visa to enter Türkiye. East Timor citizens may get their 30 days single entry e-Visas via the web site www.evisa.gov.tr."],"pt":{"hususi":["kapida","mfa",null],"hizmet":["kapida","mfa",null],"diplomatik":["kapida","mfa",null]},"tv":[2,"2026-05-21"]},"DM":{"ad":"Dominika","vt":["vizesiz","21 gün","Umuma Mahsus Pasaport hamilleri 21 gün süreyle vizeden muaftır."],"en":"Dominica","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-05-20"]},"DO":{"ad":"Dominik Cumhuriyeti","vt":["kapida","30 gün","Umuma mahsus pasaport hamili vatandaşlarımız vizeye tabi olup, havalimanında 30 gün süreli vize alınabilmektedir."],"en":"Dominican Republic","vg":["evize",90,"Ordinary passport holders are required to have visa to enter Türkiye. Ordinary passport holders can obtain three month-multiple entry e-Visas via the website www.evisa.gov.tr."],"tk":[["Santo Domingo Büyükelçiliği","Büyükelçilik","https://santodomingo-be.mfa.gov.tr/","Embassy of Türkiye, Santo Domingo"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-06-12"],"ft":["Santo Domingo","Jjc09","Public domain","","https://commons.wikimedia.org/wiki/File:Santo_Domingo_(Dominican_Republic)_taken_atop_Novocentro_tower_viewing_the_city_to_the_southwest_2010.jpg"]},"EC":{"ad":"Ekvator","vt":["vizesiz","180 günde 90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri her 180 gün içinde 90 güne kadar olan turistik amaçlı seyahatlerinde vizeden muaftır."],"en":"Ecuador","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days in any 180-day period."],"tk":[["Kito Büyükelçiliği","Büyükelçilik","https://kito-be.mfa.gov.tr/","Embassy of Türkiye, Quito"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-18"],"ft":["Carchi","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Vista_desde_Julio_Andrade,_Provincia_de_Carchi,_Ecuador,_2015-07-21,_DD_41.JPG"]},"GQ":{"ad":"Ekvator Ginesi","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Equatorial Guinea","vg":["kosullu_evize",null,"Ordinary passport holders are required to have visa to enter Türkiye. Ordinary passport holder Equatorial Guinean citizens with a valid Schengen members or USA, UK, Ireland visa or residence permit, provided that certain conditions are fulfilled, may obtain 30-day single-entry e-visas via the website www.evisa.gov.tr."],"tk":[["Malabo Büyükelçiliği","Büyükelçilik","https://malabo-be.mfa.gov.tr/","Embassy of Türkiye, Malabo"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-10-07"]},"SV":{"ad":"El Salvador","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 güne kadar ikamet süreli seyahatlerinde vizeden muaftır."],"en":"El Salvador","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-06-25"]},"ID":{"ad":"Endonezya","vt":["vizesiz","30 gün","Diplomatik, hususî ve hizmet ve umuma mahsus pasaport hamili vatandaşlarımız 30 güne kadar ikamet süreli seyahatlerinde vizeden muaftır. Endonezya'ya gidecek bütün yolcuların 1 Ekim 2025 tarihinden itibaren https://allindonesia.imigrasi.go.id websitesi üzerinden varış tarihinden en fazla 3 gün içerisinde (Endonezya’ya varmadan önceki 72 saat içinde) bildirimde bulunmaları ve sistem üzerinden kendilerine iletilen QR kodu ülkeye girişte sınır birimlerine ibraz etmeleri gerekmektedir."],"en":"Indonesia","vg":["vizesiz",30,"Ordinary passport holders are exempt from visa up to 30 days for each entry provided that they do not exceed 90 days in any 180 day period."],"tk":[["Cakarta Büyükelçiliği","Büyükelçilik","https://cakarta-be.mfa.gov.tr/","Embassy of Türkiye, Jakarta"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-07"],"sg":[[2,"2026-08-07"]],"ft":["Bekol Savanna, Baluran","Candra Firmansyah","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Golden_hour_at_bekol_savannah.jpg"]},"ER":{"ad":"Eritre","vt":["vize",null,"Umuma mahsus, hizmet, hususî ve diplomatik pasaport hamili vatandaşlarımız Eritre’ye seyahatlerinde vizeye tabidir."],"en":"Eritrea","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Asmara Büyükelçiliği","Büyükelçilik","https://asmara-be.mfa.gov.tr/","Embassy of Türkiye, Asmara"]],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[2,"2023-07-31"],"ft":["Asmara","sailko","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Fiat_tagliero,_09.JPG"]},"AM":{"ad":"Ermenistan","vt":["evize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir. Umuma mahsus pasaport hamili vatandaşlarımızın Ermenistan’a seyahatleri öncesinde vize veya elektronik vize almaları gerekmektedir."],"en":"Armenia","vg":["evize",null,"Ordinary passport holders are required to have visa to enter Türkiye. Ordinary passport holders can obtain e-Visa via the website www.evisa.gov.tr."],"pt":{"hususi":["evize","mfa","1 Ocak 2026'dan itibaren 21 gün kalışlı elektronik vizeyle seyahat edilebilir."],"hizmet":["evize","mfa","1 Ocak 2026'dan itibaren 21 gün kalışlı elektronik vizeyle seyahat edilebilir."],"diplomatik":["evize","mfa","1 Ocak 2026'dan itibaren 21 gün kalışlı elektronik vizeyle seyahat edilebilir."]},"tv":[2,"2025-09-05"],"ft":["Khor Virap","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Monasterio_Khor_Virap,_Armenia,_2016-10-01,_DD_25.jpg"]},"EE":{"ad":"Estonya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri ise vizeye tabidir."],"en":"Estonia","vg":["vizesiz",90,"Official and ordinary passport holders are exempted from visa for their travels up to 90 days within 6 months starting from the first entry date."],"tk":[["Tallinn Büyükelçiliği","Büyükelçilik","https://tallin-be.mfa.gov.tr/","Embassy of Türkiye, Tallinn"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-03-31"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Tallinn","Hiiumaamudeliklubi","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Tallinna_vanalinn_2015.jpg"]},"ET":{"ad":"Etiyopya","vt":["vize",null,"Umuma Mahsus Pasaport hamili Türk vatandaşları ise vizeye tabidir."],"en":"Ethiopia","vg":["vize",null,"Official/service and ordinary passport holders are required to have visa."],"tk":[["Addis Ababa Büyükelçiliği","Büyükelçilik","https://addisababa-be.mfa.gov.tr/","Embassy of Türkiye, Addis Ababa"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-08-27"],"ft":["Dallol","A.Savin","FAL","http://artlibre.org/licence/lal/en","https://commons.wikimedia.org/wiki/File:ET_Afar_asv2018-01_img58_Dallol.jpg"]},"SZ":{"ad":"Esvatini","vt":["kapida","30 gün","Diplomatik, hususî , hizmet ve umuma mahsus pasaport hamili vatandaşlarımız 30 gün süreli vizelerini sınır kapılarında kaşe tatbiki şeklinde ve harçsız olarak alabilmektedirler. 30 günü aşan ziyaretler için Esvatini Büyükelçiliklerinden vize temin edilmesi gerekmektedir."],"en":"Eswatini","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"yk":[["fk","Ankara"],["fk","İstanbul"],["fk","İzmir"]],"pt":{"hususi":["kapida","mfa","30 gün süreli vize sınır kapısında harçsız verilir."],"hizmet":["kapida","mfa","30 gün süreli vize sınır kapısında harçsız verilir."],"diplomatik":["kapida","mfa","30 gün süreli vize sınır kapısında harçsız verilir."]},"tv":[2,"2026-07-10"],"ft":["Mbabane","Athena Lao from Bulgaria","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Mbabane_(6035476964).jpg"]},"MA":{"ad":"Fas","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Morocco","vg":["vizesiz",90,"Ordinary and official passport holders are exempt from visa for their travels up to 90 days."],"tk":[["Rabat Büyükelçiliği","Büyükelçilik","https://rabat-be.mfa.gov.tr/","Embassy of Türkiye, Rabat"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-09-04"],"ft":["Chefchaouen","Fbrandao.1963","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:2018_01_(Blue)_-_Chaouen.jpg"]},"FJ":{"ad":"Fiji","vt":["vizesiz","90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Fiji","vg":["evize",30,"Ordinary passport holders are required to have visa to enter Türkiye. These passport holders may obtain their one-month single-entry e-Visas via the website www.evisa.gov.tr. They can also get their 90-day multiple-entry visas from Turkish missions."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2024-12-02"],"ft":["Suva","Maksym Kozlenko","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Suva,_Fiji_52.jpg"]},"CI":{"ad":"Fildişi Sahili","vt":["vize",null,"Umuma mahsus pasaport hamilleri ise vizeye tabidir."],"en":"Cote d’Ivoire","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Abidjan Büyükelçiliği","Büyükelçilik","https://abidjan-be.mfa.gov.tr/","Embassy of Türkiye, Abidjan"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-02-18"],"sg":[[2,"2026-11-09"]]},"PH":{"ad":"Filipinler","vt":["vizesiz","30 gün","Umuma mahsus pasaport hamili Türk vatandaşları 30 güne kadar ikamet süreli seyahatlerinde vizeden muaftır."],"en":"Philippines","vg":["kosullu_evize",null,"Ordinary passport holders are required to have visa. Holders of such passports may obtain their 30-day single-entry e-visas via the website www.evisa.gov.tr, provided that they have a valid Schengen members or USA, UK, Ireland visa or residence permit."],"tk":[["Manila Büyükelçiliği","Büyükelçilik","https://manila-be.mfa.gov.tr/","Embassy of Türkiye, Manila"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-09-01"],"ft":["Manila","Patrick Roque","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Manila_Bay,_Roxas_Boulevard_buildings_with_navy_fleet_(Ermita_and_Malate,_Manila)(2017-12-31).jpg"]},"PS":{"ad":"Filistin","vt":["ozel",null,"Vatandaşlarımıza vize uygulanmamaktadır. Filistin’e seyahat edecek Türkiye Cumhuriyeti vatandaşlarının İsrail vizesi almaları gerekmektedir (Mısır üzerinden Gazze Şeridi’ne girecek vatandaşlarımız hariç)."],"en":"Palestine","vg":["kosullu_evize",null,"Ordinary passport holders are required to have visa to enter Türkiye. Ordinary passport holder Palestine citizens with a valid Schengen members or USA, UK, Ireland visa or residence permit, provided that certain conditions are fulfilled, may obtain 30-day single-entry e-visas via the website www.evisa.gov.tr ."],"tk":[["Kudüs Başkonsolosluğu","Başkonsolosluk","https://kudus-bk.mfa.gov.tr/","Consulate General of Türkiye, Jerusalem"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["ozel","mfa","Filistin vize uygulamıyor; giriş İsrail üzerinden olduğundan İsrail kuralları geçerli."],"hizmet":["ozel","mfa","Filistin vize uygulamıyor; giriş İsrail üzerinden olduğundan İsrail kuralları geçerli."],"diplomatik":["ozel","mfa","Filistin vize uygulamıyor; giriş İsrail üzerinden olduğundan İsrail kuralları geçerli."]},"tv":[4,"2026-08-26"],"ft":["Ramallah","أمين","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Ramallah_2024.jpg"]},"FI":{"ad":"Finlandiya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Finland","vg":["vizesiz",90,"Official and Ordinary passport holders are exempted from visa for their travels up to 90 days within 180 days starting from the first entry date."],"bv":{"nereye":"Vize işlerinde VFS Global'in yürüttüğü vize merkezleri Ankara, İstanbul, İzmir ve Antalya'da hizmet verir; vize sorularını da VFS Global yanıtlar.","en":"Visa centres run by VFS Global serve Ankara, Istanbul, Izmir and Antalya; VFS Global also answers visa questions.","araci":"VFS Global","resmi":{"ad":"Finlandiya Ankara Büyükelçiliği, Viisumi ja oleskelulupa Suomeen","url":"https://finlandabroad.fi/web/tur/viisumi-ja-oleskelulupa-suomeen"}},"tk":[["Helsinki Büyükelçiliği","Büyükelçilik","https://helsinki-be.mfa.gov.tr/","Embassy of Türkiye, Helsinki"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-03-13"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Kuopio","Kabelleger / David Gubler","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:VR_Sr1_3015_Kuopio_Drawbridge.jpg"]},"FR":{"ad":"Fransa","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"France","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"bv":{"nereye":"Başvuru formu France-Visas portalında doldurulur, dosya bağlı olduğunuz vize merkezine teslim edilir. Hangi merkeze gideceğiniz France-Visas'ta gösterilir.","en":"The application form is completed on the France-Visas portal and the file is submitted to your visa centre; France-Visas shows which centre to use.","araci":null,"resmi":{"ad":"Fransa'nın Türkiye Büyükelçiliği, Vize Başvurusu","url":"https://tr.diplomatie.gouv.fr/tr/demander-un-visa"}},"tk":[["Avrupa Konseyi Nezdinde Türkiye Daimi Temsilciliği","Daimi Temsilcilik","https://avkons-dt.mfa.gov.tr/","Permanent Mission of Türkiye to the Council of Europe"],["Bordeaux Başkonsolosluğu","Başkonsolosluk","https://bordo-bk.mfa.gov.tr/","Consulate General of Türkiye, Bordeaux"],["Lyon Başkonsolosluğu","Başkonsolosluk","https://lyon-bk.mfa.gov.tr/","Consulate General of Türkiye, Lyon"],["Marsilya Başkonsolosluğu","Başkonsolosluk","https://marsilya-bk.mfa.gov.tr/","Consulate General of Türkiye, Marseille"],["Nantes Başkonsolosluğu","Başkonsolosluk","https://nant-bk.mfa.gov.tr/","Consulate General of Türkiye, Nantes"],["OECD Daimi Temsilciliği","Daimi Temsilcilik","https://oecd-dt.mfa.gov.tr/","Permanent Mission of Türkiye to OECD"],["Paris Başkonsolosluğu","Başkonsolosluk","https://paris-bk.mfa.gov.tr/","Consulate General of Türkiye, Paris"],["Paris Büyükelçiliği","Büyükelçilik","https://paris-be.mfa.gov.tr/","Embassy of Türkiye, Paris"],["Strazburg Başkonsolosluğu","Başkonsolosluk","https://strazburg-bk.mfa.gov.tr/","Consulate General of Türkiye, Strasbourg"],["UNESCO Daimi Temsilciliği","Daimi Temsilcilik","https://unesco-dt.mfa.gov.tr/","Permanent Mission of Türkiye to UNESCO"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-10-21"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Tour Eiffel, Paris","Jorge Royan","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Paris_-_The_Eiffel_Tower_in_spring_-_2307.jpg"]},"GA":{"ad":"Gabon","vt":["vize",null,"Umuma mahsus pasaport hamili vatandaşlarımız vizeye tabidir. Gabon’a seyahat edecek vatandaşlarımızın en az 3 ay geçerli pasaporta sahip olmaları gerekmektedir. Vatandaşlarımızın Gabon’a varış tarihlerinden 1 ay sonra Gabon Göç İdaresine başvuruda bulunarak ücret karşılığında kısa süreli oturum izni almaları gerekmektedir."],"en":"Gabon","vg":["vize",null,"Ordinary passport holder citizens of Gabon are required to obtain visa to enter Türkiye."],"tk":[["Librevil Büyükelçiliği","Büyükelçilik","https://librevil-be.mfa.gov.tr/","Embassy of Türkiye, Libreville"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-03-30"]},"GM":{"ad":"Gambiya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Gambia","vg":["vize",null,"Ordinary, special and service passport holders are required to have visa to enter Türkiye."],"tk":[["Banjul Büyükelçiliği","Büyükelçilik","https://banjul-be.mfa.gov.tr/","Embassy of Türkiye, Banjul"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-01-16"],"ft":["Banjul","IsaacTuray","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:Banjul_Gambia_skyline.jpg"]},"GH":{"ad":"Gana","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Ghana","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Akra Büyükelçiliği","Büyükelçilik","https://akra-be.mfa.gov.tr/","Embassy of Türkiye, Accra"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-07"],"sg":[[2,"2026-11-09"]],"ft":["Accra","Goldenwabbit","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Accra_town.jpg"]},"GN":{"ad":"Gine","vt":["vize",null,"Umuma Mahsus Pasaport hamili Türk vatandaşları vizeye tabidir."],"en":"Guinea","vg":["vize",null,"Official/service and ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Konakri Büyükelçiliği","Büyükelçilik","https://konakri-be.mfa.gov.tr/","Embassy of Türkiye, Conakry"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-02-25"],"ft":["Conakry","Alpha hmd","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Un_aper%C3%A7u_de_la_ville_de_conakry.jpg"]},"GW":{"ad":"Gine Bissau","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Guinea-Bissau","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Bissau Büyükelçiliği","Büyükelçilik","https://bissau-be.mfa.gov.tr/","Embassy of Türkiye, Bissau"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2025-12-11"],"ft":["Bissau","jbdodane","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:20130610_-_Monumento_aos_Her%C3%B3is_da_Independ%C3%AAncia.jpg"]},"GD":{"ad":"Grenada","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Grenada","vg":["evize",90,"Ordinary passport holders are required to have visa to enter Türkiye. They can obtain three month multiple entry e-Visas via the website www.evisa.gov.tr."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-01-05"],"ft":["St. George's","P. Hughes","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Grenada_-_St._George.jpg"]},"GT":{"ad":"Guatemala","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Guatemala","vg":["vizesiz",90,"Official and ordinary passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Guatemala Büyükelçiliği","Büyükelçilik","https://guatemala-be.mfa.gov.tr/","Embassy of Türkiye, Guatemala City"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-03-12"],"ft":["Pacaya Volcano","Christopher Crouzet","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:View_from_Volcano_Pacaya,_Guatemala.jpg"]},"GY":{"ad":"Guyana","vt":["vize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir."],"en":"Guyana","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye and they can get their 15 day period visas from Turkish diplomatic representations abroad."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-08-26"]},"ZA":{"ad":"Güney Afrika Cumhuriyeti","vt":["kapida","30 gün","Umuma Mahsus Pasaport hamili vatandaşlarımız 30 güne kadar süreli vizelerini sınır kapılarından kaşe tatbiki şeklinde ve harçsız olarak alabilmektedir."],"en":"South Africa","vg":["evize",30,"Ordinary passport holders are required to have visa to enter Türkiye. They can obtain multiple entry sticker visas that allow a 90-day stay from Turkish representations abroad or multiple entry e-visas that allow a 30-day stay via the website https://dtvgroup.com.tr."],"tk":[["Cape Town Başkonsolosluğu","Başkonsolosluk","https://capetown-bk.mfa.gov.tr/","Consulate General of Türkiye, Cape Town"],["Pretoria Büyükelçiliği","Büyükelçilik","https://pretoria-be.mfa.gov.tr/","Embassy of Türkiye, Pretoria"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-05-27"],"ft":["Boulders Beach","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Ping%C3%BCinos_de_El_Cabo_(Spheniscus_demersus),_Playa_de_Boulders,_Simon%27s_Town,_Sud%C3%A1frica,_2018-07-23,_DD_PAN_40-42.jpg"]},"SS":{"ad":"Güney Sudan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"South Sudan","vg":["vize",null,"Ordinary, service and special passport holders are required to have visa to enter Türkiye."],"tk":[["Juba Büyükelçiliği","Büyükelçilik","https://juba-be.mfa.gov.tr/","Embassy of Türkiye, Juba"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-05-17"],"ft":["Kimotong","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Kimotong,_Sud%C3%A1n_del_Sur,_2024-01-23,_DD_37.jpg"]},"GE":{"ad":"Gürcistan","vt":["vizesiz","1 yıl","Umuma mahsus, diplomatik, hizmet ve hususî pasaport hamili vatandaşlarımız bir yıla kadar seyahatlerinde vizeden muaftırlar. Vatandaşlarımızın geçerli yeni tip kimlik kartıyla da Gürcistan’a vizesiz olarak seyahat edebilmeleri mümkündür. 1 Ocak 2026 tarihi itibariyle Gürcistan’a umuma mahsus pasaportla veya kimlik kartıyla seyahat edecek vatandaşlarımızın zorunlu seyahat (sağlık ve kaza) sigortası yaptırmaları gerekmektedir. Gürcistan’da bulunan veya yabancı bir sigorta şirketi tarafından düzenlenebilecek, Gürcistan'daki kalış süresinin tamamını (hem giriş hem çıkış tarihlerini) kapsayan ve en az 30.000 Gürcistan Larisi teminat tutarına sahip sigorta poliçesinin fiziksel veya elektronik formatta İngilizce veya Gürcüce ibraz edilmesi talep edilmektedir."],"en":"Georgia","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Batum Başkonsolosluğu","Başkonsolosluk","https://batum-bk.mfa.gov.tr/","Consulate General of Türkiye, Batumi"],["Tiflis Büyükelçiliği","Büyükelçilik","https://tiflis-be.mfa.gov.tr/","Embassy of Türkiye, Tbilisi"]],"yk":[["be","Ankara"],["bk","Trabzon"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-03-13"],"ft":["Tbilisi","Marcin Konsek","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:2014_Tbilisi,_Domy_na_Starym_Mie%C5%9Bcie_(04).jpg"]},"HT":{"ad":"Haiti","vt":["kapida","90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri vizeye tabidir. Haiti'ye seyahat eden umuma mahsus pasaport hamili vatandaşlarımız Haiti'ye girişte havaalanında 10 ABD Doları karşılığında 90 gün kalma imkânı veren ve turist kartı olarak adlandırılan giriş vizesi alarak ülkeye girebilmektedir. Umuma mahsus pasaport hamili vatandaşlarımız ülkeden çıkışta ise 15 ABD Doları gümrük vergisi ödemektedirler."],"en":"Haiti","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vize","mfa","Varışta turist kartı imkânı resmî metinde yalnızca umuma mahsus pasaport için yazıyor."],"hizmet":["vize","mfa","Varışta turist kartı imkânı resmî metinde yalnızca umuma mahsus pasaport için yazıyor."],"diplomatik":["vize","mfa","Varışta turist kartı imkânı resmî metinde yalnızca umuma mahsus pasaport için yazıyor."]},"tv":[4,"2026-07-10"],"sg":[[1,"2026-06-25"]]},"HR":{"ad":"Hırvatistan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Croatia","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"bv":{"nereye":"Başvuru yetkili Hırvatistan büyükelçiliği/konsolosluğuna ya da VFS Global vize başvuru merkezine yapılır; Türkiye'de VFS Global merkezleri vardır.","en":"Apply at the competent Croatian embassy or consulate, or at a VFS Global visa application centre; VFS Global has centres in Türkiye.","araci":"VFS Global","resmi":{"ad":"Hırvatistan Dışişleri, Applying for a Schengen visa for Croatia","url":"https://mvep.gov.hr/consular-information-259678/visas-264601/issuance-procedure-264602/applying-for-a-schengen-visa-for-croatia-264603/264603"}},"tk":[["Zagreb Büyükelçiliği","Büyükelçilik","https://zagreb-be.mfa.gov.tr/","Embassy of Türkiye, Zagreb"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-05-18"],"sch":1,"eu":1,"sila":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Dubrovnik","Diego Delso","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Casco_viejo_de_Dubrovnik,_Croacia,_2014-04-14,_DD_04.JPG"]},"IN":{"ad":"Hindistan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri ise vizeye tabidir."],"en":"India","vg":["kosullu_evize",null,"Ordinary, Special and Service passport holders are required to have visa to enter Türkiye. Ordinary, Special and Service passport holders with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their single entry e-Visas valid for one month via the website www.evisa.gov.tr, provided that they meet certain conditions."],"tk":[["Haydarabad Başkonsolosluğu","Başkonsolosluk","https://haydarabad-bk.mfa.gov.tr/","Consulate General of Türkiye, Hyderabad"],["Mumbai Başkonsolosluğu","Başkonsolosluk","https://mumbai-bk.mfa.gov.tr/","Consulate General of Türkiye, Mumbai"],["Yeni Delhi Büyükelçiliği","Büyükelçilik","https://yenidelhi-be.mfa.gov.tr/","Embassy of Türkiye, New Delhi"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-06-16"],"ft":["India Gate, New Delhi","Navonildutta4","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:India_Gate_Legendary_Saga_Of_Supreme_Sacrifice.jpg"]},"NL":{"ad":"Hollanda","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Hususi ve umuma mahsus pasaport hamili Türk vatandaşları Hollanda havalimanlarından transit olarak Schengen bölgesi dışına yapacakları transit geçişlerde transit vizeye tabidir. Türk vatandaşı gemi mürettebatı, Uluslararası Çalışma Örgütü Gemi Adamı Kimlik Belgesi Sözleşmesi No: 108 (1958) veya No: 185 (2003), Uluslararası Deniz Trafiğinin Kolaylaştırılması Sözleşmesi ve ilgili Hollanda ulusal mevzuatı çerçevesinde düzenlenmiş geçerli bir gemi adamı kimlik belgesi hamili olması kaydıyla havalimanı transit vizesinden muaftır."],"en":"Netherlands","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"bv":{"nereye":"Başvuru formu Hollanda Dışişleri'nin çevrimiçi sisteminde doldurulur, dosya VFS Global merkezine teslim edilir.","en":"The application form is completed in the Dutch Foreign Ministry's online system and the file is submitted to a VFS Global centre.","araci":"VFS Global","resmi":{"ad":"Netherlands Worldwide, Applying for a Schengen visa in Türkiye","url":"https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-turkiye"}},"tk":[["Amsterdam Başkonsolosluğu","Başkonsolosluk","https://amsterdam-bk.mfa.gov.tr/","Consulate General of Türkiye, Amsterdam"],["Deventer Başkonsolosluğu","Başkonsolosluk","https://deventer-bk.mfa.gov.tr/","Consulate General of Türkiye, Deventer"],["Lahey Büyükelçiliği","Büyükelçilik","https://lahey-be.mfa.gov.tr/","Embassy of Türkiye, The Hague"],["Rotterdam Başkonsolosluğu","Başkonsolosluk","https://rotterdam-bk.mfa.gov.tr/","Consulate General of Türkiye, Rotterdam"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa","Dışişleri: hususi pasaportla Hollanda havalimanlarından Schengen dışına aktarmada havalimanı transit vizesi gerekir."],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-18"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Damrak, Amsterdam","Basile Morin","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Colorful_canal_houses_at_golden_hour_in_Damrak_avenue_Amsterdam_the_Netherlands.jpg"]},"CW":{"ad":"Hollanda Antilleri (Curacao,St. Maarten, Bonaire, St. Eustatius ve Saba)","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Umuma Mahsus Pasaport hamilleri vize başvurularını, resmi ikametleri başka bir ülkede bulunmadığı takdirde, Türkiye’deki Hollanda Büyükelçiliği veya Başkonsolosluklarına yapmaları gerekmektedir."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-09-09"],"ft":["Willemstad","Martin Falbisoner","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:View_of_Otrobanda,_Willemstad,_Cura%C3%A7ao_-_February_2020.jpg"]},"HN":{"ad":"Honduras","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Honduras","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-08-25"],"ft":["Tegucigalpa","Luis Alfredo Romero","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Centro_historico_de_Tegucigalpa_y_Comayag%C3%BCela.jpg"]},"HK":{"ad":"Hong Kong Özel İdare Bölgesi","vt":["vizesiz","90 gün","Pasaport geçerlilik süresi en az 6 ay olan umuma mahsus pasaport hamili Türk vatandaşları, Hong Kong Özel İdare Bölgesi’ne 90 güne kadar yapacakları turistik veya iş görüşmesi amaçlı seyahatlerinde vizeden muaftır."],"en":"Hong Kong Special Administrative Region of PRC","vg":["vizesiz",90,"Hong Kong Special Administrative Region of the PRC: Ordinary and official “Hong Kong Special Administrative Region of the People's Republic of China ( SAR ) Passport” holders are exempted from visa for their travels up to 90 days."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-09-04"],"ft":["Hong Kong","Diliff","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Hong_Kong_Skyline_Restitch_-_Dec_2007.jpg"]},"IQ":{"ad":"Irak","vt":["ozel",null,"15 yaşından küçük ve 50 yaşından büyük umuma mahsus pasaport hamilleri 30 gün süreyle vizeden muaftır. 15-50 yaş arasındaki umuma mahsus pasaport hamilleri vizeye tabidir."],"en":"Iraq","vg":["ozel",null,"Ordinary passport holder Iraqi nationals under the age of 15 and over the age of 50 are exempted from visa up to 90 days in any 180-day period. Ordinary passport holder Iraqi nationals between the ages of 15-50 are required to have visa to enter Türkiye. Ordinary passport holders between the ages of 15-50 who hold a valid Schengen members or USA, UK, Ireland visa or residence permit may get their single entry e-Visas valid for one month via the website www.evisa.gov.tr, provided that they meet certain conditions.."],"tk":[["Bağdat Büyükelçiliği","Büyükelçilik","https://bagdat-be.mfa.gov.tr/","Embassy of Türkiye, Baghdad"],["Basra Başkonsolosluğu","Başkonsolosluk","https://basra-bk.mfa.gov.tr/","Consulate General of Türkiye, Basra"],["Erbil Başkonsolosluğu","Başkonsolosluk","https://erbil-bk.mfa.gov.tr/","Consulate General of Türkiye, Erbil"],["Musul Başkonsolosluğu","Başkonsolosluk","https://musul-bk.mfa.gov.tr/","Consulate General of Türkiye, Mosul"],["Süleymaniye Konsolosluk Ajanlığı","Konsolosluk Ajanlığı","https://suleymaniye.ka.mfa.gov.tr/","Consular Agency of Türkiye, Sulaymaniyah"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Gaziantep"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-10-23"],"ft":["Sulaymaniyah","Diyar Muhammed","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:View_of_Sulaymaniyah_(Slemani)_City_in_Winter_-_Snow_2015.JPG"]},"GB":{"ad":"İngiltere","vt":["vize",null,"Diplomatik, hususî, hizmet ve umuma mahsus pasaport hamili vatandaşlarımız vizeye tabidir. İngiltere üzerinden diğer ülkelere aktarmalı seyahat edecek vatandaşlarımız transit vizeye tabidir. Bununla birlikte, vatandaşlarımızın, gidilecek ülkeye (onward flight) 24 saat içinde uçmaları ve gerekli vizelerinin/belgelerinin olması şartının yanı sıra belirli koşulları sağlamaları halinde, transit vizeden muaf olacakları (transit without visa concession) Londra Başkonsolosluğumuz tarafından bildirilmektedir. Ayrıntılı bilgi için http://www.mfa.gov.tr/ingiltere-uzerinden-diger-ulkelere-aktarmali-seyahat-edecek-vatandaslarimiza-yonelik-duyuru_-13-mart-2014.tr.mfa adresine bakınız."],"en":"United Kingdom","vg":["vizesiz",90,"Ordinary passport holders who travel for touristic purposes are exempt from visas for up to 90 days in any 180 day period."],"tk":[["Edinburgh Başkonsolosluğu","Başkonsolosluk","https://edinburg-bk.mfa.gov.tr/","Consulate General of Türkiye, Edinburgh"],["Londra Başkonsolosluğu","Başkonsolosluk","https://londra-bk.mfa.gov.tr/","Consulate General of Türkiye, London"],["Londra Büyükelçiliği","Büyükelçilik","https://londra-be.mfa.gov.tr/","Embassy of Türkiye, London"],["Manchester Başkonsolosluğu","Başkonsolosluk","https://manchester-bk.mfa.gov.tr/","Consulate General of Türkiye, Manchester"]],"yk":[["be","Ankara"],["bk","İstanbul"],["k","İzmir"],["k","Antalya"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[2,"2026-09-09"],"ft":["Palace of Westminster, London","Colin","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Palace_of_Westminster_from_the_dome_on_Methodist_Central_Hall.jpg"]},"IR":{"ad":"İran","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Iran","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Meşhed Başkonsolosluğu","Başkonsolosluk","https://meshed-bk.mfa.gov.tr/","Consulate General of Türkiye, Mashhad"],["Tahran Büyükelçiliği","Büyükelçilik","https://tahran-be.mfa.gov.tr/","Embassy of Türkiye, Tehran"],["Tebriz Başkonsolosluğu","Başkonsolosluk","https://tebriz-bk.mfa.gov.tr/","Consulate General of Türkiye, Tabriz"],["Urumiye Başkonsolosluğu","Başkonsolosluk","https://urumiye-bk.mfa.gov.tr/","Consulate General of Türkiye, Urmia"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Erzurum"],["bk","Trabzon"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-10-23"],"ft":["Tehran","Amir Pashaei","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:North_of_tehran.jpg"]},"IE":{"ad":"İrlanda","vt":["vize",null,"Umuma mahsus, hizmet ve hususî pasaport hamilleri vizeye tabidir."],"en":"Ireland","vg":["vizesiz",90,"Ordinary passport holders are exempted from visa up to 90 days in any 180-day period."],"tk":[["Dublin Büyükelçiliği","Büyükelçilik","https://dublin-be.mfa.gov.tr/","Embassy of Türkiye, Dublin"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa","Bakan heyetine dahil resmî ziyarette vizeden muaf."],"hizmet":["vize","mfa","Bakan heyetine dahil resmî ziyarette vizeden muaf."],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-03-20"],"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Dublin","瑞丽江的河水","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Dublin_-_aerial_-_2025-07-07_01.jpg"]},"ES":{"ad":"İspanya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Spain","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"bv":{"nereye":"Başvurular BLS International ofislerine, BLS'nin kendi sitesinden alınan randevuyla yapılır; BLS hizmet bedeli ayrıca ödenir.","en":"Applications are made at BLS International offices with an appointment booked on BLS's own website; the BLS service fee is paid separately.","araci":"BLS International","resmi":{"ad":"İspanya İstanbul Başkonsolosluğu, vize başvuru yeri","url":"https://www.exteriores.gob.es/Consulados/estambul/es/ServiciosConsulares/Paginas/index.aspx?scco=Turqu%c3%ada&scd=141&scca=Visados&scs=Lugar+de+presentaci%c3%b3n+de+solicitudes+de+visado"}},"tk":[["Barselona Başkonsolosluğu","Başkonsolosluk","https://barselona-bk.mfa.gov.tr/","Consulate General of Türkiye, Barcelona"],["Madrid Büyükelçiliği","Büyükelçilik","https://madrid-be.mfa.gov.tr/","Embassy of Türkiye, Madrid"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-01"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Plaza de España, Sevilla","Carlos Delgado","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Plaza_de_Espa%C3%B1a_(Sevilla)_-_01.jpg"]},"IL":{"ad":"İsrail","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Israel","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Tel Aviv Büyükelçiliği","Büyükelçilik","https://telaviv-be.mfa.gov.tr/","Embassy of Türkiye, Tel Aviv"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-10-23"]},"SE":{"ad":"İsveç","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Sweden","vg":["vizesiz",90,"Official and Ordinary passport holders are exempted from visa for their travels up to 90 days within 180 days starting from the first entry date."],"bv":{"nereye":"İsveç İstanbul Başkonsolosluğu dış hizmet sağlayıcı VFS Global ile çalışır. Vize başvurusu yalnızca VFS Global'in İstanbul, Ankara, İzmir ve Antalya ofislerine yapılır; başkonsolosluğa doğrudan başvurulamaz.","en":"Sweden's Consulate General in Istanbul works with the external service provider VFS Global. Visa applications are accepted only at VFS Global's offices in Istanbul, Ankara, Izmir and Antalya; you cannot apply directly at the consulate.","araci":"VFS Global","resmi":{"ad":"İsveç İstanbul Başkonsolosluğu, How to apply?","url":"https://www.swedenabroad.se/en/about-sweden-non-swedish-citizens/turkey/going-to-sweden/visiting-sweden/applying-for-a-visa-in-istanbul/"}},"tk":[["Stokholm Büyükelçiliği","Büyükelçilik","https://stokholm-be.mfa.gov.tr/","Embassy of Türkiye, Stockholm"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-05-18"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"]],"son_kontrol":"2026-11-29"}},"CH":{"ad":"İsviçre","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Switzerland","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"bv":{"nereye":"90 güne kadar Schengen vizesi için randevu alınır ve başvuru, İsviçre'nin dış hizmet sağlayıcısı VFS Global üzerinden yapılır.","en":"For Schengen visas of up to 90 days, book an appointment and apply through Switzerland's external service provider VFS Global.","araci":"VFS Global","resmi":{"ad":"İsviçre'nin Türkiye temsilcilikleri, Visa – Entry to and residence in Switzerland","url":"https://www.schweiz-tuerkei.eda.admin.ch/en/visa-entry-to-and-residence-in-switzerland"}},"tk":[["Bern Büyükelçiliği","Büyükelçilik","https://bern-be.mfa.gov.tr/","Embassy of Türkiye, Bern"],["BM Cenevre Ofisi Daimi Temsilciliği","Daimi Temsilcilik","https://cenevreofisi-dt.mfa.gov.tr/","Permanent Mission of Türkiye to the UN Office at Geneva"],["Cenevre Başkonsolosluğu","Başkonsolosluk","https://cenevre-bk.mfa.gov.tr/","Consulate General of Türkiye, Geneva"],["Dünya Ticaret Örgütü Nezdinde Türkiye  Daimi Temsilciliği","Daimi Temsilcilik","https://dto-dt.mfa.gov.tr/","Permanent Mission of Türkiye to WTO"],["Zürih Başkonsolosluğu","Başkonsolosluk","https://zurih-bk.mfa.gov.tr/","Consulate General of Türkiye, Zurich"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa","Resmî görev ya da kazanç getirici bir iş yapmadan yapılan diğer seyahatler için."],"hizmet":["vizesiz","mfa","Resmî görev ya da kazanç getirici bir iş yapmadan yapılan diğer seyahatler için."],"diplomatik":["vizesiz","mfa","Resmî görev ya da kazanç getirici bir iş yapmadan yapılan diğer seyahatler için."]},"tv":[1,"2026-08-14"],"sch":1,"ft":["Matterhorn, Zermatt","Ximonic (Simo Räsänen)","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Matterhorn_as_seen_from_Zermatt,_Wallis,_Switzerland,_2012_August.jpg"]},"IT":{"ad":"İtalya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. (Vatikan için de geçerlidir)."],"en":"Italy","vg":["vizesiz",90,"Ordinary and official passport holders are exempt from visa for their travels up to 90 days."],"bv":{"nereye":"Vize başvuruları İtalya temsilciliklerinin yetkilendirdiği iDATA merkezlerinden yapılır.","en":"Visa applications are made at iDATA centres authorised by Italy's missions.","araci":"iDATA","resmi":{"ad":"İtalya Ankara Büyükelçiliği, Dove chiedere un visto","url":"https://ambankara.esteri.it/it/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/dove-chiedere-un-visto/"}},"tk":[["Milano Başkonsolosluğu","Başkonsolosluk","https://milano-bk.mfa.gov.tr/","Consulate General of Türkiye, Milan"],["Roma Büyükelçiliği","Büyükelçilik","https://roma-be.mfa.gov.tr/","Embassy of Türkiye, Rome"]],"yk":[["be","Ankara"],["bk","İstanbul"],["k","İzmir"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-09-10"],"sch":1,"eu":1,"sila":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Colosseum, Roma","Anil Öztas","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:Rom_(IT),_Kolosseum_--_2024_--_0610.jpg"]},"IS":{"ad":"İzlanda","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Iceland","vg":["vizesiz",90,"Ordinary and Official passport holders are exempt from visa for their travels up to 90 days."],"bv":{"nereye":"Türkiye'de İzlanda'yı Danimarka Ankara Büyükelçiliği temsil eder; başvuru VFS Global ofisine yapılır.","en":"In Türkiye, Iceland is represented by the Danish Embassy in Ankara; applications are made at the VFS Global office.","araci":"VFS Global","resmi":{"ad":"İzlanda devlet portalı, Where to apply (Schengen)","url":"https://island.is/en/get-a-visa/where-to-apply-schengen"}},"yk":[["fk","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-05-05"],"sch":1,"ft":["Reykjavík","Hedwig Storch","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Reykjav%C3%ADk_5545_(cropped).JPG"]},"JM":{"ad":"Jamaika","vt":["vizesiz","90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Jamaica","vg":["evize",90,"Ordinary passport holders are required to have visa to enter Türkiye. They can obtain three month multiple entry e-Visas via the website www.evisa.gov.tr."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-06-23"]},"JP":{"ad":"Japonya","vt":["vizesiz","90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Japan","vg":["vizesiz",90,"Ordinary and official passport holders are exempt from visa for their travels up to 90 days."],"tk":[["Nagoya Başkonsolosluğu","Başkonsolosluk","https://nagoya-bk.mfa.gov.tr/","Consulate General of Türkiye, Nagoya"],["Tokyo Büyükelçiliği","Büyükelçilik","https://tokyo-be.mfa.gov.tr/","Embassy of Türkiye, Tokyo"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-05-15"],"ft":["Kiyomizu-dera, Kyoto","Martin Falbisoner","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-01.jpg"]},"KH":{"ad":"Kamboçya","vt":["kapida","30 gün","Umuma Mahsus Pasaport hamilleri vizeye tabidir. 30 gün geçerli turistik amaçlı vizeler, Kamboçya’nın ülkemizdeki Fahri Konsolosluğunun yanı sıra, sınır kapılarında da verilmektedir. Umuma mahsus pasaport hamillerine vizeleri www.evisa.gov.kh adresinden e-vize olarak da ita edilmektedir."],"en":"Cambodia","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Punom Pen Büyükelçiliği","Büyükelçilik","https://punompen-be.mfa.gov.tr/","Embassy of Türkiye, Phnom Penh"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-09-15"],"ft":["Phnom Bakheng, Angkor","Satdeep Gill","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Phnom_Bakheng_temple_at_Angkor,_Cambodia.jpg"]},"CM":{"ad":"Kamerun","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Cameroon","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Yaounde Büyükelçiliği","Büyükelçilik","https://yaounde-be.mfa.gov.tr/","Embassy of Türkiye, Yaoundé"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa","Resmî heyet mensubu olanlar her 180 günde 90 gün vizeden muaf."],"hizmet":["vize","mfa","Resmî heyet mensubu olanlar her 180 günde 90 gün vizeden muaf."],"diplomatik":["vize","mfa","Resmî heyet mensubu olanlar her 180 günde 90 gün vizeden muaf."]},"tv":[2,"2026-05-15"]},"CA":{"ad":"Kanada","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Canada","vg":["vizesiz",90,"Ordinary passport holders are exempted from visa up to 90 days in any 180-day period."],"tk":[["ICAO Daimi Temsilciliği","Daimi Temsilcilik","https://icao-dt.mfa.gov.tr/","Permanent Mission of Türkiye to ICAO"],["Montreal Başkonsolosluğu","Başkonsolosluk","https://montreal-bk.mfa.gov.tr/","Consulate General of Türkiye, Montreal"],["Ottawa Büyükelçiliği","Büyükelçilik","https://ottava-be.mfa.gov.tr/","Embassy of Türkiye, Ottawa"],["Toronto Başkonsolosluğu","Başkonsolosluk","https://toronto-bk.mfa.gov.tr/","Consulate General of Türkiye, Toronto"],["Vancouver Başkonsolosluğu","Başkonsolosluk","https://vancouver-bk.mfa.gov.tr/","Consulate General of Türkiye, Vancouver"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[1,"2026-06-05"],"sg":[[1,"2026-06-04"]],"ft":["Moraine Lake, Banff","Florian Fuchs","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Lake_Moraine-Banff_National_Park.jpg"]},"ME":{"ad":"Karadağ","vt":["vize",null,"Umuma mahsus pasaport hamili vatandaşlarımız vizeye tabidir. Bununla birlikte halihazırda geçerli Schengen vizesine veya Avustralya, Japonya, Kanada, Yeni Zelanda, İrlanda, ABD ya da Birleşik Krallık tarafından verilmiş geçerli bir vizeye sahip seyahat belgesi hamilleri ile Schengen bölgesinde bulunan devletler veya Avustralya, Japonya, Kanada, Yeni Zelanda, İrlanda, ABD, Birleşik Krallık tarafından verilmiş oturma iznine sahip olan seyahat belgesi hamilleri Karadağ’a 30 gün süreyle seyahat edebilmektedir."],"en":"Montenegro","vg":["vizesiz",90,"Official and Ordinary passport holders are exempt from visa for their travels up to 90 days within 6 months starting from the first entry date."],"tk":[["Podgoritsa Büyükelçiliği","Büyükelçilik","https://podgorica-be.mfa.gov.tr/","Embassy of Türkiye, Podgorica"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-08-27"],"ft":["Perast","Marcin Konsek","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Wyspa_%C5%9Bw._Jerzego_w_Pera%C5%9Bcie_02.jpg"]},"QA":{"ad":"Katar","vt":["vizesiz","180 günde 90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri her 180 günde 90 gün süreyle vizeden muaftır."],"en":"Qatar","vg":["vizesiz",90,"Diplomatic, service, special and ordinary passport holders are exempted from visa for their travels with touristic purposes and transit to/from Türkiye up to 90 days within six months, starting from the first entry date."],"tk":[["Doha Büyükelçiliği","Büyükelçilik","https://doha-be.mfa.gov.tr/","Embassy of Türkiye, Doha"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-10-23"],"ft":["Souq Waqif, Doha","Diego Delso","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Souq_Waqif,_Doha,_Catar,_2013-08-05,_DD_107.JPG"]},"KZ":{"ad":"Kazakistan","vt":["vizesiz","180 günde 90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamili vatandaşlarımız her 180 günde 90 günü aşmamak kaydıyla vizeden muaftır. 1 Kasım 2026 tarihinden itibaren Kazakistan’a seyahat edecek vatandaşlarımızın Kazakistan’a seyahatlerinden en geç 72 saat öncesine kadar qazeta.kz internet sitesinden ücretsiz olarak elektronik izin başvurusu yapmaları gerekmekte olup, söz konusu iznin alınmasının 1 Temmuz 2027 tarihinden itibaren zorunlu hale geleceği, 16 yaşından küçük ve 65 yaşından büyük vatandaşlarımızın elektronik izin alma şartından muaf olacakları Kazakistan makamları tarafından bildirilmiştir."],"en":"Kazakhstan","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180 day period."],"tk":[["Aktau Başkonsolosluğu","Başkonsolosluk","https://aktau-bk.mfa.gov.tr/","Consulate General of Türkiye, Aktau"],["Almatı Başkonsolosluğu","Başkonsolosluk","https://almati-bk.mfa.gov.tr/","Consulate General of Türkiye, Almaty"],["Astana Büyükelçiliği","Büyükelçilik","https://astana-be.mfa.gov.tr/","Embassy of Türkiye, Astana"],["Türkistan Başkonsolosluğu","Başkonsolosluk","https://turkistan-bk.mfa.gov.tr/","Consulate General of Türkiye, Turkistan"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Antalya"],["bk","İzmir"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-08-18"]},"KE":{"ad":"Kenya","vt":["on_izin",null,"Kenya’nın 2024 yılında getirdiği Elektronik Seyahat Yetkilendirme Sistemi kapsamında, umuma mahsus pasaport hamili vatandaşlarımızın Kenya’yı ziyaretleri öncesinde \"www.etakenya.go.ke\" adresinden başvuru yapmaları gerekmekte olup bu başvurular ücrete tabidir. Ayrıca, Kenya'ya on iki (12) aydan daha kısa süre ile ikamet etmek amacıyla seyahat edecek Umuma Mahsus Pasaport hamili vatandaşlarımızın www.etakenya.go.ke veya www.insurance.ecitizen.go.ke web-sitesi üzerinden zorunlu seyahat sigortası satın almaları ve ülkeye girişte ibraz etmeleri gerekmektedir."],"en":"Kenya","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Nairobi Büyükelçiliği","Büyükelçilik","https://nairobi-be.mfa.gov.tr/","Embassy of Türkiye, Nairobi"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-10-19"],"sg":[[1,"2026-10-19"]]},"CY":{"ad":"Kıbrıs Rum Kesimi (GKRY)","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Vatandaşlarımız vizelerini Güney Kıbrıs’ın Atina Büyükelçiliğinden temin edebilirler."],"en":"Greek Cypriot Administration","vg":["evize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye. Both official and ordinary passport holders may obtain their visas via the website www.evisa.gov.tr or from missions of the Republic of Türkiye. Visa issuance at the Turkish border gates for all persons holding Greek Cypriot passports will be terminated as of 2 January 2026."],"pt":{"hususi":["vize","mfa","AB listesinde bu ülkenin Türk hususi pasaportlarına ulusal vize muafiyeti yok."],"hizmet":["vize","mfa","AB listesinde bu ülkenin Türk hizmet pasaportlarına ulusal vize muafiyeti yok."],"diplomatik":["vize","mfa","AB listesinde bu ülkenin Türk diplomatik pasaportlarına ulusal vize muafiyeti yok."]},"tv":[1,"2026-06-01"],"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Paphos","Michal Klajban","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Three_palm_trees_during_the_sunset,_Ayia_Marina_Chrysochous,_Paphos_District,_Cyprus_02.jpg"]},"KG":{"ad":"Kırgızistan","vt":["vizesiz","180 günde 90 gün","Umuma mahsus ve resmi pasaport hamilleri 180 gün içinde 90 günü aşmamak kaydıyla anılan ülkeye yapacakları seyahatlerinde vizeden muaftır."],"en":"Kyrgyzstan","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Bişkek Büyükelçiliği","Büyükelçilik","https://biskek-be.mfa.gov.tr/","Embassy of Türkiye, Bishkek"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Antalya"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-02-10"],"ft":["Bishkek","Aitenir","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:Bishkek_City%27s_business_center.jpg"]},"KI":{"ad":"Kiribati","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Kiribati","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2024-12-02"],"ft":["South Tarawa","Government of Kiribati","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:South_Tarawa_from_the_air.jpg"]},"CO":{"ad":"Kolombiya","vt":["vizesiz","90 gün","Umuma mahsus pasaport hamili Türk vatandaşları 90 güne kadar ikamet süreli seyahatlerinde vizeden muaftır."],"en":"Colombia","vg":["vizesiz",90,"Colombian nationals holding diplomatic, official and ordinary passport are exempted from visa for their travels up to 90 days."],"tk":[["Bogota Büyükelçiliği","Büyükelçilik","https://bogota-be.mfa.gov.tr/","Embassy of Türkiye, Bogotá"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-03-31"],"sg":[[2,"2026-10-16"]],"ft":["Las Lajas Sanctuary","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Santuario_de_Las_Lajas,_Ipiales,_Colombia,_2015-07-21,_DD_01.JPG"]},"KM":{"ad":"Komorlar Birliği","vt":["kapida",null,"Umuma Mahsus pasaport hamilleri vizeye tabi olup, vizelerini sınır kapılarında alabilmektedirler."],"en":"Comoros","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["kapida","mfa",null],"hizmet":["kapida","mfa",null],"diplomatik":["kapida","mfa",null]},"tv":[2,"2026-01-12"],"ft":["Moroni","Woodlouse","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Moroni_harbour_(2).jpg"]},"CG":{"ad":"Kongo","vt":["vize",null,"Umuma Mahsus Pasaport hamili Türk vatandaşları vizeye tabidir. Ülkede çalıştırılacak yabancı personel için çalışma izinlerinin varıştan önce Kongo Cumhuriyeti Temsilciliğinden alınması gerekmektedir."],"en":"Republic of Congo","vg":["vize",null,"Official/service and ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Brazavil Büyükelçiliği","Büyükelçilik","https://brazavil-be.mfa.gov.tr/","Embassy of Türkiye, Brazzaville"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2024-10-02"],"ft":["Brazzaville","Prével EPOTA","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Quartier_OCH.jpg"]},"CD":{"ad":"Kongo Demokratik Cumhuriyeti","vt":["vize",null,"Umuma mahsus, hususî ve hizmet pasaportu hamilleri vizeye tabidir."],"en":"Democratic Republic of Congo","vg":["vize",null,"Ordinary and service passport holders are required to have visa to enter Türkiye."],"tk":[["Kinşasa Büyükelçiliği","Büyükelçilik","https://kinsasa-be.mfa.gov.tr/","Embassy of Türkiye, Kinshasa"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-07-15"],"sg":[[4,"2026-08-04"],[3,"2026-08-04"],[2,"2026-08-28"],[2,"2026-03-24"]]},"KR":{"ad":"Kore Cumhuriyeti (Güney Kore)","vt":["on_izin","90 gün","Umuma mahsus pasaport hamili Türk vatandaşları 90 güne kadar ikamet süreli seyahatlerinde vizeden muaftır. Öte yandan, vatandaşlarımızın Kore'ye seyahatleri öncesinde Elektronik Seyahat Yetkilendirme (k-eta) kaydını www.k-eta.go.kr internet adresinden başvuru yaparak tamamlamaları gerekmektedir."],"en":"Republic of Korea (South Korea)","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Seul Büyükelçiliği","Büyükelçilik","https://seul-be.mfa.gov.tr/","Embassy of Türkiye, Seoul"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-05-28"],"ft":["Namdaecheon","Basile Morin","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Namdae_stream_water_reflection_of_colorful_clouds_from_Wolhwagyo_bridge_in_Gangneung_South_Korea.jpg"]},"KP":{"ad":"Kore Demokratik Halk Cumhuriyeti (Kuzey)","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"North Korea (Democratic People’s Republic of Korea)","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[4,"2025-04-29"],"ft":["Pyongyang","Christophe95","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Panoramic_view_from_Juche_Tower.jpg"]},"XK":{"ad":"Kosova","vt":["vizesiz","180 günde 90 gün","Umuma Mahsus Pasaport hamilleri 180 gün içinde 90 günü aşmamak kaydıyla, anılan ülkeye yapacakları seyahatlerinde vizeden muaftır."],"en":"Kosovo","vg":["vizesiz",90,"Citizens of Kosova holding diplomatic, official and ordinary passport are exempted from visa for their travels with touristic purposes and transit to/from Türkiye up to 90 days within six months, starting from the first entry date."],"tk":[["Priştine Büyükelçiliği","Büyükelçilik","https://pristine-be.mfa.gov.tr/","Embassy of Türkiye, Pristina"],["Prizren Başkonsolosluğu","Başkonsolosluk","https://prizren-bk.mfa.gov.tr/","Consulate General of Türkiye, Prizren"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-25"],"ft":["Pristina","Arben Llapashtica","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:PRISHTINA_2013_(13).jpg"]},"CR":{"ad":"Kosta Rika","vt":["vizesiz","180 günde 30 gün","Resmi (Diplomatik, Hizmet ve Hususi) ve Umuma Mahsus Pasaport hamili Türk vatandaşları Kosta Rika'ya yapacakları turistik amaçlı seyahatlerinde ve transit geçişlerinde 180 gün içinde 30 gün süreyle vizeden muaftır (30 günlük vize muafiyeti, Kosta Rika’ya varışın ardından zamanında başvurulması halinde toplam 90 güne kadar uzatılabilmektedir)."],"en":"Costa Rika","vg":["vizesiz",30,"Ordinary and official passport holders are exempted from visa for their travels up to 30 days."],"tk":[["San Hose Büyükelçiliği","Büyükelçilik","https://sanhose-be.mfa.gov.tr/","Embassy of Türkiye, San José"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-04-02"],"sg":[[2,"2026-07-30"],[1,"2026-09-18"]],"ft":["Arenal Volcano","Rhododendrites","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Arenal_volcano_(70785p).jpg"]},"KW":{"ad":"Kuveyt","vt":["kapida","90 gün","Umuma mahsus pasaport hamilleri vizeye tabi olup, 90 gün süreli vizelerini sınır kapılarında ücretsiz olarak alabilmektedirler."],"en":"Kuwait","vg":["vizesiz",90,"Official and ordinary passport holders are exempted from visa for their travels up to 90 days within last 180 days."],"tk":[["Kuveyt Büyükelçiliği","Büyükelçilik","https://kuveyt-be.mfa.gov.tr/","Embassy of Türkiye, Kuwait City"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-10-23"]},"MK":{"ad":"Kuzey Makedonya","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamili Türk vatandaşları 90 güne kadar ikamet süreli seyahatlerinde vizeden muaftır."],"en":"North Macedonia","vg":["vizesiz",90,"North Macedonian nationals holding diplomatic, service and ordinary passport are exempted from visa for their travels up to 90 days."],"tk":[["Üsküp Büyükelçiliği","Büyükelçilik","https://uskup-be.mfa.gov.tr/","Embassy of Türkiye, Skopje"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-09-10"],"ft":["Lake Mavrovo","Diego Delso","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Torre%C3%B3n_de_la_presa_del_lago_Mavrovo,_Macedonia_del_Norte,_2014-04-17,_DD_28.jpg"]},"CU":{"ad":"Küba","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Küba’ya seyahat etmeden en fazla 48 saat önce https://dviajeros.mitrans.gob.cu/inicio internet adresinde yer alan formun doldurulması ve otomatik olarak oluşturulacak QR kodunun ilgili havayolu ve sınır kapısındaki görevlilere basılı halde veya elektronik formatta gösterilmesi gerekmektedir."],"en":"Cuba","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Havana Büyükelçiliği","Büyükelçilik","https://havana-be.mfa.gov.tr/","Embassy of Türkiye, Havana"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-05-07"],"ft":["Santa Clara","Viktor Pinchuk","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Santa_Clara_(Cuba).jpg"]},"LA":{"ad":"Laos","vt":["vize",null,"Umuma mahsus, hizmet ve hususî pasaport hamilleri vizeye tabidir."],"en":"Laos","vg":["vize",null,"Ordinary and other types of official passport holders are required to have visa to enter Türkiye."],"tk":[["Viyentiyan Büyükelçiliği","Büyükelçilik","https://viyentiyan-be.mfa.gov.tr/","Embassy of Türkiye, Vientiane"]],"yk":[["fk","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-28"],"ft":["Tad Hang Waterfall","Basile Morin","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Tad_Hang_waterfalls_at_sunset,_Tad_Lo_village,_Bolaven_Plateau,_Laos.jpg"]},"LS":{"ad":"Lesotho","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Lesotho","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[2,"2026-06-17"],"ft":["Maseru","OER Africa","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Maseru_from_Parliament_Hill.jpg"]},"LV":{"ad":"Letonya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Latvia","vg":["vizesiz",90,"Official and Ordinary passport holders are exempted from visa for their travels up to 90 days within 180 days."],"tk":[["Riga Büyükelçiliği","Büyükelçilik","https://riga-be.mfa.gov.tr/","Embassy of Türkiye, Riga"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-04-01"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Riga","Diego Delso","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Vistas_desde_la_iglesia_de_San_Pedro,_Riga,_Letonia,_2012-08-07,_DD_12.JPG"]},"LR":{"ad":"Liberya","vt":["vize",null,"Umuma mahsus, hizmet ve hususî pasaport hamilleri vizeye tabidir. Liberya Büyükelçiliği’nin veya Liberya vizesi başvuru merkezinin bulunmadığı ülkelerden Liberya’ya seyahat edecek yolcular için varışta vize uygulaması mevcuttur. Varışta vize uygulaması sadece Monrovya’daki Roberts Uluslararası Havalimanı’na yapılan seyahatler için geçerlidir. Turizm, iş ve transit seyahatlerde bulunanlar bu imkandan yararlanabilmektedir. Varışta vize için Liberya’ya varıştan bir hafta önce https://apply.visaonarrival.lis.gov.lr/ internet adresi üzerinden çevrimiçi başvuru yapılması zorunludur."],"en":"Liberia","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-12-11"],"ft":["Monrovia","blk24ga","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Liberia,_Africa_-_panoramio_(256).jpg"]},"LY":{"ad":"Libya","vt":["evize",null,"Umuma mahsus pasaport hamili vatandaşlarımız vizeye tabidir. Libya vizesi başvurularının https://evisa.gov.ly internet adresinden yapılması gerektiği, bu platform dışında vize başvurusu kabul edilmediği Libya Devleti’nin Ankara Büyükelçiliği tarafından bildirilmiştir."],"en":"Libya","vg":["ozel",null,"Ordinary passport holder Libyan citizens, under the age of 16 and above the age of 45 are exempted from visa up to 90 days within any 180 day period for their touristic visits. Ordinary passport holders between the age of 16 and 45 are required to have visa. Ordinary passport holders between those ages with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their one month period single entry e-Visas via the website www.evisa.gov.tr."],"tk":[["Bingazi Başkonsolosluğu","Başkonsolosluk","https://bingazi-bk.mfa.gov.tr/","Consulate General of Türkiye, Benghazi"],["Misurata Başkonsolosluğu","Başkonsolosluk","https://misurata-bk.mfa.gov.tr/","Consulate General of Türkiye, Misrata"],["Trablus Büyükelçiliği","Büyükelçilik","https://trablus-be.mfa.gov.tr/","Embassy of Türkiye, Tripoli"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-08-31"],"ft":["Arch of Marcus Aurelius, Tripoli","Daniel and Kate Pett","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Marcus_Aurelius_Arch_Tripoli_Libya.jpg"]},"LI":{"ad":"Lihtenştayn","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Liechtenstein","vg":["vizesiz",90,"Ordinary and official passport holders are exempt from visa for their travels up to 90 days."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-08-18"],"sch":1,"ft":["Vaduz","A.Savin","FAL","http://artlibre.org/licence/lal/en","https://commons.wikimedia.org/wiki/File:Liechtenstein_asv2022-10_img02_Vaduz_Aussicht_beim_Schloss.jpg"]},"LT":{"ad":"Litvanya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Lithuania","vg":["vizesiz",90,"Official and Ordinary passport holders are exempted from visa for their travels up to 90 days within 180 days starting from the first entry date."],"tk":[["Vilnius Büyükelçiliği","Büyükelçilik","https://vilnius-be.mfa.gov.tr/","Embassy of Türkiye, Vilnius"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-04-28"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Gediminas Tower, Vilnius","BigHead","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Gedimino_pilis_by_Augustas_Didzgalvis.jpg"]},"LB":{"ad":"Lübnan","vt":["vizesiz","180 günde 90 gün","Umuma Mahsus Pasaport hamilleri 180 gün içinde 90 günü aşmamak kaydıyla, anılan ülkeye yapacakları seyahatlerinde vizeden muaftır."],"en":"Lebanon","vg":["vizesiz",90,"Official and ordinary passport holders are exempted from visa for their travels with touristic purposes and transit to/from Türkiye up to 90 days within six months, starting from the first entry date. Truck and bus drivers and co-drivers, crew members of civil airplanes, trains and ships, engaged in international transport of goods and passengers, are exempted from visa for their travels and transit to/from Türkiye, up to 90 days within six months, starting from the first entry date."],"tk":[["Beyrut Büyükelçiliği","Büyükelçilik","https://beyrut-be.mfa.gov.tr/","Embassy of Türkiye, Beirut"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-10-23"],"ft":["Beirut","Vyacheslav Argenberg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:Beirut_skyline,_Beirut,_Lebanon.jpg"]},"LU":{"ad":"Lüksemburg","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Luxemburg","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"bv":{"nereye":"Tüm vize türleri için başvuru VFS Global'in İstanbul, Ankara, İzmir, Gaziantep ve Antalya ofislerine yapılır. Başvuru yolculuktan en az 15 gün önce, en erken 6 ay önce yapılmalıdır.","en":"Applications for all visa types are made at VFS Global's offices in Istanbul, Ankara, Izmir, Gaziantep and Antalya, at least 15 days and at most 6 months before travel.","araci":"VFS Global","resmi":{"ad":"Lüksemburg Ankara Büyükelçiliği, Visa to Luxembourg","url":"https://ankara.mae.lu/en/service_citoyens/visa-to-luxembourg.html"}},"tk":[["Lüksemburg Büyükelçiliği","Büyükelçilik","https://luksemburg-be.mfa.gov.tr/","Embassy of Türkiye, Luxembourg"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-04-08"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Schiessentümpel","Dietmar Rabich","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Waldbillig_(LU),_Schiessent%C3%BCmpel_--_2015_--_6020.jpg"]},"HU":{"ad":"Macaristan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Hungary","vg":["vizesiz",90,"Official and Ordinary passport holders are exempted from visa for their travels up to 90 days within 180 days reckoned from the date of first entry."],"bv":{"nereye":"Turistik vize başvuruları AS Visa Solutions merkezlerinden yapılır.","en":"Tourist visa applications are made at AS Visa Solutions centres.","araci":"AS Visa Solutions","resmi":{"ad":"Macaristan İstanbul Başkonsolosluğu, Tourist","url":"https://istanbul.mfa.gov.hu/en/turistik-amac"}},"tk":[["Budapeşte Büyükelçiliği","Büyükelçilik","https://budapeste-be.mfa.gov.tr/","Embassy of Türkiye, Budapest"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-04-15"],"sch":1,"eu":1,"sila":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"]],"son_kontrol":"2026-11-29"},"ft":["Országház, Budapest","Andrei Stroe","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:HU_Budapest_Parliament.jpg"]},"MG":{"ad":"Madagaskar","vt":["kapida",null,"Umuma Mahsus pasaport hamilleri vizeye tabi olup, vizelerini sınır kapılarında alabilmektedirler."],"en":"Madagascar","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Antananarivo Büyükelçiliği","Büyükelçilik","https://antananarivo-be.mfa.gov.tr/","Embassy of Türkiye, Antananarivo"]],"pt":{"hususi":["kapida","mfa",null],"hizmet":["kapida","mfa",null],"diplomatik":["kapida","mfa",null]},"tv":[2,"2025-12-05"]},"MO":{"ad":"Makao Özel İdare Bölgesi","vt":["vizesiz","30 gün","Pasaport geçerlilik süresi en az 6 ay olan umuma mahsus pasaport hamili Türk vatandaşları, Makao Özel İdare Bölgesi’ne 30 güne kadar yapacakları turistik veya iş görüşmesi amaçlı seyahatlerinde vizeden muaftır."],"en":"Macao Special Administration","vg":["vizesiz",30,"Ordinary and official Macao Special Administrative Region of the People’s Republic of China passport holders are exempt from visa for their travels up to 30 days."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-09-04"],"ft":["Macau","Diego Delso","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Vistas_de_Macao,_2013-08-08,_DD_02.jpg"]},"MW":{"ad":"Malavi","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Malawi","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"yk":[["fk","İstanbul"],["fk","Ankara"]],"pt":{"hususi":["vize","mfa","Resmî amaçlı seyahatlerde vizeden muaf; turizm ve diğer amaçlarla vizeye tabi."],"hizmet":["vize","mfa","Resmî amaçlı seyahatlerde vizeden muaf; turizm ve diğer amaçlarla vizeye tabi."],"diplomatik":["vize","mfa","Resmî amaçlı seyahatlerde vizeden muaf; turizm ve diğer amaçlarla vizeye tabi."]},"tv":[2,"2026-05-14"]},"MV":{"ad":"Maldivler","vt":["kapida","30 gün","Umuma Mahsus Pasaport hamili vatandaşlarımız vizeye tabi olup, 30 gün süreli vizelerini sınır kapılarından harçsız olarak alabilmektedirler."],"en":"Maldives","vg":["evize",90,"Ordinary passport holders are required to have visa to enter Türkiye. They can obtain three month multiple entry e-Visas via the website www.evisa.gov.tr."],"yk":[["be","Ankara"]],"pt":{"hususi":["kapida","mfa","30 güne kadar, vize sınır kapısında harçsız verilir."],"hizmet":["kapida","mfa","30 güne kadar, vize sınır kapısında harçsız verilir."],"diplomatik":["kapida","mfa","30 güne kadar, vize sınır kapısında harçsız verilir."]},"tv":[2,"2025-10-07"],"ft":["Malé","Shahee Ilyas","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Male-total.jpg"]},"MY":{"ad":"Malezya","vt":["kapida","90 gün","Umuma mahsus pasaport hamili vatandaşlarımıza ülkeye girişlerinde 90 gün ikamet süreli turistik amaçlı giriş vizesi ücretsiz olarak tatbik edilmektedir."],"en":"Malaysia","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Kuala Lumpur Büyükelçiliği","Büyükelçilik","https://kualalumpur-be.mfa.gov.tr/","Embassy of Türkiye, Kuala Lumpur"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-02-22"],"ft":["Gunung Lambak","Dominic Nelson","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Kluang_-_waterfalls_on_Gunung_Lambak_May_2024_01.jpg"]},"ML":{"ad":"Mali","vt":["vize",null,"Umuma mahsus pasaport hamili Türk vatandaşları ise vizeye tabidir."],"en":"Mali","vg":["vize",null,"Official/service and ordinary passport holders are required to have visa."],"tk":[["Bamako Büyükelçiliği","Büyükelçilik","https://bamako-be.mfa.gov.tr/","Embassy of Türkiye, Bamako"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-06-08"],"ft":["Bamako","Mark Fischer","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Bamako_ACI_2000_Aeriel.jpg"]},"MT":{"ad":"Malta","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Malta","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"bv":{"nereye":"Malta İstanbul Başkonsolosluğu, Türkiye'deki VFS Global ofisleri üzerinden yapılan vize başvurularını kabul eder; başvuru için randevu gerekir.","en":"Malta's Consulate General in Istanbul accepts visa applications made through VFS Global offices in Türkiye; an appointment is required.","araci":"VFS Global","resmi":{"ad":"Malta'nın Türkiye temsilcilikleri, Services","url":"https://missions.foreign.gov.mt/embassies/turkiye/services/"}},"tk":[["Valetta Büyükelçiliği","Büyükelçilik","https://valetta-be.mfa.gov.tr/","Embassy of Türkiye, Valletta"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-07-09"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Valletta","Anton Zelenov","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Our_Lady_of_Mount_Carmel_and_St_Pauls_Pro-Cathedral.jpg"]},"MH":{"ad":"Marşal Adaları","vt":["vize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir."],"en":"Marshall Islands","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tv":[1,"2026-05-21"]},"MU":{"ad":"Mauritius","vt":["vizesiz","30 gün","Umuma mahsus, pasaport hamilleri 30 güne kadar seyahatlerinde vizeden muaftır. Mauritius Hükümeti 12 Haziran 2026 tarihli açıklamasında, Mauritius’a seyahatlerinden önceki 21 gün içinde Kongo Demokratik Cumhuriyeti, Uganda Cumhuriyeti veya Güney Sudan Cumhuriyeti’nde bulunmuş veya bu ülkelerden transit geçmiş yabancıların Mauritius’a girişini geçici olarak yasakladığını duyurmuştur. Mauritius Hükümeti ayrıca, Mauritius’a seyahatlerinden önceki 21 gün içinde Kongo Demokratik Cumhuriyeti, Uganda Cumhuriyeti veya Güney Sudan Cumhuriyeti’nde bulunmuş veya bu ülkelerden transit geçmiş olan yabancıların Mauritius’ta geçerli çalışma izni, ikamet izni, meslek izni, iş vizesi veya öğrenci vizesi hamili olmaları halinde Mauritius’a varışlarından itibaren 21 gün süreli zorunlu karantinaya tabi olmak kaydıyla Mauritius’a girişlerine izin verileceğini bildirmiştir."],"en":"Mauritius","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-12-08"],"ft":["Port Louis","Arne Müseler","CC BY-SA 3.0 de","https://creativecommons.org/licenses/by-sa/3.0/de/deed.en","https://commons.wikimedia.org/wiki/File:Mauritius_port_louis.jpg"]},"MX":{"ad":"Meksika","vt":["evize","30 gün","Umuma mahsus, hususî ve hizmet pasaportu hamili vatandaşlarımız vizeye tabidir. Turizm, iş, eğitim, gazetecilik veya transit geçiş gibi nedenlerle Meksika'ya seyahat edecek umuma mahsus pasaport hamili Türk vatandaşları, havayoluyla seyahat etmek kaydıyla 30 gün geçerli tek girişli e-vizelerini https://www.inm.gob.mx/sae/publico/tr/solicitud.html adresi üzerinden alabilmektedir. E-vize imkânından sadece umuma mahsus pasaport hamili vatandaşlarımız yararlanabilmekte olup, buna mukabil hususi pasaport ve hizmet pasaportu hamili vatandaşlarımızın ülkemizde bulunan Meksika Diplomatik Temsilciliklerine şahsen müracaatla pasaporta tatbik edilen etiket (sticker) tipi vize alması gerekmektedir. E-vize uygulamasıyla alınan vizelerde girilen bilgilerin doğru şekilde yer alıp almadığının (isim ve soyadı hanelerindeki bilgilerin ters yazılması gibi) kontrol edilmesi, ayrıca Meksika’da konaklanacak yere ilişkin rezervasyon kaydı, davet mektubu noter onaylı sureti ve dönüş uçağına ait bilet gibi Meksika makamlarınca talep edilen belgelerin eksiksiz bir şekilde yolcu beraberinde taşınması önem arzetmektedir. Meksika'daki uluslararası havalimanlarından üçüncü ülkelere havayoluyla transit geçmek isteyen ve hamili oldukları ülke pasaportu itibarıyla Meksika vizesine tabi ülke vatandaşlarının turistik vize alması gerekmektedir. Bu çerçevede, Meksika'daki havalimanlarını kullanarak üçüncü ülkelere havayoluyla transit geçmek isteyen umuma mahsus pasaport hamili vatandaşlarımızın e-vize; hususî pasaport ve hizmet pasaportu hamili vatandaşlarımızın ise Meksika'nın ülkemizdeki temsilcilikleri vasıtasıyla etiket vize alması gerekmektedir."],"en":"Mexico","vg":["evize",30,"Ordinary and service/official passport holders are required to have visa to enter Türkiye. Holders of such passports may get their 90-day multiple-entry visas from Turkish missions abroad or obtain their 30-day single-entry e-visas via the website www.evisa.gov.tr."],"tk":[["Meksika Büyükelçiliği","Büyükelçilik","https://meksika-be.mfa.gov.tr/","Embassy of Türkiye, Mexico City"]],"yk":[["be","Ankara"],["k","İstanbul"]],"pt":{"hususi":["vize","mfa","e-Vize yalnızca umuma mahsus pasaporta açık; hususi pasaport için Meksika temsilciliğine başvurulur."],"hizmet":["vize","mfa","e-Vize yalnızca umuma mahsus pasaporta açık; hizmet pasaportu için Meksika temsilciliğine başvurulur."],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-05-29"],"sg":[[1,"2025-12-23"]],"ft":["Tulum","Martin Falbisoner","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Tulum_-_God_of_the_Winds_Temple_03.JPG"]},"EG":{"ad":"Mısır","vt":["kapida",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Mısır’a seyahat eden vatandaşlarımız sınır kapılarında vize alabilmektedirler."],"en":"Egypt","vg":["ozel",null,"Ordinary passport holders are required to have visa to enter Türkiye. Egyptian nationals who are under 15 years of age or above 45 years of age may obtain e-Visa without additional contidion. Ordinary passport holder Egyptian nationals who are between 15-45 years old may obtain their 30-day single-entry e-Visas via www.evisa.gov.tr provided that they have a valid Schengen or USA, UK, Ireland visa or residence permit and that they travel to Türkiye with Turkish Airlines, AJet, Pegasus, Egypt Air or Air Cairo."],"tk":[["İskenderiye Başkonsolosluğu","Başkonsolosluk","https://iskenderiye-bk.mfa.gov.tr/","Consulate General of Türkiye, Alexandria"],["Kahire Büyükelçiliği","Büyükelçilik","https://kahire-be.mfa.gov.tr/","Embassy of Türkiye, Cairo"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-11-24"],"ft":["Pyramids of Giza","Ricardo Liberato","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg"]},"FM":{"ad":"Mikronezya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Micronesia","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[1,"2026-07-07"],"ft":["Palikir","MaxMonaco","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Palikir_Government_Buildings.jpg"]},"MN":{"ad":"Moğolistan","vt":["vizesiz","30 gün","Umuma Mahsus Pasaport hamilleri 30 gün süreyle vizeden muaftır."],"en":"Mongolia","vg":["vizesiz",30,"Ordinary and official passport holders are exempt from visa up to 30 days for their touristic visits to Türkiye."],"tk":[["Ulanbator Büyükelçiliği","Büyükelçilik","https://ulanbator-be.mfa.gov.tr/","Embassy of Türkiye, Ulaanbaatar"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-07-29"],"ft":["Gobi","Marcin Konsek","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Gobi,_Klasztor_Chamaryn_(07).jpg"]},"MD":{"ad":"Moldova","vt":["vizesiz","90 gün","Umuma mahsus pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Moldova","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days within 180 days starting from the date of first entry."],"tk":[["Kişinev Büyükelçiliği","Büyükelçilik","https://kisinev-be.mfa.gov.tr/","Embassy of Türkiye, Chișinău"],["Komrat Başkonsolosluğu","Başkonsolosluk","https://komrat-bk.mfa.gov.tr/","Consulate General of Türkiye, Comrat"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-07"],"ft":["Chișinău","Photobank MD from Chisinau, Moldova","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:Arch_of_Triumph,_Chisinau,_Republic_of_Moldova_(51160304626_cropped).jpg"]},"MC":{"ad":"Monako","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Monako’ya seyahat etmek isteyen vatandaşlarımızın vize başvurularını, resmi ikametleri başka bir ülkede bulunmadığı takdirde, Türkiye’deki Fransa Büyükelçiliği veya Başkonsolosluklarına yapmaları gerekmektedir."],"en":"Monaco","vg":["vizesiz",90,"Ordinary and official passport holders are exempt from visa for their travels up to 90 days."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"ft":["Monte Carlo","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Casino_de_Montecarlo,_M%C3%B3naco,_2016-06-23,_DD_06.jpg"]},"MR":{"ad":"Moritanya","vt":["evize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir. Umuma mahsus pasaport hamili vatandaşlarımızın Moritanya’ya seyahatleri öncesinde https://anrpts.gov.mr internet sitesinden elektronik vize almaları gerekmektedir."],"en":"Mauritania","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Nuakşot Büyükelçiliği","Büyükelçilik","https://nuaksot-be.mfa.gov.tr/","Embassy of Türkiye, Nouakchott"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-08-18"]},"MZ":{"ad":"Mozambik","vt":["evize",null,"Umuma mahsus pasaport hamili vatandaşlarımız vizeye tabidir. Umuma mahsus pasaport hamili vatandaşlarımız turistik, iş, yatırım, spor, kültür, insani yardım ve mürettebat transferleri amacıyla Mozambik'e yapacakları seyahatlerde https://evisa.gov.mz internet adresi üzerinden vize başvurusu yapabilmekte, bu başvuruyla birlikte sınır kapısına geldiklerinde giriş amacına uygun vizelerini sınır kapılarında alabilmektedir. Bunların dışındaki amaçlarla (uzun süreli ikamet, çalışma vb) Mozambik'e giriş yapmak isteyen vatandaşlarımızın giriş amaçlarına uygun vizelerini önceden Mozambik'in yurtdışı temsilciliklerinden almaları gerekmektedir."],"en":"Mozambique","vg":["vize",null,"Ordinary passport holders are required to have visa to enter into Türkiye."],"tk":[["Maputo Büyükelçiliği","Büyükelçilik","https://maputo-be.mfa.gov.tr/","Embassy of Türkiye, Maputo"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-21"],"ft":["Maputo","AmigoDia","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Maputo_seen_from_southeast_-_October_2006.jpg"]},"MM":{"ad":"Myanmar (Burma veya Birmanya)","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Myanmar (Burma)","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Nepido Büyükelçiliği","Büyükelçilik","https://nepido-be.mfa.gov.tr/","Embassy of Türkiye, Naypyidaw"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[4,"2026-05-08"],"ft":["Naypyidaw","Hybernator","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Naypyidaw_--_Water_Fountain_Garden.JPG"]},"NA":{"ad":"Namibya","vt":["kapida",null,"Umuma mahsus pasaport ve hususi pasaport hamili vatandaşlarımız vizeye tabidir. Pasaport geçerlilik süresi ülkeye giriş tarihinden itibaren en az 6 ay olmalıdır. Umuma mahsus ve hususî pasaport hamili vatandaşlarımız vizelerini Namibya’ya varışta veya elektronik olarak https://eservices.mhaiss.gov.na/visaonarrival internet adresinden alabilmektedirler."],"en":"Namibia","vg":["evize",null,"Ordinary passport holders are required to have visa to enter Türkiye. Ordinary passport holders can obtain e-Visa as of May 5, 2025 via the website www.evisa.gov.tr."],"tk":[["Windhoek Büyükelçiliği","Büyükelçilik","https://windhoek-be.mfa.gov.tr/","Embassy of Türkiye, Windhoek"]],"yk":[["fk","İstanbul"],["fk","Ankara"]],"pt":{"hususi":["kapida","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-05-15"],"ft":["Sossusvlei","Giles Laurent","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:006_Dune_45_in_Sossusvlei_at_sunrise_Photo_by_Giles_Laurent.jpg"]},"NR":{"ad":"Nauru","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Nauru","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye. Ordinary passport holders can get their 15 day period visas from Turkish diplomatic representations abroad."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[1,"2024-12-02"]},"NP":{"ad":"Nepal","vt":["kapida",null,"Umuma mahsus pasaport hamilleri vizeye tabi olup, vizelerini sınır kapılarında alabilmektedirler."],"en":"Nepal","vg":["kosullu_evize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye. Official passport holders can get one month period visas and ordinary passport holders can get 15 day period visas from from the Turkish diplomatic or consular missions abroad. Nepalese passport holders with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their single entry e-Visas valid for one month via the website www.evisa.gov.tr, provided that they meet certain conditions."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[2,"2026-09-04"],"ft":["Gokyo Lake","Vyacheslav Argenberg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:Gokyo_Ri_summit,_Gokyo_Lake,_Nepal,_Himalayas.jpg"]},"NE":{"ad":"Nijer","vt":["vize",null,"Umuma Mahsus Pasaport hamili Türk vatandaşları vizeye tabidir."],"en":"Niger","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Niamey Büyükelçiliği","Büyükelçilik","https://niamey-be.mfa.gov.tr/","Embassy of Türkiye, Niamey"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-07-09"],"ft":["Niamey","Roland Huziaker","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Niamey_from_grand_mosque_theatre_2006.jpg"]},"NG":{"ad":"Nijerya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Nigeria","vg":["vize",null,"Ordinary, official/service passport holders are required to have visa to enter Türkiye."],"tk":[["Abuja Büyükelçiliği","Büyükelçilik","https://abuja-be.mfa.gov.tr/","Embassy of Türkiye, Abuja"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-06-12"],"ft":["Abuja","Ovinuchi Prince Ejiohuo","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:The_National_Assembly_Globe.jpg"]},"NI":{"ad":"Nikaragua","vt":["vizesiz","90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Nicaragua","vg":["vizesiz",90,"Ordinary and official passport holders are exempt from visa for their travels up to 90 days."],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-05-14"],"sg":[[2,"2026-09-03"]]},"NO":{"ad":"Norveç","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Oslo Gardermoen Havalimanı üzerinden üçüncü ülkelere seyahat edecek vatandaşlarımızın Norveç temsilciliklerinden transit vize alması gerekmektedir."],"en":"Norway","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period. On the other hand, Norwegian citizens who will travel to Türkiye from Norway for touristic purposes are exempt from visa up to 90 days in any 180-day period, by using their national identity cards with chips instead of their passports until 31 December 2022."],"bv":{"nereye":"Önce çevrimiçi kayıt ve ödeme yapılır; tüm vize ve oturum başvuruları VFS Global başvuru merkezlerinden birine teslim edilir.","en":"Register and pay online first; all visa and residence applications are submitted to a VFS Global application centre.","araci":"VFS Global","resmi":{"ad":"Norveç Ankara Büyükelçiliği, Visitor's visa","url":"https://www.norway.no/en/turkiye/services-info/visitors-visa-res-permit/visitors-visa/"}},"tk":[["Oslo Büyükelçiliği","Büyükelçilik","https://oslo-be.mfa.gov.tr/","Embassy of Türkiye, Oslo"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-07-06"],"sch":1},"OM":{"ad":"Oman (Umman)","vt":["vizesiz","30 gün","Umuma mahsus pasaport hamilleri her 180 günde 90 günü aşmamak kaydıyla her ziyarette 30 gün süreyle vizeden muaftır."],"en":"Oman","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"tk":[["Muskat Büyükelçiliği","Büyükelçilik","https://muskat-be.mfa.gov.tr/","Embassy of Türkiye, Muscat"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-10-23"],"ft":["Nakhal Fort","Sakralamn","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Nakhal_Fort_Sultanate_of_Oman_001.jpg"]},"CF":{"ad":"Orta Afrika Cumhuriyeti","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Central African Republic","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[4,"2026-01-15"],"ft":["Bangui","Alllexxxis","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Bangui_City_Centre.jpg"]},"UZ":{"ad":"Özbekistan","vt":["vizesiz","30 gün","Umuma Mahsus Pasaport Hamilleri 30 gün süreyle vizeden muaftır. Aksi takdirde kural ihlali yapanlara para cezası uygulanmaktadır.''"],"en":"Uzbekistan","vg":["vizesiz",90,"Diplomatic and ordinary passport holders are exempted from visa up to 90 days within any 180 day period."],"tk":[["Semerkant Başkonsolosluğu","Başkonsolosluk","https://semerkant-bk.mfa.gov.tr/","Consulate General of Türkiye, Samarkand"],["Taşkent Büyükelçiliği","Büyükelçilik","https://taskent-be.mfa.gov.tr/","Embassy of Türkiye, Tashkent"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-01-26"]},"PK":{"ad":"Pakistan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Pakistan","vg":["kosullu_evize",null,"Ordinary passport holders are required to have visa to enter Türkiye. Ordinary passport holders with a valid Schengen, USA, UK, Ireland visa or residence permit may get their one month single entry e-Visas via the website www.evisa.gov.tr."],"tk":[["İslamabad Büyükelçiliği","Büyükelçilik","https://islamabad-be.mfa.gov.tr/","Embassy of Türkiye, Islamabad"],["Karaçi Başkonsolosluğu","Başkonsolosluk","https://karaci-bk.mfa.gov.tr/","Consulate General of Türkiye, Karachi"],["Lahor Başkonsolosluğu","Başkonsolosluk","https://lahor-bk.mfa.gov.tr/","Consulate General of Türkiye, Lahore"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-06-16"]},"PW":{"ad":"Palau Cumhuriyeti","vt":["vizesiz",null,"Umuma Mahsus Pasaport hamilleri vizeden muaftır."],"en":"Palau Republic","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-01-07"]},"PA":{"ad":"Panama","vt":["vizesiz","3 ay","Diplomatik, Hizmet ve Hususi ve Umuma Mahsus Pasaport hamilleri 3 aylık bir süre için vizeden muaf bulunmaktadırlar."],"en":"Panama","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days within 180 days starting from the first entry date."],"tk":[["Panama Büyükelçiliği","Büyükelçilik","https://panama-be.mfa.gov.tr/","Embassy of Türkiye, Panama City"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-19"],"sg":[[2,"2026-11-17"]],"ft":["Panama City","JAVR2020","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_nocturna_de_la_ciudad_de_Panam%C3%A1.jpg"]},"PG":{"ad":"Papua Yeni Gine","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Papua New Guinea","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[3,"2025-04-29"],"ft":["Rabaul","Taro Taylor","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Turanguna_and_Kombiu.jpg"]},"PY":{"ad":"Paraguay","vt":["vizesiz","90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 90 gün süreyle vizeden muaftır."],"en":"Paraguay","vg":["vizesiz",90,"Official and Ordinary passport holders are exempted from visa for their travels up to 90 days within 6 months starting from the first entry date."],"tk":[["Asuncion Büyükelçiliği","Büyükelçilik","https://asuncion-be.mfa.gov.tr/","Embassy of Türkiye, Asunción"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-08-19"]},"PE":{"ad":"Peru","vt":["vizesiz","180 günde 90 gün","Umuma Mahsus Pasaport hamilleri 180 gün içinde 90 günü aşmamak kaydıyla, anılan ülkeye yapacakları seyahatlerinde vizeden muaftır."],"en":"Peru","vg":["vizesiz",90,"Official and Ordinary passport holders are exempted from visa for their travels up to 90 days within 180 days."],"tk":[["Lima Büyükelçiliği","Büyükelçilik","https://lima-be.mfa.gov.tr/","Embassy of Türkiye, Lima"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-09-04"],"ft":["Sacsayhuamán, Cusco","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Sacsayhuam%C3%A1n,_Cusco,_Per%C3%BA,_2015-07-31,_DD_05.JPG"]},"PL":{"ad":"Polonya","vt":["vize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir."],"en":"Poland","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"bv":{"nereye":"Başvuru formu e-konsulat.gov.pl'de doldurulur, dosya VFS Global merkezine teslim edilir.","en":"The application form is completed at e-konsulat.gov.pl and the file is submitted to a VFS Global centre.","araci":"VFS Global","resmi":{"ad":"Polonya'nın Türkiye temsilcilikleri, Schengen vizesi başvurusu","url":"https://www.gov.pl/web/turkiye/schengen-vizesi-c-tipi-vize-basvurusunda-bulunmak-istiyorum-1"}},"tk":[["Varşova Büyükelçiliği","Büyükelçilik","https://varsova-be.mfa.gov.tr/","Embassy of Türkiye, Warsaw"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-06-05"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"]],"son_kontrol":"2026-11-29"},"ft":["Sarbinowo","Łukasz Śmigasiewicz","CC BY-SA 3.0 pl","https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en","https://commons.wikimedia.org/wiki/File:Kamienny-falochron_Sarbinowo.jpg"]},"PT":{"ad":"Portekiz","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Portugal","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"bv":{"nereye":"Schengen vizesi randevusu Portekiz Dışişleri'nin E-Visa portalından (pedidodevistos.mne.gov.pt) alınır; başvuru Ankara Büyükelçiliği Konsolosluk Bölümü'ne yapılır. Resmî sayfada aracı kurum adı geçmez.","en":"Schengen visa appointments are booked on the Portuguese Foreign Ministry's E-Visa portal (pedidodevistos.mne.gov.pt); applications are made at the Consular Section of the Embassy in Ankara. The official page names no intermediary.","resmi":{"ad":"Portekiz Ankara Büyükelçiliği, Konsolosluk Bölümü genel bilgi","url":"https://ancara.embaixadaportugal.mne.gov.pt/pt/seccao-consular/informacao-geral"}},"tk":[["Lizbon Büyükelçiliği","Büyükelçilik","https://lizbon-be.mfa.gov.tr/","Embassy of Türkiye, Lisbon"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-12-23"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Alfama, Lisboa","Ingo Mehling","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Lissabon_-_Santa_Luzia_-_Alfama_-_3.jpg"]},"RO":{"ad":"Romanya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Romania","vg":["vizesiz",90,"Official and ordinary passport holders are exempted from visa for their travels with touristic purposes up to 90 days within any 180-day period. Identity card holder Romania citizens are exempted from visa for their travels with touristic purposes up to 90 days within any 180-day period."],"bv":{"nereye":"Vize başvurusu Romanya Dışişleri'nin E-VIZA portalından (evisa.mae.ro) yapılır; dosya onaylanınca büyükelçilik gişesi için randevu verilir. Büyükelçilik vize başvurusu için hiçbir aracı firmayı yetkilendirmemiştir.","en":"Visa applications are made on the Romanian Foreign Ministry's E-VIZA portal (evisa.mae.ro); once the file is approved, you get an appointment at the embassy counter. The embassy has not authorised any intermediary for visa applications.","resmi":{"ad":"Romanya Ankara Büyükelçiliği, Informaţii privind viza română","url":"https://ankara.mae.ro/node/847"}},"tk":[["Bükreş Büyükelçiliği","Büyükelçilik","https://bukres-be.mfa.gov.tr/","Embassy of Türkiye, Bucharest"],["Köstence Başkonsolosluğu","Başkonsolosluk","https://kostence-bk.mfa.gov.tr/","Consulate General of Türkiye, Constanța"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","İzmir"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-10-14"],"sch":1,"eu":1,"sila":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"]],"son_kontrol":"2026-11-29"}},"RW":{"ad":"Ruanda","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Rwanda","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Kigali Büyükelçiliği","Büyükelçilik","https://kigali-be.mfa.gov.tr/","Embassy of Türkiye, Kigali"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-06-04"]},"RU":{"ad":"Rusya Federasyonu","vt":["evize","30 gün","Umuma mahsus pasaport hamilleri vizeye tabidir. Vatandaşlarımız Rusya Federasyonu’na elektronik vizeyle seyahat edebilmektedirler. E-vize, Rusya Dışişleri Bakanlığı'nın https://electronic-visa.kdmid.ru adresindeki özel web sitesinde veya belirtilen web sitesinden indirilecek mobil uygulamada elektronik olarak doldurulan başvuru formu üzerinden verilir. E-vize başvurusu Rusya Federasyonu'na tahmini giriş tarihinden en geç 4 takvim günü öncesinde yapılmalıdır. E-vize Rusya Federasyonu'na bir giriş yapma hakkı verir ve Rusya Federasyonu'nda misafir veya iş ziyareti, turist olarak kalma ve ayrıca bilimsel, kültürel, sosyo-politik, ekonomik, spor etkinliklerine katılma amaçlı olarak verilir. E-vizenin geçerliliği veriliş tarihinden itibaren 120 gündür ve yabancının giriş tarihinden itibaren RF'de en fazla 30 gün kalmasına izin verir."],"en":"Russian Federation","vg":["vizesiz",60,"Ordinary passport holders are exempted from visa for their touristic and business travels up to 60 days."],"tk":[["Kazan Başkonsolosluğu","Başkonsolosluk","https://kazan-bk.mfa.gov.tr/","Consulate General of Türkiye, Kazan"],["Krasnodar Başkonsolosluğu","Başkonsolosluk","https://krasnodar-bk.mfa.gov.tr/","Consulate General of Türkiye, Krasnodar"],["Moskova Büyükelçiliği","Büyükelçilik","https://moskova-be.mfa.gov.tr/","Embassy of Türkiye, Moscow"],["St. Petersburg Başkonsolosluğu","Başkonsolosluk","https://stpetersburg-bk.mfa.gov.tr/","Consulate General of Türkiye, St Petersburg"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Trabzon"],["bk","Antalya"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2025-12-29"],"ft":["Red Square, Moscow","U.S. Department of State","Public domain","","https://commons.wikimedia.org/wiki/File:Saint_Basil%27s_Cathedral_and_the_Red_Square.jpg"]},"ST":{"ad":"Sao Tome ve Principe","vt":["vizesiz","15 gün","Diplomatik, Hizmet, Hususi ve Umuma mahsus pasaport hamilleri 15 gün süreyle vizeden muaftır."],"en":"Sao Tome and Principe","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-09-04"],"ft":["São Tomé","wsrolim","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Org_4cd8129a56d8fa1d_1582100284000.jpg"]},"KN":{"ad":"St. Christopher (St. Kitts) ve Nevis","vt":["vizesiz","180 günde 90 gün","Umuma Mahsus Pasaport hamili Türk vatandaşları 180 gün içinde 90 güne kadar ikamet süreli seyahatlerinde vizeden muaftır."],"en":"St. Christopher (St. Kitts) & Nevis","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-07-07"],"ft":["Brimstone Hill Fortress","Martin Falbisoner","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Saint_Kitts_-_Brimstone_Hill_Fortress_04.JPG"]},"LC":{"ad":"St. Lucia","vt":["vizesiz","6 hafta","Umuma mahsus pasaport hamilleri 6 haftaya kadar vizeden muaftır."],"en":"St Lucia","vg":["evize",90,"Ordinary passport holders are required to have visa to enter Türkiye. They can obtain three month multiple entry e-Visas via the website www.evisa.gov.tr."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-10"],"ft":["Castries","UpstateNYer","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:CastriesStLucia.JPG"]},"VC":{"ad":"St. Vincent-Grenadines","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"St Vincent and the Grenadines","vg":["evize",90,"Ordinary passport holders are required to have visa to enter Türkiye and can obtain three month-multiple entry e-Visas via the website www.evisa.gov.tr."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-07-07"],"ft":["Kingstown","giggel","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:St._Vincent,_Karibik_-_Kingstown_City_-_panoramio.jpg"]},"SN":{"ad":"Senegal","vt":["vize",null,"Umuma Mahsus Pasaport hamili Türk vatandaşları vizeye tabidir."],"en":"Senegal","vg":["kosullu_evize",null,"Official/service and ordinary passport holders are required to have visa. Senegalese passport holders with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their one month period single entry e-visas via the website www.evisa.gov.tr."],"tk":[["Dakar Büyükelçiliği","Büyükelçilik","https://dakar-be.mfa.gov.tr/","Embassy of Türkiye, Dakar"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-12-01"],"sg":[[1,"2026-11-18"]],"ft":["Pointe des Almadies","Jeff Attaway","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Pointe_des_Almadies_-_Senegal.jpg"]},"SC":{"ad":"Seyşeller","vt":["on_izin",null,"Seyşeller'e yapılacak bütün seyahatlerde Seyahat Yetkilendirme (TA) Sistemi üzerinden başvuru yapılması gerekmektedir. Bu kapsamda, vatandaşlarımız pasaport türünden bağımsız olarak Seyşeller'e girişlerinde vizeden muaf olmakla birlikte, seyahatlerinden önce https://seychelles.govtas.com/en adresinden başvuru yapmaları gerekmektedir."],"en":"Seychelles","vg":["vizesiz",90,"Seychelles nationals holding diplomatic, official or ordinary passports are exempted from visa up to 90 days in any 180 day period."],"yk":[["fk","Ankara"],["fk","İstanbul"]],"pt":{"hususi":["on_izin","mfa","Pasaport türünden bağımsız vizeden muaf; seyahatten önce seyahat yetkilendirmesi (TA) başvurusu gerekir."],"hizmet":["on_izin","mfa","Pasaport türünden bağımsız vizeden muaf; seyahatten önce seyahat yetkilendirmesi (TA) başvurusu gerekir."],"diplomatik":["on_izin","mfa","Pasaport türünden bağımsız vizeden muaf; seyahatten önce seyahat yetkilendirmesi (TA) başvurusu gerekir."]},"tv":[1,"2025-12-09"],"ft":["La Digue","Giles Laurent","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:198_Granite_rock_in_La_Digue_Island_at_sunset_Photo_by_Giles_Laurent.jpg"]},"RS":{"ad":"Sırbistan","vt":["vizesiz","180 günde 90 gün","Umuma Mahsus Pasaport hamilleri 180 gün içinde 90 günü aşmamak kaydıyla, anılan ülkeye yapacakları seyahatlerinde vizeden muaftır."],"en":"Serbia","vg":["vizesiz",90,"Diplomatic, official and ordinary passport holders and holders of travel document are exempted from visa for their travels with touristic purposes and transit to/from Türkiye up to 90 days within six months, starting from the first entry date. Truck and bus drivers and co-drivers, crew members of civil airplanes, trains and ships, engaged in international transport of goods and passengers, are exempted from visa for their travels and transit to/from Türkiye, up to 90 days within six months, starting from the first entry date."],"tk":[["Belgrad Büyükelçiliği","Büyükelçilik","https://belgrad-be.mfa.gov.tr/","Embassy of Türkiye, Belgrade"],["Niş Konsolosluk Bürosu","Konsolosluk Bürosu","https://nis-kb.mfa.gov.tr/","Consular Office of Türkiye, Niš"],["Yeni Pazar Başkonsolosluğu","Başkonsolosluk","https://yenipazar-bk.mfa.gov.tr/","Consulate General of Türkiye, Novi Pazar"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-27"],"sila":1,"ft":["Bač Fortress","Tournasol7","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Bac_Fortress_(4).jpg"]},"SL":{"ad":"Sierra Leone","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Sierra Leone","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Freetown Büyükelçiliği","Büyükelçilik","https://freetown-be.mfa.gov.tr/","Embassy of Türkiye, Freetown"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2025-09-15"],"ft":["Freetown","David Hond","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Freetown-aerialview.jpg"]},"SG":{"ad":"Singapur","vt":["vizesiz","30 gün","Umuma mahsus, hizmet, hususî ve diplomatik pasaport hamili vatandaşlarımız vizeden muaftır. Singapur’a ilk girişte 30 gün kalış imkanı sağlanmakta, başvuru üzerine onay alınması halinde kalış süresi 90 güne kadar uzatılabilmektedir."],"en":"Singapore","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Singapur Büyükelçiliği","Büyükelçilik","https://singapur-be.mfa.gov.tr/","Embassy of Türkiye, Singapore"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-03-09"],"ft":["Fullerton Hotel","Basile Morin","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Aerial_photographs_of_The_Fullerton_Hotel_of_Singapore_at_night.jpg"]},"SK":{"ad":"Slovakya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Slovakia","vg":["vizesiz",90,"Ordinary passport holders are exempt from visa for their travels to Türkiye with touristic purposes up to 90 days within 180 days, starting from the first entry date."],"bv":{"nereye":"Başvuru yeri ikamet edilen ile göre değişir. Ankara ve Antalya bölgesindeki iller: BLS ve VFS Global vize merkezleri. İstanbul ve İzmir bölgesindeki iller (ör. İstanbul, İzmir, Bursa, Edirne, Kocaeli, Muğla): Slovakya İstanbul Başkonsolosluğu. Hangi ilin nereye bağlı olduğu resmî sayfada listelenir.","en":"Where you apply depends on your province of residence. Provinces in the Ankara and Antalya region: BLS and VFS Global visa centres. Provinces in the Istanbul and Izmir region (e.g. Istanbul, Izmir, Bursa, Edirne, Kocaeli, Muğla): Slovakia's Consulate General in Istanbul. The official page lists which province goes where.","araci":"BLS, VFS Global","resmi":{"ad":"Slovakya Ankara Büyükelçiliği, How to Apply for a Schengen Visa in Türkiye","url":"https://www.mzv.sk/web/ankara-en/visa-and-services/applying-in-turkiye"}},"tk":[["Bratislava Büyükelçiliği","Büyükelçilik","https://bratislava-be.mfa.gov.tr/","Embassy of Türkiye, Bratislava"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-02-12"],"sch":1,"eu":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Ružomberok","Marcin Szala","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Ru%C5%BEomberok_-_Hrabovo_pano.jpg"]},"SI":{"ad":"Slovenya","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Slovenia","vg":["vizesiz",90,"Ordinary passport holders are exempted from visa for their travels to Türkiye with touristic purposes up to 90 days within 180 days, starting from the first entry date."],"bv":{"nereye":"Vize başvurusu Slovenya Ankara Büyükelçiliği'ne, Türkiye'deki VFS Global merkezlerine ya da İstanbul'daki AS Visa merkezine yapılabilir.","en":"Visa applications can be made at Slovenia's Embassy in Ankara, at VFS Global centres in Türkiye, or at the AS Visa centre in Istanbul.","araci":"VFS Global, AS Visa","resmi":{"ad":"Slovenya Ankara Büyükelçiliği, Visa information","url":"https://www.gov.si/en/representations/embassy-ankara/visa-information/"}},"tk":[["Lübliyana Büyükelçiliği","Büyükelçilik","https://ljubljana-be.mfa.gov.tr/","Embassy of Türkiye, Ljubljana"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-05-15"],"sch":1,"eu":1,"sila":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Šmarjetna gora","Mihael Grmek","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:%C5%A0marjetna_gora_03.jpg"]},"SB":{"ad":"Solomon Adaları","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Solomon Islands","vg":["kosullu_evize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye. Ordinary and official passport holders can get their visas from Turkish diplomatic or consular representations abroad. Ordinary passport holders who hold a valid Schengen members or USA, UK, Ireland visa or residence permit may get their visas via the website www.evisa.gov.tr provided that they meet certain conditions."],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[2,"2025-04-29"]},"SO":{"ad":"Somali","vt":["kapida",null,"Umuma mahsus pasaport hamili vatandaşlarımız Somali’ye varışta sınır kapılarında vize alabilmektedirler."],"en":"Somalia","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Hargeysa Başkonsolosluğu","Başkonsolosluk","https://hargeysa-bk.mfa.gov.tr/","Consulate General of Türkiye, Hargeisa"],["Mogadişu Büyükelçiliği","Büyükelçilik","https://mogadisu-be.mfa.gov.tr/","Embassy of Türkiye, Mogadishu"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-05-21"]},"LK":{"ad":"Sri Lanka","vt":["evize","30 gün","Diplomatik, hizmet, hususi ve umuma mahsus pasaport hamilleri vizeye tabi olup, turistik amaçlı seyahatlerinde vizelerini www.eta.gov.lk internet adresinden veya ülkeye girişte sınır kapılarında alabilmektedirler. Vatandaşlarımız 25 Mayıs 2026 tarihi itibarıyla 30 gün süreli turistik amaçlı vizelerini Sri Lanka’ya varıştan önce https://eta.gov.lk internet adresinden ücretsiz olarak alabilmektedirler."],"en":"Sri Lanka","vg":["kosullu_evize",null,"Official and ordinary passport holders are required to have visa to enter Türkiye. Sri Lankan nationals with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their e-Visas via the website www.evisa.gov.tr."],"tk":[["Kolombo Büyükelçiliği","Büyükelçilik","https://kolombo-be.mfa.gov.tr/","Embassy of Türkiye, Colombo"]],"yk":[["be","Ankara"]],"pt":{"hususi":["evize","mfa",null],"hizmet":["evize","mfa",null],"diplomatik":["evize","mfa",null]},"tv":[2,"2025-10-14"],"ft":["Horton Plains","A.Savin","FAL","http://artlibre.org/licence/lal/en","https://commons.wikimedia.org/wiki/File:SL_Horton_Plains_NP_asv2020-01_img11.jpg"]},"SD":{"ad":"Sudan","vt":["kapida",null,"Umuma mahsus, hizmet ve hususî pasaport hamili vatandaşlarımız vizeye tabidir. Vatandaşlarımız Sudan’a varışta Sudan’ın tüm sınır kapılarında vizelerini alabilmektedirler."],"en":"Sudan","vg":["vize",null,"Ordinary, service and special passport holders are required to have visa to enter Türkiye."],"tk":[["Hartum Büyükelçiliği","Büyükelçilik","https://hartum-be.mfa.gov.tr/","Embassy of Türkiye, Khartoum"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-05-15"],"ft":["Khartoum","Arwa51o","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Elmek_Nimir_Bridge.jpg"]},"SR":{"ad":"Surinam","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Surinam","vg":["evize",30,"Ordinary passport holders are required to have visa to enter Türkiye. Ordinary passport holder Surinamese citizens may obtain 30-day single-entry e-visas via the website www.evisa.gov.tr. Surinamese nationals may obtain their 30-day single-entry e-visas via the website  www.evisa.gov.tr."],"yk":[["fk","İstanbul"],["fk","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-09-08"],"ft":["Paramaribo","Rafaeljantz","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Waterkant_Paramaribo_with_the_Unesco_Heritage_Buildings.jpg"]},"SY":{"ad":"Suriye","vt":["vizesiz",null,"Vatandaşlarımız vizeden muaftır. Umuma mahsus pasaport hamili vatandaşlarımız Suriye’ye varışlarında sınır kapılarında harç ödemektedir."],"en":"Syria","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Halep Başkonsolosluğu","Başkonsolosluk","https://halep-bk.mfa.gov.tr/","Consulate General of Türkiye, Aleppo"],["Şam Büyükelçiliği","Büyükelçilik","https://sam-be.mfa.gov.tr/","Embassy of Türkiye, Damascus"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Gaziantep"]],"pt":{"hususi":["vizesiz","mfa","Sınır kapısından harçsız giriş."],"hizmet":["vizesiz","mfa","Sınır kapısından harçsız giriş."],"diplomatik":["vizesiz","mfa","Sınır kapısından harçsız giriş."]},"tv":[4,"2026-10-23"],"ft":["Damascus","Vyacheslav Argenberg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:Damascus,_Syria,_Panoramic_view_of_Damascus.jpg"]},"SA":{"ad":"Suudi Arabistan","vt":["evize",null,"Umuma mahsus ve hizmet pasaportu hamili vatandaşlarımız vizeye tabi olup, turistik amaçlı e-vizelerini \"https://visa.visitsaudi.com\" internet adresinden, Suudi Arabistan'a varışlarında havalimanlarında bulunan e-vize kabinlerinden veya anılan ülkenin Türkiye'de bulunan temsilciliklerinden \"365 günde 90 gün\" kalış süreli \"tek girişli\" veya \"çok girişli\" olarak alabilmektedirler. Bahse konu vizeler Hac ziyaretlerini kapsamamaktadır (menfi). Hac döneminde e-vizeyle yalnızca kutsal bölgeler haricindeki şehirlere turistik ziyaret yapılması mümkündür."],"en":"Saudi Arabia","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa up to 90 days in any 180-day period."],"tk":[["Cidde Başkonsolosluğu","Başkonsolosluk","https://cidde-bk.mfa.gov.tr/","Consulate General of Türkiye, Jeddah"],["İİT Daimi Temsilciliği","Daimi Temsilcilik","https://iit-dt.mfa.gov.tr/","Permanent Mission of Türkiye to OIC"],["Riyad Büyükelçiliği","Büyükelçilik","https://riyad-be.mfa.gov.tr/","Embassy of Türkiye, Riyadh"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa","Vize muafiyeti Hac ve Umre amaçlı ziyaretleri kapsamıyor."],"hizmet":["evize","mfa",null],"diplomatik":["vizesiz","mfa","Vize muafiyeti Hac ve Umre amaçlı ziyaretleri kapsamıyor."]},"tv":[3,"2026-10-23"],"ft":["Riyadh","B.alotaby","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Riyadh_Skyline.jpg"]},"CL":{"ad":"Şili","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 güne kadar vizeden muaftır."],"en":"Chile","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Santiago Büyükelçiliği","Büyükelçilik","https://santiago-be.mfa.gov.tr/","Embassy of Türkiye, Santiago"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-08-19"]},"TJ":{"ad":"Tacikistan","vt":["vize",null,"Umuma mahsus pasaport hamili vatandaşlarımız vizeye tabidir."],"en":"Tajikistan","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Duşanbe Büyükelçiliği","Büyükelçilik","https://dusanbe-be.mfa.gov.tr/","Embassy of Türkiye, Dushanbe"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-09-04"],"ft":["Dushanbe","Kondephy","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Tehron_Street_Dushanbe.jpg"]},"TZ":{"ad":"Tanzanya","vt":["evize",null,"Umuma mahsus pasaport hamili Türk vatandaşları ise vizeye tabidir. Tanzanya'ya seyahat edecek olan umuma mahsus pasaport hamili vatandaşlarımız \"visa.immigration.go.tz\" internet adresinden elektronik vize veya sınır kapılarında vize alabilmektedirler."],"en":"Tanzania","vg":["vize",null,"Ordinary passport holders are required to have visa."],"tk":[["Darüsselam Büyükelçiliği","Büyükelçilik","https://darusselam-be.mfa.gov.tr/","Embassy of Türkiye, Dar es Salaam"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-10-16"],"ft":["Dodoma","Mangapwani","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Scene_at_Nyerere_Square,_Dodoma_City.jpg"]},"TH":{"ad":"Tayland","vt":["vizesiz","30 gün","15 Eylül 2026 tarihinden itibaren geçerli olmak üzere umuma mahsus pasaport hamili vatandaşlarımızın turistik seyahatlerinde vize muafiyeti süresi 30 gündür. 15 Eylül 2026 tarihinden önce Tayland’a giriş yapmış kişiler bakımından 60 günlük vize muafiyeti süresinin uygulanacağı Tayland makamları tarafından bildirilmiştir. Diplomatlar ve resmi görevliler de dahil olmak üzere, Tayland'a seyahat edecek tüm vatandaşlarımızın, varış tarihlerinden 3 gün önce https://tdac.immigration.go.th linki üzerinden \"Tayland Dijital Varış Kartı\"nı doldurmaları gerekmektedir."],"en":"Thailand","vg":["vizesiz",30,"Ordinary passport holders are exempted from visa for their travels up to 30 days."],"tk":[["Bangkok Büyükelçiliği","Büyükelçilik","https://bangkok-be.mfa.gov.tr/","Embassy of Türkiye, Bangkok"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-07-07"],"ft":["Wat Arun, Bangkok","Diego Delso","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Templo_Wat_Arun,_Bangkok,_Tailandia,_2013-08-22,_DD_30.jpg"]},"TW":{"ad":"Tayvan","vt":["evize","30 gün","Umuma mahsus, hizmet, hususî ve diplomatik pasaportlar vizeye tabidir. Umuma mahsus ve hususî pasaport hamili vatandaşlarımızın 30 güne kadar ikamet süreli tek girişli vizelerini e-vize olarak (ücretsiz) almaları mümkündür. Havalimanında (varışta) vize uygulaması 15 Ocak 2026 tarihi itibarıyla sona ermiştir."],"en":"Taiwan","vg":["kosullu_evize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye. Ordinary passport holders may get their single entry e-Visas valid for one month via the website www.evisa.gov.tr, provided that they meet certain conditions."],"pt":{"hususi":["evize","mfa",null],"hizmet":["vize","mfa","Ücretsiz e-Vize imkânı resmî metinde yalnızca umuma mahsus ve hususi pasaport için yazıyor."],"diplomatik":["vize","mfa","Ücretsiz e-Vize imkânı resmî metinde yalnızca umuma mahsus ve hususi pasaport için yazıyor."]},"tv":[1,"2025-11-25"],"ft":["Tamsui","李秉樺","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E9%84%9E%E5%B1%B1%E5%AF%BA.jpg"]},"TG":{"ad":"Togo","vt":["vize",null,"Umuma mahsus, hizmet ve hususî pasaport hamilleri vizeye tabidir."],"en":"Togo","vg":["vize",null,"Ordinary and other types of official passport holders are required to have visa to enter Türkiye."],"tk":[["Lome Büyükelçiliği","Büyükelçilik","https://lome-be.mfa.gov.tr/","Embassy of Türkiye, Lomé"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-03-09"],"ft":["Lomé","Hermannkass","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Monuments_de_l%27ind%C3%A9pendance_et_Palais_des_congr%C3%A8s_de_Lom%C3%A9.jpg"]},"TO":{"ad":"Tonga","vt":["vizesiz","30 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 30 gün süreyle vizeden muaftır."],"en":"Tonga","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2024-12-02"],"ft":["Nuku'alofa","Uhooep","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Royal_Palace,_Nuku%27alofa,_Nov_18.jpg"]},"TT":{"ad":"Trinidad-Tobago","vt":["vizesiz","30 gün","Umuma Mahsus Pasaport hamilleri 30 güne kadar vizeden muaftır."],"en":"Trinidad and Tobago","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Port of Spain Büyükelçiliği","Büyükelçilik","https://portofspain-be.mfa.gov.tr/","Embassy of Türkiye, Port of Spain"]],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-04-13"],"ft":["Port of Spain","Itrydisrespxtsmtsep","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:POS_SKYLINE_2024_BEAUTIFUL_EVAN-P_2024_10-8.jpg"]},"TN":{"ad":"Tunus","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 güne kadar vizeden muaftır."],"en":"Tunisia","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Tunus Büyükelçiliği","Büyükelçilik","https://tunus-be.mfa.gov.tr/","Embassy of Türkiye, Tunis"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-05-21"],"ft":["Tunis","Citizen59 from Tunis, Tunisie","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Panoramique_du_centre_de_Tunis_(3197369985)_(cropped).jpg"]},"TV":{"ad":"Tuvalu","vt":["vizesiz","30 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri 30 gün süreyle vizeden muaftır."],"en":"Tuvalu","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2024-12-02"],"ft":["Funafuti","Davidarfonjones","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Funafuti_township.jpg"]},"TM":{"ad":"Türkmenistan","vt":["vize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir. Ülkede 3 günden fazla kalınması durumunda, Türkmenistan makamlarına ikamet kaydı yaptırılması zorunludur. Türkmenistan kara ve hava sınır kapılarından geri çevrilmektedirler."],"en":"Turkmenistan","vg":["vize",null,"Ordinary passport holders are required to have visa to enter Türkiye."],"tk":[["Aşkabat Büyükelçiliği","Büyükelçilik","https://askabat-be.mfa.gov.tr/","Embassy of Türkiye, Ashgabat"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["ozel","mfa","30 güne kadar vizeden muaf; resmî ziyarette Büyükelçiliğimizin bildirimi, özel ziyarette önceden onay gerekir. Onay belgesi olmayanlar sınırdan geri çevriliyor."],"hizmet":["ozel","mfa","30 güne kadar vizeden muaf; resmî ziyarette Büyükelçiliğimizin bildirimi, özel ziyarette önceden onay gerekir. Onay belgesi olmayanlar sınırdan geri çevriliyor."],"diplomatik":["ozel","mfa","30 güne kadar vizeden muaf; resmî ziyarette Büyükelçiliğimizin bildirimi, özel ziyarette önceden onay gerekir. Onay belgesi olmayanlar sınırdan geri çevriliyor."]},"tv":[1,"2026-08-21"],"ft":["Darvaza","Tormod Sandtorv","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Darvasa_gas_crater_panorama_crop.jpg"]},"UG":{"ad":"Uganda","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Uganda","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Kampala Büyükelçiliği","Büyükelçilik","https://kampala-be.mfa.gov.tr/","Embassy of Türkiye, Kampala"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-06-04"],"sg":[[2,"2026-08-28"]],"ft":["Kampala","kousek_cz","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:View_from_7th_floor_on_Crane_Chambers_at_Kampala_road_-_panoramio.jpg"]},"UA":{"ad":"Ukrayna","vt":["vizesiz","180 günde 90 gün","Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri her 180 günde 90 gün süreyle vizeden muaftır. Vatandaşlarımız geçerli biyometrik kimlik belgeleri (yeni tip kimlik kartı) ile, Türkiye’den seyahat etmek şartıyla, Ukrayna’ya vizesiz olarak giriş yapabilmektedirler."],"en":"Ukraine","vg":["vizesiz",90,"Ordinary passport holders are exempted from visa for their travels up to 90 days. Ukrainian nationals may use their valid biometric identity cards for their direct travels from Ukraine to Türkiye."],"tk":[["Kiev Büyükelçiliği","Büyükelçilik","https://kiev-be.mfa.gov.tr/","Embassy of Türkiye, Kyiv"],["Odessa Başkonsolosluğu","Başkonsolosluk","https://odessa-bk.mfa.gov.tr/","Consulate General of Türkiye, Odesa"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","Antalya"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-08-28"],"ft":["Kamianets-Podilskyi","Rbrechko","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:68-104-9007_Kamianets-Podilskyi_Fortress_RB_18_2.jpg"]},"UY":{"ad":"Uruguay","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri 90 güne kadar vizeden muaftır."],"en":"Uruguay","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Montevideo Büyükelçiliği","Büyükelçilik","https://montevideo-be.mfa.gov.tr/","Embassy of Türkiye, Montevideo"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2026-07-28"]},"JO":{"ad":"Ürdün","vt":["vizesiz","180 günde 90 gün","Umuma Mahsus Pasaport hamilleri 180 gün içinde 90 günü aşmamak kaydıyla, anılan ülkeye yapacakları seyahatlerinde vizeden muaftır."],"en":"Jordan","vg":["vizesiz",90,"Diplomatic, official and ordinary passport holders are exempted from visa for their travels with touristic purposes and transit to/from Türkiye up to 90 days within six months starting from the first entry date. Truck and bus drivers and co-drivers, crew members of civil airplanes, trains and ships, engaged in international transport of goods and passengers, are exempted from visa for their travels and transit to/from Türkiye, up to 90 days within six months, starting from the first entry date."],"tk":[["Amman Büyükelçiliği","Büyükelçilik","https://amman-be.mfa.gov.tr/","Embassy of Türkiye, Amman"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-10-23"],"ft":["Qasr Kharana","High Contrast","CC BY 3.0 de","https://creativecommons.org/licenses/by/3.0/de/deed.en","https://commons.wikimedia.org/wiki/File:Qasr_Kharana_in_Jordan.jpg"]},"VU":{"ad":"Vanuatu","vt":["vizesiz","30 gün","Umuma Mahsus Pasaport hamilleri 30 güne kadar vizeden muaftır."],"en":"Vanuatu","vg":["kosullu_evize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye. Ordinary and official passport holders can get their visas from Turkish diplomatic or consular representations abroad. Ordinary passport holders who hold a valid Schengen members or USA, UK, Ireland visa or residence permit may get their visas via the website www.evisa.gov.tr provided that they meet certain conditions."],"yk":[["fk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-05-22"]},"VE":{"ad":"Venezuella","vt":["vizesiz","90 gün","Umuma Mahsus Pasaport hamilleri, 90 güne kadarki turistik amaçlı seyahatlerde vizeden muaftır."],"en":"Venezuela","vg":["vizesiz",90,"Ordinary passport holders are exempted from visa for their travels up to 90 days in each six-month period."],"tk":[["Karakas Büyükelçiliği","Büyükelçilik","https://karakas-be.mfa.gov.tr/","Embassy of Türkiye, Caracas"]],"yk":[["be","Ankara"],["bk","İstanbul"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[3,"2026-06-27"],"ft":["San Carlos Fort","Wilfredor","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en","https://commons.wikimedia.org/wiki/File:San_Carlos_de_la_Barra_Fort,_Isla_de_San_Carlos,_Estado_Zulia,_Venezuela.jpg"]},"VN":{"ad":"Vietnam","vt":["evize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir. Vatandaşlarımız elektronik vizelerini https://evisa.immigration.gov.vn internet adresinden alabilmektedirler."],"en":"Vietnam","vg":["evize",30,"Holders of ordinary passports can obtain single-entry electronic visas valid for stays of up to 30 days from the website www.evisa.gov.tr ."],"tk":[["Hanoi Büyükelçiliği","Büyükelçilik","https://hanoi-be.mfa.gov.tr/","Embassy of Türkiye, Hanoi"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2026-06-24"],"ft":["Mường Thanh Valley","Tycho","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:M%C6%B0%E1%BB%9Dng_Thanh_Valley.jpg"]},"YE":{"ad":"Yemen","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Yemen","vg":["kosullu_evize",null,"Ordinary passport holders are required to have visa to enter Türkiye. These passport holders with a valid Schengen members or USA, UK, Ireland visa or residence permit may get their one month period single entry e-Visas via the website www.evisa.gov.tr."],"tk":[["Sana Büyükelçiliği","Büyükelçilik","https://sana-be.mfa.gov.tr/","Embassy of Türkiye, Sana'a"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[4,"2026-10-23"],"sg":[[1,"2026-08-26"]]},"NZ":{"ad":"Yeni Zelanda","vt":["vize",null,"Umuma mahsus, hizmet, hususi ve diplomatik pasaport hamilleri vizeye tabidir."],"en":"New Zealand","vg":["vizesiz",90,"Ordinary and official passport holders are exempt from visa for their travels up to 90 days."],"tk":[["Wellington Büyükelçiliği","Büyükelçilik","https://wellington-be.mfa.gov.tr/","Embassy of Türkiye, Wellington"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vize","mfa",null],"hizmet":["vize","mfa",null],"diplomatik":["vize","mfa",null]},"tv":[1,"2026-04-29"],"ft":["Kaikōura Ranges","Michal Klajban","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:View_of_Kaikoura_Ranges,_New_Zealand.jpg"]},"GR":{"ad":"Yunanistan","vt":["vize",null,"Umuma Mahsus Pasaport hamilleri vizeye tabidir."],"en":"Greece","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"bv":{"nereye":"Yunanistan, Türkiye'deki tüm Schengen vizesi başvurularının alınmasını Kosmos Vize'ye devretmiştir.","en":"Greece has outsourced the collection of all Schengen visa applications in Türkiye to Kosmos Vize.","araci":"Kosmos Vize","resmi":{"ad":"Yunanistan Dışişleri, Türkiye vize sayfası","url":"https://www.mfa.gr/turkey/visas.html?lang=extra1&amp=&mission=ank"}},"tk":[["Atina - Pire Başkonsolosluğu","Başkonsolosluk","https://atinapire-bk.mfa.gov.tr/","Consulate General of Türkiye, Athens - Piraeus"],["Atina Büyükelçiliği","Büyükelçilik","https://atina-be.mfa.gov.tr/","Embassy of Türkiye, Athens"],["Gümülcine Başkonsolosluğu","Başkonsolosluk","https://gumulcine-bk.mfa.gov.tr/","Consulate General of Türkiye, Komotini"],["Rodos Başkonsolosluğu","Başkonsolosluk","https://rodos-bk.mfa.gov.tr/","Consulate General of Türkiye, Rhodes"],["Selanik Başkonsolosluğu","Başkonsolosluk","https://selanik-bk.mfa.gov.tr/","Consulate General of Türkiye, Thessaloniki"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","İzmir"],["bk","Edirne"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2025-10-23"],"sch":1,"eu":1,"sila":1,"kapi":1,"ada":1,"ek":{"acil":"112","kaynak":[["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)","https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]],"son_kontrol":"2026-11-29","para":"EUR"},"ft":["Oia, Santorini","Mstyslav Chernov","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Oia,_Santorini_island_(Thira),_Greece.jpg"]},"ZM":{"ad":"Zambiya","vt":["vizesiz","30 gün","Hususî, hizmet ve umuma mahsus pasaport hamilleri vizeden muaftır. Vatandaşlarımız turistik seyahatlerinde 30 güne kadar vizeden muaf olup, bu süre Zambiya makamlarınca iki kez 30 günlük sürelerle 90 güne kadar uzatılabilmektedir. Vatandaşlarımız iş amaçlı seyahatlerinde ise 30 güne kadar vizeden muaf olup, 30 günden fazla kalmak isteyen vatandaşlarımızın Zambiya makamlarından izin almaları gerekmektedir."],"en":"Zambia","vg":["vize",null,"Diplomatik passport holders are exempt from visa for their travel to Türkiye for up to 90 days within 180 days. Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Lusaka Büyükelçiliği","Büyükelçilik","https://lusaka-be.mfa.gov.tr/","Embassy of Türkiye, Lusaka"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[1,"2023-07-31"],"ft":["Victoria Falls","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Cataratas_Victoria,_Zambia-Zimbabue,_2018-07-27,_DD_05.jpg"]},"ZW":{"ad":"Zimbabve","vt":["evize",null,"Umuma mahsus pasaport hamilleri vizeye tabidir. Zimbabve’ye seyahat eden tüm yabancıların pasaport kontrol noktalarında bulunan tabletlerde veya varıştan önce https://evisa.gov.zw/app/index.html adresinde yer alan Yolcu Varış Formunu doldurmaları gerekmektedir. Umuma mahsus pasaport hamili vatandaşlarımızın https://evisa.gov.zw/app/index.html adresinden e-vize başvurusu yapmaları da mümkündür."],"en":"Zimbabwe","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."],"tk":[["Harare Büyükelçiliği","Büyükelçilik","https://harare-be.mfa.gov.tr/","Embassy of Türkiye, Harare"]],"yk":[["be","Ankara"]],"pt":{"hususi":["vizesiz","mfa",null],"hizmet":["vizesiz","mfa",null],"diplomatik":["vizesiz","mfa",null]},"tv":[2,"2023-06-27"]},"MP":{"en":"Northern Mariana Islands","vg":["vize",null,"Ordinary and official passport holders are required to have visa to enter Türkiye."]},"SM":{"en":"San Marino","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"yk":[["fk","İstanbul"]],"ft":["Guaita Tower","Max_Ryazanov","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Fortress_of_Guaita_2013-09-19.jpg"]},"VA":{"en":"Vatican (Holy See)","vg":["vizesiz",90,"Ordinary and official passport holders are exempted from visa for their travels up to 90 days."],"tk":[["Vatikan Büyükelçiliği","Büyükelçilik","https://vatikan-be.mfa.gov.tr/","Embassy of Türkiye, Vatican"]],"yk":[["be","Ankara"]],"ft":["St. Peter's Basilica","Jean-Pol GRANDMONT","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:0_Basilique_Saint-Pierre_-_Rome_(1).JPG"]},"KKTC":{"tk":[["Gazimağusa Başkonsolosluğu","Başkonsolosluk","https://gazimagusa-bk.mfa.gov.tr/","Consulate General of Türkiye, Famagusta"],["Lefkoşa Büyükelçiliği","Büyükelçilik","https://lefkosa-be.mfa.gov.tr/","Embassy of Türkiye, Nicosia"]],"yk":[["be","Ankara"],["bk","İstanbul"],["bk","İzmir"],["bk","Mersin"],["bk","Gaziantep"],["bk","Trabzon"],["bk","Antalya"]]},"CK":{"yk":[["fk","İstanbul"]],"ft":["Rarotonga","Nurg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Para_o_Tane_Palace.jpg"]},"EU":{"yk":[["be","Ankara"]]}},"ftek":{"TR":["Yeni Cami, İstanbul","Till Niermann","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:New_Mosque,_Istanbul,_from_Bosphorus.jpg"]}};
const ULKEUI = {"tr":{"country":"Ülke","forTr":"Türk pasaportuyla","forIn":"{c} vatandaşları Türkiye'ye","advice":"ABD seyahat tavsiyesi","lvl":["","Olağan önlemler","Daha dikkatli olun","Seyahati yeniden düşünün","Gitmeyin"],"missions":"Türk temsilcilikleri","missionsN":"{n} temsilcilik","inTr":"Türkiye'deki temsilcilikleri","visa":"Vize ve başvuru","official":"Dışişleri Bakanlığı'nın metni","where":"Başvuru nereye yapılır?","intermediary":"Resmi aracı","allAddr":"Resmi adresler ve alan adları","wizard":"Vize başvuru sihirbazı","wizardD":"Birkaç soruya cevap verin, size özel evrak listesi ve başvuru adresini görün.","soon":"Yakında","trip":"Yolculuk","sila":"Arabayla Avrupa ve sıla yolu","gates":"Sınır kapıları","islands":"Yunan adalarında kapıda vize","money":"Kartla ödeme ve döviz","esim":"eSIM ve internet","weather":"Hava ve grev uyarıları","health":"Sağlık uyarısı (CDC)","healthN":"Seviye {n}","safety":"Güvenlik ve sağlık","advices":"Ülkelerin resmi seyahat tavsiyeleri","embassies":"Temsilcilikler","checked":"Son kontrol","open":"Aç","schengen":"Schengen bölgesi","eu":"Avrupa Birliği","days":"{n} güne kadar","popular":"Öne çıkan ülkeler","popularD":"Ülkeye dokunun, vize, başvuru, temsilcilik ve uyarılar tek sayfada.","news":"Son değişiklikler","countries":"Ülkeler","noAdv":"Tavsiye yok","st":{"vizesiz":"Vizesiz","on_izin":"Vizesiz, önceden e-kayıt","evize":"e-Vize","kosullu_evize":"Koşullu e-Vize","kapida":"Kapıda vize","vize":"Vize gerekli","ozel":"Özel durum","serbest_dolasim":"Serbest dolaşım","bilgi_yok":"Resmî bilgi yok","yakinda":"Bilgi yakında"},"cur":"Para birimi","sos":"Acil numara","ptH":"Pasaport türüne göre","ptD":"Türk pasaportunun rengi ve türü vize kuralını değiştirebilir.","pt_umuma":"Bordo · Umuma mahsus","pt_hususi":"Yeşil · Hususi","pt_hizmet":"Gri · Hizmet","pt_diplomatik":"Siyah · Diplomatik","ptNo":"Resmî bilgi yok","ptCond":"Koşul var","ptSrc":"Kaynak","ptQ":"Pasaportunuzun türü ne?","ptFree":"Bu pasaportla kısa kalış için vize gerekmiyor","ptFreeD":"Turistik ya da kısa ziyaretlerde, ülkenin bildirdiği muafiyete göre. Uzun kalış, çalışma ve eğitim için ayrıca ulusal vize gerekir.","ptAsk":"Bu pasaport türü için resmî bir muafiyet bilgisi bulamadık. Yola çıkmadan önce ülkenin büyükelçiliğine ya da konsolosluğuna sorun.","ptVisa":"Bu pasaport türü için vize muafiyeti yok; normal başvuru akışı geçerli.","photo":"Fotoğraf","findC":"Ülke adı yazın","adTag":"Reklam","adD":"VeroTrip, {a} ortağıdır. Bu bağlantıdan alışveriş yaparsanız komisyon alabiliriz; ödediğiniz fiyat değişmez.","rtFrom":"Pasaportum","rtTo":"Gideceğim yer","rtAny":"Tüm ülkeler","rtLoc":"Konumumu kullan","rtPriv":"Seçiminiz yalnızca bu cihazda saklanır. Konumunuz cihazınızda işlenir, bize ya da başka kimseye gönderilmez.","rtGuess":"Cihazınızın ayarlarına göre tahmin ettik; pasaportunuz farklıysa değiştirin.","rtSame":"Kendi ülkeniz: vize gerekmez.","rtNo":"Bu rota için henüz resmî kaynaktan doğrulanmış verimiz yok. Ülke sayfasında başvuru ve temsilcilik bilgisi var.","rtStay":"Kalış","rtSum":"Bu pasaportla vizesiz ya da kolay giriş: {n} ülke","rtAll":"Tüm listeyi gör","rtMore":"Diğer rotalar resmî kaynaktan doğrulandıkça eklenecek.","rtWiz":"Başvuru sihirbazını aç","rtLocErr":"Konum alınamadı; listeden seçin.","rtDays":"{n} gün","ageOld":"doğrulanıyor","rtSum2":"Doğrulanmış {n} rotanın {m} tanesinde vizesiz ya da kolay giriş","rtSchN":"{n} ülke, ortak kural","ppH":"Pasaportunuzu seçin, hangi ülkeye nasıl girebileceğinizi görün","ppCov":"{n} ülke için resmî kaynaktan doğrulanmış bilgi. Listede olmayan ülkeler için bilgi yakında.","ppQ":"Ülke ara","ppAll":"Tümü","forTR":"Türk vatandaşları için","ppNone":"Sonuç yok","fyDisc":"Bu sayfadaki bağlantılar ortaklık bağlantısıdır. Bu bağlantılardan yapılan rezervasyonlardan VeroTrip komisyon alabilir. Sıralama satılmaz. Rezervasyon ve sözleşme ilgili firmanın sitesinde yapılır.","fyTag":"Ortaklık bağlantısı","fyAd":"Reklam","fyCar":"Araç kiralama","fyCarD":"Birçok kiralama firmasının fiyatlarını tek aramada karşılaştırır.","back":"Geri","more":"Menü","close":"Kapat","withPass":"{c} pasaportuyla","pickPass":"Pasaportunuzu seçin"},"en":{"country":"Country","forTr":"With a Turkish passport","forIn":"Citizens of {c} to Türkiye","advice":"US travel advisory","lvl":["","Exercise normal precautions","Exercise increased caution","Reconsider travel","Do not travel"],"missions":"Turkish missions","missionsN":"{n} missions","inTr":"Missions in Türkiye","visa":"Visa and application","official":"Text of the Ministry of Foreign Affairs","where":"Where to apply?","intermediary":"Official service provider","allAddr":"Official addresses and domains","wizard":"Visa application wizard","wizardD":"Answer a few questions and get your own document list and where to apply.","soon":"Coming soon","trip":"Travel","sila":"Driving through Europe","gates":"Border crossings","islands":"Visa on arrival on Greek islands","money":"Card payments and currency","esim":"eSIM and mobile data","weather":"Weather and strike alerts","health":"Health notice (CDC)","healthN":"Level {n}","safety":"Safety and health","advices":"Official travel advice by country","embassies":"Embassies","checked":"Last checked","open":"Open","schengen":"Schengen area","eu":"European Union","days":"up to {n} days","popular":"Featured countries","popularD":"Tap a country: visa, application, embassies and alerts on one page.","news":"Latest changes","countries":"Countries","noAdv":"No advisory","st":{"vizesiz":"Visa-free","on_izin":"Visa-free, pre-registration","evize":"e-Visa","kosullu_evize":"Conditional e-Visa","kapida":"Visa on arrival","vize":"Visa required","ozel":"Special case","serbest_dolasim":"Free movement","bilgi_yok":"No official info","yakinda":"Info coming soon"},"cur":"Currency","sos":"Emergency number","ptH":"By passport type","ptD":"The colour and type of a Turkish passport can change the visa rule.","pt_umuma":"Burgundy · Ordinary","pt_hususi":"Green · Special","pt_hizmet":"Grey · Service","pt_diplomatik":"Black · Diplomatic","ptNo":"No official info","ptCond":"Conditions apply","ptSrc":"Source","ptQ":"What type is your passport?","ptFree":"No visa needed for a short stay with this passport","ptFreeD":"For tourism or short visits, under the exemption notified by the country. Long stays, work and study still need a national visa.","ptAsk":"We found no official exemption for this passport type. Ask the country's embassy or consulate before you travel.","ptVisa":"No visa exemption for this passport type; the normal application applies.","photo":"Photo","findC":"Type a country","adTag":"Reklam · Advertisement","adD":"VeroTrip is a {a} partner. If you buy through this link we may earn a commission; your price does not change.","rtFrom":"My passport","rtTo":"Going to","rtAny":"All countries","rtLoc":"Use my location","rtPriv":"Your choice is stored only on this device. Your location is processed on your device and is never sent to us or anyone else.","rtGuess":"Guessed from your device settings; change it if your passport is different.","rtSame":"Your own country: no visa needed.","rtNo":"We do not yet have data verified from an official source for this route. The country page has application and embassy details.","rtStay":"Stay","rtSum":"Visa-free or easy entry with this passport: {n} countries","rtAll":"See the full list","rtMore":"More routes are added as they are verified from official sources.","rtWiz":"Open the application wizard","rtLocErr":"Location unavailable; pick from the list.","rtDays":"{n} days","ageOld":"being re-checked","rtSum2":"Visa-free or easy entry on {m} of {n} verified routes","rtSchN":"{n} countries, one rule","ppH":"Choose your passport and see how you can enter each country","ppCov":"Verified from official sources for {n} countries. Other countries are coming soon.","ppQ":"Search country","ppAll":"All","forTR":"For Turkish citizens","ppNone":"No results","fyDisc":"The links on this page are affiliate links. VeroTrip may earn a commission on bookings made through them. Rankings are not for sale. Booking and contract are made on the company's own website.","fyTag":"Affiliate link","fyAd":"Advertisement","fyCar":"Car rental","fyCarD":"Compares prices from many rental companies in one search.","back":"Back","more":"Menu","close":"Close","withPass":"With a passport of {c}","pickPass":"Choose your passport"},"de":{"country":"Land","forTr":"Mit türkischem Pass","forIn":"Staatsangehörige von {c} in die Türkei","advice":"US-Reisehinweis","lvl":["","Normale Vorsicht","Erhöhte Vorsicht","Reise überdenken","Nicht reisen"],"missions":"Türkische Vertretungen","missionsN":"{n} Vertretungen","inTr":"Vertretungen in der Türkei","visa":"Visum und Antrag","official":"Text des Außenministeriums","where":"Wo beantragen?","intermediary":"Offizieller Dienstleister","allAddr":"Offizielle Adressen und Domains","wizard":"Visum-Assistent","wizardD":"Beantworten Sie einige Fragen und erhalten Sie Ihre Unterlagenliste.","soon":"Bald","trip":"Reise","sila":"Mit dem Auto durch Europa","gates":"Grenzübergänge","islands":"Visum bei Ankunft auf griechischen Inseln","money":"Kartenzahlung und Währung","esim":"eSIM und mobiles Internet","weather":"Wetter- und Streikwarnungen","health":"Gesundheitshinweis (CDC)","healthN":"Stufe {n}","safety":"Sicherheit und Gesundheit","advices":"Offizielle Reisehinweise nach Land","embassies":"Botschaften","checked":"Zuletzt geprüft","open":"Öffnen","schengen":"Schengen-Raum","eu":"Europäische Union","days":"bis zu {n} Tage","popular":"Ausgewählte Länder","popularD":"Land antippen: Visum, Antrag, Vertretungen und Hinweise auf einer Seite.","news":"Neueste Änderungen","countries":"Länder","noAdv":"Kein Hinweis","st":{"vizesiz":"Visumfrei","on_izin":"Visumfrei, Voranmeldung","evize":"E-Visum","kosullu_evize":"Bedingtes E-Visum","kapida":"Visum bei Ankunft","vize":"Visumpflicht","ozel":"Sonderfall","serbest_dolasim":"Freizügigkeit","bilgi_yok":"Keine amtliche Angabe","yakinda":"Infos folgen"},"cur":"Währung","sos":"Notruf","ptH":"Nach Passart","ptD":"Farbe und Art des türkischen Passes können die Visumregel ändern.","pt_umuma":"Bordeaux · Normal","pt_hususi":"Grün · Sonderpass","pt_hizmet":"Grau · Dienstpass","pt_diplomatik":"Schwarz · Diplomatenpass","ptNo":"Keine amtliche Angabe","ptCond":"Mit Bedingungen","ptSrc":"Quelle","ptQ":"Welche Art von Pass haben Sie?","ptFree":"Mit diesem Pass kein Visum für Kurzaufenthalte","ptFreeD":"Für Tourismus und kurze Besuche, laut der vom Land gemeldeten Befreiung. Für längere Aufenthalte, Arbeit und Studium ist ein nationales Visum nötig.","ptAsk":"Für diese Passart haben wir keine amtliche Befreiung gefunden. Fragen Sie vor der Reise die Botschaft oder das Konsulat.","ptVisa":"Für diese Passart keine Visumbefreiung; es gilt das normale Verfahren.","photo":"Foto","findC":"Land eingeben","adTag":"Reklam · Anzeige","adD":"VeroTrip ist Partner von {a}. Bei einem Kauf über diesen Link erhalten wir eventuell eine Provision; Ihr Preis ändert sich nicht.","rtFrom":"Mein Pass","rtTo":"Reiseziel","rtAny":"Alle Länder","rtLoc":"Meinen Standort nutzen","rtPriv":"Ihre Auswahl wird nur auf diesem Gerät gespeichert. Ihr Standort wird auf Ihrem Gerät verarbeitet und weder an uns noch an Dritte gesendet.","rtGuess":"Anhand Ihrer Geräteeinstellungen geschätzt; ändern Sie es, falls Ihr Pass ein anderer ist.","rtSame":"Ihr eigenes Land: kein Visum nötig.","rtNo":"Für diese Strecke haben wir noch keine amtlich geprüften Daten. Auf der Länderseite finden Sie Antrag und Vertretungen.","rtStay":"Aufenthalt","rtSum":"Visumfrei oder einfache Einreise mit diesem Pass: {n} Länder","rtAll":"Ganze Liste ansehen","rtMore":"Weitere Strecken folgen, sobald sie amtlich geprüft sind.","rtWiz":"Visum-Assistent öffnen","rtLocErr":"Standort nicht verfügbar; bitte aus der Liste wählen.","rtDays":"{n} Tage","ageOld":"wird geprüft","rtSum2":"Visumfrei oder einfache Einreise auf {m} von {n} geprüften Strecken","rtSchN":"{n} Länder, eine Regel","ppH":"Wählen Sie Ihren Pass und sehen Sie, wie Sie in jedes Land einreisen","ppCov":"Für {n} Länder aus amtlichen Quellen geprüft. Weitere Länder folgen.","ppQ":"Land suchen","ppAll":"Alle","forTR":"Für türkische Staatsangehörige","ppNone":"Keine Treffer","fyDisc":"Die Links auf dieser Seite sind Partnerlinks. VeroTrip kann für darüber getätigte Buchungen eine Provision erhalten. Platzierungen sind nicht käuflich. Buchung und Vertrag erfolgen auf der Website des Anbieters.","fyTag":"Partnerlink","fyAd":"Werbung","fyCar":"Mietwagen","fyCarD":"Vergleicht Preise vieler Vermieter in einer Suche.","back":"Zurück","more":"Menü","close":"Schließen","withPass":"Mit Pass von {c}","pickPass":"Pass auswählen"},"fr":{"country":"Pays","forTr":"Avec un passeport turc","forIn":"Citoyens de {c} vers la Türkiye","advice":"Avis de voyage des États-Unis","lvl":["","Précautions normales","Vigilance renforcée","Reconsidérer le voyage","Ne pas voyager"],"missions":"Représentations turques","missionsN":"{n} représentations","inTr":"Représentations en Türkiye","visa":"Visa et demande","official":"Texte du ministère des Affaires étrangères","where":"Où déposer la demande ?","intermediary":"Prestataire officiel","allAddr":"Adresses et domaines officiels","wizard":"Assistant de demande de visa","wizardD":"Répondez à quelques questions et obtenez votre liste de documents.","soon":"Bientôt","trip":"Voyage","sila":"Traverser l'Europe en voiture","gates":"Postes frontières","islands":"Visa à l'arrivée sur les îles grecques","money":"Paiement par carte et devises","esim":"eSIM et internet mobile","weather":"Alertes météo et grèves","health":"Avis sanitaire (CDC)","healthN":"Niveau {n}","safety":"Sécurité et santé","advices":"Conseils officiels aux voyageurs","embassies":"Ambassades","checked":"Dernière vérification","open":"Ouvrir","schengen":"Espace Schengen","eu":"Union européenne","days":"jusqu'à {n} jours","popular":"Pays à la une","popularD":"Touchez un pays : visa, demande, ambassades et alertes sur une page.","news":"Derniers changements","countries":"Pays","noAdv":"Aucun avis","st":{"vizesiz":"Sans visa","on_izin":"Sans visa, pré-enregistrement","evize":"e-Visa","kosullu_evize":"e-Visa conditionnel","kapida":"Visa à l'arrivée","vize":"Visa requis","ozel":"Cas particulier","serbest_dolasim":"Libre circulation","bilgi_yok":"Pas d'info officielle","yakinda":"Info bientôt"},"cur":"Monnaie","sos":"Numéro d'urgence","ptH":"Selon le type de passeport","ptD":"La couleur et le type du passeport turc peuvent changer la règle de visa.","pt_umuma":"Bordeaux · Ordinaire","pt_hususi":"Vert · Spécial","pt_hizmet":"Gris · De service","pt_diplomatik":"Noir · Diplomatique","ptNo":"Pas d'info officielle","ptCond":"Sous conditions","ptSrc":"Source","ptQ":"Quel est le type de votre passeport ?","ptFree":"Pas de visa pour un court séjour avec ce passeport","ptFreeD":"Pour le tourisme ou une courte visite, selon l'exemption notifiée par le pays. Long séjour, travail et études exigent un visa national.","ptAsk":"Nous n'avons trouvé aucune exemption officielle pour ce type de passeport. Renseignez-vous auprès de l'ambassade ou du consulat avant de partir.","ptVisa":"Pas d'exemption de visa pour ce type de passeport ; la demande normale s'applique.","photo":"Photo","findC":"Saisissez un pays","adTag":"Reklam · Publicité","adD":"VeroTrip est partenaire de {a}. Si vous achetez via ce lien, nous pouvons toucher une commission ; votre prix ne change pas.","rtFrom":"Mon passeport","rtTo":"Destination","rtAny":"Tous les pays","rtLoc":"Utiliser ma position","rtPriv":"Votre choix est enregistré uniquement sur cet appareil. Votre position est traitée sur votre appareil et n'est envoyée ni à nous ni à personne d'autre.","rtGuess":"Deviné d'après les réglages de l'appareil ; modifiez-le si votre passeport est différent.","rtSame":"Votre propre pays : pas de visa.","rtNo":"Nous n'avons pas encore de données vérifiées auprès d'une source officielle pour ce trajet. La page du pays indique la demande et les ambassades.","rtStay":"Séjour","rtSum":"Sans visa ou entrée facile avec ce passeport : {n} pays","rtAll":"Voir la liste complète","rtMore":"D'autres trajets seront ajoutés une fois vérifiés.","rtWiz":"Ouvrir l'assistant visa","rtLocErr":"Position indisponible ; choisissez dans la liste.","rtDays":"{n} jours","ageOld":"en cours de vérification","rtSum2":"Sans visa ou entrée facile sur {m} des {n} itinéraires vérifiés","rtSchN":"{n} pays, une règle commune","ppH":"Choisissez votre passeport et voyez comment entrer dans chaque pays","ppCov":"Vérifié auprès de sources officielles pour {n} pays. Les autres pays arrivent bientôt.","ppQ":"Rechercher un pays","ppAll":"Tous","forTR":"Pour les citoyens turcs","ppNone":"Aucun résultat","fyDisc":"Les liens de cette page sont des liens d'affiliation. VeroTrip peut percevoir une commission sur les réservations effectuées via ces liens. Le classement n'est pas à vendre. La réservation et le contrat se font sur le site de l'entreprise.","fyTag":"Lien d'affiliation","fyAd":"Publicité","fyCar":"Location de voiture","fyCarD":"Compare les prix de nombreux loueurs en une seule recherche.","back":"Retour","more":"Menu","close":"Fermer","withPass":"Avec un passeport de {c}","pickPass":"Choisissez votre passeport"},"nl":{"country":"Land","forTr":"Met een Turks paspoort","forIn":"Burgers van {c} naar Türkiye","advice":"Amerikaans reisadvies","lvl":["","Normale voorzorg","Verhoogde voorzichtigheid","Heroverweeg reis","Niet reizen"],"missions":"Turkse vertegenwoordigingen","missionsN":"{n} vertegenwoordigingen","inTr":"Vertegenwoordigingen in Türkiye","visa":"Visum en aanvraag","official":"Tekst van het ministerie van Buitenlandse Zaken","where":"Waar aanvragen?","intermediary":"Officiële dienstverlener","allAddr":"Officiële adressen en domeinen","wizard":"Visumaanvraag-wizard","wizardD":"Beantwoord een paar vragen en krijg je eigen documentenlijst.","soon":"Binnenkort","trip":"Reis","sila":"Met de auto door Europa","gates":"Grensovergangen","islands":"Visum bij aankomst op Griekse eilanden","money":"Kaartbetaling en valuta","esim":"eSIM en mobiel internet","weather":"Weer- en stakingswaarschuwingen","health":"Gezondheidsbericht (CDC)","healthN":"Niveau {n}","safety":"Veiligheid en gezondheid","advices":"Officiële reisadviezen per land","embassies":"Ambassades","checked":"Laatst gecontroleerd","open":"Openen","schengen":"Schengengebied","eu":"Europese Unie","days":"tot {n} dagen","popular":"Uitgelichte landen","popularD":"Tik op een land: visum, aanvraag, ambassades en waarschuwingen op één pagina.","news":"Laatste wijzigingen","countries":"Landen","noAdv":"Geen advies","st":{"vizesiz":"Visumvrij","on_izin":"Visumvrij, vooraf registreren","evize":"e-Visum","kosullu_evize":"Voorwaardelijk e-visum","kapida":"Visum bij aankomst","vize":"Visum verplicht","ozel":"Bijzonder geval","serbest_dolasim":"Vrij verkeer","bilgi_yok":"Geen officiële info","yakinda":"Info volgt"},"cur":"Munteenheid","sos":"Alarmnummer","ptH":"Per paspoorttype","ptD":"Kleur en type van het Turkse paspoort kunnen de visumregel veranderen.","pt_umuma":"Bordeaux · Gewoon","pt_hususi":"Groen · Bijzonder","pt_hizmet":"Grijs · Dienst","pt_diplomatik":"Zwart · Diplomatiek","ptNo":"Geen officiële info","ptCond":"Onder voorwaarden","ptSrc":"Bron","ptQ":"Welk type paspoort heeft u?","ptFree":"Met dit paspoort geen visum voor kort verblijf","ptFreeD":"Voor toerisme of kort bezoek, volgens de door het land gemelde vrijstelling. Lang verblijf, werk en studie vereisen een nationaal visum.","ptAsk":"We vonden geen officiële vrijstelling voor dit paspoorttype. Vraag het de ambassade of het consulaat vóór vertrek.","ptVisa":"Geen visumvrijstelling voor dit paspoorttype; de gewone aanvraag geldt.","photo":"Foto","findC":"Typ een land","adTag":"Reklam · Advertentie","adD":"VeroTrip is partner van {a}. Koopt u via deze link, dan kunnen wij commissie ontvangen; uw prijs verandert niet.","rtFrom":"Mijn paspoort","rtTo":"Bestemming","rtAny":"Alle landen","rtLoc":"Mijn locatie gebruiken","rtPriv":"Uw keuze wordt alleen op dit apparaat opgeslagen. Uw locatie wordt op uw apparaat verwerkt en niet naar ons of iemand anders verzonden.","rtGuess":"Geschat op basis van uw apparaatinstellingen; wijzig het als uw paspoort anders is.","rtSame":"Uw eigen land: geen visum nodig.","rtNo":"Voor deze route hebben we nog geen officieel gecontroleerde gegevens. De landpagina toont aanvraag en ambassades.","rtStay":"Verblijf","rtSum":"Visumvrij of eenvoudige toegang met dit paspoort: {n} landen","rtAll":"Volledige lijst bekijken","rtMore":"Meer routes volgen zodra ze officieel zijn gecontroleerd.","rtWiz":"Visumwizard openen","rtLocErr":"Locatie niet beschikbaar; kies uit de lijst.","rtDays":"{n} dagen","ageOld":"wordt gecontroleerd","rtSum2":"Visumvrij of eenvoudige toegang op {m} van {n} gecontroleerde routes","rtSchN":"{n} landen, één regel","ppH":"Kies uw paspoort en zie hoe u elk land binnenkomt","ppCov":"Voor {n} landen gecontroleerd bij officiële bronnen. Andere landen volgen.","ppQ":"Land zoeken","ppAll":"Alle","forTR":"Voor Turkse staatsburgers","ppNone":"Geen resultaten","fyDisc":"De links op deze pagina zijn affiliate-links. VeroTrip kan commissie ontvangen op boekingen via deze links. De volgorde is niet te koop. Boeking en contract lopen via de website van het bedrijf.","fyTag":"Affiliate-link","fyAd":"Advertentie","fyCar":"Autohuur","fyCarD":"Vergelijkt prijzen van veel verhuurders in één zoekopdracht.","back":"Terug","more":"Menu","close":"Sluiten","withPass":"Met een paspoort van {c}","pickPass":"Kies uw paspoort"},"es":{"country":"País","forTr":"Con pasaporte turco","forIn":"Ciudadanos de {c} a Türkiye","advice":"Aviso de viaje de EE. UU.","lvl":["","Precauciones normales","Mayor precaución","Reconsidere el viaje","No viaje"],"missions":"Representaciones turcas","missionsN":"{n} representaciones","inTr":"Representaciones en Türkiye","visa":"Visado y solicitud","official":"Texto del Ministerio de Asuntos Exteriores","where":"¿Dónde solicitar?","intermediary":"Proveedor oficial","allAddr":"Direcciones y dominios oficiales","wizard":"Asistente de solicitud de visado","wizardD":"Responda unas preguntas y obtenga su lista de documentos.","soon":"Próximamente","trip":"Viaje","sila":"En coche por Europa","gates":"Pasos fronterizos","islands":"Visado a la llegada en islas griegas","money":"Pago con tarjeta y divisas","esim":"eSIM y datos móviles","weather":"Alertas meteorológicas y huelgas","health":"Aviso sanitario (CDC)","healthN":"Nivel {n}","safety":"Seguridad y salud","advices":"Consejos oficiales de viaje por país","embassies":"Embajadas","checked":"Última revisión","open":"Abrir","schengen":"Espacio Schengen","eu":"Unión Europea","days":"hasta {n} días","popular":"Países destacados","popularD":"Toque un país: visado, solicitud, embajadas y alertas en una página.","news":"Últimos cambios","countries":"Países","noAdv":"Sin aviso","st":{"vizesiz":"Sin visado","on_izin":"Sin visado, registro previo","evize":"e-Visado","kosullu_evize":"e-Visado condicional","kapida":"Visado a la llegada","vize":"Visado obligatorio","ozel":"Caso especial","serbest_dolasim":"Libre circulación","bilgi_yok":"Sin información oficial","yakinda":"Información pronto"},"cur":"Moneda","sos":"Número de emergencia","ptH":"Según el tipo de pasaporte","ptD":"El color y el tipo del pasaporte turco pueden cambiar la norma de visado.","pt_umuma":"Granate · Ordinario","pt_hususi":"Verde · Especial","pt_hizmet":"Gris · De servicio","pt_diplomatik":"Negro · Diplomático","ptNo":"Sin información oficial","ptCond":"Con condiciones","ptSrc":"Fuente","ptQ":"¿Qué tipo de pasaporte tiene?","ptFree":"Con este pasaporte no necesita visado para una estancia corta","ptFreeD":"Para turismo o visitas cortas, según la exención notificada por el país. Las estancias largas, el trabajo y los estudios requieren visado nacional.","ptAsk":"No encontramos una exención oficial para este tipo de pasaporte. Consulte a la embajada o al consulado antes de viajar.","ptVisa":"No hay exención de visado para este tipo de pasaporte; se aplica la solicitud normal.","photo":"Foto","findC":"Escriba un país","adTag":"Reklam · Publicidad","adD":"VeroTrip es socio de {a}. Si compra a través de este enlace, podemos recibir una comisión; su precio no cambia.","rtFrom":"Mi pasaporte","rtTo":"Destino","rtAny":"Todos los países","rtLoc":"Usar mi ubicación","rtPriv":"Su elección se guarda solo en este dispositivo. Su ubicación se procesa en su dispositivo y no se envía ni a nosotros ni a nadie.","rtGuess":"Estimado según los ajustes del dispositivo; cámbielo si su pasaporte es otro.","rtSame":"Su propio país: no necesita visado.","rtNo":"Aún no tenemos datos verificados de fuente oficial para esta ruta. La página del país tiene la solicitud y las embajadas.","rtStay":"Estancia","rtSum":"Sin visado o entrada fácil con este pasaporte: {n} países","rtAll":"Ver la lista completa","rtMore":"Se añadirán más rutas a medida que se verifiquen.","rtWiz":"Abrir el asistente de visado","rtLocErr":"Ubicación no disponible; elija de la lista.","rtDays":"{n} días","ageOld":"en revisión","rtSum2":"Sin visado o entrada fácil en {m} de {n} rutas verificadas","rtSchN":"{n} países, una regla común","ppH":"Elija su pasaporte y vea cómo entrar en cada país","ppCov":"Verificado con fuentes oficiales para {n} países. Los demás, pronto.","ppQ":"Buscar país","ppAll":"Todos","forTR":"Para ciudadanos turcos","ppNone":"Sin resultados","fyDisc":"Los enlaces de esta página son enlaces de afiliado. VeroTrip puede recibir una comisión por las reservas hechas a través de ellos. La clasificación no se vende. La reserva y el contrato se hacen en la web de la empresa.","fyTag":"Enlace de afiliado","fyAd":"Publicidad","fyCar":"Alquiler de coches","fyCarD":"Compara precios de muchas empresas de alquiler en una sola búsqueda.","back":"Atrás","more":"Menú","close":"Cerrar","withPass":"Con pasaporte de {c}","pickPass":"Elija su pasaporte"},"it":{"country":"Paese","forTr":"Con passaporto turco","forIn":"Cittadini di {c} verso la Türkiye","advice":"Avviso di viaggio USA","lvl":["","Precauzioni normali","Maggiore cautela","Riconsiderare il viaggio","Non viaggiare"],"missions":"Rappresentanze turche","missionsN":"{n} rappresentanze","inTr":"Rappresentanze in Türkiye","visa":"Visto e domanda","official":"Testo del Ministero degli Esteri","where":"Dove presentare la domanda?","intermediary":"Fornitore ufficiale","allAddr":"Indirizzi e domini ufficiali","wizard":"Procedura guidata visto","wizardD":"Rispondi a poche domande e ottieni la tua lista di documenti.","soon":"Presto","trip":"Viaggio","sila":"In auto attraverso l'Europa","gates":"Valichi di frontiera","islands":"Visto all'arrivo nelle isole greche","money":"Pagamenti con carta e valuta","esim":"eSIM e dati mobili","weather":"Allerte meteo e scioperi","health":"Avviso sanitario (CDC)","healthN":"Livello {n}","safety":"Sicurezza e salute","advices":"Avvisi ufficiali di viaggio per paese","embassies":"Ambasciate","checked":"Ultimo controllo","open":"Apri","schengen":"Area Schengen","eu":"Unione europea","days":"fino a {n} giorni","popular":"Paesi in evidenza","popularD":"Tocca un paese: visto, domanda, ambasciate e avvisi in una pagina.","news":"Ultime modifiche","countries":"Paesi","noAdv":"Nessun avviso","st":{"vizesiz":"Senza visto","on_izin":"Senza visto, preregistrazione","evize":"e-Visto","kosullu_evize":"e-Visto condizionato","kapida":"Visto all'arrivo","vize":"Visto richiesto","ozel":"Caso particolare","serbest_dolasim":"Libera circolazione","bilgi_yok":"Nessuna info ufficiale","yakinda":"Info in arrivo"},"cur":"Valuta","sos":"Numero di emergenza","ptH":"Per tipo di passaporto","ptD":"Il colore e il tipo del passaporto turco possono cambiare la regola sul visto.","pt_umuma":"Bordeaux · Ordinario","pt_hususi":"Verde · Speciale","pt_hizmet":"Grigio · Di servizio","pt_diplomatik":"Nero · Diplomatico","ptNo":"Nessuna info ufficiale","ptCond":"Con condizioni","ptSrc":"Fonte","ptQ":"Che tipo di passaporto hai?","ptFree":"Con questo passaporto non serve il visto per soggiorni brevi","ptFreeD":"Per turismo o brevi visite, secondo l'esenzione notificata dal paese. Soggiorni lunghi, lavoro e studio richiedono un visto nazionale.","ptAsk":"Non abbiamo trovato un'esenzione ufficiale per questo tipo di passaporto. Chiedi all'ambasciata o al consolato prima di partire.","ptVisa":"Nessuna esenzione dal visto per questo tipo di passaporto; vale la domanda normale.","photo":"Foto","findC":"Scrivi un paese","adTag":"Reklam · Pubblicità","adD":"VeroTrip è partner di {a}. Se acquisti tramite questo link possiamo ricevere una commissione; il tuo prezzo non cambia.","rtFrom":"Il mio passaporto","rtTo":"Destinazione","rtAny":"Tutti i paesi","rtLoc":"Usa la mia posizione","rtPriv":"La sua scelta viene salvata solo su questo dispositivo. La sua posizione viene elaborata sul dispositivo e non viene inviata a noi né ad altri.","rtGuess":"Stimato dalle impostazioni del dispositivo; cambialo se il passaporto è diverso.","rtSame":"Il tuo paese: nessun visto.","rtNo":"Non abbiamo ancora dati verificati da fonte ufficiale per questa tratta. La pagina del paese indica domanda e ambasciate.","rtStay":"Soggiorno","rtSum":"Senza visto o ingresso facile con questo passaporto: {n} paesi","rtAll":"Vedi l'elenco completo","rtMore":"Altre tratte arriveranno dopo la verifica ufficiale.","rtWiz":"Apri la procedura guidata","rtLocErr":"Posizione non disponibile; scegli dall'elenco.","rtDays":"{n} giorni","ageOld":"in verifica","rtSum2":"Senza visto o ingresso facile su {m} di {n} rotte verificate","rtSchN":"{n} paesi, una regola comune","ppH":"Scegli il passaporto e scopri come entrare in ogni paese","ppCov":"Verificato da fonti ufficiali per {n} paesi. Gli altri paesi in arrivo.","ppQ":"Cerca paese","ppAll":"Tutti","forTR":"Per i cittadini turchi","ppNone":"Nessun risultato","fyDisc":"I link di questa pagina sono link di affiliazione. VeroTrip può ricevere una commissione sulle prenotazioni effettuate tramite essi. La classifica non è in vendita. Prenotazione e contratto avvengono sul sito dell'azienda.","fyTag":"Link di affiliazione","fyAd":"Pubblicità","fyCar":"Noleggio auto","fyCarD":"Confronta i prezzi di molte società di noleggio in un'unica ricerca.","back":"Indietro","more":"Menu","close":"Chiudi","withPass":"Con passaporto di {c}","pickPass":"Scegli il passaporto"},"ru":{"country":"Страна","forTr":"С турецким паспортом","forIn":"Въезд в Турцию для граждан страны: {c}","advice":"Рекомендация США","lvl":["","Обычные меры","Повышенная осторожность","Пересмотрите поездку","Не путешествуйте"],"missions":"Представительства Турции","missionsN":"{n} представительств","inTr":"Представительства в Турции","visa":"Виза и подача","official":"Текст МИД","where":"Куда подавать?","intermediary":"Официальный посредник","allAddr":"Официальные адреса и домены","wizard":"Мастер визовой заявки","wizardD":"Ответьте на несколько вопросов и получите свой список документов.","soon":"Скоро","trip":"Поездка","sila":"На машине по Европе","gates":"Пограничные переходы","islands":"Виза по прибытии на греческие острова","money":"Оплата картой и валюта","esim":"eSIM и мобильный интернет","weather":"Погода и забастовки","health":"Медицинское предупреждение (CDC)","healthN":"Уровень {n}","safety":"Безопасность и здоровье","advices":"Официальные рекомендации по странам","embassies":"Посольства","checked":"Проверено","open":"Открыть","schengen":"Шенгенская зона","eu":"Европейский союз","days":"до {n} дней","popular":"Избранные страны","popularD":"Нажмите на страну: виза, подача, посольства и предупреждения на одной странице.","news":"Последние изменения","countries":"Страны","noAdv":"Нет рекомендации","st":{"vizesiz":"Без визы","on_izin":"Без визы, предрегистрация","evize":"Электронная виза","kosullu_evize":"Э-виза с условиями","kapida":"Виза по прибытии","vize":"Нужна виза","ozel":"Особый случай","serbest_dolasim":"Свободное передвижение","bilgi_yok":"Нет официальных данных","yakinda":"Скоро"},"cur":"Валюта","sos":"Экстренный номер","ptH":"По типу паспорта","ptD":"Цвет и тип турецкого паспорта могут менять визовое правило.","pt_umuma":"Бордовый · Общегражданский","pt_hususi":"Зелёный · Особый","pt_hizmet":"Серый · Служебный","pt_diplomatik":"Чёрный · Дипломатический","ptNo":"Нет официальных данных","ptCond":"Есть условия","ptSrc":"Источник","ptQ":"Какой у вас тип паспорта?","ptFree":"С этим паспортом виза для краткосрочной поездки не нужна","ptFreeD":"Для туризма и коротких визитов, согласно освобождению, о котором сообщила страна. Для долгого пребывания, работы и учёбы нужна национальная виза.","ptAsk":"Мы не нашли официального освобождения для этого типа паспорта. Уточните в посольстве или консульстве до поездки.","ptVisa":"Для этого типа паспорта безвизового режима нет; действует обычная подача.","photo":"Фото","findC":"Введите страну","adTag":"Reklam · Реклама","adD":"VeroTrip — партнёр {a}. При покупке по этой ссылке мы можем получить комиссию; ваша цена не меняется.","rtFrom":"Мой паспорт","rtTo":"Куда еду","rtAny":"Все страны","rtLoc":"Определить по местоположению","rtPriv":"Ваш выбор хранится только на этом устройстве. Ваше местоположение обрабатывается на устройстве и не передаётся ни нам, ни кому-либо ещё.","rtGuess":"Определено по настройкам устройства; измените, если паспорт другой.","rtSame":"Ваша страна: виза не нужна.","rtNo":"Для этого маршрута пока нет данных, проверенных по официальному источнику. На странице страны есть сведения о подаче и посольствах.","rtStay":"Пребывание","rtSum":"Без визы или с упрощённым въездом по этому паспорту: {n} стран","rtAll":"Весь список","rtMore":"Новые маршруты появятся после проверки по официальным источникам.","rtWiz":"Открыть визовый мастер","rtLocErr":"Местоположение недоступно; выберите из списка.","rtDays":"{n} дн.","ageOld":"проверяется","rtSum2":"Без визы или упрощённый въезд: {m} из {n} проверенных направлений","rtSchN":"{n} стран, общие правила","ppH":"Выберите паспорт и узнайте условия въезда в каждую страну","ppCov":"Проверено по официальным источникам для {n} стран. Остальные страны скоро.","ppQ":"Поиск страны","ppAll":"Все","forTR":"Для граждан Турции","ppNone":"Ничего не найдено","fyDisc":"Ссылки на этой странице партнёрские. VeroTrip может получать комиссию за бронирования по ним. Места в списке не продаются. Бронирование и договор оформляются на сайте компании.","fyTag":"Партнёрская ссылка","fyAd":"Реклама","fyCar":"Аренда авто","fyCarD":"Сравнивает цены многих прокатных компаний в одном поиске.","back":"Назад","more":"Меню","close":"Закрыть","withPass":"С паспортом: {c}","pickPass":"Выберите паспорт"},"ar":{"country":"الدولة","forTr":"بجواز السفر التركي","forIn":"مواطنو {c} إلى تركيا","advice":"تحذير السفر الأمريكي","lvl":["","احتياطات عادية","حذر متزايد","أعد النظر في السفر","لا تسافر"],"missions":"البعثات التركية","missionsN":"{n} بعثة","inTr":"بعثاتها في تركيا","visa":"التأشيرة والتقديم","official":"نص وزارة الخارجية","where":"أين يتم التقديم؟","intermediary":"مقدم الخدمة الرسمي","allAddr":"العناوين والنطاقات الرسمية","wizard":"معالج طلب التأشيرة","wizardD":"أجب عن بعض الأسئلة واحصل على قائمة مستنداتك.","soon":"قريبًا","trip":"الرحلة","sila":"بالسيارة عبر أوروبا","gates":"المعابر الحدودية","islands":"تأشيرة عند الوصول في الجزر اليونانية","money":"الدفع بالبطاقة والعملة","esim":"شريحة eSIM والإنترنت","weather":"تنبيهات الطقس والإضرابات","health":"تنبيه صحي (CDC)","healthN":"المستوى {n}","safety":"الأمان والصحة","advices":"نصائح السفر الرسمية حسب الدولة","embassies":"السفارات","checked":"آخر تحقق","open":"فتح","schengen":"منطقة شنغن","eu":"الاتحاد الأوروبي","days":"حتى {n} يومًا","popular":"دول مختارة","popularD":"اضغط على دولة: التأشيرة والتقديم والسفارات والتنبيهات في صفحة واحدة.","news":"آخر التغييرات","countries":"الدول","noAdv":"لا تحذير","st":{"vizesiz":"بدون تأشيرة","on_izin":"بدون تأشيرة، تسجيل مسبق","evize":"تأشيرة إلكترونية","kosullu_evize":"تأشيرة إلكترونية مشروطة","kapida":"تأشيرة عند الوصول","vize":"تأشيرة مطلوبة","ozel":"حالة خاصة","serbest_dolasim":"حرية التنقل","bilgi_yok":"لا توجد معلومات رسمية","yakinda":"المعلومات قريبًا"},"cur":"العملة","sos":"رقم الطوارئ","ptH":"حسب نوع جواز السفر","ptD":"قد يغيّر لون جواز السفر التركي ونوعه قاعدة التأشيرة.","pt_umuma":"خمري · عادي","pt_hususi":"أخضر · خاص","pt_hizmet":"رمادي · خدمة","pt_diplomatik":"أسود · دبلوماسي","ptNo":"لا توجد معلومات رسمية","ptCond":"بشروط","ptSrc":"المصدر","ptQ":"ما نوع جواز سفرك؟","ptFree":"لا حاجة إلى تأشيرة للإقامة القصيرة بهذا الجواز","ptFreeD":"للسياحة أو الزيارات القصيرة، وفق الإعفاء الذي أبلغت عنه الدولة. الإقامة الطويلة والعمل والدراسة تتطلب تأشيرة وطنية.","ptAsk":"لم نجد إعفاءً رسمياً لهذا النوع من الجوازات. اسأل سفارة الدولة أو قنصليتها قبل السفر.","ptVisa":"لا يوجد إعفاء من التأشيرة لهذا النوع من الجوازات؛ يسري التقديم العادي.","photo":"صورة","findC":"اكتب اسم الدولة","adTag":"Reklam · إعلان","adD":"VeroTrip شريك لـ {a}. إذا اشتريت عبر هذا الرابط فقد نحصل على عمولة؛ ولا يتغير السعر الذي تدفعه.","rtFrom":"جواز سفري","rtTo":"وجهتي","rtAny":"كل الدول","rtLoc":"استخدم موقعي","rtPriv":"يُحفظ اختيارك على هذا الجهاز فقط. تتم معالجة موقعك على جهازك ولا يُرسل إلينا ولا إلى أي جهة أخرى.","rtGuess":"قدّرناه من إعدادات جهازك؛ غيّره إذا كان جوازك مختلفاً.","rtSame":"بلدك: لا حاجة إلى تأشيرة.","rtNo":"لا تتوفر لدينا بعد بيانات موثقة من مصدر رسمي لهذا المسار. صفحة الدولة فيها معلومات التقديم والسفارات.","rtStay":"مدة الإقامة","rtSum":"دخول بلا تأشيرة أو ميسّر بهذا الجواز: {n} دولة","rtAll":"عرض القائمة كاملة","rtMore":"ستُضاف مسارات أخرى بعد التحقق منها من مصادر رسمية.","rtWiz":"افتح معالج التأشيرة","rtLocErr":"تعذّر تحديد الموقع؛ اختر من القائمة.","rtDays":"{n} يوماً","ageOld":"قيد التحقق","rtSum2":"دخول بلا تأشيرة أو ميسّر في {m} من {n} وجهات تم التحقق منها","rtSchN":"{n} دولة بقاعدة واحدة","ppH":"اختر جواز سفرك واعرف كيف تدخل كل دولة","ppCov":"تم التحقق من مصادر رسمية لـ {n} دولة. بقية الدول قريبًا.","ppQ":"ابحث عن دولة","ppAll":"الكل","forTR":"للمواطنين الأتراك","ppNone":"لا نتائج","fyDisc":"الروابط في هذه الصفحة روابط تسويق بالعمولة. قد تحصل VeroTrip على عمولة من الحجوزات التي تتم عبرها. الترتيب غير قابل للبيع. يتم الحجز والعقد على موقع الشركة المعنية.","fyTag":"رابط تسويق بالعمولة","fyAd":"إعلان","fyCar":"تأجير السيارات","fyCarD":"يقارن أسعار شركات تأجير كثيرة في بحث واحد.","back":"رجوع","more":"القائمة","close":"إغلاق","withPass":"بجواز سفر {c}","pickPass":"اختر جواز سفرك"},"zh":{"country":"国家","forTr":"持土耳其护照","forIn":"{c}公民前往土耳其","advice":"美国旅行建议","lvl":["","正常防范","提高警惕","重新考虑旅行","请勿前往"],"missions":"土耳其驻外机构","missionsN":"{n} 个机构","inTr":"在土耳其的使领馆","visa":"签证与申请","official":"外交部原文","where":"在哪里申请？","intermediary":"官方服务商","allAddr":"官方地址和域名","wizard":"签证申请向导","wizardD":"回答几个问题，获取您的材料清单。","soon":"即将推出","trip":"旅行","sila":"驾车穿越欧洲","gates":"边境口岸","islands":"希腊岛屿落地签","money":"刷卡与货币","esim":"eSIM 与移动网络","weather":"天气与罢工提醒","health":"健康提示（CDC）","healthN":"{n} 级","safety":"安全与健康","advices":"各国官方旅行建议","embassies":"使领馆","checked":"最后核实","open":"打开","schengen":"申根区","eu":"欧盟","days":"最多 {n} 天","popular":"精选国家","popularD":"点击国家：签证、申请、使领馆和提醒一页呈现。","news":"最新变化","countries":"国家","noAdv":"无建议","st":{"vizesiz":"免签","on_izin":"免签，需预先登记","evize":"电子签证","kosullu_evize":"有条件电子签证","kapida":"落地签","vize":"需要签证","ozel":"特殊情况","serbest_dolasim":"自由流动","bilgi_yok":"无官方信息","yakinda":"信息即将提供"},"cur":"货币","sos":"紧急电话","ptH":"按护照类型","ptD":"土耳其护照的颜色和类型可能改变签证规定。","pt_umuma":"酒红色 · 普通护照","pt_hususi":"绿色 · 特别护照","pt_hizmet":"灰色 · 公务护照","pt_diplomatik":"黑色 · 外交护照","ptNo":"无官方信息","ptCond":"有条件","ptSrc":"来源","ptQ":"您的护照是哪种类型？","ptFree":"持此护照短期停留无需签证","ptFreeD":"适用于旅游或短期访问，依据该国通报的免签规定。长期停留、工作和学习仍需国家签证。","ptAsk":"我们未找到此类护照的官方免签信息。出行前请咨询该国大使馆或领事馆。","ptVisa":"此类护照无免签；适用普通申请流程。","photo":"照片","findC":"输入国家名称","adTag":"Reklam · 广告","adD":"VeroTrip 是 {a} 的合作伙伴。通过此链接购买，我们可能获得佣金；您的价格不变。","rtFrom":"我的护照","rtTo":"目的地","rtAny":"所有国家","rtLoc":"使用我的位置","rtPriv":"您的选择仅保存在此设备上。您的位置在设备上处理，不会发送给我们或任何其他人。","rtGuess":"根据设备设置推测；如护照不同请修改。","rtSame":"您的本国：无需签证。","rtNo":"此路线暂无经官方来源核实的数据。国家页面有申请和使领馆信息。","rtStay":"停留","rtSum":"持此护照免签或便利入境：{n} 个国家","rtAll":"查看完整列表","rtMore":"更多路线经官方来源核实后陆续添加。","rtWiz":"打开签证向导","rtLocErr":"无法获取位置；请从列表选择。","rtDays":"{n} 天","ageOld":"正在核实","rtSum2":"已核实的 {n} 条路线中，{m} 条免签或便利入境","rtSchN":"{n} 个国家，统一规则","ppH":"选择您的护照，查看各国入境方式","ppCov":"已根据官方来源核实 {n} 个国家，其他国家即将提供。","ppQ":"搜索国家","ppAll":"全部","forTR":"土耳其公民适用","ppNone":"无结果","fyDisc":"本页链接为联盟推广链接。通过这些链接完成的预订，VeroTrip 可能获得佣金。排序不出售。预订和合同在相关公司网站上完成。","fyTag":"联盟链接","fyAd":"广告","fyCar":"租车","fyCarD":"一次搜索比较多家租车公司的价格。","back":"返回","more":"菜单","close":"关闭","withPass":"持 {c} 护照","pickPass":"选择您的护照"},"ja":{"country":"国","forTr":"トルコのパスポートで","forIn":"{c}国民のトルコ入国","advice":"米国の渡航勧告","lvl":["","通常の注意","注意を強化","渡航の再検討","渡航中止"],"missions":"トルコの在外公館","missionsN":"{n} 公館","inTr":"トルコ国内の公館","visa":"ビザと申請","official":"外務省の原文","where":"申請先は？","intermediary":"公式代行機関","allAddr":"公式アドレスとドメイン","wizard":"ビザ申請ウィザード","wizardD":"いくつかの質問に答えて、書類リストを確認しましょう。","soon":"近日公開","trip":"旅行","sila":"車でヨーロッパへ","gates":"国境検問所","islands":"ギリシャの島での到着ビザ","money":"カード払いと通貨","esim":"eSIMとモバイル通信","weather":"気象・ストライキ警報","health":"健康情報（CDC）","healthN":"レベル {n}","safety":"安全と健康","advices":"各国の公式渡航情報","embassies":"大使館","checked":"最終確認","open":"開く","schengen":"シェンゲン圏","eu":"欧州連合","days":"最大 {n} 日","popular":"注目の国","popularD":"国をタップ：ビザ、申請、公館、注意情報を1ページで。","news":"最新の変更","countries":"国","noAdv":"勧告なし","st":{"vizesiz":"ビザ不要","on_izin":"ビザ不要・事前登録","evize":"電子ビザ","kosullu_evize":"条件付き電子ビザ","kapida":"到着ビザ","vize":"ビザ必要","ozel":"特別なケース","serbest_dolasim":"移動の自由","bilgi_yok":"公式情報なし","yakinda":"情報準備中"},"cur":"通貨","sos":"緊急番号","ptH":"旅券の種類別","ptD":"トルコ旅券の色と種類によってビザの規則が変わることがあります。","pt_umuma":"えんじ · 一般旅券","pt_hususi":"緑 · 特別旅券","pt_hizmet":"灰 · 公用旅券","pt_diplomatik":"黒 · 外交旅券","ptNo":"公式情報なし","ptCond":"条件あり","ptSrc":"出典","ptQ":"旅券の種類は？","ptFree":"この旅券なら短期滞在にビザは不要です","ptFreeD":"観光や短期訪問の場合、相手国が通知した免除に基づきます。長期滞在、就労、留学には国のビザが必要です。","ptAsk":"この旅券の種類について公式の免除情報は見つかりませんでした。出発前に大使館か領事館に確認してください。","ptVisa":"この旅券の種類にはビザ免除がありません。通常の申請が必要です。","photo":"写真","findC":"国名を入力","adTag":"Reklam · 広告","adD":"VeroTrip は {a} のパートナーです。このリンクから購入すると当サイトに手数料が入る場合がありますが、価格は変わりません。","rtFrom":"私のパスポート","rtTo":"行き先","rtAny":"すべての国","rtLoc":"現在地を使う","rtPriv":"選択内容はこの端末にのみ保存されます。位置情報は端末内で処理され、当社や第三者に送信されることはありません。","rtGuess":"端末の設定から推定しました。パスポートが異なる場合は変更してください。","rtSame":"ご自身の国：ビザは不要です。","rtNo":"このルートについて公式情報で確認したデータはまだありません。国のページに申請先と在外公館があります。","rtStay":"滞在","rtSum":"このパスポートでビザなし・簡単に入国できる国：{n}","rtAll":"全リストを見る","rtMore":"ほかのルートも公式情報で確認しだい追加します。","rtWiz":"ビザ申請ウィザードを開く","rtLocErr":"位置情報を取得できません。リストから選んでください。","rtDays":"{n} 日","ageOld":"確認中","rtSum2":"確認済み {n} ルート中 {m} ルートでビザなし・簡単入国","rtSchN":"{n} か国、共通ルール","ppH":"パスポートを選ぶと、各国への入国条件がわかります","ppCov":"{n} か国を公式情報で確認済み。その他の国は準備中です。","ppQ":"国を検索","ppAll":"すべて","forTR":"トルコ国民向け","ppNone":"該当なし","fyDisc":"このページのリンクはアフィリエイトリンクです。これらのリンク経由の予約により VeroTrip が手数料を受け取る場合があります。掲載順位は販売していません。予約と契約は各社のサイトで行われます。","fyTag":"アフィリエイトリンク","fyAd":"広告","fyCar":"レンタカー","fyCarD":"多数のレンタカー会社の料金を一度に比較します。","back":"戻る","more":"メニュー","close":"閉じる","withPass":"{c} のパスポートで","pickPass":"パスポートを選択"}};
const uu = k => ((ULKEUI[L]||{})[k] ?? ULKEUI.en[k]);
const fmt = (s, o) => String(s).replace(/\{(\w)\}/g, (_, k) => o[k] ?? "");
let _dn = {};
const cName = iso => { try { _dn[L] = _dn[L] || new Intl.DisplayNames([L], {type:"region"}); const n = _dn[L].of(iso); if (n && n !== iso) return n; } catch(e) {} const o = ULKE.ulkeler[iso]||{}; return (L==="tr" ? o.ad : o.en) || o.en || o.ad || iso; };
const fotoP = iso => (location.protocol==="file:"?"":"/")+"foto/"+iso.toLowerCase();
const PPC = {umuma:"bordo", hususi:"yesil", hizmet:"gri", diplomatik:"siyah"};
const ppSrc = k => { const s = ((ULKE.pt||{}).kaynaklar||{})[k]; return s ? '<a class="src" href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(uu("ptSrc"))+'</a>' : ''; };
// Pasaport türüne göre durum: umuma = Dışişleri listesi (vt), diğerleri = içerik thread'inin pasaport-turleri.json'u (pt).
const ppSt = (o, t) => t==="umuma" ? (o.vt ? [o.vt[0], "mfa", null] : null) : ((o.pt||{})[t] || null);
function viewPassports(o){
  if (!o.vt || !ULKE.pt) return "";
  const ab = (ULKE.pt.kaynaklar||{}).ab, mfa = (ULKE.pt.kaynaklar||{}).mfa;
  return '<div class="ppt"><h3>'+esc(uu("ptH"))+'</h3><p class="muted">'+esc(uu("ptD"))+'</p><ul class="pplist">'+Object.keys(PPC).map(t=>{ const r = ppSt(o, t);
    return '<li><i class="pp '+PPC[t]+'"></i><span class="pn">'+esc(uu("pt_"+t))+'</span>'+(r?stPill(r[0]):'<span class="st plan">'+esc(uu("ptNo"))+'</span>')+(r&&r[2]?'<small>'+esc(L==="tr"?r[2]:uu("ptCond"))+' '+ppSrc(r[1])+'</small>':'')+'</li>'; }).join("")+'</ul>'+
    '<p class="src2">'+esc(uu("ptSrc"))+': '+(mfa?'<a href="'+esc(mfa.url)+'" target="_blank" rel="noopener">'+esc(L==="tr"?"T.C. Dışişleri Bakanlığı":"MFA Türkiye")+'</a>':'')+(ab?' · <a href="'+esc(ab.url)+'" target="_blank" rel="noopener">'+esc(L==="tr"?"AB Resmî Gazetesi":"Official Journal of the EU")+' '+esc(dmy(ab.tarih))+'</a>':'')+' · '+esc(uu("checked"))+' '+esc(dmy(ULKE.pt.son_kontrol))+'</p></div>';
}
const flag = (iso, cls) => '<img class="flag'+(cls?' '+cls:'')+'" src="'+(location.protocol==="file:"?"":"/")+'bayrak/'+iso.toLowerCase()+'.svg" alt="" loading="lazy" width="40" height="30">';
const ST_CLS = {serbest_dolasim:"ok", bilgi_yok:"plan", yakinda:"plan", vizesiz:"ok", on_izin:"info", evize:"info", kosullu_evize:"info", kapida:"info", vize:"warn", ozel:"plan"};
const stPill = d => d ? '<span class="st '+(ST_CLS[d]||"plan")+'">'+esc((uu("st")||{})[d]||d)+'</span>' : "";
const dmy = t => t ? t.split("-").reverse().join(".") : "";
// Tazelik etiketi: gün farkı tarayıcıda; eşik Veri Güncelleme envanterindeki esik_gun (günlük 3, haftalık 14, aylık 45).
function age(t, e){ if (!t) return ""; const d = Math.max(0, Math.floor((Date.now() - new Date(t+"T00:00:00")) / 864e5)); let rel;
  try { rel = new Intl.RelativeTimeFormat(L==="zh"?"zh-CN":L, {numeric:"auto"}).format(-d, "day"); } catch(_) { rel = dmy(t); }
  const old = d > (e||45); return ' <span class="age'+(old?' old':'')+'" title="'+esc(dmy(t))+'">'+esc(rel)+(old?' · '+esc(uu("ageOld")):'')+'</span>'; }
const ulkeLink = iso => "#ulke-" + iso.toLowerCase();
// Ortaklık kutusu: "Reklam" etiketi en üstte, açıklama, düz bağlantı; görsel yok (Ticaret + Hukuk şartı)
const adBox = a => '<aside class="vt-ad" aria-label="'+esc(uu("adTag"))+'"><span class="vt-ad-tag">'+esc(uu("adTag"))+'</span><p class="vt-ad-d">'+esc(fmt(uu("adD"),{a:a.ad}))+'</p><a class="vt-ad-go" href="'+esc(a.url)+'" target="_blank" rel="sponsored nofollow noopener">'+esc((a.cta||{})[L]||(a.cta||{}).en||a.ad)+'</a></aside>';
// ===== Nereden, nereye (Tuna): pasaport + varış ülkesi seçici. Seçim yalnızca bu cihazda (localStorage "vt-rota").
// Veri: Türk pasaportu -> tüm ülkeler (ULKE.vt), tüm pasaportlar -> Türkiye (ULKE.vg), diğer hedefler İçerik'in veri/rotalar/<dosya>.json'u (tıklanınca yüklenir).
const VPATH = location.protocol==="file:" ? "veri/" : "/veri/";
const RT = {files:{}};
const rtGet = u => RT.files[u] || (RT.files[u] = fetch(VPATH+u).then(r=>r.ok?r.json():null).catch(()=>null));
let RS = {}; try { RS = JSON.parse(localStorage.getItem("vt-rota")||"{}") || {}; } catch(e) {}
const rtSave = () => { try { localStorage.setItem("vt-rota", JSON.stringify({from:RS.from||"", to:RS.to||""})); } catch(e) {} };
const HERO_ARC = '<svg class="harc" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="harc-g" x1="0" x2="1"><stop offset="0" stop-color="#5fa3e0" stop-opacity="0"/><stop offset=".25" stop-color="#5fa3e0"/><stop offset=".8" stop-color="#e0773a"/><stop offset="1" stop-color="#e0773a" stop-opacity="0"/></linearGradient></defs><path class="harc-dots" d="M-20 240 C 300 20, 900 20, 1220 240"/><path class="harc-line" pathLength="1" d="M-20 240 C 300 20, 900 20, 1220 240"/></svg>';
function rtOpts(sel, any){ const ks = ["TR"].concat(Object.keys(ULKE.ulkeler).filter(i=>i!=="TR")).sort((a,b)=>cName(a).localeCompare(cName(b), L));
  return (any?'<option value="">'+esc(uu("rtAny"))+'</option>':'')+ks.map(i=>'<option value="'+i+'"'+(i===sel?' selected':'')+'>'+esc(cName(i))+'</option>').join(""); }
function viewRoute(){
  if (RS.from===undefined || RS.from===null) RS.from = rtGuess();
  const f = RS.from || "", t = RS.to || "";
  return '<div class="rt" id="rt"><div class="rtbar">'+
    '<label class="rtc"><span class="rtl">'+esc(uu("rtFrom"))+'</span><span class="rtsel">'+(f?flag(f):'<span class="flag"></span>')+'<select id="rtfrom">'+(f?'':'<option value=""></option>')+rtOpts(f)+'</select></span></label>'+
    '<span class="rtarrow" aria-hidden="true">'+ico("arrow")+'</span>'+
    '<label class="rtc"><span class="rtl">'+esc(uu("rtTo"))+'</span><span class="rtsel">'+(t?flag(t):'<span class="flag any">'+ico("ulkeler")+'</span>')+'<select id="rtto">'+rtOpts(t, true)+'</select></span></label></div>'+
    '<div class="rtmeta">'+(RS.guess&&!RS.touched?'<span class="rtguess">'+esc(uu("rtGuess"))+'</span>':'')+(navigator.geolocation?'<button type="button" id="rtloc" class="rtloc">'+ico("pin")+'<span>'+esc(uu("rtLoc"))+'</span></button>':'')+'</div>'+
    '<div id="rtres" class="rtres" aria-live="polite"></div><p class="rtpriv">'+esc(uu("rtPriv"))+'</p></div>';
}
// İlk ziyaret: cihazın dil bölgesi, sonra saat dilimi (izin istemeden). Konum yalnızca düğmeyle ve yalnızca cihazda ülkeye çevrilir.
function rtGuess(){
  for (const l of (navigator.languages||[navigator.language||""])){ const m = /-([A-Z]{2})$/i.exec(l||""); if (m && ULKE.ulkeler[m[1].toUpperCase()]){ RS.guess = 1; return m[1].toUpperCase(); } }
  rtGet("tz.json").then(z=>{ let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch(e) {}
    const c = z && z.tz[tz]; if (c && ULKE.ulkeler[c] && !RS.touched && !RS.from){ RS.from = c; RS.guess = 1; rtRefresh(); } });
  return L==="tr" ? "TR" : "";
}
function rtRefresh(){ const el = document.getElementById("rt"); if (!el) return; el.outerHTML = viewRoute(); pathLinks(); rtShow(); }
// Pasaport merkezli veri (İçerik): /veri/pasaport/<ISO>.json, yalnız seçilen pasaport yüklenir.
// Not yalnız sayfanın dilinde varsa gösterilir; başka dile düşülmez (İçerik çevirileri not_i18n ile gelecek).
const nL = x => (x && ((x.not_i18n||{})[L] || (x.not||{})[L])) || null;
async function ppGet(f){ if (!f) return null; const [ix, j] = await Promise.all([rtGet("pasaport/index.json"), rtGet("pasaport/"+f+".json")]); return j && j.hedefler ? {ix:ix||{}, j} : null; }
const mfaAd = () => L==="tr" ? "T.C. Dışişleri Bakanlığı" : "Ministry of Foreign Affairs of Türkiye";
const ppStay = v => !v ? null : typeof v==="object" ? (v.gun ? fmt(uu("rtDays"),{n:v.gun}) : null) : /^\d+\s*gün$/i.test(v) ? fmt(uu("rtDays"),{n:parseInt(v,10)}) : /^\d+$/.test(v) ? fmt(uu("rtDays"),{n:v}) : /^\d+\/\d+$/.test(v) ? v.replace("/"," / ") : (L==="tr" ? v : null);
function pvSrc(ix, k){ if (k==="turk-vatandaslari") return [mfaAd(),"https://www.mfa.gov.tr/turk-vatandaslarinin-tabi-oldugu-vize-uygulamalari.tr.mfa"];
  const a = ((ix.kaynaklar||{})[k]||[])[0]; return a ? [a.ad, a.url] : ["",""]; }
const PP = {st:"", q:""};
function viewPass(){
  const f = RS.from || "";
  return '<section class="ppan" id="ppan"><h2>'+esc(uu("ppH"))+'</h2><div class="rtsel pphsel">'+(f?flag(f):'<span class="flag any">'+ico("ulkeler")+'</span>')+
    '<select id="ppfrom" aria-label="'+esc(uu("rtFrom"))+'"><option value="">'+esc(uu("rtFrom"))+'</option>'+rtOpts(f).replace(/<option value="">[^<]*<\/option>/,"")+'</select></div><div id="ppres" aria-live="polite"></div></section>';
}
async function ppShow(){
  const box = document.getElementById("ppres"); if (!box) return; const f = RS.from;
  if (!f){ box.innerHTML = ""; return; }
  const pr = await ppGet(f); if (RS.from!==f) return;
  if (!pr){ box.innerHTML = '<p class="rtnote">'+esc(uu("rtNo"))+'</p>'; return; }
  const H = pr.j.hedefler, ks = Object.keys(H).filter(k=>k!==f), c = {};
  ks.forEach(k=>{ const d = H[k].durum; c[d] = (c[d]||0)+1; });
  const easy = ks.filter(k=>["vizesiz","serbest_dolasim","on_izin","evize","kapida"].includes(H[k].durum)).length;
  const srcs = [...new Set(ks.map(k=>H[k].kaynak))].map(k=>pvSrc(pr.ix,k)).filter(x=>x[1]);
  const q = PP.q.toLocaleLowerCase(L), list = ks.filter(k=>(!PP.st || H[k].durum===PP.st) && (!q || cName(k).toLocaleLowerCase(L).includes(q))).sort((a,b)=>cName(a).localeCompare(cName(b), L));
  box.innerHTML = '<div class="rtcard"><div class="rthead">'+flag(f)+'<div><small>'+esc(uu("rtFrom"))+'</small><b>'+esc(cName(f))+'</b></div></div>'+
    '<p class="rtsum">'+esc(fmt(uu("rtSum2"),{n:ks.length, m:easy}))+'</p>'+
    '<div class="ppchips" role="group"><button type="button" data-pst=""'+(PP.st?'':' aria-pressed="true"')+'>'+esc(uu("ppAll"))+' <b>'+ks.length+'</b></button>'+
      Object.keys(c).sort((a,b)=>c[b]-c[a]).map(d=>'<button type="button" data-pst="'+d+'"'+(PP.st===d?' aria-pressed="true"':'')+'>'+stPill(d)+' <b>'+c[d]+'</b></button>').join("")+'</div>'+
    '<input id="ppq" type="search" class="ppq" placeholder="'+esc(uu("ppQ"))+'" value="'+esc(PP.q)+'" autocomplete="off">'+
    '<ul class="pplist">'+(list.length?list.map(k=>{ const x = H[k], st = ppStay(x.sure);
      return '<li><a href="'+ulkeLink(k)+'">'+flag(k)+'<span class="rtn"><b>'+esc(cName(k))+'</b>'+(st?'<small>'+esc(uu("rtStay"))+': '+esc(st)+'</small>':'')+'</span>'+stPill(x.durum)+'</a></li>'; }).join(""):'<li class="ppnone">'+esc(uu("ppNone"))+'</li>')+'</ul>'+
    '<p class="rtnote">'+esc(fmt(uu("ppCov"),{n:ks.length}))+'</p>'+
    '<p class="rtsrc">'+srcs.map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener">'+esc(x[0])+'</a>').join(" · ")+' · '+esc(uu("checked"))+' '+esc(dmy(pr.j.son_kontrol))+age(pr.j.son_kontrol, 45)+'</p></div>';
  pathLinks();
  if (PP.focus){ const i = document.getElementById("ppq"); if (i){ i.focus(); i.setSelectionRange(i.value.length, i.value.length); } PP.focus = 0; }
}
view.addEventListener("change", e=>{ if (e.target.id!=="ppfrom") return; RS.from = e.target.value; RS.touched = 1; RS.guess = 0; rtSave(); PP.st = ""; PP.q = "";
  view.innerHTML = viewSection("pasaport"); pathLinks(); ppShow(); });
view.addEventListener("click", e=>{ const b = e.target.closest && e.target.closest("[data-pst]"); if (!b) return; PP.st = b.dataset.pst; ppShow(); });
view.addEventListener("input", e=>{ if (e.target.id!=="ppq") return; PP.q = e.target.value; PP.focus = 1; ppShow(); });
async function rtStatus(f, t){
  if (f===t) return {same:1};
  const o = ULKE.ulkeler[t] || {}, of = ULKE.ulkeler[f] || {};
  if (f==="TR" && o.vt) return {d:o.vt[0], stay:ppStay(o.vt[1]), txt:L==="tr"?o.vt[2]:null, src:[mfaAd(),"https://www.mfa.gov.tr/turk-vatandaslarinin-tabi-oldugu-vize-uygulamalari.tr.mfa"], date:ULKE.son_kontrol, e:3};
  if (t==="TR" && of.vg) return {d:of.vg[0], stay:of.vg[1]?fmt(uu("rtDays"),{n:of.vg[1]}):null, txt:L==="en"?of.vg[2]:null, src:[mfaAd(),"https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa"], date:ULKE.son_kontrol, e:14};
  const pr = await ppGet(f), ph = pr && pr.j.hedefler[t];
  if (ph) return {d:ph.durum, stay:ppStay(ph.sure), txt:nL(ph), src:pvSrc(pr.ix, ph.kaynak), date:pr.j.son_kontrol, e:ph.kaynak==="turk-vatandaslari"?3:45};
  const idx = await rtGet("rotalar/index.json"), fn = idx && idx.hedefler && idx.hedefler[t];
  if (!fn) return null;
  const j = await rtGet("rotalar/"+fn+".json"), p = j && j.pasaportlar && j.pasaportlar[f];
  if (!p) return null;
  const k = (j.kaynaklar||[])[0] || {};
  return {d:p.durum, stay:p.sure?(/^\d+$/.test(p.sure)?fmt(uu("rtDays"),{n:p.sure}):/^\d+\/\d+$/.test(p.sure)?p.sure.replace("/"," / "):(L==="tr"?p.sure:null)):null, txt:nL(p), note:j.not_genel?(j.not_genel[L]||null):null, src:[k.ad||"", k.url||""], date:j.son_kontrol, e:45};
}
// Öne çıkan ülke rozetleri seçilen pasaporta göre; verisi olmayan rotada nötr "Bilgi yakında".
const dPill = (d, i) => '<span class="st '+(d?(ST_CLS[d]||"plan"):"plan dwait")+'" data-dp="'+i+'">'+esc(d?((uu("st")||{})[d]||d):"…")+'</span>';
async function rtDests(){
  const els = [...document.querySelectorAll("[data-dp]")], f = RS.from || (L==="tr" ? "TR" : ""); if (!els.length) return;
  await Promise.all(els.map(async el=>{ const i = el.dataset.dp; let d = "yakinda";
    if (f){ const r = await rtStatus(f, i); if (r) d = r.same ? "vizesiz" : r.d; }
    if ((RS.from || (L==="tr" ? "TR" : "")) === f && el.isConnected) el.outerHTML = dPill(d, i); }));
}
// Ana sayfa arka planı: gidilecek ülkenin, yoksa pasaport/konum tahmini ülkesinin fotoğrafı. Seçimden sonra, 480 px WebP (~40 KB), bulanık + koyu örtü.
// Arka plan: gidilecek ülkenin fotoğrafı; hedef seçilmediyse pasaport ülkesininki. Fotoğrafı olmayan ülkede o ülkenin bayrak renklerinden yumuşak bir zemin.
const FLC = {};
async function flagCols(iso){
  if (FLC[iso]) return FLC[iso];
  try { const t = await (await fetch((location.protocol==="file:"?"":"/")+"bayrak/"+iso.toLowerCase()+".svg")).text();
    const hx = c => c.length===4 ? "#"+c[1]+c[1]+c[2]+c[2]+c[3]+c[3] : c.toLowerCase();
    const lum = c => { const n = parseInt(c.slice(1),16); return (0.3*(n>>16)+0.59*((n>>8)&255)+0.11*(n&255))/255; };
    let cs = [...new Set((t.match(/fill="(#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)"/g)||[]).map(m=>hx(m.slice(6,-1))))];
    const renk = cs.filter(c=>lum(c)<.86 && lum(c)>.04); if (renk.length) cs = renk;
    return FLC[iso] = cs.slice(0,3);
  } catch(e){ return FLC[iso] = []; }
}
function heroBg(){
  const el = document.getElementById("hbg"), cap = document.getElementById("hcap"), hero = el && el.parentNode; if (!el) return;
  const iso = RS.to || RS.from, u = iso && (ULKE.ulkeler[iso] || ((ULKE.ftek||{})[iso] ? {ft: ULKE.ftek[iso]} : (iso==='TR' ? {} : null)));
  const off = () => { hero.classList.remove("ph"); el.classList.remove("on","fl"); cap.innerHTML = ""; el.style.backgroundImage = ""; };
  if (!u){ off(); el.dataset.iso = ""; return; }
  if (el.dataset.iso === iso) return; el.dataset.iso = iso;
  if (!u.ft){
    flagCols(iso).then(cs => { if (el.dataset.iso!==iso) return; if (!cs.length){ off(); return; }
      const [a, b2 = a, c = b2] = cs; cap.innerHTML = "";
      el.style.backgroundImage = "radial-gradient(70% 90% at 88% 12%,"+a+" 0,transparent 70%),radial-gradient(70% 90% at 12% 88%,"+c+" 0,transparent 70%),linear-gradient(135deg,"+a+","+b2+" 55%,"+c+")";
      el.classList.add("on","fl"); hero.classList.add("ph"); });
    return;
  }
  const src = fotoP(iso)+(innerWidth*(devicePixelRatio||1) > 1100 ? "-1600.webp" : "-800.webp"), ft = u.ft, im = new Image();
  im.onload = ()=>{ if (el.dataset.iso!==iso) return; el.classList.remove("fl"); el.style.backgroundImage = 'url("'+src+'")'; el.classList.add("on"); hero.classList.add("ph");
    cap.innerHTML = esc(ft[0])+' · '+esc(uu("photo"))+': '+(ft[4]?'<a href="'+esc(ft[4])+'" target="_blank" rel="noopener">'+esc(ft[1])+'</a>':esc(ft[1]))+', '+(ft[3]?'<a href="'+esc(ft[3])+'" target="_blank" rel="noopener">'+esc(ft[2])+'</a>':esc(ft[2])); };
  im.src = src;
}
async function rtShow(){
  rtDests(); heroBg();
  const box = document.getElementById("rtres"); if (!box) return;
  const f = RS.from, t = RS.to; if (!f){ box.innerHTML = ""; return; }
  if (t){
    const r = await rtStatus(f, t); if (RS.from!==f || RS.to!==t) return;
    let h = '<div class="rtcard"><div class="rtroute">'+flag(f)+'<i></i>'+flag(t)+'</div>';
    if (r && r.same) h += '<p class="rtbig">'+stPill("vizesiz")+'</p><p>'+esc(uu("rtSame"))+'</p>';
    else if (r) h += '<p class="rtbig">'+stPill(r.d)+(r.stay?'<span class="rtstay">'+esc(uu("rtStay"))+': <b>'+esc(r.stay)+'</b></span>':'')+'</p>'+(r.txt?'<blockquote>'+esc(r.txt)+'</blockquote>':'')+(r.note?'<p class="rtnote">'+esc(r.note)+'</p>':'')+
      '<p class="rtsrc">'+(r.src[1]?'<a href="'+esc(r.src[1])+'" target="_blank" rel="noopener">'+esc(r.src[0]||uu("ptSrc"))+'</a> · ':'')+esc(uu("checked"))+' '+esc(dmy(r.date))+age(r.date, r.e)+'</p>';
    else h += '<p>'+esc(uu("rtNo"))+'</p>';
    h += '<div class="rtact"><a class="lrow" href="'+(t==="TR"?"#vize-giris":ulkeLink(t))+'"><span>'+esc(cName(t))+'</span>'+ico("arrow","arrow")+'</a>'+(f==="TR"&&SHZ&&SHZ.sonuclar[t]&&r&&r.d!=="vizesiz"?'<a class="lrow" href="#sihirbaz-'+t.toLowerCase()+'"><span>'+esc(uu("rtWiz"))+'</span>'+ico("arrow","arrow")+'</a>':'')+'</div></div>';
    box.innerHTML = h; pathLinks(); return;
  }
  // Yalnızca pasaport: Türk pasaportu için tüm ülkeler özeti; diğerleri için elimizdeki doğrulanmış hedefler.
  if (f==="TR"){
    const all = Object.keys(ULKE.ulkeler).filter(i=>ULKE.ulkeler[i].vt), c = {};
    all.forEach(i=>{ const d = ULKE.ulkeler[i].vt[0]; c[d] = (c[d]||0)+1; });
    const easy = all.filter(i=>["vizesiz","on_izin","evize","kapida"].includes(ULKE.ulkeler[i].vt[0])).length;
    const free = all.filter(i=>ULKE.ulkeler[i].vt[0]==="vizesiz").sort((a,b)=>cName(a).localeCompare(cName(b), L));
    box.innerHTML = '<div class="rtcard"><p class="rtsum">'+esc(fmt(uu("rtSum"),{n:easy}))+'</p><div class="rtcounts">'+["vizesiz","on_izin","evize","kapida","kosullu_evize","vize"].filter(d=>c[d]).map(d=>'<span>'+stPill(d)+'<b>'+c[d]+'</b></span>').join("")+'</div>'+
      '<div class="rtflags">'+free.slice(0,14).map(i=>'<a href="'+ulkeLink(i)+'" title="'+esc(cName(i))+'">'+flag(i)+'</a>').join("")+'</div><div class="rtact"><a class="lrow" href="#vize"><span>'+esc(uu("rtAll"))+'</span>'+ico("arrow","arrow")+'</a></div></div>';
    pathLinks(); return;
  }
  const idx = await rtGet("rotalar/index.json"); if (RS.from!==f || RS.to) return;
  const dests = ["TR"].concat([...new Set(Object.entries((idx&&idx.hedefler)||{}).filter(([k,v])=>k!=="TR").map(([k,v])=>v==="schengen"?"schengen":k))]);
  const rows = await Promise.all(dests.map(async d=>{ const iso = d==="schengen" ? "GR" : d; const r = await rtStatus(f, iso);
    const nm = d==="schengen" ? uu("schengen") : cName(d), fl = flag(d==="schengen" ? "EU" : d);
    if (!r) return null; const st = r.same ? "vizesiz" : r.d;
    const sub = [d==="schengen" ? fmt(uu("rtSchN"),{n:(idx.schengen||[]).length||29}) : "", r.stay ? uu("rtStay")+": "+r.stay : "", r.same ? uu("rtSame") : (d==="TR" && L!=="en" ? "" : (r.txt||""))].filter(Boolean).join(" · ");
    return {st, h:'<li><a href="'+(d==="schengen"?"#ulkeler":ulkeLink(iso))+'">'+fl+'<span class="rtn"><b>'+esc(nm)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>'+stPill(st)+'</a></li>'}; }));
  if (RS.from!==f || RS.to) return;
  const ok = rows.filter(Boolean), c = {}; ok.forEach(x=>{ c[x.st] = (c[x.st]||0)+1; });
  const easy = ok.filter(x=>["vizesiz","serbest_dolasim","on_izin","evize","kapida"].includes(x.st)).length;
  box.innerHTML = '<div class="rtcard"><div class="rthead">'+flag(f)+'<div><small>'+esc(uu("rtFrom"))+'</small><b>'+esc(cName(f))+'</b></div></div>'+
    '<p class="rtsum">'+esc(fmt(uu("rtSum2"),{n:ok.length, m:easy}))+'</p><div class="rtcounts">'+Object.keys(c).map(d=>'<span>'+stPill(d)+'<b>'+c[d]+'</b></span>').join("")+'</div>'+
    '<ul class="rtlist">'+ok.slice(0,4).map(x=>x.h).join("")+'</ul><div class="rtact"><a class="lrow" href="#pasaport"><span>'+esc(uu("rtAll"))+'</span>'+ico("arrow","arrow")+'</a></div></div>'; pathLinks();
}
view.addEventListener("change", e=>{ const id = e.target.id; if (id!=="rtfrom" && id!=="rtto") return;
  RS[id==="rtfrom"?"from":"to"] = e.target.value; RS.touched = 1; RS.guess = 0; rtSave();
  const sel = e.target.closest(".rtsel"), fl = sel && sel.firstElementChild; if (fl) fl.outerHTML = e.target.value ? flag(e.target.value) : '<span class="flag any">'+ico("ulkeler")+'</span>';
  const g = document.querySelector(".rtguess"); if (g) g.remove(); rtShow(); });
view.addEventListener("click", e=>{ const b = e.target.closest && e.target.closest("#rtloc"); if (!b) return;
  b.disabled = true; navigator.geolocation.getCurrentPosition(async pos=>{ const z = await rtGet("tz.json"); b.disabled = false; if (!z) return;
    const la = pos.coords.latitude, lo = pos.coords.longitude; let best = null, bd = 1e9;
    z.pts.forEach(p=>{ const dx = (p[1]-lo)*Math.cos(la*Math.PI/180), dy = p[0]-la, dd = dx*dx+dy*dy; if (dd<bd){ bd = dd; best = p[2]; } });
    if (best && ULKE.ulkeler[best]){ RS.from = best; RS.guess = 1; RS.touched = 0; rtSave(); rtRefresh(); } },
  ()=>{ b.disabled = false; const s = b.querySelector("span"); if (s) s.textContent = uu("rtLocErr"); }, {maximumAge:600000, timeout:10000, enableHighAccuracy:false}); });
function viewCountry(iso){
  const o = ULKE.ulkeler[iso]; if (!o) return viewHome();
  const nm = cName(iso), tags = [o.sch?uu("schengen"):null, o.eu?uu("eu"):null].filter(Boolean);
  const ft = o.ft, back = '<button type="button" class="back" id="goback" data-up="ulkeler">'+ico("back")+esc(uu("back"))+'</button>';
  let h = '<section class="chero'+(ft?' has-ph':'')+'">'+(ft?'<figure class="cph">'+back+'<img src="'+fotoP(iso)+'-1600.webp" srcset="'+fotoP(iso)+'-800.webp 800w, '+fotoP(iso)+'-1600.webp 1600w" sizes="100vw" alt="'+esc(ft[0])+'" fetchpriority="high" decoding="async"><figcaption>'+esc(ft[0])+' · '+esc(uu("photo"))+': <a href="'+esc(ft[4])+'" target="_blank" rel="noopener">'+esc(ft[1])+'</a>, <a href="'+esc(ft[3])+'" target="_blank" rel="noopener">'+esc(ft[2])+'</a></figcaption></figure>':'<div class="cnav">'+back+'</div>')+'<div class="ctop">'+flag(iso,"big")+'<div><div class="eyebrow">'+esc(uu("country"))+(tags.length?' · '+tags.map(esc).join(" · "):'')+'</div><h1'+(()=>{ const w = Math.max(...nm.split(/\s+/).map(x=>x.length)); return w>15?' class="xl"':w>10||nm.length>22?' class="lg"':''; })()+'>'+esc(nm)+'</h1></div></div>';
  // Özet kartları: iki yönlü vize, resmi tavsiye, temsilcilik
  const k = [];
  // Seçili pasaporta göre (vt-rota.from); Türk pasaportu varsayılmaz.
  const pf = RS.from || "";
  if (pf==="TR" && o.vt) k.push('<a class="kpi" href="#vize"><span class="kl">'+esc(uu("forTr"))+'</span>'+stPill(o.vt[0])+(o.vt[1]?'<span class="ks">'+esc(o.vt[1])+'</span>':'')+'</a>');
  else if (pf && pf!==iso){ k.push('<a class="kpi" id="kpipp" href="#pasaport"><span class="kl">'+esc(fmt(uu("withPass"),{c:cName(pf)}))+'</span><span class="st plan dwait">…</span></a>');
    setTimeout(async ()=>{ const r = await rtStatus(pf, iso), el = document.getElementById("kpipp"); if (!el) return;
      el.innerHTML = '<span class="kl">'+esc(fmt(uu("withPass"),{c:cName(pf)}))+'</span>'+stPill(r ? r.d : "yakinda")+(r&&r.stay?'<span class="ks">'+esc(r.stay)+'</span>':''); }, 0); }
  else if (!pf) k.push('<a class="kpi" href="#pasaport"><span class="kl">'+esc(uu("rtFrom"))+'</span><span class="st plan">'+esc(uu("pickPass"))+'</span></a>');
  if (o.vg) k.push('<a class="kpi" href="#vize-giris"><span class="kl">'+esc(fmt(uu("forIn"),{c:nm}))+'</span>'+stPill(o.vg[0])+(o.vg[1]?'<span class="ks">'+esc(fmt(uu("days"),{n:o.vg[1]}))+'</span>':'')+'</a>');
  if (o.tv) k.push('<a class="kpi" href="#tavsiye"><span class="kl">'+esc(uu("advice"))+'</span><span class="st '+(["","ok","info","warn","risk"][o.tv[0]]||"plan")+'">'+esc(o.tv[0]+" · "+(uu("lvl")[o.tv[0]]||""))+'</span><span class="ks">'+esc(dmy(o.tv[1]))+'</span></a>');
  if (o.tk) k.push('<a class="kpi" href="#konsolosluk"><span class="kl">'+esc(uu("missions"))+'</span><b>'+o.tk.length+'</b><span class="ks">'+esc(o.tk.slice(0,2).map(tkAd).join(", "))+'</span></a>');
  const ek = o.ek || {}, facts = [ek.para?[uu("cur"), ek.para]:null, ek.acil?[uu("sos"), ek.acil]:null].filter(Boolean);
  h += '<div class="kpis">'+k.join("")+'</div>'+(facts.length?'<div class="facts">'+facts.map(f=>'<span><small>'+esc(f[0])+'</small><b>'+esc(f[1])+'</b></span>').join("")+(ek.kaynak?ek.kaynak.map(x=>'<a class="src" href="'+esc(x[1])+'" target="_blank" rel="noopener" title="'+esc(x[0])+'">'+esc(uu("checked"))+' '+esc(dmy(ek.son_kontrol))+'</a>').slice(0,1).join(""):'')+'</div>':'')+'</section>';
  // Vize ve başvuru
  let v = '';
  if (o.vt && L==="tr" && pf==="TR") v += '<blockquote class="quote">'+esc(o.vt[2])+'<cite>'+esc(uu("official"))+'</cite></blockquote>';
  else if (o.vg && L!=="tr") v += '<blockquote class="quote">'+esc(o.vg[2])+'<cite>'+esc(uu("official"))+'</cite></blockquote>';
  v += viewPassports(o);
  if (o.ada) v += '<a class="lrow" href="#vize"><span>'+esc(uu("islands"))+'</span>'+ico("arrow","arrow")+'</a>';
  if (o.bv) v += '<div class="where"><h3>'+esc(uu("where"))+'</h3><p>'+esc(L==="tr" ? o.bv.nereye : (o.bv.en || o.bv.nereye))+'</p>'+(o.bv.araci?'<p class="muted">'+esc(uu("intermediary"))+': <b>'+esc(o.bv.araci)+'</b></p>':'')+'<a class="lrow" href="#basvuru-'+iso.toLowerCase()+'"><span>'+esc(uu("allAddr"))+'</span>'+ico("arrow","arrow")+'</a></div>';
  if (SHZ && SHZ.sonuclar[iso]) v += '<a class="wiz live" href="#sihirbaz-'+iso.toLowerCase()+'"><div><b>'+esc(uu("wizard"))+'</b><p>'+esc(uu("wizardD"))+'</p></div><span class="go">'+esc(uu("open"))+ico("arrow","arrow")+'</span></a>';
  h += '<section class="cblock"><h2>'+esc(uu("visa"))+'</h2>'+v+'</section>';
  // Temsilcilikler
  let e = '';
  if (o.tk) e += '<div class="ecol"><h3>'+esc(uu("missions"))+'</h3><ul class="mlist">'+o.tk.map(x=>'<li><a href="'+esc(x[2])+'" target="_blank" rel="noopener">'+esc(tkAd(x))+'</a></li>').join("")+'</ul></div>';
  if (o.yk) e += '<div class="ecol"><h3>'+esc(uu("inTr"))+'</h3><ul class="mlist">'+[...new Set(o.yk.map(x=>x[1]))].map(c=>'<li>'+esc(c)+'</li>').join("")+'</ul><a class="lrow" href="#konsolosluk-turkiyede"><span>'+esc(uu("embassies"))+'</span>'+ico("arrow","arrow")+'</a></div>';
  if (e) h += '<section class="cblock"><h2>'+esc(uu("embassies"))+'</h2><div class="ecols">'+e+'</div></section>';
  // Yolculuk, güvenlik
  const t = [];
  if (o.sila) t.push(["#kara-yolu", uu("sila"), "yol"]);
  if (o.kapi) t.push(["#kara-yolu-kapilar", uu("gates"), "yol"]);
  if (o.eu) t.push(["#pratik", uu("money"), "planlama"]);
  t.push(["#esim", uu("esim"), "planlama"]);
  t.push(["#hava", uu("weather"), "uyarilar"]);
  t.push(["#tavsiye", uu("advices"), "uyarilar"]);
  if (o.sg) t.push(["#saglik", uu("health")+" · "+fmt(uu("healthN"),{n:Math.max(...o.sg.map(x=>x[0]))}), "uyarilar"]);
  h += '<section class="cblock"><h2>'+esc(uu("trip"))+' · '+esc(uu("safety"))+'</h2><div class="tiles">'+t.filter(x=>Object.keys(MODULES).some(m=>x[0]==="#"+m||x[0].indexOf("#"+m+"-")===0)).map(x=>'<a class="tile" href="'+x[0]+'">'+ico(x[2])+'<span>'+esc(x[1])+'</span>'+ico("arrow","arrow")+'</a>').join("")+'</div></section>';
  h += '<p class="checked">'+esc(uu("checked"))+': '+esc(dmy(ULKE.son_kontrol))+age(ULKE.son_kontrol, 14)+'</p>';
  // Reklam en altta, resmi bilgiden ayrı (Ticaret kuralı)
  const cads = (ULKE.ort||[]).filter(a=>((a.yer||{}).ulke||[]).some(x=>x==="*"||x===iso));
  if (cads.length) h += '<section class="adsep">'+cads.map(adBox).join("")+'</section>';
  return h;
}
function viewPopular(){
  const ls = (YAPI.populer||[]).filter(i=>ULKE.ulkeler[i]);
  return '<section><div class="shead"><h2>'+esc(uu("popular"))+'</h2><p>'+esc(uu("popularD"))+'</p></div><div class="dests">'+ls.map(i=>{ const o = ULKE.ulkeler[i], f0 = RS.from || (L==="tr" ? "TR" : ""), d = f0==="TR" ? (o.vt||[])[0] : "";
    return '<a class="dest'+(o.ft?' ph':'')+'" href="'+ulkeLink(i)+'">'+(o.ft?'<span class="dimg"><img src="'+fotoP(i)+'-480.webp" srcset="'+fotoP(i)+'-480.webp 480w, '+fotoP(i)+'-800.webp 800w" sizes="(max-width:640px) 140px, 180px" alt="" loading="lazy" decoding="async" width="480" height="320">'+flag(i)+'</span>':flag(i))+'<b>'+esc(cName(i))+'</b>'+dPill(d, i)+'</a>'; }).join("")+'</div></section>';
}
function viewNews(){
  const g = YAPI.guncel||[]; if (!g.length) return "";
  return '<section><div class="shead"><h2>'+esc(uu("news"))+'</h2></div><ul class="news">'+g.map(n=>'<li><a href="'+n.href+'"><time>'+esc(dmy(n.t))+'</time><span>'+esc(yT(n.ad))+'</span>'+ico("arrow","arrow")+'</a></li>').join("")+'</ul></section>';
}
// Arama: ülke adları (11 dil + Türkçe resmi ad + İngilizce ad) en üstte.
function countryHits(q){
  const w = norm(q).trim(); if (w.length < 2) return [];
  return Object.keys(ULKE.ulkeler).map(i=>{ const o = ULKE.ulkeler[i]; const ns = [cName(i), o.ad, o.en].filter(Boolean).map(norm);
    const sc = ns.some(n=>n===w) ? 3 : ns.some(n=>n.startsWith(w)) ? 2 : ns.some(n=>n.includes(w)) ? 1 : 0; return {i, sc}; })
    .filter(x=>x.sc).sort((a,b)=>b.sc-a.sc || cName(a.i).localeCompare(cName(b.i), L)).slice(0,4);
}
// ===== Vize başvuru sihirbazı (#sihirbaz, #sihirbaz-gr): soruları ve evrakı içerik thread'inin sihirbaz/kurallar.json dosyasından alır. =====
const SHZ = {
 "_not": "Sihirbaz verisi. evrak[].kosul: cevap eşleşmesi (anahtarlar AND, liste içi OR, null herkes). Tüm Schengen ülkeleri için ortak liste; ülkeye özel kısım sonuclar[ISO]. Metin dilleri: diller[]. sonuclar[].nereye yalnız Türkçe.",
 "son_kontrol": "2026-11-29",
 "kapsam": {
  "tr": "Schengen kısa süreli (C) vizesi, Türkiye'den başvuru",
  "en": "Schengen short-stay (C) visa, applying from Türkiye",
  "ar": "تأشيرة شنغن قصيرة الإقامة (C)، التقديم من تركيا",
  "de": "Schengen-Visum für kurzfristige Aufenthalte (C), Antrag aus der Türkei",
  "es": "Visado Schengen de estancia corta (C), solicitud desde Türkiye",
  "fr": "Visa Schengen de court séjour (C), demande depuis la Türkiye",
  "it": "Visto Schengen per soggiorni di breve durata (C), domanda dalla Türkiye",
  "ja": "シェンゲン短期滞在（C）ビザ、トルコからの申請",
  "nl": "Schengenvisum voor kort verblijf (C), aanvraag vanuit Türkiye",
  "ru": "Краткосрочная шенгенская виза (C), подача из Турции",
  "zh": "申根短期（C类）签证，在土耳其申请"
 },
 "kaynaklar": {
  "hl": [
   "AB Komisyonu Uygulama Kararı C(2021) 5156, Türkiye için uyumlaştırılmış belge listesi (Çekya Dışişleri Bakanlığı yayını)",
   "https://mzv.gov.cz/public/3a/8a/d/6110001_3490348__4835381_2943202_Turecko_EN.pdf"
  ],
  "form": [
   "Çekya Dışişleri, Schengen vize başvuru formu (Vize Kodu md. 10, 11, 19)",
   "https://mzv.gov.cz/jnp/en/information_for_aliens/visa_form/index.html"
  ],
  "pas": [
   "Çekya Dışişleri, pasaport şartları (Vize Kodu md. 12)",
   "https://mzv.gov.cz/jnp/en/information_for_aliens/supporting_documents_overview/passport.html"
  ],
  "foto": [
   "Çekya Dışişleri, fotoğraf şartları (Vize Kodu md. 13)",
   "https://mzv.gov.cz/jnp/en/information_for_aliens/supporting_documents_overview/photo.html"
  ],
  "sig": [
   "Çekya Dışişleri, seyahat sağlık sigortası (Vize Kodu md. 15)",
   "https://mzv.gov.cz/jnp/en/information_for_aliens/supporting_documents_overview/travel_medical_insurance.html"
  ],
  "ucret": [
   "Çekya Dışişleri, vize ücretleri (Vize Kodu md. 16)",
   "https://mzv.gov.cz/jnp/en/information_for_aliens/visa_fee_schedule/index.html"
  ],
  "konak": [
   "Çekya Dışişleri, konaklama belgesi (Vize Kodu md. 14)",
   "https://mzv.gov.cz/jnp/en/information_for_aliens/supporting_documents_overview/accommodation.html"
  ],
  "turizm": [
   "Çekya Dışişleri, 90 güne kadar turistik vize: başvuru süresi ve inceleme süresi",
   "https://mzv.gov.cz/jnp/en/information_for_aliens/short_stay_visa/visa_for_a_stay_up_to_90_days_for_the.html"
  ],
  "k90": [
   "Çekya Dışişleri, 90/180 kuralı (Vize Kodu md. 25)",
   "https://mzv.gov.cz/jnp/en/information_for_aliens/short_stay_visa/x90_180_rule/index.html"
  ]
 },
 "sorular": [
  {
   "id": "vatandaslik",
   "soru": {
    "tr": "Hangi ülkenin vatandaşısınız?",
    "en": "What is your nationality?",
    "ar": "ما جنسيتك؟",
    "de": "Welche Staatsangehörigkeit haben Sie?",
    "es": "¿Cuál es su nacionalidad?",
    "fr": "Quelle est votre nationalité ?",
    "it": "Qual è la sua cittadinanza?",
    "ja": "国籍はどちらですか？",
    "nl": "Wat is uw nationaliteit?",
    "ru": "Какое у вас гражданство?",
    "zh": "您的国籍是？"
   },
   "secenekler": [
    {
     "id": "TR",
     "ad": {
      "tr": "Türkiye Cumhuriyeti",
      "en": "Türkiye",
      "ar": "تركيا",
      "de": "Türkei",
      "es": "Türkiye",
      "fr": "Türkiye",
      "it": "Türkiye",
      "ja": "トルコ",
      "nl": "Türkiye",
      "ru": "Турция",
      "zh": "土耳其"
     }
    },
    {
     "id": "diger",
     "ad": {
      "tr": "Başka bir ülke (Türkiye'de oturuyorum)",
      "en": "Another country (I live in Türkiye)",
      "ar": "بلد آخر (أقيم في تركيا)",
      "de": "Anderes Land (ich lebe in der Türkei)",
      "es": "Otro país (resido en Türkiye)",
      "fr": "Autre pays (je réside en Türkiye)",
      "it": "Altro paese (vivo in Türkiye)",
      "ja": "その他の国（トルコ在住）",
      "nl": "Ander land (ik woon in Türkiye)",
      "ru": "Другая страна (живу в Турции)",
      "zh": "其他国家（我居住在土耳其）"
     }
    }
   ]
  },
  {
   "id": "ulke",
   "soru": {
    "tr": "Hangi ülkeye gideceksiniz? (Ana varış ülkesi; birden fazla ülkeye eşit süre gidecekseniz ilk giriş ülkesi)",
    "en": "Which country are you travelling to? (Main destination)",
    "ar": "إلى أي بلد ستسافر؟ (الوجهة الرئيسية)",
    "de": "In welches Land reisen Sie? (Hauptreiseziel)",
    "es": "¿A qué país viaja? (destino principal)",
    "fr": "Dans quel pays vous rendez-vous ? (destination principale)",
    "it": "In quale paese si reca? (destinazione principale)",
    "ja": "どの国へ行きますか？（主な目的地）",
    "nl": "Naar welk land reist u? (hoofdbestemming)",
    "ru": "В какую страну вы едете? (основная цель поездки)",
    "zh": "您要去哪个国家？（主要目的地）"
   },
   "kaynak_dosya": "basvuru/ulkeler.json"
  },
  {
   "id": "amac",
   "soru": {
    "tr": "Yolculuğunuzun amacı ne?",
    "en": "What is the purpose of your trip?",
    "ar": "ما الغرض من رحلتك؟",
    "de": "Was ist der Zweck Ihrer Reise?",
    "es": "¿Cuál es el motivo del viaje?",
    "fr": "Quel est le but de votre voyage ?",
    "it": "Qual è lo scopo del viaggio?",
    "ja": "旅行の目的は何ですか？",
    "nl": "Wat is het doel van uw reis?",
    "ru": "Какова цель поездки?",
    "zh": "您的旅行目的是什么？"
   },
   "secenekler": [
    {
     "id": "turizm",
     "ad": {
      "tr": "Turizm",
      "en": "Tourism",
      "ar": "سياحة",
      "de": "Tourismus",
      "es": "Turismo",
      "fr": "Tourisme",
      "it": "Turismo",
      "ja": "観光",
      "nl": "Toerisme",
      "ru": "Туризм",
      "zh": "旅游"
     }
    },
    {
     "id": "aile",
     "ad": {
      "tr": "Aile ya da arkadaş ziyareti",
      "en": "Visiting family or friends",
      "ar": "زيارة عائلة أو أصدقاء",
      "de": "Besuch von Familie oder Freunden",
      "es": "Visita a familiares o amigos",
      "fr": "Visite à la famille ou à des amis",
      "it": "Visita a familiari o amici",
      "ja": "家族・友人訪問",
      "nl": "Bezoek aan familie of vrienden",
      "ru": "Посещение родственников или друзей",
      "zh": "探亲访友"
     }
    },
    {
     "id": "is",
     "ad": {
      "tr": "İş",
      "en": "Business",
      "ar": "عمل",
      "de": "Geschäftsreise",
      "es": "Negocios",
      "fr": "Affaires",
      "it": "Affari",
      "ja": "商用",
      "nl": "Zakelijk",
      "ru": "Деловая поездка",
      "zh": "商务"
     }
    },
    {
     "id": "kultur",
     "ad": {
      "tr": "Kültürel etkinlik ya da konferans",
      "en": "Cultural event or conference",
      "ar": "فعالية ثقافية أو مؤتمر",
      "de": "Kulturveranstaltung oder Konferenz",
      "es": "Evento cultural o conferencia",
      "fr": "Événement culturel ou conférence",
      "it": "Evento culturale o conferenza",
      "ja": "文化イベント・会議",
      "nl": "Cultureel evenement of conferentie",
      "ru": "Культурное мероприятие или конференция",
      "zh": "文化活动或会议"
     }
    },
    {
     "id": "spor",
     "ad": {
      "tr": "Spor etkinliği",
      "en": "Sporting event",
      "ar": "فعالية رياضية",
      "de": "Sportveranstaltung",
      "es": "Evento deportivo",
      "fr": "Événement sportif",
      "it": "Evento sportivo",
      "ja": "スポーツイベント",
      "nl": "Sportevenement",
      "ru": "Спортивное мероприятие",
      "zh": "体育赛事"
     }
    },
    {
     "id": "egitim",
     "ad": {
      "tr": "AB eğitim, öğretim ya da araştırma programı",
      "en": "EU education, training or research programme",
      "ar": "برنامج تعليم أو تدريب أو بحث تابع للاتحاد الأوروبي",
      "de": "EU-Bildungs-, Ausbildungs- oder Forschungsprogramm",
      "es": "Programa de educación, formación o investigación de la UE",
      "fr": "Programme d'éducation, de formation ou de recherche de l'UE",
      "it": "Programma UE di istruzione, formazione o ricerca",
      "ja": "EUの教育・研修・研究プログラム",
      "nl": "EU-programma voor onderwijs, opleiding of onderzoek",
      "ru": "Образовательная, учебная или исследовательская программа ЕС",
      "zh": "欧盟教育、培训或研究项目"
     }
    },
    {
     "id": "tedavi",
     "ad": {
      "tr": "Tedavi",
      "en": "Medical treatment",
      "ar": "علاج طبي",
      "de": "Medizinische Behandlung",
      "es": "Tratamiento médico",
      "fr": "Traitement médical",
      "it": "Cure mediche",
      "ja": "治療",
      "nl": "Medische behandeling",
      "ru": "Лечение",
      "zh": "就医"
     }
    }
   ]
  },
  {
   "id": "meslek",
   "soru": {
    "tr": "Şu anki durumunuz?",
    "en": "What is your current situation?",
    "ar": "ما وضعك الحالي؟",
    "de": "Was ist Ihre derzeitige Situation?",
    "es": "¿Cuál es su situación actual?",
    "fr": "Quelle est votre situation actuelle ?",
    "it": "Qual è la sua situazione attuale?",
    "ja": "現在の状況は？",
    "nl": "Wat is uw huidige situatie?",
    "ru": "Какая у вас сейчас ситуация?",
    "zh": "您目前的情况是？"
   },
   "secenekler": [
    {
     "id": "calisan",
     "ad": {
      "tr": "Çalışan (maaşlı)",
      "en": "Employee",
      "ar": "موظف",
      "de": "Angestellt",
      "es": "Empleado",
      "fr": "Salarié",
      "it": "Dipendente",
      "ja": "会社員",
      "nl": "Werknemer",
      "ru": "Работаю по найму",
      "zh": "在职员工"
     }
    },
    {
     "id": "sirket",
     "ad": {
      "tr": "Şirket sahibi",
      "en": "Company owner",
      "ar": "صاحب شركة",
      "de": "Firmeninhaber",
      "es": "Propietario de empresa",
      "fr": "Chef d'entreprise",
      "it": "Titolare d'impresa",
      "ja": "会社経営者",
      "nl": "Bedrijfseigenaar",
      "ru": "Владелец компании",
      "zh": "企业主"
     }
    },
    {
     "id": "ciftci",
     "ad": {
      "tr": "Çiftçi",
      "en": "Farmer",
      "ar": "مزارع",
      "de": "Landwirt",
      "es": "Agricultor",
      "fr": "Agriculteur",
      "it": "Agricoltore",
      "ja": "農業従事者",
      "nl": "Boer",
      "ru": "Фермер",
      "zh": "农民"
     }
    },
    {
     "id": "ogrenci",
     "ad": {
      "tr": "Öğrenci",
      "en": "Student",
      "ar": "طالب",
      "de": "Schüler oder Student",
      "es": "Estudiante",
      "fr": "Élève ou étudiant",
      "it": "Studente",
      "ja": "学生",
      "nl": "Scholier of student",
      "ru": "Учащийся или студент",
      "zh": "学生"
     }
    },
    {
     "id": "tir",
     "ad": {
      "tr": "TIR şoförü",
      "en": "Truck driver",
      "ar": "سائق شاحنة",
      "de": "Lkw-Fahrer",
      "es": "Conductor de camión",
      "fr": "Chauffeur routier",
      "it": "Autista di camion",
      "ja": "トラック運転手",
      "nl": "Vrachtwagenchauffeur",
      "ru": "Водитель грузовика",
      "zh": "卡车司机"
     }
    },
    {
     "id": "emekli",
     "ad": {
      "tr": "Emekli",
      "en": "Pensioner",
      "ar": "متقاعد",
      "de": "Rentner",
      "es": "Jubilado",
      "fr": "Retraité",
      "it": "Pensionato",
      "ja": "年金受給者",
      "nl": "Gepensioneerd",
      "ru": "Пенсионер",
      "zh": "退休人员"
     }
    },
    {
     "id": "diger",
     "ad": {
      "tr": "Diğer",
      "en": "Other",
      "ar": "غير ذلك",
      "de": "Sonstiges",
      "es": "Otro",
      "fr": "Autre",
      "it": "Altro",
      "ja": "その他",
      "nl": "Anders",
      "ru": "Другое",
      "zh": "其他"
     }
    }
   ]
  },
  {
   "id": "cocuk",
   "soru": {
    "tr": "Başvuran 18 yaşından küçük ve yalnız ya da tek ebeveyniyle mi seyahat ediyor?",
    "en": "Is the applicant under 18 and travelling alone or with only one parent?",
    "ar": "هل مقدم الطلب دون 18 عامًا ويسافر وحده أو مع أحد الوالدين فقط؟",
    "de": "Ist die antragstellende Person unter 18 und reist allein oder nur mit einem Elternteil?",
    "es": "¿El solicitante es menor de 18 años y viaja solo o con un solo progenitor?",
    "fr": "Le demandeur a-t-il moins de 18 ans et voyage-t-il seul ou avec un seul parent ?",
    "it": "Il richiedente ha meno di 18 anni e viaggia da solo o con un solo genitore?",
    "ja": "申請者は18歳未満で、一人または片方の親とだけ旅行しますか？",
    "nl": "Is de aanvrager jonger dan 18 en reist hij of zij alleen of met maar één ouder?",
    "ru": "Заявителю меньше 18 лет и он едет один или только с одним из родителей?",
    "zh": "申请人是否未满 18 岁并独自或仅与一位父母同行？"
   },
   "secenekler": [
    {
     "id": "hayir",
     "ad": {
      "tr": "Hayır",
      "en": "No",
      "ar": "لا",
      "de": "Nein",
      "es": "No",
      "fr": "Non",
      "it": "No",
      "ja": "いいえ",
      "nl": "Nee",
      "ru": "Нет",
      "zh": "否"
     }
    },
    {
     "id": "evet",
     "ad": {
      "tr": "Evet",
      "en": "Yes",
      "ar": "نعم",
      "de": "Ja",
      "es": "Sí",
      "fr": "Oui",
      "it": "Sì",
      "ja": "はい",
      "nl": "Ja",
      "ru": "Да",
      "zh": "是"
     }
    }
   ]
  },
  {
   "id": "sure",
   "soru": {
    "tr": "Ne kadar kalacaksınız?",
    "en": "How long will you stay?",
    "ar": "كم ستبقى؟",
    "de": "Wie lange bleiben Sie?",
    "es": "¿Cuánto tiempo se quedará?",
    "fr": "Combien de temps resterez-vous ?",
    "it": "Quanto tempo resterà?",
    "ja": "滞在期間はどのくらいですか？",
    "nl": "Hoe lang blijft u?",
    "ru": "Как долго вы пробудете?",
    "zh": "您将停留多久？"
   },
   "secenekler": [
    {
     "id": "kisa",
     "ad": {
      "tr": "180 gün içinde en fazla 90 gün",
      "en": "Up to 90 days within 180 days",
      "ar": "حتى 90 يومًا خلال 180 يومًا",
      "de": "Bis zu 90 Tage innerhalb von 180 Tagen",
      "es": "Hasta 90 días en 180 días",
      "fr": "Jusqu'à 90 jours sur 180 jours",
      "it": "Fino a 90 giorni su 180",
      "ja": "180日間で最大90日",
      "nl": "Tot 90 dagen binnen 180 dagen",
      "ru": "До 90 дней в течение 180 дней",
      "zh": "180 天内最多 90 天"
     }
    },
    {
     "id": "uzun",
     "ad": {
      "tr": "Daha uzun",
      "en": "Longer",
      "ar": "أطول",
      "de": "Länger",
      "es": "Más tiempo",
      "fr": "Plus longtemps",
      "it": "Più a lungo",
      "ja": "それ以上",
      "nl": "Langer",
      "ru": "Дольше",
      "zh": "更长"
     }
    }
   ]
  }
 ],
 "gruplar": {
  "temel": {
   "tr": "Her başvuru için zorunlu",
   "en": "Required for every application",
   "ar": "مطلوب لكل طلب",
   "de": "Für jeden Antrag erforderlich",
   "es": "Obligatorio en toda solicitud",
   "fr": "Obligatoire pour toute demande",
   "it": "Obbligatorio per ogni domanda",
   "ja": "すべての申請で必須",
   "nl": "Verplicht voor elke aanvraag",
   "ru": "Обязательно для каждого заявления",
   "zh": "所有申请必备"
  },
  "genel": {
   "tr": "Türkiye'deki tüm başvuranlar için",
   "en": "For all applicants in Türkiye",
   "ar": "لجميع المتقدمين في تركيا",
   "de": "Für alle Antragsteller in der Türkei",
   "es": "Para todos los solicitantes en Türkiye",
   "fr": "Pour tous les demandeurs en Türkiye",
   "it": "Per tutti i richiedenti in Türkiye",
   "ja": "トルコでのすべての申請者",
   "nl": "Voor alle aanvragers in Türkiye",
   "ru": "Для всех заявителей в Турции",
   "zh": "在土耳其的所有申请人"
  },
  "meslek": {
   "tr": "Durumunuza göre",
   "en": "Depending on your situation",
   "ar": "بحسب وضعك",
   "de": "Je nach Ihrer Situation",
   "es": "Según su situación",
   "fr": "Selon votre situation",
   "it": "In base alla sua situazione",
   "ja": "あなたの状況に応じて",
   "nl": "Afhankelijk van uw situatie",
   "ru": "В зависимости от вашей ситуации",
   "zh": "视您的情况而定"
  },
  "ozel": {
   "tr": "Size özel",
   "en": "Specific to you",
   "ar": "خاص بك",
   "de": "Speziell für Sie",
   "es": "Específico para usted",
   "fr": "Propre à votre cas",
   "it": "Specifico per lei",
   "ja": "あなた専用",
   "nl": "Specifiek voor u",
   "ru": "Именно для вас",
   "zh": "仅适用于您"
  },
  "amac": {
   "tr": "Yolculuk amacınıza göre",
   "en": "Depending on the purpose of your trip",
   "ar": "بحسب الغرض من الرحلة",
   "de": "Je nach Reisezweck",
   "es": "Según el motivo del viaje",
   "fr": "Selon le but du voyage",
   "it": "In base allo scopo del viaggio",
   "ja": "旅行目的に応じて",
   "nl": "Afhankelijk van het reisdoel",
   "ru": "В зависимости от цели поездки",
   "zh": "视旅行目的而定"
  }
 },
 "evrak": [
  {
   "id": "form",
   "grup": "temel",
   "kosul": null,
   "kaynak": "form",
   "ad": {
    "tr": "Eksiksiz ve okunaklı doldurulmuş, imzalı Schengen vize başvuru formu. 15 yaşından küçükler için formu ebeveyn imzalar.",
    "en": "Fully and legibly completed, signed Schengen visa application form. Parents sign for children under 15.",
    "ar": "استمارة طلب تأشيرة شنغن مكتملة ومقروءة وموقعة. يوقع الوالدان عن الأطفال دون 15 عامًا.",
    "de": "Vollständig und leserlich ausgefülltes, unterschriebenes Schengen-Visumantragsformular. Für Kinder unter 15 unterschreiben die Eltern.",
    "es": "Formulario de solicitud de visado Schengen cumplimentado de forma completa y legible, y firmado. Los padres firman por los menores de 15 años.",
    "fr": "Formulaire de demande de visa Schengen rempli de façon complète et lisible, et signé. Les parents signent pour les enfants de moins de 15 ans.",
    "it": "Modulo di domanda di visto Schengen compilato in modo completo e leggibile, e firmato. Per i minori di 15 anni firmano i genitori.",
    "ja": "漏れなく読みやすく記入し署名したシェンゲンビザ申請書。15歳未満の子どもは親が署名します。",
    "nl": "Volledig en leesbaar ingevuld en ondertekend Schengenvisumaanvraagformulier. Ouders tekenen voor kinderen jonger dan 15.",
    "ru": "Полностью и разборчиво заполненная и подписанная анкета на шенгенскую визу. За детей младше 15 лет подписывают родители.",
    "zh": "完整、清晰填写并签名的申根签证申请表。未满 15 岁的儿童由父母签名。"
   }
  },
  {
   "id": "pasaport",
   "grup": "temel",
   "kosul": null,
   "kaynak": "pas",
   "ad": {
    "tr": "Son 10 yıl içinde verilmiş, Schengen bölgesinden planlanan çıkıştan sonra en az 3 ay geçerli ve en az 2 boş sayfası olan pasaport.",
    "en": "Passport issued within the last 10 years, valid at least 3 months after your planned departure from the Schengen area, with at least 2 blank pages.",
    "ar": "جواز سفر صادر خلال السنوات العشر الأخيرة، صالح 3 أشهر على الأقل بعد موعد المغادرة المخطط من منطقة شنغن، وفيه صفحتان فارغتان على الأقل.",
    "de": "Reisepass, in den letzten 10 Jahren ausgestellt, mindestens 3 Monate über die geplante Ausreise aus dem Schengen-Raum hinaus gültig, mit mindestens 2 leeren Seiten.",
    "es": "Pasaporte expedido en los últimos 10 años, válido al menos 3 meses después de la salida prevista del espacio Schengen, con al menos 2 páginas en blanco.",
    "fr": "Passeport délivré il y a moins de 10 ans, valable au moins 3 mois après la date prévue de sortie de l'espace Schengen, avec au moins 2 pages vierges.",
    "it": "Passaporto rilasciato negli ultimi 10 anni, valido almeno 3 mesi dopo l'uscita prevista dall'area Schengen, con almeno 2 pagine libere.",
    "ja": "過去10年以内に発行され、シェンゲン圏からの出国予定日後も3か月以上有効で、空白ページが2ページ以上あるパスポート。",
    "nl": "Paspoort, afgegeven in de laatste 10 jaar, nog minstens 3 maanden geldig na het geplande vertrek uit het Schengengebied, met minstens 2 lege pagina's.",
    "ru": "Паспорт, выданный не более 10 лет назад, действительный не менее 3 месяцев после планируемого выезда из Шенгенской зоны, с не менее чем 2 чистыми страницами.",
    "zh": "护照须在过去 10 年内签发，在计划离开申根区后至少仍有 3 个月有效期，并至少有 2 页空白页。"
   }
  },
  {
   "id": "foto",
   "grup": "temel",
   "kosul": null,
   "kaynak": "foto",
   "ad": {
    "tr": "Güncel görünümünüzü yansıtan, tam karşıdan çekilmiş 35 x 45 mm fotoğraf; güneş gözlüğü olmadan, dinî ya da sağlık nedeni dışında başı açık.",
    "en": "Recent 35 x 45 mm full-face photo; no sunglasses, no head cover except for religious or health reasons.",
    "ar": "صورة حديثة من الأمام بمقاس 35 × 45 ملم؛ بلا نظارات شمسية وبلا غطاء رأس إلا لأسباب دينية أو صحية.",
    "de": "Aktuelles Foto 35 x 45 mm in Frontalansicht; ohne Sonnenbrille, ohne Kopfbedeckung außer aus religiösen oder gesundheitlichen Gründen.",
    "es": "Fotografía reciente de frente de 35 x 45 mm; sin gafas de sol y sin cubrirse la cabeza salvo por motivos religiosos o de salud.",
    "fr": "Photo récente de face, 35 x 45 mm ; sans lunettes de soleil, sans couvre-chef sauf pour raison religieuse ou médicale.",
    "it": "Foto recente frontale 35 x 45 mm; senza occhiali da sole e senza copricapo, salvo motivi religiosi o di salute.",
    "ja": "最近撮影した正面向きの35×45 mmの写真。サングラス不可、宗教上・健康上の理由を除き帽子等不可。",
    "nl": "Recente pasfoto 35 x 45 mm en face; zonder zonnebril, zonder hoofddeksel behalve om religieuze of medische redenen.",
    "ru": "Свежая фотография 35 x 45 мм анфас; без солнцезащитных очков, без головного убора, кроме случаев по религиозным или медицинским причинам.",
    "zh": "近期正面照片，35 x 45 毫米；不戴墨镜，除宗教或健康原因外不戴头饰。"
   }
  },
  {
   "id": "sigorta",
   "grup": "temel",
   "kosul": null,
   "kaynak": "sig",
   "ad": {
    "tr": "Tüm Schengen bölgesinde ve kalışın tamamında geçerli, en az 30.000 € teminatlı seyahat sağlık sigortası; acil tedaviyi, hastane bakımını ve tıbbi nedenle ülkeye dönüşü kapsamalı.",
    "en": "Travel medical insurance valid in the whole Schengen area for the entire stay, with cover of at least EUR 30,000, including urgent care, emergency hospital care and repatriation for medical reasons.",
    "ar": "تأمين صحي للسفر صالح في كامل منطقة شنغن طوال مدة الإقامة، بتغطية لا تقل عن 30,000 يورو، يشمل العلاج العاجل والاستشفاء الطارئ والإعادة إلى الوطن لأسباب طبية.",
    "de": "Reisekrankenversicherung für den gesamten Schengen-Raum und den ganzen Aufenthalt, Deckung mindestens 30.000 EUR, einschließlich dringender Behandlung, Notfall-Krankenhausbehandlung und medizinisch bedingtem Rücktransport.",
    "es": "Seguro médico de viaje válido en todo el espacio Schengen durante toda la estancia, con cobertura mínima de 30.000 EUR, que incluya atención urgente, hospitalización de urgencia y repatriación por motivos médicos.",
    "fr": "Assurance maladie de voyage valable dans tout l'espace Schengen pour toute la durée du séjour, couverture d'au moins 30 000 EUR, incluant soins urgents, hospitalisation d'urgence et rapatriement pour raisons médicales.",
    "it": "Assicurazione sanitaria di viaggio valida in tutta l'area Schengen per l'intero soggiorno, copertura di almeno 30.000 EUR, comprese cure urgenti, ricovero d'urgenza e rimpatrio per motivi medici.",
    "ja": "シェンゲン圏全域・滞在全期間で有効な旅行医療保険。補償額30,000ユーロ以上で、緊急治療、緊急入院、医療上の理由による本国送還を含むこと。",
    "nl": "Reisziektekostenverzekering geldig in het hele Schengengebied voor het hele verblijf, dekking minstens 30.000 EUR, inclusief spoedeisende zorg, spoedopname en repatriëring om medische redenen.",
    "ru": "Медицинская страховка для поездки, действующая во всей Шенгенской зоне на весь срок пребывания, с покрытием не менее 30 000 евро, включая неотложную помощь, экстренную госпитализацию и возвращение на родину по медицинским причинам.",
    "zh": "在整个申根区、整个停留期间有效的旅行医疗保险，保额至少 30,000 欧元，涵盖紧急治疗、紧急住院和因医疗原因遣返。"
   }
  },
  {
   "id": "ucret",
   "grup": "temel",
   "kosul": null,
   "kaynak": "ucret",
   "ad": {
    "tr": "Vize ücreti 90 €; 6–11 yaş arası çocuklar 45 €; 6 yaş altı ücretsiz. Başvuruda ödenir, ret hâlinde iade edilmez.",
    "en": "Visa fee EUR 90; children aged 6–11 EUR 45; under 6 free. Paid when you apply and not refunded if the visa is refused.",
    "ar": "رسوم التأشيرة 90 يورو؛ الأطفال من 6 إلى 11 عامًا 45 يورو؛ دون 6 أعوام مجانًا. تُدفع عند التقديم ولا تُسترد عند الرفض.",
    "de": "Visumgebühr 90 EUR; Kinder von 6 bis 11 Jahren 45 EUR; unter 6 Jahren gebührenfrei. Zahlung bei Antragstellung, keine Erstattung bei Ablehnung.",
    "es": "Tasa de visado 90 EUR; niños de 6 a 11 años 45 EUR; menores de 6 años gratis. Se paga al presentar la solicitud y no se devuelve si se deniega.",
    "fr": "Droits de visa 90 EUR ; enfants de 6 à 11 ans 45 EUR ; moins de 6 ans gratuit. Payés au dépôt de la demande, non remboursés en cas de refus.",
    "it": "Diritti di visto 90 EUR; bambini dai 6 agli 11 anni 45 EUR; sotto i 6 anni gratis. Si pagano alla domanda e non sono rimborsati in caso di rifiuto.",
    "ja": "ビザ手数料90ユーロ。6〜11歳の子ども45ユーロ、6歳未満無料。申請時に支払い、不許可でも返金されません。",
    "nl": "Visumleges 90 EUR; kinderen van 6 tot en met 11 jaar 45 EUR; onder 6 jaar gratis. Te betalen bij de aanvraag, geen terugbetaling bij weigering.",
    "ru": "Визовый сбор 90 евро; дети 6–11 лет — 45 евро; до 6 лет бесплатно. Оплачивается при подаче и не возвращается при отказе.",
    "zh": "签证费 90 欧元；6–11 岁儿童 45 欧元；6 岁以下免费。递交申请时支付，拒签不退。"
   }
  },
  {
   "id": "ucret_muaf",
   "grup": "temel",
   "kosul": {
    "amac": [
     "egitim"
    ]
   },
   "kaynak": "ucret",
   "ad": {
    "tr": "Eğitim ya da öğretim amacıyla seyahat eden öğrenciler ve eşlik eden öğretmenler ile bilimsel araştırma için giden araştırmacılar vize ücretinden muaftır.",
    "en": "Pupils, students and accompanying teachers travelling for study or training, and researchers travelling for scientific research, are exempt from the visa fee.",
    "ar": "يُعفى من رسوم التأشيرة التلاميذ والطلاب والمعلمون المرافقون المسافرون للدراسة أو التدريب، والباحثون المسافرون لأغراض البحث العلمي.",
    "de": "Schüler, Studierende und begleitende Lehrkräfte, die zu Studien- oder Ausbildungszwecken reisen, sowie Forschende für wissenschaftliche Forschung sind von der Visumgebühr befreit.",
    "es": "Están exentos de la tasa los alumnos, estudiantes y profesores acompañantes que viajan con fines de estudio o formación, y los investigadores que viajan para investigación científica.",
    "fr": "Les élèves, étudiants et enseignants accompagnateurs voyageant pour des études ou une formation, ainsi que les chercheurs effectuant des recherches scientifiques, sont exemptés des droits de visa.",
    "it": "Sono esenti dai diritti di visto alunni, studenti e insegnanti accompagnatori che viaggiano per studio o formazione, e i ricercatori che viaggiano per ricerca scientifica.",
    "ja": "学習・研修目的で渡航する生徒・学生と引率教員、科学研究目的の研究者はビザ手数料が免除されます。",
    "nl": "Scholieren, studenten en begeleidende docenten die reizen voor studie of opleiding, en onderzoekers die reizen voor wetenschappelijk onderzoek, zijn vrijgesteld van visumleges.",
    "ru": "Учащиеся, студенты и сопровождающие их преподаватели, едущие на учёбу или стажировку, а также исследователи, едущие для научной работы, освобождены от визового сбора.",
    "zh": "为学习或培训出行的中小学生、大学生及随行教师，以及为科学研究出行的研究人员免收签证费。"
   }
  },
  {
   "id": "ulasim",
   "grup": "genel",
   "kosul": null,
   "kaynak": "hl",
   "ad": {
    "tr": "Uçak rezervasyonu ya da başka ulaşım belgesi veya yolculuk planı.",
    "en": "Flight reservation, other proof of transport, or travel itinerary.",
    "ar": "حجز طيران أو إثبات آخر لوسيلة النقل أو خط سير الرحلة.",
    "de": "Flugreservierung, anderer Nachweis über das Verkehrsmittel oder Reiseverlauf.",
    "es": "Reserva de vuelo, otra prueba del medio de transporte o itinerario del viaje.",
    "fr": "Réservation de vol, autre preuve du moyen de transport ou itinéraire du voyage.",
    "it": "Prenotazione del volo, altra prova del mezzo di trasporto o itinerario del viaggio.",
    "ja": "航空券の予約、その他の交通手段の証明、または旅程表。",
    "nl": "Vluchtreservering, ander bewijs van vervoer of reisschema.",
    "ru": "Бронь авиабилета, другое подтверждение транспорта или маршрут поездки.",
    "zh": "机票预订、其他交通方式证明或行程单。"
   }
  },
  {
   "id": "nufus",
   "grup": "genel",
   "kosul": null,
   "kaynak": "hl",
   "ad": {
    "tr": "Tam tekmil vukuatlı nüfus kayıt örneği.",
    "en": "Complete extract of the civil registry (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği).",
    "ar": "قيد سجل مدني كامل (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği).",
    "de": "Vollständiger Personenstandsregisterauszug (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği).",
    "es": "Extracto completo del registro civil (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği).",
    "fr": "Extrait complet du registre d'état civil (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği).",
    "it": "Estratto completo del registro di stato civile (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği).",
    "ja": "完全な戸籍登録抄本（Tam Tekmil Vukuatlı Nüfus Kayıt Örneği）。",
    "nl": "Volledig uittreksel uit het bevolkingsregister (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği).",
    "ru": "Полная выписка из реестра актов гражданского состояния (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği).",
    "zh": "完整的户籍登记摘录（Tam Tekmil Vukuatlı Nüfus Kayıt Örneği）。"
   }
  },
  {
   "id": "konaklama",
   "grup": "genel",
   "kosul": null,
   "kaynak": "hl",
   "ad": {
    "tr": "Otel rezervasyonu ya da başka bir konaklama belgesi.",
    "en": "Hotel booking or other proof of accommodation.",
    "ar": "حجز فندقي أو إثبات آخر للإقامة.",
    "de": "Hotelbuchung oder anderer Unterkunftsnachweis.",
    "es": "Reserva de hotel u otra prueba de alojamiento.",
    "fr": "Réservation d'hôtel ou autre justificatif d'hébergement.",
    "it": "Prenotazione alberghiera o altra prova dell'alloggio.",
    "ja": "ホテルの予約、またはその他の宿泊証明。",
    "nl": "Hotelreservering of ander bewijs van verblijf.",
    "ru": "Бронь гостиницы или другое подтверждение проживания.",
    "zh": "酒店预订或其他住宿证明。"
   }
  },
  {
   "id": "banka",
   "grup": "genel",
   "kosul": null,
   "kaynak": "hl",
   "ad": {
    "tr": "Son 3 ayın hareketlerini gösteren ve düzenli gelirin kaynağını kanıtlayan banka hesap dökümü.",
    "en": "Bank account statement showing the last 3 months of movements and proving the source of regular income.",
    "ar": "كشف حساب مصرفي يبين حركة آخر 3 أشهر ويثبت مصدر دخل منتظم.",
    "de": "Kontoauszug mit den Bewegungen der letzten 3 Monate, der die Quelle eines regelmäßigen Einkommens belegt.",
    "es": "Extracto bancario con los movimientos de los últimos 3 meses que demuestre el origen de un ingreso regular.",
    "fr": "Relevé de compte bancaire montrant les mouvements des 3 derniers mois et l'origine d'un revenu régulier.",
    "it": "Estratto conto con i movimenti degli ultimi 3 mesi che dimostri la fonte di un reddito regolare.",
    "ja": "直近3か月の入出金を示し、定期的な収入源を証明する銀行取引明細書。",
    "nl": "Bankafschrift met de mutaties van de laatste 3 maanden dat de bron van een regelmatig inkomen aantoont.",
    "ru": "Банковская выписка с движением средств за последние 3 месяца, подтверждающая источник регулярного дохода.",
    "zh": "显示最近 3 个月流水、能证明固定收入来源的银行对账单。"
   }
  },
  {
   "id": "gelir",
   "grup": "genel",
   "kosul": null,
   "kaynak": "hl",
   "ad": {
    "tr": "Düzenli gelir belgesi, örneğin son 3 ayın maaş bordroları.",
    "en": "Proof of regular income, such as salary slips for the last 3 months.",
    "ar": "إثبات دخل منتظم، مثل قسائم الراتب لآخر 3 أشهر.",
    "de": "Nachweis eines regelmäßigen Einkommens, z. B. Gehaltsabrechnungen der letzten 3 Monate.",
    "es": "Prueba de ingresos regulares, por ejemplo las nóminas de los últimos 3 meses.",
    "fr": "Justificatif de revenu régulier, par exemple les bulletins de salaire des 3 derniers mois.",
    "it": "Prova di reddito regolare, ad esempio le buste paga degli ultimi 3 mesi.",
    "ja": "定期的な収入の証明（例：直近3か月の給与明細）。",
    "nl": "Bewijs van regelmatig inkomen, zoals loonstroken van de laatste 3 maanden.",
    "ru": "Подтверждение регулярного дохода, например расчётные листки за последние 3 месяца.",
    "zh": "固定收入证明，例如最近 3 个月的工资单。"
   }
  },
  {
   "id": "emekli",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "emekli"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Emekli cüzdanı.",
    "en": "Pensioner booklet.",
    "ar": "دفتر التقاعد.",
    "de": "Rentenausweis.",
    "es": "Cartilla de pensionista.",
    "fr": "Carnet de retraité.",
    "it": "Libretto di pensione.",
    "ja": "年金手帳。",
    "nl": "Pensioenboekje.",
    "ru": "Пенсионное удостоверение.",
    "zh": "退休证。"
   }
  },
  {
   "id": "calisan_yazi",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "calisan"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "İşveren yazısı ve/veya izin onayı. Yazıda şunlar bulunmalı: hitap edilen konsolosluk; adınız ve pasaport numaranız; işe başlama tarihiniz ve göreviniz; izin süresi ve ücretli mi ücretsiz mi olduğu (iş seyahati hariç); işverenin iletişim bilgileri; imzalayanın adı ve unvanı.",
    "en": "Employer's letter and/or leave approval stating: the consulate it is addressed to; your name and passport number; start date and position; length of leave and whether it is paid or unpaid (not needed for business trips); employer contact details; name and position of the signer.",
    "ar": "خطاب من صاحب العمل و/أو موافقة على الإجازة يذكر: القنصلية الموجه إليها؛ اسمك ورقم جوازك؛ تاريخ بدء العمل والوظيفة؛ مدة الإجازة وهل هي مدفوعة أم لا (عدا رحلات العمل)؛ بيانات الاتصال بصاحب العمل؛ اسم الموقّع ومنصبه.",
    "de": "Schreiben des Arbeitgebers und/oder Urlaubsgenehmigung mit: Konsulat, an das es gerichtet ist; Ihrem Namen und Ihrer Passnummer; Beginn der Beschäftigung und Funktion; Dauer des Urlaubs und ob bezahlt oder unbezahlt (bei Geschäftsreisen nicht nötig); Kontaktdaten des Arbeitgebers; Name und Funktion der unterzeichnenden Person.",
    "es": "Carta del empleador y/o permiso de vacaciones que indique: el consulado al que se dirige; su nombre y número de pasaporte; fecha de inicio y puesto; duración del permiso y si es retribuido o no (salvo viajes de trabajo); datos de contacto del empleador; nombre y cargo del firmante.",
    "fr": "Lettre de l'employeur et/ou autorisation de congé indiquant : le consulat destinataire ; vos nom et numéro de passeport ; la date d'embauche et la fonction ; la durée du congé et s'il est payé ou non (sauf voyage professionnel) ; les coordonnées de l'employeur ; le nom et la fonction du signataire.",
    "it": "Lettera del datore di lavoro e/o approvazione delle ferie con: il consolato destinatario; nome e numero di passaporto; data di assunzione e mansione; durata delle ferie e se retribuite o no (non serve per viaggi di lavoro); recapiti del datore di lavoro; nome e qualifica del firmatario.",
    "ja": "雇用主の書簡および/または休暇承認書。記載事項：宛先の領事館、氏名とパスポート番号、入社日と職務、休暇期間と有給か無給か（商用渡航を除く）、雇用主の連絡先、署名者の氏名と役職。",
    "nl": "Werkgeversverklaring en/of verlofgoedkeuring met: het consulaat waaraan ze is gericht; uw naam en paspoortnummer; begindatum en functie; duur van het verlof en of het betaald of onbetaald is (niet nodig bij zakenreizen); contactgegevens van de werkgever; naam en functie van de ondertekenaar.",
    "ru": "Письмо работодателя и/или подтверждение отпуска, где указаны: консульство-адресат; ваши имя и номер паспорта; дата начала работы и должность; продолжительность отпуска и оплачиваемый он или нет (не нужно для деловых поездок); контакты работодателя; имя и должность подписавшего.",
    "zh": "雇主信函和/或准假证明，须写明：致函的领事馆；您的姓名和护照号；入职日期和职位；假期长短及是否带薪（商务出行除外）；雇主联系方式；签字人姓名和职务。"
   }
  },
  {
   "id": "calisan_sgk",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "calisan",
     "tir"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "SGK sigortalı işe giriş bildirgesi ile SGK tescil ve hizmet dökümü (karekodu okunabilir).",
    "en": "SGK statement of employment (Sigortalı İşe Giriş Bildirgesi) and SGK registration and service record (SGK tescil ve hizmet dökümü), with readable QR code.",
    "ar": "إشعار التوظيف من مؤسسة الضمان الاجتماعي SGK (Sigortalı İşe Giriş Bildirgesi) وكشف التسجيل والخدمة SGK (SGK tescil ve hizmet dökümü) برمز QR مقروء.",
    "de": "SGK-Beschäftigungsmeldung (Sigortalı İşe Giriş Bildirgesi) und SGK-Versicherungsverlauf (SGK tescil ve hizmet dökümü) mit lesbarem QR-Code.",
    "es": "Declaración de alta en la SGK (Sigortalı İşe Giriş Bildirgesi) e informe de afiliación y servicios de la SGK (SGK tescil ve hizmet dökümü), con código QR legible.",
    "fr": "Déclaration d'emploi SGK (Sigortalı İşe Giriş Bildirgesi) et relevé d'affiliation et de service SGK (SGK tescil ve hizmet dökümü), avec code QR lisible.",
    "it": "Dichiarazione di assunzione SGK (Sigortalı İşe Giriş Bildirgesi) ed estratto di iscrizione e servizio SGK (SGK tescil ve hizmet dökümü), con codice QR leggibile.",
    "ja": "社会保障機関SGKの雇用届（Sigortalı İşe Giriş Bildirgesi）と加入・勤務記録（SGK tescil ve hizmet dökümü）。QRコードが読み取れること。",
    "nl": "SGK-melding van indiensttreding (Sigortalı İşe Giriş Bildirgesi) en SGK-overzicht van registratie en dienstjaren (SGK tescil ve hizmet dökümü), met leesbare QR-code.",
    "ru": "Уведомление SGK о приёме на работу (Sigortalı İşe Giriş Bildirgesi) и выписка о регистрации и стаже SGK (SGK tescil ve hizmet dökümü) с читаемым QR-кодом.",
    "zh": "社会保障局 SGK 入职申报（Sigortalı İşe Giriş Bildirgesi）及 SGK 参保与工龄记录（SGK tescil ve hizmet dökümü），二维码须可读。"
   }
  },
  {
   "id": "ciftci",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "ciftci"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Ziraat odasından alınmış çiftçi belgesi.",
    "en": "Farmer certificate from a chamber of agriculture.",
    "ar": "شهادة مزارع صادرة عن غرفة الزراعة.",
    "de": "Landwirtsbescheinigung einer Landwirtschaftskammer.",
    "es": "Certificado de agricultor expedido por una cámara agraria.",
    "fr": "Certificat d'agriculteur délivré par une chambre d'agriculture.",
    "it": "Certificato di agricoltore rilasciato da una camera dell'agricoltura.",
    "ja": "農業会議所が発行する農業従事者証明書。",
    "nl": "Boerenverklaring van een landbouwkamer.",
    "ru": "Справка фермера из сельскохозяйственной палаты.",
    "zh": "农业商会出具的农民证明。"
   }
  },
  {
   "id": "sirket",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "sirket"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Şirketin ticaret odası kaydı ve Ticaret Sicili Gazetesi kopyası; ödenen vergilere ilişkin belge; şirket faaliyet belgesi.",
    "en": "Company registration with the chamber of commerce and a copy of the Trade Registry Gazette; statement of taxes paid; company activity certificate (Faaliyet Belgesi).",
    "ar": "تسجيل الشركة في غرفة التجارة ونسخة من جريدة السجل التجاري؛ إثبات الضرائب المدفوعة؛ شهادة نشاط الشركة (Faaliyet Belgesi).",
    "de": "Eintragung der Firma bei der Handelskammer und Kopie des Handelsregisterblatts; Nachweis gezahlter Steuern; Tätigkeitsbescheinigung der Firma (Faaliyet Belgesi).",
    "es": "Inscripción de la empresa en la cámara de comercio y copia de la Gaceta del Registro Mercantil; justificante de impuestos pagados; certificado de actividad de la empresa (Faaliyet Belgesi).",
    "fr": "Immatriculation de l'entreprise à la chambre de commerce et copie de la Gazette du registre du commerce ; justificatif des impôts payés ; certificat d'activité de l'entreprise (Faaliyet Belgesi).",
    "it": "Iscrizione dell'impresa alla camera di commercio e copia della Gazzetta del registro delle imprese; prova delle imposte pagate; certificato di attività dell'impresa (Faaliyet Belgesi).",
    "ja": "商工会議所への会社登録と商業登記官報の写し、納税証明、会社の活動証明書（Faaliyet Belgesi）。",
    "nl": "Inschrijving van het bedrijf bij de Kamer van Koophandel en kopie van de Handelsregistercourant; bewijs van betaalde belastingen; activiteitenverklaring van het bedrijf (Faaliyet Belgesi).",
    "ru": "Регистрация компании в торговой палате и копия Вестника торгового реестра; документ об уплаченных налогах; справка о деятельности компании (Faaliyet Belgesi).",
    "zh": "公司在商会的注册及商业登记公报复印件；已缴税款证明；公司经营证明（Faaliyet Belgesi）。"
   }
  },
  {
   "id": "ogrenci",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "ogrenci"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Yükseköğretim öğrencileri için YÖK'ten alınmış, karekodu okunabilir öğrenci belgesi; diğer öğrenciler için öğrenci belgesi.",
    "en": "Higher-education students: student certificate from YÖK with readable QR code; other pupils and students: student certificate.",
    "ar": "طلاب التعليم العالي: شهادة طالب من مجلس التعليم العالي YÖK برمز QR مقروء؛ الطلاب الآخرون: شهادة طالب.",
    "de": "Studierende an Hochschulen: Studienbescheinigung von YÖK mit lesbarem QR-Code; andere Schüler und Studierende: Schul- oder Studienbescheinigung.",
    "es": "Estudiantes de educación superior: certificado de estudiante del YÖK con código QR legible; otros alumnos y estudiantes: certificado de estudios.",
    "fr": "Étudiants du supérieur : certificat de scolarité délivré par le YÖK avec code QR lisible ; autres élèves et étudiants : certificat de scolarité.",
    "it": "Studenti universitari: certificato di iscrizione dello YÖK con codice QR leggibile; altri alunni e studenti: certificato di iscrizione.",
    "ja": "大学生：高等教育評議会YÖKが発行するQRコード付き在学証明書。その他の生徒・学生：在学証明書。",
    "nl": "Studenten hoger onderwijs: studentenverklaring van YÖK met leesbare QR-code; andere scholieren en studenten: schoolverklaring.",
    "ru": "Студенты вузов: справка об обучении от YÖK с читаемым QR-кодом; другие учащиеся: справка с места учёбы.",
    "zh": "高校学生：高等教育委员会 YÖK 出具、二维码可读的在读证明；其他学生：在读证明。"
   }
  },
  {
   "id": "tir_garanti",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "tir"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "İşverenden garanti mektubu.",
    "en": "Guarantee letter from the employer.",
    "ar": "خطاب ضمان من صاحب العمل.",
    "de": "Garantieschreiben des Arbeitgebers.",
    "es": "Carta de garantía del empleador.",
    "fr": "Lettre de garantie de l'employeur.",
    "it": "Lettera di garanzia del datore di lavoro.",
    "ja": "雇用主の保証書。",
    "nl": "Garantiebrief van de werkgever.",
    "ru": "Гарантийное письмо работодателя.",
    "zh": "雇主担保函。"
   }
  },
  {
   "id": "tir_liste",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "tir"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Şirketin şoför listesi; her şoförün geçerli Schengen vizesi bilgisiyle (veren ülke ve bitiş tarihi).",
    "en": "Company driver list (Şoför Listesi) with each driver's valid Schengen visa details (issuing country and expiry date).",
    "ar": "قائمة سائقي الشركة (Şoför Listesi) مع بيانات تأشيرة شنغن السارية لكل سائق (البلد المُصدر وتاريخ الانتهاء).",
    "de": "Fahrerliste der Firma (Şoför Listesi) mit den gültigen Schengen-Visadaten jedes Fahrers (ausstellendes Land und Ablaufdatum).",
    "es": "Lista de conductores de la empresa (Şoför Listesi) con los datos del visado Schengen vigente de cada uno (país emisor y fecha de caducidad).",
    "fr": "Liste des chauffeurs de l'entreprise (Şoför Listesi) avec les données du visa Schengen valide de chacun (pays émetteur et date d'expiration).",
    "it": "Elenco autisti dell'impresa (Şoför Listesi) con i dati del visto Schengen valido di ciascuno (paese di rilascio e scadenza).",
    "ja": "会社の運転手名簿（Şoför Listesi）。各運転手の有効なシェンゲンビザ情報（発給国と有効期限）付き。",
    "nl": "Chauffeurslijst van het bedrijf (Şoför Listesi) met de gegevens van ieders geldige Schengenvisum (land van afgifte en vervaldatum).",
    "ru": "Список водителей компании (Şoför Listesi) с данными действующей шенгенской визы каждого (страна выдачи и срок действия).",
    "zh": "公司司机名单（Şoför Listesi），含每位司机有效申根签证信息（签发国和到期日）。"
   }
  },
  {
   "id": "tir_sicil",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "tir"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Şirket kaydı: ticaret odası sicil kaydı.",
    "en": "Company registration: extract from the chamber of commerce register.",
    "ar": "إثبات تسجيل الشركة: مستخرج من سجل غرفة التجارة.",
    "de": "Nachweis der Firmeneintragung: Auszug aus dem Register der Handelskammer.",
    "es": "Prueba de registro de la empresa: extracto del registro de la cámara de comercio.",
    "fr": "Preuve d'immatriculation de l'entreprise : extrait du registre de la chambre de commerce.",
    "it": "Prova di iscrizione dell'impresa: estratto del registro della camera di commercio.",
    "ja": "会社登録の証明：商工会議所の登記簿抄本。",
    "nl": "Bewijs van inschrijving van het bedrijf: uittreksel uit het register van de Kamer van Koophandel.",
    "ru": "Подтверждение регистрации компании: выписка из реестра торговой палаты.",
    "zh": "公司注册证明：商会登记摘录。"
   }
  },
  {
   "id": "tir_c2",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "tir"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Geçerli C2 yetki belgesi ve ekleri (taşıt belgesi) ya da C2 belgesi olan bir şirketle yapılmış sözleşme.",
    "en": "Valid C2 authorisation certificate (Yetki Belgesi) with attachments (Taşıt Belgesi), or an agreement with a company holding a C2 certificate.",
    "ar": "شهادة تفويض C2 سارية (Yetki Belgesi) مع ملحقاتها (Taşıt Belgesi)، أو عقد مع شركة تحمل شهادة C2.",
    "de": "Gültige C2-Berechtigung (Yetki Belgesi) mit Anlagen (Taşıt Belgesi) oder Vertrag mit einer Firma, die eine C2-Berechtigung besitzt.",
    "es": "Certificado de autorización C2 vigente (Yetki Belgesi) con anexos (Taşıt Belgesi), o contrato con una empresa que lo posea.",
    "fr": "Certificat d'autorisation C2 valide (Yetki Belgesi) avec annexes (Taşıt Belgesi), ou contrat avec une entreprise titulaire d'un certificat C2.",
    "it": "Certificato di autorizzazione C2 valido (Yetki Belgesi) con allegati (Taşıt Belgesi), oppure contratto con un'impresa che ne è titolare.",
    "ja": "有効なC2許可証（Yetki Belgesi）と付属書類（Taşıt Belgesi）、またはC2許可証を持つ会社との契約書。",
    "nl": "Geldige C2-vergunning (Yetki Belgesi) met bijlagen (Taşıt Belgesi), of een overeenkomst met een bedrijf dat een C2-vergunning heeft.",
    "ru": "Действующее разрешение C2 (Yetki Belgesi) с приложениями (Taşıt Belgesi) или договор с компанией, имеющей разрешение C2.",
    "zh": "有效的 C2 授权证书（Yetki Belgesi）及附件（Taşıt Belgesi），或与持有 C2 证书公司的合同。"
   }
  },
  {
   "id": "tir_src",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "tir"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Şoförün geçerli sürücü belgesi ve Ulaştırma Bakanlığından alınmış, karekodu okunabilir SRC 3 mesleki yeterlilik belgesi.",
    "en": "Driver's valid licence and SRC 3 professional competence certificate from the Ministry of Transport, with readable QR code.",
    "ar": "رخصة قيادة سارية للسائق وشهادة الكفاءة المهنية SRC 3 من وزارة النقل برمز QR مقروء.",
    "de": "Gültiger Führerschein des Fahrers und SRC-3-Befähigungsnachweis des Verkehrsministeriums mit lesbarem QR-Code.",
    "es": "Permiso de conducir vigente y certificado de competencia profesional SRC 3 del Ministerio de Transporte, con código QR legible.",
    "fr": "Permis de conduire valide du chauffeur et certificat de compétence professionnelle SRC 3 du ministère des Transports, avec code QR lisible.",
    "it": "Patente valida dell'autista e certificato di idoneità professionale SRC 3 del Ministero dei Trasporti, con codice QR leggibile.",
    "ja": "運転手の有効な運転免許証と、運輸省発行のQRコード付きSRC 3職業能力証明書。",
    "nl": "Geldig rijbewijs van de chauffeur en SRC 3-vakbekwaamheidsbewijs van het ministerie van Transport, met leesbare QR-code.",
    "ru": "Действующие водительские права и свидетельство профессиональной компетентности SRC 3 Министерства транспорта с читаемым QR-кодом.",
    "zh": "司机的有效驾照及交通部签发、二维码可读的 SRC 3 职业资格证书。"
   }
  },
  {
   "id": "tir_cmr",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "tir"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Gidilen Schengen ülkesindeki bir şirketle iş yapıldığını gösteren, 6 aydan eski olmayan son 3 taşıma belgesi (CMR ve T1 ya da T2).",
    "en": "Last 3 transport documents (CMR and T1 or T2), no older than 6 months, showing business with a company in the destination Schengen country.",
    "ar": "آخر 3 مستندات نقل (CMR و T1 أو T2) لا يزيد عمرها على 6 أشهر، تثبت التعامل مع شركة في بلد شنغن المقصود.",
    "de": "Die letzten 3 Frachtdokumente (CMR und T1 oder T2), nicht älter als 6 Monate, die Geschäfte mit einer Firma im Schengen-Zielland belegen.",
    "es": "Los 3 últimos documentos de transporte (CMR y T1 o T2), de menos de 6 meses, que prueben negocios con una empresa del país Schengen de destino.",
    "fr": "Les 3 derniers documents de transport (CMR et T1 ou T2), de moins de 6 mois, prouvant des échanges avec une entreprise du pays Schengen de destination.",
    "it": "Gli ultimi 3 documenti di trasporto (CMR e T1 o T2), non più vecchi di 6 mesi, che provino affari con un'impresa del paese Schengen di destinazione.",
    "ja": "目的地のシェンゲン国の会社との取引を示す、6か月以内の直近3件の運送書類（CMRとT1またはT2）。",
    "nl": "De laatste 3 vervoersdocumenten (CMR en T1 of T2), niet ouder dan 6 maanden, die zaken met een bedrijf in het Schengenland van bestemming aantonen.",
    "ru": "Последние 3 транспортных документа (CMR и T1 или T2) не старше 6 месяцев, подтверждающие работу с компанией из шенгенской страны назначения.",
    "zh": "最近 3 份不超过 6 个月的运输单据（CMR 及 T1 或 T2），证明与申根目的国公司有业务往来。"
   }
  },
  {
   "id": "tir_davet",
   "grup": "meslek",
   "kosul": {
    "meslek": [
     "tir"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Gidilen ülkedeki şirketten şoförün işverenine davet mektubu ya da iş ortaklığı belgesi.",
    "en": "Invitation letter to the driver's employer, or business partnership certificate, from a company in the destination country.",
    "ar": "خطاب دعوة لصاحب عمل السائق أو شهادة شراكة تجارية من شركة في بلد الوجهة.",
    "de": "Einladung an den Arbeitgeber des Fahrers oder Nachweis einer Geschäftspartnerschaft von einer Firma im Zielland.",
    "es": "Carta de invitación al empleador del conductor, o certificado de asociación comercial, de una empresa del país de destino.",
    "fr": "Lettre d'invitation à l'employeur du chauffeur, ou certificat de partenariat commercial, émanant d'une entreprise du pays de destination.",
    "it": "Lettera d'invito al datore di lavoro dell'autista, o certificato di partenariato commerciale, da un'impresa del paese di destinazione.",
    "ja": "目的地国の会社から運転手の雇用主あての招へい状、または取引提携証明書。",
    "nl": "Uitnodiging aan de werkgever van de chauffeur, of bewijs van zakelijk partnerschap, van een bedrijf in het land van bestemming.",
    "ru": "Приглашение работодателю водителя или подтверждение делового партнёрства от компании в стране назначения.",
    "zh": "目的国公司致司机雇主的邀请函或商业合作证明。"
   }
  },
  {
   "id": "cocuk",
   "grup": "ozel",
   "kosul": {
    "cocuk": [
     "evet"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Seyahat etmeyen ebeveynin (veya vasinin) noter onaylı muvafakatnamesi ya da noter onaylı tek velayet belgesi.",
    "en": "Written consent of the non-travelling parent(s) or guardian(s), certified by a notary, or proof of sole custody certified by a notary.",
    "ar": "موافقة خطية من الوالد أو الوصي غير المسافر مصدقة لدى كاتب العدل، أو إثبات حضانة منفردة مصدق لدى كاتب العدل.",
    "de": "Schriftliche, notariell beglaubigte Zustimmung des nicht mitreisenden Elternteils oder Vormunds oder notariell beglaubigter Nachweis des alleinigen Sorgerechts.",
    "es": "Consentimiento escrito del progenitor o tutor que no viaja, legalizado ante notario, o prueba de custodia exclusiva legalizada ante notario.",
    "fr": "Consentement écrit du ou des parents ou tuteurs qui ne voyagent pas, certifié par un notaire, ou preuve de garde exclusive certifiée par un notaire.",
    "it": "Consenso scritto del genitore o tutore che non viaggia, autenticato da un notaio, o prova dell'affidamento esclusivo autenticata da un notaio.",
    "ja": "同行しない親または後見人の公証を受けた同意書、または公証を受けた単独親権の証明。",
    "nl": "Notarieel gelegaliseerde schriftelijke toestemming van de niet-meereizende ouder(s) of voogd(en), of notarieel gelegaliseerd bewijs van eenhoofdig gezag.",
    "ru": "Нотариально заверенное письменное согласие не едущего родителя (опекуна) или нотариально заверенное подтверждение единоличной опеки.",
    "zh": "不同行的父母一方或监护人经公证的书面同意书，或经公证的单独监护权证明。"
   }
  },
  {
   "id": "ikamet",
   "grup": "ozel",
   "kosul": {
    "vatandaslik": [
     "diger"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Türkiye'de, Schengen bölgesinden planlanan çıkış tarihinden sonra en az 3 ay daha geçerli ikamet belgesi.",
    "en": "Proof of residence in Türkiye valid for at least 3 months after your planned departure from the Schengen area.",
    "ar": "إقامة في تركيا صالحة 3 أشهر على الأقل بعد موعد المغادرة المخطط من منطقة شنغن.",
    "de": "Nachweis des Aufenthaltsrechts in der Türkei, gültig mindestens 3 Monate über die geplante Ausreise aus dem Schengen-Raum hinaus.",
    "es": "Permiso de residencia en Türkiye válido al menos 3 meses después de la salida prevista del espacio Schengen.",
    "fr": "Titre de séjour en Türkiye valable au moins 3 mois après la date prévue de sortie de l'espace Schengen.",
    "it": "Permesso di soggiorno in Türkiye valido almeno 3 mesi dopo l'uscita prevista dall'area Schengen.",
    "ja": "シェンゲン圏からの出国予定日後も3か月以上有効なトルコの在留許可。",
    "nl": "Verblijfsvergunning in Türkiye, nog minstens 3 maanden geldig na het geplande vertrek uit het Schengengebied.",
    "ru": "Вид на жительство в Турции, действительный не менее 3 месяцев после планируемого выезда из Шенгенской зоны.",
    "zh": "土耳其居留证明，在计划离开申根区后至少仍有 3 个月有效期。"
   }
  },
  {
   "id": "aile_davet",
   "grup": "amac",
   "kosul": {
    "amac": [
     "aile"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Gerekiyorsa davet mektubu: kalış süresi, davet edenle yakınlığınız, davet edenin kimlik numarası (ve varsa o ülkedeki kişisel kimlik kodu), tarih ve imza.",
    "en": "Invitation, if relevant, stating: length of stay; relation between inviter and applicant; inviter's ID number (and personal identification code of the Member State, if any); date and signature.",
    "ar": "عند الحاجة، دعوة تذكر: مدة الإقامة؛ صلة الداعي بمقدم الطلب؛ رقم هوية الداعي (ورمز التعريف الشخصي في الدولة العضو إن وجد)؛ التاريخ والتوقيع.",
    "de": "Gegebenenfalls Einladung mit: Aufenthaltsdauer; Beziehung zwischen Einladendem und Antragsteller; Ausweisnummer des Einladenden (und ggf. persönliche Identifikationsnummer des Mitgliedstaats); Datum und Unterschrift.",
    "es": "Si procede, invitación con: duración de la estancia; relación entre quien invita y el solicitante; número de identidad de quien invita (y código de identificación personal del Estado miembro, si lo hay); fecha y firma.",
    "fr": "Le cas échéant, invitation indiquant : durée du séjour ; lien entre l'invitant et le demandeur ; numéro d'identité de l'invitant (et code d'identification personnel de l'État membre, le cas échéant) ; date et signature.",
    "it": "Se pertinente, invito con: durata del soggiorno; rapporto tra chi invita e il richiedente; numero d'identità di chi invita (e codice di identificazione personale dello Stato membro, se esiste); data e firma.",
    "ja": "必要に応じて招へい状。記載事項：滞在期間、招へい者と申請者の関係、招へい者の身分証番号（加盟国の個人識別番号があればそれも）、日付と署名。",
    "nl": "Zo nodig een uitnodiging met: duur van het verblijf; relatie tussen uitnodiger en aanvrager; identiteitsnummer van de uitnodiger (en persoonlijk identificatienummer van de lidstaat, indien van toepassing); datum en handtekening.",
    "ru": "При необходимости приглашение с указанием: срока пребывания; родства или отношений с приглашающим; номера удостоверения личности приглашающего (и личного идентификационного кода государства-члена, если есть); даты и подписи.",
    "zh": "如适用，邀请函须写明：停留时长；邀请人与申请人的关系；邀请人的身份证号（及成员国个人识别码，如有）；日期和签名。"
   }
  },
  {
   "id": "aile_bag",
   "grup": "amac",
   "kosul": {
    "amac": [
     "aile"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Gerekiyorsa akrabalık belgesi.",
    "en": "Proof of family ties, if relevant.",
    "ar": "عند الحاجة، إثبات صلة القرابة.",
    "de": "Gegebenenfalls Nachweis der Verwandtschaft.",
    "es": "Si procede, prueba del parentesco.",
    "fr": "Le cas échéant, preuve du lien de parenté.",
    "it": "Se pertinente, prova del legame familiare.",
    "ja": "必要に応じて親族関係の証明。",
    "nl": "Zo nodig bewijs van familieband.",
    "ru": "При необходимости подтверждение родства.",
    "zh": "如适用，亲属关系证明。"
   }
  },
  {
   "id": "aile_sponsor",
   "grup": "amac",
   "kosul": {
    "amac": [
     "aile"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Masrafları karşılayacak kişinin belgesi ve/veya konaklama belgesi; bazı ülkeler kendi ulusal formunu ister.",
    "en": "Proof of sponsorship and/or accommodation; some Member States require their own national form.",
    "ar": "إثبات الكفالة و/أو الإقامة؛ بعض الدول تطلب استمارتها الوطنية الخاصة.",
    "de": "Nachweis der Kostenübernahme und/oder der Unterkunft; manche Staaten verlangen ein eigenes nationales Formular.",
    "es": "Prueba de patrocinio y/o alojamiento; algunos Estados exigen su propio formulario nacional.",
    "fr": "Preuve de prise en charge et/ou d'hébergement ; certains États membres exigent leur propre formulaire national.",
    "it": "Prova della presa in carico e/o dell'alloggio; alcuni Stati richiedono un proprio modulo nazionale.",
    "ja": "費用負担および/または宿泊の証明。国によっては独自の様式を求めます。",
    "nl": "Bewijs van garantstelling en/of verblijf; sommige lidstaten eisen hun eigen nationale formulier.",
    "ru": "Подтверждение спонсорства и/или проживания; некоторые государства требуют собственную национальную форму.",
    "zh": "担保证明和/或住宿证明；部分成员国要求填写本国表格。"
   }
  },
  {
   "id": "is_banka",
   "grup": "amac",
   "kosul": {
    "amac": [
     "is"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Şirketin son 3 ayın hareketlerini gösteren banka hesap dökümü gibi geçim belgeleri.",
    "en": "Proof of means of subsistence, such as the company's bank statement showing the last 3 months of movements.",
    "ar": "إثبات وسائل العيش، مثل كشف حساب الشركة لآخر 3 أشهر.",
    "de": "Nachweis der Mittel für den Lebensunterhalt, z. B. Kontoauszug der Firma mit den Bewegungen der letzten 3 Monate.",
    "es": "Prueba de medios de subsistencia, por ejemplo extracto bancario de la empresa con los movimientos de los últimos 3 meses.",
    "fr": "Preuve des moyens de subsistance, par exemple relevé bancaire de l'entreprise montrant les mouvements des 3 derniers mois.",
    "it": "Prova dei mezzi di sussistenza, ad esempio estratto conto dell'impresa con i movimenti degli ultimi 3 mesi.",
    "ja": "滞在費の証明（例：会社の直近3か月の銀行取引明細書）。",
    "nl": "Bewijs van middelen van bestaan, bijvoorbeeld een bankafschrift van het bedrijf met de mutaties van de laatste 3 maanden.",
    "ru": "Подтверждение средств к существованию, например банковская выписка компании за последние 3 месяца.",
    "zh": "生活费用证明，例如公司最近 3 个月流水的银行对账单。"
   }
  },
  {
   "id": "is_fuar",
   "grup": "amac",
   "kosul": {
    "amac": [
     "is"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Fuara katılıyorsanız giriş kartı ya da katılım belgesi.",
    "en": "For a trade fair: entry card or proof of participation.",
    "ar": "لحضور معرض: بطاقة الدخول أو إثبات المشاركة.",
    "de": "Bei Messebesuch: Eintrittskarte oder Teilnahmenachweis.",
    "es": "Para una feria: entrada o prueba de participación.",
    "fr": "Pour un salon : carte d'entrée ou preuve de participation.",
    "it": "Per una fiera: biglietto d'ingresso o prova di partecipazione.",
    "ja": "見本市の場合：入場券または参加証明。",
    "nl": "Voor een beurs: toegangskaart of bewijs van deelname.",
    "ru": "Для выставки: входной билет или подтверждение участия.",
    "zh": "参加展会：入场证或参展证明。"
   }
  },
  {
   "id": "is_davet",
   "grup": "amac",
   "kosul": {
    "amac": [
     "is"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Gidilen ülkedeki şirketten ziyaretin amacını ve süresini belirten davet; gönderen şirketin yazısında da amaç ve süre yer almalı; kalış masraflarını kimin karşılayacağı bilgisi.",
    "en": "Invitation from the company in the destination country stating purpose and length of the visit; the sending company's letter must also state purpose and length; information on who covers the costs of the stay.",
    "ar": "دعوة من الشركة في بلد الوجهة تذكر غرض الزيارة ومدتها؛ ويجب أن يذكرهما خطاب الشركة المُرسِلة أيضًا؛ ومعلومات عن الجهة التي تتحمل تكاليف الإقامة.",
    "de": "Einladung der Firma im Zielland mit Zweck und Dauer des Besuchs; auch das Schreiben der entsendenden Firma muss Zweck und Dauer nennen; Angaben dazu, wer die Aufenthaltskosten trägt.",
    "es": "Invitación de la empresa del país de destino con el motivo y la duración de la visita; la carta de la empresa que envía también debe indicarlos; información sobre quién cubre los gastos de la estancia.",
    "fr": "Invitation de l'entreprise du pays de destination précisant le but et la durée de la visite ; la lettre de l'entreprise d'envoi doit aussi les préciser ; information sur qui couvre les frais du séjour.",
    "it": "Invito dell'impresa nel paese di destinazione con scopo e durata della visita; anche la lettera dell'impresa che invia deve indicarli; informazioni su chi copre le spese del soggiorno.",
    "ja": "目的地国の会社からの招へい状（訪問目的と期間を記載）。派遣元会社の書簡にも目的と期間を記載し、滞在費の負担者を明記。",
    "nl": "Uitnodiging van het bedrijf in het land van bestemming met doel en duur van het bezoek; ook de brief van het zendende bedrijf moet doel en duur vermelden; informatie over wie de verblijfskosten draagt.",
    "ru": "Приглашение от компании в стране назначения с целью и сроком визита; письмо направляющей компании тоже должно указывать цель и срок; сведения о том, кто оплачивает пребывание.",
    "zh": "目的国公司的邀请函，写明访问目的和时长；派出公司的信函也须写明；并说明由谁承担停留费用。"
   }
  },
  {
   "id": "kultur_davet",
   "grup": "amac",
   "kosul": {
    "amac": [
     "kultur"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Organizatörden davet, kültürel hizmet sağlayıcıyla sözleşme ya da sanatsal çalışma daveti: amaç ve süre, iş birliği, masrafları kimin karşıladığı, imzalayanın iletişim bilgisi ve unvanı, tarih ve imza.",
    "en": "Invitation from the organiser, contract with the cultural service provider or invitation to a creative work, stating purpose and length of stay, the cooperation, who pays, the signer's contact details and position, date and signature.",
    "ar": "دعوة من المنظِّم أو عقد مع مقدم الخدمة الثقافية أو دعوة لعمل إبداعي، تذكر الغرض والمدة والتعاون ومن يدفع التكاليف وبيانات الموقّع ومنصبه والتاريخ والتوقيع.",
    "de": "Einladung des Veranstalters, Vertrag mit dem Kulturdienstleister oder Einladung zu einem künstlerischen Werk mit Zweck und Dauer, Zusammenarbeit, Kostenträger, Kontaktdaten und Funktion der unterzeichnenden Person, Datum und Unterschrift.",
    "es": "Invitación del organizador, contrato con el proveedor cultural o invitación a una obra creativa, con motivo y duración, cooperación, quién paga, datos de contacto y cargo del firmante, fecha y firma.",
    "fr": "Invitation de l'organisateur, contrat avec le prestataire culturel ou invitation à une œuvre de création, précisant but et durée du séjour, coopération, prise en charge des frais, coordonnées et fonction du signataire, date et signature.",
    "it": "Invito dell'organizzatore, contratto con il fornitore di servizi culturali o invito a un'opera creativa, con scopo e durata, collaborazione, chi paga, recapiti e qualifica del firmatario, data e firma.",
    "ja": "主催者の招へい状、文化サービス提供者との契約、または創作活動への招へい。目的と期間、協力内容、費用負担者、署名者の連絡先と役職、日付と署名を記載。",
    "nl": "Uitnodiging van de organisator, contract met de culturele dienstverlener of uitnodiging voor een creatief werk, met doel en duur, samenwerking, wie de kosten draagt, contactgegevens en functie van de ondertekenaar, datum en handtekening.",
    "ru": "Приглашение организатора, договор с поставщиком культурных услуг или приглашение к творческой работе с указанием цели и срока, характера сотрудничества, плательщика расходов, контактов и должности подписавшего, даты и подписи.",
    "zh": "主办方邀请函、与文化服务方的合同或创作邀请，写明目的和时长、合作关系、费用承担方、签字人联系方式和职务、日期和签名。"
   }
  },
  {
   "id": "spor_davet",
   "grup": "amac",
   "kosul": {
    "amac": [
     "spor"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Spor kulübü ya da federasyonundan davet veya katılımı gösteren akreditasyon: etkinliğin düzeyi, amaç ve süre, iş birliği, masrafları kimin karşıladığı, imzalayanın iletişim bilgisi, tarih ve imza.",
    "en": "Invitation from the sports club or federation, or accreditation confirming participation, stating the level of the event, purpose and length of stay, cooperation, who pays, the signer's contact details, date and signature.",
    "ar": "دعوة من النادي أو الاتحاد الرياضي أو اعتماد يؤكد المشاركة، يذكر مستوى الفعالية والغرض والمدة والتعاون ومن يدفع وبيانات الموقّع والتاريخ والتوقيع.",
    "de": "Einladung des Sportvereins oder -verbands oder Akkreditierung mit Niveau der Veranstaltung, Zweck und Dauer, Zusammenarbeit, Kostenträger, Kontaktdaten der unterzeichnenden Person, Datum und Unterschrift.",
    "es": "Invitación del club o federación deportiva, o acreditación de participación, con nivel del evento, motivo y duración, cooperación, quién paga, datos de contacto del firmante, fecha y firma.",
    "fr": "Invitation du club ou de la fédération sportive, ou accréditation confirmant la participation, précisant le niveau de l'événement, but et durée du séjour, coopération, prise en charge des frais, coordonnées du signataire, date et signature.",
    "it": "Invito della società o federazione sportiva, o accredito che confermi la partecipazione, con livello dell'evento, scopo e durata, collaborazione, chi paga, recapiti del firmatario, data e firma.",
    "ja": "スポーツクラブ・連盟の招へい状または参加を確認する認定証。大会のレベル、目的と期間、協力内容、費用負担者、署名者の連絡先、日付と署名を記載。",
    "nl": "Uitnodiging van de sportclub of -bond, of accreditatie die deelname bevestigt, met niveau van het evenement, doel en duur, samenwerking, wie betaalt, contactgegevens van de ondertekenaar, datum en handtekening.",
    "ru": "Приглашение спортивного клуба или федерации либо аккредитация с указанием уровня мероприятия, цели и срока, сотрудничества, плательщика расходов, контактов подписавшего, даты и подписи.",
    "zh": "体育俱乐部或协会的邀请函或参赛资格证明，写明赛事级别、目的和时长、合作关系、费用承担方、签字人联系方式、日期和签名。"
   }
  },
  {
   "id": "spor_tr",
   "grup": "amac",
   "kosul": {
    "amac": [
     "spor"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Türkiye'deki spor kulübünüzden ya da federasyonunuzdan destek yazısı.",
    "en": "Supporting letter from your sports club or federation in Türkiye.",
    "ar": "خطاب دعم من ناديك أو اتحادك الرياضي في تركيا.",
    "de": "Unterstützungsschreiben Ihres Sportvereins oder -verbands in der Türkei.",
    "es": "Carta de apoyo de su club o federación deportiva en Türkiye.",
    "fr": "Lettre de soutien de votre club ou fédération sportive en Türkiye.",
    "it": "Lettera di sostegno della sua società o federazione sportiva in Türkiye.",
    "ja": "トルコの所属スポーツクラブまたは連盟の支援レター。",
    "nl": "Steunbrief van uw sportclub of sportbond in Türkiye.",
    "ru": "Письмо поддержки от вашего спортивного клуба или федерации в Турции.",
    "zh": "您在土耳其的体育俱乐部或协会出具的支持信。"
   }
  },
  {
   "id": "egitim_davet",
   "grup": "amac",
   "kosul": {
    "amac": [
     "egitim"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Gidilen ülkedeki üniversite ya da araştırma merkezinden asıl davet mektubu.",
    "en": "Original invitation letter from the university or research centre in the destination country.",
    "ar": "خطاب الدعوة الأصلي من الجامعة أو مركز البحث في بلد الوجهة.",
    "de": "Original-Einladungsschreiben der Hochschule oder Forschungseinrichtung im Zielland.",
    "es": "Carta de invitación original de la universidad o centro de investigación del país de destino.",
    "fr": "Lettre d'invitation originale de l'université ou du centre de recherche du pays de destination.",
    "it": "Lettera d'invito originale dell'università o del centro di ricerca nel paese di destinazione.",
    "ja": "目的地国の大学または研究機関からの招へい状の原本。",
    "nl": "Originele uitnodigingsbrief van de universiteit of het onderzoekscentrum in het land van bestemming.",
    "ru": "Оригинал приглашения от университета или исследовательского центра в стране назначения.",
    "zh": "目的国大学或研究中心的邀请函原件。"
   }
  },
  {
   "id": "egitim_ajans",
   "grup": "amac",
   "kosul": {
    "amac": [
     "egitim"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "AB programı kapsamında desteklendiğinizi gösteren Türkiye Ulusal Ajansı (AB Eğitim ve Gençlik Programları Merkezi) ya da TÜBİTAK yazısı.",
    "en": "Letter from the Turkish National Agency (Centre for EU Education and Youth Programmes) or TÜBİTAK confirming support under an EU programme.",
    "ar": "خطاب من الوكالة الوطنية التركية (مركز برامج الاتحاد الأوروبي للتعليم والشباب) أو من TÜBİTAK يؤكد الدعم ضمن برنامج أوروبي.",
    "de": "Schreiben der Türkischen Nationalagentur (Zentrum für EU-Bildungs- und Jugendprogramme) oder von TÜBİTAK über die Förderung durch ein EU-Programm.",
    "es": "Carta de la Agencia Nacional turca (Centro de Programas de la UE de Educación y Juventud) o de TÜBİTAK que confirme el apoyo de un programa de la UE.",
    "fr": "Lettre de l'Agence nationale turque (Centre des programmes de l'UE pour l'éducation et la jeunesse) ou du TÜBİTAK confirmant le soutien au titre d'un programme de l'UE.",
    "it": "Lettera dell'Agenzia nazionale turca (Centro per i programmi UE per l'istruzione e la gioventù) o di TÜBİTAK che confermi il sostegno di un programma UE.",
    "ja": "EUプログラムの支援を受けていることを確認する、トルコ国家機関（EU教育・青少年プログラムセンター）またはTÜBİTAKの書簡。",
    "nl": "Brief van het Turkse Nationaal Agentschap (Centrum voor EU-onderwijs- en jeugdprogramma's) of van TÜBİTAK die steun via een EU-programma bevestigt.",
    "ru": "Письмо Национального агентства Турции (Центр программ ЕС в сфере образования и молодёжи) или TÜBİTAK о поддержке по программе ЕС.",
    "zh": "土耳其国家署（欧盟教育与青年项目中心）或 TÜBİTAK 出具的、确认获欧盟项目资助的信函。"
   }
  },
  {
   "id": "egitim_isveren",
   "grup": "amac",
   "kosul": {
    "amac": [
     "egitim"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Öğretmen ya da öğretim üyesiyseniz işveren yazısı ve/veya izin onayı.",
    "en": "Employer's letter and/or leave approval if you are a teacher or professor.",
    "ar": "خطاب صاحب العمل و/أو موافقة الإجازة إذا كنت معلمًا أو أستاذًا جامعيًا.",
    "de": "Schreiben des Arbeitgebers und/oder Urlaubsgenehmigung, wenn Sie Lehrkraft oder Hochschullehrer sind.",
    "es": "Carta del empleador y/o permiso si es profesor o docente universitario.",
    "fr": "Lettre de l'employeur et/ou autorisation de congé si vous êtes enseignant ou professeur.",
    "it": "Lettera del datore di lavoro e/o approvazione delle ferie se lei è insegnante o docente.",
    "ja": "教員・大学教員の場合は雇用主の書簡および/または休暇承認書。",
    "nl": "Werkgeversverklaring en/of verlofgoedkeuring als u leraar of docent bent.",
    "ru": "Письмо работодателя и/или подтверждение отпуска, если вы учитель или преподаватель вуза.",
    "zh": "如您是教师或大学教员，需雇主信函和/或准假证明。"
   }
  },
  {
   "id": "tedavi_rapor",
   "grup": "amac",
   "kosul": {
    "amac": [
     "tedavi"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Türkiye'deki doktorunuzdan ya da sağlık kuruluşundan belge.",
    "en": "Certificate from a doctor or medical institution in your country of residence.",
    "ar": "شهادة من طبيب أو مؤسسة طبية في بلد إقامتك.",
    "de": "Bescheinigung eines Arztes oder einer medizinischen Einrichtung in Ihrem Wohnsitzland.",
    "es": "Certificado de un médico o centro sanitario de su país de residencia.",
    "fr": "Certificat d'un médecin ou d'un établissement médical de votre pays de résidence.",
    "it": "Certificato di un medico o di una struttura sanitaria del suo paese di residenza.",
    "ja": "居住国の医師または医療機関の証明書。",
    "nl": "Verklaring van een arts of medische instelling in uw woonland.",
    "ru": "Справка от врача или медицинского учреждения в стране проживания.",
    "zh": "居住国医生或医疗机构出具的证明。"
   }
  },
  {
   "id": "tedavi_kabul",
   "grup": "amac",
   "kosul": {
    "amac": [
     "tedavi"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Tedaviyi yapacak kurumdan, tedaviyi yapabileceğini, sizi kabul edeceğini ve tedavinin maliyetini belirten resmî belge.",
    "en": "Official document from the receiving medical institution confirming it can carry out the treatment, will accept you, and the cost of treatment.",
    "ar": "مستند رسمي من المؤسسة الطبية المستقبِلة يؤكد قدرتها على العلاج وقبولك، ويذكر تكلفة العلاج.",
    "de": "Offizielles Dokument der behandelnden Einrichtung, dass sie die Behandlung durchführen kann, Sie aufnimmt, und mit den Behandlungskosten.",
    "es": "Documento oficial del centro receptor que confirme que puede realizar el tratamiento y le admitirá, con el coste del tratamiento.",
    "fr": "Document officiel de l'établissement d'accueil confirmant qu'il peut assurer le traitement, qu'il vous accueillera, et indiquant son coût.",
    "it": "Documento ufficiale della struttura ricevente che confermi di poter eseguire la cura e di accoglierla, con il costo del trattamento.",
    "ja": "受け入れ医療機関が治療可能で受け入れることを確認し、治療費を記載した公式文書。",
    "nl": "Officieel document van de ontvangende instelling dat zij de behandeling kan uitvoeren en u zal opnemen, met de kosten van de behandeling.",
    "ru": "Официальный документ принимающего медучреждения о том, что оно может провести лечение и примет вас, с указанием стоимости.",
    "zh": "接收医疗机构的正式文件，确认可进行治疗并接收您，并写明治疗费用。"
   }
  },
  {
   "id": "tedavi_para",
   "grup": "amac",
   "kosul": {
    "amac": [
     "tedavi"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Tedaviyi ve ilgili masrafları karşılayacak maddi gücünüzü gösteren belge; varsa ön ödeme belgesi.",
    "en": "Proof of sufficient means to pay for the treatment and related costs; proof of prepayment, if relevant.",
    "ar": "إثبات وسائل مالية كافية لدفع العلاج والنفقات المرتبطة؛ وإثبات الدفع المسبق إن وجد.",
    "de": "Nachweis ausreichender Mittel für Behandlung und Nebenkosten; gegebenenfalls Nachweis einer Vorauszahlung.",
    "es": "Prueba de medios suficientes para pagar el tratamiento y los gastos relacionados; prueba de pago anticipado, si procede.",
    "fr": "Preuve de moyens suffisants pour payer le traitement et les frais liés ; preuve de paiement anticipé, le cas échéant.",
    "it": "Prova di mezzi sufficienti per pagare la cura e le spese connesse; prova di pagamento anticipato, se pertinente.",
    "ja": "治療費と関連費用を支払える十分な資金の証明。前払いがあればその証明。",
    "nl": "Bewijs van voldoende middelen voor de behandeling en bijkomende kosten; zo nodig bewijs van vooruitbetaling.",
    "ru": "Подтверждение достаточных средств на лечение и сопутствующие расходы; при наличии — подтверждение предоплаты.",
    "zh": "足以支付治疗及相关费用的资金证明；如有，预付款证明。"
   }
  },
  {
   "id": "tedavi_yazisma",
   "grup": "amac",
   "kosul": {
    "amac": [
     "tedavi"
    ]
   },
   "kaynak": "hl",
   "ad": {
    "tr": "Varsa gönderen doktorla tedavi edecek hastane arasındaki yazışmalar.",
    "en": "Correspondence between the referring doctor and the receiving hospital, if available.",
    "ar": "المراسلات بين الطبيب المحيل والمستشفى المستقبِل إن وجدت.",
    "de": "Falls vorhanden, Schriftverkehr zwischen überweisendem Arzt und aufnehmendem Krankenhaus.",
    "es": "Si existe, correspondencia entre el médico remitente y el hospital receptor.",
    "fr": "Le cas échéant, correspondance entre le médecin traitant et l'hôpital d'accueil.",
    "it": "Se disponibile, corrispondenza tra il medico inviante e l'ospedale ricevente.",
    "ja": "あれば、紹介元の医師と受け入れ病院とのやりとり。",
    "nl": "Indien beschikbaar, correspondentie tussen de verwijzende arts en het ontvangende ziekenhuis.",
    "ru": "При наличии — переписка между направляющим врачом и принимающей больницей.",
    "zh": "如有，转诊医生与接收医院之间的往来函件。"
   }
  }
 ],
 "uyarilar": [
  {
   "id": "zaman",
   "kosul": null,
   "tur": "kural",
   "kaynak": "turizm",
   "metin": {
    "tr": "Başvuru en erken yolculuktan 6 ay, en geç 15 gün önce yapılabilir. İnceleme süresi 15 gündür; ek inceleme gerekirse 45 güne kadar uzayabilir. Parmak izi için başvuruyu şahsen yaparsınız (12 yaş altı parmak izi vermez).",
    "en": "You can apply at the earliest 6 months and at the latest 15 days before your trip. Processing takes 15 days and can be extended to up to 45 days if further checks are needed. You apply in person to give fingerprints (children under 12 do not).",
    "ar": "يمكنك التقديم قبل الرحلة بـ6 أشهر كحد أقصى و15 يومًا كحد أدنى. تستغرق المعالجة 15 يومًا وقد تمتد حتى 45 يومًا إذا لزم فحص إضافي. يتم التقديم شخصيًا لأخذ البصمات (الأطفال دون 12 عامًا لا يقدمون بصمات).",
    "de": "Sie können frühestens 6 Monate und spätestens 15 Tage vor der Reise beantragen. Die Bearbeitung dauert 15 Tage und kann bei weiterer Prüfung auf bis zu 45 Tage verlängert werden. Für die Fingerabdrücke beantragen Sie persönlich (Kinder unter 12 geben keine ab).",
    "es": "Puede presentar la solicitud como pronto 6 meses y como tarde 15 días antes del viaje. La tramitación tarda 15 días y puede ampliarse hasta 45 si hace falta un examen adicional. Se presenta en persona para tomar las huellas dactilares (los menores de 12 no las dan).",
    "fr": "Vous pouvez déposer la demande au plus tôt 6 mois et au plus tard 15 jours avant le voyage. Le traitement prend 15 jours et peut aller jusqu'à 45 jours en cas d'examen approfondi. Vous déposez en personne pour les empreintes digitales (pas avant 12 ans).",
    "it": "La domanda può essere presentata al più presto 6 mesi e al più tardi 15 giorni prima del viaggio. L'esame richiede 15 giorni e può arrivare a 45 se servono ulteriori verifiche. Si presenta di persona per le impronte digitali (i minori di 12 anni non le lasciano).",
    "ja": "申請は出発の6か月前から15日前までに行えます。審査期間は15日で、追加審査が必要な場合は最長45日まで延びることがあります。指紋採取のため本人が申請します（12歳未満は不要）。",
    "nl": "U kunt ten vroegste 6 maanden en uiterlijk 15 dagen voor de reis aanvragen. De behandeling duurt 15 dagen en kan bij nader onderzoek tot 45 dagen duren. U vraagt persoonlijk aan voor de vingerafdrukken (kinderen onder 12 geven die niet).",
    "ru": "Подать заявление можно не раньше чем за 6 месяцев и не позже чем за 15 дней до поездки. Рассмотрение занимает 15 дней и при дополнительной проверке может продлиться до 45 дней. Подача — лично, для сдачи отпечатков пальцев (дети до 12 лет их не сдают).",
    "zh": "最早可在出发前 6 个月、最晚在出发前 15 天递交申请。审理需 15 天，如需进一步审查最长可延至 45 天。须本人递交以采集指纹（12 岁以下儿童免采）。"
   }
  },
  {
   "id": "k90",
   "kosul": null,
   "tur": "kural",
   "kaynak": "k90",
   "metin": {
    "tr": "Kısa süreli Schengen vizesiyle herhangi bir 180 günlük dönemde en fazla 90 gün kalabilirsiniz.",
    "en": "With a short-stay Schengen visa you may stay at most 90 days in any 180-day period.",
    "ar": "بتأشيرة شنغن قصيرة الإقامة يمكنك البقاء 90 يومًا كحد أقصى خلال أي فترة مدتها 180 يومًا.",
    "de": "Mit einem Schengen-Visum für kurzfristige Aufenthalte dürfen Sie höchstens 90 Tage innerhalb eines Zeitraums von 180 Tagen bleiben.",
    "es": "Con un visado Schengen de estancia corta puede permanecer como máximo 90 días en cualquier periodo de 180 días.",
    "fr": "Avec un visa Schengen de court séjour, vous pouvez rester au maximum 90 jours sur toute période de 180 jours.",
    "it": "Con un visto Schengen di breve durata può restare al massimo 90 giorni in qualsiasi periodo di 180 giorni.",
    "ja": "シェンゲン短期滞在ビザでは、任意の180日間に最大90日まで滞在できます。",
    "nl": "Met een Schengenvisum voor kort verblijf mag u hoogstens 90 dagen in elke periode van 180 dagen blijven.",
    "ru": "По краткосрочной шенгенской визе можно находиться не более 90 дней в любой период 180 дней.",
    "zh": "持申根短期签证，在任何 180 天内最多停留 90 天。"
   }
  },
  {
   "id": "uzun",
   "kosul": {
    "sure": [
     "uzun"
    ]
   },
   "tur": "kural",
   "kaynak": "k90",
   "metin": {
    "tr": "90 günden uzun kalış kısa süreli Schengen vizesiyle olmaz; gideceğiniz ülkenin ulusal (uzun süreli) vize ya da oturum izni kurallarına bakın. Bu sihirbazın listesi o başvurular için geçerli değildir.",
    "en": "Stays longer than 90 days are not possible with a short-stay Schengen visa; check the destination country's national (long-stay) visa or residence permit rules. This checklist does not apply to those applications.",
    "ar": "الإقامة لأكثر من 90 يومًا غير ممكنة بتأشيرة شنغن قصيرة الإقامة؛ راجع قواعد بلد الوجهة للتأشيرة الوطنية (طويلة الإقامة) أو تصريح الإقامة. هذه القائمة لا تنطبق على تلك الطلبات.",
    "de": "Aufenthalte über 90 Tage sind mit einem Schengen-Visum für kurzfristige Aufenthalte nicht möglich; prüfen Sie die Regeln des Ziellandes für nationale Visa (Langzeitvisa) oder Aufenthaltstitel. Diese Liste gilt dafür nicht.",
    "es": "Una estancia de más de 90 días no es posible con un visado Schengen de estancia corta; consulte las normas del país de destino sobre visado nacional (larga duración) o permiso de residencia. Esta lista no se aplica a esas solicitudes.",
    "fr": "Un séjour de plus de 90 jours n'est pas possible avec un visa Schengen de court séjour ; consultez les règles du pays de destination pour le visa national (long séjour) ou le titre de séjour. Cette liste ne s'applique pas à ces demandes.",
    "it": "Un soggiorno oltre 90 giorni non è possibile con un visto Schengen di breve durata; consulti le regole del paese di destinazione per il visto nazionale (lunga durata) o il permesso di soggiorno. Questo elenco non vale per tali domande.",
    "ja": "90日を超える滞在はシェンゲン短期滞在ビザではできません。目的地国の国内（長期）ビザまたは在留許可の規則を確認してください。このリストはそれらの申請には適用されません。",
    "nl": "Een verblijf langer dan 90 dagen kan niet met een Schengenvisum voor kort verblijf; bekijk de regels van het land van bestemming voor een nationaal visum (lang verblijf) of verblijfsvergunning. Deze lijst geldt daar niet voor.",
    "ru": "Пребывание дольше 90 дней по краткосрочной шенгенской визе невозможно; смотрите правила страны назначения о национальной (долгосрочной) визе или виде на жительство. Этот список к таким заявлениям не относится.",
    "zh": "申根短期签证不能停留超过 90 天；请查看目的国的国家（长期）签证或居留许可规定。本清单不适用于此类申请。"
   }
  },
  {
   "id": "ortak",
   "kosul": null,
   "tur": "kural",
   "kaynak": "hl",
   "metin": {
    "tr": "Bu liste AB'nin Türkiye'deki Schengen konsoloslukları için belirlediği ortak (uyumlaştırılmış) belge listesine dayanır.",
    "en": "This list is based on the EU's harmonised list of supporting documents for Schengen consulates in Türkiye.",
    "ar": "تستند هذه القائمة إلى قائمة الاتحاد الأوروبي الموحدة للمستندات الخاصة بقنصليات شنغن في تركيا.",
    "de": "Diese Liste beruht auf der harmonisierten EU-Liste der Belege für die Schengen-Konsulate in der Türkei.",
    "es": "Esta lista se basa en la lista armonizada de la UE de documentos justificativos para los consulados Schengen en Türkiye.",
    "fr": "Cette liste repose sur la liste harmonisée de l'UE des justificatifs pour les consulats Schengen en Türkiye.",
    "it": "L'elenco si basa sull'elenco armonizzato UE dei documenti giustificativi per i consolati Schengen in Türkiye.",
    "ja": "このリストは、トルコにあるシェンゲン各国領事館向けのEU共通（調和）書類リストに基づいています。",
    "nl": "Deze lijst is gebaseerd op de geharmoniseerde EU-lijst van bewijsstukken voor Schengenconsulaten in Türkiye.",
    "ru": "Список основан на гармонизированном перечне документов ЕС для шенгенских консульств в Турции.",
    "zh": "本清单依据欧盟为土耳其境内申根领事馆制定的统一证明文件清单。"
   }
  },
  {
   "id": "ulke_liste",
   "kosul": null,
   "tur": "oneri",
   "kaynak": null,
   "metin": {
    "tr": "Başvurudan önce gideceğiniz ülkenin resmî vize sayfasındaki ve yetkili aracı kurumundaki güncel listeyi de kontrol edin; konsolosluk ayrıca belge isteyebilir.",
    "en": "Before applying, also check the current list on the destination country's official visa page and with its authorised visa centre; the consulate may ask for more documents.",
    "ar": "قبل التقديم، راجع أيضًا القائمة الحالية في صفحة التأشيرات الرسمية لبلد الوجهة ولدى مركز التأشيرات المعتمد؛ وقد تطلب القنصلية مستندات إضافية.",
    "de": "Prüfen Sie vor dem Antrag auch die aktuelle Liste auf der offiziellen Visaseite des Ziellandes und beim zugelassenen Visazentrum; das Konsulat kann weitere Unterlagen verlangen.",
    "es": "Antes de solicitar, compruebe también la lista vigente en la página oficial de visados del país de destino y en su centro de visados autorizado; el consulado puede pedir más documentos.",
    "fr": "Avant de déposer, vérifiez aussi la liste actuelle sur la page visa officielle du pays de destination et auprès de son centre de visas agréé ; le consulat peut demander d'autres documents.",
    "it": "Prima della domanda controlli anche l'elenco aggiornato sulla pagina ufficiale visti del paese di destinazione e presso il suo centro visti autorizzato; il consolato può chiedere altri documenti.",
    "ja": "申請前に、目的地国の公式ビザページと認定ビザセンターの最新リストも確認してください。領事館が追加書類を求めることがあります。",
    "nl": "Controleer voor de aanvraag ook de actuele lijst op de officiële visumpagina van het land van bestemming en bij het erkende visumcentrum; het consulaat kan meer documenten vragen.",
    "ru": "Перед подачей проверьте и актуальный список на официальной визовой странице страны назначения и в её уполномоченном визовом центре; консульство может запросить дополнительные документы.",
    "zh": "递交前，请同时查看目的国官方签证页面及其授权签证中心的最新清单；领事馆可能要求补充材料。"
   }
  },
  {
   "id": "sahte",
   "kosul": null,
   "tur": "oneri",
   "kaynak": null,
   "metin": {
    "tr": "Randevuyu ve ödemeyi yalnızca resmî site ya da yetkili aracı kurum üzerinden yapın. Emin olmadığınız siteyi \"Bu site resmi mi?\" aracıyla kontrol edin.",
    "en": "Book appointments and pay only through the official website or the authorised visa centre. Check any site you are unsure about with the \"Is this site official?\" tool.",
    "ar": "احجز المواعيد وادفع فقط عبر الموقع الرسمي أو مركز التأشيرات المعتمد. تحقق من أي موقع تشك فيه بأداة «هل هذا الموقع رسمي؟».",
    "de": "Buchen und bezahlen Sie Termine nur über die offizielle Website oder das zugelassene Visazentrum. Prüfen Sie unsichere Seiten mit dem Werkzeug „Ist diese Seite offiziell?“.",
    "es": "Reserve citas y pague solo a través del sitio oficial o del centro de visados autorizado. Compruebe cualquier sitio dudoso con la herramienta «¿Es oficial este sitio?».",
    "fr": "Ne réservez et ne payez qu'auprès du site officiel ou du centre de visas agréé. Vérifiez tout site douteux avec l'outil « Ce site est-il officiel ? ».",
    "it": "Prenoti e paghi solo tramite il sito ufficiale o il centro visti autorizzato. Verifichi i siti dubbi con lo strumento «Questo sito è ufficiale?».",
    "ja": "予約と支払いは公式サイトまたは認定ビザセンターでのみ行ってください。不安なサイトは「このサイトは公式？」ツールで確認しましょう。",
    "nl": "Boek en betaal afspraken alleen via de officiële website of het erkende visumcentrum. Controleer twijfelachtige sites met de tool \"Is deze site officieel?\".",
    "ru": "Записывайтесь и платите только через официальный сайт или уполномоченный визовый центр. Сомнительный сайт проверьте инструментом «Это официальный сайт?».",
    "zh": "只通过官方网站或授权签证中心预约和付款。对可疑网站，请用“这个网站是官方的吗？”工具核实。"
   }
  },
  {
   "id": "meslek_diger",
   "kosul": {
    "meslek": [
     "diger"
    ]
   },
   "tur": "oneri",
   "kaynak": null,
   "metin": {
    "tr": "Ortak listede durumunuza özel bir belge yok. Geliriniz yoksa masraflarınızı kimin karşılayacağını gösteren belgeyi konsolosluğa ya da aracı kuruma sorun.",
    "en": "The harmonised list has no specific document for your situation. If you have no income of your own, ask the consulate or visa centre how to prove who covers your costs.",
    "ar": "لا تتضمن القائمة الموحدة مستندًا خاصًا بوضعك. إن لم يكن لك دخل خاص، اسأل القنصلية أو مركز التأشيرات كيف تثبت من يتحمل نفقاتك.",
    "de": "Die harmonisierte Liste nennt für Ihre Situation kein besonderes Dokument. Wenn Sie kein eigenes Einkommen haben, fragen Sie Konsulat oder Visazentrum, wie Sie nachweisen, wer Ihre Kosten trägt.",
    "es": "La lista armonizada no prevé un documento específico para su situación. Si no tiene ingresos propios, pregunte al consulado o al centro de visados cómo demostrar quién cubre sus gastos.",
    "fr": "La liste harmonisée ne prévoit pas de document propre à votre situation. Sans revenu personnel, demandez au consulat ou au centre de visas comment prouver qui prend en charge vos frais.",
    "it": "L'elenco armonizzato non prevede un documento specifico per la sua situazione. Se non ha un reddito proprio, chieda al consolato o al centro visti come dimostrare chi copre le spese.",
    "ja": "共通リストにはあなたの状況に特化した書類がありません。自身の収入がない場合は、費用負担者の証明方法を領事館またはビザセンターに確認してください。",
    "nl": "De geharmoniseerde lijst noemt geen specifiek document voor uw situatie. Hebt u geen eigen inkomen, vraag dan het consulaat of visumcentrum hoe u aantoont wie uw kosten draagt.",
    "ru": "В гармонизированном списке нет отдельного документа для вашей ситуации. Если у вас нет собственного дохода, уточните в консульстве или визовом центре, как подтвердить, кто оплачивает ваши расходы.",
    "zh": "统一清单中没有针对您情况的专门文件。如您没有个人收入，请向领事馆或签证中心询问如何证明由谁承担费用。"
   }
  }
 ],
 "sonuclar": {
  "DE": {
   "ad": "Almanya",
   "basvuru_ref": "basvuru/ulkeler.json#DE",
   "resmi": {
    "ad": "Almanya'nın Türkiye temsilcilikleri, Vize başvurusu",
    "url": "https://tuerkei.diplo.de/tr-de/service/05-visaeinreise/2729790-2729790"
   },
   "nereye": "Schengen vizesi başvuruları, Almanya'nın vize bölümleri adına yalnızca iDATA tarafından alınır.",
   "araci": {
    "ad": "iDATA",
    "alan": "idata.com.tr"
   },
   "alanlar": [
    "diplo.de",
    "idata.com.tr"
   ],
   "rehber": "#basvuru-de"
  },
  "IT": {
   "ad": "İtalya",
   "basvuru_ref": "basvuru/ulkeler.json#IT",
   "resmi": {
    "ad": "İtalya Ankara Büyükelçiliği, Dove chiedere un visto",
    "url": "https://ambankara.esteri.it/it/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/dove-chiedere-un-visto/"
   },
   "nereye": "Vize başvuruları İtalya temsilciliklerinin yetkilendirdiği iDATA merkezlerinden yapılır.",
   "araci": {
    "ad": "iDATA",
    "alan": "idata.com.tr"
   },
   "alanlar": [
    "esteri.it",
    "idata.com.tr"
   ],
   "rehber": "#basvuru-it"
  },
  "ES": {
   "ad": "İspanya",
   "basvuru_ref": "basvuru/ulkeler.json#ES",
   "resmi": {
    "ad": "İspanya İstanbul Başkonsolosluğu, vize başvuru yeri",
    "url": "https://www.exteriores.gob.es/Consulados/estambul/es/ServiciosConsulares/Paginas/index.aspx?scco=Turqu%c3%ada&scd=141&scca=Visados&scs=Lugar+de+presentaci%c3%b3n+de+solicitudes+de+visado"
   },
   "nereye": "Başvurular BLS International ofislerine, BLS'nin kendi sitesinden alınan randevuyla yapılır; BLS hizmet bedeli ayrıca ödenir.",
   "araci": {
    "ad": "BLS International",
    "alan": "blsspainvisa.com",
    "url": "https://turkey.blsspainvisa.com/"
   },
   "alanlar": [
    "exteriores.gob.es",
    "blsspainvisa.com"
   ],
   "rehber": "#basvuru-es"
  },
  "FR": {
   "ad": "Fransa",
   "basvuru_ref": "basvuru/ulkeler.json#FR",
   "resmi": {
    "ad": "Fransa'nın Türkiye Büyükelçiliği, Vize Başvurusu",
    "url": "https://tr.diplomatie.gouv.fr/tr/demander-un-visa"
   },
   "nereye": "Başvuru formu France-Visas portalında doldurulur, dosya bağlı olduğunuz vize merkezine teslim edilir. Hangi merkeze gideceğiniz France-Visas'ta gösterilir.",
   "araci": null,
   "alanlar": [
    "france-visas.gouv.fr",
    "diplomatie.gouv.fr"
   ],
   "rehber": "#basvuru-fr"
  },
  "NL": {
   "ad": "Hollanda",
   "basvuru_ref": "basvuru/ulkeler.json#NL",
   "resmi": {
    "ad": "Netherlands Worldwide, Applying for a Schengen visa in Türkiye",
    "url": "https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-turkiye"
   },
   "nereye": "Başvuru formu Hollanda Dışişleri'nin çevrimiçi sisteminde doldurulur, dosya VFS Global merkezine teslim edilir.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com",
    "url": "https://visa.vfsglobal.com/tur/"
   },
   "alanlar": [
    "netherlandsworldwide.nl",
    "mfaservices.nl",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-nl"
  },
  "GR": {
   "ad": "Yunanistan",
   "basvuru_ref": "basvuru/ulkeler.json#GR",
   "resmi": {
    "ad": "Yunanistan Dışişleri, Türkiye vize sayfası",
    "url": "https://www.mfa.gr/turkey/visas.html?lang=extra1&amp=&mission=ank"
   },
   "nereye": "Yunanistan, Türkiye'deki tüm Schengen vizesi başvurularının alınmasını Kosmos Vize'ye devretmiştir.",
   "araci": {
    "ad": "Kosmos Vize",
    "alan": "kosmosvize.com.tr"
   },
   "alanlar": [
    "mfa.gr",
    "kosmosvize.com.tr"
   ],
   "rehber": "#basvuru-gr"
  },
  "PL": {
   "ad": "Polonya",
   "basvuru_ref": "basvuru/ulkeler.json#PL",
   "resmi": {
    "ad": "Polonya'nın Türkiye temsilcilikleri, Schengen vizesi başvurusu",
    "url": "https://www.gov.pl/web/turkiye/schengen-vizesi-c-tipi-vize-basvurusunda-bulunmak-istiyorum-1"
   },
   "nereye": "Başvuru formu e-konsulat.gov.pl'de doldurulur, dosya VFS Global merkezine teslim edilir.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com",
    "url": "https://visa.vfsglobal.com/tur/"
   },
   "alanlar": [
    "gov.pl",
    "vfsglobal.com",
    "vfshelpline.com"
   ],
   "rehber": "#basvuru-pl"
  },
  "CZ": {
   "ad": "Çekya",
   "basvuru_ref": "basvuru/ulkeler.json#CZ",
   "resmi": {
    "ad": "Çekya Ankara Büyükelçiliği, Visas",
    "url": "https://mzv.gov.cz/ankara/en/visa_and_consular_information/visas/index.html"
   },
   "nereye": "Schengen vizesi başvuruları VFS Global merkezlerinden yapılır; başvurunun durumu frs.gov.cz'den sorgulanır.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com",
    "url": "https://visa.vfsglobal.com/tur/"
   },
   "alanlar": [
    "mzv.gov.cz",
    "frs.gov.cz",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-cz"
  },
  "BE": {
   "ad": "Belçika",
   "basvuru_ref": "basvuru/ulkeler.json#BE",
   "resmi": {
    "ad": "Belçika'nın Türkiye Büyükelçiliği, Visa for Belgium",
    "url": "https://turkiye.diplomatie.belgium.be/en/travel-belgium/visa-belgium"
   },
   "nereye": "Başvuru formu Visa on Web'de (visaonweb.diplomatie.be) doldurulur, dosya VFS Global merkezine teslim edilir.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com",
    "url": "https://visa.vfsglobal.com/tur/"
   },
   "alanlar": [
    "diplomatie.belgium.be",
    "diplomatie.be",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-be"
  },
  "HU": {
   "ad": "Macaristan",
   "basvuru_ref": "basvuru/ulkeler.json#HU",
   "resmi": {
    "ad": "Macaristan İstanbul Başkonsolosluğu, Tourist",
    "url": "https://istanbul.mfa.gov.hu/en/turistik-amac"
   },
   "nereye": "Turistik vize başvuruları AS Visa Solutions merkezlerinden yapılır.",
   "araci": {
    "ad": "AS Visa Solutions",
    "alan": "as-visa.com"
   },
   "alanlar": [
    "mfa.gov.hu",
    "as-visa.com"
   ],
   "rehber": "#basvuru-hu"
  },
  "AT": {
   "ad": "Avusturya",
   "basvuru_ref": "basvuru/ulkeler.json#AT",
   "resmi": {
    "ad": "Avusturya İstanbul Başkonsolosluğu, Wie stelle ich einen Antrag?",
    "url": "https://www.bmeia.gv.at/gk-istanbul/reisen-nach-oesterreich/einreise-und-aufenthalt/wie-stelle-ich-einen-antrag"
   },
   "nereye": "Avusturya'nın Türkiye'deki tüm vize işlerini İstanbul Başkonsolosluğu yürütür; bütün vize başvuruları VFS Global üzerinden yapılır (İstanbul, Bursa, Edirne, Ankara, Antalya, İzmir, Muğla-Bodrum, Gaziantep, Trabzon).",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "bmeia.gv.at",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-at"
  },
  "CH": {
   "ad": "İsviçre",
   "basvuru_ref": "basvuru/ulkeler.json#CH",
   "resmi": {
    "ad": "İsviçre'nin Türkiye temsilcilikleri, Visa – Entry to and residence in Switzerland",
    "url": "https://www.schweiz-tuerkei.eda.admin.ch/en/visa-entry-to-and-residence-in-switzerland"
   },
   "nereye": "90 güne kadar Schengen vizesi için randevu alınır ve başvuru, İsviçre'nin dış hizmet sağlayıcısı VFS Global üzerinden yapılır.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "eda.admin.ch",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-ch"
  },
  "PT": {
   "ad": "Portekiz",
   "basvuru_ref": "basvuru/ulkeler.json#PT",
   "resmi": {
    "ad": "Portekiz Ankara Büyükelçiliği, Konsolosluk Bölümü genel bilgi",
    "url": "https://ancara.embaixadaportugal.mne.gov.pt/pt/seccao-consular/informacao-geral"
   },
   "nereye": "Schengen vizesi randevusu Portekiz Dışişleri'nin E-Visa portalından (pedidodevistos.mne.gov.pt) alınır; başvuru Ankara Büyükelçiliği Konsolosluk Bölümü'ne yapılır. Resmî sayfada aracı kurum adı geçmez.",
   "araci": null,
   "alanlar": [
    "mne.gov.pt"
   ],
   "rehber": "#basvuru-pt"
  },
  "DK": {
   "ad": "Danimarka",
   "basvuru_ref": "basvuru/ulkeler.json#DK",
   "resmi": {
    "ad": "Danimarka'nın Türkiye temsilciliği",
    "url": "https://um.dk/tyrkiet"
   },
   "nereye": "Başvuru için VFS Global'den randevu alınır; başvurular VFS Global'in Türkiye'deki merkezlerinde yapılır.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "um.dk",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-dk"
  },
  "SE": {
   "ad": "İsveç",
   "basvuru_ref": "basvuru/ulkeler.json#SE",
   "resmi": {
    "ad": "İsveç İstanbul Başkonsolosluğu, How to apply?",
    "url": "https://www.swedenabroad.se/en/about-sweden-non-swedish-citizens/turkey/going-to-sweden/visiting-sweden/applying-for-a-visa-in-istanbul/"
   },
   "nereye": "İsveç İstanbul Başkonsolosluğu dış hizmet sağlayıcı VFS Global ile çalışır. Vize başvurusu yalnızca VFS Global'in İstanbul, Ankara, İzmir ve Antalya ofislerine yapılır; başkonsolosluğa doğrudan başvurulamaz.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "swedenabroad.se",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-se"
  },
  "NO": {
   "ad": "Norveç",
   "basvuru_ref": "basvuru/ulkeler.json#NO",
   "resmi": {
    "ad": "Norveç Ankara Büyükelçiliği, Visitor's visa",
    "url": "https://www.norway.no/en/turkiye/services-info/visitors-visa-res-permit/visitors-visa/"
   },
   "nereye": "Önce çevrimiçi kayıt ve ödeme yapılır; tüm vize ve oturum başvuruları VFS Global başvuru merkezlerinden birine teslim edilir.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "norway.no",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-no"
  },
  "FI": {
   "ad": "Finlandiya",
   "basvuru_ref": "basvuru/ulkeler.json#FI",
   "resmi": {
    "ad": "Finlandiya Ankara Büyükelçiliği, Viisumi ja oleskelulupa Suomeen",
    "url": "https://finlandabroad.fi/web/tur/viisumi-ja-oleskelulupa-suomeen"
   },
   "nereye": "Vize işlerinde VFS Global'in yürüttüğü vize merkezleri Ankara, İstanbul, İzmir ve Antalya'da hizmet verir; vize sorularını da VFS Global yanıtlar.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "finlandabroad.fi",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-fi"
  },
  "SI": {
   "ad": "Slovenya",
   "basvuru_ref": "basvuru/ulkeler.json#SI",
   "resmi": {
    "ad": "Slovenya Ankara Büyükelçiliği, Visa information",
    "url": "https://www.gov.si/en/representations/embassy-ankara/visa-information/"
   },
   "nereye": "Vize başvurusu Slovenya Ankara Büyükelçiliği'ne, Türkiye'deki VFS Global merkezlerine ya da İstanbul'daki AS Visa merkezine yapılabilir.",
   "araci": {
    "ad": "VFS Global, AS Visa",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "gov.si",
    "vfsglobal.com",
    "as-visa.com"
   ],
   "rehber": "#basvuru-si"
  },
  "SK": {
   "ad": "Slovakya",
   "basvuru_ref": "basvuru/ulkeler.json#SK",
   "resmi": {
    "ad": "Slovakya Ankara Büyükelçiliği, How to Apply for a Schengen Visa in Türkiye",
    "url": "https://www.mzv.sk/web/ankara-en/visa-and-services/applying-in-turkiye"
   },
   "nereye": "Başvuru yeri ikamet edilen ile göre değişir. Ankara ve Antalya bölgesindeki iller: BLS ve VFS Global vize merkezleri. İstanbul ve İzmir bölgesindeki iller (ör. İstanbul, İzmir, Bursa, Edirne, Kocaeli, Muğla): Slovakya İstanbul Başkonsolosluğu. Hangi ilin nereye bağlı olduğu resmî sayfada listelenir.",
   "araci": {
    "ad": "BLS, VFS Global",
    "alan": "blsslovakiavisa.com"
   },
   "alanlar": [
    "mzv.sk",
    "blsslovakiavisa.com",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-sk"
  },
  "HR": {
   "ad": "Hırvatistan",
   "basvuru_ref": "basvuru/ulkeler.json#HR",
   "resmi": {
    "ad": "Hırvatistan Dışişleri, Applying for a Schengen visa for Croatia",
    "url": "https://mvep.gov.hr/consular-information-259678/visas-264601/issuance-procedure-264602/applying-for-a-schengen-visa-for-croatia-264603/264603"
   },
   "nereye": "Başvuru yetkili Hırvatistan büyükelçiliği/konsolosluğuna ya da VFS Global vize başvuru merkezine yapılır; Türkiye'de VFS Global merkezleri vardır.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "mvep.gov.hr",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-hr"
  },
  "MT": {
   "ad": "Malta",
   "basvuru_ref": "basvuru/ulkeler.json#MT",
   "resmi": {
    "ad": "Malta'nın Türkiye temsilcilikleri, Services",
    "url": "https://missions.foreign.gov.mt/embassies/turkiye/services/"
   },
   "nereye": "Malta İstanbul Başkonsolosluğu, Türkiye'deki VFS Global ofisleri üzerinden yapılan vize başvurularını kabul eder; başvuru için randevu gerekir.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "foreign.gov.mt",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-mt"
  },
  "LU": {
   "ad": "Lüksemburg",
   "basvuru_ref": "basvuru/ulkeler.json#LU",
   "resmi": {
    "ad": "Lüksemburg Ankara Büyükelçiliği, Visa to Luxembourg",
    "url": "https://ankara.mae.lu/en/service_citoyens/visa-to-luxembourg.html"
   },
   "nereye": "Tüm vize türleri için başvuru VFS Global'in İstanbul, Ankara, İzmir, Gaziantep ve Antalya ofislerine yapılır. Başvuru yolculuktan en az 15 gün önce, en erken 6 ay önce yapılmalıdır.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "mae.lu",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-lu"
  },
  "BG": {
   "ad": "Bulgaristan",
   "basvuru_ref": "basvuru/ulkeler.json#BG",
   "resmi": {
    "ad": "Bulgaristan Ankara Büyükelçiliği, Consular services",
    "url": "https://www.mfa.bg/en/embassies/turkey/messages/39674"
   },
   "nereye": "Bulgaristan C tipi (Schengen) vize başvuruları yalnızca VFS Global vize merkezlerine yapılır (Ankara, Bursa, Edirne, Gaziantep, İstanbul). Büyükelçiliğin 23 Ekim 2025 duyurusu da C vizelerinin VFS Global ofislerinde alındığını teyit eder.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "mfa.bg",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-bg"
  },
  "RO": {
   "ad": "Romanya",
   "basvuru_ref": "basvuru/ulkeler.json#RO",
   "resmi": {
    "ad": "Romanya Ankara Büyükelçiliği, Informaţii privind viza română",
    "url": "https://ankara.mae.ro/node/847"
   },
   "nereye": "Vize başvurusu Romanya Dışişleri'nin E-VIZA portalından (evisa.mae.ro) yapılır; dosya onaylanınca büyükelçilik gişesi için randevu verilir. Büyükelçilik vize başvurusu için hiçbir aracı firmayı yetkilendirmemiştir.",
   "araci": null,
   "alanlar": [
    "mae.ro"
   ],
   "rehber": "#basvuru-ro"
  },
  "IS": {
   "ad": "İzlanda",
   "basvuru_ref": "basvuru/ulkeler.json#IS",
   "resmi": {
    "ad": "İzlanda devlet portalı, Where to apply (Schengen)",
    "url": "https://island.is/en/get-a-visa/where-to-apply-schengen"
   },
   "nereye": "Türkiye'de İzlanda'yı Danimarka Ankara Büyükelçiliği temsil eder; başvuru VFS Global ofisine yapılır.",
   "araci": {
    "ad": "VFS Global",
    "alan": "vfsglobal.com"
   },
   "alanlar": [
    "island.is",
    "um.dk",
    "vfsglobal.com"
   ],
   "rehber": "#basvuru-is"
  }
 },
 "diller": [
  "tr",
  "en",
  "ar",
  "de",
  "es",
  "fr",
  "it",
  "ja",
  "nl",
  "ru",
  "zh"
 ]
};
const WZ_UI = {
  tr:{t:"Vize başvuru sihirbazı",d:"Birkaç soruya cevap verin; size özel evrak listesini, başvuru yerini ve uyarıları görün.",step:"Adım {n} / {m}",back:"Geri",restart:"Baştan başla",res:"Size özel sonuç",docs:"Evrak listesi",where:"Başvuru nereye yapılır?",warn:"Bilmeniz gerekenler",src:"Kaynak",print:"Yazdır",country:"Ülke sayfası",addr:"Resmi adresler ve alan adları",check:"Hazırladıklarınızı işaretleyin; işaretler yalnızca bu cihazda kalır.",done:"{a} / {b} hazır",lang:"Bu sihirbaz şimdilik Türkçe ve İngilizce."},
  en:{t:"Visa application wizard",d:"Answer a few questions and get your own document list, where to apply and what to watch out for.",step:"Step {n} of {m}",back:"Back",restart:"Start over",res:"Your result",docs:"Document list",where:"Where to apply?",warn:"Good to know",src:"Source",print:"Print",country:"Country page",addr:"Official addresses and domains",check:"Tick what you have ready; ticks stay on this device only.",done:"{a} of {b} ready",lang:"This wizard is available in Turkish and English for now."}
};
Object.assign(WZ_UI, {"de": {"t": "Visum-Assistent", "d": "Beantworten Sie einige Fragen: Ihre Unterlagenliste, wo Sie beantragen und worauf Sie achten müssen.", "step": "Schritt {n} von {m}", "back": "Zurück", "restart": "Neu starten", "res": "Ihr Ergebnis", "docs": "Unterlagenliste", "where": "Wo beantragen?", "warn": "Gut zu wissen", "src": "Quelle", "print": "Drucken", "country": "Länderseite", "addr": "Offizielle Adressen und Domains", "check": "Haken Sie ab, was Sie haben; die Haken bleiben nur auf diesem Gerät.", "done": "{a} von {b} bereit", "tip": "Empfehlung"}, "fr": {"t": "Assistant de demande de visa", "d": "Répondez à quelques questions : votre liste de documents, où déposer la demande et les points d'attention.", "step": "Étape {n} sur {m}", "back": "Retour", "restart": "Recommencer", "res": "Votre résultat", "docs": "Liste des documents", "where": "Où déposer la demande ?", "warn": "Bon à savoir", "src": "Source", "print": "Imprimer", "country": "Page du pays", "addr": "Adresses et domaines officiels", "check": "Cochez ce qui est prêt ; les coches restent sur cet appareil.", "done": "{a} sur {b} prêts", "tip": "Conseil"}, "nl": {"t": "Visumaanvraag-wizard", "d": "Beantwoord een paar vragen: je documentenlijst, waar je aanvraagt en waar je op moet letten.", "step": "Stap {n} van {m}", "back": "Terug", "restart": "Opnieuw beginnen", "res": "Jouw resultaat", "docs": "Documentenlijst", "where": "Waar aanvragen?", "warn": "Goed om te weten", "src": "Bron", "print": "Afdrukken", "country": "Landpagina", "addr": "Officiële adressen en domeinen", "check": "Vink aan wat klaar is; vinkjes blijven alleen op dit apparaat.", "done": "{a} van {b} klaar", "tip": "Tip"}, "es": {"t": "Asistente de solicitud de visado", "d": "Responda unas preguntas: su lista de documentos, dónde solicitar y qué tener en cuenta.", "step": "Paso {n} de {m}", "back": "Atrás", "restart": "Empezar de nuevo", "res": "Su resultado", "docs": "Lista de documentos", "where": "¿Dónde solicitar?", "warn": "Conviene saber", "src": "Fuente", "print": "Imprimir", "country": "Página del país", "addr": "Direcciones y dominios oficiales", "check": "Marque lo que tiene listo; las marcas solo quedan en este dispositivo.", "done": "{a} de {b} listos", "tip": "Recomendación"}, "it": {"t": "Procedura guidata visto", "d": "Rispondi a poche domande: la tua lista di documenti, dove presentare la domanda e a cosa fare attenzione.", "step": "Passo {n} di {m}", "back": "Indietro", "restart": "Ricomincia", "res": "Il tuo risultato", "docs": "Lista dei documenti", "where": "Dove presentare la domanda?", "warn": "Da sapere", "src": "Fonte", "print": "Stampa", "country": "Pagina del paese", "addr": "Indirizzi e domini ufficiali", "check": "Spunta ciò che hai pronto; le spunte restano solo su questo dispositivo.", "done": "{a} di {b} pronti", "tip": "Consiglio"}, "ru": {"t": "Мастер визовой заявки", "d": "Ответьте на несколько вопросов: ваш список документов, куда подавать и на что обратить внимание.", "step": "Шаг {n} из {m}", "back": "Назад", "restart": "Начать заново", "res": "Ваш результат", "docs": "Список документов", "where": "Куда подавать?", "warn": "Полезно знать", "src": "Источник", "print": "Печать", "country": "Страница страны", "addr": "Официальные адреса и домены", "check": "Отмечайте готовое; отметки хранятся только на этом устройстве.", "done": "Готово {a} из {b}", "tip": "Совет"}, "ar": {"t": "معالج طلب التأشيرة", "d": "أجب عن بعض الأسئلة: قائمة مستنداتك ومكان التقديم وما يجب الانتباه إليه.", "step": "الخطوة {n} من {m}", "back": "رجوع", "restart": "البدء من جديد", "res": "نتيجتك", "docs": "قائمة المستندات", "where": "أين يتم التقديم؟", "warn": "من المفيد معرفته", "src": "المصدر", "print": "طباعة", "country": "صفحة الدولة", "addr": "العناوين والنطاقات الرسمية", "check": "ضع علامة على ما جهّزته؛ تبقى العلامات على هذا الجهاز فقط.", "done": "{a} من {b} جاهز", "tip": "نصيحة"}, "zh": {"t": "签证申请向导", "d": "回答几个问题：获取您的材料清单、申请地点和注意事项。", "step": "第 {n} 步，共 {m} 步", "back": "返回", "restart": "重新开始", "res": "您的结果", "docs": "材料清单", "where": "在哪里申请？", "warn": "须知", "src": "来源", "print": "打印", "country": "国家页面", "addr": "官方地址和域名", "check": "勾选已准备好的材料；勾选仅保存在本设备。", "done": "已准备 {a}/{b}", "tip": "建议"}, "ja": {"t": "ビザ申請ウィザード", "d": "いくつかの質問に答えると、書類リスト、申請先、注意点がわかります。", "step": "ステップ {n} / {m}", "back": "戻る", "restart": "最初から", "res": "あなたの結果", "docs": "書類リスト", "where": "申請先は？", "warn": "知っておきたいこと", "src": "出典", "print": "印刷", "country": "国のページ", "addr": "公式アドレスとドメイン", "check": "準備できたものにチェック。チェックはこの端末にのみ保存されます。", "done": "{a} / {b} 準備完了", "tip": "おすすめ"}});
WZ_UI.tr.tip="Öneri"; WZ_UI.en.tip="Recommendation";
const wz = k => ((WZ_UI[L]||WZ_UI.en)[k] ?? WZ_UI.en[k]);
const wT = o => o ? (o[L] ?? o.en ?? o.tr) : "";
let WZ = {a:{}, i:0};
const wzPTQ = () => ({id:"pasaport", soru:{[L]:uu("ptQ")}, secenekler:Object.keys(PPC).map(t=>({id:t, ad:{[L]:uu("pt_"+t)}}))});
const wzTR = () => WZ.a.vatandaslik==="TR" && !!ULKE.pt;
const wzFree = () => { if (!wzTR() || !WZ.a.pasaport || WZ.a.pasaport==="umuma" || !WZ.a.ulke) return false; const r = ppSt(ULKE.ulkeler[WZ.a.ulke]||{}, WZ.a.pasaport); return !!r && r[0]==="vizesiz"; };
const wzQs = () => { if (!SHZ) return []; const qs = SHZ.sorular.filter(q=>!(q.id==="ulke" && WZ.pre));
  if (wzTR()) qs.splice(qs.findIndex(q=>q.id==="vatandaslik")+1, 0, wzPTQ());
  if (wzFree()) return qs.slice(0, Math.max(qs.findIndex(q=>q.id==="pasaport"), qs.findIndex(q=>q.id==="ulke"))+1);
  return qs; };
const wzOpts = q => q.id==="ulke" ? Object.keys(SHZ.sonuclar).map(i=>({id:i, ad:null})).sort((a,b)=>cName(a.id).localeCompare(cName(b.id), L)) : (q.secenekler||[]);
const wzOk = k => !k || Object.entries(k).every(([q, v]) => v.includes(WZ.a[q]));
function viewWizard(pre){
  if (!SHZ) return viewHome();
  if (pre && SHZ.sonuclar[pre] && WZ.pre !== pre){ WZ = {a:{ulke:pre}, i:0, pre}; }
  const qs = wzQs(), n = qs.length;
  let h = '<section class="wzhead"><div class="cnav"><button type="button" class="back" id="goback" data-up="'+(WZ.pre?"ulke-"+WZ.pre.toLowerCase():"pasaport")+'">'+ico("back")+esc(uu("back"))+'</button></div><div class="eyebrow">'+esc(wT(SHZ.kapsam))+'</div><h1>'+esc(wz("t"))+'</h1><p class="lede">'+esc(wz("d"))+'</p>'+((SHZ.diller||["tr","en"]).includes(L)?'':'<p class="langnote">'+esc(wz("lang"))+'</p>')+'</section>';
  if (WZ.i < n){
    const q = qs[WZ.i];
    h += '<section class="wzcard"><div class="wzprog"><span>'+esc(fmt(wz("step"),{n:WZ.i+1,m:n}))+'</span><i style="--p:'+((WZ.i)/n*100)+'%"></i></div><h2>'+esc(wT(q.soru))+'</h2><div class="wzopts'+(q.id==="ulke"?' flags':'')+'">'+
      wzOpts(q).map(o=>'<button type="button" class="wzopt'+(WZ.a[q.id]===o.id?' on':'')+'" data-wz="'+esc(q.id)+'" data-v="'+esc(o.id)+'">'+(q.id==="ulke"?flag(o.id)+'<span>'+esc(cName(o.id))+'</span>':(q.id==="pasaport"?'<i class="pp '+PPC[o.id]+'"></i>':'')+'<span>'+esc(wT(o.ad))+'</span>')+'</button>').join("")+'</div>'+
      (WZ.i?'<button type="button" class="wzback" data-wzback="1">'+ico("back")+esc(wz("back"))+'</button>':'')+'</section>';
    return h;
  }
  // Sonuç: resmî/hususi/hizmet pasaportla muafiyet varsa kısa sonuç
  if (wzFree()){ const fi = WZ.a.ulke, pr = ppSt(ULKE.ulkeler[fi], WZ.a.pasaport), fr = SHZ.sonuclar[fi] || {};
    return h + '<section class="wzres"><div class="wzsum">'+flag(fi,"big")+'<div><div class="eyebrow">'+esc(wz("res"))+'</div><h2>'+esc(cName(fi))+'</h2><p class="muted">'+esc(uu("pt_"+WZ.a.pasaport))+'</p></div><div class="wzact"><button type="button" class="lrow" data-wzrestart="1">'+esc(wz("restart"))+'</button></div></div>'+
      '<div class="wzfree"><i class="pp '+PPC[WZ.a.pasaport]+'"></i><div><h3>'+esc(uu("ptFree"))+'</h3><p>'+esc(uu("ptFreeD"))+'</p>'+(pr[2]?'<p><b>'+esc(L==="tr"?pr[2]:uu("ptCond"))+'</b></p>':'')+'<p class="muted">'+ppSrc(pr[1])+(pr[1]==="ab"&&ULKE.pt.kaynaklar.ab?' · '+esc(dmy(ULKE.pt.kaynaklar.ab.tarih)):'')+'</p></div></div>'+
      (fr.resmi?'<a class="lrow" href="'+esc(fr.resmi.url)+'" target="_blank" rel="noopener"><span>'+esc(fr.resmi.ad)+'</span>'+ico("arrow","arrow")+'</a>':'')+
      '<p class="checked">'+esc(uu("checked"))+': '+esc(dmy(ULKE.pt.son_kontrol))+age(ULKE.pt.son_kontrol, 45)+' · <a href="'+ulkeLink(fi)+'">'+esc(wz("country"))+'</a></p></section>'; }
  const iso = WZ.a.ulke, r = SHZ.sonuclar[iso] || {}, docs = SHZ.evrak.filter(e=>wzOk(e.kosul)), warns = SHZ.uyarilar.filter(u=>wzOk(u.kosul)).sort((a,b)=>(b.id==="uzun")-(a.id==="uzun"));
  let done = {}; try { done = JSON.parse(localStorage.getItem("vt-wz-"+iso)||"{}"); } catch(e) {}
  const src = k => { const s = (SHZ.kaynaklar||{})[k]; return s ? '<a class="src" href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(wz("src"))+'</a>' : ''; };
  const grp = Object.keys(SHZ.gruplar||{}).filter(g=>docs.some(d=>d.grup===g));
  h += '<section class="wzres"><div class="wzsum">'+flag(iso,"big")+'<div><div class="eyebrow">'+esc(wz("res"))+'</div><h2>'+esc(cName(iso))+'</h2><p class="muted">'+SHZ.sorular.filter(q=>q.id!=="ulke"&&q.secenekler&&!(q.id==="cocuk"&&WZ.a.cocuk==="hayir")).map(q=>{ const o = q.secenekler.find(x=>x.id===WZ.a[q.id]); return o?esc(wT(o.ad)):""; }).filter(Boolean).join(" · ")+'</p></div>'+
    '<div class="wzact"><button type="button" class="lrow" data-wzrestart="1">'+esc(wz("restart"))+'</button><button type="button" class="lrow" onclick="window.print()">'+esc(wz("print"))+'</button></div></div>';
  h += '<div class="where"><h3>'+esc(wz("where"))+'</h3>'+(L==="tr"&&r.nereye?'<p>'+esc(r.nereye)+'</p>':'')+(r.araci?'<p class="muted">'+esc(uu("intermediary"))+': <b>'+esc(r.araci.ad)+'</b> · '+esc(r.araci.alan||"")+'</p>':'')+
    (r.resmi?'<a class="lrow" href="'+esc(r.resmi.url)+'" target="_blank" rel="noopener"><span>'+esc(r.resmi.ad)+'</span>'+ico("arrow","arrow")+'</a>':'')+
    '<a class="lrow" href="'+esc(r.rehber||("#basvuru-"+iso.toLowerCase()))+'"><span>'+esc(wz("addr"))+'</span>'+ico("arrow","arrow")+'</a></div>';
  let ptx = ''; if (wzTR() && WZ.a.pasaport && WZ.a.pasaport!=="umuma"){ const pr = ppSt(ULKE.ulkeler[iso]||{}, WZ.a.pasaport);
    ptx = '<li class="uyari top"><i class="pp '+PPC[WZ.a.pasaport]+'" style="vertical-align:middle;width:14px;height:19px"></i> '+esc(pr?uu("ptVisa"):uu("ptAsk"))+(pr&&pr[2]&&L==="tr"?' '+esc(pr[2]):'')+' '+(pr?ppSrc(pr[1]):'')+'</li>'; }
  if (warns.length || ptx) h += '<div class="wzwarn"><h3>'+esc(wz("warn"))+'</h3><ul>'+ptx+warns.map(u=>'<li class="'+esc(u.tur)+(u.id==="uzun"?' top':'')+'">'+(u.tur==="oneri"?'<span class="pill plan">'+esc(wz("tip"))+'</span> ':'')+esc(wT(u.metin))+' '+src(u.kaynak)+'</li>').join("")+'</ul></div>';
  h += '<div class="wzdocs"><div class="shead"><h3>'+esc(wz("docs"))+'</h3><p id="wzdone">'+esc(fmt(wz("done"),{a:docs.filter(d=>done[d.id]).length,b:docs.length}))+'</p></div><p class="muted">'+esc(wz("check"))+'</p>'+
    grp.map(g=>'<h4>'+esc(wT(SHZ.gruplar[g]))+'</h4><ul class="checks">'+docs.filter(d=>d.grup===g).map(d=>'<li><label><input type="checkbox" data-wzdoc="'+esc(d.id)+'" data-iso="'+iso+'"'+(done[d.id]?' checked':'')+'><span>'+esc(wT(d.ad))+' '+src(d.kaynak)+'</span></label></li>').join("")+'</ul>').join("")+'</div>';
  h += '<p class="checked">'+esc(uu("checked"))+': '+esc(dmy(SHZ.son_kontrol))+age(SHZ.son_kontrol, 45)+' · <a href="'+ulkeLink(iso)+'">'+esc(wz("country"))+'</a></p></section>';
  return h;
}
view.addEventListener("click", e=>{
  const t = e.target.closest && e.target.closest("[data-wz],[data-wzback],[data-wzrestart]"); if (!t) return;
  if (t.dataset.wz){ WZ.a[t.dataset.wz] = t.dataset.v; WZ.i++; }
  else if (t.dataset.wzback){ WZ.i = Math.max(0, WZ.i-1); }
  else { const p = WZ.pre; WZ = {a:p?{ulke:p}:{}, i:0, pre:p}; }
  view.innerHTML = viewWizard(); const c = view.querySelector(".wzcard,.wzres"); if (c) c.scrollIntoView({block:"nearest"});
});
view.addEventListener("change", e=>{
  const c = e.target.closest && e.target.closest("[data-wzdoc]"); if (!c) return;
  const k = "vt-wz-"+c.dataset.iso; let d = {}; try { d = JSON.parse(localStorage.getItem(k)||"{}"); } catch(x) {}
  if (c.checked) d[c.dataset.wzdoc] = 1; else delete d[c.dataset.wzdoc];
  try { localStorage.setItem(k, JSON.stringify(d)); } catch(x) {}
  const all = view.querySelectorAll("[data-wzdoc]"), on = view.querySelectorAll("[data-wzdoc]:checked"), w = document.getElementById("wzdone");
  if (w) w.textContent = fmt(wz("done"), {a:on.length, b:all.length});
});
function parse(){
  const k = routeKey();
  if (k==="sihirbaz" || /^sihirbaz-[a-z]{2}$/.test(k)) return {wiz:(k.slice(9)||"").toUpperCase()||null};
  if (/^ulke-[a-z]{2}$/.test(k) && ULKE.ulkeler[k.slice(5).toUpperCase()]) return {ulke:k.slice(5).toUpperCase()};
  if (DSEC.some(s=>s.id===k)) return {sec:k};
  if (OLDSEC[k] && OLDSEC[k]!==k){ history.replaceState(null,"",toUrl(OLDSEC[k])); return {sec:OLDSEC[k]}; }
  for (const id of Object.keys(MODULES)) if (k===id || k.indexOf(id+"-")===0) return {mod:id, sub:k.slice(id.length+1)};
  return {};
}
// Modül açılınca sayfanın başına git; iframe hash değişimi kısa süre kaydırmayı tekrar başa alır.
let topUntil = 0;
// Modülün iç bağlantısı (hash) ayarlanınca tarayıcı üst sayfayı o noktaya kaydırır; sayfa başından açılsın.
const topNow = () => { topUntil = Date.now() + 1500; window.scrollTo(0,0); requestAnimationFrame(()=>window.scrollTo(0,0)); setTimeout(()=>window.scrollTo(0,0), 120); setTimeout(()=>window.scrollTo(0,0), 400); setTimeout(()=>{ if (scrollY && Date.now() < topUntil) window.scrollTo(0,0); }, 900); };
// Kısa "nasıl kullanılır" kutusu (araç sayfalarının başında)
const HOWTO = {havalimani:{
  tr:["Nasıl kullanılır?",["Kalkış havalimanını seçin.","Uçuş saatinizi ve iç hat mı dış hat mı olduğunu girin.","Havalimanında en geç kaçta olmanız gerektiğini görün; uçuş durumu, otopark ve ulaşım bağlantıları altta."]],
  en:["How it works",["Choose your departure airport.","Enter your flight time and whether it is domestic or international.","See the latest time to be at the airport; flight status, parking and transport links are below."]],
  de:["So funktioniert's",["Abflughafen wählen.","Abflugzeit eingeben und Inland oder Ausland wählen.","Sehen, wann Sie spätestens am Flughafen sein müssen; Flugstatus, Parken und Anreise stehen darunter."]],
  fr:["Mode d'emploi",["Choisissez l'aéroport de départ.","Indiquez l'heure du vol, national ou international.","Voyez l'heure limite d'arrivée à l'aéroport ; statut du vol, parking et transports en dessous."]],
  nl:["Zo werkt het",["Kies de luchthaven van vertrek.","Vul de vluchttijd in en kies binnenland of buitenland.","Zie hoe laat u uiterlijk op de luchthaven moet zijn; vluchtstatus, parkeren en vervoer staan eronder."]],
  es:["Cómo funciona",["Elija el aeropuerto de salida.","Indique la hora del vuelo y si es nacional o internacional.","Vea la hora límite para estar en el aeropuerto; estado del vuelo, parking y transporte debajo."]],
  it:["Come funziona",["Scegli l'aeroporto di partenza.","Inserisci l'orario del volo, nazionale o internazionale.","Scopri l'ora limite per essere in aeroporto; stato del volo, parcheggi e trasporti sotto."]],
  ru:["Как пользоваться",["Выберите аэропорт вылета.","Укажите время рейса и тип: внутренний или международный.","Узнайте, когда нужно быть в аэропорту; статус рейса, парковка и транспорт ниже."]],
  ar:["طريقة الاستخدام",["اختر مطار المغادرة.","أدخل موعد رحلتك وحدد إن كانت داخلية أو دولية.","اعرف آخر موعد للوصول إلى المطار؛ حالة الرحلة والمواقف والمواصلات في الأسفل."]],
  zh:["使用方法",["选择出发机场。","输入航班时间，并选择国内或国际航班。","查看最晚到达机场的时间；航班状态、停车和交通链接在下方。"]],
  ja:["使い方",["出発空港を選びます。","出発時刻と国内線・国際線を入力します。","空港に着くべき最終時刻がわかります。運航状況、駐車場、交通手段は下にあります。"]]}};
function howTo(mod){ const h = HOWTO[mod]; if (!h) return ""; const t = h[L] || h.en;
  return '<details class="howto" open><summary>'+esc(t[0])+'</summary><ol>'+t[1].map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></details>'; }
// Geri düğmesi: site içinde gezildiyse tarayıcı geçmişi, doğrudan gelindiyse üst sayfa.
const NAVD = {n:0, pop:0, first:1};
const backBtn = up => '<button type="button" class="goback" id="goback" data-up="'+esc(up)+'">'+ico("back")+'<span>'+esc(uu("back"))+'</span></button>';
function show(keepScroll){
  if (NAVD.first) NAVD.first = 0; else if (NAVD.pop){ NAVD.n = Math.max(0, NAVD.n-1); NAVD.pop = 0; } else NAVD.n++;
  const r = parse();
  let cur = "ana", ttl = null;
  Object.values(frames).forEach(f=>f.hidden=true);
  if (r.mod){
    const want0 = r.sub || DEF_SUB[r.mod] || "";
    const fm = Object.values(INV).find(f=>f.mod===r.mod && (f.hash||DEF_SUB[r.mod]||"")===want0) || Object.values(INV).find(f=>f.mod===r.mod);
    const loc = fm && LOC[fm.k];
    cur = loc ? loc.s.id : (OLDSEC[MODULES[r.mod].bolum] || "ana");
    host.hidden = false; document.body.classList.add("mod");
    const sec = DSEC.find(s=>s.id===cur); ttl = fm ? fAd(fm) : mAd(r.mod);
    view.innerHTML = '<div class="modhead">'+backBtn(cur)+'<a class="back crumbl" href="#'+cur+'">'+esc(sec?sAd(sec):ui("home"))+'</a>'+(loc&&loc.g.ad?'<span class="crumb">'+esc(gAd(loc.g))+'</span>':'')+langNote(r.mod, r.sub)+'</div>'+howTo(r.mod);
    const f = frameFor(r.mod); f.hidden = false; if(!keepScroll) topNow();
    const want = r.sub || DEF_SUB[r.mod] || "";
    const ready = f.contentDocument && f.contentDocument.readyState==="complete" && String(f.contentWindow.location.href).indexOf("srcdoc")>-1;
    if (ready){ if (want && f.contentWindow.location.hash.slice(1) !== want){ f.contentWindow.location.hash = want; if(!keepScroll) window.scrollTo(0,0); } }
    else if (want) f.dataset.pending = want;
  } else {
    host.hidden = true; document.body.classList.remove("mod");
    const bb = up => '<div class="backbar">'+backBtn(up)+'</div>';
    if (r.wiz !== undefined){ cur = "pasaport"; ttl = wz("t"); if (!r.wiz && WZ.pre){ WZ = {a:{}, i:0}; } view.innerHTML = viewWizard(r.wiz); }
    else if (r.ulke){ cur = "ulkeler"; ttl = cName(r.ulke); view.innerHTML = langLinks(viewCountry(r.ulke)); }
    else if (r.sec){ cur = r.sec; const s0 = DSEC.find(s=>s.id===r.sec); ttl = s0 ? sAd(s0) : null; view.innerHTML = bb("ana")+viewSection(r.sec); } else { view.innerHTML = viewHome(); setTimeout(rtShow, 0); }
    if(!keepScroll) window.scrollTo(0,0);
  }
  const mm = document.getElementById("mmore"); if (mm) mm.classList.toggle("on", !NAV1.includes(cur) && cur!=="ana");
  setTimeout(fitMenu, 0);
  document.querySelectorAll("#menu a").forEach(a=>{ const h = a.getAttribute("href"); if (h==="#"+cur || (PATHS && h===pathFor(cur))) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  // Statik sayfanın kendi özeti (#seoblok) ve başlığı yalnızca o sayfanın adresindeyken gösterilir.
  const own = PATHS && VT.path && location.pathname===VT.path, sb = document.getElementById("seoblok");
  if (sb) sb.hidden = !own;
  document.title = own && VT.title ? VT.title : (ttl ? ttl+" · VeroTrip" : "VeroTrip · "+ui("h1"));
  pathLinks();
}
window.addEventListener("hashchange", ()=>show());
function mClose(){ const d = document.getElementById("mdrop"); if (d) d.remove(); const b = document.getElementById("mmore"); if (b) b.setAttribute("aria-expanded","false"); }
addEventListener("keydown", e=>{ if (e.key==="Escape" && document.getElementById("mdrop")){ mClose(); const b = document.getElementById("mmore"); if (b) b.focus(); } });
addEventListener("resize", mClose); addEventListener("hashchange", mClose);
document.addEventListener("click", e=>{
  const mb = e.target.closest && e.target.closest("#mmore");
  const dd = document.getElementById("mdrop");
  if (mb){ if (dd){ mClose(); return; }
    const m = document.getElementById("menu"), wide = innerWidth >= 720, cur = (m.querySelector('a[aria-current="page"]')||{}).dataset;
    const ids = DSEC.filter(s=>!s.gizli).map(s=>s.id).filter(id=>{ const a = m.querySelector('a[data-s="'+id+'"]'); return !a || !a.offsetParent; });
    const d = document.createElement("nav"); d.id = "mdrop"; d.className = "mdrop"; d.setAttribute("aria-label", uu("more"));
    d.innerHTML = ids.map(id=>'<a href="#'+id+'"'+(cur&&cur.s===id?' aria-current="page"':'')+'>'+ico(id)+'<span>'+esc(navAd(id))+'</span></a>').join("");
    document.body.appendChild(d); pathLinks();
    const r = mb.getBoundingClientRect(), rtl = document.documentElement.dir === "rtl";
    if (wide){ d.style.top = (r.bottom + 8)+"px"; if (rtl) d.style.left = Math.max(12, r.left)+"px"; else d.style.right = Math.max(12, innerWidth - r.right)+"px"; }
    else { d.style.bottom = (innerHeight - r.top + 8)+"px"; d.style[rtl ? "left" : "right"] = "12px"; }
    mb.setAttribute("aria-expanded", "true"); const f = d.querySelector("a"); if (f) f.focus({preventScroll:true}); return; }
  if (dd && !(e.target.closest && e.target.closest("#mdrop") && !e.target.closest("a"))) mClose();
  const gb = e.target.closest && e.target.closest("#goback");
  if (gb){ if (NAVD.n > 0) history.back(); else location.hash = gb.dataset.up || "ana"; }
});
window.addEventListener("popstate", ()=>{ NAVD.pop = 1; }, true);
if (PATHS){
  // Site içi bağlantılar sayfayı yeniden yüklemeden açılır; ülke sayfaları (/tr/vize/yunanistan/) kendi statik içerikleri için tam yüklenir.
  document.addEventListener("click", e=>{
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]"); if (!a || a.target || a.hasAttribute("download")) return;
    const u = new URL(a.href, location.href); if (u.origin!==location.origin || u.hash) return;
    const s = u.pathname.split("/").filter(Boolean); if (s[0]!==L || s.length>2 || !isRoute(s[1]||"ana")) return;
    e.preventDefault(); history.pushState(null,"",u.pathname); show();
  });
  window.addEventListener("popstate", ()=>show());
}
// ===== "Hata mı gördünüz?" (Kalite + Hukuk onaylı): sunucu ve çerez yok; mailto ile iletisim@verotrip.com'a gider. Pencere tıklanınca oluşturulur. =====
const REP = {
 tr:["Hata mı gördünüz?","Bu sayfada bir hata bildirin","Ne yanlış?","Doğrusunun kaynağı (bağlantı, isteğe bağlı)","E-postayı hazırla","Vazgeç","Teşekkürler. E-posta uygulamanız açıldı; gönderdiğinizde bilgiyi resmî kaynaktan kontrol edeceğiz.","Bildiriminiz hatayı düzeltmek için kullanılır. Ad, telefon gibi kişisel bilgi yazmayın. E-posta yazarsanız yalnızca size dönüş için kullanılır. Ayrıntı:","Gizlilik","Kapat"],
 en:["Spotted a mistake?","Report a mistake on this page","What is wrong?","Source for the correct information (link, optional)","Prepare the email","Cancel","Thank you. Your email app has opened; once you send it we will check the information against the official source.","Your report is used only to fix the mistake. Do not include personal details such as your name or phone number. If you write an email address, it is used only to reply to you. Details:","Privacy","Close"],
 de:["Fehler entdeckt?","Einen Fehler auf dieser Seite melden","Was ist falsch?","Quelle für die richtige Angabe (Link, optional)","E-Mail vorbereiten","Abbrechen","Danke. Ihre E-Mail-App hat sich geöffnet; nach dem Senden prüfen wir die Angabe anhand der amtlichen Quelle.","Ihre Meldung dient nur der Korrektur. Bitte keine persönlichen Daten wie Name oder Telefonnummer angeben. Eine E-Mail-Adresse nutzen wir nur für die Antwort. Details:","Datenschutz","Schließen"],
 fr:["Une erreur ?","Signaler une erreur sur cette page","Qu'est-ce qui est faux ?","Source de l'information correcte (lien, facultatif)","Préparer l'e-mail","Annuler","Merci. Votre messagerie s'est ouverte ; après l'envoi, nous vérifierons l'information auprès de la source officielle.","Votre signalement sert uniquement à corriger l'erreur. N'indiquez pas de données personnelles comme votre nom ou téléphone. Une adresse e-mail ne sert qu'à vous répondre. Détails :","Confidentialité","Fermer"],
 nl:["Fout gezien?","Een fout op deze pagina melden","Wat klopt er niet?","Bron voor de juiste informatie (link, optioneel)","E-mail voorbereiden","Annuleren","Bedankt. Uw e-mailapp is geopend; na verzending controleren we de informatie bij de officiële bron.","Uw melding wordt alleen gebruikt om de fout te herstellen. Vermeld geen persoonsgegevens zoals naam of telefoonnummer. Een e-mailadres gebruiken we alleen om te antwoorden. Details:","Privacy","Sluiten"],
 es:["¿Ha visto un error?","Informar de un error en esta página","¿Qué está mal?","Fuente de la información correcta (enlace, opcional)","Preparar el correo","Cancelar","Gracias. Se ha abierto su aplicación de correo; cuando lo envíe, comprobaremos la información con la fuente oficial.","Su aviso solo se usa para corregir el error. No incluya datos personales como su nombre o teléfono. Si escribe un correo, solo se usará para responderle. Detalles:","Privacidad","Cerrar"],
 it:["Hai visto un errore?","Segnala un errore in questa pagina","Che cosa è sbagliato?","Fonte dell'informazione corretta (link, facoltativo)","Prepara l'email","Annulla","Grazie. Si è aperta la tua app di posta; dopo l'invio verificheremo l'informazione sulla fonte ufficiale.","La segnalazione serve solo a correggere l'errore. Non inserire dati personali come nome o telefono. Un indirizzo email viene usato solo per risponderti. Dettagli:","Privacy","Chiudi"],
 ru:["Заметили ошибку?","Сообщить об ошибке на этой странице","Что не так?","Источник верной информации (ссылка, необязательно)","Подготовить письмо","Отмена","Спасибо. Открылось почтовое приложение; после отправки мы проверим информацию по официальному источнику.","Сообщение используется только для исправления ошибки. Не указывайте личные данные, например имя или телефон. Адрес почты используется только для ответа вам. Подробнее:","Конфиденциальность","Закрыть"],
 ar:["هل لاحظت خطأً؟","الإبلاغ عن خطأ في هذه الصفحة","ما الخطأ؟","مصدر المعلومة الصحيحة (رابط، اختياري)","تجهيز البريد","إلغاء","شكراً لك. فُتح تطبيق البريد؛ بعد الإرسال سنتحقق من المعلومة من المصدر الرسمي.","يُستخدم بلاغك فقط لتصحيح الخطأ. لا تكتب بيانات شخصية مثل الاسم أو الهاتف. إذا كتبت بريداً إلكترونياً فسيُستخدم فقط للرد عليك. التفاصيل:","الخصوصية","إغلاق"],
 zh:["发现错误？","报告本页错误","哪里有误？","正确信息的来源（链接，可选）","准备邮件","取消","谢谢。您的邮件应用已打开；发送后我们会对照官方来源核实。","您的报告仅用于更正错误。请勿填写姓名、电话等个人信息。如填写电子邮箱，仅用于回复您。详情：","隐私","关闭"],
 ja:["誤りを見つけましたか？","このページの誤りを報告","何が間違っていますか？","正しい情報の出典（リンク、任意）","メールを作成","キャンセル","ありがとうございます。メールアプリが開きました。送信後、公式情報で確認します。","報告は誤りの修正にのみ使います。氏名や電話番号などの個人情報は書かないでください。メールアドレスは返信にのみ使います。詳細：","プライバシー","閉じる"]};
const rp = i => (REP[L]||REP.en)[i];
// Sayfanın son kontrol tarihi: ülke/sihirbaz verisinden, yoksa sayfa ya da modül metnindeki ilk "gg.aa.yyyy".
function repDate(){ const r = parse(); if (r.ulke) return dmy(ULKE.son_kontrol); if (r.wiz !== undefined && SHZ) return dmy(SHZ.son_kontrol);
  const docs = [document.getElementById("view")]; try { Object.values(frames).forEach(f=>{ if (!f.hidden && f.contentDocument) docs.push(f.contentDocument.body); }); } catch(e) {}
  for (const d of docs){ const t = d && d.innerText || ""; const k = /(son kontrol|last checked|checked|letzte prüfung|stand)[:\s]*([^\n·|]{0,16}?\d{4})/i.exec(t); if (k) return k[2].trim(); const m = /(\d{2}\.\d{2}\.\d{4})/.exec(t); if (m) return m[1]; } return "-"; }
function openReport(){
  let d = document.getElementById("repdlg");
  if (!d){ d = document.createElement("dialog"); d.id = "repdlg"; d.className = "repdlg"; document.body.appendChild(d); }
  d.setAttribute("dir", document.documentElement.dir || "ltr");
  d.innerHTML = '<form method="dialog" id="repform"><h2>'+esc(rp(1))+'</h2><label>'+esc(rp(2))+'<textarea id="repwhat" required rows="4" maxlength="1500"></textarea></label><label>'+esc(rp(3))+'<input id="repsrc" type="url" inputmode="url" dir="ltr" placeholder="https://"></label>'+
    '<p class="repnote">'+esc(rp(7))+' <a href="/'+L+'/gizlilik/" target="_blank" rel="noopener">'+esc(rp(8))+'</a></p><div class="repact"><button type="button" class="lrow" value="cancel" id="repcancel">'+esc(rp(5))+'</button><button type="submit" class="primary">'+esc(rp(4))+'</button></div></form>';
  d.querySelector("#repcancel").onclick = () => d.close();
  d.querySelector("#repform").addEventListener("submit", e=>{
    const w = d.querySelector("#repwhat").value.trim(); if (!w){ e.preventDefault(); return; }
    const path = location.pathname + (location.hash||""), src = d.querySelector("#repsrc").value.trim();
    const body = "Sayfa / Page: " + location.href + "\nBölüm / Section: " + (document.title||"") + "\nSon kontrol / Last checked: " + repDate() + "\nDil / Language: " + L + "\n\nNe yanlış / What is wrong:\n" + w + (src ? "\n\nKaynak / Source: " + src : "") + "\n";
    location.href = "mailto:iletisim@verotrip.com?subject=" + encodeURIComponent("[VeroTrip hata] " + path) + "&body=" + encodeURIComponent(body);
    e.preventDefault(); d.innerHTML = '<div class="repthanks"><p>'+esc(rp(6))+'</p><div class="repact"><button type="button" class="primary" id="repclose">'+esc(rp(9))+'</button></div></div>'; d.querySelector("#repclose").onclick = () => d.close();
  });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  const t = d.querySelector("#repwhat"); if (t) t.focus();
}
document.getElementById("repbtn").addEventListener("click", openReport);
const _rc = renderChrome; renderChrome = function(){ _rc(); document.getElementById("repbtn").innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/></svg><span>'+esc(rp(0))+'</span>'; };
renderChrome(); show();
// Tema seçimi: otomatik (sistem) → açık → koyu. Modül çerçevelerine de uygulanır.
const TH_IC = {auto:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>',
  light:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
  dark:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'};
function curTheme(){ const t = themeAttr(); return t==="light"||t==="dark" ? t : "auto"; }
function applyTheme(t){
  const el = document.documentElement;
  if (t==="auto") el.removeAttribute("data-theme"); else el.setAttribute("data-theme", t);
  try { localStorage.setItem("vt-theme", t); } catch(e) {}
  Object.values(frames).forEach(f=>{ try { const d=f.contentDocument.documentElement; if (t==="auto") d.removeAttribute("data-theme"); else d.setAttribute("data-theme", t); } catch(e) {} });
  renderThemeBtn();
}
function renderThemeBtn(){
  const t = curTheme(), b = document.getElementById("themebtn"), lab = (ui("theme")||{})[t] || t;
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">'+TH_IC[t]+'</svg>';
  b.setAttribute("aria-label", lab); b.title = lab;
}
document.getElementById("themebtn").addEventListener("click", ()=>{ const n = {auto:"light", light:"dark", dark:"auto"}[curTheme()]; applyTheme(n); });
renderThemeBtn();

// "İçeriğe geç" bağlantısı adresi değiştirmeden içeriğe odaklanır (hash yönlendirmesini tetiklemesin).
document.getElementById("skip").addEventListener("click", e=>{ e.preventDefault(); (document.body.classList.contains("mod") ? host.querySelector("iframe:not([hidden])") : view).focus(); });
