#!/usr/bin/env python3
"""/<11 dil>/city-pass-calculator/: Paris Museum Pass ve Roma Pass değer mi? (AR-GE 22.12.2026, fikir 6)
Fiyatlar 22.12.2026'da resmî sayfalardan okundu; değişince P, Y ve KONTROL güncellenir. Yalnız resmî sayfasında hem kart hem giriş fiyatı okunabilen kart eklenir
(I amsterdam City Card: resmî sayfada yalnız 24 saat fiyatı vardı, bu yüzden yok).
Kullanım: python3 kaynak/araclar/sehir-karti.py <depo>  (dizin.js TUR listesinde 'city-pass-calculator' olmalı)"""
import html, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, tum, cev, iki, sayi, kalip, REKLAM, D9, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'; SLUG = 'city-pass-calculator'; e = html.escape
PMP = 'https://parismuseumpass.fr/en/pass'; ROMA = 'https://www.turismoroma.it/it/accoglienza/roma-pass-la-card-ufficiale-di-roma'
ATAC = 'https://www.atac.roma.it/en/frequently-asked-questions/sono-un-turista-che-biglietto-scelgo'; LOUVRE = 'https://www.louvre.fr/en/visit'; ARC = 'https://www.paris-arc-de-triomphe.fr/en/visit/practical-information'; COL = 'https://colosseo.it/biglietti/colosseo-foro-romano-palatino/'
P = [(2, 85), (4, 105), (6, 125)]
# ad tr, ad en, fiyat, AEA'da oturan fiyatı, ekim-mart fiyatı, başta seçili
Y = [('Louvre', 'Louvre', 32, 22, None, 1), ('Versay Sarayı ve Trianon', 'Palace of Versailles and Trianon', 25, None, None, 1), ('Sainte-Chapelle', 'Sainte-Chapelle', 22, None, None, 1), ('Zafer Takı terası', 'Arc de Triomphe rooftop', 22, None, 18, 0),
     ('Hôtel de la Marine', 'Hôtel de la Marine', 17, None, None, 0), ('Ordu Müzesi ve Napolyon\'un mezarı', 'Army Museum and Napoleon\'s Tomb', 17, None, None, 0), ('Orsay Müzesi', 'Musée d\'Orsay', 16, None, None, 1), ('Picasso Müzesi', 'Picasso Museum', 16, None, None, 0),
     ('Notre-Dame kuleleri', 'Notre-Dame towers', 16, None, None, 0), ('Rodin Müzesi', 'Rodin Museum', 15, None, None, 0)]
