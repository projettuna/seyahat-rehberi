#!/usr/bin/env python3
"""/<11 dil>/airport-to-city/: Avrupa'nın 25 büyük havalimanından şehir merkezine ulaşım (22.12.2026, Tuna isteği).
Veri: veri/araclar/havalimani-ulasim.json. Her seçeneğin süresi ve fiyatı resmî işletme, belediye ya da turizm sayfasından;
resmî sayfada olmayan tutar "Resmî sayfada tutar yok" yazar, tahmin konmaz. Fiyat değişince JSON'u ve "kontrol" tarihini güncelle.
"sss": havalimanı seçilince çıkan sorular (24.12.2026, Tuna: İstanbul'a bakarken Londra'yı anlatan soru çıkmaz). Cevap, o havalimanının "secenek" sırası
verilen kayıtlarından yazılır; kaynağı olmayan soru eklenmez. Genel sorular (T'deki sss) yalnız "Bütün havalimanları" görünümünde durur.
"ozet": karşılaştırma tablosunda gösterilecek seçeneğin sırası. Tarihli fiyatlar ("1 Ocak 2027'den ...") günü geçince sadeleştirilir.
Kullanım: python3 kaynak/araclar/havalimani.py <depo>  (sitemap'e de ekler; dizin.js TUR listesinde 'airport-to-city' olmalı)"""
import datetime, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, tum, iki, yerel, sirala, REKLAM, D9, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'airport-to-city'
D = json.load(open(f'{R}/veri/araclar/havalimani-ulasim.json', encoding='utf-8'))
e = html.escape
AY = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split()
KD = datetime.date.fromisoformat(D['kontrol'])
TAR = yerel([], [D['kontrol']])[1]
KONTROL = {**{l: TAR[l][D['kontrol']] for l in D9}, 'tr': f'{KD.day} {AY[KD.month - 1]} {KD.year}', 'en': f'{KD.day} {KD:%B} {KD.year}'}

# Ortak bağlantıları (22.12.2026): seçeneklerin altında, "Reklam" etiketli düz bağlantı; resmî fiyatların arasına girmez.
# Omio yalnız hizmet verdiği ülkelerde ve ülkenin tren/otobüs sayfasına; adresler kaynak/rehber/ortaklar.json'dan.
ORT = {o['id']: o for o in json.load(open(f'{R}/kaynak/rehber/ortaklar.json', encoding='utf-8'))['ortaklar'] if o['aktif']}
def ortak(h, l):
    x = []
    k, o = ORT.get('kiwitaxi'), ORT.get('omio')
    if k:  # ülkenin kendi transfer sayfası (24.12.2026); Kiwitaxi'de olmayan dilde İngilizcesi
        d = k['derin']; s = d['s'].get(h['iso']) if h['iso'] in k['yer']['ulke'] else None; en = d.get('en', {}).get(h['iso'])
        yol = '' if l == d.get('ly') else '/' + (l if l in d['l'] else 'en')
        if en and yol == '/en': s = en
        x.append((d['u'].replace('/{l}', yol).replace('{s}', s) if s else k['url'], iki(l, {'tr': 'Kapıdan kapıya transfer ayırtın (Kiwitaxi)', 'en': 'Book a door-to-door transfer (Kiwitaxi)'})))
    if o and h['iso'] in o['yer']['ulke']:
        p = o['derin']['s'].get(h['iso'])
        x.append((o['derin']['u'].replace('{s}', p) if p else o['url'], iki(l, {'tr': 'Şehirler arası tren ve otobüs (Omio)', 'en': 'Onward trains and coaches (Omio)'})))
    if not x: return ''
    et, ac = REKLAM[l], iki(l, {'tr': 'Bu bağlantılardan satın alırsanız komisyon kazanırız; ödediğiniz fiyat değişmez.',
                                'en': 'If you buy through these links we earn a commission; your price does not change.'})
    return (f'<div class="hv-s hv-r"><span class="vt-ad-tag">{et}</span><p>' + ' · '.join(f'<a href="{e(u)}" target="_blank" rel="sponsored nofollow noopener">{e(a)} ↗</a>' for u, a in x)
            + f'</p><p class="not">{ac}</p></div>')

