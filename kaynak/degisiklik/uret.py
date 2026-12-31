#!/usr/bin/env python3
"""Kural değişikliği takvimi (/<dil>/ne-degisti/, 11 dil; ICS ve RSS dahil) ve Instagram bağlantı sayfası (/ig/) üretici (14.12.2026, takvim 23.12.2026).
Depo kökünde çalıştırın: python3 kaynak/degisiklik/uret.py
- Elle kayıt: kaynak/degisiklik/kayitlar.json (11 dil, resmî kaynak + kontrol tarihi). Metin: metin.json. Instagram: ig.json.
- Kendiliğinden kayıt: veri/rotalar'daki gecerli_baslangic / gecerli_bitis alanları (vize verisi değişince yeniden çalıştırmak yeter); hangi kaynağın hangi kayda ait olduğu KAY'da.
- Takvim: /<dil>/ne-degisti/kurallar.ics (webcal aboneliği), haber akışı rss.xml. /ig/ noindex, sitemap'te yok.
uret.js tüm siteyi yeniden ürettiğinde bu betik ondan sonra yeniden çalıştırılmalı."""
import collections, datetime, glob, html, json, os, re, subprocess, sys
sys.path.insert(0, 'kaynak/araclar')
from ortak import sayfa, sitemap, yerel, D11, CSS as ACSS
SITE = 'https://verotrip.com'; SLUG = 'ne-degisti'; BUGUN = datetime.date.today().isoformat()
E = lambda s: html.escape(str(s), quote=True)
D = json.load(open('kaynak/degisiklik/kayitlar.json', encoding='utf-8'))
IG = json.load(open('kaynak/degisiklik/ig.json', encoding='utf-8'))
T = json.load(open('kaynak/degisiklik/metin.json', encoding='utf-8'))
CSS = ('<style>.nd{border:1px solid var(--line,rgba(127,127,127,.25));border-radius:14px;padding:14px 16px;margin:14px 0}'
       '.nd h3{margin:4px 0 8px;font-size:18px;line-height:1.3}.nd-et{display:inline-block;font-size:13px;font-weight:600;padding:2px 10px;border-radius:999px;background:var(--accent-soft,rgba(11,92,173,.1));color:var(--accent,#0b5cad);margin-inline-end:8px}'
       '.nd-t{font-size:14px;color:var(--muted,#666)}.nd p{margin:6px 0}.nd summary{cursor:pointer}.nd[hidden]{display:none}.nd .not{overflow-wrap:anywhere}.nd-abo a,.nd-abo button{margin:0 8px 8px 0}'
       '.ig{list-style:none;padding:0;margin:12px 0}.ig li{margin:10px 0}.ig a.ig-k{display:block;border:1px solid var(--line,rgba(127,127,127,.25));border-radius:14px;padding:14px 16px;text-decoration:none;color:inherit}'
       '.ig a.ig-k b{display:block;font-size:17px}.ig a.ig-k span{font-size:14px;color:var(--muted,#666)}.ig-tr{font-size:14px;margin:4px 4px 0}</style>')
def patch(src, path, lang, title, desc, body, alts=None, noindex=False, ld=None):
    s = src
    if lang != re.search(r'<html lang="(\w+)"', s).group(1): raise SystemExit('kalıp dili uyuşmuyor')
    s = re.sub(r'<title>.*?</title>', '<title>' + E(title) + '</title>', s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="' + E(desc) + '">', s, count=1)
    if noindex:
        s = re.sub(r'<link rel="canonical" href="[^"]*">\n?', '<meta name="robots" content="noindex,follow">\n', s, count=1)
        s = re.sub(r'(<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?)+', '', s, count=1)
        s = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', '', s, count=1, flags=re.S)
    else:
        s = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="' + SITE + path + '">', s, count=1)
        s = re.sub(r'(<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?)+', ''.join('<link rel="alternate" hreflang="%s" href="%s%s">\n' % (h, SITE, u) for h, u in alts), s, count=1)
        s = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>', s, count=1, flags=re.S)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="' + E(title) + '">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="' + E(desc) + '">', s, count=1)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="' + SITE + path + '">', s, count=1)
    s = re.sub(r'window\.VT_PAGE=\{.*?\};', lambda m: 'window.VT_PAGE=' + json.dumps({"path": path, "key": "__yok", "title": title}, ensure_ascii=False) + ';', s, count=1)
    s, n = re.subn(r'<div class="wrap" id="seoblok">.*?</article></div>', lambda m: '<div class="wrap" id="seoblok"><article class="seo">' + body + '</article></div>', s, count=1, flags=re.S)
    if n != 1: raise SystemExit('seoblok bulunamadı: ' + path)
    return s

