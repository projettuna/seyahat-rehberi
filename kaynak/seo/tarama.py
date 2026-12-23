#!/usr/bin/env python3
"""SEO taraması (23.12.2026): site haritasındaki bütün sayfalar, 11 dil, örneklemsiz. Bir sorun varsa çıkış kodu 1.
Yayındaki hâli sınamak için önce: node kaynak/yayin/ad-hash.js && node kaynak/seo/dizin.js .   (ikisi de ağacı yerinde değiştirir; ayrı worktree'de koş)
Kullanım: python3 kaynak/seo/tarama.py <kök>
Bakılanlar: dosya var mı, noindex/yönlendirme değil mi, html dili ve yönü, tek ve dolu başlık/açıklama, aynı başlık, uzunluk, canonical ve og:url kendisi mi,
hreflang hedefleri açık ve karşılıklı mı, yapısal veri geçerli mi (rehberlerde zorunlu), kalıba sızan metin ("Kiritimati (Kiribati Visa Requirements …"), alt metni olmayan görsel."""
import collections, html, json, os, re, sys
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '.')
SITE = 'https://verotrip.com'
AYNI = {'/', '/en/'}  # kök adres İngilizce ana sayfanın kendisidir
en = lambda s: sum(2 if ord(c) > 0x2e80 else 1 for c in s)
S = re.findall(r'<loc>' + re.escape(SITE) + r'(/[^<]*)</loc>', open('sitemap.xml', encoding='utf-8').read()); harita = set(S)
B = collections.defaultdict(list); T = collections.defaultdict(list); A = collections.defaultdict(list); H = {}; durumlar = {}
oku = lambda p: open(f, encoding='utf-8').read() if os.path.exists(f := os.path.join(p.strip('/'), 'index.html')) else None
def durum(p):
    if p not in durumlar:
        h = oku(p); durumlar[p] = 'yok' if h is None else 'yönlendirme' if 'http-equiv="refresh"' in h else 'noindex' if re.search(r'<meta name="robots"[^>]*noindex', h) else 'açık'
    return durumlar[p]
if len(S) != len(harita): B['site haritasında yinelenen adres'].append(len(S) - len(harita))
for p in harita:
    d = durum(p)
    if d != 'açık': B['site haritasında ama ' + d].append(p)
    if d == 'yok': continue
    h = oku(p); bas = h[:h.find('</head>')]; l = p.split('/')[1] or 'en'; rehber = re.match(r'/[a-z]{2}/ulke-', p)
    m = re.search(r'<html lang="([^"]+)" dir="([^"]+)"', h)
    if p != '/' and (not m or m[1] != l or (m[2] == 'rtl') != (l == 'ar')): B['html dili ya da yönü yanlış'].append(p)
    t = [html.unescape(x).strip() for x in re.findall(r'<title>([^<]*)</title>', bas)]; a = [html.unescape(x).strip() for x in re.findall(r'<meta name="description" content="([^"]*)"', bas)]
    if len(t) != 1 or not t[0]: B['başlık yok ya da birden çok'].append(p); continue
    if len(a) != 1 or not a[0]: B['açıklama yok ya da birden çok'].append(p); continue
    T[t[0]].append(p); A[a[0]].append(p)
    if en(t[0]) > 95: B['başlık çok uzun'].append((p, en(t[0])))
    if en(t[0].replace(' | VeroTrip', '').replace(' · VeroTrip', '')) < 6: B['başlık çok kısa'].append((p, t[0]))
    if en(a[0]) > 200: B['açıklama çok uzun'].append((p, en(a[0])))
    if en(a[0]) < 30: B['açıklama çok kısa'].append((p, a[0]))
    if re.search(r'\{[a-z]\}|undefined|\bnull\b|\(\d{4}\)\)', t[0] + a[0]): B['başlık/açıklamada kalıp artığı'].append((p, a[0][:90]))
    if re.findall(r'<link rel="canonical" href="([^"]*)"', bas) != [SITE + p]: B['canonical kendisi değil'].append(p)
    if (re.search(r'<meta property="og:url" content="([^"]*)"', bas) or [0, SITE + p])[1] != SITE + p: B['og:url kendisi değil'].append(p)
    for og in ('og:title', 'og:description', 'og:image'):
        if f'property="{og}"' not in bas: B[og + ' yok'].append(p)
    ld = re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S)
    if rehber and not any('BreadcrumbList' in x for x in ld): B['rehberde yapısal veri yok'].append(p)
    for x in ld:
        try: json.loads(x)
        except ValueError: B['yapısal veri bozuk'].append(p)
    if re.search(r'<img(?![^>]*\balt=)[^>]*>', re.sub(r'<script[\s\S]*?</script>', '', h)): B['alt metni olmayan görsel'].append(p)
    vt = re.search(r'window\.VT_PAGE=\{[^\n]*?"title":\s*("(?:[^"\\]|\\.)*")', h)
    if vt and json.loads(vt[1]) != t[0] and p != '/': B['sayfa açılınca başlık değişiyor (VT_PAGE)'].append((p, json.loads(vt[1])[:60], t[0][:60]))
    H[p] = dict(re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="' + re.escape(SITE) + r'([^"]*)"', bas))
for ad, D in (('aynı başlık', T), ('aynı açıklama', A)):
    for k, v in D.items():
        if len(set(v) - AYNI) + bool(set(v) & AYNI) > 1: B[ad].append((k[:80], sorted(v)[:4]))
for p, x in H.items():
    if x and p != '/' and x.get(p.split('/')[1]) != p: B['hreflang kendisini göstermiyor'].append(p)
    for k, u in x.items():
        if durum(u) != 'açık': B['hreflang hedefi ' + durum(u)].append((p, k, u))
        elif k != 'x-default' and u in H and p != '/' and p not in H[u].values(): B['hreflang karşılıksız'].append((p, u))
print(f'SEO taraması: {len(harita)} sayfa, {sum(map(len, B.values()))} sorun')
for k, v in sorted(B.items(), key=lambda z: -len(z[1])):
    print(f'::error::{k}: {len(v)}')
    for x in sorted(v, key=str)[:6]: print('   ', x)
sys.exit(1 if B else 0)
