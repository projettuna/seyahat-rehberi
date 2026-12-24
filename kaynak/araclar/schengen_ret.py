#!/usr/bin/env python3
"""/<11 dil>/schengen-visa-refusal-rates/: AB Komisyonu'nun konsolosluk bazlı Schengen vize ret oranları (AR-GE 22.12.2026, trafik fikri 4).
Veri veri/araclar/schengen-ret.json (schengen_ret_veri.py). Veri başvurulan ÜLKEYE göredir, başvuranın vatandaşlığına göre değil; her yerde böyle yazılır.
Kullanım: python3 kaynak/araclar/schengen_ret.py <depo>"""
import collections, html, json, os, sys
B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
from ortak import sayfa, sitemap, CSS, faq_ld, sss_html, cev, sayi, sirala, dugum, YUZDE, AYRAC, LOC, D9, D11
R = sys.argv[1] if len(sys.argv) > 1 else '.'; SLUG = 'schengen-visa-refusal-rates'; e = html.escape
D = json.load(open(f'{R}/veri/araclar/schengen-ret.json', encoding='utf-8')); K = D['k']
KAY = 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/eu-visa-policy/statistics-short-stay-visas_en'
BAS = 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en'
LIS = 'https://commission.europa.eu/legal-notice_en'
sch = collections.defaultdict(lambda: [0, 0, 0]); ulk = {}
for c, r in K.items():
    ulk[c] = [sum(x[i] for x in r) for i in (1, 2, 3)]
    for x in r:
        for i in range(3): sch[x[0]][i] += x[i + 1]
KOD = sorted(set(K) | set(sch))
KISA = ('HK', 'MO', 'PS', 'MM')  # uzun resmî adları yerine kısa ad
AD = dugum('const o={};for(const l of A[0]){const f=s=>new Intl.DisplayNames([l==="en"?"en-GB":l],{type:"region",style:s}),u=f("long"),k=f("short");o[l]=Object.fromEntries(A[1].map(c=>[c,(A[2].includes(c)?k:u).of(c)]))}console.log(JSON.stringify(o))', [D11, KOD, KISA])
AD['tr'].update(CI='Fildişi Sahili', CD='Demokratik Kongo Cumhuriyeti', CG='Kongo Cumhuriyeti', PS='Filistin', MM='Myanmar', HK='Hong Kong', MO='Makao', CV='Yeşil Burun Adaları', TL='Doğu Timor', US='ABD')
AD['en'].update(CD='DR Congo', CG='Republic of the Congo', PS='Palestine', MM='Myanmar', HK='Hong Kong', MO='Macao', BA='Bosnia and Herzegovina', TT='Trinidad and Tobago', ST='São Tomé and Príncipe', LC='Saint Lucia')
def oran(v, n): return 100 * n / (v + n) if v + n else None
def yz(l, x): return '–' if x is None else YUZDE[l].replace('{x}', sayi(l, x, 1)) if l in D9 else ('%' + f'{x:.1f}'.replace('.', ',') if l == 'tr' else f'{x:.1f}%')
def sy(l, n): return sayi(l, n) if l in D9 else f'{n:,}'.replace(',', '.') if l == 'tr' else f'{n:,}'
TA, TV, TN = D['toplam']; G = oran(TV, TN); ss = sorted(sch, key=lambda s: oran(*sch[s][1:]))
ik = [x for x in K['TR'] if x[0] == 'DE'][0][5]; ank = [q for q in ik if q[0] == 'ANKARA'][0]; ist = [q for q in ik if q[0] == 'ISTANBUL'][0]
assert ss[0] == 'SK' and ss[-1] == 'MT'
def degerler(l):
    """Metne giren hesaplanmış sayı ve adlar, dilin yazımıyla."""
    o = lambda x: yz(l, oran(*x[-2:])); mil = (lambda n, k: f'{n / 1e4:,.0f}万') if l in ('zh', 'ja') else (lambda n, k: sayi(l, n / 1e6, k))
    return dict(mil=mil(TA, 1), ret=mil(TN, 2), genel=yz(l, G), mt=AD[l]['MT'], sk=AD[l]['SK'], mto=o(sch['MT']), sko=o(sch['SK']), ank=o(ank), ist=o(ist))
