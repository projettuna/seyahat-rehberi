#!/usr/bin/env python3
"""/<11 dil>/travel-map/: "Seyahat haritam" (24.12.2026, Tuna onayı "başlayalım", 1. adım: girişsiz, veri yalnız cihazda).
Kayıt localStorage vt-harita {g:{ülke: "e" elle | bitiş günü}, p:{ülke:1}, x:[işlenen duraklar]}; biten geziyi "gidildi" yapan kod app/vt.kaynak.js hrIsle().
Yüzde 195 ülke üzerindendir (193 BM üyesi + gözlemci Vatikan ve Filistin); öbür yerler (Hong Kong, Grönland…) işaretlenir, yüzdeye girmez.
Vizesiz liste veri/araclar/vize-harita.json'dan, güvenlik elemesi veri/tavsiye-ozet.json'dan tarayıcıda okunur. Harita: veri/ulkeler-110m.json; haritada olmayan küçük ülkeler nokta.
Kullanım: python3 kaynak/araclar/gezi-harita.py <depo>"""
import html, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, tum, gn_js, LOC, KKTC, KAYNAK_AD, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'travel-map'
BM = '''AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VE VN YE ZM ZW VA PS'''.split()
DIGER = 'AI AQ AW BM CK CW EH FK FO GI GL GP HK KKTC KY MO MP MQ MS NC PF PR RE SX TC TW VG VI XK'.split()
assert len(BM) == len(set(BM)) == 195 and not set(BM) & set(DIGER)
# Haritada çizilmeyecek kadar küçük yerler: [enlem, boylam]. Çoğu ülke rehberindeki ilk şehrin konumudur.
NOKTA = {'VA': [41.9, 12.45], 'AI': [18.2, -63.1], 'AW': [12.5, -70.0], 'BM': [32.3, -64.8], 'FO': [62.0, -6.8], 'GI': [36.1, -5.35], 'GP': [16.2, -61.5], 'KY': [19.3, -81.3], 'MQ': [14.6, -61.0], 'MS': [16.7, -62.2], 'PF': [-17.6, -149.5], 'RE': [-21.1, 55.5], 'SX': [18.0, -63.05], 'TC': [21.8, -71.8], 'VG': [18.4, -64.6], 'VI': [18.3, -64.9]}
G = json.load(open(f'{R}/veri/ulkeler-110m.json', encoding='utf-8'))
for c in BM + DIGER:
    if c in G or c in NOKTA: continue
    d = json.load(open(f'{R}/veri/ulke-rehber/{c}.json', encoding='utf-8')); k = [b['konum'] for b in d['zengin']['bolgeler'] if b.get('konum')]
    if not k: raise SystemExit(c + ': konum yok')
    NOKTA[c] = [round(x, 1) for x in k[0]]
NOKTA = {c: v for c, v in NOKTA.items() if c not in G}
VT = open(f'{R}/app/vt.kaynak.js', encoding='utf-8').read()
def sabit(ad): i = f'const {ad} = '; return json.JSONDecoder().raw_decode(VT, VT.index(i) + len(i))[0]
ARA = sabit('ULKE_ARA'); i = VT.index('"populer":') + 10; POP = json.JSONDecoder().raw_decode(VT, i + len(VT[i:]) - len(VT[i:].lstrip()))[0]
SAYFA = [c for c in BM + DIGER if os.path.exists(f'{R}/tr/ulke-{c.lower()}/index.html')]

