#!/usr/bin/env python3
"""Ülke → şehir yapısı (5.12.2026): şehir sayfaları, Şehirler ve Seyahatini planla sayfaları.
Depo kökünde çalıştırın: python3 kaynak/rehber/sehir-sayfa.py
- veri/ulke-rehber/<ISO>.json içindeki zengin.bolgeler[].sayfa=true şehirler için /<dil>/ulke-<iso>/<şehir>/ sayfası
  (yalnız şehir adının bulunduğu dillerde: tr, en), ülke sayfası kalıp alınır; içerik kabuktaki viewCity() ile çizilir.
- veri/ulke-rehber/sehirler.json (Şehirler listesi)
- /<dil>/sehirler/ ve /<dil>/araclar/ (11 dil), /<dil>/ulkeler/ kalıp alınır.
- sitemap.xml'e eksik adresler eklenir.
uret.js tüm siteyi yeniden ürettiğinde bu betik ondan sonra yeniden çalıştırılmalı."""
import json, os, re, glob, html, datetime
SITE = 'https://verotrip.com'
LANGS = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja']
YIL = datetime.date.today().year
BUGUN = datetime.date.today().isoformat()
SH = open('kaynak/rehber/shell.html', encoding='utf-8').read()
def zui(k):
    m = re.search(r'\n  ' + k + r':\{(.*?)\},\n', SH)
    return dict(re.findall(r'(\w\w):"((?:[^"\\]|\\.)*)"', m.group(1)))
E = lambda s: html.escape(s, quote=True)
def head_patch(src, path, title, desc, alts, key):
    s = src
    s = re.sub(r'<title>.*?</title>', '<title>' + E(title) + '</title>', s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="' + E(desc) + '">', s, count=1)
    s = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="' + SITE + path + '">', s, count=1)
    s = re.sub(r'(<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?)+', ''.join('<link rel="alternate" hreflang="%s" href="%s%s">\n' % (h, SITE, u) for h, u in alts), s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="' + E(title) + '">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="' + E(desc) + '">', s, count=1)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="' + SITE + path + '">', s, count=1)
    s = re.sub(r'<link rel="preload" as="image"[^>]*>\n?', '', s)
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "WebPage", "@id": SITE + path, "url": SITE + path, "name": title, "description": desc, "dateModified": BUGUN}, ensure_ascii=False).replace('</', '<\\/') + '</script>', s, count=1, flags=re.S)
    s = re.sub(r'window\.VT_PAGE=\{.*?\};', 'window.VT_PAGE=' + json.dumps({"path": path, "key": key, "title": title}, ensure_ascii=False) + ';', s, count=1)
    return s
def write(rel, s):
    os.makedirs(os.path.dirname(rel), exist_ok=True)
    open(rel, 'w', encoding='utf-8').write(s)
yeni = []  # (path, alts)
# 1) Şehir sayfaları
SEH = []
T = {'tr': ('{s} Gezi Rehberi: Gezilecek Yerler, Rotalar, Nerede Kalınır ({y})', '{s} ({c}): gezilecek yerler, haritalı rotalar, hangi semtte kalınır, ne yenir, şehir içi ulaşım ve {c} vize şartları. Her bilgi kaynaklı.'),
     'en': ('{s} Travel Guide: Sights, Routes, Where to Stay ({y})', '{s} ({c}): sights, routes on a map, which area to stay in, what to eat, getting around and {c} visa requirements. Every fact is sourced.'),
     'de': ('{s} Reiseführer: Sehenswertes, Routen, Unterkunft ({y})', '{s} ({c}): Sehenswürdigkeiten, Routen auf der Karte, wo übernachten, was essen, unterwegs vor Ort und Visabestimmungen für {c}. Jede Angabe mit Quelle.'),
     'fr': ('Guide de voyage {s} : à voir, itinéraires, où loger ({y})', '{s} ({c}) : à voir, itinéraires sur carte, quel quartier pour loger, que manger, se déplacer et conditions de visa pour {c}. Chaque information est sourcée.'),
     'es': ('Guía de viaje de {s}: qué ver, rutas, dónde alojarse ({y})', '{s} ({c}): qué ver, rutas en el mapa, en qué zona alojarse, qué comer, cómo moverse y requisitos de visado de {c}. Cada dato con su fuente.')}