T = {
'tr': dict(baslik="Havalimanından şehir merkezine ulaşım", title="Havalimanından Şehir Merkezine: 25 Avrupa Havalimanı, Süre ve Fiyat | VeroTrip",
  desc="Londra, Paris, Roma, Barselona, İstanbul ve 20 havalimanı daha: şehir merkezine tren, metro, otobüs ve taksi süreleri, güncel bilet fiyatları ve resmî kaynaklar.",
  ana="Ana sayfa",
  lede="Avrupa'nın en yoğun havalimanlarından 25'inde şehir merkezine nasıl gidilir, ne kadar sürer, kaç para tutar? Havalimanını seçin; tren, metro, otobüs ve taksi seçeneklerini yan yana görün. Bütün süre ve fiyatlar resmî sayfalardan alındı.",
  sec="Havalimanı seçin", hepsi="Bütün havalimanları", tablo="Kısa karşılaştırma", tnot="Tabloda her havalimanı için şehir merkezine giden bir toplu taşıma seçeneği var. Diğer seçenekler aşağıdaki ayrıntıda.",
  th=("Havalimanı", "Seçenek", "Süre", "Tek yön"), yok="Yazmıyor", rehber="{s} şehir rehberi", kaynak="Kaynak", kontrol="Son kontrol",
  not_="Fiyatlar aksi yazmadıkça bir yetişkin için tek yöndür. Süreyi yazmadığımız yerde resmî sayfa süre vermiyor. İşletmeler fiyatı değiştirebilir; yola çıkmadan önce kaynak bağlantısından bakın.",
  sssb="Sık sorulanlar",
  sss=[("Bilet almak için yerel para ya da kart çıkarmam gerekir mi?", "Çoğu yerde hayır. Londra, Manchester, Amsterdam, Lizbon ve Antalya'da turnikeden ya da araçtaki okuyucudan temassız banka kartıyla geçebilirsiniz. Dublin'de belediye otobüsüne nakit binerseniz yalnız madenî para geçer, para üstü verilmez.",
         ["https://www.heathrow.com/transport-and-directions/getting-to-central-london", "https://www.metrolisboa.pt/en/lisboa-by-metro-from-airport/", "https://www.dublinbus.ie/journey-information/dublin-airport-hub"]),
       ("Normal metro bileti havalimanında geçer mi?", "Her şehirde geçmez. Paris'te (CDG ve Orly metrosu, RER) ve Barselona'da (L9 Sud) ayrı havalimanı bileti, Madrid'de normal bilete ek 3 € gerekir. Kopenhag'da 17 Ocak 2027'den itibaren yetişkin biletine 20 kr eklenir.",
         ["https://www.iledefrance-mobilites.fr/tarifs-titres-de-transport-en-commun", "https://www.tmb.cat/en/visit-barcelona/public-transport/metro-airport", "https://www.crtm.es/billetes-sencillos-diez-viajes?lang=es", "https://m.dk/en/travel-with-the-metro/tickets/"]),
       ("Hangi havalimanlarında taksi sabit ücretli?", "Bu listede Paris (CDG 56 € / 65 €, Orly 36 € / 45 €), Madrid (33 €), Roma Fiumicino (55 €), Milano Malpensa (114 €) ve Atina (50 €, gece 65 €) için resmî sabit ücret var. Sabit ücret belirli bir bölge için geçerlidir; ayrıntısı ilgili havalimanında yazıyor.",
         ["https://parisjetaime.com/eng/article/from-paris-charles-de-gaulle-airport-a078", "https://www.madridcitytourism.com/en/editorial/getting-madrid-plane", "https://romamobilita.it/muoversi-a-roma/taxi/", "https://www.aia.gr/en/traveller/transportation-airport/private-transportation"]),
       ("1 Ocak 2027'de hangi fiyatlar değişiyor?", "Paris havalimanı bileti 14 €'dan 14,90 €'ya, Berlin ABC tek bileti 5 €'dan 5,20 €'ya, Lizbon metrosu temassız kartla 1,92 €'dan 1,99 €'ya, Barselona havalimanı metro bileti 5,90 €'dan 6,15 €'ya çıkıyor. Madrid'de havalimanı metrosu 4,50 € oluyor. Hollanda trenleri ortalama %4,7 zamlanıyor. Frankfurt'ta tek ve günlük bilet fiyatı aynı kalıyor.",
         ["https://www.iledefrance-mobilites.fr/tarifs-titres-de-transport-en-commun", "https://www.metrolisboa.pt/2026/12/18/novas-tarifas-2027/", "https://www.tmb.cat/en/barcelona-fares-metro-bus/transport-ticket-fares", "https://www.comunidad.madrid/noticias/2026/12/09/comunidad-madrid-fija-150-euros-billete-sencillo-metro-zona-mantiene-descuentos-transporte-publico-2027", "https://nieuws.ns.nl/ns-maakt-prijs-treinkaartje-2027-bekend/", "https://www.rmv.de/c/de/ueber-uns/presse/aktuelle-pressemitteilungen/19062026-rmv-preise-bleiben-ueber-jahreswechsel-stabil"])]),
'en': dict(baslik="Airport to city centre", title="Airport to City Centre: 25 European Airports, Times and Prices | VeroTrip",
  desc="London, Paris, Rome, Barcelona, Istanbul and 20 more airports: train, metro, bus and taxi times to the city centre, current ticket prices and official sources.",
  ana="Home",
  lede="How do you get to the city centre from 25 of Europe's busiest airports, how long does it take and what does it cost? Pick an airport and compare train, metro, bus and taxi side by side. All times and prices come from official pages.",
  sec="Choose an airport", hepsi="All airports", tablo="Quick comparison", tnot="The table shows one public transport option to the centre for each airport. The other options are in the details below.",
  th=("Airport", "Option", "Time", "One way"), yok="Not stated", rehber="{s} city guide", kaynak="Source", kontrol="Last checked",
  not_="Unless stated otherwise, prices are one way for one adult. Where we give no time, the official page does not state one. Operators can change prices, so check the source link before you travel.",
  sssb="Frequently asked questions",
  sss=[("Do I need local cash or a travel card?", "In most places, no. In London, Manchester, Amsterdam, Lisbon and Antalya you can tap a contactless bank card at the gate or reader. If you pay cash on a Dublin city bus, only coins are accepted and no change is given.",
         ["https://www.heathrow.com/transport-and-directions/getting-to-central-london", "https://www.metrolisboa.pt/en/lisboa-by-metro-from-airport/", "https://www.dublinbus.ie/journey-information/dublin-airport-hub"]),
       ("Is a normal metro ticket valid at the airport?", "Not everywhere. Paris (CDG, Orly metro and RER) and Barcelona (L9 Sud) need a separate airport ticket, and Madrid adds a €3 supplement to the normal ticket. In Copenhagen a DKK 20 surcharge is added to adult tickets from 17 January 2027.",
         ["https://www.iledefrance-mobilites.fr/tarifs-titres-de-transport-en-commun", "https://www.tmb.cat/en/visit-barcelona/public-transport/metro-airport", "https://www.crtm.es/billetes-sencillos-diez-viajes?lang=es", "https://m.dk/en/travel-with-the-metro/tickets/"]),
       ("Which airports have flat taxi fares?", "On this list, Paris (CDG €56 / €65, Orly €36 / €45), Madrid (€33), Rome Fiumicino (€55), Milan Malpensa (€114) and Athens (€50, €65 at night) have official flat fares. A flat fare covers a defined area; see the details for each airport.",
         ["https://parisjetaime.com/eng/article/from-paris-charles-de-gaulle-airport-a078", "https://www.madridcitytourism.com/en/editorial/getting-madrid-plane", "https://romamobilita.it/muoversi-a-roma/taxi/", "https://www.aia.gr/en/traveller/transportation-airport/private-transportation"]),
       ("Which prices change on 1 January 2027?", "The Paris airport ticket goes from €14 to €14.90, the Berlin ABC single from €5 to €5.20, the Lisbon metro by contactless card from €1.92 to €1.99 and the Barcelona airport metro ticket from €5.90 to €6.15. The Madrid airport metro becomes €4.50. Dutch trains go up by 4.7% on average. Single and day tickets in Frankfurt stay the same.",
         ["https://www.iledefrance-mobilites.fr/tarifs-titres-de-transport-en-commun", "https://www.metrolisboa.pt/2026/12/18/novas-tarifas-2027/", "https://www.tmb.cat/en/barcelona-fares-metro-bus/transport-ticket-fares", "https://www.comunidad.madrid/noticias/2026/12/09/comunidad-madrid-fija-150-euros-billete-sencillo-metro-zona-mantiene-descuentos-transporte-publico-2027", "https://nieuws.ns.nl/ns-maakt-prijs-treinkaartje-2027-bekend/", "https://www.rmv.de/c/de/ueber-uns/presse/aktuelle-pressemitteilungen/19062026-rmv-preise-bleiben-ueber-jahreswechsel-stabil"])]),
}
T = tum(T)
SORU = {k: tum(v) for k, v in {
    'aktarma': {'tr': 'Şehre aktarma yapmadan gidebilir miyim?', 'en': 'Can I get into the city without changing?'},
    'ucuz': {'tr': 'En ucuz seçenek hangisi?', 'en': 'Which option is cheapest?'},
    'kart': {'tr': 'Banka kartımla ödeyebilir miyim?', 'en': 'Can I pay with my bank card?'},
    'nakit': {'tr': 'Otobüste nakit ödeyebilir miyim?', 'en': 'Can I pay cash on the bus?'},
    'bilet': {'tr': 'Normal şehir içi bileti havalimanında geçer mi?', 'en': 'Is a normal city ticket valid at the airport?'},
    'taksi': {'tr': 'Taksi sabit ücretli mi?', 'en': 'Do taxis charge a flat fare?'},
    'gece': {'tr': 'Gece de ulaşım var mı?', 'en': 'Is there transport at night?'},
    'zam': {'tr': "Bilet ücreti Ocak 2027'de değişiyor mu?", 'en': 'Does the ticket price change in January 2027?'}}.items()}