# 1) Takvim kayıtları
# hedef -> kaynak sırası (veri/rotalar/<hedef>.json kaynaklar); (hedef, pasaport) varsa o geçerli
KAY = {'AL': [0, 1], ('PH', 'CN'): [3, 4], ('PH', 'TW'): [5], ('AL', 'KW'): [2], 'AZ': [0], 'BR': [2], 'BY': [0], 'CN': [1, 2], 'KR': [1, 3, 4], ('KR', 'CA'): [1], 'MN': [1, 0], ('MN', 'KR'): [6], ('MN', 'GB'): [5], 'MY': [5], ('RU', 'CN'): [3, 2], ('RU', 'VN'): [5], 'TR': [0], 'UA': [1], 'VN': [0, 1], ('VN', '2028-08-14'): [1], 'TW': [0]}
EN_KAY = {'https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa': 'Republic of Türkiye Ministry of Foreign Affairs: visa information for foreigners'}
gr = collections.OrderedDict()
for f in sorted(glob.glob('veri/rotalar/??.json')):
    d = json.load(open(f, encoding='utf-8')); h = d['hedef']
    for p, v in sorted((d.get('pasaportlar') or {}).items()):
        if not isinstance(v, dict) or p == 'MP' or (h, p) in (('TR', 'CY'), ('TW', 'RU')): continue  # MP ayrı pasaport vermez; TR-CY'de o gün biten sınırda vizedir, e-vize yeni kural değil; TW-RU'da biten muafiyet değil e-vize başvuru dönemi
        bit = v.get('gecerli_bitis'); bas = v.get('gecerli_baslangic')
        if not bit and not bas: continue
        n = v.get('not') or {}
        if set(D11) - set(n):  # Türkiye'nin MFA notları yalnız TR+EN; başlangıç kaydında genel cümle yazılır, bitiş kaydı not olmadan girmez
            if bit: raise SystemExit('%s-%s notu 11 dilde değil' % (h, p))
            n = {l: T[l]['ayr'] for l in D11}
        gun = str(v.get('sure') or '')  # notta kalış süresi yoksa eklenir
        if gun.isdigit() and not re.search(r'\b%s days' % gun, n['en']): n = {l: n[l] + ('' if l in ('zh', 'ja') else ' ') + T[l]['sure'].replace('{n}', gun) for l in D11}
        gr.setdefault((h, bit or bas, 'v' if bit and h != 'KR' else 'k' if bit else {'vizesiz': 'bv', 'evize': 'be', 'vize': 'bx'}[v['durum']], n['en'], tuple(KAY.get((h, p)) or KAY.get((h, bit)) or KAY[h])), []).append((p, n, d))
KY = []
for (h, tar, kal, _, ks), g in gr.items():
    n, d = g[0][1], g[0][2]; ps = [x[0] for x in g]
    KY.append(dict(id='-'.join((h, tar, kal, ps[0])).lower(), tarih=tar, tur='vize', ulke=h, p=ps, kal=kal, m=n,
                   kaynaklar=[dict(d['kaynaklar'][i], ad=EN_KAY.get(d['kaynaklar'][i]['url'], d['kaynaklar'][i]['ad'])) for i in ks], kontrol=max(d['son_kontrol'], D['vize_kontrol'].get('-'.join((h, tar, kal, ps[0])).lower(), ''))))
