#!/usr/bin/env python3
"""/<11 dil>/trip-budget/: Gezi bütçe hesaplayıcı (18.12.2026, Tuna onayı "1,2,3 başla").
Sabit giderler (toplu taşıma, havalimanı yolu, müze/gezilecek yer girişleri, konaklama vergisi) 15 şehrin RESMÎ fiyatlarından gelir:
/mnt/project-files/ar-ge/betik/fiyat-15-sehir.py (Duet 15.12 + WebFetch kontrolü 15-17.12.2026; sitedeki "Ne kadar tutar" kutusu).
Konaklama ve yemek tutarını kullanıcı kendisi girer: otel/yemek fiyatı için doğrulanmış verimiz yok, tahmin yazmayız.
Numbeo ortalamaları 23.12.2026'da çıkarıldı: kullanım şartları ticari sitede göstermeyi ücretli lisansa bağlıyor (numbeo.com/common/terms_of_use.jsp).
Fiyat değişince (ör. 1.1.2027) burada ve fiyat-15-sehir.py'de birlikte güncelle. Reklam: yalnız "Reklam" etiketli düz bağlantı
(Booking yalnız CJ bölge pasaportuna, ötekilere Expedia şehir bağlantısı, GetYourGuide önce, Viator ikinci). Kullanım: python3 kaynak/araclar/butce.py <depo>"""
import html, json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, sss_yukle, tum, cev, gn_js, kalip, LOC, REKLAM, KAYNAK_AD, D9, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'trip-budget'
KONTROL = '2026-12-22'
ORT = '/mnt/project-files/rehber/kaynak/ortaklar.json'
# y: gezilecek yer [ad_tr, ad_en, fiyat, 2027 fiyatı ya da None, para birimi (yoksa şehrinki), yeni fiyatın başladığı gün (yoksa 2027-01-01)]
# gun: 24 saatlik bilet (sayı) ya da gün katmanları {gün: fiyat}; tek: tek bilet; hav: havalimanı→merkez tek yön; vergi: {"kg": kişi/gece} ya da {"yuzde": oda %}
# n: not anahtarları; 27: 1.1.2027'den geçerli yeni fiyatlar {alan: fiyat}
SEH = [
 dict(id="paris", cc="FR", tr="Paris", en="Paris", cur="EUR", tek=2.55, gun=12.30, hav=14.00, vergi=None, t27={"tek": 2.60, "gun": 12.60, "hav": 14.90},
      y=[["Louvre", "Louvre", 32, None], ["Eyfel Kulesi (zirve)", "Eiffel Tower (top)", 36.70, 37.70, None, "2027-01-11"], ["Orsay Müzesi (online)", "Musée d'Orsay (online)", 16, None]], n=["louvre", "eyfel"]),
 dict(id="londra", cc="GB", tr="Londra", en="London", cur="GBP", tek=1.85, gun=8.90, hav=None, vergi=None,
      y=[["Tower of London", "Tower of London", 38.00, None], ["British Museum", "British Museum", 0, None], ["Natural History Museum", "Natural History Museum", 0, None]], n=["tavan"]),
 dict(id="roma", cc="IT", tr="Roma", en="Rome", cur="EUR", tek=1.50, gun=8.50, hav=8, vergi=None,
      y=[["Kolezyum – Roma Forumu – Palatino", "Colosseum – Roman Forum – Palatine", 18, None], ["Vatikan Müzeleri", "Vatican Museums", 20, 22], ["Pantheon", "Pantheon", 7, None]]),
 dict(id="barselona", cc="ES", tr="Barselona", en="Barcelona", cur="EUR", tek=2.90, gun=12, hav=5.90, vergi=None, t27={"tek": 3.00, "gun": 12.60, "hav": 6.15},
      y=[["Sagrada Família", "Sagrada Família", 26, None], ["Park Güell", "Park Güell", 18, None]]),
 dict(id="amsterdam", cc="NL", tr="Amsterdam", en="Amsterdam", cur="EUR", tek=3.40, gun=10, hav=None, vergi={"yuzde": 12.5}, t27={"tek": 3.70, "gun": 10.50, "vergi": {"yuzde": 16}},
      y=[["Rijksmuseum", "Rijksmuseum", 25, 26.50], ["Van Gogh Müzesi", "Van Gogh Museum", 25, None], ["Anne Frank Evi", "Anne Frank House", 16.50, 17]]),
 dict(id="prag", cc="CZ", tr="Prag", en="Prague", cur="CZK", tek=39, gun=150, hav=50, vergi={"kg": 50},
      y=[["Prag Kalesi", "Prague Castle", 450, None], ["Yahudi Müzesi", "Jewish Museum in Prague", 600, None]]),
 dict(id="viyana", cc="AT", tr="Viyana", en="Vienna", cur="EUR", tek=3.20, gun=10.20, hav=None, vergi=None, t27={"tek": 3.30},
      y=[["Schönbrunn Sarayı", "Schönbrunn Palace", 42, None], ["Sanat Tarihi Müzesi", "Kunsthistorisches Museum", 24, None], ["Yukarı Belvedere", "Upper Belvedere", 23, None]], n=["viyana"]),
 dict(id="berlin", cc="DE", tr="Berlin", en="Berlin", cur="EUR", tek=4, gun=11.20, hav=5, vergi={"yuzde": 7.5}, t27={"gun": 11.50, "hav": 5.20},
      y=[["Neues Museum", "Neues Museum", 14, None], ["Reichstag kubbesi (önceden kayıt)", "Reichstag dome (advance registration)", 0, None]]),
 dict(id="lizbon", cc="PT", tr="Lizbon", en="Lisbon", cur="EUR", tek=1.90, gun=7.25, hav=1.90, vergi={"kg": 4}, t27={"tek": 2.00, "gun": 7.55, "hav": 2.00},
      y=[["Jerónimos Manastırı", "Jerónimos Monastery", 18, None], ["Belém Kulesi", "Belém Tower", 15, None], ["São Jorge Kalesi", "São Jorge Castle", 17, None]]),
 dict(id="madrid", cc="ES", tr="Madrid", en="Madrid", cur="EUR", tek=2, gun=10.30, hav=None, vergi=None, t27={"tek": 1.50},
      y=[["Prado Müzesi", "Prado Museum", 15, None], ["Reina Sofía Müzesi", "Reina Sofía Museum", 12, None], ["Kraliyet Sarayı", "Royal Palace", 18, None]]),
 dict(id="budapeste", cc="HU", tr="Budapeşte", en="Budapest", cur="HUF", tek=500, gun=2750, hav=2500, vergi=None,
      y=[["Güzel Sanatlar Müzesi", "Museum of Fine Arts", 5800, None], ["Macar Ulusal Müzesi", "Hungarian National Museum", 1500, None], ["Macaristan Parlamentosu (AB/AEA dışı)", "Hungarian Parliament (non-EU/EEA)", 14000, None]], n=["parlamento"]),
 dict(id="atina", cc="GR", tr="Atina", en="Athens", cur="EUR", tek=1.20, gun=4.10, hav=5.50, vergi=None,
      y=[["Akropolis", "Acropolis", 30, None], ["Akropolis Müzesi", "Acropolis Museum", 20, None], ["Ulusal Arkeoloji Müzesi", "National Archaeological Museum", 20, None]]),
 dict(id="istanbul", cc="TR", tr="İstanbul", en="Istanbul", cur="TRY", tek=65, gun=615, hav=47.89, vergi=None,
      y=[["Topkapı Sarayı (kombine, yabancı ziyaretçi)", "Topkapi Palace (combined, foreign visitors)", 2750, None], ["Galata Kulesi (yabancı ziyaretçi)", "Galata Tower (foreign visitors)", 30, None, "EUR"]], n=["ist"]),
 dict(id="dublin", cc="IE", tr="Dublin", en="Dublin", cur="EUR", tek=2, gun={"1": 8, "3": 18}, hav=2.60, vergi=None,
      y=[["İrlanda Ulusal Galerisi", "National Gallery of Ireland", 0, None], ["Guinness Storehouse", "Guinness Storehouse", 24, None], ["Book of Kells (Trinity College)", "Book of Kells (Trinity College)", 21.50, None]], n=["baslangic"]),
 dict(id="floransa", cc="IT", tr="Floransa", en="Florence", cur="EUR", tek=2, gun=None, hav=2, vergi={"kg": 8, "en": 3.5},
      y=[["Uffizi Galerisi", "Uffizi Galleries", 29, 30], ["Accademia Galerisi", "Galleria dell'Accademia", 27, None], ["Bargello Müzesi", "Bargello Museum", 12, None]], n=["floransa"]),
]