T = {
'tr': dict(baslik="Seyahat haritam: gittiğim ülkeler", title="Gittiğim Ülkeler Haritası: Dünyanın Yüzde Kaçını Gezdiniz? | VeroTrip",
  desc="Gittiğiniz ve gideceğiniz ülkeleri dünya haritasında işaretleyin, dünyanın yüzde kaçını gezdiğinizi görün, haritanızı görsel olarak paylaşın. Ücretsiz, hesap gerekmez.",
  ana="Ana sayfa",
  lede="Gittiğiniz ve gideceğiniz ülkeleri işaretleyin; harita boyansın, dünyanın yüzde kaçını gezdiğiniz görünsün. Hesap gerekmez, işaretleriniz yalnız bu cihazda kalır.",
  ui=dict(g="Gittim", p="Gideceğim", n1="gezdiğiniz ülke", n2="195 ülkeye göre", n3="gideceğiniz ülke", ek="Yüzdeye girmeyen yer: {n}", bos="Haritada bir ülkeye dokunun ya da aşağıdan arayın.", yuk="Harita yükleniyor…", hata="Harita yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.",
    ya="Yakınlaştır", uz="Uzaklaştır", ara="Ülke ara", arah="Adını yazın, Enter'a basın: tek sonuç kalınca \"Gittim\" olarak işaretlenir.", yok="Bu adla bir ülke bulunamadı.", ekl="Eklendi: {c}", cik="Kaldırıldı: {c}",
    bit="Kayıtlı geziniz {d} tarihinde bitti.", gez="Kayıtlı gezinizde var.", gezb="Gezimi aç", ulke="Ülke sayfası", kap="Bu tarayıcı kayda izin vermiyor (gizli pencere olabilir). Sayfayı kapatınca işaretleriniz silinir.",
    gb="Haritanızı paylaşın", gbos="En az bir ülkeyi \"Gittim\" olarak işaretleyince görseliniz burada hazırlanır.", gp="Görseli paylaş", gi="Görseli indir", gt="Seyahat haritam", g1="ülke gezdim", g2="dünyadaki 195 ülkeye göre",
    yb="Kaydettiğiniz yerlerin ülkeleri", yk="Bu ülkelerde yer kaydettiniz. Haritaya eklemek için dokunun.",
    vb="Sıradaki yerler: vizesiz ve henüz gitmediğiniz", vp="Pasaport", vs="Pasaportunuzu seçin", vn="{n} yer", vh="Hepsini göster", vk="Veri son kontrol", vt="Vizesiz: gezmek için ayrıca vize ya da ön izin (ETA) istemeyen yerler. Birleşik Krallık, Almanya ya da Kanada hükümetinin ülke geneli için \"gitmeyin\" ya da \"zorunlu değilse gitmeyin\" dediği yerler listede yok.", vm="Bütün ülkeleri vize haritasında görün", v0="Bu pasaportla vizesiz gidip henüz görmediğiniz yer kalmadı.", ve="Vize bilgisi yüklenemedi. Sayfayı yenileyin.",
    db="Yedekleme", dt="İşaretleriniz yalnız bu tarayıcıda durur. Tarayıcı verileri silinirse kaybolur; bazı telefonlar uzun süre açılmayan sitelerin kaydını kendiliğinden siler. Yedek dosyasını indirip başka cihazda da açabilirsiniz.", di="Yedek dosyasını indir", dy="Yedekten yükle", ds="Haritayı temizle", dq="Emin misiniz? Yeniden basın", dk="Yedek yüklendi.", dh="Bu dosya bir VeroTrip harita yedeği değil."),
  bolumler=[("Nasıl çalışır?", ["Ülkeye haritada dokunun ya da adını arayın, \"Gittim\" ya da \"Gideceğim\" düğmesine basın. Ana sayfadaki forma gezinizi yazdıysanız durakları burada \"Gideceğim\" olarak görünür; geziniz bitince kendiliğinden \"Gittim\" olur.",
      "Pasaportunuzu seçerseniz vizesiz gidebileceğiniz ve henüz görmediğiniz yerler listelenir. Pasaportunuzun ülkesi kendiliğinden işaretlenmez, çünkü pasaport yaşadığınız ya da gezdiğiniz yeri göstermez."])],
  sss=[("Yüzde neye göre hesaplanıyor?", "195 ülkeye göre: Birleşmiş Milletler'in 193 üyesi ile gözlemci devletler Vatikan ve Filistin. Hong Kong, Grönland, Tayvan ve Kosova gibi yerleri de işaretleyebilirsiniz; bunlar ayrıca sayılır, yüzdeye girmez.", ["https://www.un.org/en/about-us/member-states", "https://www.un.org/en/about-us/non-member-states"]),
       ("İşaretlerim bir yere gönderiliyor mu?", "Hayır. İşaretleriniz ve hazırlanan görsel yalnız tarayıcınızda oluşur ve kalır. Görseli ancak siz paylaşırsanız başkası görür."),
       ("Başka cihazda da görebilir miyim?", "Şimdilik kendiliğinden değil. Yedek dosyasını indirip öteki cihazda \"Yedekten yükle\" düğmesiyle açabilirsiniz.")],
  sssb="Sık sorulanlar"),
'en': dict(baslik="My travel map: countries I have visited", title="Countries I've Visited Map: How Much of the World Have You Seen? | VeroTrip",
  desc="Mark the countries you have visited and plan to visit on a world map, see what percentage of the world you have seen and share your map as an image. Free, no account.",
  ana="Home",
  lede="Mark the countries you have visited and the ones you plan to visit; the map fills in and shows what percentage of the world you have seen. No account needed, your marks stay on this device only.",
  ui=dict(g="Visited", p="Going", n1="countries visited", n2="of 195 countries", n3="countries planned", ek="Places not counted in the percentage: {n}", bos="Tap a country on the map or search below.", yuk="Loading map…", hata="The map could not be loaded. Check your connection and reload the page.",
    ya="Zoom in", uz="Zoom out", ara="Search for a country", arah="Type a name and press Enter: when one result is left, it is marked as \"Visited\".", yok="No country found with this name.", ekl="Added: {c}", cik="Removed: {c}",
    bit="Your saved trip ended on {d}.", gez="Part of your saved trip.", gezb="Open my trip", ulke="Country page", kap="This browser does not allow saving (it may be a private window). Your marks will be lost when you close the page.",
    gb="Share your map", gbos="Mark at least one country as \"Visited\" and your image will be prepared here.", gp="Share the image", gi="Download the image", gt="My travel map", g1="countries visited", g2="of the world's 195 countries",
    yb="Countries of your saved places", yk="You saved places in these countries. Tap to add them to the map.",
    vb="Where next: visa-free and not visited yet", vp="Passport", vs="Choose your passport", vn="Places: {n}", vh="Show all", vk="Data last checked", vt="Visa-free: places that require neither a visa nor a travel authorisation (ETA) for a visit. Places where the government of the United Kingdom, Germany or Canada advises against all or non-essential travel to the whole country are left out.", vm="See every country on the visa map", v0="There is no visa-free place left that you have not visited with this passport.", ve="The visa data could not be loaded. Reload the page.",
    db="Backup", dt="Your marks are kept in this browser only. They are lost if browser data is cleared, and some phones delete the data of sites you have not opened for a while. You can download a backup file and open it on another device.", di="Download backup file", dy="Restore from backup", ds="Clear the map", dq="Are you sure? Press again", dk="Backup restored.", dh="This file is not a VeroTrip map backup."),
  bolumler=[("How does it work?", ["Tap a country on the map or search for its name, then press \"Visited\" or \"Going\". If you entered a trip in the form on the home page, its stops appear here as \"Going\" and turn into \"Visited\" by themselves when the trip is over.",
      "If you choose your passport, you will see the places you can enter visa-free and have not visited yet. The country of your passport is not marked automatically, because a passport does not show where you live or have travelled."])],
  sss=[("What is the percentage based on?", "On 195 countries: the 193 members of the United Nations and the two observer states, the Holy See (Vatican City) and Palestine. You can also mark places such as Hong Kong, Greenland, Taiwan and Kosovo; they are counted separately and not included in the percentage.", ["https://www.un.org/en/about-us/member-states", "https://www.un.org/en/about-us/non-member-states"]),
       ("Are my marks sent anywhere?", "No. Your marks and the image are created and kept in your browser only. Others see the image only if you share it."),
       ("Can I see my map on another device?", "Not automatically for now. Download the backup file and open it on the other device with \"Restore from backup\".")],
  sssb="Frequently asked questions")}