T = {
'tr': dict(baslik='Şehir kartı değer mi? Paris Museum Pass ve Roma Pass', title='Paris Museum Pass Değer mi? Kart Hesaplayıcı | VeroTrip', ana='Ana sayfa',
  desc='Gezeceğiniz yerleri işaretleyin, Paris Museum Pass mı tek tek bilet mi ucuz görün. Roma Pass için 48 ve 72 saatlik hesap da var. Fiyatlar resmî sayfalardan.',
  lede='Şehir kartı ancak yeterince yer gezerseniz para kazandırır. Paris\'te gezeceğiniz yerleri işaretleyin, tek tek biletle kartın fiyatını yan yana görün.',
  ph='Paris Museum Pass hesabı', aea='Avrupa Ekonomik Alanı\'nda oturuyorum (Louvre 22 €)', kis='Ekim–mart arasında gidiyorum (Zafer Takı 18 €)', top='Tek tek bilet toplamı', kart='{n} günlük kart', kar='{x} € kazandırır', zar='{x} € daha pahalı', esit='Aynı fiyat', bos='Karşılaştırma için en az bir yer işaretleyin.', saat='{n} saat',
  pn='18 yaşından küçükler ve 26 yaşından küçük AB vatandaşları bu yerlerin çoğuna zaten ücretsiz girer; onlara kart almayın. Bazı yerlerde kartla da saat ayırtmanız gerekir. Kartın süresi ilk girişle başlar.',
  rh='Roma Pass hesabı', rl=['Kart bir ya da iki yere ücretsiz giriş ve toplu taşıma verir. Hesabı taşımayı çıkararak yapmak en kolayı:'], rt=('Kart', 'Kart fiyatı', 'Aynı süre toplu taşıma', 'Girişlerin değmesi gereken tutar'), rr=[('48 saat', '38 €', '15 €', '23 € (1 giriş)'), ('72 saat', '62,90 €', '22 €', '40,90 € (2 giriş)')],
  rs='Kolezyum bileti 18 €. Yalnız Kolezyum\'u gezecek ve toplu taşımayı bol kullanacaksanız 48 saatlik kart, ayrı ayrı almaktan 5 € pahalıya gelir. Yürüyerek geziyorsanız fark daha da büyür. Kart, giriş ücreti yüksek müzelerde ve indirimli başka girişleri kullanırsanız anlam kazanır.',
  al='Resmî sayfa', rk='Reklam', ra='Paris Museum Pass\'i GetYourGuide\'da görün', rn='Bu bağlantıdan satın alırsanız komisyon kazanırız; ödediğiniz fiyat değişmez.', dig='Şehir rehberleri', sb='Sık sorulanlar', kay='Kaynak', kon='Fiyatların kontrol tarihi: 22 Aralık 2026. Müzeler fiyatlarını yılbaşında değiştirebilir; almadan önce resmî sayfaya bakın.',
  sss=[('Paris Museum Pass kaç müzede para kazandırır?', '2 günlük kart 85 €. Louvre, Versay, Sainte-Chapelle ve Orsay\'ı gezen, Avrupa dışında oturan biri tek tek 95 € öder; kart 10 € kazandırır. Yalnız üç yer gezecekseniz tek tek bilet genelde daha ucuzdur.', [PMP]),
       ('Eyfel Kulesi karta dahil mi?', 'Resmî kart sayfasının öne çıkardığı yerler arasında Eyfel Kulesi yok. Kule biletini kendi resmî sitesinden ayrıca alın.', [PMP]),
       ('Roma Pass Kolezyum için değer mi?', 'Tek başına hayır. 48 saatlik kart 38 €; 48 saatlik toplu taşıma bileti 15 € ve Kolezyum bileti 18 €, yani ikisi 33 €.', [ROMA, COL])]),
'en': dict(baslik='Is a city pass worth it? Paris Museum Pass and Roma Pass', title='Is the Paris Museum Pass Worth It? Calculator | VeroTrip', ana='Home',
  desc='Tick the sights you plan to visit and see whether the Paris Museum Pass or single tickets cost less. Includes the Roma Pass maths. Prices from official pages.',
  lede='A city pass only saves money if you visit enough places. Tick the Paris sights you plan to see and compare single tickets with the pass.',
  ph='Paris Museum Pass calculator', aea='I live in the European Economic Area (Louvre €22)', kis='I\'m visiting from October to March (Arc de Triomphe €18)', top='Single tickets in total', kart='{n}-day pass', kar='saves you €{x}', zar='costs €{x} more', esit='Same price', bos='Tick at least one place to compare.', saat='{n} hours',
  pn='Under-18s and EU nationals under 26 already get into most of these places free, so don\'t buy them a pass. Some places need a time slot even with the pass. The pass starts at your first visit.',
  rh='Roma Pass: the maths', rl=['The pass gives free entry to one or two places plus public transport. The easiest way to judge it is to take the transport out first:'], rt=('Pass', 'Pass price', 'Transport ticket for the same time', 'Your free entries must be worth'), rr=[('48 hours', '€38', '€15', '€23 (1 entry)'), ('72 hours', '€62.90', '€22', '€40.90 (2 entries)')],
  rs='A Colosseum ticket costs €18. If the Colosseum is your only paid sight and you use a lot of public transport, the 48-hour pass costs €5 more than buying separately. If you mostly walk, the gap is bigger. The pass makes sense for museums with a high entry price, or if you use its discounts on further visits.',
  al='Official page', rk='Ad', ra='See the Paris Museum Pass on GetYourGuide', rn='If you buy through this link we earn a commission; your price does not change.', dig='City guides', sb='Frequently asked questions', kay='Source', kon='Prices checked on 22 December 2026. Museums may change their prices at New Year, so check the official page before you buy.',
  sss=[('How many museums make the Paris Museum Pass worth it?', 'The 2-day pass costs €85. A visitor from outside Europe who sees the Louvre, Versailles, Sainte-Chapelle and the Musée d\'Orsay pays €95 in single tickets, so the pass saves €10. For three places or fewer, single tickets are usually cheaper.', [PMP]),
       ('Is the Eiffel Tower included?', 'The Eiffel Tower is not among the sights highlighted on the official pass page. Buy that ticket separately on the tower\'s own site.', [PMP]),
       ('Is the Roma Pass worth it for the Colosseum?', 'Not on its own. The 48-hour pass costs €38, while a 48-hour transport ticket (€15) and a Colosseum ticket (€18) come to €33.', [ROMA, COL])])}