def kaynaklar():
    src = open('/mnt/project-files/ar-ge/betik/fiyat-15-sehir.py', encoding='utf-8').read().split('\nfor (cc, sid), (items, kaynak) in S.items():')[0]
    g = {}; argv = sys.argv; sys.argv = ['x', '/tmp']; exec(src, g); sys.argv = argv
    return {k[1]: v[1] for k, v in g['S'].items()}

T = {
'tr': dict(baslik="Gezi bütçe hesaplayıcı: Avrupa şehirleri", title="Gezi Bütçe Hesaplayıcı: Paris, Roma, Prag… Kaç Para Gerekir? | VeroTrip",
  desc="15 Avrupa şehri için gezi bütçenizi hesaplayın: toplu taşıma, havalimanı yolu, müze girişleri ve konaklama vergisi resmî fiyatlarla; otel ve yemek tutarını siz girin. Ücretsiz.",
  ana="Ana sayfa",
  lede="Şehri, gün sayısını ve kişi sayısını seçin. <b>Toplu taşıma, havalimanı yolu, müze girişleri ve konaklama vergisi</b> resmî kaynaklardaki tam yetişkin fiyatlarıyla hesaplanır. Otel ve yemek fiyatları kişiden kişiye çok değiştiği için onları siz yazarsınız; uydurma ortalama vermiyoruz.",
  ui=dict(sehir="Şehir", gun="Gün", kisi="Kişi", tarih="Gezi başlangıcı", otel="Konaklama, gece başına (oda)", yemek="Yemek ve içecek, kişi başı günlük", yolculuk="Günlük toplu taşıma yolculuğu (kişi başı)",
    yerler="Gezmek istediğiniz yerler (resmî giriş fiyatı)", ucretsiz="ücretsiz", hesapla="Hesapla",
    k_ulasim="Şehir içi toplu taşıma", k_hav="Havalimanı ↔ merkez (gidiş-dönüş)", k_yer="Giriş ücretleri", k_vergi="Konaklama vergisi", k_otel="Konaklama (sizin girdiğiniz)", k_yemek="Yemek ve içecek (sizin girdiğiniz)",
    toplam="Toplam", kisiBasi="Kişi başı", resmi="Resmî fiyatlı kalemler", yok="verimiz yok", gunluk="{n} günlük bilet", tekBilet="{n} tek bilet", aralik="1 ile {n} arasında bir tam sayı yazın.", eksi="0 ya da daha büyük bir tutar yazın.", gecmis="Gezi başlangıcı geçmişte kalmış; tarihi kontrol edin.", geceSayisi="{n} gece",
    yuzde="oda fiyatının %{n}'i", kg="kişi/gece {v}", girOtel="Otel fiyatını girerseniz vergi de hesaplanır.",
    rehber="{s} rehberi: gezilecek yerler, ulaşım, semtler", kaynak="Fiyat kaynakları", kontrol="Fiyatlar son kontrol",
    adTag="Reklam", adD="VeroTrip, {a} ortağıdır. Bu bağlantıdan alışveriş yaparsanız komisyon alabiliriz; ödediğiniz fiyat değişmez.",
    gyg="{s}: GetYourGuide'da tur ve biletler", via="{s}: Viator'da tur ve etkinlikler", bk="{s} için konaklama arayın: Booking.com", ex="{s} otel fiyatlarını karşılaştırın: Expedia",
    notlar=dict(louvre="Louvre: AEA dışı ziyaretçi tarifesi (AEA vatandaşı 22 €).", eyfel="Eyfel Kulesi zirve bileti 11 Ocak 2027'den itibaren 37,70 €.", viyana="Viyana: 24 saatlik biletin 2027 fiyatını doğrulayamadık; 2026 fiyatı kullanılıyor.", parlamento="Parlamento: AB/AEA dışı ziyaretçi tarifesi (AB/AEA vatandaşı 7.000 Ft).", tavan="Londra: günlük bilet yerine temassız ödemenin 1–2. bölge günlük tavanı alındı.",
      ist="İstanbul: tek bilet kartsız tek geçiş fiyatıdır; günlük bilet Turistik İstanbulkart (1 gün). Galata Kulesi avroyla ayrı gösterilir.",
      baslangic="Dublin: Guinness ve Book of Kells için en düşük (başlangıç) fiyat alındı.", floransa="Floransa: günlük bilet yok, tek bilet × yolculuk sayısı; konaklama vergisi otel sınıfına göre 3,50–8 €, en yüksek alındı.",
      y27="1 Ocak 2027'den sonraki gezilerde yeni tarife kullanılır.", hav="Havalimanı yolu: verimizdeki en ucuz resmî seçenek.")),
  bolumler=[("Hesap nasıl yapılıyor?", ["<b>Toplu taşıma:</b> şehirde 24 saatlik ya da günlük bilet varsa gün sayısı kadar alınır (Dublin'de çok günlük bilet katmanları kullanılır); yoksa tek bilet × günlük yolculuk sayısı. <b>Havalimanı:</b> verimizdeki en ucuz resmî yolla gidiş-dönüş. <b>Giriş ücretleri:</b> seçtiğiniz yerlerin tam yetişkin fiyatı. <b>Konaklama vergisi:</b> şehrin resmî tarifesi (kişi başı gece ya da oda fiyatının yüzdesi).",
      "Fiyatlar şehrin para biriminde gösterilir (Prag'da Kč, Budapeşte'de Ft, Londra'da £, İstanbul'da TL). Kur çevirisi yapmıyoruz; bankanın günlük kuru farklı olabilir."]),
    ("Neden otel ve yemek fiyatı vermiyoruz?", ["Otel ve restoran fiyatları tarihe, semte ve tercihe göre çok değişir; resmî bir kaynağı yoktur. Uydurma bir ortalama yerine kendi bulduğunuz fiyatı yazmanızı istiyoruz. Konaklama fiyatına bakmak için şehir rehberindeki konaklama bölümünü kullanabilirsiniz."])],
  sss=[("Paris'te 3 gün kaça olur?", "Bu araçta Paris'i ve 3 günü seçin: Navigo Jour günlük bileti, havalimanı treni ve Louvre/Eyfel giriş ücretleri resmî fiyatlarla toplanır; otel ve yemek tutarını siz eklersiniz."),
       ("Fiyatlar güncel mi?", "Her fiyat resmî kaynağından okunmuştur; son kontrol tarihi sayfada yazar. 1 Ocak 2027'de değişeceği açıklanan fiyatlar gezi tarihiniz 2027'deyse otomatik kullanılır."),
       ("Şehir kartı almak daha mı ucuz?", "Şehir rehberlerimizde Roma Pass, Lisboa Card, Prague Visitor Pass gibi kartların resmî fiyatları var. Gireceğiniz yerlerin toplamı kart fiyatını geçiyorsa kart avantajlı olabilir; kartın kapsadığı yerleri resmî sayfasından kontrol edin.")],
  sssb="Sık sorulanlar"),
'en': dict(baslik="Trip budget calculator: European cities", title="Trip Budget Calculator: Paris, Rome, Prague… How Much Do I Need? | VeroTrip",
  desc="Work out your trip budget for 15 European cities: public transport, airport transfer, museum tickets and tourist tax at official prices; you add hotel and food. Free.",
  ana="Home",
  lede="Choose the city, number of days and travellers. <b>Public transport, the airport journey, admission tickets and tourist tax</b> are calculated at full adult prices from official sources. Hotel and food prices vary so much from person to person that you enter them yourself; we do not make up averages.",
  ui=dict(sehir="City", gun="Days", kisi="Travellers", tarih="Trip start", otel="Accommodation per night (room)", yemek="Food and drink per person per day", yolculuk="Public transport rides per day (per person)",
    yerler="Places you want to visit (official admission price)", ucretsiz="free", hesapla="Calculate",
    k_ulasim="City public transport", k_hav="Airport ↔ centre (return)", k_yer="Admission tickets", k_vergi="Tourist tax", k_otel="Accommodation (your figure)", k_yemek="Food and drink (your figure)",
    toplam="Total", kisiBasi="Per person", resmi="Items at official prices", yok="no data", gunluk="{n}-day ticket", tekBilet="{n} single tickets", aralik="Enter a whole number from 1 to {n}.", eksi="Enter an amount of 0 or more.", gecmis="The trip start is in the past; check the date.", geceSayisi="{n} nights",
    yuzde="{n}% of the room price", kg="{v} per person per night", girOtel="Enter a hotel price and the tax is calculated too.",
    rehber="{s} guide: sights, transport, neighbourhoods", kaynak="Price sources", kontrol="Prices last checked",
    adTag="Ad", adD="VeroTrip is a partner of {a}. If you buy through this link we may earn a commission; your price does not change.",
    gyg="{s}: tours and tickets on GetYourGuide", via="{s}: tours and activities on Viator", bk="Find a place to stay in {s}: Booking.com", ex="Compare hotel prices in {s}: Expedia",
    notlar=dict(louvre="Louvre: non-EEA visitor price (EEA citizens €22).", eyfel="Eiffel Tower summit ticket: €37.70 from 11 January 2027.", viyana="Vienna: we could not confirm the 2027 price of the 24-hour ticket, so the 2026 price is used.", parlamento="Parliament: non-EU/EEA visitor price (EU/EEA citizens 7,000 Ft).", tavan="London: the contactless daily cap for zones 1–2 is used instead of a day ticket.",
      ist="Istanbul: the single ticket is the price without a card; the day ticket is the Tourist İstanbulkart (1 day). Galata Tower is shown separately in euros.",
      baslangic="Dublin: the lowest (from) price is used for Guinness and the Book of Kells.", floransa="Florence: no day ticket, so single tickets × rides; tourist tax depends on hotel class (€3.50–8), the highest is used.",
      y27="For trips after 1 January 2027 the new fare is used.", hav="Airport journey: the cheapest official option in our data.")),
  bolumler=[("How is it calculated?", ["<b>Public transport:</b> if the city has a 24-hour or day ticket, one per day is counted (multi-day ticket tiers in Dublin); otherwise single tickets × rides per day. <b>Airport:</b> a return journey by the cheapest official option in our data. <b>Admission:</b> the full adult price of the places you tick. <b>Tourist tax:</b> the city's official rate (per person per night or a percentage of the room price).",
      "Prices are shown in the local currency (Kč in Prague, Ft in Budapest, £ in London, TL in Istanbul). We do not convert currencies; your bank's rate on the day may differ."]),
    ("Why don't you give hotel and food prices?", ["Hotel and restaurant prices change a lot with dates, area and taste, and there is no official source for them. Instead of an invented average, we ask you to enter the price you find. To check accommodation, use the accommodation section of the city guide."])],
  sss=[("How much does 3 days in Paris cost?", "Choose Paris and 3 days here: the Navigo Jour day ticket, the airport train and Louvre/Eiffel Tower admission are added at official prices; you add your hotel and food."),
       ("Are the prices up to date?", "Every price was read from its official source; the last-checked date is shown on the page. Prices already announced to change on 1 January 2027 are used automatically if your trip is in 2027."),
       ("Is a city card cheaper?", "Our city guides list official prices for cards such as Roma Pass, Lisboa Card and Prague Visitor Pass. If the places you visit add up to more than the card, it may pay off; check what the card covers on its official page.")],
  sssb="Frequently asked questions")}