CEVAP = {k: tum(v) for k, v in {
    'evet': {'tr': 'Evet.', 'en': 'Yes.'},
    'hayir': {'tr': 'Hayır, aynı kalıyor.', 'en': 'No, it stays the same.'},
    'ucuz': {'tr': 'Yukarıda ücretini yazdığımız seçenekler içinde en ucuzu:', 'en': 'The cheapest of the options with a price listed above:'},
    'temassiz': {'tr': 'Evet, temassız banka kartı geçer.', 'en': 'Yes, contactless bank cards are accepted.'},
    'kredi': {'tr': 'Evet, bu otobüste kredi kartı geçer.', 'en': 'Yes, this bus accepts credit cards.'},
    'gecer': {'tr': 'Evet, metroda normal ücret ödersiniz.', 'en': 'Yes, on the metro you pay the normal fare.'},
    'ayri': {'tr': 'Aşağıdaki yolculukta geçmez; havalimanını da kapsayan bilet ya da ek ücret gerekir.', 'en': 'Not for the journey below; you need a ticket that covers the airport or a supplement.'},
    'sabit': {'tr': 'Evet, resmî sabit ücret var.', 'en': 'Yes, there is an official flat fare.'},
    'metre': {'tr': 'Hayır, ücreti taksimetre belirler.', 'en': 'No, the meter sets the fare.'},
    'sirket': {'tr': 'Ücret şirkete göre değişir.', 'en': 'The fare depends on the company.'}}.items()}
