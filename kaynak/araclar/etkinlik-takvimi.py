#!/usr/bin/env python3
"""/<11 dil>/world-events/: dünya etkinlik takvimi (22.12.2026; ilk dönem Ocak–Mart 2027).
Veri: kaynak/araclar/etkinlik-takvimi.json. Her satırın resmî kaynağı (düzenleyen, resmî turizm kurumu, belediye ya da devlet) ve
okuma tarihi vardır; kaynağı 2027 tarihini yazmayan etkinlik eklenmez. Biten etkinliği sayfa tarayıcı tarihine göre gizler.
Yeni dönem: JSON'a satır ekle, T içindeki dönem metinlerini güncelle, betiği yeniden koş. Kullanım: python3 kaynak/araclar/etkinlik-takvimi.py <depo>"""
import datetime, html, json, os, sys
KLASOR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, KLASOR)
from ortak import sayfa, sitemap, faq_ld, sss_html, tum, iki, araliklar, aylar, REKLAM, KAYNAK_AD, D9, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'world-events'
V = json.load(open(f'{KLASOR}/etkinlik-takvimi.json', encoding='utf-8'))
AY = {'tr': ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
      'en': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']}
BOLGE = {'avrupa': ('Avrupa', 'Europe'), 'asya': ('Asya ve Orta Doğu', 'Asia and the Middle East'), 'amerika': ('Amerika', 'Americas'),
         'afrika': ('Afrika', 'Africa'), 'okyanusya': ('Avustralya ve Pasifik', 'Oceania')}
T = {
'tr': dict(baslik='Dünya etkinlik takvimi: Ocak–Mart 2027', title='Ocak–Mart 2027 Dünya Etkinlik Takvimi: Karnaval, Festival | VeroTrip',
  desc='Venedik, Rio ve Nice karnavalları, Sapporo Kar Festivali, Avustralya Açık, Fallas ve daha fazlası: Ocak–Mart 2027 tarihleri, her biri resmî kaynağıyla.',
  ana='Ana sayfa', lede='Gezi tarihlerini girin, o günlerde dünyada hangi karnaval, festival ve spor etkinliği olduğunu görün. Her tarih, düzenleyenin ya da resmî turizm kurumunun sayfasından okundu; kaynağı satırın altında.',
  gidis='Gidiş', donus='Dönüş', bolge='Bölge', hepsi='Tüm bölgeler', temizle='Süzmeyi temizle', say='{n} etkinlik', bos='Bu tarih ve bölgede listemizde etkinlik yok.',
  ters='Dönüş tarihi gidişten önce olamaz.', kaynak='Resmî kaynak', ulke='Ülke rehberi', kontrol='son kontrol', tatil='Yolculuğunuzu etkileyebilecek tatiller',
  tatilGiris='Bu günlerde ulaşım ve oteller dolabilir, resmî daireler ve bazı dükkânlar kapanabilir.', uyariB='Yola çıkmadan önce',
  uyari='Tarih ve program değişebilir: bilet ve otel almadan önce resmî kaynağa bakın. Gideceğiniz ülkenin vize ve güvenlik bilgisini ülke rehberinden kontrol edin.',
  sssb='Sık sorulanlar', sss=[
   ('2027 karnavalları ne zaman?', 'Venedik Karnavalı 23 Ocak–9 Şubat, Rio’daki ana geçitler 7–9 Şubat, Nice Karnavalı 9–28 Şubat, Köln’de Rosenmontag 8 Şubat, Basel Karnavalı 15–17 Şubat 2027.', ['https://www.carnevale.venezia.it/en/', 'https://liesa.org.br/', 'https://www.basel.com/en/carnival-in-basel/dates-carnival-basel']),
   ('Çin Yeni Yılı 2027’de hangi gün?', '6 Şubat 2027 Cumartesi. Çin’de resmî tatil 5–13 Şubat, Vietnam’da 4–10 Şubat arasında.', ['https://www.news.cn/politics/20261105/f90cd6ad4df94ab4833b141e52ccfc13/c.html']),
   ('Listede neden bazı ünlü etkinlikler yok?', 'Yalnız 2027 tarihini resmî kaynağında gördüğümüz etkinlikleri yazıyoruz. Tarihi açıklanmamış ya da kaynakları çelişen etkinlikleri tahminle doldurmuyoruz.')]),
'en': dict(baslik='World events calendar: January–March 2027', title='World Events January–March 2027: Carnivals, Festivals | VeroTrip',
  desc='Venice, Rio and Nice carnivals, Sapporo Snow Festival, Australian Open, Fallas and more: January–March 2027 dates, each with its official source.',
  ana='Home', lede='Enter your travel dates to see which carnivals, festivals and sports events take place around the world on those days. Every date was read on the organiser’s or official tourism body’s page, linked under each entry.',
  gidis='From', donus='To', bolge='Region', hepsi='All regions', temizle='Clear filters', say='{n} events', bos='We have no events listed for these dates and region.',
  ters='The return date cannot be before the departure date.', kaynak='Official source', ulke='Country guide', kontrol='last checked', tatil='Holidays that may affect your trip',
  tatilGiris='Transport and hotels can fill up on these days, and public offices and some shops may close.', uyariB='Before you go',
  uyari='Dates and programmes can change: check the official source before you buy tickets or book a hotel. See the country guide for visa and safety information.',
  sssb='Frequently asked questions', sss=[
   ('When are the 2027 carnivals?', 'Venice Carnival runs 23 January–9 February, the main Rio parades are on 7–9 February, Nice Carnival is 9–28 February, Rosenmontag in Cologne is 8 February and Basel Carnival is 15–17 February 2027.', ['https://www.carnevale.venezia.it/en/', 'https://liesa.org.br/', 'https://www.basel.com/en/carnival-in-basel/dates-carnival-basel']),
   ('When is Chinese New Year in 2027?', 'Saturday 6 February 2027. The public holiday runs 5–13 February in China and 4–10 February in Vietnam.', ['https://www.news.cn/politics/20261105/f90cd6ad4df94ab4833b141e52ccfc13/c.html']),
   ('Why are some famous events missing?', 'We only list events whose 2027 dates we found on an official source. If a date has not been announced or sources disagree, we do not fill the gap with a guess.')]),
}
T = tum(T)
HEP = V['etkinlik'] + V['tatil']
for x in HEP:  # veri alanları 11 dilde; 9 dil İngilizceden
    for k in ('ad', 'yer', 'not'):
        if x.get(k): x[k] = {l: iki(l, x[k]) for l in T}
ARA = araliklar([(x['s'], x['e']) for x in HEP]); AYB = aylar([x['s'][:7] for x in HEP])
gun = datetime.date.fromisoformat

def tarih(s, e, l):
    if l in D9: return ARA[l][f'{s}|{e}']
    a, b, m = gun(s), gun(e), AY[l]
    if a == b: return f'{a.day} {m[a.month-1]} {a.year}'
    if (a.year, a.month) == (b.year, b.month): return f'{a.day}–{b.day} {m[a.month-1]} {a.year}'
    return f'{a.day} {m[a.month-1]} – {b.day} {m[b.month-1]} {b.year}'

# Ortak bağlantıları (22.12.2026): etkinliğin şehrinde tur (GetYourGuide konum sayfası; g alanı, düz ad araması başka ülkedeki adaş şehri getirebiliyor) ve listenin altında otel (Expedia); hepsi "Reklam" etiketli.
EXP = next((o['url'] for o in json.load(open(f'{R}/kaynak/rehber/ortaklar.json', encoding='utf-8'))['ortaklar'] if o['id'] == 'expedia' and o['aktif']), '')
REK = {'tr': ('Reklam', 'Bu şehirde turlar', 'Etkinlik günlerinde oteller erken dolar: fiyatları karşılaştırın (Expedia)', 'Reklam bağlantılarından satın alırsanız komisyon kazanırız; ödediğiniz fiyat değişmez.'),
       'en': ('Advertisement', 'Tours in this city', 'Hotels fill up early on event days: compare prices (Expedia)', 'If you buy through the advertising links we earn a commission; your price does not change.')}
REK.update({l: (REKLAM[l], *iki(l, {'en': REK['en'][1:]})) for l in D9})

def otel(l):
    return f'<div class="arac-kutu we-r"><span class="vt-ad-tag">{REK[l][0]}</span><p><a href="{html.escape(EXP)}" target="_blank" rel="sponsored nofollow noopener">{REK[l][2]} ↗</a></p><p class="not">{REK[l][3]}</p></div>' if EXP else ''

def kart(x, l):
    t, e = T[l], html.escape
    iso = x.get('iso')
    rehber = f' · <a href="/{l}/ulke-{iso.lower()}/">{t["ulke"]}</a>' if iso and os.path.isdir(f'{R}/{l}/ulke-{iso.lower()}') else ''
    k = gun(x.get('kontrol', V['kontrol']))
    tur = (f'<p class="we-r"><span class="vt-ad-tag">{REK[l][0]}</span> <a href="https://www.getyourguide.com/{x["g"]}/?partner_id=JYHSFHC&amp;utm_medium=online_publisher&amp;cmp=events" target="_blank" rel="sponsored nofollow noopener">{REK[l][1]} (GetYourGuide) ↗</a></p>') if x.get('g') else ''
    yer = f'<span class="we-yer">{e(x["yer"][l])}</span>' if x.get('yer') else ''
    return (f'<li class="we-e" data-s="{x["s"]}" data-e="{x["e"]}"' + (f' data-b="{x["b"]}"' if x.get('b') else '') + f'><time datetime="{x["s"]}">{tarih(x["s"], x["e"], l)}</time>'
            f'<h3>{e(x["ad"][l])}</h3>{yer}<p>{e(x["not"][l])}</p>'
            f'<p class="not"><a href="{e(x["url"])}" rel="noopener" target="_blank">{t["kaynak"]}</a> ({t["kontrol"]} {k.day}.{k.month:02d}.{k.year}){rehber}</p>{tur}</li>')

CSS2 = """<style>
#arac-world-events{max-width:900px}
.we-l{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:12px}
#arac-world-events .we-r a{display:inline-block;min-height:24px;font-weight:600}.we-e .we-r{font-size:14px;margin:8px 0 0}
.we-e{padding:14px;border:1px solid var(--line,rgba(127,127,127,.25));border-radius:14px;min-width:0;overflow-wrap:break-word}
.we-e[hidden],.we-ay[hidden]{display:none}
.we-e time{font-weight:700;font-size:15px}
.we-e h3{margin:4px 0;font-size:18px;line-height:1.3}
.we-e p{margin:6px 0 0}
.we-yer{font-size:14px;color:var(--muted,#666)}
</style>"""
JS = r"""<script>(function(){
var U=__UI__,$=function(i){return document.getElementById(i)},L=[].slice.call(document.querySelectorAll("#we-liste .we-e")),H=[].slice.call(document.querySelectorAll("#we-tatil .we-e"));
var d=new Date(),B=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
function suz(){var g=$("we-g").value,r=$("we-d").value,b=$("we-b").value,ters=!!(g&&r&&r<g),n=0;
 function uy(x){var s=x.getAttribute("data-s"),e=x.getAttribute("data-e");return e>=B&&(!g||e>=g)&&(!r||s<=r)}
 if(!ters){L.forEach(function(x){var ok=uy(x)&&(!b||x.getAttribute("data-b")===b);x.hidden=!ok;if(ok)n++});H.forEach(function(x){x.hidden=!uy(x)});
  [].forEach.call(document.querySelectorAll(".we-ay"),function(a){a.hidden=!a.querySelector(".we-e:not([hidden])")})}
 $("we-say").textContent=ters?U.ters:n?U.say.replace("{n}",n):U.bos}
["we-g","we-d","we-b"].forEach(function(i){$(i).addEventListener("change",suz)});
$("we-t").onclick=function(){$("we-g").value=$("we-d").value=$("we-b").value="";suz()};suz();
})();</script>"""

def govde(l):
    t, i = T[l], 0 if l == 'tr' else 1
    ev = sorted(V['etkinlik'], key=lambda x: (x['s'], x['e'])); ta = sorted(V['tatil'], key=lambda x: (x['s'], x['e']))
    aylar = {}
    for x in ev: aylar.setdefault(x['s'][:7], []).append(x)
    say = t['say'].replace('{n}', str(len(ev)))
    arac = (f'<div class="arac-kutu"><div class="satir"><div><label for="we-g">{t["gidis"]}</label><input type="date" id="we-g"></div><div><label for="we-d">{t["donus"]}</label><input type="date" id="we-d"></div>'
            f'<div><label for="we-b">{t["bolge"]}</label><select id="we-b"><option value="">{t["hepsi"]}</option>' + ''.join(f'<option value="{k}">{v[0] if l == 'tr' else iki(l, {'en': v[1]})}</option>' for k, v in BOLGE.items()) +
            f'</select></div><button type="button" id="we-t">{t["temizle"]}</button></div><p id="we-say" aria-live="polite"><b>{say}</b></p></div>')
    liste = '<div id="we-liste">' + ''.join(f'<section class="we-ay"><h2>{AYB[l][a] if l in D9 else f'{AY[l][int(a[5:])-1]} {a[:4]}'}</h2><ul class="we-l">' + ''.join(kart(x, l) for x in xs) + '</ul></section>' for a, xs in aylar.items()) + '</div>'
    tatil = f'<section class="we-ay" id="we-tatil"><h2>{t["tatil"]}</h2><p>{t["tatilGiris"]}</p><ul class="we-l">' + ''.join(kart(x, l) for x in ta) + '</ul></section>'
    js = JS.replace('__UI__', json.dumps({k: t[k] for k in ('say', 'bos', 'ters')}, ensure_ascii=False))
    return CSS + CSS2 + f'<p class="seo-lede">{t["lede"]}</p>' + arac + liste + otel(l) + tatil + f'<h2>{t["uyariB"]}</h2><p>{t["uyari"]}</p>' + sss_html(t['sssb'], t['sss'], KAYNAK_AD[l]) + js

def denetle():
    for x in V['etkinlik'] + V['tatil']:
        assert gun(x['s']) <= gun(x['e']) and x['url'].startswith('https://') and x['ad']['tr'] and x['ad']['en'] and x['not']['tr'] and x['not']['en'], x['ad']
    for x in V['etkinlik']: assert x['b'] in BOLGE and x['yer']['tr'] and x['yer']['en'], x['ad']

denetle()
for l in T:
    olay = [{"@type": "Event", "name": x['ad'][l], "startDate": x['s'], "endDate": x['e'], "url": x['url'], "description": x['not'][l],
             "location": {"@type": "Place", "name": x['yer'][l], "address": {"@type": "PostalAddress", "addressCountry": x['iso']}}} for x in V['etkinlik']]
    sayfa(R, l, SLUG, T[l], govde(l), [faq_ld(T[l]['sss'])] + olay)
sitemap(R, SLUG)
print('11 dil', SLUG, len(V['etkinlik']), 'etkinlik', len(V['tatil']), 'tatil')
