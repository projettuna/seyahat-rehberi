#!/usr/bin/env python3
"""/<11 dil>/visa-free-together/: "Farklı pasaportlarla birlikte vizesiz nereye gidebiliriz?" (22.12.2026).
Veri: veri/araclar/vize-harita.json ve vize-not-<dil>.json (harita.py üretir, sayfa çalışırken okur). Kişi başına en çok iki pasaport; çifte vatandaşta iyi olan sayılır.
Paylaşım: ?g=TR,DE.IN (virgül kişi, nokta ikinci pasaport) ve tarayıcıda çizilen görsel. Hiçbir şey sunucuya gitmez.
Kullanım: python3 kaynak/araclar/birlikte.py <depo>"""
import html, json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, tum, gn_js, LOC, KKTC, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'visa-free-together'

T = {
'tr': dict(baslik="Farklı pasaportlarla birlikte vizesiz nereye gidebiliriz?", ana="Ana sayfa",
  title="Farklı Pasaportlarla Birlikte Vizesiz Ülkeler | VeroTrip",
  desc="Eşiniz, arkadaşınız ya da aileniz başka pasaport mu taşıyor? Pasaportları ekleyin, hepinizin vizesiz gidebildiği ülkeleri ve kimin nerede vize alması gerektiğini görün.",
  lede="Herkesin pasaportunu ekleyin. Hepinizin vizesiz gidebildiği ülkeleri, kalan ülkelerde de kimin vize alması gerektiğini gösterelim. İki pasaportu olan kişi için iyi olan sayılır.",
  ui=dict(kisi="{n}. kişi", sec="Pasaport seçin", iki="İkinci pasaport (varsa)", ekle="Kişi ekle", sil="Kişiyi çıkar", paylas="Bağlantıyı paylaş", kopya="Bağlantı kopyalandı", gorsel="Görsel olarak indir", yuk="Yükleniyor…", hata="Veri yüklenemedi. Sayfayı yenileyin.",
    az="En az iki kişi için pasaport seçin.", b1="Birlikte vizesiz gidebileceğiniz ülke sayısı", hic="Verimizde hepinizin vizesiz girdiği bir ülke yok. Aşağıdaki kapıda vize ve e-vize seçeneklerine bakın.",
    g1="Hepiniz vizesiz girersiniz", g2="Vize için konsolosluğa gitmeden: kapıda vize, e-vize ya da elektronik izin", g3="Yalnız bir kişi önceden vize almalı", g4="Birden çok kişi önceden vize almalı",
    d=dict(k="kapıda vize", o="elektronik izin", e="e-vize", c="koşullu e-vize", x="vize", z="özel durum"), kapsam="{n} ülkede hepiniz için doğrulanmış verimiz var. {y} ülkede en az biriniz için verimiz eksik, onları saymadık.", kontrol="Veri son kontrol",
    enaz="en kısa kalış", gb="ülkeye birlikte vizesiz", ga="Sizinki kaç? verotrip.com/tr/visa-free-together"),
  bolumler=[("Nasıl hesaplıyoruz?", ["Her kişi için hedef ülkenin umuma mahsus (turistik) pasaporta uyguladığı kurala bakıyoruz. Ülke, listenin ilk bölümüne ancak herkes vizesiz ya da serbest dolaşımla giriyorsa girer. Kendi ülkeniz sizin için vizesiz sayılır.",
      "Oturum izni ve başka ülkeden alınmış vize bazı ülkelerde giriş kolaylığı sağlar. Bu araç onları hesaba katmaz. Vize kuralları değişebilir, bu yüzden bilet almadan önce ülke sayfasındaki resmî kaynağa bakın. Vizesiz olması güvenli olduğu anlamına gelmez: <a href=\"/tr/tavsiye/\">resmî seyahat uyarılarına</a> da bakın."])],
  sss=[("Çifte vatandaşım, hangi pasaportum sayılıyor?", "İkisini de ekleyebilirsiniz. Her ülke için size daha kolay giriş sağlayan pasaport sayılır. Bazı ülkeler kendi vatandaşının ülkeye kendi pasaportuyla girmesini ister."),
       ("Oturum iznim ya da Schengen vizem hesaba katılıyor mu?", "Hayır. Sonuç yalnız pasaportlara göredir. Oturum izni ya da geçerli bir vize bazı ülkelerde ek hak verir, bunu ülkenin resmî sayfasından kontrol edin."),
       ("Seçtiğim pasaportlar kaydediliyor mu?", "Hayır. Hesap telefonunuzda ya da bilgisayarınızda yapılır. Bağlantıyı paylaşırsanız seçtiğiniz pasaport ülkeleri yalnız o bağlantının içinde yer alır.")],
  sssb="Sık sorulanlar"),
'en': dict(baslik="Where can we travel visa-free together?", ana="Home",
  title="Visa-Free Together: Countries for Different Passports | VeroTrip",
  desc="Does your partner, friend or family hold another passport? Add every passport to see where you can all go visa-free, and who needs a visa elsewhere.",
  lede="Add everyone's passport. We show the countries you can all enter visa-free and, for the rest, who needs a visa. If someone holds two passports, the better one counts.",
  ui=dict(kisi="Traveller {n}", sec="Choose a passport", iki="Second passport (if any)", ekle="Add traveller", sil="Remove traveller", paylas="Share link", kopya="Link copied", gorsel="Download as image", yuk="Loading…", hata="The data did not load. Refresh the page.",
    az="Choose passports for at least two travellers.", b1="Countries you can visit visa-free together", hic="Our data has no country that all of you can enter visa-free. See the visa on arrival and e-visa options below.",
    g1="Visa-free for all of you", g2="No consulate visit: visa on arrival, e-visa or electronic authorisation", g3="Only one of you needs a visa in advance", g4="More than one of you needs a visa in advance",
    d=dict(k="visa on arrival", o="electronic authorisation", e="e-visa", c="conditional e-visa", x="visa", z="special case"), kapsam="We have verified data for all of you in {n} countries. In {y} countries data is missing for at least one of you, so we left them out.", kontrol="Data last checked",
    enaz="shortest stay", gb="countries visa-free together", ga="What's yours? verotrip.com/en/visa-free-together"),
  bolumler=[("How do we work this out?", ["For each traveller we look at the rule the destination applies to an ordinary (tourist) passport. A country makes the first list only if everyone enters visa-free or with free movement. Your own country counts as visa-free for you.",
      "A residence permit or a visa from another country makes entry easier in some places. This tool does not count them. Visa rules change, so check the official source on the country page before you book. Visa-free does not mean safe: check the <a href=\"/en/tavsiye/\">official travel advice</a> too."])],
  sss=[("I am a dual citizen. Which passport counts?", "You can add both. For each country we count the passport that gives you easier entry. Some countries require their own citizens to enter on that country's passport."),
       ("Does it count my residence permit or Schengen visa?", "No. The result is based on passports only. A residence permit or valid visa gives extra rights in some countries, so check the country's official page."),
       ("Do you store the passports I choose?", "No. The calculation runs on your phone or computer. If you share the link, the passport countries you chose appear only inside that link.")],
  sssb="Frequently asked questions")}