T = tum(T)

JS = r"""<script>(function(){
var U=__UI__,L=__L__,LG=__LG__,BM="__BM__".split(" "),DG="__DG__".split(" "),NK=__NK__,AR=__AR__,POP=__POP__,SY="__SY__".split(" "),HEP=BM.concat(DG),el=function(i){return document.getElementById(i)},G=null,V=null,TV=null,P="",sec="",Z=1,hepsi=0,BLOB=null,GN0=0,ESK=[],DB=[];
__GN__
var dn;try{dn=new Intl.DisplayNames([L],{type:"region"})}catch(e){}var en;try{en=new Intl.DisplayNames(["en"],{type:"region"})}catch(e){}
function ad(c){if(c==="KKTC")return __KK__;try{return dn?dn.of(c).replace(/^Соедин.нные/,"Соединённые"):c}catch(e){return c}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nrm(s){return String(s).toLocaleLowerCase(LG).normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0640]/g,"").replace(/ı/g,"i").replace(/ß/g,"ss").replace(/ø/g,"o").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[.,'’()&-]/g," ").replace(/\s+/g," ").trim()}
function tarih(t){try{return new Intl.DateTimeFormat(L,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(t+"T00:00:00Z"))}catch(e){return t}}
function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
var BG=iso(new Date()),BEL=null;
function oku(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
function tem(o,deg){var r={};if(o&&typeof o==="object")Object.keys(o).forEach(function(c){if(HEP.indexOf(c)>=0)r[c]=deg(o[c])});return r}
function al(){var h=BEL||oku("vt-harita")||{};return{g:tem(h.g,function(v){return /^\d{4}-\d\d-\d\d$/.test(v)?v:"e"}),p:tem(h.p,function(){return 1}),x:Array.isArray(h.x)?h.x:[]}}
function yaz(h){try{localStorage.setItem("vt-harita",JSON.stringify(h));BEL=null}catch(e){BEL=h;el("th-kap").hidden=false}}
function gezi(){var g=oku("vt-gezi"),o={};((g&&g.d)||[]).concat(ESK).forEach(function(d){if(d&&HEP.indexOf(d.i)>=0&&d.e>=BG)o[d.i]=1});return o}
function img(c){return c==="KKTC"?'<span class="th-b0"></span>':'<img src="'+"/bayrak/"+c.toLowerCase()+'.svg" alt="" width="28" height="21" loading="lazy">'}
function dug(c,g,p){return'<span class="th-d"><button type="button" data-t="g" data-c="'+c+'" aria-pressed="'+g+'" aria-label="'+esc(U.g+": "+ad(c))+'">'+esc(U.g)+'</button><button type="button" data-t="p" data-c="'+c+'" aria-pressed="'+p+'" aria-label="'+esc(U.p+": "+ad(c))+'">'+esc(U.p)+'</button></span>'}
var AD={},ANH={};HEP.forEach(function(c){AD[c]=ad(c);var a=[AD[c],AR[c]||"",c];try{if(en&&c.length===2)a.push(en.of(c))}catch(e){}ANH[c]=" "+nrm(a.join(" "))});
var SR=HEP.slice().sort(function(a,b){return AD[a].localeCompare(AD[b],L)});
function yol(h,W){var s=mnmx(h);return h.map(function(v,i){return i%2?v:(s&&v<0?v+3600:v)})}
function mnmx(r){var a=1e9,b=-1e9;for(var j=0;j<r.length;j+=2){a=Math.min(a,r[j]);b=Math.max(b,r[j])}return b-a>1800}
function ciz(){var h="";Object.keys(G).forEach(function(c){var d="";G[c].forEach(function(r0){var r=yol(r0);for(var i=0;i<r.length;i+=2)d+=(i?"L":"M")+(r[i]/10)+" "+(-r[i+1]/10);d+="Z"});h+='<path data-c="'+c+'" d="'+d+'"><title>'+esc(AD[c]||ad(c))+'</title></path>'});
 Object.keys(NK).forEach(function(c){h+='<circle data-c="'+c+'" cx="'+NK[c][1]+'" cy="'+(-NK[c][0])+'" r="1.1"><title>'+esc(AD[c])+'</title></circle>'});el("th-svg").innerHTML=h}
function yuz(n){try{return new Intl.NumberFormat(L,{style:"percent",maximumFractionDigits:n<20?1:0}).format(n/195)}catch(e){return Math.round(n/1.95)+"%"}}
function say(h){var g=Object.keys(h.g);return{n:g.filter(function(c){return BM.indexOf(c)>=0}).length,d:g.filter(function(c){return DG.indexOf(c)>=0}).length}}
function goster(){var h=al(),gz=gezi(),s=say(h),pl=HEP.filter(function(c){return(h.p[c]||gz[c])&&!h.g[c]});
 el("th-n1").textContent=s.n;el("th-n2").textContent=yuz(s.n);el("th-n3").textContent=pl.length;el("th-ek").textContent=s.d?U.ek.replace("{n}",s.d):"";
 if(G){[].forEach.call(el("th-svg").children,function(p){var c=p.getAttribute("data-c");p.setAttribute("class",(h.g[c]?"g":h.p[c]||gz[c]?"p":"")+(c===sec?" sec":""));if(p.tagName==="circle")p.setAttribute("r",((h.g[c]||h.p[c]||gz[c])?2.6:1.1)/(Z>1?1.7:1))});var aq=h.g.AQ||h.p.AQ||gz.AQ;el("th-svg").setAttribute("viewBox","-180 -84 360 "+(aq?174:144))}
 [].forEach.call(document.querySelectorAll(".arac [data-t]"),function(b){var c=b.getAttribute("data-c"),v=b.getAttribute("data-t")==="g"?!!h.g[c]:!!(h.p[c]||gz[c]);if(b.getAttribute("aria-pressed")!==String(v))b.setAttribute("aria-pressed",v)});
 yer(h,gz);clearTimeout(GN0);GN0=setTimeout(function(){gorsel(h,gz,s)},150)}
function degis(c,t){var h=al(),gz=gezi(),v;if(t==="g"){v=!h.g[c];if(v){h.g[c]="e";delete h.p[c]}else delete h.g[c]}else{if(gz[c]&&!h.p[c]){bilgi(c);return}v=!h.p[c];if(v)h.p[c]=1;else delete h.p[c]}
 yaz(h);el("th-canli").textContent=(v?U.ekl:U.cik).replace("{c}",AD[c]+" ("+(t==="g"?U.g:U.p)+")");goster();if(sec===c)bilgi(c);if(t==="p")document.dispatchEvent(new CustomEvent("vt-plan"))}
function bilgi(c){if(!AD[c])return;var h=al(),gz=gezi(),k=el("th-bilgi"),od=document.activeElement,o=od&&k.contains(od)?od.getAttribute("data-t"):"";sec=c;
 k.innerHTML='<p class="th-ad">'+img(c)+'<b>'+esc(AD[c])+'</b></p>'+dug(c,!!h.g[c],!!(h.p[c]||gz[c]))+(h.g[c]&&h.g[c]!=="e"?'<p>'+esc(U.bit.replace("{d}",tarih(h.g[c])))+'</p>':"")+(gz[c]?'<p>'+esc(U.gez)+' <a href="'+"/"+LG+'/seyahatim/">'+esc(U.gezb)+' →</a></p>':"")+(SY.indexOf(c)>=0?'<p><a href="'+"/"+LG+'/ulke-'+c.toLowerCase()+'/">'+esc(U.ulke)+' →</a></p>':"");
 if(o)k.querySelector('[data-t="'+o+'"]').focus({preventScroll:true});if(G)[].forEach.call(el("th-svg").children,function(p){p.classList.toggle("sec",p.getAttribute("data-c")===c)})}
function sonuc(){var q=nrm(el("th-ara").value);return SR.filter(function(c){return !q||ANH[c].indexOf(" "+q)>=0||(/[\u3040-\u9fff]/.test(q)&&ANH[c].indexOf(q)>=0)})}
function suz(){var r=sonuc();[].forEach.call(el("th-liste").children,function(l){l.hidden=r.indexOf(l.getAttribute("data-l"))<0});el("th-yok").hidden=r.length>0;el("th-liste").scrollTop=0}
function yer(h,gz){var a=oku("vt-yer"),o=[];(Array.isArray(a)?a:[]).forEach(function(x){var c=String(x&&x.k||"").split(":")[0];if(HEP.indexOf(c)>=0&&o.indexOf(c)<0&&!h.g[c]&&!h.p[c]&&!gz[c])o.push(c)});var k=el("th-yer"),s=o.join();if(k.getAttribute("data-s")===s)return;k.setAttribute("data-s",s);k.hidden=!o.length;k.innerHTML=o.length?'<h2>'+esc(U.yb)+'</h2><p>'+esc(U.yk)+'</p><ul class="th-l">'+o.map(function(c){return'<li>'+img(c)+'<b>'+esc(AD[c])+'</b>'+dug(c,false,false)+'</li>'}).join("")+'</ul>':""}
function coz(p){var o={};(V.p[p]||"").split(" ").forEach(function(t){if(!t)return;var b=t.split("|"),m=b[0].match(/^([A-Z]+)([a-z])$/);if((b[2]&&BG>b[2])||(b[3]&&BG<b[3]))return;if(m)o[m[1]]={d:m[2],s:b[1]||""}});return o}
function uzak(c){var u=TV.u[c]||{},k=function(a,l){return a&&l.indexOf(a[0])>=0};return k(u.uk,["donot","most","noness"])||k(u.de,["donot"])||k(u.ca,["donot","noness"])}
function vizesiz(){var k=el("th-vl"),b=el("th-vh");if(!P){k.innerHTML="";el("th-vn").textContent="";b.hidden=true;return}if(!V||!TV)return;var m=coz(P),h=al(),gz=gezi(),a=SR.filter(function(c){return c!==P&&m[c]&&(m[c].d==="v"||m[c].d==="s")&&!h.g[c]&&!uzak(c)});
 a.sort(function(x,y){var i=POP.indexOf(x),j=POP.indexOf(y);return(i<0?99:i)-(j<0?99:j)});el("th-vn").textContent=a.length?U.vn.replace("{n}",a.length)+" · "+U.vk+": "+tarih(V.son_kontrol):U.v0;b.hidden=hepsi||a.length<=12;
 k.innerHTML=(hepsi?a:a.slice(0,12)).map(function(c){var s=m[c].s;return'<li>'+img(c)+'<b>'+(SY.indexOf(c)>=0?'<a href="'+"/"+LG+'/ulke-'+c.toLowerCase()+'/">'+esc(AD[c])+'</a>':esc(AD[c]))+(s?' <small>'+esc(s==="1y"?gn(365):gn(s))+'</small>':"")+'</b>'+dug(c,false,!!(h.p[c]||gz[c]))+'</li>'}).join("");el("th-vm").href="/"+LG+"/visa-free-map/?p="+P}
function veri(){if(V&&TV)return vizesiz();Promise.all(["/veri/araclar/vize-harita.json","/veri/tavsiye-ozet.json"].map(function(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})})).then(function(a){V=a[0];TV=a[1];vizesiz()}).catch(function(){el("th-vn").textContent=U.ve})}
var BR={};function bayrak(c){if(BR[c])return BR[c];return BR[c]=c==="KKTC"?Promise.resolve(null):fetch("/bayrak/"+c.toLowerCase()+".svg").then(function(r){return r.text()}).then(function(t){return new Promise(function(ok){var i=new Image(),u=URL.createObjectURL(new Blob([t.replace("<svg ",'<svg width="160" height="120" ')],{type:"image/svg+xml"}));i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=u})}).catch(function(){return null})}
var LO;function logo(){return LO=LO||new Promise(function(ok){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src="/marka/icon-192.png"})}
var SIR=0;function gorsel(h,gz,s){var c=el("th-tuval"),var0=s.n+s.d>0;el("th-gk").hidden=!var0;el("th-gbos").hidden=var0;BLOB=null;[].forEach.call(document.querySelectorAll("#th-gp,#th-gi"),function(b){b.disabled=true});if(!var0||!G)return;var no=++SIR,li=SR.filter(function(k){return h.g[k]&&k!=="KKTC"}),en=li.length>40?39:li.length;
 Promise.all([logo()].concat(li.slice(0,en).map(bayrak))).then(function(fl){var lg=fl.shift();if(no!==SIR)return;var x=c.getContext("2d"),F=getComputedStyle(document.querySelector(".arac h1")).fontFamily;c.width=1080;c.height=1350;x.direction=LG==="ar"?"rtl":"ltr";x.textAlign="center";
 var gr=x.createLinearGradient(0,0,0,1350);gr.addColorStop(0,"#0d4f8f");gr.addColorStop(1,"#082a4e");x.fillStyle=gr;x.fillRect(0,0,1080,1350);
 function yz(t,X,Y,b,k,r,mx){x.fillStyle=r;do{x.font=k+" "+b+"px "+F;b-=2}while(x.measureText(t).width>mx&&b>18);x.fillText(t,X,Y)}
 yz(U.gt,540,130,72,800,"#fff",960);
 var aq=h.g.AQ,o=1080/360,ty=200+84*o;function kod(k){return h.g[k]?"#ffd166":h.p[k]||gz[k]?"#58c4b4":"#2f6ba6"}
 x.save();x.beginPath();x.rect(0,190,1080,aq?530:442);x.clip();x.lineWidth=.8;x.strokeStyle="#0b3f73";Object.keys(G).forEach(function(k){x.beginPath();G[k].forEach(function(r0){var r=yol(r0);[0,-3600].forEach(function(q){if(q&&!mnmx(r0))return;for(var i=0;i<r.length;i+=2)x[i?"lineTo":"moveTo"](540+(r[i]+q)/10*o,ty-r[i+1]/10*o);x.closePath()})});x.fillStyle=kod(k);x.fill("evenodd");x.stroke()});
 Object.keys(NK).forEach(function(k){if(!h.g[k]&&!h.p[k]&&!gz[k])return;x.beginPath();x.arc(540+NK[k][1]*o,ty-NK[k][0]*o,7,0,7);x.fillStyle=kod(k);x.fill();x.stroke()});x.restore();
 var y=aq?860:800,ys=yuz(s.n);yz(String(s.n),290,y,150,800,"#ffd166",440);yz(ys,790,y,150,800,"#ffd166",460);yz(U.g1,290,y+60,38,600,"#fff",440);yz(U.g2,790,y+60,38,600,"#fff",480);
 y+=115;var pl=en+(li.length>en?1:0),sa=10,w=pl>20?72:pl>10?84:pl>6?92:120,hh=w*.75,bo=pl>20?18:16;for(var i=0;i<pl;i++){var sr=Math.floor(i/sa),n=Math.min(sa,pl-sr*sa),X=540-(n*(w+bo)-bo)/2+(LG==="ar"?n-1-i%sa:i%sa)*(w+bo),Y=y+sr*(hh+16);if(i<en){if(fl[i])x.drawImage(fl[i],X,Y,w,hh)}else yz("+"+(li.length-en),X+w/2,Y+hh*.72,34,700,"#fff",w)}
 x.direction="ltr";yz("verotrip.com/travel-map",lg?580:540,1296,38,700,"#fff",900);if(lg)x.drawImage(lg,580-x.measureText("verotrip.com/travel-map").width/2-88,1247,70,70);c.setAttribute("aria-label",U.gt+": "+s.n+" "+U.g1+", "+ys);
 c.toBlob(function(b){if(no!==SIR)return;BLOB=b;[].forEach.call(document.querySelectorAll("#th-gp,#th-gi"),function(d){d.disabled=false});var f=dosya();el("th-gp").hidden=!(f&&navigator.canShare&&navigator.canShare({files:[f]}))},"image/png")})}
function dosya(){try{return new File([BLOB],"verotrip-travel-map.png",{type:"image/png"})}catch(e){return null}}
function indir(b,n){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},5000)}
el("th-gp").onclick=function(){if(BLOB)navigator.share({files:[dosya()]}).catch(function(){})};el("th-gi").onclick=function(){if(BLOB)indir(BLOB,"verotrip-travel-map.png")};
el("th-svg").addEventListener("click",function(e){var c=e.target.closest&&e.target.closest("[data-c]");if(c)bilgi(c.getAttribute("data-c"))});
document.querySelector(".arac").addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-t]");if(!b)return;var c=b.getAttribute("data-c"),t=b.getAttribute("data-t"),li=b.closest("#th-vl li,#th-yer li"),ks=li&&li.parentNode.closest("[id]").id;degis(c,t);if(ks==="th-vl"&&t==="g"){var i=[].indexOf.call(li.parentNode.children,li);vizesiz();var n=el("th-vl").children[i]||el("th-vl").lastElementChild;if(n)n.querySelector("button").focus({preventScroll:true})}else if(ks!=="th-vl")vizesiz();if(!document.body.contains(b)&&document.activeElement===document.body)el("th-ara").focus({preventScroll:true})});
el("th-ara").addEventListener("input",suz);
el("th-ara").addEventListener("keydown",function(e){if(e.key!=="Enter"||e.isComposing)return;e.preventDefault();var q=nrm(this.value);if(!q)return;var r=sonuc(),t=r.filter(function(c){return nrm(AD[c])===q}),c=r.length===1?r[0]:t.length===1?t[0]:"";if(c){if(!al().g[c])degis(c,"g");else el("th-canli").textContent=U.ekl.replace("{c}",AD[c]+" ("+U.g+")");bilgi(c);this.value="";suz()}else{var l=el("th-liste").querySelector("li:not([hidden]) button");if(l)l.focus()}});
function yak(d){var k=el("th-kay"),x=(k.scrollLeft+k.clientWidth/2)/k.scrollWidth,y=(k.scrollTop+k.clientHeight/2)/k.scrollHeight;Z=Math.min(6,Math.max(1,d>0?Z*1.6:Z/1.6));if(Z<1.1)Z=1;el("th-svg").style.width=Z*100+"%";k.scrollLeft=x*k.scrollWidth-k.clientWidth/2;k.scrollTop=y*k.scrollHeight-k.clientHeight/2;el("th-uz").disabled=Z===1;el("th-ya").disabled=Z===6;goster()}
el("th-ya").onclick=function(){yak(1)};el("th-uz").onclick=function(){yak(-1)};
el("th-vp").onchange=function(){P=this.value;hepsi=0;if(P)veri();else vizesiz()};el("th-vh").onclick=function(){hepsi=1;vizesiz();var n=el("th-vl").children[12];if(n)n.querySelector("a,button").focus()};
el("th-di").onclick=function(){var h=al();indir(new Blob([JSON.stringify({verotrip:"travel-map",g:h.g,p:h.p})],{type:"application/json"}),"verotrip-travel-map.json")};
el("th-dy").onclick=function(){el("th-df").click()};
el("th-df").onchange=function(){var f=this.files[0],i=this;if(!f)return;var r=new FileReader();r.onload=function(){var d=null;try{d=JSON.parse(r.result)}catch(e){}if(!d||d.verotrip!=="travel-map"){el("th-dm").textContent=U.dh;return}var h=al(),y={g:tem(d.g,function(v){return /^\d{4}-\d\d-\d\d$/.test(v)?v:"e"}),p:tem(d.p,function(){return 1})};Object.keys(y.g).forEach(function(c){if(!h.g[c])h.g[c]=y.g[c];delete h.p[c]});Object.keys(y.p).forEach(function(c){if(!h.g[c])h.p[c]=1});yaz(h);goster();vizesiz();el("th-dm").textContent=U.dk};r.readAsText(f);i.value=""};
el("th-ds").onclick=function(){if(!this.getAttribute("data-em")){this.setAttribute("data-em",1);this.textContent=U.dq;return}this.removeAttribute("data-em");this.textContent=U.ds;var h=al();h.g={};h.p={};yaz(h);sec="";el("th-bilgi").innerHTML='<p>'+esc(U.bos)+'</p>';goster();vizesiz()};
el("th-ds").onblur=function(){this.removeAttribute("data-em");this.textContent=U.ds};
// Eski Seyahatim modülündeki geziler (IndexedDB): biteni "gidildi", süreni ya da geleceği "gideceğim"
function eski(){try{if(!indexedDB.databases)return;indexedDB.databases().then(function(a){if(!a.some(function(d){return d.name==="verotrip"}))return;var r=indexedDB.open("verotrip");r.onsuccess=function(){var d=r.result;if(!d.objectStoreNames.contains("kv")){d.close();return}var q=d.transaction("kv").objectStore("kv").get("trips");q.onsuccess=function(){d.close();var h=al(),y=0;(Array.isArray(q.result)?q.result:[]).forEach(function(t){var c=t&&(t.kim==="yab"?"TR":t.ulke),e=t&&(t.bit||t.bas);if(HEP.indexOf(c)<0||!/^\d{4}-\d\d-\d\d$/.test(e||""))return;if(e>=BG){ESK.push({i:c,e:e});return}var k=c+"|"+e;if(h.x.indexOf(k)>=0)return;h.x.push(k);if(!h.g[c])h.g[c]=e;delete h.p[c];y=1});if(y)yaz(h);if(y||ESK.length){goster();vizesiz()}}}}).catch(function(){})}catch(e){}}
el("th-liste").innerHTML=SR.map(function(c){return'<li data-l="'+c+'">'+img(c)+'<b>'+esc(AD[c])+'</b>'+dug(c,false,false)+'</li>'}).join("");
el("th-vp").innerHTML='<option value="">'+esc(U.vs)+'</option>'+SR.filter(function(c){return __PS__.indexOf(c)>=0}).map(function(c){return'<option value="'+c+'">'+esc(AD[c])+'</option>'}).join("");
function pas(p){if(p&&[].some.call(el("th-vp").options,function(o){return o.value===p})){el("th-vp").value=p;el("th-vp").onchange()}}
goster();suz();eski();(function(){var r=oku("vt-rota"),g=oku("vt-gezi");pas(r&&r.sel?r.from:g&&g.y&&g.y[0]&&g.y[0].p||"")})();
document.addEventListener("vt-pasaport",function(e){pas(e.detail)});document.addEventListener("vt-harita",function(){goster();vizesiz()});window.addEventListener("storage",function(e){if(!e.key||/^vt-(harita|gezi|yer)$/.test(e.key)){goster();vizesiz()}});window.addEventListener("pageshow",function(e){if(e.persisted){goster();vizesiz()}});
try{localStorage.setItem("vt-dene","1");localStorage.removeItem("vt-dene")}catch(e){el("th-kap").hidden=false}
fetch("/veri/ulkeler-110m.json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(g){G=g;ciz();goster();el("th-yuk").hidden=true}).catch(function(){el("th-yuk").textContent=U.hata});
})();</script>"""

