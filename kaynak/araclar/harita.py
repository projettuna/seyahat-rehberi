#!/usr/bin/env python3
"""/<11 dil>/visa-free-map/: "Pasaportumla vizesiz nereye gidebilirim?" haritası (18.12.2026, Tuna onayı "1,2,3 başla").
Veri: veri/pasaport/*.json (sitenin vize verisi, resmî kaynaklı) → veri/araclar/vize-harita.json (kısa biçim). Harita: veri/ulkeler-110m.json
(Natural Earth 1:110m, kamu malı; seyahatim modülüyle ortak). Haritada olmayan küçük ülkeler listede görünür. Satırdaki not (ön kayıt, ödeme, form) listede ve ülkeye dokununca yazılır. Veri yoksa gri + "resmî kaynağa bak".
Vize verisi değişince bu betiği yeniden koş. Kullanım: python3 kaynak/araclar/harita.py <depo>"""
import html, json, sys, os, glob, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bicim import AY
from ortak import sayfa, sitemap, faq_ld, sss_html, sss_yukle, tum, iki, gn_js, LOC, KKTC, KAYNAK_AD, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'visa-free-map'
K = {'serbest_dolasim': 's', 'vizesiz': 'v', 'kapida': 'k', 'on_izin': 'o', 'evize': 'e', 'kosullu_evize': 'c', 'vize': 'x', 'ozel': 'z'}