T = tum(T)

JS = r"""<script>(function(){
var U=__UI__,L=__L__,LG=__LG__,el=function(i){return document.getElementById(i)},D=null,K=[["",""],["",""]],M={},SON=null,N=null;
var PUAN="svoekczx",BUGUN=new Date().toISOString().slice(0,10),dn;try{dn=new Intl.DisplayNames([L],{type:"region"})}catch(e){}
function ad(c){if(c==="KKTC")return __KK__;try{return dn?dn.of(c).replace(/^Соедин.нные/,"Соединённые"):c}catch(e){return c}}
__GN__
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function sirala(a){return a.sort(function(x,y){return ad(x).localeCompare(ad(y),L)})}
function coz(p){if(M[p])return M[p];var o={};(D.p[p]||"").split(" ").forEach(function(t){if(!t)return;var b=t.split("|"),m=b[0].match(/^([A-Z]+)([a-z])$/);if(!m||(b[2]&&BUGUN>b[2])||(b[3]&&BUGUN<b[3]))return;o[m[1]]={d:m[2],s:b[1]||""}});o[p]={d:"s",s:""};return M[p]=o}
function iyi(k,c){var r=null;k.forEach(function(p){if(!p)return;var x=coz(p)[c];if(x&&(!r||PUAN.indexOf(x.d)<PUAN.indexOf(r.d)))r={d:x.d,s:x.s,p:p}});return r}
// Vize satırındaki notlar (ön kayıt, ödeme, form): sayılan pasaporta göre; aynı not birleşir, hepsi için aynıysa ad yazılmaz
function not(c,r){if(!N)return"";var o=[],m={};r.forEach(function(x){var t=x.p!==c&&N.p[x.p]&&N.n[N.p[x.p][c]];if(!t)return;if(!m[t]){m[t]=[];o.push(t)}if(m[t].indexOf(x.p)<0)m[t].push(x.p)});
 return o.map(function(t){return'<span class="vb-not">'+(r.every(function(x){return m[t].indexOf(x.p)>=0})?"":'<b>'+esc(m[t].map(ad).join(", "))+':</b> ')+esc(t)+'</span>'}).join("")}
function kad(k){return k.filter(Boolean).map(ad).join(" + ")}
function form(){var ks=sirala(Object.keys(D.p)),h="";K.forEach(function(k,i){var o=function(j){return'<option value="">'+(j?U.iki:U.sec)+'</option>'+ks.map(function(c){return'<option value="'+c+'"'+(k[j]===c?" selected":"")+'>'+esc(ad(c))+'</option>'}).join("")};
 var et=U.kisi.replace("{n}",i+1);h+='<div class="satir vb-k"><div><label for="vb-'+i+'-0">'+et+'</label><select id="vb-'+i+'-0">'+o(0)+'</select></div><div><label for="vb-'+i+'-1" class="vb-iki">'+U.iki+'</label><select id="vb-'+i+'-1">'+o(1)+'</select></div>'+(K.length>2?'<button type="button" class="sil" data-sil="'+i+'" aria-label="'+U.sil+' '+(i+1)+'">✕</button>':"")+'</div>'});
 el("vb-form").innerHTML=h;el("vb-ekle").hidden=K.length>=6}
function yaz(c,ek,nt){return'<li>'+(D.u.indexOf(c)>=0?'<a href="'+["",LG,"ulke-"+c.toLowerCase(),""].join("/")+'">'+esc(ad(c))+'</a>':esc(ad(c)))+(ek?' <span class="not">'+esc(ek)+'</span>':"")+nt+'</li>'}
function hesap(){var g=K.filter(function(k){return k[0]||k[1]});var q=g.map(function(k){return k.filter(Boolean).join(".")}).join(",");try{history.replaceState(null,"",q?"?g="+q:location.pathname)}catch(e){}
 var pay=[el("vb-paylas"),el("vb-gorsel")];SON=null;
 if(g.length<2){el("vb-son").innerHTML='<p>'+U.az+'</p>';pay.forEach(function(b){b.hidden=true});return}
 var hep={};g.forEach(function(k){k.forEach(function(p){if(p)Object.keys(coz(p)).forEach(function(c){hep[c]=1})})});
 var A=[],B=[],C=[],E=[],yok=0;
 sirala(Object.keys(hep)).forEach(function(c){var r=g.map(function(k){return iyi(k,c)});if(r.some(function(x){return!x})){yok++;return}
  var nt=not(c,r),viz=[],ara=[],gun=null;r.forEach(function(x,i){if(x.d==="x"||x.d==="z")viz.push(kad(g[i])+(x.d==="z"?" ("+U.d.z+")":""));else if("sv".indexOf(x.d)<0)ara.push(kad(g[i])+": "+U.d[x.d]);var n=parseInt(x.s,10);if(x.d==="v"&&x.s!=="1y"&&n&&(!gun||n<gun.n))gun={n:n,s:x.s}});
  if(viz.length===1)C.push(yaz(c,viz[0],nt));else if(viz.length)E.push(yaz(c,viz.join(", "),nt));else if(ara.length)B.push(yaz(c,ara.join(", "),nt));else A.push([c,yaz(c,gun?U.enaz+": "+gn(gun.s):"",nt)])});
 function kut(b,a,ac){return a.length?'<details'+(ac?" open":"")+'><summary>'+b+' ('+a.length+')</summary><ul>'+a.join("")+'</ul></details>':""}
 el("vb-son").innerHTML='<p>'+U.b1+'</p><p class="buyuk iyi">'+A.length+'</p>'+(A.length?"":'<p>'+U.hic+'</p>')+kut(U.g1,A.map(function(x){return x[1]}),1)+kut(U.g2,B)+kut(U.g3,C)+kut(U.g4,E)+'<p class="not">'+U.kapsam.replace("{n}",A.length+B.length+C.length+E.length).replace("{y}",yok)+' '+U.kontrol+': '+D.son_kontrol+'</p>';
 SON={n:A.length,g:g.map(kad),u:A.map(function(x){return ad(x[0])})};pay.forEach(function(b){b.hidden=false})}
function sar(x,s,mx){var o=[],l="";s.split(" ").forEach(function(w){var t=l?l+" "+w:w;if(x.measureText(t).width>mx&&l){o.push(l);l=w}else l=t});if(l)o.push(l);return o}
function gorsel(){if(!SON)return;var c=document.createElement("canvas"),x=c.getContext("2d"),F="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";X=LG==="ar"?1000:80;c.width=1080;c.height=1350;if(X>80){x.direction="rtl";x.textAlign="right"}
 x.fillStyle="#0b3f73";x.fillRect(0,0,1080,1350);x.fillStyle="#fff";x.font="700 44px "+F;x.fillText("VeroTrip",X,110);
 x.font="600 46px "+F;var y=220;SON.g.forEach(function(s){sar(x,s,920).slice(0,2).forEach(function(l){x.fillText(l,X,y);y+=60})});
 y+=150;x.fillStyle="#ffd166";x.font="800 220px "+F;x.fillText(SON.n,X>80?1008:72,y);y+=80;x.fillStyle="#fff";x.font="700 52px "+F;sar(x,U.gb,920).forEach(function(l){x.fillText(l,X,y);y+=64});
 x.font="400 34px "+F;x.fillStyle="#d6e6f5";y+=20;var mx=Math.floor((1230-y)/46),l=sar(x,SON.u.join(" · "),920);if(l.length>mx){l=l.slice(0,mx);l[mx-1]=l[mx-1].replace(/ ·?$/,"")+" …"}l.forEach(function(s){x.fillText(s,X,y);y+=46});
 x.fillStyle="#fff";x.font="600 32px "+F;x.fillText(U.ga,X,1290);
 c.toBlob(function(b){var f;try{f=new File([b],"verotrip.png",{type:"image/png"})}catch(e){}
  if(f&&/Mobi|Android|iPhone/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],url:location.href}).catch(function(){});return}
  var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="verotrip.png";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},5000)},"image/png")}
el("vb-form").addEventListener("change",function(e){var m=e.target.id.match(/^vb-(\d)-(\d)$/);if(m){K[+m[1]][+m[2]]=e.target.value;hesap()}});
el("vb-form").addEventListener("click",function(e){var b=e.target.closest("[data-sil]");if(b){K.splice(+b.getAttribute("data-sil"),1);form();hesap()}});
document.addEventListener("vt-pasaport",function(e){if(D&&D.p[e.detail]){K[0][0]=e.detail;form();hesap()}});
el("vb-ekle").onclick=function(){if(K.length<6){K.push(["",""]);form();el("vb-"+(K.length-1)+"-0").focus()}};
el("vb-gorsel").onclick=gorsel;
el("vb-paylas").onclick=function(){var u=location.href;if(navigator.share)navigator.share({title:document.title,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){el("vb-paylas").textContent=U.kopya})};
fetch("/veri/araclar/vize-harita.json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){D=d;var q=(location.search.match(/[?&]g=([A-Z.,]+)/)||[])[1];
 if(q)K=q.split(",").slice(0,6).map(function(k){var a=k.split(".").filter(function(p){return D.p[p]});return[a[0]||"",a[1]||""]});
 else{try{var r=JSON.parse(localStorage.getItem("vt-rota")||"null");if(r&&r.sel&&D.p[r.from])K[0][0]=r.from}catch(e){}}
 while(K.length<2)K.push(["",""]);form();hesap();
 fetch("/veri/araclar/vize-not-"+LG+".json").then(function(r){return r.json()}).then(function(x){N=x;hesap()}).catch(function(){})}).catch(function(){el("vb-son").textContent=U.hata});
})();</script>"""