assert sum(y[2] for y in Y if y[5]) == 95
T = tum(T)
for l in D9: T[l]['rk'] = REKLAM[l]
STIL = '''<style>.ck label{display:flex;gap:10px;align-items:center;min-height:40px;font-weight:400;margin:0}.ck label span{flex:1;min-width:0}.ck input{width:20px;height:20px;flex:none;margin:0}.ck .ek{border-top:1px solid var(--line,rgba(127,127,127,.25));margin-top:8px;padding-top:8px}
.ck-s{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));margin:14px 0}.ck-s div{border:1px solid var(--line,rgba(127,127,127,.3));border-radius:14px;padding:12px}.ck-s b{display:block;font-size:1.3em}.ck-s .iyi{border:2px solid #1a8f5a}
.ck-t{overflow-x:auto}.ck-t table{border-collapse:collapse;width:100%}.ck-t th,.ck-t td{text-align:start;padding:8px 0;padding-inline-end:12px;border-bottom:1px solid var(--line,rgba(127,127,127,.25));font-weight:400;vertical-align:top}.ck-t th{color:var(--muted,#666)}</style>'''
def link(u, l): return f'<a href="{e(u)}" rel="noopener" target="_blank">{e(l)}</a>'
def govde(l):
    t = T[l]; KP = '{x} €' if l == 'tr' else kalip(l, '€'); f = lambda x: KP.replace('{x}', str(x))
    sec = ''.join(f'<label><input type="checkbox" data-y="{i}"{" checked" if y[5] else ""}><span>{e(y[0] if l == 'tr' else cev(l, y[1]))}</span><b data-f="{i}">{f(y[2])}</b></label>' for i, y in enumerate(Y))
    js = '<script>(function(){var Y=' + json.dumps([[y[2], y[3], y[4]] for y in Y]) + ',P=' + json.dumps(P) + ',KP=' + json.dumps(KP, ensure_ascii=False) + ',K=' + json.dumps([t['kar'], t['zar'], t['esit']], ensure_ascii=False) + ''';
function q(s){return document.querySelector(s)}function m(x){return KP.replace("{x}",x)}
function hep(){return[].slice.call(document.querySelectorAll(".ck input"))}
function c(){var s=0,v=0,a=q("#ck-aea").checked,k=q("#ck-kis").checked,b=-1,en=0;Y.forEach(function(y,i){var f=a&&y[1]?y[1]:k&&y[2]?y[2]:y[0];q('[data-f="'+i+'"]').textContent=m(f);if(q('[data-y="'+i+'"]').checked){s+=f;v++}});
try{sessionStorage.setItem("vt-ck",hep().map(function(x){return+x.checked}).join(""))}catch(e){}
q("#ck-bos").hidden=!!v;q("#ck-top").textContent=v?m(s):"–";P.forEach(function(p,i){var d=s-p[1];q('[data-p="'+i+'"]').textContent=!v?"":d===0?K[2]:(d>0?K[0]:K[1]).replace("{x}",Math.abs(d));if(d>en){en=d;b=i}});[].forEach.call(document.querySelectorAll("[data-c]"),function(x,i){x.className=i===b?"iyi":""})}
try{var o=sessionStorage.getItem("vt-ck")||"";if(o.length===hep().length)hep().forEach(function(x,i){x.checked=o[i]==="1"})}catch(e){}
q(".ck").addEventListener("change",c);c()})();</script>'''
    gyg = 'https://www.getyourguide.com/s/?q=Paris%20Museum%20Pass&partner_id=JYHSFHC&utm_medium=online_publisher&cmp=city-pass'
    return (CSS + STIL + f'<p class="seo-lede">{e(t["lede"])}</p><div class="arac-kutu ck"><h2 style="margin-top:0;border:0;padding-top:0">{t["ph"]}</h2>{sec}<div class="ek"><label><input type="checkbox" id="ck-aea"><span>{e(t["aea"])}</span></label><label><input type="checkbox" id="ck-kis"><span>{e(t["kis"])}</span></label></div>'
      f'<p class="kotu" id="ck-bos" role="alert" hidden>{e(t["bos"])}</p><div class="ck-s" aria-live="polite"><div>{t["top"]}<b id="ck-top">{f(95)}</b></div>' + ''.join(f'<div data-c>{t["kart"].format(n=n)}<b>{f(p)}</b><span data-p="{i}"></span></div>' for i, (n, p) in enumerate(P)) + '</div>'
      f'<p class="not">{e(t["pn"])}</p><p>{link(PMP, t["al"] + ": parismuseumpass.fr")}</p><p class="seo-kaynak">{t["kay"]}: {link(PMP, "Paris Museum Pass")} · {link(LOUVRE, "Louvre")} · {link(ARC, "Arc de Triomphe")}</p></div>'
      f'<aside class="arac-kutu"><p class="vt-ad-tag">{t["rk"]}</p><p><a href="{e(gyg)}" rel="sponsored nofollow noopener" target="_blank">{e(t["ra"])} ↗</a></p><p class="not">{e(t["rn"])}</p></aside>'
      f'<h2>{t["rh"]}</h2><p>{e(t["rl"][0])}</p><div class="ck-t"><table><thead><tr>' + ''.join(f'<th>{x}</th>' for x in t['rt']) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in r) + '</tr>' for r in t['rr']) + f'</tbody></table></div><p>{e(t["rs"])}</p>'
      f'<p class="seo-kaynak">{t["kay"]}: {link(ROMA, "Turismo Roma")} · {link(ATAC, "ATAC")} · {link(COL, "Parco archeologico del Colosseo")}</p>'
      + sss_html(t['sb'], t['sss'], t['kay']) + f'<p>{t["dig"]}: <a href="/{l}/ulke-fr/paris/">{iki(l, {'tr': 'Paris', 'en': 'Paris'})}</a> · <a href="/{l}/ulke-it/roma/">{iki(l, {'tr': 'Roma', 'en': 'Rome'})}</a> · <a href="/{l}/guides/">{iki(l, {'tr': 'Gezi türüne göre rehberler', 'en': 'Guides by trip type'})}</a></p><p class="seo-not">{e(t["kon"])}</p>' + js)
for l in T: sayfa(R, l, SLUG, T[l], govde(l), [faq_ld(T[l]['sss'])])
sitemap(R, SLUG); print('11 dil', SLUG)