# 15.12.2026: Avrupa şehirleri de/fr/es dillerinde de üretilir (ülke sayfası gibi: arayüz o dilde, çevirisi olmayan içerik "şimdilik İngilizce" notuyla).
# Şehir adı ad_<dil> (Wikidata etiketi; urun-site/sehir-3dil/adlar.py), yoksa İngilizce ad. vt.js cityLink aynı listeyi (C3) kullanır.
AVRUPA = set('AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM TR XK VA'.split())
EK_DIL = ('de', 'fr', 'es')
for f in sorted(glob.glob('veri/ulke-rehber/[A-Z][A-Z].json')):
    iso = os.path.basename(f)[:2]; d = json.load(open(f, encoding='utf-8')); z = d.get('zengin') or {}
    for b in z.get('bolgeler', []):
        if not b.get('sayfa'): continue
        ad = {'tr': b.get('ad'), 'en': b.get('ad_en')}
        if iso in AVRUPA and b.get('ad_en'): ad.update({l: b.get('ad_' + l) or b.get('ad_en') for l in EK_DIL})
        ad = {l: re.sub(r'\s*\(.*\)$', '', v) for l, v in ad.items() if v}
        of = lambda x: x.get('bolge') == b['id']
        SEH.append({"iso": iso, "id": b['id'], "ad": ad, "foto": (b.get('foto') or {}).get('d'), "rota": len([x for x in z.get('planlayici', []) if of(x)]), "semt": len([x for x in z.get('kalinacak', []) if of(x)])})
        if b.get('ara'): SEH[-1]['ara'] = b['ara']  # 22.12.2026: arama adları (11 dil) ülke JSON'unda; vt.js SEHIR_ARA'ya satır eklemek gerekmez
        langs = [l for l in ('tr', 'en') + EK_DIL if l in ad]
        alts = [(l, '/%s/ulke-%s/%s/' % (l, iso.lower(), b['id'])) for l in langs] + ([('x-default', '/en/ulke-%s/%s/' % (iso.lower(), b['id']))] if 'en' in ad else [])
        for l in langs:
            src = open('%s/ulke-%s/index.html' % (l, iso.lower()), encoding='utf-8').read()
            # Ülke adı ülke sayfasının başlığından; rehbersiz ülke başlığı da tanınır (23.12.2026: "Kiritimati (Kiribati Visa Requirements & …)" açıklamaları).
            c = re.search(r'"title":"((?:[^"\\]|\\.)*?)(?: Seyahat Rehberi| Travel Guide| Vize Şartları| Visa Requirements| Reiseführer| guide de voyage|:| – | - | \| |")', src)
            cad = json.loads('"' + c.group(1) + '"').strip() if c else iso
            path = '/%s/ulke-%s/%s/' % (l, iso.lower(), b['id'])
            write(path[1:] + 'index.html', head_patch(src, path, T[l][0].format(s=ad[l], y=YIL), T[l][1].format(s=ad[l], c=cad), alts, 'ulke-%s-%s' % (iso.lower(), b['id'])))
            yeni.append((path, alts))
