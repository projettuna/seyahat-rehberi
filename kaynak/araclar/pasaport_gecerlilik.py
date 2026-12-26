#!/usr/bin/env python3
"""/<dil>/passport-validity/ (11 dil): pasaport süresi gidilecek ülkeye yetiyor mu? (AR-GE 23.12.2026)
Veri veri/araclar/pasaport-gecerlilik.json (pasaport_gecerlilik_veri.py), metin pasaport-gecerlilik-metin.json. Hesap tarayıcıda; girilen tarih hiçbir yere gitmez.
Kullanım: python3 kaynak/araclar/pasaport_gecerlilik.py <depo>"""
import html, json, os, sys
B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
from ortak import sayfa, sitemap, yerel, CSS, faq_ld, sss_html, D11
R = sys.argv[1] if len(sys.argv) > 1 else '.'; SLUG = 'passport-validity'; e = html.escape
D = json.load(open(f'{R}/veri/araclar/pasaport-gecerlilik.json', encoding='utf-8')); K, O = D['k'], D['o']
T = json.load(open(f'{B}/pasaport-gecerlilik-metin.json', encoding='utf-8'))
PAS = [c for c in json.load(open(f'{R}/veri/araclar/vize-harita.json'))['p'] if len(c) == 2]
AD, TAR = yerel(set(PAS) | set(K), {x['d'] for x in K.values()} | {o['k']['d'] for o in O.values()})
# birim: (1 ay, n ay, 1 gün, n gün); "en az" kalıbına uyan hâl
BIR = {'tr': ('1 ay', '{} ay', '1 gün', '{} gün'), 'en': ('1 month', '{} months', '1 day', '{} days'), 'de': ('1 Monat', '{} Monate', '1 Tag', '{} Tage'), 'fr': ('1 mois', '{} mois', '1 jour', '{} jours'),
       'nl': ('1 maand', '{} maanden', '1 dag', '{} dagen'), 'es': ('1 mes', '{} meses', '1 día', '{} días'), 'it': ('1 mese', '{} mesi', '1 giorno', '{} giorni'), 'ru': ('1 месяца', '{} месяцев', '1 дня', '{} дней'),
       'ar': ('شهر واحد', '{} أشهر', 'يوم واحد', '{} يومًا'), 'zh': ('1个月', '{}个月', '1天', '{}天'), 'ja': ('1か月', '{}か月', '1日', '{}日')}
AYR = {'ja': '。', 'zh': '；', 'ar': '؛ '}
def kural(k, l):
    t = T[l]; b = BIR[l]; x = lambda n, u: b[(0 if u == 'a' else 2) + (n > 1)].format(n)
    p = [t['r' + k['r']].replace('{x}', x(k['n'], k['u']) if k.get('n') else '')]
    if k.get('r2'): p.append(t['r' + k['r2']].replace('{x}', x(k['n2'], k['u2'])))
    if k.get('y10'): p.append(t['y10'])
    if k.get('o'): p.append(t['tv'].replace('{k}', t['r' + k['o'][0]].replace('{x}', x(k['o'][1], k['o'][2]))))
    return AYR.get(l, '; ').join(p)