CSS2 = """<style>
#arac-travel-map{max-width:1000px}
.th-say{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 12px;text-align:center}
.th-say b{display:block;font-size:clamp(28px,8vw,46px);line-height:1.1;color:var(--head,var(--accent,#0b5cad))}
.th-say span{font-size:14px;line-height:1.3;display:block;overflow-wrap:anywhere}
.th-har{position:relative;border-radius:14px;overflow:hidden;background:var(--surface-2,rgba(11,92,173,.06))}
#th-kay{overflow:auto;max-height:70vh}
#th-svg{display:block;width:100%;height:auto;direction:ltr}
#th-svg path,#th-svg circle{fill:#b9c3cd;stroke:var(--surface,#fff);stroke-width:.25;cursor:pointer;fill-rule:evenodd}
#th-svg .g{fill:#e08a00}#th-svg .p{fill:#15867a}#th-svg .sec{stroke:var(--ink,#111);stroke-width:.8}
#th-yuk{position:absolute;inset:0;display:grid;place-items:center;padding:12px;text-align:center}#th-yuk[hidden]{display:none}
.th-alt{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin:8px 0;font-size:14px}
.th-alt i{display:inline-block;width:14px;height:14px;border-radius:4px;margin-inline-end:6px;vertical-align:-2px}
.th-alt .th-z{margin-inline-start:auto;display:flex;gap:8px}.arac .th-z button{width:44px;height:44px;padding:0;font-size:22px;line-height:1}
.arac button:disabled{opacity:.45;cursor:default}
.th-ad{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:18px}.th-ad img,.th-l img{flex:none;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}
.th-d{display:flex;gap:6px;flex:none}.arac .th-d button{min-height:40px;padding:6px 14px;border-color:var(--line,rgba(127,127,127,.45));font-size:14px}
.arac .th-d button[data-t=g][aria-pressed=true]{background:#a85f00;border-color:#a85f00;color:#fff}.arac .th-d button[data-t=p][aria-pressed=true]{background:#0f6b61;border-color:#0f6b61;color:#fff}
.arac ul.th-l{list-style:none;margin:8px 0;padding:0}.th-l li{display:flex;align-items:center;gap:8px 10px;padding:6px 2px;margin:0;border-bottom:1px solid var(--line,rgba(127,127,127,.2))}.th-l li[hidden]{display:none}
.th-l b{flex:1 1 0;min-width:0;overflow-wrap:anywhere;font-weight:600}.th-l small{display:block;font-weight:400;color:var(--muted,#666)}.th-b0{flex:none;width:28px}
#th-liste{max-height:336px;overflow:auto;border:1px solid var(--line,rgba(127,127,127,.25));border-radius:12px;padding:0 10px}
.arac #th-ara,.arac #th-vp{width:100%}#th-bilgi{margin-bottom:16px}
#th-tuval{display:block;width:min(100%,360px);height:auto;border-radius:14px;margin:0 0 12px}
.th-dug{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.arac .th-dug button{min-height:44px}
.arac :is(button,input,select,a,#th-kay):focus-visible{outline:3px solid var(--ring,#0b5cad);outline-offset:2px}
@media (min-width:760px){#th-vl{columns:2;column-gap:28px}#th-vl li{break-inside:avoid}}
@media (max-width:480px){.th-l li{flex-wrap:wrap}.arac .th-l li b{flex:1 0 calc(100% - 40px);max-width:calc(100% - 40px)}.th-l li .th-d{margin-inline-start:38px}}
</style>"""