T = tum(T)
for l in D9: T[l]['ui']['adTag'] = REKLAM[l]
# Sorular seçilen şehre göre (denetim O4, 24.12.2026): Schengen vizesi soruları yalnız Schengen şehirlerinde, müze günü ve şehir kartı yalnız adı geçen şehirlerde;
# (vergi.en = otel sınıfına göre en düşük tutar) vergi, havalimanı ve günlük bilet soruları tarayıcıda seçilen şehrin fiyatıyla yazılır (sss-secim.json).
SEC = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sss-secim.json'), encoding='utf-8'))['butce']
SCHS = ' '.join(s['id'] for s in SEH if s['cc'] not in ('GB', 'TR', 'IE'))
def sorular(l):
    c, t = sss_yukle('c', l), T[l]['sss']
    return [t[0], c[0], c[1], c[4], t[1], t[2]], ['data-s="paris"', f'data-s="{SCHS}"', f'data-s="{SCHS}"', 'data-s="paris"', '', 'data-s="roma lizbon prag"']
SIM = dict(EUR='€', GBP='£', CZK='Kč', HUF='Ft', TRY='TL')
def simge(l):  # tutar kalıpları; TR'de hep sonda, EN'de yalnız € ve £ başta
    return {k: '{x}\u00a0' + v if l == 'tr' or l == 'en' and v not in '€£' else kalip(l, v) for k, v in SIM.items()}