KY += D['kayitlar']
KY.sort(key=lambda k: (k['tarih'], k['ulke'], k['id']))
if len({k['id'] for k in KY}) != len(KY): raise SystemExit('aynı kimlikli iki kayıt var')
# kaydın takvime ilk girdiği gün (RSS sırası); elle dokunulmaz
EY = 'kaynak/degisiklik/eklendi.json'; ek = json.load(open(EY)) if os.path.exists(EY) else {}
ek = {k['id']: ek.get(k['id'], BUGUN) for k in KY}; json.dump(ek, open(EY, 'w'), indent=0, sort_keys=True)
PAS = [c for c in json.load(open('veri/araclar/vize-harita.json'))['p'] if len(c) == 2]
# Yalnız bir kısım pasaportu etkileyen genel kayıtlar (denetim O4, 24.12.2026): pasaport seçilince ötekilere gösterilmez; liste vize verisinden çıkar.
def _durum(h, *d): return {p for p, v in json.load(open('veri/rotalar/%s.json' % h, encoding='utf-8'))['pasaportlar'].items() if isinstance(v, dict) and v.get('durum') in d}
_AB = set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH'.split())
KIM = {'kz-eta-2027-07': sorted(_durum('KZ', 'vizesiz') - {'KZ'}), 'etias-2027': sorted(_durum('schengen', 'vizesiz') - _AB), 'gb-eta-ucret-2026-04': sorted(_durum('GB', 'on_izin')),
       'ees-2026-04': sorted(set(PAS) - _AB), 'cn-parmak-2027-12': sorted(_durum('CN', 'vize', 'evize')), 'th-30gun-2026-09': sorted(_durum('TH', 'vizesiz'))}
for _k, _v in KIM.items():
    if len(_v) < 20: raise SystemExit('%s: pasaport listesi beklenenden kısa (%d)' % (_k, len(_v)))
AD, TAR = yerel(set(PAS) | {k['ulke'] for k in KY} | {p for k in KY if k['p'] != '*' for p in k['p']}, {k['tarih'] for k in KY} | {k['kontrol'] for k in KY} | {BUGUN})
son_kontrol = max(k['kontrol'] for k in KY)
def baslik(k, l):
    t = T[l]; c = t['sch'] if k['ulke'] == 'EU' else AD[l][k['ulke']]
    return c + ('：' if l in ('zh', 'ja') else ': ') + (t[k['kal']].replace('{d}', TAR[l][k['tarih']]) + ((' (%s)' if l not in ('zh', 'ja') else '（%s）') % ', '.join(sorted(AD[l][p] for p in k['p'])) if len(k['p']) < 4 else '') if k.get('kal') else k['b'][l])
def kayit(k, l):
    t = T[l]; ps = sorted((AD[l][p] for p in k['p'])) if k['p'] != '*' else []
    et = E(t['her']) if k['p'] == '*' else E(', '.join(ps)) if len(ps) <= 8 else '<details><summary>%s %s</summary>%s</details>' % (E(', '.join(ps[:5])), E(t['ve'].replace('{n}', str(len(ps) - 5))), E(', '.join(ps[5:])))
    zam = '' if k.get('belirsiz') else '<time datetime="%s">%s</time>' % (k['tarih'], E(TAR[l][k['tarih']]))
    h = '<section class="nd" id="%s" data-t="%s"%s data-p="%s"><p class="nd-t"><span class="nd-et">%s</span>%s</p><h3>%s</h3><p>%s</p>' % (E(k['id']), k['tarih'], ' data-b="1"' if k.get('belirsiz') else '', ' '.join(KIM[k['id']]) if k['id'] in KIM else '*' if k['p'] == '*' else ' '.join(k['p']), E(t['tur'][k['tur']]), zam, E(baslik(k, l)), E(k['m'][l]))
    h += ('<div><b>%s:</b> %s</div>' if '<details>' in et else '<p><b>%s:</b> %s</p>') % (E(t['etk']), et)
    h += '<p class="not">%s: %s · %s: %s' % (E(t['kay']), ' · '.join('<a href="%s" target="_blank" rel="noopener">%s</a>' % (E(s['url']), E(s['ad'])) for s in k['kaynaklar']), E(t['kon']), E(TAR[l][k['kontrol']]))
    if k['ulke'] != 'EU' and os.path.exists('%s/ulke-%s/index.html' % (l, k['ulke'].lower())): h += ' · <a href="/%s/ulke-%s/">%s</a>' % (l, k['ulke'].lower(), E(t['ulke']))
    elif k['id'].startswith('etias'): h += ' · <a href="/%s/etias-eta/">ETIAS</a>' % l
    return h + '</p></section>'
def write(rel, s):
    os.makedirs(os.path.dirname(rel), exist_ok=True)
    open(rel, 'w', encoding='utf-8', newline='').write(s.replace('Соединенн', 'Соединённ'))
