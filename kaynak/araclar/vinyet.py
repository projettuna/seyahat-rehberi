#!/usr/bin/env python3
"""/<11 dil>/europe-vignettes/: otomobil için vinyet isteyen 9 Avrupa ülkesinin fiyatları (22.12.2026, trafik işi).
Neden: kaldırılan /<dil>/kara-yolu/<ülke>/ sayfaları Google'da "vignette" aramalarında gösterim alıyordu; yerine tek, resmî kaynaklı sayfa.
Veri: veri/araclar/vinyet.json. urun: [en çok gün, fiyat]; süre etiketi "N gün" değilse "etiket"te yazar. Fiyat değişince JSON'u ve "kontrol"ü güncelle.
Ayrıca tr/en eski kara-yolu/<ülke> yönlendirmelerini bu sayfanın ilgili bölümüne çevirir (vinyetli ülkeler).
Kullanım: python3 kaynak/araclar/vinyet.py <depo>  (dizin.js TUR listesinde 'europe-vignettes' olmalı)"""
import datetime, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, tum, iki, yerel, sirala, gun_n, sayi, kalip, D9, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'europe-vignettes'
D = json.load(open(f'{R}/veri/araclar/vinyet.json', encoding='utf-8'))
e = html.escape
AY = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split()
KD = datetime.date.fromisoformat(D['kontrol'])
AD, TAR = yerel([u['iso'] for u in D['ulkeler']], [D['kontrol']])
KONTROL = {**{l: TAR[l][D['kontrol']] for l in D9}, 'tr': f'{KD.day} {AY[KD.month - 1]} {KD.year}', 'en': f'{KD.day} {KD:%B} {KD.year}'}
ESKI = {'AT': ('avusturya', 'austria'), 'BG': ('bulgaristan', 'bulgaria'), 'HU': ('macaristan', 'hungary'), 'RO': ('romanya', 'romania'), 'SI': ('slovenya', 'slovenia')}
T = {
'tr': dict(baslik="Avrupa'da vinyet: ülke ülke fiyatlar", title="Avrupa Vinyet Fiyatları 2027: 9 Ülke, Nereden Alınır | VeroTrip",
  desc="Avusturya, İsviçre, Slovenya, Macaristan, Çekya, Slovakya, Bulgaristan, Romanya ve Moldova'da otomobil vinyeti kaç para, kaç gün geçerli, resmî satış sayfası hangisi?",
  ana="Ana sayfa", lede="Avrupa'da dokuz ülke otomobille otoyola çıkmak için vinyet ister. Vinyet, belli bir süre için ödenen yol ücretidir. Fiyatlar 3,5 tona kadar otomobil içindir ve çoğu resmî satış sayfasından alındı. Vinyeti resmî sayfadan alırsanız aracı ücreti ödemezsiniz.",
  hes="Kaç gün kullanacaksınız?", hesn="Ülkedeki ilk ve son otoyol gününüz dahil gün sayısını yazın. Tabloda o süreyi kapsayan en ucuz tek vinyet görünür.", tablo="Fiyat tablosu",
  th=("Ülke", "En kısa vinyet", "Yıllık", "Size uygun olan"), al="Resmî satış sayfası", rehber="{u} rehberi", kaynak="Kaynak", kontrol="Son kontrol", yil="1 yıl", yok="Tek vinyet yetmez", aralik="1 ile {n} arasında bir tam sayı yazın.", yilyok="Yok",
  not_="Fiyatlar 3,5 tona kadar otomobil içindir. Motosiklet, minibüs ve römork için ülkenin resmî sayfasına bakın. Bazı tünel ve geçitlerde vinyetten ayrı ücret alınır.",
  sssb="Sık sorulanlar", sss=[
   ("Hangi Avrupa ülkelerinde otomobil için vinyet gerekir?", "Avusturya, Bulgaristan, Çekya, İsviçre, Macaristan, Moldova, Romanya, Slovakya ve Slovenya. Moldova'da yalnız yurt dışında kayıtlı araçlar öder.", []),
   ("Almanya, İtalya ve Hırvatistan'da vinyet var mı?", "Hayır. Almanya'da otoyol ücreti yalnız 3,5 tonun üstündeki yük araçları içindir. İtalya ve Hırvatistan'da gittiğiniz yola göre gişede ödersiniz.",
    ["https://www.balm.bund.de/EN/Service/FAQs/FaqsAboutHgvTolls/faqsabouthgvtolls_node.html", "https://www.autostrade.it/en/servizi-al-cliente/pedaggio/come-si-calcola-il-pedaggio", "https://www.hac.hr/en/toll/toll-rates/a3"]),
   ("2027'de neler değişiyor?", "Avusturya'da fiyatlar 1 Ocak 2027'de yaklaşık yüzde 2 artıyor ve cam etiketi tamamen kalkıyor. Macaristan'da yeni fiyatlar aynı gün başlıyor. İsviçre'de ücret 40 CHF olarak kalıyor. Belçika'nın Flaman bölgesi 1 Mayıs 2027'den itibaren dijital yol vinyeti planlıyor; kararname henüz onaylanmadığı için kesin değil.",
    ["https://blog.asfinag.at/auf-der-autobahn/digitale-vignette/", "https://nemzetiutdij.hu/en/e-vignette/tolls/e-vignette-rates", "https://www.ch.ch/en/vehicles-and-traffic/cars-and-other-vehicles/motorway-vignette/", "https://www.vlaanderen.be/vlaamse-belastingdienst/wegenvignet-vanaf-1-mei-2027"]),
   ("Avusturya vinyetini internetten bugün alıp bugün yola çıkabilir miyim?", "1 ve 10 günlük vinyetle evet. 2 aylık ve yıllık vinyet internetten alındığında en erken 18. gün başlar. Satış noktasından alınan vinyette bu bekleme yok.", ["https://blog.asfinag.at/auf-der-autobahn/digitale-vignette/"])]),
'en': dict(baslik="Vignettes in Europe: prices by country", title="Europe Vignette Prices 2027: 9 Countries, Where to Buy | VeroTrip",
  desc="How much is a car vignette in Austria, Switzerland, Slovenia, Hungary, Czechia, Slovakia, Bulgaria, Romania and Moldova, how long is it valid and which site is official?",
  ana="Home", lede="Nine European countries require a vignette to drive a car on their motorways. A vignette is a road charge you pay for a set period. Prices are for cars up to 3.5 tonnes, and most come from the official sales pages. If you buy on the official site, you pay no agent fee.",
  hes="How many days will you use it?", hesn="Count the days from your first to your last motorway day in the country. The table shows the cheapest single vignette that covers them.", tablo="Price table",
  th=("Country", "Shortest vignette", "Annual", "Best for your trip"), al="Official sales page", rehber="{u} guide", kaynak="Source", kontrol="Last checked", yil="1 year", yok="One vignette is not enough", aralik="Enter a whole number from 1 to {n}.", yilyok="None",
  not_="Prices are for cars up to 3.5 tonnes. For motorcycles, vans and trailers, check the country's official page. Some tunnels and passes charge a separate toll on top of the vignette.",
  sssb="Frequently asked questions", sss=[
   ("Which European countries require a vignette for cars?", "Austria, Bulgaria, Czechia, Hungary, Moldova, Romania, Slovakia, Slovenia and Switzerland. In Moldova only cars registered abroad pay.", []),
   ("Do Germany, Italy and Croatia have a vignette?", "No. In Germany the motorway toll applies only to goods vehicles above 3.5 tonnes. In Italy and Croatia you pay at the toll gate for the distance you drive.",
    ["https://www.balm.bund.de/EN/Service/FAQs/FaqsAboutHgvTolls/faqsabouthgvtolls_node.html", "https://www.autostrade.it/en/servizi-al-cliente/pedaggio/come-si-calcola-il-pedaggio", "https://www.hac.hr/en/toll/toll-rates/a3"]),
   ("What changes in 2027?", "Austrian prices go up by about 2% on 1 January 2027 and the windscreen sticker disappears. New Hungarian prices start on the same day. The Swiss price stays at CHF 40. Flanders in Belgium plans a digital road vignette from 1 May 2027; the decree has not been approved yet, so it is not certain.",
    ["https://blog.asfinag.at/auf-der-autobahn/digitale-vignette/", "https://nemzetiutdij.hu/en/e-vignette/tolls/e-vignette-rates", "https://www.ch.ch/en/vehicles-and-traffic/cars-and-other-vehicles/motorway-vignette/", "https://www.vlaanderen.be/vlaamse-belastingdienst/wegenvignet-vanaf-1-mei-2027"]),
   ("Can I buy an Austrian vignette online and drive on the same day?", "Yes, with a 1-day or 10-day vignette. A 2-month or annual vignette bought online starts on the 18th day at the earliest. There is no waiting period at a sales point.", ["https://blog.asfinag.at/auf-der-autobahn/digitale-vignette/"])]),
}
T = tum(T)
for u in D["ulkeler"]: u["ad"].update({l: AD[l][u["iso"]] for l in D9})
STIL = """<style>
#vn-gun[aria-invalid=true]{border-color:var(--danger,#b3261e)}
.vn-tab{overflow-x:auto;margin:0 0 8px}.vn-tab table{width:100%;border-collapse:collapse;font-size:15px}
.vn-tab th,.vn-tab td{text-align:start;vertical-align:top;padding:8px 0;padding-inline-end:10px;border-bottom:1px solid var(--line,rgba(127,127,127,.25))}
.vn{scroll-margin-top:120px}.arac.seo .vn h2{margin-top:0;padding-top:0;border:0}.vn table{border-collapse:collapse;margin:0 0 10px}.vn td{padding:4px 0;padding-inline-end:24px}
@media(max-width:560px){.vn-tab thead{display:none}.vn-tab tr{display:block;padding:10px 0;border-bottom:1px solid var(--line,rgba(127,127,127,.25))}.vn-tab td{display:flex;justify-content:space-between;gap:12px;border:0;padding:2px 0}.vn-tab td:first-child{font-weight:600}.vn-tab td[data-b]::before{content:attr(data-b);color:var(--muted,#666)}}
</style>"""

