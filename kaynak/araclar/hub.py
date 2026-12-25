"""Ücretsiz araçlar sayfası /<11 dil>/travel-tools/ (18.12.2026): menüdeki "Seyahatini planla" buraya gider; araçları tanıtır.
Kullanım: python3 kaynak/araclar/hub.py <depo>. Yeni araç eklenince ARAC listesine, vt.kaynak.js ARAC3'e ve ALT_SIRA'daki grubuna ekle.
Görünen listeyi vt.kaynak.js'teki yolBolum() ve aracGrup() çizer: ana sayfa, menü ve bu sayfa aynı başlıkları ve sırayı kullanır (25.12.2026)."""
import sys, os, re, html, json, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, tum, iki, D11, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'travel-tools'
ARAC = [
    ('road-trip', {'tr': ('Yoldayız', 'Arabayla yurt dışına çıkarken belgeler, hız sınırları, yol ücreti, yakıt ve acil numaralar. İnternetsiz de açılır.'),
                   'en': ('On the road', 'Documents, speed limits, tolls, fuel and emergency numbers for driving abroad. Works offline too.')}),
    ('travel-map', {'tr': ('Seyahat haritam', 'Gittiğiniz ve gideceğiniz ülkeleri işaretleyin, haritanızı görsel olarak paylaşın.'),
                    'en': ('My travel map', 'Mark the countries you have visited and plan to visit, and share your map as an image.')}),
    ('daily-country', {'tr': ('Günün ülkesi', 'Her gün bir ülke, altı tahmin. Vize kuralı, priz tipi, harita ve gezilecek yer ipuçlarıyla bulun, sonucunuzu arkadaşlarınızla paylaşın.'),
                      'en': ('Country of the day', 'One country a day, six guesses. Find it with clues from visa rules, plugs, the map and places to visit, then share your result.')}),
    ('schengen-90-180', {'tr': ('Schengen 90/180 gün hesaplayıcı', 'Schengen bölgesinde vizesiz ya da kısa süreli vizeyle kalanlar için: giriş-çıkış tarihlerini girin, seçtiğiniz tarihte son 180 günde kaç gün kullandığınızı ve daha kaç gün kalabileceğinizi görün. Hesap, AB Schengen Sınırlar Kodu Madde 6 ve Avrupa Komisyonu kullanım kılavuzundaki örneklerle doğrulandı.'),
                         'en': ('Schengen 90/180 calculator', 'For short stays in the Schengen area: enter your entry and exit dates and see how many days you have used in the last 180 days and how many more you can stay. The calculation follows Article 6 of the Schengen Borders Code and was checked against the European Commission user manual examples.')}),
    ('visa-free-map', {'tr': ('Pasaportumla vizesiz nereye?', 'Pasaportunuzu seçin; vizesiz, kapıda vize, e-vize ya da ön izin (ETA) gereken ülkeleri dünya haritasında ve listede görün. Veri, sitedeki pasaport sayfalarıyla aynı resmî kaynaklardan gelir; verisi olmayan ülkeler ayrıca işaretlenir.'),
                       'en': ('Visa-free map', 'Pick your passport and see on a world map and in a list where you can go visa-free, with a visa on arrival, an e-visa or a travel authorisation (ETA). The data comes from the same official sources as our passport pages; countries without data are marked separately.')}),
    ('visa-free-together', {'tr': ('Birlikte vizesiz', 'Farklı pasaportlarla mı gezeceksiniz? Herkesin pasaportunu ekleyin, hepinizin vizesiz gidebileceği ülkeleri görün. Çift pasaportlular iki pasaportunu da girebilir. Sonucu bağlantı ya da görsel olarak paylaşabilirsiniz.'),
                            'en': ('Visa-free together', 'Travelling with people who hold other passports? Add everyone\'s passport and see the countries you can all enter visa-free. Dual nationals can add both passports. Share the result as a link or an image.')}),
    ('passport-validity', {'tr': ('Pasaport süresi yeterli mi?', "Pasaportunuzu ve gideceğiniz ülkeyi seçin, gezi tarihini ve pasaportunuzun bitişini yazın: süre yetiyor mu, en az hangi güne kadar geçerli olmalı? 202 ülkenin kuralı, resmî kaynağı ve son kontrol tarihiyle."),
                           'en': ('Passport validity checker', 'Choose your passport and destination, enter your trip and expiry dates and see whether your passport is valid for long enough. Rules for 202 countries, each with an official source and a check date.')}),
    ('ne-degisti', {'tr': ('Kural değişikliği takvimi', "Vize, elektronik izin, giriş ücreti ve pasaport kurallarında hangi tarihte ne değişiyor? Pasaportunuza göre süzün, tarihleri kendi takviminize ekleyin."),
                    'en': ('Travel rule change calendar', 'What changes, and when, in visa rules, electronic permits, entry fees and passport rules. Filter by passport and add the dates to your own calendar.')}),
    ('digital-arrival-cards', {'tr': ('Dijital varış kartı: resmî adresler', "Tayland, Malezya, Singapur ve diğer ülkelerin giriş formları: resmî adresi, ne zaman doldurulur, ücretsiz mi? Sahte sitelere para vermeyin."),
                              'en': ('Digital arrival cards', 'Entry forms for Thailand, Malaysia, Singapore and other countries: the official address, when to fill it in and whether it is free. Do not pay fake sites.')}),
    ('schengen-visa-refusal-rates', {'tr': ('Schengen vizesi ret oranları', "Başvuracağınız ülkeyi seçin, her Schengen ülkesinin ve konsolosluğunun 2025 ret oranını görün. Sayılar Avrupa Komisyonu'nun resmî dosyasından."),
                                     'en': ('Schengen visa refusal rates', 'Choose where you will apply and see the 2025 refusal rate for each Schengen country and consulate. Figures come from the official European Commission file.')}),
    ('trip-budget', {'tr': ('Gezi bütçe hesaplayıcı', '15 Avrupa şehri için toplu taşıma bileti ve önemli müzelerin giriş ücretleriyle gezi bütçenizi çıkarın; konaklama ve yemek tutarını siz girersiniz. Fiyatlar resmî işletme sayfalarından alınır, tarih belirtilir; 2027 zamları ayrıca işaretlidir.'),
                     'en': ('Trip budget calculator', 'Estimate your trip budget for 15 European cities with public transport tickets and major museum entry fees; you enter accommodation and food. Prices come from official operator pages with a date, and 2027 increases are marked.')}),
    ('world-events', {'tr': ('Dünya etkinlik takvimi', 'Gezi tarihini girin, o günlerde dünyada hangi karnaval, festival ve spor etkinliği olduğunu görün. İlk dönem Ocak–Mart 2027. Her tarih, düzenleyenin ya da resmî turizm kurumunun sayfasına bağlıdır.'),
                      'en': ('World events calendar', 'Enter your travel dates and see which carnivals, festivals and sports events take place around the world. The first period is January–March 2027. Every date links to the organiser or official tourism body.')}),
    ('airport-to-city', {'tr': ('Havalimanından şehir merkezine ulaşım', 'Avrupa\'nın en yoğun havalimanlarından 25\'inde tren, metro, otobüs ve taksiyi süre ve fiyatla yan yana görün. Bütün bilgiler resmî sayfalardan; kaynak ve kontrol tarihi yazılı.'),
                         'en': ('Airport to city centre', 'Compare train, metro, bus and taxi by time and price at 25 of Europe\'s busiest airports. Everything comes from official pages, with sources and a check date.')}),
    ('city-pass-calculator', {'tr': ('Şehir kartı hesaplayıcı', "Paris Museum Pass ve Roma Pass değer mi? Gezeceğiniz yerleri işaretleyin, tek tek biletle kartın fiyatını yan yana görün."),
                              'en': ('City pass calculator', 'Are the Paris Museum Pass and Roma Pass worth it? Tick the sights you plan to see and compare single tickets with the pass.')}),
    ('europe-vignettes', {'tr': ('Avrupa vinyet fiyatları', "Avusturya, İsviçre, Slovenya, Macaristan ve beş ülke daha: otomobil vinyeti kaç para, kaç gün geçerli, resmî satış sayfası hangisi? Gün sayınızı yazın, en uygun vinyeti görün."),
                          'en': ('Europe vignette prices', 'Austria, Switzerland, Slovenia, Hungary and five more countries: what a car vignette costs, how long it lasts and which sales page is official. Enter your number of days to see the best option.')})
]
T = {
    'tr': {'title': 'Ücretsiz seyahat araçları: Schengen 90/180, vizesiz harita, bütçe | VeroTrip', 'desc': 'Schengen 90/180 gün hesaplayıcı, pasaportunuza göre vizesiz ülkeler haritası, gezi bütçe hesaplayıcı, etkinlik takvimi ve havalimanı ulaşımı. Ücretsiz, kayıt yok, resmî kaynaklı.',
           'baslik': 'Ücretsiz seyahat araçları', 'ana': 'Ana sayfa', 'giris': 'Seyahatinizi planlarken işinize yarayacak ücretsiz araçlar. Kayıt gerekmez; girdiğiniz bilgiler yalnız sizin tarayıcınızda kalır. Her aracın altında kullandığımız resmî kaynaklar yazar.', 'ac': 'Aracı aç'},
    'en': {'title': 'Free travel tools: Schengen 90/180, visa-free map, budget | VeroTrip', 'desc': 'Schengen 90/180 day calculator, a visa-free map for your passport, a trip budget calculator, an events calendar and airport transport. Free, no sign-up, based on official sources.',
           'baslik': 'Free travel tools', 'ana': 'Home', 'giris': 'Free tools to help you plan a trip. No sign-up; what you enter stays in your own browser. Each tool lists the official sources it uses.', 'ac': 'Open the tool'},
}
# Menüden ulaşılamayan yararlı sayfalar (denetim O11, 24.12.2026): adları ve açıklamaları sayfaların kendi başlığından okunur.
# Yalnız Türkiye'ye göre hazırlananlar (konsolosluk, kontrol listesi) burada yok; onları vt.js footEk() Türk pasaportunda gösterir.
UYARI = ['seyahatim', 'tavsiye', 'hava', 'saglik']
def uyari(l):
    satir = []
    for s in UYARI:
        h = open(f'{R}/{l}/{s}/index.html', encoding='utf-8').read(); a = re.search(r'<article class="seo">.*?</article>', h, re.S).group(0)
        ad = re.search(r'<h1>(.*?)</h1>', a, re.S).group(1); d = re.search(r'</h1>\s*<p[^>]*>(.*?)</p>', a, re.S).group(1)
        satir.append([f'/{l}/{s}/', {'seyahatim': 'kalp', 'hava': 'planlama'}.get(s, 'uyarilar'), html.unescape(re.sub('<[^>]+>', '', ad)), html.unescape(re.sub('<[^>]+>', '', d))])
    return satir
