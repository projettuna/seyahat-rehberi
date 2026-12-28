#!/usr/bin/env python3
"""/<11 dil>/daily-country/: günlük ülke bilmecesi (AR-GE 22.12.2026, trafik fikri 2). İpuçları yalnız sitedeki doğrulanmış veriden gelir:
vize (vize-harita.json), priz ve acil numara ile gezilecek yerler (veri/ulke-rehber), ülke sınırı (ulkeler-110m.json).
Sıra bilmece-sira.json'da donuktur: yeni ülkeler sona eklenir, eski günler değişmez. Kullanım: python3 kaynak/araclar/bilmece.py <depo>"""
import glob, html, json, math, os, random, re, sys
B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
from ortak import sayfa, sitemap, CSS, faq_ld, sss_html, tum, LOC, D9
R = sys.argv[1] if len(sys.argv) > 1 else '.'; SLUG = 'daily-country'
J = lambda p: json.load(open(f'{R}/{p}', encoding='utf-8'))
G = {c: [[v / 10 for v in r] for r in rs] for c, rs in J('veri/ulkeler-110m.json').items()}  # dosyada derece x 10
V = J('veri/araclar/vize-harita.json'); TZ = J('veri/tz.json')['pts']
VP = ['US', 'IN', 'ZA', 'BR', 'JP']
def vize(p, c):
    for b in V['p'].get(p, '').split():
        b = b.split('|'); m = re.match(r'^([A-Z]+)([a-z])$', b[0])
        if m and m[1] == c and not (len(b) > 2 and any(b[2:])): return m[2]
def alan(r): return abs(sum(r[i] * r[(i + 3) % len(r)] - r[(i + 2) % len(r)] * r[i + 1] for i in range(0, len(r), 2))) / 2
M = {}
for la, lo, c in TZ: M.setdefault(c, [la, lo])
for c, rs in G.items():
    r = max(rs, key=alan); xs, ys = r[::2], r[1::2]
    if max(xs) - min(xs) < 170: M[c] = [round((max(ys) + min(ys)) / 2, 1), round((max(xs) + min(xs)) / 2, 1)]
M['RU'] = [61.0, 97.0]  # 180° boylamını aştığı için elle
for c in ('AQ', 'UM', 'TF', 'GS', 'IO', 'CC', 'CX', 'NF', 'PN', 'SJ', 'AX'): M.pop(c, None)
def sekil(c):
    """Ana kara parçası ve ona yakın adalar, 100 birimlik kutuya sığdırılmış SVG yolu (enlem düzeltmeli)."""
    rs = sorted(G[c], key=alan, reverse=True); a = rs[0]; w = max(a[::2]) - min(a[::2]); h = max(a[1::2]) - min(a[1::2])
    ox, oy = (max(a[::2]) + min(a[::2])) / 2, (max(a[1::2]) + min(a[1::2])) / 2
    al = [r for r in rs if abs(r[0] - ox) < w * 1.6 + 2 and abs(r[1] - oy) < h * 1.6 + 2]
    k = math.cos(math.radians(oy)); X = [x * k for r in al for x in r[::2]]; Y = [y for r in al for y in r[1::2]]
    s = 96 / max(max(X) - min(X), max(Y) - min(Y)); dx = 50 - s * (max(X) + min(X)) / 2; dy = 50 + s * (max(Y) + min(Y)) / 2
    return ''.join('M' + 'L'.join(f'{r[i] * k * s + dx:.1f} {dy - r[i + 1] * s:.1f}' for i in range(0, len(r), 2)) + 'Z' for r in al)
ip = {}
for f in sorted(glob.glob(f'{R}/veri/ulke-rehber/*.json')):
    c = os.path.basename(f)[:-5]; d = json.load(open(f, encoding='utf-8')); pr = d.get('zengin', {}).get('priz') or {}
    no = list(dict.fromkeys(x['no'] for x in (d.get('acil') or {}).get('numaralar') or [] if x.get('no') and not x['metin'].get('en', '').startswith('Coastguard (at sea): ')))[:3]   # bölgeye göre değişen numara bilmecede ülke numarası gibi gösterilmez
    y = [[x['ad'], x.get('ad_en') or x['ad']] for x in d.get('gezilecek', []) if x.get('ad')][:3]
    v = [[p, vize(p, c)] for p in VP if p != c]; v = [x for x in v if x[1]][:4]
    if c in G and c in M and len(y) == 3 and no and len(v) >= 3:
        ip[c] = {'v': v, 'p': [x for x in (pr.get('v'), '/'.join(pr.get('tip') or [])) if x], 'a': no, 'y': y, 's': sekil(c)}