def para(x, b, l):
    if l in D9: return kalip(l, b).replace('{x}', sayi(l, x, 0 if x == int(x) else 2))
    n = f'{x:,.2f}' if x != int(x) else f'{int(x):,}'
    if l == 'tr': n = n.replace(',', '#').replace('.', ',').replace('#', '.')
    return f'{b}{n}' if b == '€' and l == 'en' else f'{b}\u00a0{n}' if l == 'en' else f'{n}\u00a0{b}'

def sure(u, g, l):
    ek = u.get('etiket', {}).get(str(g))
    return iki(l, ek) if ek else T[l]['yil'] if g == 365 else gun_n(l, g)

def govde(l):
    t = T[l]; abc = {c: i for i, c in enumerate('abcçdefgğhıijklmnoöpqrsştuüvwxyz')}
    us = sorted(D['ulkeler'], key=lambda u: [abc.get(c, 99) for c in u['ad'][l].replace('İ', 'i').lower()]) if l not in D9 else sirala(l, D['ulkeler'], lambda u: u['ad'][l])
    ur = lambda u, x: f'{para(x[1], u["birim"], l)} ({sure(u, x[0], l)})'
    def sat(u):
        y = [x for x in u['urun'] if x[0] == 365]; k = u['iso'].lower()
        return (f'<tr><td><a href="#{k}">{e(u["ad"][l])}</a></td><td data-b="{t["th"][1]}">{ur(u, u["urun"][0])}</td><td data-b="{t["th"][2]}">{para(y[0][1], u["birim"], l) if y else t["yilyok"]}</td>'
                f'<td data-b="{t["th"][3]}" data-u="{k}">{ur(u, next(x for x in u["urun"] if x[0] >= 7))}</td></tr>')
    def kart(u):
        k = u['iso'].lower()
        kay = ' · '.join(f'<a href="{e(x)}" rel="noopener" target="_blank">{e(re.sub(r"^https?://(www[.])?", "", x).split("/")[0])}</a>' for x in dict.fromkeys(u['kaynak']))
        return (f'<section class="arac-kutu vn" id="{k}"><h2>{e(u["ad"][l])}</h2><p class="not">{e(iki(l, u["tarife"]))}</p><table>'
                + ''.join(f'<tr><td>{sure(u, g, l)}</td><td><b>{para(f, u["birim"], l)}</b></td></tr>' for g, f in u['urun']) + f'</table><p>{e(iki(l, u["not"]))}</p>'
                f'<p><a href="{e(u["al"])}" rel="noopener" target="_blank">{t["al"]} →</a> · <a href="/{l}/ulke-{k}/">{e(t["rehber"].format(u=u["ad"][l]))} →</a></p><p class="seo-kaynak">{t["kaynak"]}: {kay}</p></section>')
    veri = {u['iso'].lower(): [[g, ur(u, [g, f]), f] for g, f in u['urun']] for u in us}
    js = ('<script>(function(){var V=' + json.dumps(veri, ensure_ascii=False, separators=(',', ':')) + ',i=document.getElementById("vn-gun"),Y=' + json.dumps(t['yok'], ensure_ascii=False) + ';'
          'function c(){var v=i.value.trim(),n=+v,k=(i.validity&&i.validity.badInput)||(v!==""&&(n%1!==0||n<1||n>365)),h=document.getElementById("vn-hata");h.hidden=!k;i.setAttribute("aria-invalid",k?"true":"false");if(!v)n=7;[]'
          '.forEach.call(document.querySelectorAll("[data-u]"),function(d){'
          'var u=V[d.getAttribute("data-u")].filter(function(x){return x[0]>=n}).sort(function(a,b){return a[2]-b[2]})[0];d.textContent=k?"–":u?u[1]:Y})}i.oninput=c;c()})();</script>')
    return (CSS + STIL + f'<p class="seo-lede">{e(t["lede"])}</p><div class="arac-kutu"><label for="vn-gun">{t["hes"]}</label><input id="vn-gun" type="number" inputmode="numeric" min="1" max="365" value="7"><p class="kotu" id="vn-hata" role="alert" hidden>{e(t["aralik"].replace("{n}", "365"))}</p><p class="not">{t["hesn"]}</p></div>'
            f'<h2>{t["tablo"]}</h2><div class="vn-tab"><table><thead><tr>' + ''.join(f'<th>{x}</th>' for x in t['th']) + '</tr></thead><tbody>' + ''.join(map(sat, us)) + '</tbody></table></div>'
            f'<p class="not">{t["not_"]}</p>' + ''.join(map(kart, us)) + sss_html(t['sssb'], t['sss'], t['kaynak']) + f'<p class="seo-not">{t["kontrol"]}: {KONTROL[l]}</p>' + js)

for l in T:
    for u in D['ulkeler']:
        assert os.path.isdir(f'{R}/{l}/ulke-{u["iso"].lower()}') and u['kaynak'], u['iso']
    sayfa(R, l, SLUG, T[l], govde(l), [faq_ld(T[l]['sss'])])
    for iso, ad in ESKI.items() if l not in D9 else ():
        p = f'{R}/{l}/kara-yolu/{ad[l == "en"]}/index.html'
        if os.path.exists(p):
            h = f'/{l}/{SLUG}/'; s = open(p, encoding='utf-8').read(); s = s.replace(f'/{l}/ulke-{iso.lower()}/', h)
            open(p, 'w', encoding='utf-8').write(s)
sitemap(R, SLUG)
print('11 dil', SLUG, len(D['ulkeler']), 'ülke + sitemap')