STIL = '''<style>.pg-iki{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px}.pg-iki select,.pg-iki input{width:100%;box-sizing:border-box}
.pg-lis{columns:2 150px;padding-inline-start:18px;margin:6px 0}.arac table.gecer-tablo{width:100%;border-collapse:collapse;font-size:15px}.gecer-tablo th,.gecer-tablo td{text-align:start;padding:8px 6px;border-bottom:1px solid var(--line,rgba(127,127,127,.25));vertical-align:top;overflow-wrap:break-word}.gecer-tablo a.not{overflow-wrap:anywhere}
.gecer-tablo td:last-child,.gecer-tablo th:last-child{width:64px}
@media(max-width:560px){.gecer-tablo thead{display:none}.gecer-tablo tr{display:block;padding:10px 0;border-bottom:1px solid var(--line,rgba(127,127,127,.25))}.gecer-tablo tr[hidden]{display:none}.gecer-tablo td,.gecer-tablo td:last-child{display:block;width:auto;border:0;padding:1px 0}.gecer-tablo td:first-child{font-weight:600}.gecer-tablo td[data-b]::before{content:attr(data-b) " ";color:var(--muted,#666)}}
.pg-ara{width:100%;box-sizing:border-box;margin:0 0 10px}</style>'''
JS = r'''<script>(function(){var V=__V__,U=__U__,LG="__L__",$=function(i){return document.getElementById(i)},P=$("pg-p"),H=$("pg-h"),A=$("pg-a"),Z=$("pg-z"),B=$("pg-b"),W=$("pg-w"),S=$("pg-s"),dn,df;
try{dn=new Intl.DisplayNames([LG],{type:"region"})}catch(e){}try{df=new Intl.DateTimeFormat(LG==="ar"?"ar-u-nu-latn-ca-gregory":LG==="en"?"en-GB":LG,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}catch(e){}
function ad(c){var o=H.querySelector('option[value="'+c+'"]');return o?o.textContent:dn?dn.of(c).replace(/^Соедин.нные/,"Соединённые"):c}
function g(x){return x?new Date(x+"T00:00:00Z"):null}function yaz(d){return df?df.format(d):d.toISOString().slice(0,10)}
function ekle(d,n,u){var x=new Date(d);if(u==="g"){x.setUTCDate(x.getUTCDate()+n);return x}var gun=x.getUTCDate();x.setUTCDate(1);x.setUTCMonth(x.getUTCMonth()+n);var son=new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+1,0)).getUTCDate();x.setUTCDate(Math.min(gun,son));return x}
function kural(p,h){var a=A.value||new Date().toISOString().slice(0,10),r=V.k[h],i,o;for(i in V.o){o=V.o[i];if(o.h.indexOf(h)>=0&&o.p.indexOf(p)>=0&&!(o.son&&a>o.son))r=Object.assign({ab:i==="ab"},o.k)}return r}
function enaz(k,a,z){var m=z,f=function(r,n,u){if(r==="s"||r==="k")return z;return ekle(r==="c"||r==="z"?z:a,n,u)};var x=f(k.r,k.n,k.u);if(x>m)m=x;if(k.r2){x=f(k.r2,k.n2,k.u2);if(x>m)m=x}return m}
function el(t,x,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e}
function hes(){var p=P.value,h=H.value,a=g(A.value),z=g(Z.value),b=g(B.value),w=g(W.value);S.textContent="";
try{sessionStorage.setItem("vt-pg",JSON.stringify({p:p,h:h,a:A.value,z:Z.value,b:B.value,w:W.value}))}catch(e){}
if(a&&z&&z<a){S.appendChild(el("p",U.ters,"kotu"));return}if(w&&b&&w>=b){S.appendChild(el("p",U.wters,"kotu"));return}
if(p&&h&&p===h){S.appendChild(el("p",U.kendi));return}
if(h){var k=kural(p,h)}
if(!h||!a||!z||!b){S.appendChild(el("p",U.eksik))}
else{var m=enaz(k,a,z),eski=k.y10&&w&&w<ekle(a,-120,"a"),yet=b>=m;
 var no=!yet||eski,ing=p&&p!=="GB"&&k.url.indexOf("www.gov.uk/foreign")>0&&b<ekle(a,6,"a"),bel=!no&&(k.r==="k"||ing);S.appendChild(el("p",ad(h)+": "+(no?U.no:bel?U.bak:U.ok),"buyuk "+(no?"kotu":bel?"":"iyi")));
 if(k.r!=="k")S.appendChild(el("p",U.enaz.replace("{d}",yaz(m)).replace("..",".")));if(eski)S.appendChild(el("p",U.eski));else if(k.y10&&!w)S.appendChild(el("p",U.vgir));if(no)S.appendChild(el("p",U.yen));
 if(ing&&!no)S.appendChild(el("p",U.gbk));
 if(k.r==="b"||k.r==="z"||k.r==="k")S.appendChild(el("p",U[k.r+"k"]))}
if(h){var q=el("p",U.kural+": "+(k.ab?U.ab:k.t));S.appendChild(q);var f=el("p","","not");f.appendChild(document.createTextNode(U.kay+": "));var y=el("a",k.url.split("/")[2].replace("www.",""));y.href=k.url;y.target="_blank";y.rel="noopener";f.appendChild(y);f.appendChild(document.createTextNode(" · "+U.kon+": "+yaz(g(k.d))));
 if(V.u.indexOf(h)>=0){f.appendChild(document.createTextNode(" · "));var s=el("a",U.ulke);s.href=["",LG,"ulke-"+h.toLowerCase(),""].join("/");f.appendChild(s)}S.appendChild(f)}
if(a&&z&&b){var L=Object.keys(V.k).filter(function(c){if(c===p)return false;var k=kural(p,c);return k.r!=="k"&&(b<enaz(k,a,z)||(k.y10&&w&&w<ekle(a,-120,"a")))}).map(ad).sort(function(x,y){return x.localeCompare(y,LG)});
 if(!L.length)S.appendChild(el("p",U.lisyok));else{var d=el("details","","arac-sss");d.appendChild(el("summary",U.lis+" ("+L.length+")"));var ul=el("ul","","pg-lis");L.forEach(function(x){ul.appendChild(el("li",x))});d.appendChild(ul);S.appendChild(d)}}}
[P,H,A,Z,B,W].forEach(function(x){x.addEventListener("change",hes)});
try{var q=new URLSearchParams(location.search),c=(q.get("c")||"").toUpperCase(),r=JSON.parse(localStorage.getItem("vt-rota")||"null"),p0=r&&r.sel?r.from:"";if(V.k[c])H.value=c;if(/^[A-Z]{2}$/.test(p0)&&P.querySelector('option[value="'+p0+'"]'))P.value=p0}catch(e){}try{var o=JSON.parse(sessionStorage.getItem("vt-pg")||"null");if(o){A.value=o.a;Z.value=o.z;B.value=o.b;W.value=o.w;if(!H.value&&V.k[o.h])H.value=o.h}}catch(e){}
document.addEventListener("vt-pasaport",function(e){if(P.querySelector('option[value="'+e.detail+'"]')){P.value=e.detail;hes()}});hes();
function s(x){return x.toLocaleLowerCase(LG).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i")}var q2=$("pg-ara"),tr=[].slice.call(document.querySelectorAll(".gecer-tablo tbody tr"));q2.addEventListener("input",function(){var a=s(q2.value.trim());tr.forEach(function(r){r.hidden=!!a&&s(r.cells[0].textContent).indexOf(a)<0})})})();</script>'''
UL = [c for c in K if os.path.exists(f'{R}/en/ulke-{c.lower()}/index.html')]
# Ana sayfanın yolculuk kartı (26.12.2026): kural cümlesi dil başına küçük dosya; kaynak bağlantısı pasaport-gecerlilik.json'da.
os.makedirs(f'{R}/veri/araclar/pasaport-kural', exist_ok=True)
for l in D11:
    m = {'k': {c: kural(k, l) for c, k in K.items()}, 'o': {i: o['k'].get('nt', {}).get(l) or kural(o['k'], l) for i, o in O.items()}, 'ab': T[l]['ab']}
    open(f'{R}/veri/araclar/pasaport-kural/{l}.json', 'w', encoding='utf-8').write(json.dumps(m, ensure_ascii=False, separators=(',', ':')) + '\n')
