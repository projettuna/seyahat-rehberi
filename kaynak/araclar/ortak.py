"""Ücretsiz araç sayfaları için ortak kalıp (18.12.2026). Kalıp: aynı dildeki /kunye/ sayfası (baş, kabuk, altbilgi),
hakkimizda.py ile aynı yöntem. Araç gövdesi <div class="wrap" id="seoblok"> içine yazılır; etkileşim satır içi betikle
(CSP 'unsafe-inline' izinli, dış kaynak yok). Sayfalar 11 dilde (diller=D11). Yeni araç türü kaynak/seo/dizin.js TUR listesine eklenmeli."""
import atexit, html, json, os, re, sys, datetime
BUGUN = datetime.date.today().isoformat()

D11 = ('tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'); D9 = D11[2:]

# ---- 9 dilin metinleri (23.12.2026) ----
# TR ve EN metni üreteçlerin içindedir; öbür 9 dil kaynak/araclar/ceviri/<dil>.json = {İngilizce metin: çeviri}.
# Anahtar İngilizce metnin kendisidir: İngilizcesi değişen cümle o dillerde yeniden çevrilene kadar İngilizce görünür ve üreteç uyarır.
# Eksikleri çıkarma, ekleme, denetleme: python3 kaynak/araclar/ceviri.py (başında kullanım yazar).
_KLASOR = os.path.dirname(os.path.abspath(__file__)); _KAT = {}; EKSIK = {}; _ARAC = os.path.basename(sys.argv[0])[:-3]
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from tek_kelime import tek
from araclar.bicim import bicimle

def kat(l):
    if l not in _KAT:
        f = f'{_KLASOR}/ceviri/{l}.json'; _KAT[l] = json.load(open(f, encoding='utf-8')) if os.path.exists(f) else {}
    return _KAT[l]

def cev(l, x):
    """İngilizce metni (ya da metin içeren sözlük/listeyi) l diline çevirir; site içi /en/ bağlantılarını o dile döndürür."""
    if isinstance(x, dict): return {k: cev(l, v) for k, v in x.items()}
    if isinstance(x, (list, tuple)): return type(x)(cev(l, v) for v in x)
    if not isinstance(x, str) or l == 'en' or re.match(r'https?://', x): return x
    if x == REKLAM['en']: return REKLAM[l]
    if not re.search(r'[A-Za-z]{2}', x):  # sözcük yok: "€56 / €65" gibi tutarlar dilin yazımına çevrilir
        return re.sub(r'([€£])(\d[\d,]*(?:\.\d+)?)(?:–(\d[\d,]*(?:\.\d+)?))?', lambda m: kalip(l, m[1]).replace('{x}', '–'.join(sayi(l, float(y.replace(',', '')), len(y.split('.')[1]) if '.' in y else 0) for y in m.groups()[1:] if y)), x)
    k = kat(l); c = k.get(f'{_ARAC}::{x}', k.get(x))  # "butce::Low" gibi araca özel karşılık önce gelir
    if c is None: EKSIK.setdefault(x, set()).add(l); c = x
    return c.replace('href="/en/', f'href="/{l}/').replace('verotrip.com/en/', f'verotrip.com/{l}/')

def _cift(tr, en):
    """Çevirmene Türkçesi de görünsün diye İngilizce-Türkçe çiftleri dosyaya yazar (yalnız ceviri.py cikar koşarken)."""
    f = os.environ.get('ARAC_CIFT')
    if not f: return
    if isinstance(en, dict): [_cift(tr[k], en[k]) for k in en if k in tr]
    elif isinstance(en, (list, tuple)): [_cift(a, b) for a, b in zip(tr, en)]
    elif isinstance(en, str) and en != tr: open(f, 'a', encoding='utf-8').write(json.dumps([en, tr], ensure_ascii=False) + '\n')

def iki(l, o):
    """Veri dosyalarındaki {"tr":…, "en":…} alanı: istenen dilde."""
    if l == 'de' and 'tr' in o: _cift(o['tr'], o['en'])
    return o[l] if l in o else cev(l, o['en'])

def tum(T):
    """T = {'tr':…, 'en':…} → 11 dil (9'u İngilizceden)."""
    _cift(T['tr'], T['en'])
    return {**T, **{l: cev(l, T['en']) for l in D9}}

