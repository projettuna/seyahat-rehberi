"""Yoldayız Kuzey Amerika: kışın kapanan yollar, mevsimlik sınır kapıları ve feribotlar. BOLGE=na gecit.py okur, veri/yol/na/gecit.json'u yazar. Son okuma 26.12.2026.
Satır biçimi ve türler kaynak.py'deki gibi: (ad, ülke, [(boylam, enlem)…], tür, kapanış ayları, açılış ayları, aylar kaynakta mı, bu kış kapandığı görülen gün, kaynak).
tür 1: resmî sayfaya göre her kış kapanır. 2: kışın kapanabilir. DY (belki, ferbelki): kışın kapandığını resmî sayfadan DOĞRULAYAMADIK; ekran yalnız "kapalı olabilir, resmî sayfaya bak" ve bağlantı gösterir
(bağlantı bilgi kaynağı değildir). Meksika: resmî sayfada her kış kapanan yol bulunamadı (kapanışlar kar olayına bağlı), listede yok."""
GUN = '2026-12-26'
_d = 'https://dot.ca.gov/caltrans-near-me/'; _n = 'https://www.nps.gov/'
K = {
 'd9': ("Caltrans District 9", _d + "district-9/district-9-news/2026_11_20_sr120w_sr120e_sr158_sr108_winter_closure"),
 'd10': ("Caltrans District 10", _d + "district-10/district-10-popular-links/mountain-passes"),
 'wsdot': ("WSDOT", "https://wsdot.wa.gov/travel/roads-bridges/mountain-pass-closure-and-opening-dates"),
 'odot': ("Oregon DOT", "https://www.oregon.gov/ODOT/Regions/Pages/McKenzie-Highway.aspx"),
 'cdot': ("Colorado DOT", "https://www.codot.gov/news/2026/november2026news/co82-independencepass-close-for-winter"),
 'cdot5': ("Colorado DOT", "https://www.codot.gov/news/2026/september-2026-news/summer-travel-season-wraps-up-this-weekend"),
 'udot': ("Utah DOT", "https://udottraffic.utah.gov/seasonalroads"),
 'mdt': ("Montana DOT", "https://mdt.mt.gov/travinfo/beartooth/"),
 'romo': ("National Park Service", _n + "romo/learn/news/trail-ridge-road-closes-to-through-travel-for-winter-2026-2027-season.htm"),
 'glac': ("National Park Service", _n + "glac/planyourvisit/hours.htm"),
 'yell': ("National Park Service", _n + "yell/planyourvisit/parkroads.htm"),
 'yose': ("National Park Service", _n + "yose/planyourvisit/conditions.htm"),
 'lavo': ("National Park Service", _n + "lavo/planyourvisit/winter.htm"),
 'crla': ("National Park Service", _n + "crla/planyourvisit/hours.htm"),
 'mora': ("National Park Service", _n + "mora/planyourvisit/road-status.htm"),
 'seki': ("National Park Service", _n + "seki/planyourvisit/road-conditions.htm"),
 'akT': ("Alaska DOT&PF", "https://dot.alaska.gov/comm/pressbox/arch2026/PR26-0009.shtml"),
 'akD': ("Alaska DOT&PF", "https://dot.alaska.gov/comm/pressbox/arch2026/PR26-0013.shtml"),
 'abp': ("Alberta Parks", "https://albertaparks.ca/parks/kananaskis/kananaskis-country/advisories-public-safety/annual-road-closures"),
 'jas': ("Parks Canada", "https://parks.canada.ca/pn-np/ab/jasper/visit/routes-roads"),
 'chief': ("Canada Border Services Agency", "https://www.canada.ca/en/border-services-agency/news/2026/09/chief-mountain-port-of-entry-in-alberta-closes-for-the-season.html"),
 'gold': ("Canada Border Services Agency", "https://www.canada.ca/en/border-services-agency/news/2026/09/little-gold-creek-port-of-entry-closes-for-the-season-on-september-15.html"),
 'sk': ("Government of Saskatchewan", "https://saskatchewan.ca/residents/transportation/ferry-crossings"),
 'ab': ("Government of Alberta", "https://www.alberta.ca/alberta-ferry-schedules"),
 'mb': ("Government of Manitoba", "https://www.gov.mb.ca/mti/namo/schedule.html"),
 'nt': ("Government of the Northwest Territories", "https://www.inf.gov.nt.ca/en/ferries"),
 'yt': ("Government of Yukon", "https://yukon.ca/en/news/statement-minister-clarke-investing-future-george-black-ferry"),
 'pelee': ("Ontario Ferries", "https://www.ontarioferries.com/pelee-island-ferries/pelee-island-winter-air-service/"),
 'chi': ("Ontario Ferries", "https://www.ontarioferries.com/"),
 'stq': ("Société des traversiers du Québec", "https://www.traversiers.com/en/our-ferries/riviere-du-loup-saint-simeon-ferry"),
 'bib': ("Beaver Island Boat Company", "https://www.bibco.com/?p=283"),
 'cdotS': ("Chaffee County", "https://www.chaffeecounty.org/departments/road_bridge/index.php"),
 'iag': ("Société des traversiers du Québec", "https://www.traversiers.com/fr/nos-traverses/traverse-lisle-aux-grues-montmagny/accueil"),
 'bcn': ("Société des traversiers du Québec", "https://www.traversiers.com/en/our-ferries/maritime-service-to-anticosti-island-and-the-lower-north-shore"),
 'nh': ("New Hampshire DOT", "https://dot.nh.gov/news-and-media/hurricane-mountain-road-seasonal-closing"),
 'wm': ("US Forest Service", "https://www.fs.usda.gov/r09/whitemountain/alerts/forest-roads-status"),
 # aşağıdakiler yalnız "resmî sayfaya bak" bağlantısıdır (yolun ya da hattın sahibi); kışın kapanma bu sayfalardan doğrulanamadı
 'vt': ("Vermont Agency of Transportation", "https://vtrans.vermont.gov/notch"),
 'yt511': ("Government of Yukon", "https://yukon.ca/en/driving-and-transportation/travel-yukon/find-road-conditions-511yukon"),
 'car': ("Parks Canada", "https://parks.canada.ca/lhn-nhs/qc/canalcarillon/visit"),
 'bcf': ("BC Ferries", "https://bcferries.com/routes-fares/schedules/seasonal/PPH-BEC"),
 'mil': ("Miller Ferry", "https://www.millerferry.com/"),
 'tp': ("Compagnie de navigation des Basques", "https://traversiercnb.ca/"),
 'tic': ("Town of Ticonderoga", "https://townofticonderoga.gov/?p=9234"),
}
TUR = {}
DY = set()  # doğrulayamadık
G = []
V = ((11, 11), (4, 6), 0)  # ayı kaynakta yazmayan: aralık–mart kapalı beklenir
def _ay(z): return z if isinstance(z, tuple) else (z, z)
def y(ad, u, nk, kap, ac, k, gun='', ay=1, tur=1): G.append((ad, u, nk if isinstance(nk, list) else [nk], tur, _ay(kap), _ay(ac), ay, gun, k))
def belki(ad, u, nk, kap=V[0], ac=V[1], k=''): y(ad, u, nk, kap, ac, k, ay=0, tur=2); DY.add(ad)  # resmî sayfadan doğrulayamadık
def fer(ad, u, nk, *a, **kw): y(ad, u, nk, *a, **kw); TUR[ad] = 'f'
def ferbelki(ad, u, nk, *a, **kw): belki(ad, u, nk, *a, **kw); TUR[ad] = 'f'
# --- ABD: California (Sierra, Lassen, Yosemite, Sequoia–Kings Canyon)
y("Tioga Pass (SR 120)", 'US', [(-119.2571, 37.9108), (-119.4647, 37.8103)], 11, (5, 7), 'd9', '2026-11-20', 0)
y("Sonora Pass (SR 108)", 'US', (-119.6359, 38.3281), 11, (4, 5), 'd10', '2026-11-20', 0)
y("Monitor Pass (SR 89)", 'US', (-119.6226, 38.6755), 11, (3, 5), 'd10', '2026-11-20', 0)
y("Ebbetts Pass (SR 4)", 'US', (-119.8114, 38.5446), 11, (4, 5), 'd10', '2026-11-23', 0)
y("Glacier Point Road", 'US', (-119.6370, 37.6780), 11, (5, 6), 'yose', '2026-12-26', 0)
y("Lassen Volcanic National Park Highway", 'US', (-121.5110, 40.4750), 11, (5, 7), 'lavo')
y("Kings Canyon, Cedar Grove (SR 180)", 'US', (-118.8150, 36.8130), 11, (4, 5), 'seki', '2026-12-26')
# --- Oregon, Washington
y("McKenzie Pass (OR 242)", 'US', (-121.8000, 44.2601), 11, 6, 'odot', '2026-11-05')
y("Crater Lake Rim Drive", 'US', [(-122.1650, 42.9780), (-122.0700, 42.9500)], (10, 11), (5, 7), 'crla', '2026-12-26')
y("Crater Lake North Entrance Road", 'US', (-122.1300, 43.0400), (10, 11), (5, 7), 'crla', '2026-12-26')
y("North Cascades Highway (SR 20)", 'US', [(-120.6549, 48.5232), (-120.7350, 48.5900)], (11, 12), (4, 6), 'wsdot', '2026-11-30', 0)
y("Chinook Pass (SR 410)", 'US', (-121.5163, 46.8721), (10, 11), (5, 5), 'wsdot', '2026-11-18', 0)
y("Cayuse Pass (SR 123)", 'US', (-121.5340, 46.8200), (10, 11), (5, 5), 'wsdot', '2026-11-18', 0)
y("Stevens Canyon Road (Mount Rainier)", 'US', (-121.6500, 46.7600), *V[:2], 'mora', '2026-12-26', 0)
# --- Rocky Mountains
y("Independence Pass (CO 82)", 'US', (-106.5637, 39.1086), (10, 11), (5, 5), 'cdot', '2026-11-03')
y("Trail Ridge Road (US 34)", 'US', (-105.7554, 40.4122), (10, 11), (5, 5), 'romo', '2026-11-13')
y("Mount Blue Sky (CO 5)", 'US', (-105.6400, 39.6000), (9, 11), (5, 6), 'cdot5', '', 0)
y("Cottonwood Pass (CO)", 'US', (-106.4090, 38.8280), 11, 5, 'cdotS')
y("Going-to-the-Sun Road", 'US', (-113.7187, 48.6966), 10, (6, 7), 'glac')
y("Many Glacier Road", 'US', (-113.5800, 48.8100), 11, 5, 'glac')
y("Beartooth Highway (US 212)", 'US', (-109.4710, 44.9690), 10, 5, 'mdt')
y("Yellowstone: Old Faithful (Grand Loop)", 'US', [(-110.8550, 44.6450), (-110.7200, 44.4400)], (10, 11), 4, 'yell')
y("Yellowstone: East Entrance (Sylvan Pass)", 'US', (-110.1330, 44.4640), (10, 11), 5, 'yell')
y("Yellowstone: South Entrance", 'US', (-110.6175, 44.2918), (10, 11), 5, 'yell')
y("Yellowstone: Dunraven Pass", 'US', (-110.4540, 44.7840), 10, 5, 'yell')
# --- Utah
for _a, _p in (("Monte Cristo (SR 39)", (-111.3135, 41.5010)), ("East Canyon (SR 65)", (-111.6300, 40.8400)), ("Guardsman Pass (SR 190/224)", (-111.5570, 40.6070)), ("Alpine Loop (SR 92)", (-111.6300, 40.4300)),
               ("Mirror Lake Highway (SR 150)", (-110.8600, 40.7200)), ("Mount Holly (SR 153)", (-112.4400, 38.3200)), ("Cedar Breaks (SR 148)", (-112.8380, 37.6400))):
    y(_a, 'US', _p, 11, (5, 6), 'udot', '2026-12-26')