CSS2 = """<style>
.vb-k{padding-bottom:10px;border-bottom:1px solid var(--line,rgba(127,127,127,.2))}
.vb-k select{width:100%}
.arac .vb-iki{font-weight:400}
#vb-son ul{columns:2 240px;padding-inline-start:18px;font-size:15px}
#vb-son li{break-inside:avoid;margin-bottom:6px}
.vb-not{display:block;font-size:13.5px;line-height:1.4;color:var(--muted,#666);overflow-wrap:anywhere}
#vb-son summary{cursor:pointer;font-weight:600;padding:8px 0}
.vb-dug{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.arac [hidden]{display:none}
</style>"""

def govde(l):
    t = T[l]; u = t['ui']
    arac = (f'<div class="arac-kutu"><div id="vb-form"></div><button type="button" id="vb-ekle">{u["ekle"]}</button>'
            f'<div class="arac-sonuc" id="vb-son" aria-live="polite">{u["yuk"]}</div>'
            f'<div class="vb-dug"><button type="button" class="ana" id="vb-paylas" hidden>{u["paylas"]}</button><button type="button" id="vb-gorsel" hidden>{u["gorsel"]}</button></div></div>')
    metin = ''.join(f'<h2>{html.escape(h)}</h2>' + ''.join(f'<p>{p}</p>' for p in ps) for h, ps in t['bolumler'])
    js = JS.replace('__UI__', json.dumps(u, ensure_ascii=False)).replace('__LG__', json.dumps(l)).replace('__L__', json.dumps(LOC[l])).replace('__KK__', json.dumps(KKTC[l], ensure_ascii=False)).replace('__GN__', gn_js(l))
    return CSS + CSS2 + f'<p class="seo-lede">{t["lede"]}</p>' + arac + metin + sss_html(t['sssb'], t['sss']) + js

for l in T: sayfa(R, l, SLUG, T[l], govde(l), [faq_ld(T[l]['sss'])])
sitemap(R, SLUG)
print('11 dil', SLUG)