json.dump({"_not": "kaynak/rehber/sehir-sayfa.py üretir", "sehirler": SEH}, open('veri/ulke-rehber/sehirler.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
# 2) Şehirler ve Seyahatini planla (11 dil)
BOLUM = json.load(open('kaynak/seo/metinler.json', encoding='utf-8'))['bolum']
# "Seyahatini planla" (araclar) 5.12 kaldırıldı: araçlar ülke/şehir akışına taşındı; eski adres ülkeler sayfasına yönlenir.
for l in LANGS:
    u = '/%s/ulkeler/' % l
    write('%s/araclar/index.html' % l, '<!doctype html><html lang="%s"><head><meta charset="utf-8"><title>VeroTrip</title><meta name="robots" content="noindex"><link rel="canonical" href="https://verotrip.com%s"><meta http-equiv="refresh" content="0;url=%s"><script>location.replace("%s"+location.search+location.hash)</script></head><body><a href="%s">%s</a></body></html>' % (l, u, u, u, u, u))
for key, tk, dk in (('sehirler', 'sehirler', 'sehirlerD'), ('rehberler', 'rehberler', 'rehberlerD')):
    tt, dd = zui(tk), zui(dk)
    alts = [(l, '/%s/%s/' % (l, key)) for l in LANGS] + [('x-default', '/en/%s/' % key)]
    for l in LANGS:
        src = open('%s/ulkeler/index.html' % l, encoding='utf-8').read()
        path = '/%s/%s/' % (l, key)
        write(path[1:] + 'index.html', head_patch(src, path, BOLUM[key][l].replace('{y}', str(YIL)), dd[l], alts, key))
        yeni.append((path, alts))
# 2b) Emekli eski modüller (Tuna 5.12: "sıla yolu gibi şeyler var hala", sınır kapıları boş): Türkiye merkezli araba yolculuğu
# modülleri (sıla yolu, sınır kapıları, HGS listesi, yolda uyarı, yakıt) kalktı. Doğru ve sürekli güncellenen resmî yoğunluk verisi
# bağlanamadığı için sayfa kapatıldı; eski adresler ülke sayfasına (ülke alt sayfası varsa o ülkeye) yönlenir, sitemap'ten çıkar.
EMEKLI = ['yol', 'kara-yolu', 'kara-yolu-giris', 'kara-yolu-kapilar', 'kara-yolu-liste', 'yol-uyari', 'pratik-yakit']
ULKE_AD = {'almanya': 'de', 'germany': 'de', 'avusturya': 'at', 'austria': 'at', 'bulgaristan': 'bg', 'bulgaria': 'bg', 'hirvatistan': 'hr', 'croatia': 'hr',
           'italya': 'it', 'italy': 'it', 'macaristan': 'hu', 'hungary': 'hu', 'romanya': 'ro', 'romania': 'ro', 'sirbistan': 'rs', 'serbia': 'rs',
           'slovenya': 'si', 'slovenia': 'si', 'yunanistan': 'gr', 'greece': 'gr'}
def yonlen(rel, u, l):
    write(rel, '<!doctype html><html lang="%s"><head><meta charset="utf-8"><title>VeroTrip</title><meta name="robots" content="noindex"><link rel="canonical" href="%s%s"><meta http-equiv="refresh" content="0;url=%s"><script>location.replace("%s"+location.search)</script></head><body><a href="%s">%s</a></body></html>' % (l, SITE, u, u, u, u, u))
emekli_n = 0
for l in LANGS:
    for k in EMEKLI:
        for f in glob.glob('%s/%s/**/index.html' % (l, k), recursive=True):
            alt = f[len('%s/%s/' % (l, k)):-len('index.html')].strip('/')
            iso = ULKE_AD.get(alt.split('/')[0]) if alt else None
            u = '/%s/ulke-%s/' % (l, iso) if iso and os.path.exists('%s/ulke-%s/index.html' % (l, iso)) else '/%s/ulkeler/' % l
            yonlen(f, u, l); emekli_n += 1
print('emekli sayfa', emekli_n)
# 3) sitemap
sm = open('sitemap.xml', encoding='utf-8').read()
sm = re.sub(r'<url><loc>[^<]*/[a-z]{2}/araclar/</loc>.*?</url>\n?', '', sm, flags=re.S)
sm = re.sub(r'<url><loc>[^<]*/[a-z]{2}/(?:%s)/(?:[^<]*/)?</loc>.*?</url>\n?' % '|'.join(map(re.escape, EMEKLI)), '', sm, flags=re.S)
ek = ''
for path, alts in yeni:
    if '<loc>' + SITE + path + '</loc>' in sm: continue
    ek += '<url><loc>%s%s</loc><lastmod>%s</lastmod>%s</url>\n' % (SITE, path, BUGUN, ''.join('<xhtml:link rel="alternate" hreflang="%s" href="%s%s"/>' % (h, SITE, u) for h, u in alts if h != 'x-default'))
if ek: sm = sm.replace('</urlset>', ek + '</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write(sm)
print('sayfa', len(yeni), 'şehir', len(SEH), 'sitemap +', ek.count('<url>'))
