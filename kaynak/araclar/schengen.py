#!/usr/bin/env python3
"""/tr|en/schengen-90-180/: Schengen 90/180 gün hesaplayıcı (18.12.2026, Tuna onayı "1,2,3 başla").
Kural kaynağı: Schengen Sınırlar Kodu, Tüzük (AB) 2016/399 md. 6(1) ve Avrupa Komisyonu kısa kalış hesaplayıcısı.
Hesap tamamen tarayıcıda; girilen tarihler yalnız cihazda (localStorage vt-sch) tutulur, sunucuya gitmez.
Kullanım: python3 kaynak/araclar/schengen.py <depo>  (sitemap'e de ekler; dizin.js TUR listesinde 'schengen-90-180' olmalı)"""
import html, json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, sss_yukle, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'schengen-90-180'
KONTROL = '2026-12-18'
KAYNAK = [("Tüzük (AB) 2016/399, Schengen Sınırlar Kodu, md. 6 (konsolide metin 12.10.2025)", "Regulation (EU) 2016/399, Schengen Borders Code, Art. 6 (consolidated text of 12.10.2025)", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02016R0399-20251012"),
          ("Avrupa Komisyonu: Kısa kalış hesaplayıcısı", "European Commission: Short-stay calculator", "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en"),
          ("Avrupa Komisyonu: Hesaplayıcı kullanım kılavuzu", "European Commission: Calculator user manual", "https://ec.europa.eu/assets/home/visa-calculator/docs/short_stay_schengen_calculator_user_manual_en.pdf"),
          ("Sınır Polisleri için Uygulama El Kitabı, C(2022) 7591", "Practical Handbook for Border Guards, C(2022) 7591", "https://home-affairs.ec.europa.eu/system/files/2022-11/Practical%20handbook%20for%20border%20guards_en.pdf"),
          ("AB Konseyi: Bulgaristan ve Romanya kara sınır kontrollerinin kaldırılması (12.12.2024)", "Council of the EU: land border checks lifted for Bulgaria and Romania (12.12.2024)", "https://www.consilium.europa.eu/en/press/press-releases/2024/12/12/schengen-council-decides-to-lift-land-border-controls-with-bulgaria-and-romania/"),
          ("Komisyon bildirimi 2019/C 130/07: ikili vize muafiyeti anlaşmaları", "Commission notice 2019/C 130/07: bilateral visa waiver agreements", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:52019XC0408(02)")]
ULKE = {'tr': "Almanya, Avusturya, Belçika, Bulgaristan, Çekya, Danimarka, Estonya, Finlandiya, Fransa, Hırvatistan, Hollanda, İspanya, İsveç, İsviçre, İtalya, İzlanda, Letonya, Lihtenştayn, Litvanya, Lüksemburg, Macaristan, Malta, Norveç, Polonya, Portekiz, Romanya, Slovakya, Slovenya, Yunanistan",
        'en': "Austria, Belgium, Bulgaria, Croatia, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden, Switzerland"}
T = {
'tr': dict(baslik="Schengen 90/180 gün hesaplayıcı", title="Schengen 90/180 Gün Hesaplayıcı: Kaç Günüm Kaldı? | VeroTrip",
  desc="Schengen bölgesinde kaç gün kaldığını ve kaç gün daha kalabileceğini hesapla. Giriş-çıkış tarihlerini gir, 180 günlük pencereyi resmî kurala göre sayar. Ücretsiz, kayıt yok.",
  ana="Ana sayfa",
  lede="Vizesiz girenler ve kısa süreli Schengen vizesiyle gelenler, Schengen bölgesinde <b>herhangi bir 180 günlük dönemde en fazla 90 gün</b> kalabilir. Önceki giriş ve çıkış tarihlerini yaz; araç, seçtiğin tarihte kaç gün kullandığını, kaç gün kaldığını ve o tarihte girersen en geç ne zaman çıkman gerektiğini hesaplar.",
  ui=dict(gecmis="Schengen'deki kalışların", giris="Giriş", cikis="Çıkış", ekle="+ Kalış ekle", sil="Sil", kontrol="Kontrol tarihi (bugün ya da planladığın giriş günü)",
    hesapla="Hesapla", temizle="Hepsini temizle", kullanilan="Son 180 günde kullanılan", kalan="Bu tarihten itibaren kalabileceğin", gun="gün",
    pencere="Sayılan dönem: {a} – {b}", enGec="Bu tarihte girersen kesintisiz en geç {d} günü çıkmalısın ({n} gün).", yok="Bu tarihte giremezsin: 180 günlük dönemde 90 gün dolu. En erken {d} günü 1 günlük kalış için hakkın açılır.",
    asim="Dikkat: {d} günü 90 gün sınırı aşılmış görünüyor ({n} gün). Tarihleri kontrol et.", hata="Bir kalışta çıkış tarihi girişten önce.", bos="En az bir kalış gir ya da yalnız kontrol tarihiyle hesapla.",
    cihaz="Tarihler yalnız bu cihazda saklanır; hiçbir yere gönderilmez.",
    ozel="Seçtiğin pasaport için AB'nin vize muafiyeti anlaşmasında \"6 ayda 3 ay\" tanımı geçiyor; bu hesap yanıltıcı olabilir. Ülkenin resmî makamına danış.",
    ikili="Bazı pasaportlar bazı Schengen ülkelerinde ikili anlaşmayla ek kalış hakkına sahip olabilir. Bu yalnız o ülkede geçerlidir, 90. günden önce başvuru gerekir; güncel durumu ilgili ülkenin resmî makamından teyit et.", ikiliL="Komisyon listesi (son resmî liste 2019)",
    ees="Bu hesap bilgi amaçlıdır. Bağlayıcı hesap, sınırda Giriş/Çıkış Sistemi (EES) kaydına göre yapılır. Resmî hesaplayıcı: ec.europa.eu/assets/home/visa-calculator"),
  bolumler=[
   ("Kural nasıl sayılır?", ["Kural, Schengen Sınırlar Kodu'nun (Tüzük (AB) 2016/399) 6. maddesinde yazılıdır: her kalış günü için, o günden geriye doğru 180 günlük dönem dikkate alınır ve bu dönemdeki günlerin toplamı 90'ı geçemez. Yani sabit bir \"altı ay\" yoktur; pencere her gün bir gün kayar.",
     "<b>Giriş ve çıkış günleri de sayılır.</b> Sabah girip akşam çıktığın bir gün, 1 gün kullanılmış sayılır. Farklı Schengen ülkelerinde geçen günler toplanır; ülke değiştirmek süreyi sıfırlamaz. Schengen dışında kesintisiz 90 gün geçiren kişi yeniden 90 güne kadar kalabilir."]),
   ("Hangi ülkeler sayılır?", [f"Schengen bölgesi 29 ülkeden oluşur: {ULKE['tr']}. Bulgaristan ve Romanya 1 Ocak 2025'ten beri tam üyedir.",
     "İrlanda, Kıbrıs ve Birleşik Krallık Schengen bölgesinde değildir; oralarda geçen günler bu 90 güne eklenmez (kendi giriş kuralları geçerlidir).",
     "Monako, San Marino, Vatikan ve Andorra'da geçen günlerin nasıl sayılacağını Avrupa Komisyonu'nun hesaplayıcı belgeleri açıkça yazmıyor. Bu ülkelerde kalacaksan ilgili ülkenin resmî makamına danış."]),
   ("Bu hesap kimin için?", ["Schengen'e vizesiz giren her pasaport sahibi ve kısa süreli (C tipi) Schengen vizesiyle gelenler için. Vizen varsa vizedeki gün sayısı ve geçerlilik tarihleri de ayrıca sınırdır; ikisinden hangisi önce dolarsa o geçerlidir.",
     "Bir Schengen ülkesinin oturma izni ya da ulusal uzun süreli (D tipi) vizesiyle geçen günler bu hesaba girmez.",
     "Brezilya pasaportu için AB'nin vize muafiyeti anlaşması \"6 ayda 3 ay\" tanımını kullanır; Komisyon bu pasaportla hesaplayıcıyı önermez. Sınır Polisleri El Kitabı (2022) aynı durumu Bahamalar, Saint Kitts ve Nevis, Mauritius ve Seyşeller için de yazar.",
     'Bazı Schengen ülkelerinin, Schengen\'den önce imzaladığı ikili vize muafiyeti anlaşmaları, 90 gün dolduktan sonra <b>yalnız o ülkede</b> ek kalışa izin verebilir. Uzatma en geç 90. günün son iş gününde istenmeli ve çıkış o ülkenin dış sınırından yapılmalıdır. Komisyon\'un yayımladığı son liste 2019 tarihlidir (<a href="https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:52019XC0408(02)" rel="noopener" target="_blank">2019/C 130/07</a>); güncel durumu ilgili ülkenin resmî makamından teyit et.',
     "Avrupa Birliği'nin Giriş/Çıkış Sistemi (EES) 10 Nisan 2026'dan beri tüm dış sınır kapılarında giriş ve çıkışları dijital olarak kaydeder. Bu araç bilgi amaçlıdır; bağlayıcı hesap sınırdaki EES kaydına göre yapılır ve kurala uyma sorumluluğu yolcudadır."])],
  sss=[("Schengen'de 90 gün nasıl hesaplanır?", "Kontrol ettiğin günden geriye 180 günlük dönem alınır (kontrol günü dahil) ve bu dönemde Schengen'de geçirdiğin günler sayılır. Toplam 90'ı geçmemeli. Giriş ve çıkış günleri de sayılır."),
       ("Giriş ve çıkış günü sayılır mı?", "Evet. Resmî hesapta giriş günü de çıkış günü de kalış günü sayılır."),
       ("90 günü doldurunca ne zaman tekrar girebilirim?", "Pencere her gün kaydığı için, 180 gün önceki kalış günlerin dönemden çıktıkça yeniden gün hakkı açılır. Aracın kontrol tarihini ileri alarak hangi tarihte kaç gün hakkın olduğunu görebilirsin."),
       ("Bulgaristan, Romanya ve Hırvatistan sayılır mı?", "Evet. Üçü de Schengen üyesidir; buralarda geçen günler 90 güne eklenir."),
       ("İrlanda ve Kıbrıs sayılır mı?", "Hayır. İrlanda ve Kıbrıs Schengen bölgesinde değildir; buralarda geçen günler Schengen'in 90 gününe eklenmez.")],
  sssb="Sık sorulanlar", kaynakb="Kaynaklar", kontrol_yazi="Son kontrol"),
'en': dict(baslik="Schengen 90/180-day calculator", title="Schengen 90/180 Calculator: How Many Days Do I Have Left? | VeroTrip",
  desc="Calculate how many days you have used in the Schengen Area and how long you can still stay. Enter your entry and exit dates; it applies the official 180-day rolling window. Free, no sign-up.",
  ana="Home",
  lede="Visa-exempt travellers and holders of a short-stay Schengen visa may stay in the Schengen Area for <b>no more than 90 days in any 180-day period</b>. Enter your previous entry and exit dates; the calculator shows how many days you have used on a chosen date, how many are left and, if you enter on that date, the latest day you must leave.",
  ui=dict(gecmis="Your stays in the Schengen Area", giris="Entry", cikis="Exit", ekle="+ Add stay", sil="Remove", kontrol="Control date (today or your planned entry day)",
    hesapla="Calculate", temizle="Clear all", kullanilan="Used in the last 180 days", kalan="You can stay from this date", gun="days",
    pencere="Period counted: {a} – {b}", enGec="If you enter on this date you must leave by {d} at the latest ({n} days in a row).", yok="You cannot enter on this date: the 90 days in the 180-day period are used up. The earliest date you get a 1-day stay again is {d}.",
    asim="Warning: the 90-day limit appears to be exceeded on {d} ({n} days). Check your dates.", hata="In one stay the exit date is before the entry date.", bos="Enter at least one stay, or calculate with the control date only.",
    cihaz="Your dates are stored only on this device and are not sent anywhere.",
    ozel="For the passport you selected, the EU visa waiver agreement uses a \"3 months in 6 months\" definition; this calculation may be misleading. Ask the country's official authority.",
    ikili="Some passports may have an extra stay in some Schengen countries under a bilateral agreement. It applies only in that country and must be requested before day 90; confirm the current position with that country's official authority.", ikiliL="Commission list (latest official list: 2019)",
    ees="This calculation is for information only. The binding count is made at the border from your Entry/Exit System (EES) record. Official calculator: ec.europa.eu/assets/home/visa-calculator"),
  bolumler=[
   ("How is the rule counted?", ["The rule is set out in Article 6 of the Schengen Borders Code (Regulation (EU) 2016/399): for each day of stay, the 180-day period preceding that day is considered, and the days in that period may not add up to more than 90. There is no fixed \"six months\"; the window moves forward one day every day.",
     "<b>Entry and exit days both count.</b> A day on which you enter in the morning and leave in the evening counts as 1 day. Days in different Schengen countries are added together; changing country does not reset the count. After 90 days in a row outside the Schengen Area you can again stay up to 90 days."]),
   ("Which countries count?", [f"The Schengen Area has 29 countries: {ULKE['en']}. Bulgaria and Romania have been full members since 1 January 2025.",
     "Ireland, Cyprus and the United Kingdom are not in the Schengen Area; days spent there are not added to the 90 days (their own entry rules apply).",
     "The European Commission's calculator documents do not say clearly how days in Monaco, San Marino, Vatican City and Andorra are counted. If you will stay there, ask that country's official authority."]),
   ("Who is this calculation for?", ["Any passport holder who enters the Schengen Area visa-free, and travellers with a short-stay (type C) Schengen visa. If you have a visa, the number of days and validity dates on the visa are a separate limit; whichever runs out first applies.",
     "Days spent on a Schengen country's residence permit or national long-stay (type D) visa do not count.",
     "For Brazilian passports the EU visa waiver agreement uses a \"3 months in 6 months\" definition, and the Commission does not recommend the calculator for them. The Practical Handbook for Border Guards (2022) says the same for the Bahamas, Saint Kitts and Nevis, Mauritius and Seychelles.",
     'Some Schengen countries have bilateral visa waiver agreements, signed before Schengen, that may allow an extra stay <b>in that country only</b> after the 90 days. The extension must be requested by the last working day of the 90-day stay, and you must leave through that country\'s external border. The latest list published by the Commission dates from 2019 (<a href="https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:52019XC0408(02)" rel="noopener" target="_blank">2019/C 130/07</a>); confirm the current position with that country\'s official authority.',
     "Since 10 April 2026 the EU Entry/Exit System (EES) has recorded entries and exits digitally at all external border crossings. This calculator is for information only; the binding count is made from your EES record at the border, and complying with the rule is the traveller's responsibility."])],
  sss=[("How are the 90 days in Schengen calculated?", "Take the 180-day period ending on the day you are checking (that day included) and count the days you spent in the Schengen Area in that period. The total must not exceed 90. Entry and exit days both count."),
       ("Do entry and exit days count?", "Yes. In the official calculation both the day of entry and the day of exit count as days of stay."),
       ("When can I return after using my 90 days?", "Because the window moves every day, days of stay older than 180 days drop out and you regain days. Move the control date forward in the calculator to see how many days you have on any date."),
       ("Do Bulgaria, Romania and Croatia count?", "Yes. All three are Schengen members; days spent there are added to the 90 days."),
       ("Do Ireland and Cyprus count?", "No. Ireland and Cyprus are not in the Schengen Area; days spent there are not added to the Schengen 90 days.")],
  sssb="Frequently asked questions", kaynakb="Sources", kontrol_yazi="Last checked")}

JS = r"""<script>(function(){
var U=__UI__,L=__L__,K="vt-sch",el=function(i){return document.getElementById(i)};
function g(s){if(!s)return null;var p=s.split("-");return Date.UTC(+p[0],+p[1]-1,+p[2])/864e5}
function f(n){return new Date(n*864e5).toLocaleDateString(L,{timeZone:"UTC",day:"numeric",month:"long",year:"numeric"})}
function iso(n){return new Date(n*864e5).toISOString().slice(0,10)}
function t(s,o){return s.replace(/\{(\w)\}/g,function(_,k){return o[k]})}
var liste=el("sch-liste");
function satir(a,b){var d=document.createElement("div");d.className="satir sch-s";
 d.innerHTML='<div><label>'+U.giris+'<input type="date" class="sch-a"></label></div><div><label>'+U.cikis+'<input type="date" class="sch-b"></label></div><button type="button" class="sil" aria-label="'+U.sil+'">✕</button>';
 d.querySelector(".sch-a").value=a||"";d.querySelector(".sch-b").value=b||"";
 d.querySelector(".sil").onclick=function(){d.remove();hesap()};liste.appendChild(d)}
function oku(){return [].map.call(liste.querySelectorAll(".sch-s"),function(d){return [d.querySelector(".sch-a").value,d.querySelector(".sch-b").value]}).filter(function(x){return x[0]||x[1]})}
function hesap(){var k=oku(),out=el("sch-sonuc");try{localStorage.setItem(K,JSON.stringify({k:k}))}catch(e){}
 var gun={},hata=false;k.forEach(function(x){var a=g(x[0]),b=g(x[1]||x[0]);if(a==null)return;if(b<a){hata=true;return}for(var i=a;i<=b;i++)gun[i]=1});
 if(hata){out.innerHTML='<p class="kotu">'+U.hata+'</p>';out.hidden=false;return}
 var c=g(el("sch-c").value)||Math.floor(Date.now()/864e5);
 function say(d){var n=0;for(var i=d-179;i<=d;i++)if(gun[i])n++;return n}
 var used=say(c),n=0;
 // Kontrol günü giriş günü sayılırsa: o gün dahil kesintisiz kalış
 while(n<200){var d=c+n,s=0;for(var i=d-179;i<=d;i++)if(gun[i]||(i>=c&&i<=d))s++;if(s>90)break;n++}
 var h="";
 h+='<div class="satir"><div><div class="not">'+U.kullanilan+'</div><div class="buyuk">'+used+' '+U.gun+'</div></div><div><div class="not">'+U.kalan+'</div><div class="buyuk '+(n>0?"iyi":"kotu")+'">'+n+' '+U.gun+'</div></div></div>';
 h+='<p class="not">'+t(U.pencere,{a:f(c-179),b:f(c)})+'</p>';
 if(n>0)h+='<p><b>'+t(U.enGec,{d:f(c+n-1),n:n})+'</b></p>';
 else{var e=c;while(e<c+400){e++;var s2=0;for(var j=e-179;j<=e;j++)if(gun[j]||j===e)s2++;if(s2<=90)break}h+='<p class="kotu"><b>'+t(U.yok,{d:f(e)})+'</b></p>'}
 var ks=Object.keys(gun).map(Number).sort(function(a,b){return a-b});for(var q=0;q<ks.length;q++){var m=say(ks[q]);if(m>90){h+='<p class="kotu">'+t(U.asim,{d:f(ks[q]),n:m})+'</p>';break}}
 var r=null;try{r=JSON.parse(localStorage.getItem("vt-rota")||"null")}catch(e){}if(r&&r.sel&&["BR","BS","KN","MU","SC"].indexOf(r.from)>=0)h+='<p class="kotu">'+U.ozel+'</p>';
 h+='<p class="not">'+U.ikili+' <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:52019XC0408(02)" rel="noopener" target="_blank">'+U.ikiliL+'</a></p><p class="not">'+U.ees+'</p>';out.innerHTML=h;out.hidden=false}
el("sch-ekle").onclick=function(){satir();};el("sch-hesapla").onclick=hesap;
el("sch-temizle").onclick=function(){liste.innerHTML="";satir();el("sch-sonuc").hidden=true;try{localStorage.removeItem(K)}catch(e){}};
el("sch-c").value=iso(Math.floor(Date.now()/864e5));
var v=null;try{v=JSON.parse(localStorage.getItem(K)||"null")}catch(e){}
if(v&&v.k&&v.k.length){v.k.forEach(function(x){satir(x[0],x[1])});hesap()}else satir();
})();</script>"""

def govde(l):
    t = T[l]; u = t['ui']
    arac = (f'<div class="arac-kutu" id="sch"><h2 style="margin-top:0">{u["gecmis"]}</h2><div id="sch-liste"></div>'
            f'<div class="satir"><button type="button" id="sch-ekle">{u["ekle"]}</button></div>'
            f'<div class="satir"><div><label for="sch-c">{u["kontrol"]}</label><input type="date" id="sch-c"></div></div>'
            f'<div class="satir"><button type="button" class="ana" id="sch-hesapla">{u["hesapla"]}</button><button type="button" id="sch-temizle">{u["temizle"]}</button></div>'
            f'<div class="arac-sonuc" id="sch-sonuc" hidden aria-live="polite"></div><p class="not">{u["cihaz"]}</p></div>')
    metin = ''.join(f'<h2>{html.escape(h)}</h2>' + ''.join(f'<p>{p}</p>' for p in ps) for h, ps in t['bolumler'])
    kay = f'<h2>{t["kaynakb"]}</h2><ul class="seo-kaynak">' + ''.join(
        f'<li><a href="{u_}" rel="noopener" target="_blank">{html.escape(a if l == "tr" else b)}</a></li>' for a, b, u_ in KAYNAK) + f'</ul><p class="seo-not">{t["kontrol_yazi"]}: {KONTROL}</p>'
    js = JS.replace('__UI__', json.dumps(u, ensure_ascii=False)).replace('__L__', json.dumps('tr-TR' if l == 'tr' else 'en-GB'))
    return CSS + f'<p class="seo-lede">{t["lede"]}</p>' + arac + metin + sss_html(t['sssb'], sss_yukle('a', l), 'Kaynak' if l == 'tr' else 'Source') + kay + js

for l in T:
    sayfa(R, l, SLUG, T[l], govde(l), [faq_ld(sss_yukle('a', l))])
sitemap(R, SLUG)
print('tr/en', SLUG, '+ sitemap')