# Yolculuğa hazırlık kutusu: eSIM ve yolda para her pasaporta açık. Adlar ve Türkiye'siz açıklamalar vt.js'teki ULKEUI ve YB_D'den okunur.
VT = open(f'{R}/app/vt.kaynak.js', encoding='utf-8').read()
def sabit(ad): i = f'const {ad} = '; return json.JSONDecoder().raw_decode(VT, VT.index(i) + len(i))[0]
UI, YB = sabit('ULKEUI'), sabit('YB_D')
def hazirlik(l):
    return [[f'/{l}/{s}/', ic, UI[l][k], YB[y][l]] for s, ic, k, y in (('esim', 'hazirlik', 'esim', 'esim'), ('pratik', 'fiyat', 'money', 'para-ipucu'))]
def parca(ad):
    """vt.kaynak.js'teki üst düzey tanımı (const/function) olduğu gibi alır."""
    return re.search(rf'^(?:const|function) {ad}\b.*?(?=\n(?:const|function|let|var|//|/\*|try|document|addEvent|window)\b|\n(?=//|/\*))', VT, re.S | re.M).group(0)
def liste(l):
    js = '\n'.join(parca(a) for a in ('IC', 'ico', 'ALT_AD', 'ALT_SIRA', 'ARAC3', 'aracSatir', 'aracGrup', 'yolBolum'))
    js = f'const L={json.dumps(l)};const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");\n{js}\nprocess.stdout.write(yolBolum()+aracGrup({json.dumps({"kesfet": uyari(l), "yol": hazirlik(l)}, ensure_ascii=False)}))'
    return subprocess.run(['node', '-'], input=js, capture_output=True, text=True, check=True, encoding='utf-8').stdout
T = tum(T); ARAC = [(s, tum(d)) for s, d in ARAC]
for l in D11:
    t = T[l]
    # Telefonda yalnız adlar görünür, açıklama geniş ekranda (Tuna 25.12.2026: "sürekli aşağı iniyor")
    g = CSS + '<style>@media (max-width:699px){.arac .agr .d{display:none}}</style>' + f'<p>{html.escape(t["giris"])}</p>' + liste(l)
    ld = [{"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": f"https://verotrip.com/{l}/{s}/", "name": d[l][0]} for i, (s, d) in enumerate(ARAC)]}]
    g += f'<p><a href="/{l}/guides/">{iki(l, {'tr': 'Gezi türüne göre rehberler: çocukla, çift olarak, az bütçeyle', 'en': 'Guides by trip type: with kids, as a couple, on a budget'})} →</a></p>'
    g += f'<p><a href="/{l}/open-visa-data/">{iki(l, {'tr': 'Açık vize verisi: CSV ve JSON olarak indirin', 'en': 'Open visa data: download as CSV or JSON'})} →</a></p>'
    sayfa(R, l, SLUG, t, g, ld)
sitemap(R, SLUG)