ay6 = sum(1 for k in K.values() if (k.get('n'), k.get('u')) == (6, 'a'))
for l in D11:
    f = {'{n}': str(len(K)), '{a}': str(ay6), '{k}': str(len(O['abd']['p']))}
    def d(x):
        if isinstance(x, list): return [d(y) for y in x]
        for a, b in f.items(): x = x.replace(a, b)
        return x
    t = {k: d(v) for k, v in T[l].items()}; ad = AD[l]
    sr = lambda cs: sorted(cs, key=lambda c: SIRA[l][c])
    if l == D11[0]:
        import subprocess
        SIRA = json.loads(subprocess.run(['node', '-e', 'const a=JSON.parse(require("fs").readFileSync(0)),o={};for(const l in a){o[l]={};Object.keys(a[l]).sort((x,y)=>a[l][x].localeCompare(a[l][y],l)).forEach((c,i)=>o[l][c]=i)}console.log(JSON.stringify(o))'], input=json.dumps(AD), capture_output=True, text=True, check=True).stdout)
    opt = lambda cs: f'<option value="">{e(t["sec"])}</option>' + ''.join(f'<option value="{c}">{e(ad[c])}</option>' for c in sr(cs))
    alan = lambda i, et, ic: f'<div><label for="pg-{i}">{e(et)}</label>{ic}</div>'
    tarih = lambda i: f'<input type="date" id="pg-{i}">'
    v = {'k': {c: {**{a: b for a, b in k.items() if a in ('r', 'n', 'u', 'r2', 'n2', 'u2', 'y10', 'url', 'd')}, 't': kural(k, l) + (AYR.get(l, '; ') + t['sf'].replace('{p}', str(k['p'])) if k.get('p') else '')} for c, k in K.items()},
         'o': {i: {**o, 'k': {**{a: b for a, b in o['k'].items() if a != 'nt'}, 't': o['k'].get('nt', {}).get(l) or kural(o['k'], l)}} for i, o in O.items()}, 'u': UL}
    u = {k: t[k] for k in 'eksik ters wters ok no bak enaz yen eski vgir kendi bk zk kk kural kay kon ulke lis lisyok ab gbk'.split()}
    js = JS.replace('__V__', json.dumps(v, ensure_ascii=False, separators=(',', ':'))).replace('__U__', json.dumps(u, ensure_ascii=False, separators=(',', ':'))).replace('__L__', l)
    g = CSS + STIL + f'<p class="seo-lede">{e(t["lede"])}</p><div class="arac-kutu"><div class="pg-iki">' + alan('p', t['pas'], f'<select id="pg-p">{opt(PAS)}</select>') + alan('h', t['hed'], f'<select id="pg-h">{opt(K)}</select>') + \
        alan('a', t['gel'], tarih('a')) + alan('z', t['don'], tarih('z')) + alan('b', t['bit'], tarih('b')) + alan('w', t['ver'], tarih('w')) + f'</div><div class="arac-sonuc" id="pg-s" aria-live="polite"><p>{e(t["eksik"])}</p></div></div>'
    g += f'<p>{e(t["gb"])}</p><p>{e(t["hav"])}</p><h2>{e(t["tab"])}</h2><input class="pg-ara" id="pg-ara" type="search" autocomplete="off" placeholder="{e(t["ara"])}" aria-label="{e(t["ara"])}">'
    g += f'<table class="gecer-tablo"><thead><tr><th>{e(t["tu"])}</th><th>{e(t["tk"])}</th><th>{e(t["tp"])}</th></tr></thead><tbody>'
    for c in sr(K):
        k = K[c]; a = f'<a href="/{l}/ulke-{c.lower()}/">{e(ad[c])}</a>' if c in UL else e(ad[c])
        g += f'<tr><td>{a}</td><td>{e(kural(k, l))} <a class="not" href="{e(k["url"])}" target="_blank" rel="noopener" aria-label="{e(t["kay"])}: {e(ad[c])}">{e(k["url"].split("/")[2].replace("www.", ""))}</a></td><td{f' data-b="{e(t["tp"])}"' if k.get("p") else ""}>{k.get("p", "")}</td></tr>'
    g += f'</tbody></table><p>{e(t["ab"])}</p><p class="not">{e(t["kon"])}: <time datetime="{D["kontrol"]}">{e(TAR[l][D["kontrol"]])}</time>{"。" if l in ("ja", "zh") else ". "}{e(t["lis2"])}</p>' + sss_html(t['sb'], t['sss']) + js
    sayfa(R, l, SLUG, t, g, [faq_ld(t['sss'])], diller=D11)
sitemap(R, SLUG, diller=D11); print(SLUG, len(K), 'ülke,', ay6, 'altı ay kuralı')
