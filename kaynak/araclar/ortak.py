"""Ücretsiz araç sayfaları için ortak kalıp (18.12.2026). Kalıp: aynı dildeki /kunye/ sayfası (baş, kabuk, altbilgi),
hakkimizda.py ile aynı yöntem. Araç gövdesi <div class="wrap" id="seoblok"> içine yazılır; etkileşim satır içi betikle
(CSP 'unsafe-inline' izinli, dış kaynak yok). Varsayılan TR+EN; diller=D11 ile 11 dil. Yeni araç türü kaynak/seo/dizin.js TUR listesine eklenmeli."""
import html, json, os, re, datetime
BUGUN = datetime.date.today().isoformat()

D11 = ('tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja')

def sayfa(R, l, slug, t, govde, ld_ek, diller=('tr', 'en')):
    """t: title, desc, baslik, ana. govde: article içi HTML. ld_ek: @graph'a eklenecek nesneler."""
    s = open(f'{R}/{l}/kunye/index.html', encoding='utf-8').read()
    eT = re.search(r'<title>([^<]*)</title>', s).group(1); eD = re.search(r'<meta name="description" content="([^"]*)"', s).group(1)
    s = s.replace(eT, html.escape(t['title'])).replace(eD, html.escape(t['desc']))
    s = re.sub(r'<link rel="alternate" hreflang="[a-zA-Z-]+" href="https://verotrip\.com/[a-z]{2}/kunye/">\n', '', s)
    s = s.replace(f'verotrip.com/{l}/kunye/"', f'verotrip.com/{l}/{slug}/"')  # yalnız sayfanın kendi adresi; alttaki künye bağlantısı (/{l}/kunye/) kalır
    s = s.replace(f'<link rel="canonical" href="https://verotrip.com/{l}/{slug}/">', f'<link rel="canonical" href="https://verotrip.com/{l}/{slug}/">\n' + ''.join(
        f'<link rel="alternate" hreflang="{x}" href="https://verotrip.com/{x}/{slug}/">\n' for x in diller) + f'<link rel="alternate" hreflang="x-default" href="https://verotrip.com/en/{slug}/">')
    url = f"https://verotrip.com/{l}/{slug}/"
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
    s = re.sub(r'(<div class="wrap" id="seoblok">)<article class="seo">.*?</article>', lambda m: m.group(1) + g, s, count=1, flags=re.S)
    os.makedirs(f'{R}/{l}/{slug}', exist_ok=True); open(f'{R}/{l}/{slug}/index.html', 'w', encoding='utf-8').write(s)

def faq_ld(sss):
    return {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": x[0], "acceptedAnswer": {"@type": "Answer", "text": re.sub(r'<[^>]+>', '', x[1])}} for x in sss]}

def sss_html(baslik, sss, kay='Kaynak'):
    """sss: [soru, cevap(HTML), (isteğe bağlı) kaynak URL listesi]"""
    def k(x):
        if len(x) < 3 or not x[2]: return ''
        return f'<br><span class="seo-kaynak">{kay}: ' + ' · '.join(f'<a href="{html.escape(u)}" rel="noopener" target="_blank">{html.escape(re.sub(r"^https?://(www\.)?", "", u).split("/")[0])}</a>' for u in x[2]) + '</span>'
    return f'<h2>{html.escape(baslik)}</h2>' + ''.join(f'<details class="arac-sss"><summary>{html.escape(x[0])}</summary><p>{x[1]}{k(x)}</p></details>' for x in sss)

def sss_yukle(arac, l):
    """kaynak/araclar/sss.json: Duet 18.12.2026 SSS metinleri (resmî kaynaklı; tarihe bağlı cevaplar 1.1.2027'de yeniden kontrol)."""
    import os
    return json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sss.json'), encoding='utf-8'))[arac][l]

def yerel(kodlar, tarihler):
    """Ülke adları ve uzun tarihler 11 dilde (node Intl, uret.js ile aynı adlar): ad[dil][kod], tar[dil][iso]."""
    import subprocess
    js = 'const [L,K,T]=JSON.parse(require("fs").readFileSync(0));const ad={},tar={};for(const l of L){const d=new Intl.DisplayNames([l],{type:"region"}),f=new Intl.DateTimeFormat(l==="ar"?"ar-u-nu-latn-ca-gregory":l==="en"?"en-GB":l,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});ad[l]={};tar[l]={};for(const k of K)ad[l][k]=d.of(k);for(const t of T)tar[l][t]=f.format(new Date(t+"T00:00:00Z"))}console.log(JSON.stringify([ad,tar]))'
    return json.loads(subprocess.run(['node', '-e', js], input=json.dumps([D11, sorted(kodlar), sorted(tarihler)]), capture_output=True, text=True, check=True).stdout)

def sitemap(R, slug, diller=('tr', 'en')):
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
.arac label{display:block;font-size:14px;font-weight:600;margin:0 0 4px}
.arac input,.arac select{font:inherit;font-size:16px;padding:9px 10px;border-radius:10px;border:1px solid var(--line,rgba(127,127,127,.35));background:var(--bg,#fff);color:inherit;min-width:0;max-width:100%}
.arac .satir{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:0 0 10px}
.arac .satir>div{flex:1 1 140px}
.arac button{font:inherit;font-size:15px;border-radius:999px;padding:9px 16px;border:1px solid var(--accent,#0b5cad);background:transparent;color:inherit;cursor:pointer}
.arac button.ana{background:var(--accent,#0b5cad);color:#fff}
.arac button.sil{border-color:var(--line,rgba(127,127,127,.35));padding:9px 12px}
.arac-sonuc{margin:14px 0 0;padding:14px;border-radius:12px;background:var(--surface-2,var(--accent-soft,rgba(11,92,173,.07)))}
.arac-sonuc .buyuk{font-size:28px;font-weight:700;line-height:1.2}
.arac-sonuc .iyi{color:var(--ok,#17803d)}.arac-sonuc .kotu{color:var(--danger,#b3261e)}
.arac-sss summary{cursor:pointer;font-weight:600;padding:8px 0}
.arac .not{font-size:14px;color:var(--muted,#666)}
</style>"""