def sehirler(l, seh):
    return [{**{k: v for k, v in s.items() if k != 'tr'}, 'ad': s['tr'] if l == 'tr' else cev(l, s['en']), 'y': [[y[0] if l == 'tr' else cev(l, y[1]), 0, *y[2:]] for y in s['y']]} for s in seh]

JS = r"""<script>(function(){
var U=__UI__,S=__S__,B=__B__,L=__L__,LG=__LG__,el=function(i){return document.getElementById(i)};
var CS=__CS__;__GN__
function para(x,c){var n=new Intl.NumberFormat(L,{minimumFractionDigits:(c==="CZK"||c==="HUF")?0:(x%1?2:0),maximumFractionDigits:(c==="CZK"||c==="HUF")?0:2}).format(x);return CS[c].replace("{x}",n)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function t(s,o){return s.replace(/\{(\w)\}/g,function(_,k){return o[k]})}
var ss=el("bt-s");ss.innerHTML=S.map(function(s,i){return'<option value="'+i+'">'+esc(s.ad)+'</option>'}).join("");
var QP=new URLSearchParams(location.search),BG=new Date().toISOString().slice(0,10),sy=QP.get("y"),ALAN={g:["bt-g","3"],k:["bt-k","1"],r:["bt-r","2"],o:["bt-o",""],m:["bt-m",""],t:["bt-t",BG]};
S.forEach(function(s,i){if(s.id===QP.get("s"))ss.value=i});
// Girilenler adreste durur: yenilemede, dil değişince ve paylaşınca kaybolmaz
Object.keys(ALAN).forEach(function(a){var v=QP.get(a);el(ALAN[a][0]).value=v!=null&&(a==="t"?/^\d{4}-\d\d-\d\d$/:/^\d{1,7}(\.\d+)?$/).test(v)?v:ALAN[a][1]});
function yf(y){return y[3]!=null&&el("bt-t").value>=(y[5]||"2027-01-01")?y[3]:y[2]}
function yerler(){var s=S[+ss.value];el("bt-y").innerHTML=s.y.map(function(y,i){var p=yf(y);return'<label class="bt-c"><input type="checkbox" data-i="'+i+'"'+(sy==null||sy.split(".").indexOf(String(i))>=0?" checked":"")+'> '+esc(y[0])+' <span class="not">'+(p?para(p,y[4]||s.cur):U.ucretsiz)+'</span></label>'}).join("");
 el("bt-tek").hidden=!!s.gun;sy=null;hesap()}
function katman(g,n){var ks=Object.keys(g).map(Number).sort(function(a,b){return b-a}),top=0,kalan=n;while(kalan>0){var k=ks.find(function(x){return x<=kalan})||ks[ks.length-1];top+=g[k];kalan-=k}return top}
// Olmayacak değer sessizce düzeltilmez: hangi kutunun neden kabul edilmediği yazılır, toplam gösterilmez
function hatalar(){var h=[];["bt-g","bt-k","bt-r","bt-o","bt-m"].forEach(function(i){var x=el(i),v=x.value.trim(),tam=i==="bt-g"||i==="bt-k",n=+v,kotu=false;
  if(i==="bt-r"&&el("bt-tek").hidden)kotu=false;else if(x.validity&&x.validity.badInput)kotu=true;else if(tam)kotu=!v||n%1!==0||n<1||n>+x.max;else kotu=n<0||(i==="bt-r"&&(n%1!==0||n>+x.max));
  x.setAttribute("aria-invalid",kotu?"true":"false");if(kotu)h.push(document.querySelector('label[for="'+i+'"]').textContent+": "+(tam?t(U.aralik,{n:x.max}):U.eksi))});return h}
function hesap(){var s=S[+ss.value],g=Math.max(1,+el("bt-g").value||1),k=Math.max(1,+el("bt-k").value||1),gece=Math.max(0,g-1),y27=el("bt-t").value>="2027-01-01",hat=hatalar();
 var f=function(a){return y27&&s.t27&&s.t27[a]!=null?s.t27[a]:s[a]};
 var sat=[],top={};function ekle(ad,acik,x,c){c=c||s.cur;sat.push([ad,acik,x==null?null:x,c]);if(x!=null)top[c]=(top[c]||0)+x}
 if(s.gun){if(typeof s.gun==="number")ekle(U.k_ulasim,k+" × "+t(U.gunluk,{n:1})+" × "+g,k*g*f("gun"));else ekle(U.k_ulasim,k+" × "+gn(g),k*katman(s.gun,g))}
 else{var r=Math.max(0,+el("bt-r").value||0);ekle(U.k_ulasim,k+" × "+t(U.tekBilet,{n:r*g}),k*r*g*f("tek"))}
 ekle(U.k_hav,f("hav")==null?"":k*2+" × "+para(f("hav"),s.cur),f("hav")==null?null:k*2*f("hav"));
 [].forEach.call(el("bt-y").querySelectorAll("input"),function(c){var y=s.y[+c.dataset.i];if(y[2])c.parentNode.querySelector(".not").textContent=para(yf(y),y[4]||s.cur)});
 [].forEach.call(el("bt-y").querySelectorAll("input:checked"),function(c){var y=s.y[+c.dataset.i],p=yf(y);ekle(y[0],p?k+" × "+para(p,y[4]||s.cur):U.ucretsiz,k*p,y[4])});
 var otel=Math.max(0,+el("bt-o").value||0),yem=Math.max(0,+el("bt-m").value||0);
 var vg=f("vergi");if(!vg)ekle(U.k_vergi,"",null);else if(vg.kg!=null)ekle(U.k_vergi,t(U.kg,{v:para(vg.kg,s.cur)}),k*gece*vg.kg);else ekle(U.k_vergi,t(U.yuzde,{n:new Intl.NumberFormat(L).format(vg.yuzde)})+(otel?"":" · "+U.girOtel),otel?gece*otel*vg.yuzde/100:null);
 var resmi=JSON.parse(JSON.stringify(top));
 if(otel)ekle(U.k_otel,gece+" × "+para(otel,s.cur),gece*otel);if(yem)ekle(U.k_yemek,k*g+" × "+para(yem,s.cur),k*g*yem);
 var fm=function(o){return Object.keys(o).map(function(c){return para(o[c],c)}).join(" + ")||"–"};
 var h='<table><tbody>'+sat.map(function(r){return'<tr><th>'+esc(r[0])+(r[1]?' <span class="not">'+esc(r[1])+'</span>':"")+'</th><td>'+(r[2]==null?'<span class="not">'+U.yok+'</span>':para(r[2],r[3]))+'</td></tr>'}).join("")+'</tbody></table>';
 h+='<p class="not">'+U.resmi+': '+fm(resmi)+'</p><div class="satir"><div><div class="not">'+U.toplam+'</div><div class="buyuk">'+fm(top)+'</div></div>';
 if(k>1){var kb={};Object.keys(top).forEach(function(c){kb[c]=top[c]/k});h+='<div><div class="not">'+U.kisiBasi+'</div><div class="buyuk">'+fm(kb)+'</div></div>'}h+='</div>';
 var n=(s.n||[]).map(function(x){return U.notlar[x]});if(s.t27||s.y.some(function(y){return y[3]!=null}))n.push(U.notlar.y27);n.push(U.notlar.hav);
 h+='<ul class="not">'+n.map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ul>';if(el("bt-t").value&&el("bt-t").value<BG)h='<p class="kotu">'+esc(U.gecmis)+'</p>'+h;
 el("bt-sonuc").innerHTML=hat.length?hat.map(function(x){return'<p class="kotu">'+esc(x)+'</p>'}).join(""):h;
 // Rehber + reklam bağlantıları
 var sad=s.ad,a='<p><a href="'+"/"+LG+'/ulke-'+s.cc.toLowerCase()+'/'+s.id+'/">'+esc(t(U.rehber,{s:sad}))+' →</a></p>';
 var r=null;try{r=JSON.parse(localStorage.getItem("vt-rota")||"null")}catch(e){}var pp=r&&r.sel?r.from:"";
 var RT=(pp==="TR"&&LG!=="tr"?"Reklam · ":"")+U.adTag,bk=B.filter(function(b){return b.p.indexOf(pp)>=0})[0];
 function ad(firma,url,metin){return'<aside class="vt-ad" aria-label="'+RT+'"><span class="vt-ad-tag">'+RT+'</span><p class="vt-ad-d">'+esc(t(U.adD,{a:firma}))+'</p><a class="vt-ad-go" href="'+esc(url)+'" target="_blank" rel="sponsored nofollow noopener">'+esc(metin)+'</a></aside>'}
 if(bk)a+=ad("Booking.com",bk.u.replace(/([?&]url=)[^&]*/,"$1"+encodeURIComponent("https://www.booking.com/searchresults.html?ss="+encodeURIComponent(s.en+", "+s.cc_en))),t(U.bk,{s:sad}));
 else if(s.ex)a+=ad("Expedia","https://expedia.com/affiliate/"+s.ex,t(U.ex,{s:sad}));
 if(s.g)a+=ad("GetYourGuide","https://www.getyourguide.com/"+s.g+"/?partner_id=JYHSFHC&utm_medium=online_publisher&cmp=butce-"+s.id,t(U.gyg,{s:sad}));
 if(s.v)a+=ad("Viator","https://www.viator.com/"+s.v+"-ttd?pid=P00334896&mcid=42383&medium=link&campaign=butce-"+s.id,t(U.via,{s:sad}));
 el("bt-link").innerHTML=a;
 el("bt-kay").innerHTML=s.k.map(function(x){return'<li><a href="'+esc(x.url)+'" rel="noopener" target="_blank">'+esc(x.ad)+'</a></li>'}).join("");
 soru(s,f);if(!hat.length)try{var ad2=["s="+s.id],kut=[].slice.call(el("bt-y").querySelectorAll("input")),sc=kut.filter(function(c){return c.checked});
  Object.keys(ALAN).forEach(function(a){var v=el(ALAN[a][0]).value;if(v&&v!==ALAN[a][1])ad2.push(a+"="+encodeURIComponent(v))});if(sc.length<kut.length)ad2.push("y="+sc.map(function(c){return c.dataset.i}).join("."));
  history.replaceState(null,"","?"+ad2.join("&"))}catch(e){}}
// Seçilen şehrin soruları. Londra ve İstanbul'da tek bilet ile günlük tutar aynı türden değil (otobüs/tavan, kartsız geçiş): günlük bilet sorusu yazılmaz.
function soru(s,f){[].forEach.call(document.querySelectorAll(".arac-sss[data-s]"),function(d){d.hidden=d.getAttribute("data-s").split(" ").indexOf(s.id)<0});
 var q=[],vg=f("vergi"),hv=f("hav"),g=f("gun");if(g&&typeof g==="object")g=g["1"];
 if(vg)q.push([U.sss.vs,t(U.sss.vc,{v:vg.kg!=null?t(U.kg,{v:(vg.en?para(vg.en,s.cur)+" – ":"")+para(vg.kg,s.cur)}):t(U.yuzde,{n:new Intl.NumberFormat(L).format(vg.yuzde)})})]);
 if(hv!=null)q.push([U.sss.hs,t(U.sss.hc,{v:para(hv,s.cur)})]);
 if(g&&s.id!=="londra"&&s.id!=="istanbul")q.push([U.sss.gs,t(U.sss.gc,{g:para(g,s.cur),t:para(f("tek"),s.cur),n:Math.floor(g/f("tek")+1e-9)+1})]);
 el("bt-sss").innerHTML=q.map(function(x){return'<details class="arac-sss"><summary>'+esc(t(x[0],{s:s.ad}))+'</summary><p>'+esc(x[1])+'</p></details>'}).join("")}
ss.onchange=yerler;["bt-g","bt-k","bt-o","bt-m","bt-r","bt-t"].forEach(function(i){el(i).oninput=hesap});el("bt-y").onchange=hesap;el("bt-h").onclick=hesap;document.addEventListener("vt-pasaport",function(e){hesap()});
yerler();
})();</script>"""

