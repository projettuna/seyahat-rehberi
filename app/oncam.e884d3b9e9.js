// Ana sayfadaki perdenin yol penceresi ve "Arabayla" ön cam görünümü (27.12.2026, Tuna: birleşik tasarım "uygula").
// vt.js bunu yalnız ana sayfada, sayfa açıldıktan sonra yükler. Üretici: kaynak/araclar/perde/uret.js
// Durum vt.js'teki PV nesnesinden gelir (hedef, vize, gezilecek, acil, fotoğraf); sınır bilgisi veri/yol/v-<dil>.json'dan, ortak adları ULKE.ort'tan okunur.
(function(){
  if (window.vtPerde) return;
  const M = (x => x[L] || x.en)({"tr":{"geri":"Ana sayfa","gaz":"GAZ","gazAlt":"basılı tutun ya da kaydırın","onceki":"Önceki durak","sonraki":"Sonraki durak","duraklar":"Duraklar","k0":"Başlangıç","k1":"Şarj","k2":"Harita","k3":"Yol üstü","k4":"Sınır","k5":"Şehir","k6":"Otel, tur","k7":"Araçlar","reklam":"Reklam","s0h":"Yola hazır mısınız?","s0p":"GAZ’a basılı tutun, kaydırın ya da aşağıdaki duraklardan birine dokunun.","s0b":"Şarja git","yolAc":"Yol planlayıcıyı açın","s0s":"Yoldayız navigasyon uygulaması değildir.","t1":"Şarj istasyonu","a1":"Yol üstünde ya da size en yakın","s1h":"Boş yer var mı?","s1p":"Canlı doluluk bilgisi şu ülkelerde: {u}.","s1b":"Sitede şimdi bakın","s1s":"Kaynağa göre değişir; diğer ülkelerde canlı bilgi yok. Şarj fiyatı gösterilmez.","t2":"Harita","a2":"Adres, rota, yol bilgisi","s2h":"Yolunuzu haritada görün","s2p":"Başlangıç ve varışı yazın; rotayı ve geçtiğiniz her ülkenin yol bilgisini görün.","s2s":"Canlı bilgiler internet ister. Yol çalışmaları resmî kaynaklardan, belirli ülkelerde.","t3":"Yol üstü","a3":"Yakıt, otopark, mola, servis","s3h":"Yakıt, otopark, mola","s3p":"Servis, lastikçi ve çekici de yol üzerinde. Arkadaş grubunuzu haritada görün. “Yolda kaldım” ekranında acil numara ve konum gönderme bulunur.","t4":"Sınır kapısı","a4":"Belge, hız, ücret, bekleme","s4h":"Sınırdan önce bilin","hiz":"Hız sınırı (km/s): yerleşim {a}, şehir dışı {b}, otoyol {c}.","kaynak":"Kaynak","s4s":"Bekleme süresi kullanıcı ölçümüdür, resmî değil.","t5":"Varışta rehber","a5":"Pasaportunuza göre","ornek":"örnek","s5b":"Ülke sayfası","s5f":"Tabeladaki fotoğraf","rehber":"{c} REHBERİ","t6":"Otel, tur, araç","a6":"Reklam: ortaklık bağlantıları","s6h":"Konaklama ve ulaşım","s6b":"Seçeneklere bakın","t7":"Araçlar","a7":"Vize, bütçe, uyarılar","s7h":"Yola çıkmadan bakın","tumu":"Tüm araçlar","c":{"sarj":"ŞARJ İSTASYONU","adres":"Sokak ve adres","totem":["YAKIT","OTOPARK, MOLA","SERVİS, LASTİK","ÇEKİCİ"],"sinir":"Sınır ve yol kuralları","otel":"OTEL, TUR","kule":["VİZE, PASAPORT","BÜTÇE, ULAŞIM","UYARILAR","KEŞİF"]}},"en":{"geri":"Home","gaz":"GO","gazAlt":"hold or swipe","onceki":"Previous stop","sonraki":"Next stop","duraklar":"Stops","k0":"Start","k1":"Charging","k2":"Map","k3":"On the way","k4":"Border","k5":"City","k6":"Hotels, tours","k7":"Tools","reklam":"Ad","s0h":"Ready to hit the road?","s0p":"Hold GO, swipe, or tap one of the stops below.","s0b":"Go to charging","yolAc":"Open the road trip planner","s0s":"This is not a navigation app.","t1":"Charging station","a1":"On your route or nearest to you","s1h":"Is there a free charger?","s1p":"Live availability in: {u}.","s1b":"Check now","s1s":"Varies by source; no live data in other countries. Charging prices are not shown.","t2":"Map","a2":"Address, route, road info","s2h":"See your route on the map","s2p":"Enter start and destination to see the route and road information for each country you cross.","s2s":"Live data needs internet. Roadworks come from official sources, in certain countries.","t3":"On the way","a3":"Fuel, parking, rest, service","s3h":"Fuel, parking, a break","s3p":"Garages, tyre shops and towing along the way. See your friends on the map. The breakdown screen has emergency numbers and location sharing.","t4":"Border crossing","a4":"Papers, speed, tolls, waiting","s4h":"Know before the border","hiz":"Speed limits (km/h): built-up areas {a}, rural {b}, motorway {c}.","kaynak":"Source","s4s":"Waiting times are reported by users, not official.","t5":"Guide on arrival","a5":"Matched to your passport","ornek":"example","s5b":"Country page","s5f":"Photo on the sign","rehber":"{c} GUIDE","t6":"Hotels, tours, cars","a6":"Ad: affiliate links","s6h":"Places to stay and getting around","s6b":"See the options","t7":"Tools","a7":"Visa, budget, alerts","s7h":"Check before you go","tumu":"All tools","c":{"sarj":"CHARGING STATION","adres":"Street and address","totem":["FUEL","PARKING, REST","GARAGE, TYRES","TOWING"],"sinir":"Border and road rules","otel":"HOTELS, TOURS","kule":["VISA, PASSPORT","BUDGET, TRAVEL","ALERTS","DISCOVER"]}},"de":{"geri":"Startseite","gaz":"GAS","gazAlt":"halten oder wischen","onceki":"Voriger Halt","sonraki":"Nächster Halt","duraklar":"Halte","k0":"Start","k1":"Laden","k2":"Karte","k3":"Unterwegs","k4":"Grenze","k5":"Stadt","k6":"Hotels, Touren","k7":"Tools","reklam":"Anzeige","s0h":"Bereit für die Fahrt?","s0p":"Halten Sie GAS, wischen Sie oder tippen Sie unten auf einen Halt.","s0b":"Zum Laden","yolAc":"Roadtrip-Planer öffnen","s0s":"Dies ist keine Navigations-App.","t1":"Ladestation","a1":"Auf der Strecke oder in Ihrer Nähe","s1h":"Ist ein Ladepunkt frei?","s1p":"Live-Belegung in: {u}.","s1b":"Jetzt prüfen","s1s":"Je nach Quelle unterschiedlich; in anderen Ländern keine Live-Daten. Ladepreise werden nicht angezeigt.","t2":"Karte","a2":"Adresse, Route, Straßeninfos","s2h":"Ihre Route auf der Karte","s2p":"Start und Ziel eingeben und Route samt Straßeninfos zu jedem Land auf dem Weg sehen.","s2s":"Live-Daten brauchen Internet. Baustellen aus amtlichen Quellen, in bestimmten Ländern.","t3":"Unterwegs","a3":"Tanken, Parken, Rast, Werkstatt","s3h":"Tanken, Parken, Pause","s3p":"Werkstätten, Reifendienste und Abschleppdienste entlang der Route. Freunde auf der Karte sehen. Der Pannen-Bildschirm bietet Notrufnummern und Standortversand.","t4":"Grenzübergang","a4":"Papiere, Tempo, Maut, Wartezeit","s4h":"Vor der Grenze wissen","hiz":"Tempolimits (km/h): innerorts {a}, außerorts {b}, Autobahn {c}.","kaynak":"Quelle","s4s":"Wartezeiten sind Nutzermeldungen, nicht amtlich.","t5":"Reiseführer am Ziel","a5":"Passend zu Ihrem Pass","ornek":"Beispiel","s5b":"Länderseite","s5f":"Foto auf dem Schild","rehber":"{c}: GUIDE","t6":"Hotels, Touren, Autos","a6":"Anzeige: Partnerlinks","s6h":"Unterkunft und Mobilität","s6b":"Optionen ansehen","t7":"Tools","a7":"Visum, Budget, Warnungen","s7h":"Vor der Abfahrt prüfen","tumu":"Alle Tools","c":{"sarj":"LADESTATION","adres":"Straße und Adresse","totem":["TANKEN","PARKEN, RAST","SERVICE, REIFEN","ABSCHLEPPEN"],"sinir":"Grenze und Verkehrsregeln","otel":"HOTELS, TOUREN","kule":["VISUM, PASS","BUDGET, ANREISE","WARNUNGEN","ENTDECKEN"]}},"fr":{"geri":"Accueil","gaz":"GO","gazAlt":"maintenez ou glissez","onceki":"Arrêt précédent","sonraki":"Arrêt suivant","duraklar":"Arrêts","k0":"Départ","k1":"Recharge","k2":"Carte","k3":"En route","k4":"Frontière","k5":"Ville","k6":"Hôtels, visites","k7":"Outils","reklam":"Pub","s0h":"Prêt à prendre la route ?","s0p":"Maintenez GO, glissez ou touchez un arrêt ci-dessous.","s0b":"Aller à la recharge","yolAc":"Ouvrir le planificateur de route","s0s":"Ce n’est pas une application de navigation.","t1":"Borne de recharge","a1":"Sur votre route ou près de vous","s1h":"Une borne est-elle libre ?","s1p":"Disponibilité en direct : {u}.","s1b":"Vérifier maintenant","s1s":"Selon la source ; pas de données en direct ailleurs. Les prix de recharge ne sont pas affichés.","t2":"Carte","a2":"Adresse, itinéraire, infos route","s2h":"Votre itinéraire sur la carte","s2p":"Indiquez départ et arrivée pour voir l’itinéraire et les infos route de chaque pays traversé.","s2s":"Les données en direct nécessitent Internet. Travaux issus de sources officielles, dans certains pays.","t3":"En route","a3":"Carburant, parking, pause, garage","s3h":"Carburant, parking, pause","s3p":"Garages, pneus et dépannage le long de la route. Voyez vos amis sur la carte. L’écran de panne donne les numéros d’urgence et l’envoi de votre position.","t4":"Poste-frontière","a4":"Papiers, vitesse, péages, attente","s4h":"À savoir avant la frontière","hiz":"Limitations (km/h) : agglomération {a}, hors agglomération {b}, autoroute {c}.","kaynak":"Source","s4s":"Les temps d’attente viennent des utilisateurs, pas d’une source officielle.","t5":"Guide à l’arrivée","a5":"Selon votre passeport","ornek":"exemple","s5b":"Page du pays","s5f":"Photo sur le panneau","rehber":"GUIDE : {c}","t6":"Hôtels, visites, voitures","a6":"Publicité : liens affiliés","s6h":"Hébergement et transport","s6b":"Voir les options","t7":"Outils","a7":"Visa, budget, alertes","s7h":"À vérifier avant de partir","tumu":"Tous les outils","c":{"sarj":"RECHARGE","adres":"Rue et adresse","totem":["CARBURANT","PARKING, PAUSE","GARAGE, PNEUS","DÉPANNAGE"],"sinir":"Frontière et code de la route","otel":"HÔTELS, VISITES","kule":["VISA, PASSEPORT","BUDGET, TRAJET","ALERTES","DÉCOUVRIR"]}},"nl":{"geri":"Home","gaz":"GAS","gazAlt":"vasthouden of vegen","onceki":"Vorige halte","sonraki":"Volgende halte","duraklar":"Haltes","k0":"Start","k1":"Laden","k2":"Kaart","k3":"Onderweg","k4":"Grens","k5":"Stad","k6":"Hotels, tours","k7":"Tools","reklam":"Advertentie","s0h":"Klaar voor de weg?","s0p":"Houd GAS vast, veeg of tik hieronder op een halte.","s0b":"Naar laden","yolAc":"Open de routeplanner","s0s":"Dit is geen navigatie-app.","t1":"Laadstation","a1":"Op uw route of dichtbij","s1h":"Is er een laadpunt vrij?","s1p":"Live beschikbaarheid in: {u}.","s1b":"Nu bekijken","s1s":"Verschilt per bron; geen livegegevens in andere landen. Laadprijzen worden niet getoond.","t2":"Kaart","a2":"Adres, route, weginfo","s2h":"Uw route op de kaart","s2p":"Vul vertrek en bestemming in en zie de route en weginformatie per land onderweg.","s2s":"Livegegevens vragen internet. Wegwerkzaamheden uit officiële bronnen, in bepaalde landen.","t3":"Onderweg","a3":"Brandstof, parkeren, rust, service","s3h":"Tanken, parkeren, pauze","s3p":"Garages, bandenservice en sleepdienst onderweg. Zie uw vrienden op de kaart. Het pechscherm heeft noodnummers en locatie delen.","t4":"Grensovergang","a4":"Papieren, snelheid, tol, wachttijd","s4h":"Weten vóór de grens","hiz":"Snelheid (km/u): bebouwde kom {a}, buitenweg {b}, snelweg {c}.","kaynak":"Bron","s4s":"Wachttijden komen van gebruikers en zijn niet officieel.","t5":"Gids bij aankomst","a5":"Afgestemd op uw paspoort","ornek":"voorbeeld","s5b":"Landenpagina","s5f":"Foto op het bord","rehber":"GIDS {c}","t6":"Hotels, tours, auto’s","a6":"Advertentie: partnerlinks","s6h":"Verblijf en vervoer","s6b":"Bekijk de opties","t7":"Tools","a7":"Visum, budget, waarschuwingen","s7h":"Check vóór vertrek","tumu":"Alle tools","c":{"sarj":"LAADSTATION","adres":"Straat en adres","totem":["BRANDSTOF","PARKEREN, RUST","GARAGE, BANDEN","SLEEPDIENST"],"sinir":"Grens en verkeersregels","otel":"HOTELS, TOURS","kule":["VISUM, PASPOORT","BUDGET, VERVOER","MELDINGEN","ONTDEKKEN"]}},"es":{"geri":"Inicio","gaz":"GAS","gazAlt":"mantenga o deslice","onceki":"Parada anterior","sonraki":"Parada siguiente","duraklar":"Paradas","k0":"Salida","k1":"Carga","k2":"Mapa","k3":"En ruta","k4":"Frontera","k5":"Ciudad","k6":"Hoteles, tours","k7":"Herramientas","reklam":"Publicidad","s0h":"¿Listos para salir?","s0p":"Mantenga pulsado GAS, deslice o toque una parada de abajo.","s0b":"Ir a la carga","yolAc":"Abrir el planificador de ruta","s0s":"No es una aplicación de navegación.","t1":"Punto de carga","a1":"En su ruta o cerca de usted","s1h":"¿Hay un cargador libre?","s1p":"Disponibilidad en directo en: {u}.","s1b":"Consultar ahora","s1s":"Varía según la fuente; no hay datos en directo en otros países. No se muestran precios de carga.","t2":"Mapa","a2":"Dirección, ruta, datos viales","s2h":"Su ruta en el mapa","s2p":"Indique salida y destino para ver la ruta y la información vial de cada país que cruce.","s2s":"Los datos en directo requieren internet. Las obras proceden de fuentes oficiales, en ciertos países.","t3":"En ruta","a3":"Combustible, aparcamiento, descanso, taller","s3h":"Repostar, aparcar, parar","s3p":"Talleres, neumáticos y grúa en la ruta. Vea a sus amigos en el mapa. La pantalla de avería tiene números de emergencia y envío de ubicación.","t4":"Paso fronterizo","a4":"Documentos, velocidad, peajes, espera","s4h":"Antes de la frontera","hiz":"Límites (km/h): ciudad {a}, carretera {b}, autopista {c}.","kaynak":"Fuente","s4s":"Los tiempos de espera los miden usuarios; no son oficiales.","t5":"Guía al llegar","a5":"Según su pasaporte","ornek":"ejemplo","s5b":"Página del país","s5f":"Foto del cartel","rehber":"GUÍA: {c}","t6":"Hoteles, tours, coches","a6":"Publicidad: enlaces de afiliado","s6h":"Alojamiento y transporte","s6b":"Ver opciones","t7":"Herramientas","a7":"Visado, presupuesto, alertas","s7h":"Revise antes de salir","tumu":"Todas las herramientas","c":{"sarj":"PUNTO DE CARGA","adres":"Calle y dirección","totem":["COMBUSTIBLE","PARKING, PAUSA","TALLER, RUEDAS","GRÚA"],"sinir":"Frontera y normas de tráfico","otel":"HOTELES, TOURS","kule":["VISADO, PASAPORTE","PRESUPUESTO","ALERTAS","DESCUBRIR"]}},"it":{"geri":"Home","gaz":"GAS","gazAlt":"tenete premuto o scorrete","onceki":"Tappa precedente","sonraki":"Tappa successiva","duraklar":"Tappe","k0":"Partenza","k1":"Ricarica","k2":"Mappa","k3":"Lungo la strada","k4":"Confine","k5":"Città","k6":"Hotel, tour","k7":"Strumenti","reklam":"Pubblicità","s0h":"Pronti a partire?","s0p":"Tenete premuto GAS, scorrete o toccate una tappa qui sotto.","s0b":"Vai alla ricarica","yolAc":"Apri il pianificatore di viaggio","s0s":"Non è un’app di navigazione.","t1":"Stazione di ricarica","a1":"Sul percorso o vicino a voi","s1h":"C’è una colonnina libera?","s1p":"Disponibilità in tempo reale in: {u}.","s1b":"Controlla ora","s1s":"Varia secondo la fonte; nessun dato in tempo reale in altri paesi. I prezzi di ricarica non sono indicati.","t2":"Mappa","a2":"Indirizzo, percorso, info strada","s2h":"Il percorso sulla mappa","s2p":"Inserite partenza e arrivo per vedere il percorso e le informazioni stradali di ogni paese attraversato.","s2s":"I dati in tempo reale richiedono internet. I lavori provengono da fonti ufficiali, in alcuni paesi.","t3":"Lungo la strada","a3":"Carburante, parcheggio, sosta, officina","s3h":"Fare il pieno, parcheggiare, sostare","s3p":"Officine, gommisti e carro attrezzi lungo il percorso. Vedete gli amici sulla mappa. La schermata guasto ha numeri d’emergenza e invio della posizione.","t4":"Valico di frontiera","a4":"Documenti, velocità, pedaggi, attesa","s4h":"Da sapere prima del confine","hiz":"Limiti (km/h): centro abitato {a}, fuori città {b}, autostrada {c}.","kaynak":"Fonte","s4s":"I tempi di attesa sono rilevati dagli utenti, non ufficiali.","t5":"Guida all’arrivo","a5":"In base al passaporto","ornek":"esempio","s5b":"Pagina del paese","s5f":"Foto sul cartello","rehber":"GUIDA: {c}","t6":"Hotel, tour, auto","a6":"Pubblicità: link affiliati","s6h":"Alloggio e trasporti","s6b":"Vedi le opzioni","t7":"Strumenti","a7":"Visto, budget, avvisi","s7h":"Da controllare prima di partire","tumu":"Tutti gli strumenti","c":{"sarj":"RICARICA","adres":"Via e indirizzo","totem":["CARBURANTE","PARCHEGGIO","OFFICINA, GOMME","SOCCORSO"],"sinir":"Confine e codice stradale","otel":"HOTEL, TOUR","kule":["VISTO, PASSAPORTO","BUDGET, VIAGGIO","AVVISI","SCOPRIRE"]}},"ru":{"geri":"На главную","gaz":"ГАЗ","gazAlt":"удерживайте или листайте","onceki":"Предыдущая остановка","sonraki":"Следующая остановка","duraklar":"Остановки","k0":"Старт","k1":"Зарядка","k2":"Карта","k3":"В пути","k4":"Граница","k5":"Город","k6":"Отели, туры","k7":"Инструменты","reklam":"Реклама","s0h":"Готовы в путь?","s0p":"Удерживайте «ГАЗ», листайте или выберите остановку внизу.","s0b":"К зарядке","yolAc":"Открыть планировщик поездки","s0s":"Это не навигационное приложение.","t1":"Зарядная станция","a1":"По пути или рядом с вами","s1h":"Есть ли свободное место?","s1p":"Данные о занятости в реальном времени: {u}.","s1b":"Проверить сейчас","s1s":"Зависит от источника; в других странах данных в реальном времени нет. Цены зарядки не показываются.","t2":"Карта","a2":"Адрес, маршрут, сведения о дороге","s2h":"Маршрут на карте","s2p":"Введите начало и конец пути, чтобы увидеть маршрут и сведения о дорогах каждой страны.","s2s":"Для актуальных данных нужен интернет. Дорожные работы — из официальных источников, в отдельных странах.","t3":"В пути","a3":"Топливо, парковка, отдых, сервис","s3h":"Заправка, парковка, отдых","s3p":"Сервисы, шиномонтаж и эвакуаторы по пути. Друзья видны на карте. На экране поломки — экстренные номера и отправка местоположения.","t4":"Пограничный переход","a4":"Документы, скорость, сборы, ожидание","s4h":"Что знать до границы","hiz":"Скорость (км/ч): в городе {a}, за городом {b}, на автомагистрали {c}.","kaynak":"Источник","s4s":"Время ожидания измеряют пользователи, это не официальные данные.","t5":"Путеводитель по прибытии","a5":"С учётом вашего паспорта","ornek":"пример","s5b":"Страница страны","s5f":"Фото на щите","rehber":"ГИД: {c}","t6":"Отели, туры, авто","a6":"Реклама: партнёрские ссылки","s6h":"Жильё и транспорт","s6b":"Посмотреть варианты","t7":"Инструменты","a7":"Виза, бюджет, предупреждения","s7h":"Проверьте перед отъездом","tumu":"Все инструменты","c":{"sarj":"ЗАРЯДКА","adres":"Улица и адрес","totem":["ТОПЛИВО","ПАРКОВКА, ОТДЫХ","СЕРВИС, ШИНЫ","ЭВАКУАТОР"],"sinir":"Граница и правила","otel":"ОТЕЛИ, ТУРЫ","kule":["ВИЗА, ПАСПОРТ","БЮДЖЕТ, ДОРОГА","ПРЕДУПРЕЖДЕНИЯ","ОТКРЫТИЯ"]}},"ar":{"geri":"الرئيسية","gaz":"انطلق","gazAlt":"اضغط مطولاً أو مرّر","onceki":"المحطة السابقة","sonraki":"المحطة التالية","duraklar":"المحطات","k0":"البداية","k1":"الشحن","k2":"الخريطة","k3":"على الطريق","k4":"الحدود","k5":"المدينة","k6":"فنادق وجولات","k7":"الأدوات","reklam":"إعلان","s0h":"هل أنتم مستعدون للانطلاق؟","s0p":"اضغط مطولاً على «انطلق» أو مرّر أو اختر محطة من الأسفل.","s0b":"إلى الشحن","yolAc":"افتح مخطط الرحلة البرية","s0s":"هذا ليس تطبيق ملاحة.","t1":"محطة شحن","a1":"على طريقك أو الأقرب إليك","s1h":"هل يوجد شاحن متاح؟","s1p":"حالة التوفر المباشرة في: {u}.","s1b":"تحقّق الآن","s1s":"تختلف حسب المصدر، ولا بيانات مباشرة في البلدان الأخرى. لا تُعرض أسعار الشحن.","t2":"الخريطة","a2":"العنوان والمسار ومعلومات الطريق","s2h":"شاهد طريقك على الخريطة","s2p":"أدخل نقطة الانطلاق والوجهة لترى المسار ومعلومات الطريق لكل بلد تعبره.","s2s":"البيانات المباشرة تحتاج إلى الإنترنت. أشغال الطرق من مصادر رسمية في بلدان محددة.","t3":"على الطريق","a3":"وقود ومواقف واستراحة وصيانة","s3h":"وقود وموقف واستراحة","s3p":"ورش وإطارات وسحب على الطريق. شاهد أصدقاءك على الخريطة. شاشة الأعطال تعرض أرقام الطوارئ وإرسال الموقع.","t4":"المعبر الحدودي","a4":"الوثائق والسرعة والرسوم والانتظار","s4h":"اعرف قبل الحدود","hiz":"حدود السرعة (كم/س): داخل المدن {a}، خارجها {b}، الطريق السريع {c}.","kaynak":"المصدر","s4s":"أوقات الانتظار من قياسات المستخدمين وليست رسمية.","t5":"الدليل عند الوصول","a5":"حسب جواز سفرك","ornek":"مثال","s5b":"صفحة البلد","s5f":"الصورة على اللوحة","rehber":"دليل {c}","t6":"فنادق وجولات وسيارات","a6":"إعلان: روابط تابعة","s6h":"الإقامة والتنقل","s6b":"عرض الخيارات","t7":"الأدوات","a7":"التأشيرة والميزانية والتنبيهات","s7h":"تحقّق قبل الانطلاق","tumu":"كل الأدوات","c":{"sarj":"محطة شحن","adres":"الشارع والعنوان","totem":["وقود","مواقف واستراحة","صيانة وإطارات","سحب السيارات"],"sinir":"الحدود وقواعد الطريق","otel":"فنادق وجولات","kule":["التأشيرة والجواز","الميزانية والنقل","التنبيهات","اكتشف"]}},"zh":{"geri":"首页","gaz":"前进","gazAlt":"按住或滑动","onceki":"上一站","sonraki":"下一站","duraklar":"站点","k0":"起点","k1":"充电","k2":"地图","k3":"沿途","k4":"边境","k5":"城市","k6":"酒店和游览","k7":"工具","reklam":"广告","s0h":"准备上路了吗？","s0p":"按住“前进”、滑动，或点按下方任一站点。","s0b":"前往充电站","yolAc":"打开自驾规划器","s0s":"这不是导航应用。","t1":"充电站","a1":"路线上或离您最近","s1h":"有空闲充电桩吗？","s1p":"以下国家可查看实时空位：{u}。","s1b":"立即查看","s1s":"视数据来源而定；其他国家暂无实时数据。不显示充电价格。","t2":"地图","a2":"地址、路线、路况信息","s2h":"在地图上查看路线","s2p":"输入起点和终点，查看路线及沿途各国的道路信息。","s2s":"实时数据需要联网。道路施工信息来自官方来源，仅限部分国家。","t3":"沿途","a3":"加油、停车、休息、维修","s3h":"加油、停车、歇一歇","s3p":"沿途的修车厂、轮胎店和拖车。在地图上看到同行好友。故障页面提供紧急电话和位置发送。","t4":"边境口岸","a4":"证件、限速、收费、等候","s4h":"过境前须知","hiz":"限速（公里/小时）：市区 {a}，郊外 {b}，高速 {c}。","kaynak":"来源","s4s":"等候时间由用户测量，并非官方数据。","t5":"抵达指南","a5":"按您的护照","ornek":"示例","s5b":"国家页面","s5f":"路牌上的照片","rehber":"{c}指南","t6":"酒店、游览、租车","a6":"广告：联盟链接","s6h":"住宿与交通","s6b":"查看选项","t7":"工具","a7":"签证、预算、提醒","s7h":"出发前查看","tumu":"全部工具","c":{"sarj":"充电站","adres":"街道与地址","totem":["加油","停车、休息","维修、轮胎","拖车"],"sinir":"边境与交通规则","otel":"酒店、游览","kule":["签证、护照","预算、交通","提醒","探索"]}},"ja":{"geri":"ホーム","gaz":"進む","gazAlt":"長押しかスワイプ","onceki":"前の停車地","sonraki":"次の停車地","duraklar":"停車地","k0":"出発","k1":"充電","k2":"地図","k3":"道中","k4":"国境","k5":"都市","k6":"宿とツアー","k7":"ツール","reklam":"広告","s0h":"出発の準備はできましたか？","s0p":"「進む」を長押しするか、スワイプするか、下の停車地を選んでください。","s0b":"充電へ","yolAc":"ドライブプランナーを開く","s0s":"これはカーナビアプリではありません。","t1":"充電ステーション","a1":"ルート上または最寄り","s1h":"空いている充電器はありますか？","s1p":"リアルタイム空き状況の対象国：{u}。","s1b":"今すぐ確認","s1s":"情報源により異なります。他の国のリアルタイム情報はありません。充電料金は表示しません。","t2":"地図","a2":"住所・ルート・道路情報","s2h":"地図でルートを見る","s2p":"出発地と目的地を入力すると、ルートと通過する各国の道路情報がわかります。","s2s":"リアルタイム情報には通信が必要です。工事情報は公式情報源によるもので、対象は一部の国です。","t3":"道中","a3":"給油・駐車・休憩・整備","s3h":"給油、駐車、ひと休み","s3p":"道中の整備工場、タイヤ店、レッカー。友だちの位置も地図で確認。故障画面には緊急番号と現在地の送信があります。","t4":"国境検問所","a4":"書類・速度・料金・待ち時間","s4h":"国境を越える前に","hiz":"制限速度（km/h）：市街地 {a}、郊外 {b}、高速道路 {c}。","kaynak":"出典","s4s":"待ち時間は利用者の計測で、公式情報ではありません。","t5":"到着後のガイド","a5":"パスポートに合わせて","ornek":"例","s5b":"国のページ","s5f":"看板の写真","rehber":"{c}ガイド","t6":"宿・ツアー・車","a6":"広告：アフィリエイトリンク","s6h":"宿泊と移動","s6b":"選択肢を見る","t7":"ツール","a7":"ビザ・予算・注意情報","s7h":"出発前に確認","tumu":"すべてのツール","c":{"sarj":"充電ステーション","adres":"通りと住所","totem":["給油","駐車・休憩","整備・タイヤ","レッカー"],"sinir":"国境と交通ルール","otel":"宿・ツアー","kule":["ビザ・旅券","予算・交通","注意情報","発見"]}}});
  const st = document.createElement("style"); st.textContent = `#pvc{--ink:#0a101c;--ink2:#121b2c;--line:#2a3650;--cream:#f3ecdd;--mute:#aab4c9;--amber:#ffb84d;--volt:#b9f267;--pvf:"Bricolage Grotesque",Manrope,"IBM Plex Sans Arabic",system-ui,sans-serif;--pvb:Figtree,Manrope,"IBM Plex Sans Arabic",system-ui,sans-serif;font:400 16px/1.5 var(--pvb);color:var(--cream);text-align:start}#pvc *{box-sizing:border-box;margin:0;padding:0}#pvc[hidden],#pvc [hidden]{display:none!important}#pvc button{font:inherit;color:inherit;cursor:pointer;background:none;border:0}#pvc :focus-visible{outline:3px solid var(--amber);outline-offset:2px}#pvc .pv-ad{display:inline-block;font:700 12px/1 var(--pvb);border:1px solid currentColor;border-radius:5px;padding:3px 5px;vertical-align:2px}#pvc .pv-back svg{width:14px;height:14px}#pvc:dir(rtl) .pv-yon{transform:scaleX(-1)}#pve a.pv-kl{color:var(--ink);text-decoration:underline;text-underline-offset:2px;display:inline-block;padding:4px 0}#pvc{position:fixed;inset:0;z-index:1000;background:var(--ink);overflow-y:auto;overscroll-behavior:contain;clip-path:inset(0 0 0 0 round 0)}#pvc.ani{transition:clip-path .6s cubic-bezier(.7,0,.2,1)}#pvd{position:relative;height:760vh}#pvs{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden}#pvv{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab;display:block}#pvc .pv-top{position:absolute;left:0;right:0;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:8px 12px;padding-top:max(8px,env(safe-area-inset-top))}#pvc .pv-back{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:99px;background:var(--cream);color:var(--ink);font-weight:800}#pvt{position:absolute;left:50%;top:62px;width:min(92%,600px);transform-origin:50% 0;background:var(--ink2);border:3px solid var(--volt);border-radius:16px;box-shadow:0 14px 30px #0008;padding:10px 14px;display:flex;gap:12px;align-items:center;pointer-events:none;opacity:0}#pvt.a{border-color:var(--amber)}#pvt svg{width:40px;height:40px;flex:none}#pvt b{display:block;font:800 clamp(22px,6.4vw,36px)/1.05 var(--pvf)}#pvt span{display:block;font-size:14px;font-weight:600;color:var(--mute)}#pvk{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#18233a,#0a101c 70px);border-radius:26px 26px 0 0;padding:12px 12px max(10px,env(safe-area-inset-bottom));box-shadow:0 -10px 30px #0006,inset 0 2px 0 #ffffff26}.pvki{max-width:980px;margin:0 auto}#pve{background:var(--cream);color:var(--ink);border-radius:18px;padding:10px 14px;height:max(184px,min(232px,29dvh));overflow-y:auto}#pve h2{font:800 20px/1.15 var(--pvf);margin-bottom:4px}#pve p{font-size:15px;line-height:1.38}#pve .s{font-size:12.5px;color:#465069;line-height:1.35;margin-top:5px}#pvc .pv-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#pvc .pv-act{min-height:44px;min-width:46px;padding:4px 14px;border-radius:12px;background:var(--ink);color:var(--cream);font-weight:800;font-size:15px;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}#pvc .pv-act.go2{background:var(--volt);color:#10151f}#pvc .pv-act.alt{background:#e3dccb;color:var(--ink)}#pvc .pv-act[aria-pressed=true]{background:var(--ink);color:var(--cream)}#pvc .pv-ctrl{display:flex;gap:8px;align-items:stretch;margin-top:10px}#pvc .pv-nav{width:56px;min-height:52px;border-radius:14px;background:#2a3650;font-weight:900;font-size:24px}#pvc #pvg{flex:1;min-height:52px;border-radius:14px;background:var(--volt);color:#10200a;font-weight:900;font-size:17px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:0 5px 0 #6f9a2f;line-height:1.15}#pvc #pvg small{display:block;font-size:12px;font-weight:600}#pvc #pvg.on{transform:translateY(4px);box-shadow:0 1px 0 #6f9a2f}#pvc .pv-stops{display:flex;gap:4px;margin-top:10px;overflow-x:auto;scrollbar-width:none}#pvc .pv-stops button{flex:1 0 auto;min-height:44px;padding:0 10px;border-radius:10px;font:700 13px var(--pvb);color:var(--mute);border-bottom:4px solid var(--line)}#pvc .pv-stops button[aria-current=true]{color:var(--cream);border-color:var(--volt)}@media(min-width:800px){#pve{height:168px;padding:14px 20px}.pvki{display:grid;grid-template-columns:1fr 340px;gap:6px 16px;align-items:center}#pvc .pv-ctrl{margin-top:0}#pvc .pv-stops{grid-column:1/-1;margin-top:4px}}#pve::after{content:"";display:block;position:sticky;bottom:-10px;height:20px;margin-top:-20px;background:linear-gradient(transparent,var(--cream));pointer-events:none}@media(max-height:700px) and (max-width:799px){#pve{height:166px;padding:8px 12px}#pve h2{font-size:17px}#pve p{font-size:14px}#pvc #pvg small{display:none}#pvt{top:56px;padding:6px 12px}#pvt b{font-size:22px}#pvt svg{width:30px;height:30px}}.pv-nav svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}[dir=rtl] .pv-nav svg{transform:scaleX(-1)}@media(prefers-reduced-motion:reduce){#pvc.ani{transition:none}}`; document.head.appendChild(st);
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const N = 7, GAP = 90, D = 17;
  let g, W = 0, H = 0, VB = 0, HZ = 0, F = 0, CH = 0, DPR = 1, p = 0, look = 0, flash = 0, AIM = 0;
  /* Gök ve yol nesneleri (tuval). M: dildeki yazılar. */

/* renk geçişleri: sabah -> gün -> akşam -> gece */
const SKY=[['#1c2c55','#f2a35a','#22332c','#3d4670'],['#1a2850','#ee985c','#20302b','#394269'],['#17244a','#e28a62','#1e2d2b','#343d63'],['#141f43','#c97b6c','#1b292a','#2e365b'],['#111a3b','#a56a78','#182428','#283053'],['#0e1634','#80598a','#152026','#232a4b'],['#0b122b','#5c4a7a','#121b23','#1e2443'],['#090e22','#44406a','#0f171f','#1a203b']];
const mix=(a,b,t)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);return'rgb('+[16,8,0].map(s=>Math.round((x>>s&255)*(1-t)+(y>>s&255)*t)).join()+')'};
const ease=t=>{const s=t*t*(3-2*t);return s*.8+t*.2};
const camFor=q=>{const i=Math.min(N-1,Math.floor(q));return (i+ease(q-i))*GAP};