def kat(s):  # RFC 5545 satır katlama (75 bayt)
    o, b = [], s.encode()
    while len(b) > 73:
        n = 73
        while b[n] & 0xC0 == 0x80: n -= 1
        o.append(b[:n].decode()); b = b[n:]
    return '\r\n '.join(o + [b.decode()])
def kac(s): return s.replace('\\', '\\\\').replace(';', '\\;').replace(',', '\\,').replace('\n', '\\n')
SIRA = json.loads(subprocess.run(['node', '-e', 'const [a,p]=JSON.parse(require("fs").readFileSync(0)),o={};for(const l in a)o[l]=[...p].sort((x,y)=>a[l][x].localeCompare(a[l][y],l));console.log(JSON.stringify(o))'], input=json.dumps([AD, PAS]), capture_output=True, text=True, check=True).stdout)
JS = '''<script>(function(){var LG="__L__",$=function(i){return document.getElementById(i)},P=$("nd-p"),K=[].slice.call(document.querySelectorAll(".nd")),B=new Date().toISOString().slice(0,10);
var gec=$("nd-gec");K.forEach(function(k){if(!k.dataset.b&&k.dataset.t<B&&k.parentNode!==gec)gec.insertBefore(k,gec.firstChild)});
function uy(k){return !P.value||k.dataset.p==="*"||k.dataset.p.split(" ").indexOf(P.value)>=0}
function s(){var n=0;K.forEach(function(k){var g=uy(k);k.hidden=!g;if(g&&k.parentNode.id==="nd-yak")n++});$("nd-yok").hidden=n>0}
P.addEventListener("change",s);try{var q=new URLSearchParams(location.search).get("p"),r=JSON.parse(localStorage.getItem("vt-rota")||"null"),p=q||(r&&r.sel?r.from:"");if(p&&P.querySelector('option[value="'+p.replace(/[^A-Z]/g,"")+'"]'))P.value=p}catch(e){}s();
document.addEventListener("vt-pasaport",function(e){if(P.querySelector('option[value="'+e.detail+'"]')){P.value=e.detail;s()}});
$("nd-indir").addEventListener("click",function(){var x=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//VeroTrip//Rule changes//"+LG.toUpperCase(),"CALSCALE:GREGORIAN"],f=function(a){return a.replace(/[\\\\;,]/g,"\\\\$&")};
K.forEach(function(k){if(k.hidden||k.parentNode.id!=="nd-yak")return;var d=k.dataset.t.replace(/-/g,"");x.push("BEGIN:VEVENT","UID:"+k.id+"@verotrip.com","DTSTAMP:"+new Date().toISOString().replace(/[-:]|\\.\\d+/g,""),"DTSTART;VALUE=DATE:"+d,"SUMMARY:"+f(k.querySelector("h3").textContent),"URL:"+location.origin+location.pathname+"#"+k.id,"END:VEVENT")});x.push("END:VCALENDAR");
var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([x.join("\\r\\n")+"\\r\\n"],{type:"text/calendar"}));a.download="verotrip-"+(P.value||"all").toLowerCase()+".ics";document.body.appendChild(a);a.click();a.remove()})})();</script>'''
for l in D11:
    t, path = T[l], '/%s/%s/' % (l, SLUG)
    yak = [k for k in KY if not k.get('belirsiz') and k['tarih'] >= BUGUN]; bel = [k for k in KY if k.get('belirsiz')]
    gec = [k for k in reversed(KY) if not k.get('belirsiz') and k['tarih'] < BUGUN]
    g = ACSS + CSS + '<p class="seo-lede">%s</p><div class="arac-kutu"><label for="nd-p">%s</label><select id="nd-p"><option value="">%s</option>%s</select></div>' % (E(t['lede']), E(t['pas']), E(t['hep']), ''.join('<option value="%s">%s</option>' % (c, E(AD[l][c])) for c in SIRA[l]))
    g += '<h2>%s</h2><p id="nd-yok" hidden>%s</p><div id="nd-yak">%s</div>' % (E(t['yak']), E(t['yok']), ''.join(kayit(k, l) for k in yak))
    g += '<h2>%s</h2><p>%s</p><p class="nd-abo"><a href="webcal://verotrip.com%skurallar.ics">%s</a> <button type="button" id="nd-indir">%s</button> <a href="%srss.xml">%s</a></p>' % (E(t['abo']), E(t['abot']), path, E(t['abob']), E(t['indir']), path, E(t['rss']))
    if bel: g += '<h2>%s</h2><div id="nd-bel">%s</div>' % (E(t['bel']), ''.join(kayit(k, l) for k in bel))
    g += '<h2>%s</h2><div id="nd-gec">%s</div>' % (E(t['gec']), ''.join(kayit(k, l) for k in gec))
    g += '<p>%s</p><p class="seo-kaynak">%s: <time datetime="%s">%s</time></p>' % (E(t['not']), E(t['son']), son_kontrol, E(TAR[l][son_kontrol]))
    g += JS.replace('__L__', l)
    sayfa('.', l, SLUG, {**t, 'tip': 'WebPage'}, g, [], diller=D11)
    p = path[1:] + 'index.html'; s = open(p, encoding='utf-8').read()
    s = s.replace('</head>', '<link rel="alternate" type="application/rss+xml" title="%s" href="%srss.xml">\n</head>' % (E(t['baslik']), path), 1); open(p, 'w', encoding='utf-8').write(s)
    damga = son_kontrol.replace('-', '') + 'T000000Z'
    ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//VeroTrip//Rule changes//' + l.upper(), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + kac('VeroTrip: ' + t['baslik']), 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D']
    for k in KY:
        if k.get('belirsiz'): continue
        g1 = datetime.date.fromisoformat(k['tarih']); pn = '' if k['p'] == '*' else t['etk'] + ': ' + ', '.join(sorted(AD[l][x] for x in k['p'])) + '\n'
        ics += ['BEGIN:VEVENT', 'UID:%s@verotrip.com' % k['id'], 'DTSTAMP:' + damga, 'DTSTART;VALUE=DATE:' + g1.strftime('%Y%m%d'), 'DTEND;VALUE=DATE:' + (g1 + datetime.timedelta(1)).strftime('%Y%m%d'), 'SUMMARY:' + kac(baslik(k, l)),
                'DESCRIPTION:' + kac(k['m'][l] + '\n' + pn + t['kay'] + ': ' + k['kaynaklar'][0]['url'] + '\n' + t['kon'] + ': ' + TAR[l][k['kontrol']]), 'URL:%s%s#%s' % (SITE, path, k['id']), 'TRANSP:TRANSPARENT', 'END:VEVENT']
    write(path[1:] + 'kurallar.ics', '\r\n'.join(kat(x) for x in ics + ['END:VCALENDAR']) + '\r\n')
    rfc = lambda d: datetime.date.fromisoformat(d).strftime('%a, %d %b %Y 00:00:00 +0000')
    oge = ''.join('<item><title>%s</title><link>%s%s#%s</link><guid isPermaLink="false">%s</guid><pubDate>%s</pubDate><description>%s</description></item>\n' % (E(baslik(k, l)), SITE, path, k['id'], k['id'], rfc(ek[k['id']]), E(k['m'][l])) for k in sorted(KY, key=lambda k: (ek[k['id']], k['tarih']), reverse=True)[:50])
    write(path[1:] + 'rss.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>VeroTrip: %s</title><link>%s%s</link><atom:link href="%s%srss.xml" rel="self" type="application/rss+xml"/><description>%s</description><language>%s</language><lastBuildDate>%s</lastBuildDate>\n%s</channel></rss>\n' % (E(t['baslik']), SITE, path, SITE, path, E(t['desc']), l, rfc(son_kontrol), oge))