CSS2 = """<style>
#arac-trip-budget [aria-invalid=true]{border-color:var(--danger,#b3261e)}
#arac-trip-budget table{width:100%}
#arac-trip-budget th .not{display:block;font-size:13px}
.bt-c{display:block;font-weight:400!important;font-size:15px!important;padding:4px 0}
.bt-c input{width:18px;height:18px;vertical-align:-3px}
#arac-trip-budget .arac-sonuc ul{padding-inline-start:18px;margin:8px 0 0}
</style>"""

def govde(l, seh, bk):
    t = T[l]; u = t['ui']
    inp = lambda i, lab, typ='number', ek='': f'<div><label for="{i}">{lab}</label><input type="{typ}" id="{i}" {ek}></div>'
    arac = (f'<div class="arac-kutu"><div class="satir"><div><label for="bt-s">{u["sehir"]}</label><select id="bt-s"></select></div>'
            + inp('bt-g', u['gun'], ek='min="1" max="60" value="3" inputmode="numeric"') + inp('bt-k', u['kisi'], ek='min="1" max="20" value="1" inputmode="numeric"') + '</div>'
            + '<div class="satir">' + inp('bt-t', u['tarih'], 'date') + f'<div id="bt-tek"><label for="bt-r">{u["yolculuk"]}</label><input type="number" id="bt-r" min="0" max="20" value="2" inputmode="numeric"></div></div>'
            + '<div class="satir">' + inp('bt-o', u['otel'], ek='min="0" inputmode="decimal" placeholder="0"') + inp('bt-m', u['yemek'], ek='min="0" inputmode="decimal" placeholder="0"') + '</div>'
            + f'<fieldset style="border:0;padding:0;margin:0 0 10px"><legend style="font-weight:600;font-size:14px">{u["yerler"]}</legend><div id="bt-y"></div></fieldset>'
            + f'<button type="button" class="ana" id="bt-h">{u["hesapla"]}</button>'
            + f'<div class="arac-sonuc" id="bt-sonuc" aria-live="polite"></div><div id="bt-link"></div>'
            + f'<h3>{u["kaynak"]}</h3><ul class="seo-kaynak" id="bt-kay"></ul><p class="seo-not">{u["kontrol"]}: {KONTROL}</p></div>')
    metin = ''.join(f'<h2>{html.escape(h)}</h2>' + ''.join(f'<p>{p}</p>' for p in ps) for h, ps in t['bolumler'])
    js = (JS.replace('__UI__', json.dumps({**u, 'sss': {k: v[l] for k, v in SEC.items()}}, ensure_ascii=False)).replace('__S__', json.dumps(sehirler(l, seh), ensure_ascii=False, separators=(',', ':')))
          .replace('__B__', json.dumps(bk, separators=(',', ':'))).replace('__L__', json.dumps(LOC[l])).replace('__CS__', json.dumps(simge(l), ensure_ascii=False)).replace('__GN__', gn_js(l)).replace('__LG__', json.dumps(l)))
    return CSS + CSS2 + f'<p class="seo-lede">{t["lede"]}</p>' + arac + metin + sss_html(t['sssb'], sorular(l)[0], KAYNAK_AD[l], sorular(l)[1]) + '<div id="bt-sss"></div>' + js