@atexit.register
def _eksik_yaz():
    if not EKSIK: return
    print(f'UYARI: {len(EKSIK)} İngilizce metnin çevirisi eksik (kaynak/araclar/ceviri); o dillerde İngilizcesi yazıldı')
    f = os.environ.get('ARAC_EKSIK')
    if f: open(f, 'a', encoding='utf-8').write(''.join(json.dumps([os.path.basename(sys.argv[0]), k, sorted(v)], ensure_ascii=False) + '\n' for k, v in EKSIK.items()))

LOC = {**{l: l for l in D11}, 'tr': 'tr-TR', 'en': 'en-GB', 'ar': 'ar-u-nu-latn-ca-gregory'}  # tarayıcıdaki Intl yereli
KKTC = {'tr': 'KKTC', 'en': 'Northern Cyprus (TRNC)', 'de': 'Nordzypern', 'fr': 'Chypre du Nord', 'nl': 'Noord-Cyprus', 'es': 'Chipre del Norte', 'it': 'Cipro del Nord', 'ru': 'Северный Кипр', 'ar': 'شمال قبرص', 'zh': '北塞浦路斯', 'ja': '北キプロス'}
KAYNAK_AD = {'tr': 'Kaynak', 'en': 'Source', 'de': 'Quelle', 'fr': 'Source', 'nl': 'Bron', 'es': 'Fuente', 'it': 'Fonte', 'ru': 'Источник', 'ar': 'المصدر', 'zh': '来源', 'ja': '出典'}
# "N gün", dilin sayı uyumuyla (Intl.PluralRules sınıfları). Tarayıcıda GN_JS'teki gn(n).
GUN = {'tr': {'other': '{n} gün'}, 'en': {'one': '{n} day', 'other': '{n} days'}, 'de': {'one': '{n} Tag', 'other': '{n} Tage'}, 'fr': {'one': '{n} jour', 'other': '{n} jours'},
       'nl': {'one': '{n} dag', 'other': '{n} dagen'}, 'es': {'one': '{n} día', 'other': '{n} días'}, 'it': {'one': '{n} giorno', 'other': '{n} giorni'},
       'ru': {'one': '{n} день', 'few': '{n} дня', 'many': '{n} дней', 'other': '{n} дня'},
       'ar': {'one': 'يوم واحد', 'two': 'يومان', 'few': '{n} أيام', 'many': '{n} يومًا', 'other': '{n} يوم'}, 'zh': {'other': '{n}天'}, 'ja': {'other': '{n}日'}}
def gun_n(l, n):
    o, y = n % 10, n % 100
    s = ('one' if o == 1 and y != 11 else 'few' if 2 <= o <= 4 and not 12 <= y <= 14 else 'many') if l == 'ru' else \
        ('one' if n == 1 else 'two' if n == 2 else 'few' if 3 <= y <= 10 else 'many' if y >= 11 else 'other') if l == 'ar' else 'one' if n == 1 or (n == 0 and l == 'fr') else 'other'
    return GUN[l].get(s, GUN[l]['other']).replace('{n}', str(n))
def gn_js(l):  # betiğin başına: gn("90") ya da gn("90/180"); L (yerel) tanımlı olmalı
    return 'var GN=' + json.dumps(GUN[l], ensure_ascii=False) + ';function gn(n){var k="other";try{k=new Intl.PluralRules(L).select(+String(n).split("/").pop())}catch(e){}return(String(n).indexOf("/")<0&&GN[k]||(k==="one"||k==="two"?GN.other:GN[k])||GN.other).replace("{n}",n)}'

# Sayı, yüzde ve tutar: rehberlerdeki dil kuralıyla aynı (de "14,90 €", nl "€ 14,90", zh "€14.90", ja "14.90ユーロ", ar "14.90 يورو")
AYRAC = {'tr': '.,', 'en': ',.', 'de': '.,', 'fr': '\u202f,', 'nl': '.,', 'es': '.,', 'it': '.,', 'ru': '\u00a0,', 'ar': ',.', 'zh': ',.', 'ja': ',.'}
def sayi(l, x, ond=0):
    b, o = AYRAC[l]; return f'{x:,.{ond}f}'.replace(',', '#').replace('.', o).replace('#', b)