def T(l):
    if l in D9:  # İngilizce kalıp çevrilir, sayılar sonra yerine konur: yıllık veri değişince çeviri düşmez
        def koy(x):
            if isinstance(x, dict): return {k: koy(v) for k, v in x.items()}
            if isinstance(x, (list, tuple)): return type(x)(map(koy, x))
            for k, v in V.items(): x = x.replace('{' + k + '}', v)
            return x
        V = degerler(l); return koy(cev(l, metin('en', {k: '{' + k + '}' for k in V})))
    return metin(l, degerler(l))
def metin(l, V):
    if l == 'tr': return dict(title='Schengen Vizesi Ret Oranları 2025: Ülke ve Konsolosluk | VeroTrip', baslik='Schengen vizesi ret oranları (2025)', ana='Ana sayfa',
      desc='Hangi Schengen ülkesi, hangi konsoloslukta kaç vize başvurusunu reddetti? AB Komisyonu\'nun 2025 resmî verisi, başvurduğunuz ülkeye ve şehre göre.',
      lede=f'2025\'te konsolosluklara {V["mil"]} milyon Schengen vizesi başvurusu yapıldı, {V["ret"]} milyonu olumsuz sonuçlandı. Genel ret oranı {V["genel"]}. Başvuracağınız ülkeyi seçin, her Schengen ülkesinin oradaki oranını görün.',
      sec='Hangi ülkeden başvuracaksınız?', bos='Ülke seç', sir='Sırala', s1='Başvuru sayısına göre', s2='Ret oranına göre', pay='Bağlantıyı paylaş',
      h=['Schengen ülkesi', 'Başvuru', 'Ret oranı', "2024'e göre"], h2=['Başvurulan ülke', 'Başvuru', 'Ret oranı'], t1='Schengen ülkelerinin dünya geneli ret oranı', t2='Başvurulan ülkeye göre ret oranı',
      fark='Oranın altındaki sayı, 2024 oranına göre kaç puan değiştiğini gösterir.', n2='En az 1.000 başvuru yapılan ülkeler. Daha küçükler yukarıdaki seçimde var. Ülke adına dokununca ayrıntısı açılır.',
      ui=dict(g="{c}: 2025'te {a} başvuru", r='Ret oranı', az='az karar', azn='"Az karar" yazan satırlarda 100\'den az karar var. Orada birkaç dosya oranı çok değiştirir.', tut='Resmî dosyada bu satırın sayıları birbirini tutmuyor, oran göstermiyoruz.', kar='Bir konsolosluğun resmî sayıları birbirini tutmuyor, bu oranı dikkatle okuyun.', se='{n} konsolosluk', pu='puan', kop='Bağlantı kopyalandı', hata='Veri yüklenemedi. Sayfayı yenileyin.', bs='başvuru', nas='Nasıl başvurulur?'),
      oku='Bu sayılar nasıl okunur?', okum=['<b>Veri vatandaşlığa göre değildir.</b> Başvurunun yapıldığı ülkeye göredir. Örneğin Londra\'daki sayılar, Birleşik Krallık\'ta oturan ve vizeye ihtiyacı olan her vatandaşlıktan kişiyi içerir.',
        '<b>Oran sizin şansını göstermez.</b> Karar sizin belgelerine, seyahat amacına ve geçmişine göre verilir. Bir yerde oranın düşük olması, orada başvurunun kolay olduğu anlamına da gelmez.',
        f'<b>Konsolosluğu orana bakarak seçemezsiniz.</b> <a href="{BAS}" target="_blank" rel="noopener">AB Komisyonu\'na göre</a> en uzun kalacağınız ülkenin konsolosluğuna, süreler eşitse ilk gireceğiniz ülkenin konsolosluğuna başvurursunuz. Kural olarak yasal olarak oturduğunuz ülkede başvurursunuz.',
        'Ret oranı, verilmeyen vizelerin karara bağlanan başvurulara (verilen, sınırlı bölge geçerli ve verilmeyen vizeler) bölünmesiyle bulunur. AB dosyasındaki yöntem de budur. Bazı başvurular geri çekildiği ya da yıl sonunda sonuçlanmadığı için başvuru sayısı karar sayısından farklıdır.',
        'Bulgaristan ve Romanya için 2024 karşılaştırması yok, çünkü o yılın tamamı aynı tabloda değil. Kıbrıs ulusal vize verdiği için, İrlanda Schengen\'de olmadığı için, Lihtenştayn kendi vizesini vermediği için burada yer almaz.'],
      sb='Sık sorulanlar', sss=[('En yüksek ret oranı hangi Schengen ülkesinde?', f'2025\'te dünya genelinde en yüksek oran {V["mt"]} için {V["mto"]}, en düşük oran {V["sk"]} için {V["sko"]}. Aynı ülkenin oranı başvurulan yere göre çok değişir.'),
        ('Aynı ülkenin konsoloslukları arasında fark olur mu?', f'Evet. 2025\'te Almanya\'nın Ankara\'daki ret oranı {V["ank"]}, İstanbul\'daki {V["ist"]} oldu. Bu farkın nedeni dosyada yazmıyor. Konsolosluklar farklı bölgelere ve farklı başvuru türlerine bakabilir. Hangi konsolosluğa başvuracağınızı oturduğunuz yer belirler.'),
        ('Vizem reddedilirse ne olur?', f'<a href="{BAS}" target="_blank" rel="noopener">AB Komisyonu\'na göre</a> ret nedeni ve itiraz yolu size bildirilir. İtiraz, kararı veren ülkenin kurallarına göre yapılır. Süreyi ret yazından kontrol edin.')],
      kay=f'Kaynak: <a href="{KAY}" target="_blank" rel="noopener">Avrupa Komisyonu, kısa süreli vize istatistikleri</a> (2025 ve 2024 konsolosluk dosyaları), <a href="{LIS}" target="_blank" rel="noopener">CC BY 4.0</a>. Sayıları ülkelere göre VeroTrip topladı. Son kontrol: 22 Aralık 2026. Havalimanı transit vizeleri dahil değildir.')
    return dict(title='Schengen Visa Refusal Rates 2025 by Country and Consulate | VeroTrip', baslik='Schengen visa refusal rates (2025)', ana='Home',
      desc='How many visa applications did each Schengen country refuse, and at which consulate? Official 2025 European Commission data by the country and city where you apply.',
      lede=f'In 2025, consulates received {V["mil"]} million Schengen visa applications, and {V["ret"]} million were refused. The overall refusal rate was {V["genel"]}. Choose where you will apply to see the rate for each Schengen country there.',
      sec='Which country will you apply from?', bos='Choose a country', sir='Sort', s1='By number of applications', s2='By refusal rate', pay='Share link',
      h=['Schengen country', 'Applications', 'Refusal rate', 'vs 2024'], h2=['Country of application', 'Applications', 'Refusal rate'], t1='Worldwide refusal rate by Schengen country', t2='Refusal rate by country of application',
      fark='The number under each rate shows the change from the 2024 rate, in percentage points.', n2='Countries with at least 1,000 applications. Smaller ones are in the selector above. Tap a country name for details.',
      ui=dict(g='{c}: {a} applications in 2025', r='Refusal rate', az='few decisions', azn='Rows marked "few decisions" have fewer than 100 decisions. A handful of files can change the rate a lot there.', tut='The figures for this row do not add up in the official file, so we show no rate.', kar='The official figures of one consulate do not add up, so read this rate with care.', se='{n} consulates', pu='pts', kop='Link copied', hata='The data did not load. Refresh the page.', bs='applications', nas='How to apply'),
      oku='How to read these figures', okum=['<b>The data is not by nationality.</b> It is by the country where the application was made. The London figures, for example, include people of every nationality who live in the UK and need a visa.',
        '<b>The rate is not your personal chance.</b> The decision depends on your documents, your reason for travel and your history. A low rate somewhere does not mean it is easier to get a visa there.',
        f'<b>You cannot pick a consulate by its rate.</b> <a href="{BAS}" target="_blank" rel="noopener">The European Commission says</a> you apply to the country where you will stay longest or, if the stays are equal, the one you enter first. As a rule, you apply in the country where you legally live.',
        'The refusal rate is visas not issued divided by all decided applications (uniform visas issued, visas with limited territorial validity and visas not issued). The EU file uses the same method. Some applications are withdrawn or still open at the end of the year, so applications and decisions do not match exactly.',
        'There is no 2024 comparison for Bulgaria and Romania because the same table does not cover their full year. Cyprus issues national visas, Ireland is outside Schengen and Liechtenstein does not issue its own visas, so they are not included.'],
      sb='Common questions', sss=[('Which Schengen country refuses the most visas?', f'In 2025 the highest worldwide rate was {V["mto"]} for {V["mt"]} and the lowest was {V["sko"]} for {V["sk"]}. The same country\'s rate varies widely by where people apply.'),
        ('Do consulates of the same country differ?', f'Yes. In 2025 Germany\'s refusal rate was {V["ank"]} in Ankara and {V["ist"]} in Istanbul. The file does not explain the gap. Consulates may cover different regions and types of application. Where you live decides which consulate you use.'),
        ('What happens if my visa is refused?', f'<a href="{BAS}" target="_blank" rel="noopener">The European Commission says</a> you will be told why and how to appeal. Appeals follow the rules of the country that made the decision. Check the deadline in your refusal letter.')],
      kay=f'Source: <a href="{KAY}" target="_blank" rel="noopener">European Commission, statistics on short-stay visas</a> (2025 and 2024 consulate files), <a href="{LIS}" target="_blank" rel="noopener">CC BY 4.0</a>. Country totals were added up by VeroTrip. Last checked: 22 December 2026. Airport transit visas are not included.')