for h in D['havalimani']:  # veri alanları 11 dilde; 9 dil İngilizceden
    for x in (h, *h['secenek']):
        for k in ('sehir', 'ad', 'not', 'sure', 'fiyat', 'bilgi'):
            if x.get(k): x[k] = {l: iki(l, x[k]) for l in T}
IKON = {'tren': '🚆', 'metro': '🚇', 'otobus': '🚌', 'taksi': '🚕'}
STIL = """<style>
.hv-tab{overflow-x:auto;margin:0 0 8px}.hv-tab table{width:100%;border-collapse:collapse;font-size:15px}
.hv-tab th,.hv-tab td{text-align:start;vertical-align:top;padding:8px 0;padding-inline-end:10px;border-bottom:1px solid var(--line,rgba(127,127,127,.25))}
.hv{scroll-margin-top:120px}.arac.seo .hv h2{margin-top:0;padding-top:0;border:0}
.hv-s{padding:12px 0;border-top:1px solid var(--line,rgba(127,127,127,.25))}
.hv-s h3{margin:0 0 4px;font-size:17px}.hv-s p{margin:4px 0 0}
.hv-o{display:flex;flex-wrap:wrap;gap:2px 16px}.hv-o b{font-size:17px}
@media(max-width:560px){.hv-tab thead{display:none}.hv-tab tr{display:block;padding:10px 0;border-bottom:1px solid var(--line,rgba(127,127,127,.25))}.hv-tab td{display:block;border:0;padding:1px 0}.hv-tab td:first-child{font-weight:600}.hv-tab td[data-b]{display:flex;justify-content:space-between;gap:12px}.hv-tab td[data-b]>span{text-align:end}.hv-tab td[data-b]::before{content:attr(data-b);color:var(--muted,#666)}}
</style>"""
JS = """<script>(function(){
var s=document.getElementById("hv-sec"),k=[].slice.call(document.querySelectorAll(".hv")),q=[].slice.call(document.querySelectorAll(".hv-sss"));
function goster(v,kay){var x=v&&document.getElementById(v);k.forEach(function(d){d.hidden=!!x&&d!==x});
 q.forEach(function(d){d.hidden=d.getAttribute("data-hv")!==(x?v:"")});
 document.getElementById("hv-genel").hidden=!!x;s.value=x?v:"";if(x&&kay)x.scrollIntoView({block:"start"})}
s.onchange=function(){goster(s.value,true);try{history.replaceState(null,"",s.value?"#"+s.value:location.pathname)}catch(e){}};
function hash(){var h=location.hash.slice(1);if(/^[a-z]{3}$/.test(h))goster(h,true)}
addEventListener("hashchange",hash);hash();
})();</script>"""