YUZDE = {'tr': '%{x}', 'en': '{x}%', 'de': '{x}\u00a0%', 'fr': '{x}\u00a0%', 'nl': '{x}%', 'es': '{x}\u00a0%', 'it': '{x}%', 'ru': '{x}\u00a0%', 'ar': '{x}%', 'zh': '{x}%', 'ja': '{x}%'}
_YAZI = {('ja', '€'): '{x}ユーロ', ('ar', '€'): '{x}\u00a0يورو', ('ja', '£'): '{x}ポンド', ('ar', '£'): '{x}\u00a0جنيه', ('es', '£'): '£{x}'}
def kalip(l, b):
    """Para birimi simgesi/kodu için tutar kalıbı."""
    if (l, b) in _YAZI: return _YAZI[l, b]
    if l == 'nl' and len(b) != 2: return b + '\u00a0{x}'
    if l in ('en', 'zh') and b in '€£': return b + '{x}'
    if l in ('en', 'zh') and len(b) == 3: return b + '\u00a0{x}'
    return '{x}\u00a0' + b

def dugum(js, veri):
    import subprocess
    return json.loads(subprocess.run(['node', '-e', 'const A=JSON.parse(require("fs").readFileSync(0));' + js], input=json.dumps(veri), capture_output=True, text=True, check=True).stdout)
def sirala(l, xs, ad):
    """xs'i ad(x) metnine göre dilin alfabesiyle sıralar."""
    xs = list(xs); i = dugum('console.log(JSON.stringify(A[1].map((x,i)=>i).sort((a,b)=>A[1][a].localeCompare(A[1][b],A[0]))))', [l, [ad(x) for x in xs]])
    return [xs[k] for k in i]
def araliklar(ciftler, diller=D9):
    """(başlangıç, bitiş) tarih aralıkları dilin kendi biçimiyle: o[dil]['s|e']."""
    return dugum('const o={};for(const l of A[0]){const f=new Intl.DateTimeFormat(A[1][l],{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});o[l]={};for(const [s,e] of A[2])o[l][s+"|"+e]=s===e?f.format(new Date(s)):f.formatRange(new Date(s),new Date(e))}console.log(JSON.stringify(o))', [diller, LOC, sorted(set(map(tuple, ciftler)))])

def aylar(liste, diller=D9):
    """'2027-01' → dilin ay başlığı: o[dil]['2027-01']."""
    return dugum('const o={};for(const l of A[0]){const f=new Intl.DateTimeFormat(A[1][l],{month:"long",year:"numeric",timeZone:"UTC"});o[l]={};for(const a of A[2]){const s=f.format(new Date(a+"-01"));o[l][a]=s.charAt(0).toLocaleUpperCase(l)+s.slice(1)}}console.log(JSON.stringify(o))', [diller, LOC, sorted(set(liste))])

# Reklam etiketi: her dilde kendi sözcüğü (24.12: EN de tek dilli); TR dışındaki dillerde Türkiye pasaportu seçiliyse başına "Reklam ·" gelir (vt.js uu() ile aynı kural).
REKLAM = {'tr': 'Reklam', 'en': 'Advertisement', 'de': 'Anzeige', 'fr': 'Publicité', 'nl': 'Advertentie', 'es': 'Publicidad', 'it': 'Pubblicità', 'ru': 'Реклама', 'ar': 'إعلان', 'zh': '广告', 'ja': '広告'}
REKLAM_JS = '<script>(function(){try{var r=JSON.parse(localStorage.getItem("vt-rota")||"null");if(r&&r.from==="TR")[].forEach.call(document.querySelectorAll(".arac .vt-ad-tag"),function(x){if(x.textContent.indexOf("Reklam"))x.textContent="Reklam · "+x.textContent})}catch(e){}})();</script>'