# --- Vermont, New Hampshire, New York, Sierra güneyi (resmî metin okunamadı)
belki("Smugglers’ Notch (VT 108)", 'US', (-72.7940, 44.5570), k='vt')
belki("Hazens Notch Road", 'US', (-72.5360, 44.8430))
y("Hurricane Mountain Road", 'US', (-71.0463, 44.0717), 11, (4, 5), 'nh', '', 0)
# White Mountain Ulusal Ormanı: "not maintained for winter travel" (orman idaresinin yol durumu sayfası, 20.12.2026; 26.12 ikinci okuma: sayfa 18.12.2026 güncel, Evans satırı 17.11.2026, Sandwich 18.12.2026, ikisi de kapalı)
for _a, _p in (("Evans Notch (ME 113)", (-71.0107, 44.2656)), ("Jefferson Notch Road", [(-71.3581, 44.3046), (-71.3886, 44.3570)]), ("Mount Clinton Road", (-71.3877, 44.2556)),
               ("Pinkham B (Dolly Copp) Road", [(-71.2368, 44.3567), (-71.2131, 44.3362)]), ("Sandwich Notch Road", [(-71.5297, 43.8601), (-71.5876, 43.8851)])):
    y(_a, 'US', _p, *V[:2], 'wm', '2026-12-20', 0)