def fy(x): return re.sub(r'(?<=\d) (?=(€|£|TL|kr|CHF|dk)\b|€|£)', '\u00a0', e(x))  # tutar ile birimi aynı satırda kalır
def alan(u): return re.sub(r'^https?://(www\.)?', '', u).split('/')[0]
def sira(l):
    if l in D9: return sirala(l, D['havalimani'], lambda h: h['sehir'][l] + ' ' + h['ad'][l])
    abc = {c: i for i, c in enumerate('abcçdefgğhıijklmnoöpqrsştuüvwxyz')}
    return sorted(D['havalimani'], key=lambda h: ([abc.get(c, 99) for c in h['sehir'][l].replace('İ', 'i').lower()], h['ad'][l]))
def etiket(h, l):
    s, a = h['sehir'][l], h['ad'][l]
    if l == 'ru' and a.startswith('Аэропорт') and s[:-1] in a: s = a  # "Аэропорт Вены": şehir adı tamlayan hâlde zaten geçiyor
    return f"{a if s in a or a.startswith(s) else s + ' ' + a} ({h['kod']})"

def kart(h, l, t):
    g = ''
    for s in h['secenek']:
        kay = ' · '.join(f'<a href="{e(h["kaynak"][i])}" rel="noopener" target="_blank">{e(alan(h["kaynak"][i]))}</a>' for i in s['kaynak'])
        ust = ''.join(f'<span>{x}</span>' for x in ((f'<b>{fy(s["fiyat"][l])}</b>' if s['fiyat'][l] else ''), e(s['sure'][l])) if x)
        g += (f'<div class="hv-s"><h3><span aria-hidden="true">{IKON[s["tur"]]}</span> {e(s["ad"][l])}</h3>' + (f'<div class="hv-o">{ust}</div>' if ust else '')
              + f'<p>{e(s["bilgi"][l])}</p><p class="seo-kaynak">{t["kaynak"]}: {kay}</p></div>')
    n = f'<p>{e(h["not"][l])}</p>' if h['not'] else ''
    r = f'<p><a href="/{l}/ulke-{h["iso"].lower()}/{h["rehber"]}/">{e(t["rehber"].format(s=h["sehir"][l]))} →</a></p>' if h['rehber'] else ''
    return f'<section class="arac-kutu hv" id="{h["kod"].lower()}"><h2>{e(etiket(h, l))}</h2>{n}{g}{ortak(h, l)}{r}</section>'