def sayfa(R, l, slug, t, govde, ld_ek, diller=D11):
    """t: title, desc, baslik, ana. govde: article içi HTML. ld_ek: @graph'a eklenecek nesneler."""
    if l == 'ar': govde = govde.replace('→', '←')  # sağdan sola: "devam" oku sola bakar
    if l != 'tr' and 'vt-ad-tag' in govde: govde += REKLAM_JS
    s = open(f'{R}/{l}/kunye/index.html', encoding='utf-8').read()
    eT = re.search(r'<title>([^<]*)</title>', s).group(1); eD = re.search(r'<meta name="description" content="([^"]*)"', s).group(1)
    s = s.replace(eT, html.escape(t['title'])).replace(eD, html.escape(t['desc']))
    s = re.sub(r'<link rel="alternate" hreflang="[a-zA-Z-]+" href="https://verotrip\.com/[a-z]{2}/kunye/">\n', '', s)
    s = s.replace(f'verotrip.com/{l}/kunye/"', f'verotrip.com/{l}/{slug}/"')  # yalnız sayfanın kendi adresi; alttaki künye bağlantısı (/{l}/kunye/) kalır
    s = s.replace(f'<link rel="canonical" href="https://verotrip.com/{l}/{slug}/">', f'<link rel="canonical" href="https://verotrip.com/{l}/{slug}/">\n' + ''.join(
        f'<link rel="alternate" hreflang="{x}" href="https://verotrip.com/{x}/{slug}/">\n' for x in diller) + f'<link rel="alternate" hreflang="x-default" href="https://verotrip.com/en/{slug}/">')
    url = f"https://verotrip.com/{l}/{slug}/"
    if t.get('gorsel'): s = s.replace('marka/verotrip-paylasim.png', t['gorsel']).replace('og:image:alt" content="VeroTrip"', f'og:image:alt" content="{html.escape(t["baslik"])}"')  # 1200×630
    if t.get('tip'):  # araç değil, yazı/toplama sayfası (guides)
        ust = t.get('ust'); yol = [(t['ana'], f"https://verotrip.com/{l}/")] + ([(ust[1], f"https://verotrip.com/{l}/{ust[0]}/")] if ust else []) + [(t['baslik'], url)]
        ana = {"@type": t['tip'], "@id": url, "url": url, ("headline" if t['tip'] == 'Article' else "name"): t['baslik'], "description": t['desc'], "inLanguage": l, "dateModified": BUGUN,
               "publisher": {"@type": "Organization", "name": "VeroTrip", "url": "https://verotrip.com/"}}
        if t['tip'] == 'Article': ana["author"] = ana["publisher"]
        ld = {"@context": "https://schema.org", "@graph": [{"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": a, "item": u} for i, (a, u) in enumerate(yol)]}, ana] + ld_ek}
    else: ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": t['ana'], "item": f"https://verotrip.com/{l}/"},
                                                        {"@type": "ListItem", "position": 2, "name": t['baslik'], "item": url}]},
        {"@type": "WebApplication", "@id": url, "url": url, "name": t['baslik'], "description": t['desc'], "inLanguage": l, "dateModified": BUGUN,
         "applicationCategory": "TravelApplication", "operatingSystem": "Any", "isAccessibleForFree": True,
         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"}, "publisher": {"@type": "Organization", "name": "VeroTrip", "url": "https://verotrip.com/"}}] + ld_ek}
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>', s, count=1, flags=re.S)
    s = re.sub(r'window\.VT_PAGE=\{[^<]*\};', lambda m: 'window.VT_PAGE=' + json.dumps({"path": f"/{l}/{slug}/", "key": "__yok", "title": t['title']}, ensure_ascii=False) + ';', s, count=1)
    ust_a = f' › <a href="/{l}/{t["ust"][0]}/">{html.escape(t["ust"][1])}</a>' if t.get('ust') else ''
    g = f'<article class="seo arac" id="arac-{slug.replace("/", "-")}"><nav class="seo-yol" aria-label="breadcrumb"><a href="/{l}/">{t["ana"]}</a>{ust_a}</nav><h1>{html.escape(t["baslik"])}</h1>{govde}</article>'
    g = tek(g)
    if l == 'fr': g = re.sub(r'(<script(?![^>]*json)[^>]*>)(.*?)(</script>)', lambda m: m[1] + re.sub(r"\+(['\"]): (?=\1\+|<)", '+\\1\u00a0: ', m[2]) + m[3], g, flags=re.S)  # betikte birleştirilen "ad : değer"
    s = re.sub(r'(<div class="wrap" id="seoblok">)<article class="seo">.*?</article>', lambda m: m.group(1) + g, s, count=1, flags=re.S)
    os.makedirs(f'{R}/{l}/{slug}', exist_ok=True); open(f'{R}/{l}/{slug}/index.html', 'w', encoding='utf-8').write(bicimle(l, s))

def faq_ld(sss):
    return {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": x[0], "acceptedAnswer": {"@type": "Answer", "text": re.sub(r'<[^>]+>', '', x[1])}} for x in sss]}

def sss_html(baslik, sss, kay='Kaynak', ek=None):
    """sss: [soru, cevap(HTML), (isteğe bağlı) kaynak URL listesi]; ek: her soru için details etiketine eklenecek nitelik (seçime göre gizlemek için)"""
    def k(x):
        if len(x) < 3 or not x[2]: return ''
        return f'<br><span class="seo-kaynak">{kay}: ' + ' · '.join(f'<a href="{html.escape(u)}" rel="noopener" target="_blank">{html.escape(re.sub(r"^https?://(www\.)?", "", u).split("/")[0])}</a>' for u in x[2]) + '</span>'
    return f'<h2>{html.escape(baslik)}</h2>' + ''.join(f'<details class="arac-sss"{(" " + ek[i]) if ek and ek[i] else ""}><summary>{html.escape(x[0])}</summary><p>{x[1]}{k(x)}</p></details>' for i, x in enumerate(sss))

def sss_yukle(arac, l):
    """kaynak/araclar/sss.json: Duet 18.12.2026 SSS metinleri (resmî kaynaklı; tarihe bağlı cevaplar 1.1.2027'de yeniden kontrol)."""
    return iki(l, json.load(open(f'{_KLASOR}/sss.json', encoding='utf-8'))[arac])

def yerel(kodlar, tarihler):
    """Ülke adları ve uzun tarihler 11 dilde (node Intl, uret.js ile aynı adlar): ad[dil][kod], tar[dil][iso]."""
    import subprocess
    js = 'const [L,K,T]=JSON.parse(require("fs").readFileSync(0));const ad={},tar={};for(const l of L){const d=new Intl.DisplayNames([l],{type:"region"}),f=new Intl.DateTimeFormat(l==="ar"?"ar-u-nu-latn-ca-gregory":l==="en"?"en-GB":l,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});ad[l]={};tar[l]={};for(const k of K)ad[l][k]=d.of(k);for(const t of T)tar[l][t]=f.format(new Date(t+"T00:00:00Z"))}console.log(JSON.stringify([ad,tar]))'
    return json.loads(subprocess.run(['node', '-e', js], input=json.dumps([D11, sorted(kodlar), sorted(tarihler)]), capture_output=True, text=True, check=True).stdout)

def sitemap(R, slug, diller=D11):
    sm = open(f'{R}/sitemap.xml', encoding='utf-8').read()
    alt = ''.join(f'<xhtml:link rel="alternate" hreflang="{x}" href="https://verotrip.com/{x}/{slug}/"/>' for x in diller)
    sm = re.sub(r'<url><loc>https://verotrip\.com/[a-z]{2}/' + re.escape(slug) + r'/</loc>.*?</url>\n', '', sm)
    yeni = ''.join(f'<url><loc>https://verotrip.com/{l}/{slug}/</loc><lastmod>{BUGUN}</lastmod>{alt}</url>\n' for l in diller)
    sm = sm.replace('<url><loc>https://verotrip.com/tr/kunye/</loc>', yeni + '<url><loc>https://verotrip.com/tr/kunye/</loc>', 1)
    open(f'{R}/sitemap.xml', 'w', encoding='utf-8').write(sm)

# Araçların ortak görünümü (tema değişkenleri; açık/koyu tema uyumlu)
CSS = """<style>
.arac{max-width:760px}
.arac-kutu{margin:16px 0 20px;padding:16px;border:1px solid var(--line,rgba(127,127,127,.25));border-radius:16px;background:var(--surface,var(--card,transparent))}
.arac .satir>*{min-width:0;max-width:100%}
.arac label{display:block;font-size:14px;font-weight:600;margin:0 0 4px}
.arac input,.arac select{font:inherit;font-size:16px;padding:9px 10px;border-radius:10px;border:1px solid var(--line,rgba(127,127,127,.35));background:var(--bg,#fff);color:inherit;min-width:0;max-width:100%}
.arac .satir{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:0 0 10px}
.arac .satir>div{flex:1 1 140px}
.arac button{font:inherit;font-size:15px;border-radius:999px;padding:9px 16px;border:1px solid var(--accent,#0b5cad);background:transparent;color:inherit;cursor:pointer}
.arac button.ana{background:var(--accent,#0b5cad);color:#fff}
.arac button.sil{border-color:var(--line,rgba(127,127,127,.35));padding:9px 12px}
.arac-sonuc{margin:14px 0 0;padding:14px;border-radius:12px;background:var(--surface-2,var(--accent-soft,rgba(11,92,173,.07)))}
.arac-sonuc .buyuk{font-size:28px;font-weight:700;line-height:1.2}
.arac-sonuc .iyi{color:var(--ok,#17803d)}.arac .kotu{color:var(--danger,#b3261e)}
.arac-sss summary{cursor:pointer;font-weight:600;padding:8px 0}
.arac .not{font-size:14px;color:var(--muted,#666)}
</style>"""