STIL = '''<style>#sr-kutu .satir>div{min-width:0}#sr-kutu select{width:100%}@media(min-width:600px){.sr th:first-child{width:52%}}@media(max-width:599px){.sr th,.sr td{padding-inline:3px}.sr td{font-size:14px}:lang(ru) .sr td{font-size:13px}:lang(ru) .sr th,:lang(ru) .sr td{padding-inline:2px}}.sr{width:100%;border-collapse:collapse;font-size:15px;margin:8px 0 14px}.sr th,.sr td{text-align:start;padding:8px 6px;border-bottom:1px solid var(--line,rgba(127,127,127,.25));vertical-align:top}.sr th{font-size:13px}.sr .s{text-align:end;white-space:nowrap}.sr th.s{white-space:normal}@media(max-width:599px){.sr th{font-size:12px;overflow-wrap:anywhere;hyphens:manual}}
.sr tr.u td{border-bottom:0;padding-bottom:0;font-weight:600}.sr tr.alt td{padding-top:0;font-weight:400}.sr b.o{font-variant-numeric:tabular-nums}.sr small{display:block;color:var(--muted,#666);font-size:13px;white-space:normal}.sr details{font-size:14px}.sr summary{cursor:pointer;color:var(--muted,#666);padding:4px 0}.sr ul{margin:4px 0;padding-inline-start:18px}.arac .sr button{border:0;padding:0;border-radius:0;background:none;font-size:inherit;text-decoration:underline;text-align:start}</style>'''
JS = r'''<script>(function(){"use strict";var U=__UI__,LG=__LG__,OD=__OD__,A=__AD__,B=__BAS__,D=null,el=function(i){return document.getElementById(i)},s=el("sr-ulke"),o=el("sr-sir"),son=el("sr-son");
function f(n){return n.toLocaleString(__L__)}function y(x){return __YZ__.replace("{x}",x.toFixed(1).replace(".",OD))}
function sehir(t){t=t.toLowerCase().replace(/(^|[\s\-('.])([a-zà-ÿ])/g,function(m,a,b){return a+b.toUpperCase()}).replace(/, ([A-Z][a-z])$/,function(m){return m.toUpperCase()});return LG==="tr"?t.replace(/^Istanbul$/,"İstanbul").replace(/^Izmir$/,"İzmir"):t}
function r(x,i){var k=x[i+1]+x[i+2];return !k||k>x[i]*1.5+20?null:100*x[i+2]/k}
function hucre(x,i){var v=r(x,i),k=x[i+1]+x[i+2];return v===null?(k?"– <small>"+U.tut+"</small>":"–"):'<b class="o">'+y(v)+"</b>"+(k<100?"<small>"+U.az+"</small>":"")}
// Seçilen ülkede en az 100 kararı olan varışlar karşılaştırılır; tek konsolosluk varsa konsolosluk sorusu gizlenir.
var ES={};[].forEach.call(document.querySelectorAll("[data-r]"),function(d){ES[d.getAttribute("data-r")]=[d,d.querySelector("p").innerHTML]});
function dol(m,v){return m.replace(/\{(\w)\}/g,function(_,k){return v[k]})}
// Kutu boşken seçili pasaportun ülkesi örnek alınır; o ülkede Schengen konsolosluğu yoksa konsolosluk sorusu gizlenir.
function pas(){try{var z=JSON.parse(localStorage.getItem("vt-rota")||"null");return z&&z.sel?z.from:""}catch(e){return""}}
function ornek(c){var i;for(i in ES){ES[i][0].hidden=false;ES[i][0].querySelector("p").innerHTML=ES[i][1]}c=c||pas();if(!c||!D)return;if(!D.k[c]){ES[1][0].hidden=true;return}
 var g=D.k[c].filter(function(x){return x[2]+x[3]>=100&&r(x,1)!==null}).sort(function(p,q){return r(q,1)-r(p,1)}),en=null;
 if(g.length>1)ES[0][0].querySelector("p").textContent=dol(U.sec.c0,{c:A[c],x:y(r(g[0],1)),a:A[g[0][0]],y:y(r(g[g.length-1],1)),b:A[g[g.length-1][0]]});else ES[0][0].hidden=true;
 g.forEach(function(x){var k=x[5].filter(function(q){return q[2]+q[3]>=100&&r(q,1)!==null}).sort(function(p,q){return r(q,1)-r(p,1)});if(k.length>1){var f=r(k[0],1)-r(k[k.length-1],1);if(!en||f>en.f)en={f:f,a:x[0],p:k[0],q:k[k.length-1]}}});
 if(en)ES[1][0].querySelector("p").textContent=dol(U.sec.c1,{c:A[c],a:A[en.a],p:sehir(en.p[0]),x:y(r(en.p,1)),q:sehir(en.q[0]),y:y(r(en.q,1))});else ES[1][0].hidden=true}
function ciz(){var c=s.value;ornek(c);try{history.replaceState(null,"",c?"?c="+c:location.pathname)}catch(e){}el("sr-pay").hidden=!c;if(!c){son.innerHTML="";return}if(!D){son.innerHTML="";return}
 var g=D.k[c].slice(),a=0,v=0,n=0;g.forEach(function(x){a+=x[1];v+=x[2];n+=x[3]});if(o.value==="r")g.sort(function(p,q){return(r(q,1)===null?-1:r(q,1))-(r(p,1)===null?-1:r(p,1))});
 var h='<h2>'+U.g.replace("{c}",A[c]).replace("{a}",f(a))+'</h2><p>'+U.r+': <b>'+(v+n?y(100*n/(v+n)):"–")+'</b></p><table class="sr"><thead><tr><th>'+U.h[0]+'</th><th class="s">'+U.h[1]+'</th><th class="s">'+U.h[2]+'</th></tr></thead><tbody>',az=false;
 g.forEach(function(x){var w=r(x,1),d="";if(x[2]+x[3]<100)az=true;var bz=w!==null&&x[5].some(function(q){return r(q,1)===null&&q[2]+q[3]>0});if(bz)d="<small>"+U.kar+"</small>";else if(x[4]!==null&&w!==null){var p=Math.round((w-x[4]/10)*10)/10;d="<small style=\"white-space:nowrap\">"+(p>0?"+":p<0?"−":"")+Math.abs(p).toFixed(1).replace(".",OD)+" "+U.pu+"</small>"}
  h+='<tr class="u"><td>'+A[x[0]]+'</td><td class="s">'+f(x[1])+'</td><td class="s">'+hucre(x,1)+d+'</td></tr><tr class="alt"><td colspan="3">'+(x[5].length>1?'<details><summary>'+U.se.replace("{n}",x[5].length)+'</summary><ul>'+x[5].map(function(q){var z=r(q,1),k=q[2]+q[3];return'<li>'+sehir(q[0])+': '+(z===null?(k?U.tut:"–"):y(z))+' <span class="not">('+f(q[1])+' '+U.bs+(z!==null&&k<100?", "+U.az:"")+')</span></li>'}).join("")+'</ul></details>':'<small>'+sehir(x[5][0][0])+'</small>')+(B.indexOf(x[0])>=0?'<small><a href="'+["",LG,"basvuru-"+x[0].toLowerCase(),""].join("/")+'">'+U.nas+'</a></small>':"")+'</td></tr>'});
 son.innerHTML=h+'</tbody></table><p class="not">'+U.fark+'</p>'+(az?'<p class="not">'+U.azn+'</p>':"")}
function sec(c){s.value=c;ciz();el("sr-kutu").scrollIntoView({block:"start"})}
s.addEventListener("change",ciz);document.addEventListener("vt-pasaport",function(){ornek(s.value)});o.addEventListener("change",ciz);[].forEach.call(document.querySelectorAll("[data-c]"),function(b){b.addEventListener("click",function(){sec(b.getAttribute("data-c"))})});
el("sr-pay").addEventListener("click",function(){var b=this,t=b.textContent,u=location.href;if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){});return}if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.textContent=U.kop;setTimeout(function(){b.textContent=t},1800)})});
var q=(location.search.match(/[?&]c=([A-Z]{2})\b/)||[])[1];if(q&&s.querySelector('option[value="'+q+'"]'))s.value=q;
fetch("/veri/araclar/schengen-ret.json").then(function(x){if(!x.ok)throw 0;return x.json()}).then(function(d){D=d;ciz()}).catch(function(){son.innerHTML="<p>"+U.hata+"</p>"})})();</script>'''
SEC = json.load(open(f'{B}/sss-secim.json', encoding='utf-8'))['ret']  # seçilen ülkenin kendi örnekleri (denetim O4)
def anahtar(s): return s.translate(str.maketrans('ÇŞĞÜÖİÂçşğüöıâ', 'CSGUOIAcsguoia')).lower()
for l in D11:
    t = {**T(l)}; a = AD[l]; bas = [s for s in sch if os.path.exists(f'{R}/{l}/basvuru-{s.lower()}/index.html')]
    for k in ('h', 'h2'): t[k] = [x.replace('Ablehnungsquote', 'Ablehnungs&shy;quote').replace('Weigeringspercentage', 'Weigerings&shy;percentage') for x in t[k]]  # dar telefonda sütun başlığı doğru yerden bölünsün
    g = CSS + STIL + f'<p class="seo-lede">{t["lede"]}</p><div class="arac-kutu" id="sr-kutu"><div class="satir"><div><label for="sr-ulke">{t["sec"]}</label><select id="sr-ulke"><option value="">{t["bos"]}</option>'
    g += ''.join(f'<option value="{c}">{e(a[c])}</option>' for c in (sirala(l, K, a.get) if l in D9 else sorted(K, key=lambda c: anahtar(a[c]))))
    g += f'</select></div><div><label for="sr-sir">{t["sir"]}</label><select id="sr-sir"><option value="a">{t["s1"]}</option><option value="r">{t["s2"]}</option></select></div></div><button type="button" id="sr-pay" hidden>{t["pay"]}</button><div id="sr-son" aria-live="polite"></div></div>'
    g += f'<h2>{t["oku"]}</h2><ul>' + ''.join(f'<li>{x}</li>' for x in t['okum']) + '</ul>'
    g += f'<h2>{t["t1"]}</h2><table class="sr"><thead><tr><th>{t["h"][0]}</th><th class="s">{t["h"][1]}</th><th class="s">{t["h"][2]}</th></tr></thead><tbody>'
    g += ''.join(f'<tr><td>{e(a[s])}</td><td class="s">{sy(l, sch[s][0])}</td><td class="s"><b class="o">{yz(l, oran(*sch[s][1:]))}</b></td></tr>' for s in reversed(ss)) + '</tbody></table>'
    g += f'<h2>{t["t2"]}</h2><p class="not">{t["n2"]}</p><table class="sr"><thead><tr><th>{t["h2"][0]}</th><th class="s">{t["h2"][1]}</th><th class="s">{t["h2"][2]}</th></tr></thead><tbody>'
    g += ''.join(f'<tr><td><button type="button" data-c="{c}">{e(a[c])}</button></td><td class="s">{sy(l, ulk[c][0])}</td><td class="s"><b class="o">{yz(l, oran(*ulk[c][1:]))}</b></td></tr>' for c in sorted(ulk, key=lambda c: -ulk[c][0]) if ulk[c][0] >= 1000) + '</tbody></table>'
    g += sss_html(t['sb'], t['sss'], ek=['data-r="0"', 'data-r="1"', '']) + f'<p class="not">{t["kay"]}</p>'
    g += JS.replace('__UI__', json.dumps({**t['ui'], 'h': t['h'], 'fark': t['fark'], 'sec': {k: v[l] for k, v in SEC.items()}}, ensure_ascii=False)).replace('__LG__', json.dumps(l)).replace('__AD__', json.dumps(a, ensure_ascii=False)).replace('__BAS__', json.dumps(bas)).replace('__L__', json.dumps(LOC[l])).replace('__OD__', json.dumps(AYRAC[l][1])).replace('__YZ__', json.dumps(YUZDE[l], ensure_ascii=False))
    ld = {"@type": "Dataset", "name": t['baslik'], "description": t['desc'], "license": "https://creativecommons.org/licenses/by/4.0/", "isBasedOn": KAY, "temporalCoverage": "2025", "inLanguage": l, "creator": {"@type": "Organization", "name": "European Commission", "url": "https://home-affairs.ec.europa.eu/"},
          "distribution": {"@type": "DataDownload", "encodingFormat": "application/json", "contentUrl": "https://verotrip.com/veri/araclar/schengen-ret.json"}}
    sayfa(R, l, SLUG, {**t, 'tip': 'WebPage'}, g, [faq_ld(t['sss']), ld])
sitemap(R, SLUG); print(SLUG, len(K), 'ülke', len(sch), 'Schengen', yz('en', G))
