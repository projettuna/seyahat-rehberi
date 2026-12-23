#!/usr/bin/env python3
"""Ülke sayfası başlığı içerikle aynı şeyi söylesin (23.12.2026, denetim P0-7).
Rehberi (veri/ulke-rehber/XX.json "gezilecek") olan ülke "Seyahat Rehberi ve Vize Şartları", olmayan "Vize Şartları ve Resmî Seyahat Uyarıları" başlığını taşır.
Kalıplar: metinler.json "ulke" (0: rehberli, 3: rehbersiz), 11 dil. İki yönde çalışır ve tekrar koşulabilir: yeni rehber eklenince de bunu koş.
Kullanım: python3 kaynak/seo/rehber-baslik.py <depo>; --kontrol yazmaz, uymayan sayfaları listeler (çıkış kodu 1)."""
import glob, html, json, os, re, sys
ARG = [a for a in sys.argv[1:] if not a.startswith('--')]; R = ARG[0] if ARG else '.'; KONTROL = '--kontrol' in sys.argv
M = json.load(open(f'{R}/kaynak/seo/metinler.json', encoding='utf-8'))['ulke']
def rehberli(iso):
    p = f'{R}/veri/ulke-rehber/{iso}.json'
    if not os.path.exists(p): return False
    r = json.load(open(p, encoding='utf-8')); return bool((r.get('zengin') or {}).get('gezilecek') or r.get('gezilecek'))
def desen(k): return re.compile('^' + re.escape(k).replace(re.escape('{c}'), '(?P<c>.+?)').replace(re.escape('{y}'), r'(?P<y>\d{4})'))
n = []; REH = {}
for l, t in M.items():
    for f in sorted(glob.glob(f'{R}/{l}/ulke-??/index.html')):
        iso = f[-13:-11].upper(); s = open(f, encoding='utf-8').read()
        b = html.unescape((re.search(r'<title>([^<]*)</title>', s) or [0, ''])[1])
        if iso not in REH: REH[iso] = rehberli(iso)
        m = desen(t[3] if REH[iso] else t[0]).match(b)
        if not m: continue
        eski, yeni = m.group(0), (t[0] if REH[iso] else t[3]).replace('{c}', m['c']).replace('{y}', m['y'])
        n.append(f'/{l}/ulke-{iso.lower()}/: {eski}')
        if KONTROL: continue
        # Ad ile başlığın kalanı ayrı ayrı kaçışlı olabilir ("São Tomé &amp; Príncipe Travel Guide & Visa…"): bütün bileşimler denenir.
        yaz = lambda x: dict.fromkeys((x, html.escape(x, quote=False), html.escape(x, quote=True), json.dumps(x, ensure_ascii=False)[1:-1]))
        ad = m['c']; e2, y2 = eski[len(ad):], yeni[len(ad):]
        for a in yaz(ad):
            for k in (str, lambda x: html.escape(x, quote=True), lambda x: json.dumps(x, ensure_ascii=False)[1:-1]): s = s.replace(a + k(e2), a + k(y2))
        open(f, 'w', encoding='utf-8').write(s)
if KONTROL and n: print('\n'.join(n))
print(f'{len(n)} sayfanın başlığı ' + ('içeriğine uymuyor' if KONTROL else 'düzeltildi'))
sys.exit(1 if KONTROL and n else 0)