belki("Lake Ontario State Parkway", 'US', (-78.2120, 43.3630), 12, (3, 4))
belki("Horseshoe Meadows Road", 'US', (-118.0920, 36.4830))
# --- Alaska
y("Taylor Highway / Top of the World (AK)", 'US', [(-141.3371, 64.1759)], 10, (4, 5), 'akT', '', 0)
y("Denali Highway", 'US', (-147.5000, 63.0500), 10, 5, 'akD', '', 0)
# --- Kanada
y("Highwood Pass (AB 40)", 'CA', (-114.9860, 50.5960), 12, 6, 'abp')
y("Elbow Falls Trail (AB 66)", 'CA', (-114.7600, 50.8800), 12, 5, 'abp')
y("Forestry Trunk Road (AB 940)", 'CA', (-114.4700, 50.1500), 12, 5, 'abp')
y("Alberta 532", 'CA', (-114.3600, 50.0700), 12, 5, 'abp')
y("Alberta 546", 'CA', (-114.6500, 50.6500), 12, 5, 'abp')
y("Cavell Road (Jasper)", 'CA', (-118.0600, 52.7000), 11, 5, 'jas')
belki("Top of the World Highway (Yukon 9)", 'CA', (-140.0749, 64.2010), k='yt511')
# --- mevsimlik sınır kapıları
y("Chief Mountain sınır kapısı", 'CA US', (-113.6590, 48.9970), 9, 5, 'chief', '2026-09-30'); TUR["Chief Mountain sınır kapısı"] = 's'
y("Poker Creek – Little Gold Creek sınır kapısı", 'CA US', (-141.0010, 64.0860), 9, 5, 'gold', '2026-09-15'); TUR["Poker Creek – Little Gold Creek sınır kapısı"] = 's'
# --- mevsimlik feribotlar (nokta: hattın ortası, ../yan/feribot-na.json)
for _a, _p in (("Estuary Ferry", (-109.8025, 50.9455)), ("Lemsford Ferry", (-109.1330, 51.0240)), ("Lancer Ferry", (-108.8805, 50.9845)), ("Clarkboro Ferry", (-106.4565, 52.3195)),
               ("St. Laurent Ferry", (-106.0935, 52.8360)), ("Weldon Ferry", (-105.1635, 53.1825)), ("Wingard Ferry", (-106.4340, 52.9460)), ("Paynton Ferry", (-108.8290, 53.0235))):
    fer(_a, 'CA', _p, (10, 11), (4, 5), 'sk')