sitemap('.', SLUG, diller=D11)

# 2) /ig/ (İngilizce önde, Türkçe bağlantı altta; noindex)
def utm(u, gid): return u + '?utm_source=instagram&utm_medium=social&utm_campaign=' + gid
li = []
for g in IG['gonderiler']:
    if not os.path.exists('en/%s/index.html' % g['yol']): raise SystemExit('sayfa yok: en/' + g['yol'])
    tr = '<p class="ig-tr"><a href="%s" lang="tr">Türkçe: %s</a></p>' % (E(utm('/tr/' + g['yol'], g['id'])), E(g['tr'])) if os.path.exists('tr/%s/index.html' % g['yol']) else ''
    li.append('<li data-t="%s"><a class="ig-k" href="%s"><b>%s</b><span>verotrip.com</span></a>%s</li>' % (g['tarih'], E(utm('/en/' + g['yol'], g['id'])), E(g['en']), tr))
nd = 'ig-ne-degisti'
li.append('<li><a class="ig-k" href="%s"><b>Travel rule change calendar</b><span>verotrip.com</span></a><p class="ig-tr"><a href="%s" lang="tr">Türkçe: Kural değişikliği takvimi</a></p></li>' % (E(utm('/en/ne-degisti/', nd)), E(utm('/tr/ne-degisti/', nd))))
li.append('<li><a class="ig-k" href="%s"><b>Country guides</b><span>verotrip.com</span></a><p class="ig-tr"><a href="%s" lang="tr">Türkçe: Ülke rehberleri</a></p></li>' % (E(utm('/en/ulkeler/', 'ig-ulkeler')), E(utm('/tr/ulkeler/', 'ig-ulkeler'))))
gizle = '<script>(function(){var d=new Date(),b=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);document.querySelectorAll(".ig li[data-t]").forEach(function(x){if(x.getAttribute("data-t")>b)x.remove()})})();</script>'
body = CSS + '<h1>VeroTrip on Instagram</h1><p class="seo-lede">The pages behind our latest posts, newest first. <span lang="tr">Son gönderilerimizin sayfaları, en yeni üstte.</span></p><ul class="ig">' + ''.join(li) + '</ul>' + gizle + '<p class="seo-kaynak"><a href="https://www.instagram.com/verotrip.official/" rel="noopener">@verotrip.official</a></p>'
src = open('en/cerez/index.html', encoding='utf-8').read()
write('ig/index.html', patch(src, '/ig/', 'en', 'VeroTrip on Instagram: latest posts', 'Links to the VeroTrip pages behind our latest Instagram posts.', body, noindex=True))