def veri():
    p, sk = {}, []
    for f in sorted(glob.glob(f'{R}/veri/pasaport/*.json')):
        d = json.load(open(f, encoding='utf-8'))
        if 'hedefler' not in d: continue
        s = []
        for k, v in sorted(d['hedefler'].items()):
            su = v.get('sure')
            if isinstance(su, dict): su = str(su['gun']) + ('/' + str(su['donem']) if su.get('donem') else '')
            elif su == '1 yıl': su = '1y'
            # Geçerlilik tarihi olan kural (ör. 31.12.2026'da biten muafiyet): sayfa tarihe göre kendisi gizler (18.12.2026).
            gb, ge = v.get('gecerli_baslangic') or '', v.get('gecerli_bitis') or ''
            s.append(k + K[v['durum']] + ('|' + (su or '') + '|' + ge + '|' + gb if (gb or ge) else ('|' + su if su else '')))
            # Tarihi belli sıradaki kural ayrı kayıt olarak yazılır; sayfa günü gelince onu okur (24.12.2026).
            z = v.get('sonra')
            if z: s.append(k + K[z['durum']] + '|' + (z.get('sure') or '') + '|' + (z.get('gecerli_bitis') or '') + '|' + z['gecerli_baslangic'])
        p[d['pasaport']] = ' '.join(s); sk.append(d['son_kontrol'])
    # Kontrol tarihi hedef dosyalarında güncellenir; pasaport dosyalarının tarihi eski kalıyordu (23.12.2026).
    for f in glob.glob(f'{R}/veri/rotalar/*.json'):
        d = json.load(open(f, encoding='utf-8'))
        if isinstance(d, dict) and d.get('hedef') and d.get('son_kontrol'): sk.append(d['son_kontrol'])
    ulke = sorted(x[len(f'{R}/tr/ulke-'):-1].upper() for x in glob.glob(f'{R}/tr/ulke-??/'))
    out = {'son_kontrol': max(sk), 'p': p, 'u': ulke}
    os.makedirs(f'{R}/veri/araclar', exist_ok=True)
    json.dump(out, open(f'{R}/veri/araclar/vize-harita.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    return out

def ozet(m):
    """vt.kaynak.js mfaH ile aynı özet: Dışişleri metninin çevirisi kaynak metne bununla bağlıdır (veri/mfa-ceviri)."""
    x = 5381
    for c in m: x = ((x * 33) ^ ord(c)) & 0xffffffff
    return format(x, 'x')

HAMIL = r'Umuma mahsus pasaport hamil(ler)?i( Türk vatandaşları| vatandaşlarımız)? '
DUZ = re.compile(HAMIL + r'vizeye tabidir\.?$', re.I); DUZ_SURE = re.compile(HAMIL + r'\d+ gün(e kadar| süreyle) vizeden muaftır\.?$', re.I)

def notlar(diller):
    """Vize satırındaki not (ön kayıt, ödeme, form, şart): veri/araclar/vize-not-<dil>.json = {n: {özet: metin}, p: {pasaport: {hedef: özet}}}.
    Not o dilde yoksa Dışişleri çevirisi, o da yoksa İngilizcesi kullanılır; hiçbiri yoksa not yazılmaz ve uyarı basılır."""
    eksik = 0
    for l in diller:
        cev = json.load(open(f'{R}/veri/mfa-ceviri/{l}.json', encoding='utf-8')); n, p = {}, {}
        for f in sorted(glob.glob(f'{R}/veri/pasaport/*.json')):
            d = json.load(open(f, encoding='utf-8')); q = {}
            for k, v in sorted(d.get('hedefler', {}).items()):
                x = v.get('not') or {}; m = x.get(l)
                # Yalnız "vizeye tabidir" ya da "N gün vizeden muaftır" diyen not, satırın grubunu ve süresini tekrarlar
                if (v['durum'] == 'vize' and DUZ.match(x.get('tr') or '')) or (v['durum'] == 'vizesiz' and v.get('sure') and DUZ_SURE.match(x.get('tr') or '')): continue
                if not m and x.get('en'): m = (cev.get('g') or {}).get(ozet(x['en'])) or x['en']
                if not m and x.get('tr'):
                    c = (cev.get('n') or {}).get(k)
                    if c and c[0] == ozet(x['tr']): m = c[1]
                    else: eksik += 1; print('  ', k, x['tr'][:120])
                if m: h = ozet(m); n[h] = m; q[k] = h
            if q: p[d['pasaport']] = q
        json.dump({'n': dict(sorted(n.items())), 'p': p}, open(f'{R}/veri/araclar/vize-not-{l}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    if eksik: print('UYARI: çevirisi olmayan not', eksik)

T = {
'tr': dict(baslik="Pasaportumla vizesiz nereye gidebilirim? Vize haritası", title="Vizesiz Gidilen Ülkeler Haritası: Pasaportunuzu Seçin | VeroTrip",
  desc="Pasaportunuzu seçin, dünya haritası vizesiz, kapıda vize, e-vize ve vize gereken ülkelere göre boyansın. Resmî kaynaklı vize verisi, ücretsiz.",
  ana="Ana sayfa",
  lede="Pasaportunuzu seçin: harita, gidebileceğiniz ülkeleri <b>vizesiz</b>, <b>kapıda vize</b>, <b>e-vize / önceden izin</b> ve <b>vize gerekli</b> diye boyar. Bir ülkeye dokununca ayrıntısını ve o ülkenin rehber sayfasını görürsünüz.",
  ui=dict(sec="Pasaport", secin="Pasaportunuzu seçin", durum=dict(s="Serbest dolaşım", v="Vizesiz", k="Kapıda vize", o="Önceden elektronik izin (ETA/ESTA vb.)", e="E-vize", c="Koşullu e-vize", x="Vize gerekli", z="Özel durum", n="Verimiz yok"),
    sure="Kalış süresi", yil="1 yıl", rehber="Ülke sayfası ve resmî kaynak", paylas="Bağlantıyı paylaş", kopya="Bağlantı kopyalandı", yuk="Harita yükleniyor…",
    ozet="{p} pasaportu: {v} ülkeye vizesiz ya da serbest dolaşımla, {k} ülkeye kapıda vize, {e} ülkeye e-vize/önceden izinle gidebilir; {x} ülke vize ister. {n} ülkede henüz doğrulanmış verimiz yok.",
    liste="Ülke listesi", bos="Haritada bir ülkeye dokunun.", veriYok="Bu ülke için bu pasaportla doğrulanmış verimiz yok. Gitmeden önce ülkenin resmî vize sayfasına bakın.", kontrol="Veri son kontrol"),
  bolumler=[("Renkler ne anlama geliyor?", ["<b>Vizesiz / serbest dolaşım:</b> pasaportunuzla (bazen kimlik kartınızla) vize almadan girersiniz; kalış süresi sınırlıdır. <b>Kapıda vize:</b> vizeyi varışta sınırda alırsınız. <b>E-vize / önceden izin:</b> yola çıkmadan internetten başvurursunuz (ör. ABD ESTA, Birleşik Krallık ETA). <b>Vize gerekli:</b> konsolosluk ya da vize merkezi üzerinden önceden vize almalısınız.",
      "Gri ülkeler için bu pasaportla doğrulanmış verimiz henüz yok; boşluğu tahminle doldurmuyoruz. O ülkeye gitmeden önce ülkenin resmî vize kaynağına bakın."]),
    ("Veri nereden geliyor?", ["Haritadaki her bilgi sitemizin vize verisinden gelir: hedef ülkelerin dışişleri ve göç idaresi sayfaları, Avrupa Birliği'nin vize tüzüğü (Tüzük (AB) 2018/1806) ve resmî duyurular. Her ülkenin kaynağı ülke sayfasında yazılıdır.",
      "Vize kuralları değişebilir; pasaportunuzun geçerlilik süresi, dönüş bileti, para ve sağlık şartları gibi ek koşullar olabilir. Yola çıkmadan önce mutlaka resmî kaynaktan kontrol edin."])],
  sss=[("Kapıda vize ile e-vize arasındaki fark ne?", "Kapıda vizeyi varışta sınırda alırsınız. E-vizeye ise yola çıkmadan internetten başvurup onay almalısınız."),
       ("Gri ülkeler ne demek?", "Bu pasaport ve ülke için doğrulanmış verimiz henüz yok. Tahmin yürütmüyoruz; ülkenin resmî vize sayfasına bakın.")],
  sssb="Sık sorulanlar"),
'en': dict(baslik="Where can I travel visa-free with my passport? Visa map", title="Visa-Free Countries Map: Pick Your Passport | VeroTrip",
  desc="Pick your passport and the world map is coloured by visa-free, visa on arrival, e-visa and visa-required countries. Visa data from official sources, free.",
  ana="Home",
  lede="Pick your passport: the map colours the countries by <b>visa-free</b>, <b>visa on arrival</b>, <b>e-visa / pre-travel authorisation</b> and <b>visa required</b>. Tap a country to see the details and that country's guide page.",
  ui=dict(sec="Passport", secin="Choose your passport", durum=dict(s="Free movement", v="Visa-free", k="Visa on arrival", o="Electronic travel authorisation (ETA/ESTA etc.)", e="E-visa", c="Conditional e-visa", x="Visa required", z="Special case", n="No data yet"),
    sure="Length of stay", yil="1 year", rehber="Country page and official source", paylas="Share link", kopya="Link copied", yuk="Loading map…",
    ozet="{p} passport: visa-free or free movement to {v} countries, visa on arrival in {k}, e-visa/pre-travel authorisation for {e}; {x} countries require a visa. We have no verified data yet for {n} countries.",
    liste="Country list", bos="Tap a country on the map.", veriYok="We have no verified data yet for this country with this passport. Check the country's official visa page before you travel.", kontrol="Data last checked"),
  bolumler=[("What do the colours mean?", ["<b>Visa-free / free movement:</b> you enter with your passport (sometimes your ID card) without a visa; the length of stay is limited. <b>Visa on arrival:</b> you get the visa at the border when you arrive. <b>E-visa / pre-travel authorisation:</b> you apply online before you travel (for example the US ESTA or the UK ETA). <b>Visa required:</b> you must get a visa in advance through a consulate or visa centre.",
      "Grey countries are those for which we do not yet have verified data for this passport; we do not fill gaps with guesses. Check the country's official visa source before you travel."]),
    ("Where does the data come from?", ["Everything on the map comes from our visa data: the destination countries' foreign ministry and immigration pages, the EU visa regulation (Regulation (EU) 2018/1806) and official announcements. Each country's source is listed on its country page.",
      "Visa rules can change, and there may be extra conditions such as passport validity, a return ticket, funds or health requirements. Always check the official source before you travel."])],
  sss=[("What is the difference between visa on arrival and an e-visa?", "A visa on arrival is issued at the border when you arrive. For an e-visa you must apply online and be approved before you travel."),
       ("What do grey countries mean?", "We do not yet have verified data for that passport and country. We do not guess; check the country's official visa page.")],
  sssb="Frequently asked questions")}

T = tum(T)
# Soru yalnız ilgili pasaportta görünür (denetim O4): etias = Schengen'e vizesiz giren AB dışı, eta = Birleşik Krallık'a ön izinle giren, ab = AB dışı, svize = Schengen vizesi isteyen
SORU = ['', 'data-k="etias"', 'data-k="eta"', 'data-k="etias"', 'data-k="ab"', 'data-k="svize"', '', '']
BIRLIKTE = {'tr': "Farklı pasaportlarla mı gezeceksiniz? Birlikte vizesiz ülkeleri görün", 'en': "Travelling with other passports? See where you can all go visa-free"}
INDIR = {'tr': "Bu veriyi indirin (CSV, JSON)", 'en': "Download this data (CSV, JSON)"}

JS = r"""<script>(function(){
var AY=__AY__;function gun(t){var p=t.split("-"),a=+p[1],g=+p[2];return LG==="zh"||LG==="ja"?p[0]+"年"+a+"月"+g+"日":AY?g+" "+AY[a-1]+" "+p[0]:p[2]+"."+p[1]+"."+p[0]}
var U=__UI__,L=__L__,LG=__LG__,el=function(i){return document.getElementById(i)},D=null,G=null,P=null,sel=null,N=null;
var RENK={s:"#1b7f5a",v:"#2fa36b",k:"#8cc152",o:"#f2b134",e:"#f08a3c",c:"#e8a06b",x:"#d1495b",z:"#8e7cc3"},SIRA="svkoecxz";
var dn;try{dn=new Intl.DisplayNames([L],{type:"region"})}catch(e){}
function ad(c){if(c==="KKTC")return __KK__;try{return dn?dn.of(c).replace(/^Соедин.нные/,"Соединённые"):c}catch(e){return c}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function sure(s){if(!s)return"";if(s==="1y")return U.yil;return gn(s)}
__GN__
var BUGUN=new Date().toISOString().slice(0,10);
function coz(p){var o={};(D.p[p]||"").split(" ").forEach(function(t){if(!t)return;var b=t.split("|"),m=b[0].match(/^([A-Z]+)([a-z])$/);if((b[2]&&BUGUN>b[2])||(b[3]&&BUGUN<b[3]))return;if(m)o[m[1]]={d:m[2],s:b[1]||""}});return o}
function ciz(){var svg=el("vh-svg"),h="";Object.keys(G).forEach(function(c){var d="";G[c].forEach(function(r){var mn=1e9,mx=-1e9;for(var j=0;j<r.length;j+=2){mn=Math.min(mn,r[j]);mx=Math.max(mx,r[j])}var sar=mx-mn>1800;for(var i=0;i<r.length;i+=2){var x=r[i];if(sar&&x<0)x+=3600;d+=(i?"L":"M")+(x/10)+" "+(-r[i+1]/10)}d+="Z"});h+='<path data-c="'+c+'" d="'+d+'"><title>'+esc(ad(c))+'</title></path>'});svg.innerHTML=h;
 svg.addEventListener("click",function(e){var c=e.target.getAttribute&&e.target.getAttribute("data-c");if(c)bilgi(c)})}
function not(c){var h=N&&N.p[P]&&N.p[P][c],m=h&&N.n[h];return m?'<span class="vh-not">'+esc(m)+'</span>':""}
function boya(){var m=P?coz(P):{};[].forEach.call(el("vh-svg").querySelectorAll("path"),function(p){var c=p.getAttribute("data-c"),x=m[c];p.style.fill=c===P?"#0b5cad":x?RENK[x.d]:"";p.classList.toggle("sec",c===sel)})}
function bilgi(c){sel=c;boya();var m=P?coz(P):{},x=m[c],h='<b>'+esc(ad(c))+'</b>';
 if(!P)h+='<p>'+U.secin+'</p>';else if(x){h+='<p><span class="vh-n" style="background:'+RENK[x.d]+'"></span>'+U.durum[x.d]+(x.s?' · '+U.sure+': '+esc(sure(x.s)):"")+not(c)+'</p>'}else if(c!==P)h+='<p>'+U.veriYok+'</p>';
 if(D.u.indexOf(c)>=0)h+='<p><a href="'+"/"+LG+'/ulke-'+c.toLowerCase()+'/">'+U.rehber+' →</a></p>';el("vh-bilgi").innerHTML=h}
function guncelle(){var m=coz(P),say={},top=0;SIRA.split("").forEach(function(k){say[k]=[]});Object.keys(m).forEach(function(c){say[m[c].d].push(c)});
 var hep=D.u.slice();Object.keys(G).forEach(function(c){if(hep.indexOf(c)<0)hep.push(c)});var yok=hep.filter(function(c){return !m[c]&&c!==P});
 el("vh-ozet").textContent=U.ozet.replace("{p}",ad(P)).replace("{v}",say.s.length+say.v.length).replace("{k}",say.k.length).replace("{e}",say.o.length+say.e.length+say.c.length).replace("{x}",say.x.length).replace("{n}",yok.length);
 var h="";SIRA.split("").forEach(function(k){var a=say[k];if(!a.length)return;a.sort(function(x,y){return ad(x).localeCompare(ad(y),L)});
  h+='<details'+(k==="v"||k==="s"?" open":"")+'><summary><span class="vh-n" style="background:'+RENK[k]+'"></span>'+U.durum[k]+' ('+a.length+')</summary><ul>'+a.map(function(c){return'<li>'+(D.u.indexOf(c)>=0?'<a href="'+"/"+LG+'/ulke-'+c.toLowerCase()+'/">'+esc(ad(c))+'</a>':esc(ad(c)))+(m[c].s?' <span class="not">'+esc(sure(m[c].s))+'</span>':"")+not(c)+'</li>'}).join("")+'</ul></details>'});
 var sd=(m.DE||m.FR||{}).d,gd=(m.GB||{}).d,ab=sd==="s"||"DE FR".indexOf(P)>=0,uy={etias:!ab&&(sd==="v"||sd==="o"),eta:gd==="o",ab:!ab,svize:!ab&&sd!=="v"&&sd!=="o"};
 [].forEach.call(document.querySelectorAll(".arac-sss[data-k]"),function(d){d.hidden=!uy[d.getAttribute("data-k")]});
 el("vh-liste").innerHTML=h;boya();if(sel)bilgi(sel);
 try{history.replaceState(null,"","?p="+P)}catch(e){}}
var lg='<div class="vh-lej">'+"svkoex".split("").map(function(k){return'<span><span class="vh-n" style="background:'+RENK[k]+'"></span>'+U.durum[k]+'</span>'}).join("")+'<span><span class="vh-n vh-gri"></span>'+U.durum.n+'</span></div>';
el("vh-lejant").innerHTML=lg;
Promise.all([fetch("/veri/araclar/vize-harita.json").then(function(r){return r.json()}),fetch("/veri/ulkeler-110m.json").then(function(r){return r.json()})]).then(function(a){D=a[0];G=a[1];
 var s=el("vh-p"),ks=Object.keys(D.p).sort(function(x,y){return ad(x).localeCompare(ad(y),L)});s.innerHTML='<option value="">'+U.secin+'</option>'+ks.map(function(c){return'<option value="'+c+'">'+esc(ad(c))+'</option>'}).join("");
 el("vh-kontrol").textContent=U.kontrol+": "+gun(D.son_kontrol);ciz();
 var q=(location.search.match(/[?&]p=([A-Z]{2,4})/)||[])[1],r=null;try{r=JSON.parse(localStorage.getItem("vt-rota")||"null")}catch(e){}
 P=(q&&D.p[q])?q:(r&&r.sel&&D.p[r.from])?r.from:(LG==="tr"?"TR":"");
 s.value=P;if(P)guncelle();else boya();el("vh-yuk").hidden=true;
 fetch("/veri/araclar/vize-not-"+LG+".json").then(function(r){return r.json()}).then(function(x){N=x;if(P)guncelle()}).catch(function(){});
 document.addEventListener("vt-pasaport",function(e){if(D.p[e.detail]){s.value=e.detail;s.onchange()}});
 s.onchange=function(){P=s.value;if(P)guncelle();else{el("vh-liste").innerHTML="";el("vh-ozet").textContent="";boya()}};
}).catch(function(){el("vh-yuk").textContent="⚠"});
el("vh-paylas").onclick=function(){var u=location.href;if(navigator.share)navigator.share({title:document.title,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){el("vh-paylas").textContent=U.kopya})};
})();</script>"""

CSS2 = """<style>
#arac-visa-free-map{max-width:1000px}
.vh-harita{position:relative;margin:10px 0;border-radius:12px;overflow:hidden;background:var(--surface-2,rgba(11,92,173,.06))}
#vh-svg{display:block;width:100%;height:auto}
#vh-svg path{fill:#c9ced6;stroke:var(--bg,#fff);stroke-width:.25;cursor:pointer;fill-rule:evenodd}
#vh-svg path:hover,#vh-svg path.sec{stroke:#111;stroke-width:.6}
[data-theme=dark] #vh-svg path{fill:#3a3f48}
.vh-n{display:inline-block;width:12px;height:12px;border-radius:3px;margin-inline-end:6px;vertical-align:-1px}
.vh-gri{background:#c9ced6}
.vh-lej{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px}
#vh-liste ul{columns:2 260px;column-gap:28px;padding-inline-start:18px;font-size:15px}
#vh-liste li{break-inside:avoid;margin:0 0 6px}
.vh-not{display:block;font-size:13.5px;line-height:1.4;color:var(--muted,#666);overflow-wrap:anywhere}
#vh-liste summary{cursor:pointer;font-weight:600;padding:8px 0}
#vh-bilgi{min-height:3em}
#vh-yuk{position:absolute;inset:0;display:grid;place-items:center}
#vh-yuk[hidden]{display:none}
</style>"""

def govde(l, d):
    t = T[l]; u = t['ui']
    arac = (f'<div class="arac-kutu"><div class="satir"><div><label for="vh-p">{u["sec"]}</label><select id="vh-p"><option>{u["secin"]}</option></select></div>'
            f'<button type="button" id="vh-paylas">{u["paylas"]}</button></div>'
            f'<div class="vh-harita"><svg id="vh-svg" viewBox="-180 -84 360 144" role="img" aria-label="{html.escape(t["baslik"])}"></svg><div id="vh-yuk">{u["yuk"]}</div></div>'
            f'<div id="vh-lejant"></div><div class="arac-sonuc" id="vh-bilgi" aria-live="polite">{u["bos"]}</div>'
            f'<p id="vh-ozet"></p><p><a href="/{l}/visa-free-together/">{iki(l, BIRLIKTE)} →</a></p><h2>{u["liste"]}</h2><div id="vh-liste"></div><p class="not" id="vh-kontrol"></p><p class="not"><a href="/{l}/open-visa-data/">{iki(l, INDIR)}</a></p></div>')
    metin = ''.join(f'<h2>{html.escape(h)}</h2>' + ''.join(f'<p>{p}</p>' for p in ps) for h, ps in t['bolumler'])
    js = JS.replace('__UI__', json.dumps(u, ensure_ascii=False)).replace('__AY__', json.dumps(AY[l].split() if l in AY else None, ensure_ascii=False)).replace('__L__', json.dumps(LOC[l])).replace('__KK__', json.dumps(KKTC[l], ensure_ascii=False)).replace('__GN__', gn_js(l)).replace('__LG__', json.dumps(l))
    return CSS + CSS2 + f'<p class="seo-lede">{t["lede"]}</p>' + arac + metin + sss_html(t['sssb'], sss_yukle('b', l) + t['sss'], KAYNAK_AD[l], SORU) + js

d = veri(); notlar(T)
for l in T:
    sayfa(R, l, SLUG, T[l], govde(l, d), [faq_ld(sss_yukle('b', l) + T[l]['sss'])])
sitemap(R, SLUG)
print('11 dil', SLUG, len(d['p']), 'pasaport')
# Aynı veriden üretilen açık veri dosyaları da birlikte yenilensin
import subprocess
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'acik_veri.py'), R], check=True)