fer("Bleriot Ferry", 'CA', (-112.8855, 51.5730), (10, 11), (4, 5), 'ab')
fer("Finnegan Ferry", 'CA', (-112.0865, 51.1255), (10, 11), (4, 4), 'ab')
fer("Klondyke Ferry", 'CA', (-114.4835, 54.4320), 11, 5, 'ab')
fer("La Crete Ferry", 'CA', (-117.1410, 57.9735), 11, (4, 5), 'ab')
fer("Shaftesbury Ferry", 'CA', (-117.5680, 56.0940), 11, (4, 5), 'ab')
fer("Split Lake – York Landing", 'CA', [(-96.2369, 56.1164)], 11, (5, 6), 'mb', '2026-12-26', 0)
ferbelki("Matheson Island Cable Ferry", 'CA', (-96.9415, 51.7120))
ferbelki("Sea Falls – Norway House", 'CA', (-97.5865, 54.2425), k='mb')
ferbelki("South Indian Lake Ferry", 'CA', (-98.9220, 56.8110))
# NT: buz tutarken ve erirken kapalı, kışın yerine buz yolu geçer -> "kapanabilir"
fer("Peel River (Dempster Highway)", 'CA', (-134.8770, 67.3385), 11, 6, 'nt', tur=2)
fer("George Black Ferry (Dawson)", 'CA', (-139.4315, 64.0690), 10, 5, 'yt', '', 1)
ferbelki("Pelly Barge (Ross River)", 'CA', (-132.4475, 61.9880))
fer("Leamington/Kingsville – Pelee Island – Sandusky", 'CA US', [(-82.6949, 41.7412), (-82.6932, 41.7504)], 12, 4, 'pelee')
fer("Tobermory – South Baymouth (Chi-Cheemaun)", 'CA', [(-81.8423, 45.4089)], 10, 5, 'chi', '2026-12-26')
fer("Rivière-du-Loup – Saint-Siméon", 'CA', [(-69.7273, 47.7995)], (1, 1), (3, 4), 'stq')
fer("Trois-Pistoles – Les Escoumins", 'CA', [(-69.2938, 48.2329)], (10, 10), (5, 5), 'tp', '2026-12-26', 0)
fer("L’Isle-aux-Grues – Montmagny", 'CA', (-70.5420, 47.0220), (12, 12), (4, 4), 'iag')
ferbelki("Carillon – Pointe-Fortune", 'CA', (-74.3755, 45.5630), (11, 12), (4, 4), k='car')
fer("Blanc-Sablon / Basse-Côte-Nord (Bella Desgagnés)", 'CA', [(-60.9737, 50.1481), (-59.8892, 50.1564), (-58.5290, 50.9983), (-57.8705, 51.2491), (-56.9615, 51.3074)], (1, 1), (4, 4), 'bcn')
ferbelki("Bella Coola – Port Hardy / Bella Bella", 'CA', [(-127.9408, 51.8525), (-127.4622, 52.3452), (-127.3218, 52.4186)], (9, 10), (6, 6), k='bcf')
fer("Beaver Island Ferry", 'US', [(-85.3813, 45.5388)], (12, 1), 4, 'bib')
ferbelki("Catawba – Middle Bass Island", 'US', [(-82.8475, 41.6404)], (10, 11), (4, 5), k='mil')
ferbelki("Catawba – Put-in-Bay", 'US', [(-82.8366, 41.6080)], (11, 12), (3, 4), k='mil')
fer("Ticonderoga Ferry", 'US', (-73.3805, 43.8545), (10, 10), (5, 5), 'tic')
ferbelki("Virgelle Ferry", 'US', (-110.2535, 48.0015), 11, (4, 5))