# 3) Uyarı akışı (/uyarilar.json, 24.12.2026): gezi planı uyarısı (vt.js krBak), eski Seyahatim modülü ve bildirim motoru buradan okur.
# Yalnız başlık yazılır (dosya her ziyaretçinin önbelleğine iner); ayrıntı takvim sayfasındadır. Tarihi belirsiz ve 90 günden eski kayıt girmez.
# pasaport yoksa herkes içindir; bitis=1 kuralın son günü demektir. "elle" kayıtlara (kitle alanı olanlar) dokunulmaz.
SCH = 'AT BE BG HR CZ DK EE FI FR DE GR HU IS IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE CH'.split()
ESKI = (datetime.date.today() - datetime.timedelta(90)).isoformat()
A = json.load(open('uyarilar.json', encoding='utf-8')); A['kayitlar'] = [k for k in A['kayitlar'] if 'kitle' in k or k.get('elle')]  # elle: acil uyarı (kayitlar.json'da yok)
for k in A['kayitlar']:
    if k.get('kitle') == 'tr': k['pasaport'] = ['TR']
for k in KY:
    if k.get('belirsiz') or k['tarih'] < ESKI: continue
    r = dict(id=k['id'], tarih=k['tarih'], eklendi=ek[k['id']], ulke=SCH if k['ulke'] == 'EU' else [k['ulke']], onem='orta', modul=k['tur'],
             baslik={l: baslik(k, l).replace('Соединенн', 'Соединённ') for l in D11}, kaynak=k['kaynaklar'][0]['url'], kaynak_adi=k['kaynaklar'][0]['ad'])
    ps = KIM.get(k['id']) or (k['p'] if k['p'] != '*' else None)
    if ps: r['pasaport'] = ps
    if k.get('kal') in ('v', 'k') or k['id'] in ('cn-parmak-2027-12', 'do-pasaport-2027-12'): r['bitis'] = 1
    A['kayitlar'].append(r)
A['guncelleme'] = max(son_kontrol, A['guncelleme'])
open('uyarilar.json', 'w', encoding='utf-8').write(json.dumps(A, ensure_ascii=False, separators=(',', ':')).replace('{"id"', '\n{"id"') + '\n')

print('ne-degisti:', len(KY), 'kayıt (', len(KY) - len(D['kayitlar']), 'vize verisinden ), 11 dil; ig:', len(IG['gonderiler']), 'gönderi')