def govde(l):
    t = T[l]; u = t['ui']; E = lambda k: html.escape(u[k])
    arac = (f'<div class="arac-kutu"><p class="kotu" id="th-kap" hidden>{E("kap")}</p><div class="th-say"><div><b id="th-n1">0</b><span>{E("n1")}</span></div><div><b id="th-n2">0</b><span>{E("n2")}</span></div><div><b id="th-n3">0</b><span>{E("n3")}</span></div></div><p class="not" id="th-ek"></p>'
      f'<div class="th-har"><div id="th-kay" tabindex="0" role="group" aria-label="{html.escape(t["baslik"])}"><svg id="th-svg" viewBox="-180 -84 360 144" role="img" aria-label="{html.escape(t["baslik"])}"></svg></div><div id="th-yuk">{E("yuk")}</div></div>'
      f'<div class="th-alt"><span><i style="background:#e08a00"></i>{E("g")}</span><span><i style="background:#15867a"></i>{E("p")}</span><span class="th-z"><button type="button" id="th-uz" aria-label="{E("uz")}" disabled>−</button><button type="button" id="th-ya" aria-label="{E("ya")}">+</button></span></div>'
      f'<div class="arac-sonuc" id="th-bilgi"><p>{E("bos")}</p></div><p class="vh" id="th-canli" role="status"></p>'
      f'<p><label for="th-ara">{E("ara")}</label><input id="th-ara" type="search" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-describedby="th-arah"></p><p class="not" id="th-arah">{E("arah")}</p><p id="th-yok" hidden>{E("yok")}</p><ul class="th-l" id="th-liste"></ul></div>'
      f'<div class="arac-kutu" id="th-yer" hidden></div>'
      f'<div class="arac-kutu"><h2>{E("gb")}</h2><p id="th-gbos">{E("gbos")}</p><div id="th-gk" hidden><canvas id="th-tuval" width="1080" height="1350" role="img"></canvas><div class="th-dug"><button type="button" class="ana" id="th-gp" hidden disabled>{E("gp")}</button><button type="button" class="ana" id="th-gi" disabled>{E("gi")}</button></div></div></div>'
      f'<div class="arac-kutu"><h2>{E("vb")}</h2><p><label for="th-vp">{E("vp")}</label><select id="th-vp"><option value="">{E("vs")}</option></select></p><p id="th-vn" aria-live="polite"></p><ul class="th-l" id="th-vl"></ul><p><button type="button" id="th-vh" hidden>{E("vh")}</button></p><p class="not">{E("vt")}</p><p><a id="th-vm" href="/{l}/visa-free-map/">{E("vm")} →</a></p></div>'
      f'<div class="arac-kutu"><h2>{E("db")}</h2><p>{E("dt")}</p><div class="th-dug"><button type="button" id="th-di">{E("di")}</button><button type="button" id="th-dy">{E("dy")}</button><button type="button" id="th-ds">{E("ds")}</button><input type="file" id="th-df" accept=".json,application/json" hidden></div><p id="th-dm" role="status"></p></div>')
    metin = ''.join(f'<h2>{html.escape(h)}</h2>' + ''.join(f'<p>{html.escape(p, quote=False)}</p>' for p in ps) for h, ps in t['bolumler'])
    js = JS
    J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    pas = sorted(json.load(open(f'{R}/veri/araclar/vize-harita.json', encoding='utf-8'))['p'])
    for a, b in {'__UI__': J(u), '__LG__': J(l), '__L__': J(LOC[l]), '__BM__': ' '.join(BM), '__DG__': ' '.join(DIGER), '__NK__': J(NOKTA), '__AR__': J(ARA), '__POP__': J(POP + ['TR']), '__SY__': ' '.join(SAYFA), '__KK__': J(KKTC[l]), '__GN__': gn_js(l), '__PS__': J(pas)}.items(): js = js.replace(a, b)
    return CSS + CSS2 + f'<p class="seo-lede">{html.escape(t["lede"], quote=False)}</p>' + arac + metin + sss_html(t['sssb'], t['sss'], KAYNAK_AD[l]) + js

for l in T: sayfa(R, l, SLUG, T[l], govde(l), [faq_ld(T[l]['sss'])])
sitemap(R, SLUG)
print('11 dil', SLUG, len(BM), '+', len(DIGER), 'yer,', len(NOKTA), 'nokta')