KAY = kaynaklar()
for s in SEH:
    s['k'] = KAY[s['id']]
    if s['id'] == 'amsterdam': s['k'] = s['k'] + [{'ad': 'GVB: Tarieven', 'url': 'https://www.gvb.nl/tarieven'}]
    if s['id'] == 'budapeste': s['k'] = s['k'] + [{'ad': 'Hungarian Parliament: Admission fees (1.1.2026)', 'url': 'https://parlament.jegymester.hu/docs/parlament/2021/hungarian_parliament_admission_fees_01012026.pdf'}]
    if s['id'] == 'paris': s['k'] = s['k'] + [{'ad': "Musée d'Orsay: Tarifs", 'url': 'https://www.musee-orsay.fr/fr/visite/tarifs'}]
    if s['id'] == 'paris': s['k'] = s['k'] + [{'ad': 'La tour Eiffel: 2027 rates (from 11 Jan 2027)', 'url': 'https://www.toureiffel.paris/sites/default/files/2026-10/tarifs_2027_en.pdf'}]
    for y in s['y']:
        if len(y) == 4: y.append(None)
EXP = dict(x.split('=') for x in '''paris=H2Vj38s londra=dkawwkh roma=saOSmab barselona=gon91qn amsterdam=KCEiSCM prag=bZiNT3M viyana=UU1N0tU berlin=Gl04Cf6 lizbon=DtsXgB6 madrid=ieJ2bgb budapeste=CnEQJMH atina=JFzj9lH istanbul=yZhNVlK dublin=Jj44tRE floransa=xowrwwY'''.split())  # Expedia Creator kısa adresleri, şehir şehir (22.12.2026)
ULK = dict(FR='France', GB='United Kingdom', IT='Italy', ES='Spain', NL='Netherlands', CZ='Czech Republic', AT='Austria', DE='Germany', PT='Portugal', HU='Hungary', GR='Greece', TR='Turkey', IE='Ireland')
for s in SEH: s['ex'] = EXP.get(s['id'], ''); s['cc_en'] = ULK[s['cc']]
KNM = json.load(open(f'{R}/kaynak/rehber/tur-konum.json', encoding='utf-8'))['sehir']
for s in SEH: k = KNM[s['cc'] + ':' + s['id']]; s['g'], s['v'] = k.get('g') or '', k.get('v') or ''
bk = [{"u": o['url'], "p": o['yer']['pasaport']} for o in json.load(open(ORT, encoding='utf-8'))['ortaklar']
      if o.get('aktif') and o['id'].startswith('booking-') and o.get('yer', {}).get('pasaport')]
for l in T:
    sayfa(R, l, SLUG, T[l], govde(l, SEH, bk), [faq_ld(sorular(l)[0][:5])])
sitemap(R, SLUG)
print('11 dil', SLUG, len(SEH), 'şehir,', len(bk), 'Booking bölgesi')
