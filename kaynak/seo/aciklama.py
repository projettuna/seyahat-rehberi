#!/usr/bin/env python3
"""Arama sonucu başlık/açıklamasına somut vize cevabı (SEO dönemi, 17.12.2026).
Konum 6-10'da tıklama 0 → açıklama sorunun cevabını versin ("visa-free for 75 passports…").
Sayılar app/vt.*.js içindeki VOZ'dan (kaynak/seo/vize-ozet.py) gelir; yalnız dizindeki tr/en sayfalar.
- /en|tr/ulke-xx/ : açıklama
- /en|tr/sihirbaz-xx/ : başlık, h1 ve açıklama (global soru önce, Türkiye'den başvuru evrakı sonra)
İdempotent: eski metni sayfadaki <meta name="description">'dan okur, her geçtiği yerde değiştirir.
uret.js sayfaları yeniden üretirse sonra yeniden koşulmalı. Kullanım: python3 kaynak/seo/aciklama.py <depo>"""
import glob, html, json, os, re, subprocess, sys
R = sys.argv[1] if len(sys.argv) > 1 else '.'
vt = [p for p in glob.glob(f'{R}/app/vt.*.js') if p.endswith('.js')][0]
V = json.loads(re.search(r'const VOZ = (.*?);/\*VOZ-SON\*/', open(vt, encoding='utf-8').read()).group(1))
S = V['sira']
def cnt(x, d): return x['c'][S.index(d)]
def parca(x, l):
    a = []
    st = re.fullmatch(r'(\d+)/(\d+)', x['s'] or '')
    if l == 'en':
        if cnt(x, 'vizesiz'): a.append(f"visa-free for {cnt(x,'vizesiz')} passport{'' if cnt(x,'vizesiz') == 1 else 's'}" + (f" ({st[1]} days in {st[2]})" if st else ''))
        if cnt(x, 'on_izin'): a.append(f"no visa but pre-approval (e.g. ETA) for {cnt(x,'on_izin')}")
        if cnt(x, 'evize'): a.append(f"e-visa for {cnt(x,'evize')}")
        if cnt(x, 'kapida'): a.append(f"visa on arrival for {cnt(x,'kapida')}")
        if cnt(x, 'vize'): a.append(f"visa needed for {cnt(x,'vize')}")
    else:
        if cnt(x, 'vizesiz'): a.append(f"{cnt(x,'vizesiz')} pasaport vizesiz" + (f" ({st[2]} günde {st[1]} gün)" if st else ''))
        if cnt(x, 'on_izin'): a.append(f"{cnt(x,'on_izin')} pasaport vizesiz ama ön izinli (ETA vb.)")
        if cnt(x, 'evize'): a.append(f"{cnt(x,'evize')} pasaport e-vize")
        if cnt(x, 'kapida'): a.append(f"{cnt(x,'kapida')} pasaport kapıda vize")
        if cnt(x, 'vize'): a.append(f"{cnt(x,'vize')} pasaport vize ister")
    return ', '.join(a)
def meta(s, ad):
    m = re.search(r'<meta name="description" content="([^"]*)"', s); return m and m.group(1)
def baslik(s):
    m = re.search(r'<title>([^<]*)</title>', s); return m and m.group(1)
def degis(s, eski, yeni):
    if not eski or eski == yeni: return s
    for a, b in ((eski, yeni), (html.escape(eski, quote=True), html.escape(yeni, quote=True)), (json.dumps(eski, ensure_ascii=False)[1:-1], json.dumps(yeni, ensure_ascii=False)[1:-1])):
        s = s.replace(a, b)
    return s
n = 0
for l in ('en', 'tr'):
    for f in sorted(glob.glob(f'{R}/{l}/ulke-*/index.html') + glob.glob(f'{R}/{l}/sihirbaz-*/index.html')):
        tur, iso = re.search(r'/(ulke|sihirbaz)-([a-z]{2})/index\.html$', f).groups(); iso = iso.upper()
        x = V['h'].get(iso)
        if not x: continue
        s = open(f, encoding='utf-8').read(); o = s
        h1 = re.search(r'<h1>([^<]*)</h1>', s); c = None
        d0 = html.unescape(meta(s, l) or '')
        if tur == 'ulke':
            m = re.match(r'(.+?) (Travel Guide|Seyahat Rehberi|Visa Requirements|Vize Şartları)', html.unescape(baslik(s) or ''))
            if not m: continue  # Türkiye sayfasının kendine özgü başlığı var
            c = m.group(1)
            # Rehberli mi? Ülke rehber verisinde gezilecek yer var mı (açıklamadan okumak idempotent olmaz).
            rp = f'{R}/veri/ulke-rehber/{iso}.json'
            rehber = os.path.exists(rp) and bool((json.load(open(rp, encoding='utf-8')).get('zengin') or {}).get('gezilecek') or json.load(open(rp, encoding='utf-8')).get('gezilecek'))
            if l == 'en': d = f"{c} visa requirements: {parca(x,l)}. " + ("Plus sights, where to stay and transport, all from official sources." if rehber else "Plus embassies, emergency numbers and official travel advice.")
            else: d = f"{c} vize şartları: {parca(x,l)}. " + ("Gezilecek yerler, konaklama, ulaşım; tümü resmî kaynaklı." if rehber else "Temsilcilikler, acil numaralar ve resmî seyahat uyarıları.")
            s = degis(s, d0, d)
        else:
            t0 = html.unescape(baslik(s)); y = re.search(r'\((\d{4})\)', t0).group(1)
            if l == 'en':
                c = re.match(r'(.+?) (Schengen visa requirements|Visa Requirements)', t0).group(1)
                t = f"{c} Visa Requirements ({y}): Who Needs a Visa + Checklist"
                h = f"{c} visa requirements: who needs a visa, and the document checklist"
                d = f"{c}: {parca(x,l)}. Check your passport, then get the document checklist for a Schengen visa from Türkiye. Official sources."
            else:
                c = re.match(r'(.+?) (vizesi)', t0).group(1)
                t = f"{c} vizesi: kimler vize ister, gerekli evraklar ({y}) | VeroTrip"
                h = f"{c} vizesi: kimler vize ister, gerekli evraklar"
                d = f"{c}: {parca(x,l)}. Türkiye'den başvuru için size özel evrak listesi ve resmî başvuru yeri. Resmî kaynaklı."
            if not t.endswith('| VeroTrip') and t0.endswith('| VeroTrip'): t += ' | VeroTrip'
            s = degis(s, d0, d); s = degis(s, t0, t)
            if h1: s = degis(s, html.unescape(h1.group(1)), h)
        if s != o: open(f, 'w', encoding='utf-8').write(s); n += 1
print(n, 'sayfa güncellendi')