sf = f'{B}/bilmece-sira.json'; sira = json.load(open(sf)) if os.path.exists(sf) else []
yeni = [c for c in ip if c not in sira]; random.Random(2027).shuffle(yeni); sira += yeni
json.dump(sira, open(sf, 'w')); kul = [c if c in ip else next(iter(ip)) for c in sira]
json.dump({'sira': kul, 'ulke': ip, 'm': M}, open(f'{R}/veri/araclar/bilmece.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
T = {
'tr': dict(title='Günün Ülkesi: Günlük Ülke Bilmecesi | VeroTrip', baslik='Günün ülkesi', ana='Ana sayfa', desc='Her gün bir ülke, altı tahmin. İpuçları vize kuralı, priz tipi, ülke haritası ve gezilecek yerler. Ücretsiz, kayıt yok, sonucunuzu arkadaşlarınızla paylaşın.',
  lede='Her gün yeni bir ülke. Altı tahmin hakkınız var. Her yanlış tahminde uzaklığı, yönü ve yeni bir ipucunu görürsünüz.', sb='Nasıl oynanır?',
  sss=[('İpuçları nereden geliyor?', 'Sitemizdeki ülke sayfalarından. Vize kuralları, priz tipi ve acil numaralar kaynağıyla birlikte o ülkenin sayfasında yazar.'),
       ('Renkler ne demek?', 'Yeşil doğru ülke, turuncu 1.000 km\'den yakın, sarı 3.000 km\'den yakın, beyaz daha uzak demek. Uzaklık ülkelerin yaklaşık orta noktaları arasındadır.'),
       ('Bilgilerim saklanıyor mu?', 'Skorunuz ve seriniz yalnız kendi cihazınızda durur. Hesap açmanız gerekmez.')],
  ui=dict(yer='Ülke yazın', tah='Tahmin et', yok='Listede böyle bir ülke yok.', var='Bu ülkeyi zaten denediniz.', kalan='Kalan tahmin: {n}', i=['Vize: bu ülkeye giderken', 'Priz ve acil numara', 'Haritadaki şekli', 'Gezilecek yerlerinden ikisi', 'Bir yer daha ve ilk harfi'],
    d=dict(s='serbest dolaşım', v='vizesiz', k='kapıda vize', o='ön izin', e='e-vize', c='koşullu e-vize', x='vize gerekli', z='özel durum'), pas='{c} pasaportu', acil='Acil numara', priz='Priz', harf='İlk harf', kazan='Bildiniz!', kay='Bugünkü ülke:', git='{u} sayfasını açın', yarin='Yeni ülke gece yarısı gelir.', seri='Seri', oyun='Oynanan', bil='Bilinen', pay='Sonucu paylaş', kop='Kopyalandı', dog='Doğru', hata='Oyun yüklenemedi, sayfayı yenileyin.', ad='VeroTrip günün ülkesi')),
'en': dict(title='Country of the Day: Daily Country Quiz | VeroTrip', baslik='Country of the day', ana='Home', desc='One country a day, six guesses. Clues come from visa rules, plug types, the map outline and places to visit. Free, no sign-up, share your result.',
  lede='A new country every day. You have six guesses. After each wrong guess you see the distance, the direction and a new clue.', sb='How to play',
  sss=[('Where do the clues come from?', 'From our country pages. Visa rules, plug types and emergency numbers are listed there with their sources.'),
       ('What do the colours mean?', 'Green is the right country, orange is within 1,000 km, yellow is within 3,000 km and white is further away. Distance is measured between the approximate centres of the countries.'),
       ('Do you store my data?', 'Your score and streak stay on your own device. You do not need an account.')],
  ui=dict(yer='Type a country', tah='Guess', yok='No such country on the list.', var='You already tried this one.', kalan='Guesses left: {n}', i=['Visa rules for this country', 'Plugs and emergency number', 'Its shape on the map', 'Two places to visit', 'One more place and the first letter'],
    d=dict(s='free movement', v='visa-free', k='visa on arrival', o='travel authorisation', e='e-visa', c='conditional e-visa', x='visa required', z='special case'), pas='{c} passport', acil='Emergency number', priz='Plug', harf='First letter', kazan='You got it!', kay='Today\'s country:', git='Go to the {u} page', yarin='A new country arrives at midnight.', seri='Streak', oyun='Played', bil='Solved', pay='Share result', kop='Copied', dog='Correct', hata='The game did not load. Refresh the page.', ad='VeroTrip country of the day'))}
T = tum(T)
def yerler(l):
    """Gezilecek yer adları l dilinde (ülke sayfasının çevirisinden); eksikse İngilizcesi."""
    o = {}
    for c, x in ip.items():
        f = f'{R}/veri/ulke-rehber/ceviri/{l}/{c}.json'; k = json.load(open(f, encoding='utf-8')) if os.path.exists(f) else {}
        o[c] = [k.get(y[1], y[1]) for y in x['y']]
    return o
STIL = '''<style>.gb-i{margin:0 0 12px;padding:0 0 12px;border-bottom:1px solid var(--line,rgba(127,127,127,.25))}.gb-i b{display:block;font-size:14px;margin-bottom:4px}.arac .gb-i p{margin:2px 0}#gb-son{margin:0 0 16px;scroll-margin-top:140px}
.gb-i svg{width:150px;height:150px;fill:var(--accent,#0b5cad);display:block}#gb-t{list-style:none;padding:0;margin:0 0 12px}#gb-t li{display:flex;flex-wrap:wrap;gap:4px 10px;padding:7px 0;border-bottom:1px solid var(--line,rgba(127,127,127,.2))}#gb-t li b{flex:1 1 120px}
#gb-form{display:flex;flex-wrap:wrap;gap:10px}#gb-g{flex:1 1 180px}#gb-uy{min-height:1.4em}.gb-d{display:flex;gap:22px;margin:12px 0}.gb-d b{display:block;font-size:22px}.arac [hidden]{display:none!important}</style>'''
JS = r'''<script>(function(){"use strict";var U=__UI__,LG=__LG__,L=__L__,Y=__Y__,D,C,K,VZ=[],T=[],S,el=function(i){return document.getElementById(i)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var N;try{N=new Intl.DisplayNames([L],{type:"region"})}catch(e){}function ad(c){try{return N.of(c).replace(/^Соедин.нные/,"Соединённые")}catch(e){return c}}
function sd(s){return s.toLocaleLowerCase(L).replace(/ı/g,"i").normalize("NFD").replace(/\p{M}/gu,"").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^\p{L}\p{N}]/gu,"")}
var b=new Date(),NO=Math.floor((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(2026,11,22))/864e5);if(NO<1)NO=1;
function oku(){try{return JSON.parse(localStorage.getItem("vt-bilmece")||"{}")}catch(e){return{}}}function yazS(){try{localStorage.setItem("vt-bilmece",JSON.stringify(S))}catch(e){}}
function uz(a,c){var r=Math.PI/180,x=D.m[a],y=D.m[c],f=x[0]*r,g=y[0]*r,l=(y[1]-x[1])*r,h=Math.pow(Math.sin((g-f)/2),2)+Math.cos(f)*Math.cos(g)*Math.pow(Math.sin(l/2),2);
 var y2=Math.sin(l)*Math.cos(g),x2=Math.cos(f)*Math.sin(g)-Math.sin(f)*Math.cos(g)*Math.cos(l),y3=(Math.atan2(y2,x2)/r+360)%360;return{km:Math.round(12742*Math.asin(Math.sqrt(h))/10)*10,ok:"⬆️↗️➡️↘️⬇️↙️⬅️↖️".match(/../gu)[Math.round(y3/45)%8]}}
// Vize ipucu: seçilen pasaport başta; pasaport seçilmemişse VP listesi görünür (oyunun cevabı seçilen ülkeyse kendi satırı eklenmez).
function vzip(){var P="";try{P=JSON.parse(localStorage.getItem("vt-rota")||"{}").from||""}catch(e){}VZ=K.v.filter(function(v){return v[0]!==P});if(!/^[A-Z]{2}$/.test(P)||P===C)return;
 return fetch("/veri/araclar/vize-harita.json").then(function(r){return r.ok?r.json():0}).then(function(d){var m=d&&(" "+(d.p[P]||"")+" ").match(new RegExp(" "+C+"([a-z])(\\|[^ |]*)? "));if(m&&U.d[m[1]])VZ.unshift([P,m[1]]);VZ=VZ.slice(0,4)}).catch(function(){})}
function kare(c){if(c===C)return"🟩";var k=uz(c,C).km;return k<1000?"🟧":k<3000?"🟨":"⬜"}
function bitti(){return T.indexOf(C)>=0||T.length>=6}
function ipucu(n){var x=K,y=Y?Y[C]:x.y.map(function(a){return a[LG==="tr"?0:1]});if(n===0)return VZ.map(function(v){return"<p>"+esc(U.pas.replace("{c}",ad(v[0])))+": "+U.d[v[1]]+"</p>"}).join("");
 if(n===1)return(x.p.length?"<p>"+U.priz+": "+esc(x.p.join(" · "))+"</p>":"")+"<p>"+U.acil+": "+esc(x.a.join(", "))+"</p>";if(n===2)return'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="'+x.s+'"/></svg>';
 if(n===3)return"<p>"+esc(y[0])+"</p><p>"+esc(y[1])+"</p>";return"<p>"+esc(y[2])+"</p><p>"+U.harf+": "+esc(ad(C).charAt(0))+"</p>"}
function ciz(){var b=bitti(),n=b?5:Math.min(5,T.length+1),h="";for(var i=0;i<n;i++)h+='<div class="gb-i"><b>'+U.i[i]+"</b>"+ipucu(i)+"</div>";el("gb-ip").innerHTML=h;
 el("gb-t").innerHTML=T.map(function(c){var u=uz(c,C);return"<li><span>"+kare(c)+"</span><b>"+esc(ad(c))+"</b><span>"+(c===C?U.dog:u.km.toLocaleString(L)+" "+__KM__+" "+u.ok)+"</span></li>"}).join("");
 el("gb-form").hidden=b;el("gb-kal").hidden=b;el("gb-kal").textContent=U.kalan.replace("{n}",6-T.length);el("gb-son").hidden=!b;
 if(b){var k=T.indexOf(C)>=0;el("gb-son").innerHTML='<p class="buyuk'+(k?" iyi":"")+'">'+(k?U.kazan+" ":U.kay+" ")+esc(ad(C))+'</p><p><a href="'+["",LG,"ulke-"+C.toLowerCase(),""].join("/")+'">'+U.git.replace("{u}",esc(ad(C)))+'</a></p><div class="gb-d"><span><b>'+(S.seri||0)+"</b>"+U.seri+"</span><span><b>"+(S.bil||0)+"</b>"+U.bil+"</span><span><b>"+(S.oyun||0)+"</b>"+U.oyun+'</span></div><button type="button" class="ana" id="gb-pay">'+U.pay+'</button><p class="not">'+U.yarin+"</p>";
  el("gb-pay").onclick=function(){var s=U.ad+" #"+NO+" "+(k?T.length:"X")+"/6\n"+T.map(kare).join("")+"\nhttps://verotrip.com/"+LG+"/daily-country/",bu=this;
   if(/Mobi|Android|iPhone/.test(navigator.userAgent)&&navigator.share)navigator.share({text:s}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(s).then(function(){bu.textContent=U.kop})}}}
function son(){if(!bitti()||S.son===NO)return;var k=T.indexOf(C)>=0;S.oyun=(S.oyun||0)+1;if(k)S.bil=(S.bil||0)+1;S.seri=k?(S.son===NO-1?(S.seri||0)+1:1):0;S.son=NO}
el("gb-form").addEventListener("submit",function(e){e.preventDefault();if(!D||bitti())return;var q=sd(el("gb-g").value),c;if(!q)return;Object.keys(D.m).forEach(function(k){if(sd(ad(k))===q||k==="TR"&&(q==="turkey"||q==="turkiye"))c=k});
 if(!c){el("gb-uy").textContent=U.yok;return}if(T.indexOf(c)>=0){el("gb-uy").textContent=U.var;return}el("gb-uy").textContent="";el("gb-g").value="";T.push(c);S.no=NO;S.t=T;son();yazS();ciz();if(bitti())el("gb-son").scrollIntoView({block:"start"});else el("gb-g").focus()});
fetch("/veri/araclar/bilmece.json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){D=d;C=D.sira[(NO-1)%D.sira.length];K=D.ulke[C];S=oku();if(S.no===NO&&S.t)T=S.t;return vzip()}).then(function(){
 el("gb-l").innerHTML=Object.keys(D.m).map(ad).sort(function(a,b){return a.localeCompare(b,L)}).map(function(a){return'<option value="'+esc(a)+'">'}).join("");ciz()}).catch(function(){el("gb-ip").textContent=U.hata})})();</script>'''
for l, t in T.items():
    u = t['ui']; js = JS.replace('__UI__', json.dumps(u, ensure_ascii=False)).replace('__LG__', json.dumps(l)).replace('__L__', json.dumps(LOC[l])).replace('__Y__', json.dumps(yerler(l), ensure_ascii=False, separators=(',', ':')) if l in D9 else 'null').replace('__KM__', json.dumps({'ru': 'км', 'ar': 'كم'}.get(l, 'km'), ensure_ascii=False))
    g = CSS + STIL + f'<p class="seo-lede">{t["lede"]}</p><div class="arac-kutu"><div class="arac-sonuc" id="gb-son" hidden></div><div id="gb-ip"></div><ul id="gb-t" aria-live="polite"></ul><form id="gb-form"><input id="gb-g" list="gb-l" autocomplete="off" aria-label="{u["yer"]}" placeholder="{u["yer"]}"><datalist id="gb-l"></datalist><button class="ana">{u["tah"]}</button></form><p id="gb-uy" role="status"></p><p class="not" id="gb-kal"></p></div>'
    sayfa(R, l, SLUG, t, g + sss_html(t['sb'], t['sss']) + js, [faq_ld(t['sss'])])
sitemap(R, SLUG); print(SLUG, len(ip), 'ülke', os.path.getsize(f'{R}/veri/araclar/bilmece.json') // 1024, 'KB', sira[:3])