def sorular(h, l, t):
    """Yalnız bu havalimanının soruları: hazır cevap başlığı + ilgili seçeneğin sayfadaki süre, fiyat ve bilgisi."""
    def satir(s):
        o = ' · '.join(x for x in (e(s['sure'][l]), fy(s['fiyat'][l])) if x)
        return f'<br><b>{e(s["ad"][l])}</b>' + (f' · {o}' if o else '') + f'<br>{e(s["bilgi"][l])}'
    x = []
    for q in h['sss']:
        sec = [h['secenek'][i] for i in q['secenek']]
        x.append((SORU[q['soru']][l], e(CEVAP[q['cevap']][l]) + ''.join(map(satir, sec)), [h['kaynak'][i] for i in sorted({i for s in sec for i in s['kaynak']})]))
    return f'<div class="hv-sss" data-hv="{h["kod"].lower()}" hidden>' + sss_html(f'{t["sssb"]}: {etiket(h, l)}', x, t['kaynak']) + '</div>'

def govde(l):
    t = T[l]; hs = sira(l)
    sec = (f'<div class="arac-kutu"><label for="hv-sec">{t["sec"]}</label><select id="hv-sec" style="width:100%"><option value="">{t["hepsi"]}</option>'
           + ''.join(f'<option value="{h["kod"].lower()}">{e(etiket(h, l))}</option>' for h in hs) + '</select></div>')
    def sat(h):
        s = h['secenek'][h['ozet']]
        return (f'<tr><td><a href="#{h["kod"].lower()}">{e(etiket(h, l))}</a></td><td>{e(s["ad"][l])}</td><td data-b="{e(t["th"][2])}"><span>{e(s["sure"][l]) or t["yok"]}</span></td><td data-b="{e(t["th"][3])}"><span>{fy(s["fiyat"][l])}</span></td></tr>')
    tab = (f'<div id="hv-genel"><h2>{t["tablo"]}</h2><div class="hv-tab"><table><thead><tr>' + ''.join(f'<th>{x}</th>' for x in t['th']) + '</tr></thead><tbody>'
           + ''.join(map(sat, hs)) + f'</tbody></table></div><p class="not">{t["tnot"]}</p></div>')
    return (CSS + STIL + f'<p class="seo-lede">{t["lede"]}</p>' + sec + tab + ''.join(kart(h, l, t) for h in hs)
            + f'<p class="not">{t["not_"]}</p>' + '<div class="hv-sss" data-hv="">' + sss_html(t['sssb'], t['sss'], t['kaynak']) + '</div>'
            + ''.join(sorular(h, l, t) for h in hs) + f'<p class="seo-not">{t["kontrol"]}: {KONTROL[l]}</p>' + JS)

for h in D['havalimani']:  # bağlantı verilen şehir rehberi gerçekten var mı, her seçeneğin kaynağı var mı
    assert not h['rehber'] or os.path.isdir(f'{R}/tr/ulke-{h["iso"].lower()}/{h["rehber"]}'), h['kod']
    assert h['sss'] and all(q['soru'] in SORU and q['cevap'] in CEVAP and q['secenek'] for q in h['sss']), h['kod']
    # Ocak temizliğinde eski fiyat silinince "zam" sorusu da silinir; unutulursa üreteç durur
    assert all(any('2027' in h['secenek'][i][a]['tr'] for i in q['secenek'] for a in ('fiyat', 'bilgi')) for q in h['sss'] if q['soru'] == 'zam'), h['kod']
    assert all(s['kaynak'] for s in h['secenek']) and set(range(len(h['kaynak']))) == {i for s in h['secenek'] for i in s['kaynak']}, h['kod']
for l in T:
    sayfa(R, l, SLUG, T[l], govde(l), [faq_ld(T[l]['sss'])])
sitemap(R, SLUG)
print('11 dil', SLUG, len(D['havalimani']), 'havalimanı + sitemap')