/* çizim yardımcıları */
const R=(x,y,w,h,c,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
const P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const T=(s,x,y,size,c='#fff',w=900,max)=>{g.save();g.translate(x,y);g.scale(.02,.02);g.fillStyle=c;g.font=`${w} ${size*50}px Figtree,Manrope,"IBM Plex Sans Arabic",system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0,max?max*50:undefined);g.restore()};
let IMG=new Image(),CITY='';
const bolt=(x,y,s,c)=>P([[x+.2*s,y-s],[x-.5*s,y+.15*s],[x,y+.15*s],[x-.2*s,y+s],[x+.55*s,y-.15*s],[x+.02*s,y-.15*s]],c);

/* nesneler: birim metre, zemin y=0, yukarı negatif */
const OBJ={
 1(t){ // şarj istasyonu
  R(-4.6,-.15,9.2,.3,'#cfd8e3');
  R(-4.2,-5,.28,5,'#e9eef5');R(3.9,-5,.28,5,'#e9eef5');
  R(-4.8,-5.9,9.6,1,'#24462c',.25);R(-4.8,-5.05,9.6,.18,'#b9f267');
  bolt(-3.6,-5.45,.36,'#fff');T(M.c.sarj,.4,-5.38,.62,'#fff',900,6.8);
  [-2.6,-.2,2.2].forEach((x,i)=>{
   R(x,-2.7,1.15,2.7,'#f4f7fb',.28);R(x+.14,-2.48,.87,.85,'#0a101c',.1);
   bolt(x+.575,-2.05,.32,flash&&Math.sin(t/130+i)>0?'#fff':'#b9f267');
   g.strokeStyle='#0a101c';g.lineWidth=.1;g.beginPath();g.moveTo(x+1.15,-1.5);g.bezierCurveTo(x+2,-1.4,x+1.8,0,x+1.3,-.8);g.stroke();
   C(x+.575,-1.2,.13,'#b9f267')});
  R(-6.3,-7.4,1.3,7.4,'#0a101c',.2);R(-6.15,-7.25,1,2,'#24462c',.15);bolt(-5.65,-6.25,.7,'#fff');T('EV',-5.65,-4.6,.6,'#b9f267');
 },
 2(){ // harita panosu + yol çalışması
  R(-3.6,-2,.25,2,'#667');R(3.3,-2,.25,2,'#667');
  R(-4.4,-7.6,8.8,5.8,'#0a101c',.35);R(-4.15,-7.35,8.3,5.3,'#e8ecdf',.2);
  g.lineWidth=.16;g.strokeStyle='#fff';for(let i=-3;i<4;i++){g.beginPath();g.moveTo(i*1.2,-7.3);g.lineTo(i*1.2+.7,-2.1);g.stroke()}
  [['#1c2a4a',[[-4,-2.6],[-1.8,-3.6],[-.6,-5.2],[1.4,-5.4],[2.4,-6.4]]],['#e5484d',[[-.6,-5.2],[.5,-5.3]]],['#ffb84d',[[1.4,-5.4],[2,-6]]]].forEach(([c,a])=>{g.strokeStyle=c;g.lineWidth=.32;g.lineCap='round';g.beginPath();a.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()});
  C(2.4,-6.7,.45,'#e5484d');C(2.4,-6.7,.17,'#fff');
  R(-3.9,-7.1,4.7,.95,'#fff',.45);T(M.c.adres,-1.55,-6.6,.46,'#0a101c',800,4.1);
  [-3,-1.8,-.6].forEach(x=>{P([[x,-1.1],[x+.35,0],[x-.35,0]],'#ff7a1a');R(x-.17,-.6,.34,.18,'#fff');R(x-.45,-.1,.9,.14,'#ff7a1a')});
 },
 3(){ // hizmet totemi
  R(-2.9,-.9,.3,.9,'#555');R(2.6,-.9,.3,.9,'#555');
  R(-3.5,-7.6,7,6.8,'#121b2c',.35);
  M.c.totem.map((s,i)=>[s,i?'#fff':'#ffb84d']).forEach(([s,c],i)=>{R(-3.2,-7.3+i*1.55,6.4,1.35,'#1c2a4a',.18);T(s,0,-6.62+i*1.55,.66,c,900,5.9)});
  R(4.1,-3.4,1.5,3.4,'#e5484d',.3);T('SOS',4.85,-2.7,.6);C(4.85,-1.5,.35,'#fff');
 },
 4(t,dz){ // sınır kapısı (yolu kaplar)
  const open=Math.max(0,Math.min(1,(34-dz)/14));
  R(-7.4,-7.2,.6,7.2,'#dfe5ee');R(6.8,-7.2,.6,7.2,'#dfe5ee');
  R(-8,-8.6,16,2,'#1c2a4a',.3);
  for(let i=0;i<12;i++){const a=i/12*6.283;C(-5.9+Math.cos(a)*.6,-7.6+Math.sin(a)*.6,.09,'#ffb84d')}
  T(M.ulke,.3,-7.85,.95,'#fff',900,8);T(M.c.sinir,.3,-6.98,.5,'#fff',600);
  R(7.5,-3.6,3,3.6,'#f4f7fb',.25);R(7.8,-3.1,2.4,1.3,'#7fb4e8',.1);R(7.3,-4,3.4,.45,'#e5484d');
  [[-6.8,1],[6.8,-1]].forEach(([x,dir])=>{g.save();g.translate(x,-1.3);g.rotate(-dir*open*1.35);for(let i=0;i<8;i++)R(dir>0?i*.82:-(i+1)*.82,-.17,.82,.34,i%2?'#fff':'#e5484d');g.restore();R(x-.3,-1.6,.6,1.6,'#0a101c',.1)});
 },
 5(){ // şehir
  const b=[[-15,6,'#41528a'],[-12,9,'#35457c'],[-9.4,5,'#4a5a94'],[8,7,'#41528a'],[10.8,11,'#35457c'],[13.6,6,'#4a5a94']];
  b.forEach(([x,h,c],k)=>{R(x,-h,2.6,h,c,.15);for(let j=1;j<h-.6;j+=1.1)for(let i=0;i<2;i++)if((j*3+i+k)%3>0.5)R(x+.45+i*1.1,-j-.4,.55,.55,'#ffd77a')});
  R(-4.6,-2.2,.3,2.2,'#556');R(4.3,-2.2,.3,2.2,'#556');
  R(-5.2,-8.6,10.4,6.6,'#fff',.3);
  if(IMG.complete&&IMG.naturalWidth){const bw=10,bh=5.1,ir=IMG.naturalWidth/IMG.naturalHeight,br=bw/bh;let sw=IMG.naturalWidth,sh=IMG.naturalHeight;ir>br?sw=sh*br:sh=sw/br;g.drawImage(IMG,(IMG.naturalWidth-sw)/2,(IMG.naturalHeight-sh)/2,sw,sh,-5,-8.4,bw,bh)}else R(-5,-8.4,10,5.1,'#c98d5c');
  T(CITY,0,-2.65,.72,'#0a101c',900,9.6);
 },
 6(){ // otel
  R(-4.5,-6,9,6,'#7b3f63',.2);R(-5,-6.5,10,.65,'#4a2340',.2);
  for(let r=0;r<2;r++)for(let c=0;c<5;c++)R(-3.9+c*1.7,-5.3+r*1.55,.9,1,(r*c+r+c)%4?'#ffd77a':'#37203a',.1);
  R(-1.2,-1.8,2.4,1.8,'#ffe7a8',.2);R(-2,-2.3,4,.45,'#ffb84d',.15);
  R(-3,-8.9,6,2.4,'#0a101c',.3);T(M.c.otel,0,-8.15,.85,'#ffb84d',900,5.4);
  R(-1.35,-7.55,2.7,.8,'#ffb84d',.15);T(M.reklam,0,-7.13,.6,'#0a101c',900,2.4);
 },
 7(){ // bilgi kulesi
  R(-.35,-2.4,.7,2.4,'#8a94a8');
  R(-4.2,-7.8,8.4,5.6,'#0a101c',.4);
  M.c.kule.map((s,i)=>[s,['#b9f267','#ffb84d','#ff8a8d','#9ec3ff'][i]]).forEach(([s,c],i)=>{R(-3.8,-7.45+i*1.27,.35,.95,c);T(s,.25,-6.95+i*1.27,.68,'#fff',900,6.8)});
  C(0,-8.25,.35,'#e5484d');
 }
};
const OX={1:6.4,2:6.6,3:5.6,4:0,5:0,6:6.4,7:5.8};
const HALF={1:5.6,2:6,3:4.6,4:8.2,5:5.6,6:5.2,7:4.4};

  const stopZ = i => i*GAP + D;
  let cam = 0, hits = [];
  function draw(t, small){
    const i0 = Math.min(N-1, Math.floor(p)), m = p - i0;
    cam = camFor(p);
    const col = k => mix(SKY[i0][k], SKY[i0+1][k], m);
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    const gr = g.createLinearGradient(0, 0, 0, HZ); gr.addColorStop(0, col(0)); gr.addColorStop(1, col(1)); g.fillStyle = gr; g.fillRect(0, 0, W, HZ+1);
    const wide = W >= 800; let off = 0;
    for (let i = 1; i <= N; i++){ const w = Math.max(0, 1 - Math.abs(p-i)); if (w > 0 && OX[i]){ const sx = OX[i]*F/D, want = AIM || (wide ? W*.64 : W*.56); off += w*w*(3-2*w)*(want - (W/2+sx)); } }
    if (small) off = AIM - W/2 - OX[1]*F/(stopZ(1)-cam);
    const cx = W/2 + off + look;
    C(cx+W*.22, HZ-HZ*.22, wide ? 30 : 18, "#ffd39a");
    const mh = (a, sc, amp, c) => { const pts = [[-20, HZ+1]]; for (let x = -20; x <= W+40; x += 24){ const u = (x - off*.2 - look*.4 + cam*sc)/a; pts.push([x, HZ - amp*(.55 + .3*Math.sin(u) + .2*Math.sin(u*2.7+1))]); } pts.push([W+40, HZ+1]); P(pts, c); };
    const alp = Math.max(.35, 1 - Math.abs(p-4)/2.5);
    mh(70, .2, (wide ? 150 : 90)*alp, col(3)); mh(43, .5, (wide ? 60 : 36), mix(SKY[i0][2], SKY[i0+1][3], .5));
    g.fillStyle = col(2); g.fillRect(0, HZ, W, H-HZ);
    const PX = (x, z) => cx + x*F/z, PY = (y, z) => HZ + (CH-y)*F/z;
    const quad = (x1, x2, z1, z2, c) => P([[PX(x1,z1),PY(0,z1)],[PX(x2,z1),PY(0,z1)],[PX(x2,z2),PY(0,z2)],[PX(x1,z2),PY(0,z2)]], c);
    const near = CH*F/(H-HZ+40), far = 600;
    quad(-6.4, 6.4, near, far, "#59607a"); quad(-5.9, 5.9, near, far, "#1e2433");
    quad(-5.3, -5.05, near, far, "#e9e2d2"); quad(5.05, 5.3, near, far, "#ffb84d");
    for (let z = 12-(cam%12); z < 220; z += 12){ const a = Math.max(near, z), b = z+5; if (b > a) quad(-.14, .14, a, b, "#f3ecdd"); }
    const list = [];
    for (let z = 14-(cam%14); z < 260; z += 14){ const n = Math.round((cam+z)/14);
      [-1, 1].forEach(s=>{ list.push({z, f:()=>{ R(-.1,-1,.2,1,"#8b93ab"); R(-.1,-1,.2,.25, s<0 ? "#fff" : "#ffb84d"); }, x:s*7});
        const x = s*(13 + (n*7%5)*2.2 + (s>0 ? 3 : 0));
        list.push({z:z+5, x, f:()=>{ const h = 4 + (n*11%3); P([[0,-h-2],[.7,-h*.6],[.45,-.3],[-.45,-.3],[-.7,-h*.6]], "#16302c"); }}); }); }
    for (let i = 1; i <= N; i++){ const dz = stopZ(i) - cam; if (dz > 5 && dz < 330) list.push({z:dz, x:OX[i], id:i, f:()=>OBJ[i](t, dz)}); }
    list.sort((a, b)=>b.z - a.z);
    if (!small) hits = [];
    for (const o of list){ const s = F/o.z; let sx = PX(o.x, o.z), k = s;
      if (o.id && !wide && !small && o.z < D*2){ const fit = Math.min(1, (W*.94)/(HALF[o.id]*2*s)); k = s*fit;
        const hw = HALF[o.id]*k, c = Math.max(hw+4, Math.min(W-hw-4, sx)), w = Math.max(0, Math.min(1, (D*2-o.z)/D)); sx += (c-sx)*w; }
      g.save(); g.translate(sx, PY(0, o.z)); g.scale(k, k); g.globalAlpha = o.z > 200 ? (330-o.z)/130 : o.z < 8 ? Math.max(0, (o.z-5)/3) : 1; o.f(); g.restore();
      if (!small && o.id && o.z < 120) hits.push({id:o.id, x:sx, y:PY(0, o.z), w:HALF[o.id]*k, h:10*k}); }
    if (!small){ g.fillStyle = "#0d1424"; g.beginPath(); g.moveTo(0, VB+4); g.quadraticCurveTo(W/2, VB-30, W, VB+4); g.lineTo(W, H); g.lineTo(0, H); g.fill(); }
  }

  /* ---- ana sayfadaki küçük pencere ---- */
  let miniT = 0, miniOn = true, gozlenen = null, io = null;
  function drawMini(t){
    const mini = document.getElementById("pvm"); if (!mini) return false;
    if (mini !== gozlenen){ gozlenen = mini; miniOn = true; miniT = -1e9; if (io) io.disconnect(); if ("IntersectionObserver" in window){ io = new IntersectionObserver(e=>miniOn = e[e.length-1].isIntersecting); io.observe(mini); } }
    if (!miniOn || t - miniT < (RM ? 600 : 50)) return true;
    miniT = t;
    const w = mini.clientWidth, h = mini.clientHeight; if (!w) return true;
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    if (mini.width !== Math.round(w*dpr) || mini.height !== Math.round(h*dpr)){ mini.width = Math.round(w*dpr); mini.height = Math.round(h*dpr); }
    g = mini.getContext("2d"); W = w; H = h; DPR = dpr; VB = h; HZ = h*.5; F = Math.min(w*.95, h*1.5); CH = Math.max(3, Math.min(7, (h-HZ)*D/F*.8));
    AIM = w*(document.dir === "rtl" ? .25 : .75); look = 0;
    p = .8 + (RM ? 0 : Math.sin(t/2600)*.035); draw(t, true); AIM = 0;
    return true;
  }

  /* ---- ön cam ---- */
  let car = null, cv, drive, stg, dash, screenEl, sign, gas, tp = 0, lookT = 0, cur = -1, cp = 0, clook = 0, open = false, dirty = true, holding = false, anim = 0, geri = null, sinir = null, ulke = "AT", raf = 0, lastT = 0, imzaSon = "";
  const $ = s => car.querySelector(s);
  const ok = d => '<svg class="pv-yon" viewBox="0 0 12 20" aria-hidden="true" width="12" height="20"><path d="'+(d ? "M2 2l8 8-8 8" : "M10 2 2 10l8 8")+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  function kur(){
    car = document.createElement("div"); car.id = "pvc"; car.hidden = true; car.setAttribute("role", "dialog"); car.setAttribute("aria-modal", "true"); car.setAttribute("aria-label", M.duraklar);
    car.innerHTML = '<section id="pvd"><div id="pvs"><canvas id="pvv" aria-hidden="true"></canvas><div class="pv-top"><button type="button" class="pv-back">'+ok(0)+esc(M.geri)+'</button></div><div id="pvt" aria-hidden="true"></div>'+
      '<div id="pvk"><div class="pvki"><div id="pve" aria-live="polite"></div><div class="pv-ctrl"><button type="button" class="pv-nav" data-yon="-1" aria-label="'+esc(M.onceki)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" id="pvg">'+esc(M.gaz)+'<small>'+esc(M.gazAlt)+'</small></button><button type="button" class="pv-nav" data-yon="1" aria-label="'+esc(M.sonraki)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>'+
      '<nav class="pv-stops" aria-label="'+esc(M.duraklar)+'">'+[0,1,2,3,4,5,6,7].map(i=>'<button type="button" data-go="'+i+'">'+esc(M["k"+i])+'</button>').join("")+'</nav></div></div></div></section>';
    document.body.appendChild(car);
    cv = $("#pvv"); drive = $("#pvd"); stg = $("#pvs"); dash = $("#pvk"); screenEl = $("#pve"); sign = $("#pvt"); gas = $("#pvg");
    $(".pv-back").addEventListener("click", ()=>kapat(true));
    car.addEventListener("wheel", stopAnim, {passive:true});
    car.addEventListener("keydown", e=>{ if (e.key === "Escape") kapat(true); });
    car.addEventListener("click", e=>{
      const go = e.target.closest("[data-go]"); if (go) goTo(+go.dataset.go);
      const y = e.target.closest("[data-yon]"); if (y){ const d = +y.dataset.yon; goTo(d < 0 ? Math.ceil(scrollP()-.05)-1 : Math.floor(scrollP()+.05)+1); }
      const c = e.target.closest("[data-c]"); if (c){ ulke = c.dataset.c; cur = -1; dirty = true; setTimeout(()=>{ const b = screenEl.querySelector('[data-c="'+ulke+'"]'); if (b) b.focus({preventScroll:true}); }, 120); }
    });
    let cd = null;
    cv.addEventListener("pointerdown", e=>{ stopAnim(); cd = {x:e.clientX, y:e.clientY, ly:e.clientY, m:e.pointerType === "mouse", moved:0}; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", e=>{ if (!cd) return; const dx = e.clientX - cd.x; cd.moved = Math.max(cd.moved, Math.abs(dx), Math.abs(e.clientY-cd.y)); lookT = Math.max(-W*.45, Math.min(W*.45, dx)); if (cd.m){ car.scrollTop += (cd.ly-e.clientY)*3; cd.ly = e.clientY; } });
    const end = e => { if (!cd) return; if (e.type === "pointerup" && cd.moved < 8){ const h = hits.filter(h=>Math.abs(e.clientX-h.x) < Math.max(28, h.w) && e.clientY < h.y+10 && e.clientY > h.y - Math.max(44, h.h)).pop(); if (h) goTo(h.id); } cd = null; lookT = 0; };
    cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    let downAt = 0;
    const gasOn = () => { stopAnim(); if (holding) return; holding = true; downAt = performance.now(); gas.classList.add("on"); };
    const gasOff = tap => { if (!holding) return; holding = false; gas.classList.remove("on"); if (tap && performance.now()-downAt < 250) goTo(Math.floor(scrollP()+.05)+1); };
    gas.addEventListener("pointerdown", e=>{ gas.setPointerCapture(e.pointerId); gasOn(); });
    gas.addEventListener("pointerup", ()=>gasOff(true)); gas.addEventListener("pointercancel", ()=>gasOff(false)); gas.addEventListener("lostpointercapture", ()=>gasOff(false));
    gas.addEventListener("keydown", e=>{ if (e.key === " " || e.key === "Enter"){ e.preventDefault(); if (!e.repeat) gasOn(); } });
    gas.addEventListener("keyup", e=>{ if (e.key === " " || e.key === "Enter"){ e.preventDefault(); gasOff(true); } });
    gas.addEventListener("contextmenu", e=>e.preventDefault());
    addEventListener("resize", ()=>{ if (open){ const i = cp; size(); car.scrollTop = yFor(i); } });
  }
  const range = () => drive.offsetHeight - stg.offsetHeight;
  const scrollP = () => Math.max(0, Math.min(N, car.scrollTop/range()*N));
  const yFor = i => range()*i/N;
  const stopAnim = () => cancelAnimationFrame(anim);
  function goTo(i, now){
    i = Math.max(0, Math.min(N, i)); stopAnim();
    if (RM || now){ car.scrollTop = yFor(i); return; }
    const a = car.scrollTop, b = yFor(i), t0 = performance.now(), dur = Math.min(1800, 450 + Math.abs(b-a)/range()*N*280);
    const step = t => { const k = Math.max(0, Math.min(1, (t-t0)/dur)), e = k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2; car.scrollTop = a + (b-a)*e; if (k < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  }
  function size(){ const w = stg.clientWidth, h = stg.clientHeight, dpr = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr); dirty = true; }
  function setGlobals(){
    g = cv.getContext("2d"); W = stg.clientWidth; H = stg.clientHeight; DPR = cv.width/W; VB = H - dash.offsetHeight;
    const wide = W >= 800; HZ = Math.min(wide ? VB*.56 : VB*.6, VB-100);
    F = wide ? Math.min(W*.6, VB*1.2) : Math.min(W*1.32, VB*1.1);
    CH = Math.max(3, Math.min(7, (VB-HZ-18)*D/F));
  }
  // Hedef ve fotoğraf PV'den; değişince tabela ve ekran yenilenir.
  function durumAl(){
    const k = [PV.iso, PV.ft, PV.acil, PV.durum].join("|"); if (k === imzaSon) return; imzaSon = k;
    M.ulke = cName(ulke).toLocaleUpperCase(L);
    CITY = fmt(M.rehber, {c:(PV.ad || "").toLocaleUpperCase(L)});
    IMG = new Image(); IMG.onload = ()=>dirty = true; if (PV.foto) IMG.src = PV.foto;
    cur = -1; dirty = true;
  }
  const IC = {
    bolt:'<path d="M26 3 9 27h12l-3 18 19-26H24z" fill="#b9f267"/>',
    map:'<path d="M24 3C15 3 9 10 9 18c0 11 15 27 15 27s15-16 15-27C39 10 33 3 24 3zm0 9a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" fill="#b9f267"/>',
    sos:'<path d="M24 4 46 43H2zM21 18v13h6V18zm0 16v5h6v-5z" fill="#b9f267" fill-rule="evenodd"/>',
    gate:'<path d="M5 14h7v30H5zM12 17h33v8H12z" fill="#b9f267"/>',
    city:'<path d="M3 44V22h11v22zm14 0V6h14v38zm17 0V17h11v27z" fill="#ffb84d"/>',
    bed:'<path d="M4 9h5v20h35v-6c0-4-3-7-7-7H24v13H9v-2H4v17h5v-7h30v7h5V29H4z" fill="#ffb84d"/><circle cx="16" cy="22" r="5" fill="#ffb84d"/>',
    pass:'<rect x="9" y="3" width="30" height="42" rx="4" fill="none" stroke="#ffb84d" stroke-width="4"/><circle cx="24" cy="20" r="8" fill="none" stroke="#ffb84d" stroke-width="3"/><path d="M16 36h16" stroke="#ffb84d" stroke-width="4"/>'
  };
  const B = (label, attr, cls="pv-act") => '<button type="button" class="'+cls+'" '+attr+'>'+label+'</button>';
  const A = (href, t, cls="pv-act") => '<a class="'+cls+'" href="'+esc(href)+'">'+t+'</a>';
  const yolAc = () => A("/"+L+"/road-trip/", esc(M.yolAc), "pv-act alt");
  const ayrac = () => L === "zh" || L === "ja" ? "、" : L === "ar" ? "، " : ", ";
  function sinirMetni(){
    const u = sinir && (sinir.u || {})[ulke]; if (!u) return "";
    const h = (u.hz || {}).a || [], n = (u.hz || {}).n, uc = u.uc || {}, k = uc.k || [];
    const hiz = h[0] && h[1] && h[3] ? fmt(M.hiz, {a:h[0], b:h[1], c:h[3]}) : n || "";
    return '<p><b>'+esc(cName(ulke))+'</b> · '+esc(uc.t || "")+'</p>'+(hiz ? '<p>'+esc(hiz)+'</p>' : '')+
      (k[1] ? '<p class="s">'+esc(M.kaynak)+': <a class="pv-kl" href="'+esc(k[1])+'" target="_blank" rel="noopener">'+esc(k[0])+'</a>'+(k[2] ? ' · '+esc(dmy(k[2])) : '')+'</p>' : '');
  }
  const ortaklar = () => [...new Set((ULKE.ort || []).filter(a=>a.aktif && ["konaklama","tur","arac","transfer","ulasim","sigorta"].includes(a.kategori)).map(a=>a.ad))].join(ayrac());
  function stop(i){
    const durum = PV.durum || "", sign = s => s && [s, M["t"+i], M["a"+i]];
    return [
      ()=>({html:'<h2>'+esc(M.s0h)+'</h2><p>'+esc(M.s0p)+'</p><div class="pv-row">'+B(esc(M.s0b), 'data-go="1"', "pv-act go2")+yolAc()+'</div><p class="s">'+esc(M.s0s)+'</p>'}),
      ()=>({sign:sign("bolt"), html:'<h2>'+esc(M.s1h)+'</h2><p>'+esc(fmt(M.s1p, {u:["DE","NL","FI","LT","LU","FR","LV"].map(cName).join(ayrac())}))+'</p><div class="pv-row">'+A("/"+L+"/road-trip/", esc(M.s1b), "pv-act go2")+'</div><p class="s">'+esc(M.s1s)+'</p>'}),
      ()=>({sign:sign("map"), html:'<h2>'+esc(M.s2h)+'</h2><p>'+esc(M.s2p)+'</p><div class="pv-row">'+yolAc()+'</div><p class="s">'+esc(M.s2s)+'</p>'}),
      ()=>({sign:sign("sos"), html:'<h2>'+esc(M.s3h)+'</h2><p>'+esc(M.s3p)+'</p><div class="pv-row">'+yolAc()+'</div>'}),
      ()=>({sign:sign("gate"), html:'<h2>'+esc(M.s4h)+'</h2>'+sinirMetni()+'<div class="pv-row">'+["DE","AT","SI","HR"].map(k=>B(k, 'data-c="'+k+'" aria-pressed="'+(k === ulke)+'" aria-label="'+esc(cName(k))+'"', "pv-act alt")).join("")+yolAc()+'</div><p class="s">'+esc(M.s4s)+'</p>'}),
      ()=>({sign:sign("city"), html:'<h2>'+esc(PV.ad || "")+(PV.ornek ? ' ('+esc(M.ornek)+')' : '')+'</h2>'+(durum ? '<p>'+esc(durum)+(PV.acil ? ' · '+esc(yl("acil"))+' <bdi dir="ltr">'+esc(PV.acil)+'</bdi>' : '')+'</p>' : '')+'<p>'+esc(PV.gez || "")+'</p><div class="pv-row">'+A(PV.url, esc(M.s5b), "pv-act go2")+'</div>'+(PV.ft ? '<p class="s">'+esc(M.s5f)+': '+esc(PV.ft)+'</p>' : '')}),
      ()=>({sign:sign("bed"), html:'<h2><span class="pv-ad">'+esc(M.reklam)+'</span> '+esc(M.s6h)+'</h2><p>'+esc(ortaklar())+'.</p><div class="pv-row">'+A(PV.url, esc(M.s6b))+'</div>'}),
      ()=>({sign:sign("pass"), html:'<h2>'+esc(M.s7h)+'</h2><div class="pv-row">'+["schengen-90-180","europe-vignettes","trip-budget"].map(k=>{ const a = ARAC3.find(a=>a[0] === k); return a ? A("/"+L+"/"+k+"/", esc(a[2][L] || a[2].en), "pv-act alt") : ""; }).join("")+A("/"+L+"/travel-tools/", esc(M.tumu), "pv-act alt")+'</div>'})
    ][i]();
  }
  function ui(){
    const near = Math.round(cp), dist = Math.abs(cp-near);
    let s = null;
    if (near !== cur){ cur = near; s = stop(near); screenEl.innerHTML = noFb(s.html); screenEl.scrollTop = 0;
      car.querySelectorAll(".pv-stops button").forEach((b, i)=>b.setAttribute("aria-current", i === near));
      const bar = $(".pv-stops"), b = bar.children[near]; bar.scrollBy(b.getBoundingClientRect().left + b.offsetWidth/2 - bar.getBoundingClientRect().left - bar.clientWidth/2, 0);
      sign.dataset.var = s.sign ? 1 : "";
      if (s.sign){ sign.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true">'+IC[s.sign[0]]+'</svg><div><b>'+esc(s.sign[1])+'</b><span>'+esc(s.sign[2])+'</span></div>'; sign.className = near > 4 ? "a" : ""; } }
    const so = sign.dataset.var ? Math.max(0, 1 - Math.max(0, dist-.18)*3.4) : 0, sc = near > cp ? 1-dist*1.3 : 1+dist*.5;
    sign.style.opacity = so; sign.style.transform = "translate(-50%,"+(near > cp ? dist*150 : -dist*90)+"px) scale("+Math.max(.3, sc)+")";
  }
  const arka = () => [...document.body.children].filter(x=>x !== car && x.tagName !== "SCRIPT");
  function ac(i){
    if (!car) kur();
    if (open){ goTo(i); return; }
    open = true; geri = document.activeElement; durumAl();
    if (!sinir) fetch("/veri/yol/v-"+L+".json").then(r=>{ if (!r.ok) throw 0; return r.json(); }).then(j=>{ sinir = j; cur = -1; dirty = true; }).catch(()=>{});
    const r = (document.getElementById("pvst") || document.body).getBoundingClientRect();
    car.hidden = false; document.body.style.overflow = "hidden"; arka().forEach(x=>x.inert = true);
    size(); car.scrollTop = yFor(i); cp = scrollP(); cur = -1; dirty = true;
    history.pushState(Object.assign({}, history.state, {pv:1}), "");
    if (!RM){
      car.style.clipPath = "inset("+Math.max(0, r.top)+"px "+Math.max(0, innerWidth-r.right)+"px "+Math.max(0, innerHeight-r.bottom)+"px "+Math.max(0, r.left)+"px round 24px)";
      car.offsetWidth; car.classList.add("ani"); car.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
      setTimeout(()=>{ car.classList.remove("ani"); car.style.clipPath = ""; }, 650);
    }
    $(".pv-back").focus({preventScroll:true});
    lastT = performance.now();
  }
  function kapat(gecmis){
    if (!open) return; open = false; stopAnim(); holding = false; car.hidden = true; document.body.style.overflow = ""; arka().forEach(x=>x.inert = false);
    if (geri && geri.isConnected) geri.focus({preventScroll:true});
    if (gecmis && history.state && history.state.pv) history.back();
  }
  addEventListener("popstate", ()=>kapat(false));
  addEventListener("hashchange", ()=>kapat(false));

  function loop(t){
    const dt = Math.max(0, Math.min(50, t-lastT)); lastT = t;
    if (open){
      durumAl();
      if (holding) car.scrollTop += Math.max(2, Math.round(range()/N*dt/1300));
      tp = scrollP();
      const np = RM ? tp : cp + (tp-cp)*Math.min(1, dt/90);
      const moved = Math.abs(np-cp) > .00005 || Math.abs(clook-lookT) > .3;
      cp = Math.abs(tp-np) < .0005 ? tp : np; clook += (lookT-clook)*.12;
      if (moved || dirty || cur < 0){ ui(); setGlobals(); p = cp; look = clook; draw(t); dirty = false; }
    } else { durumAl(); if (!drawMini(t)){ raf = 0; return; } }
    raf = requestAnimationFrame(loop);
  }
  const basla = () => { if (!raf) raf = requestAnimationFrame(loop); };
  window.vtPerde = {ac:i=>{ ac(i); basla(); }, basla};
  basla();
})();
