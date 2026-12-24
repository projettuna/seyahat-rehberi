#!/usr/bin/env python3
"""Ülke sayfası başlığı içerikle aynı şeyi söylesin (23.12.2026, denetim P0-7).
Rehberi (veri/ulke-rehber/XX.json "gezilecek") olan ülke "Seyahat Rehberi ve Vize Şartları", olmayan "Vize Şartları ve Resmî Seyahat Uyarıları" başlığını taşır.
Kalıplar: metinler.json "ulke" (0: rehberli, 3: rehbersiz), 11 dil. İki yönde çalışır ve tekrar koşulabilir: yeni rehber eklenince de bunu koş.
Türkçe ve İngilizce ülke sayfasındaki arama motoru soru-cevapları (FAQPage) da rehberin güncel "sss" metniyle eşitlenir (24.12.2026).
Kullanım: python3 kaynak/seo/rehber-baslik.py <depo>; --kontrol yazmaz, uymayan sayfaları listeler (çıkış kodu 1)."""
import glob, html, json, os, re, sys
ARG = [a for a in sys.argv[1:] if not a.startswith('--')]; R = ARG[0] if ARG else '.'; KONTROL = '--kontrol' in sys.argv
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from araclar.bicim import metin
M = {l: [metin(l, x) for x in t] for l, t in json.load(open(f'{R}/kaynak/seo/metinler.json', encoding='utf-8'))['ulke'].items()}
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
def sss(iso, l):  # uret.js sssOf ile aynı seçim: kaynağı ve o dilde metni olan sorular
    p = f'{R}/veri/ulke-rehber/{iso}.json'
    z = (json.load(open(p, encoding='utf-8')).get('zengin') or {}) if os.path.exists(p) else {}
    return [{'@type': 'Question', 'name': metin(l, x['soru'][l]), 'acceptedAnswer': {'@type': 'Answer', 'text': metin(l, x['cevap'][l])}} for x in z.get('sss') or []
            if any(k.get('url') for k in (x['kaynak'] if isinstance(x.get('kaynak'), list) else [x.get('kaynak') or {}])) and (x.get('soru') or {}).get(l) and (x.get('cevap') or {}).get(l)]
LD = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S); q = []
for l in ('tr', 'en'):
    for f in sorted(glob.glob(f'{R}/{l}/ulke-??/index.html')):
        iso = f[-13:-11].upper(); s = open(f, encoding='utf-8').read(); m = LD.search(s)
        if not m or '"FAQPage"' not in m[2]: continue
        d = json.loads(m[2]); yeni = sss(iso, l)
        for g in d['@graph']:
            if g.get('@type') != 'FAQPage' or not yeni or g['mainEntity'] == yeni: continue
            g['mainEntity'] = yeni; q.append(f'/{l}/ulke-{iso.lower()}/: soru-cevap eski')
            if not KONTROL: open(f, 'w', encoding='utf-8').write(s[:m.start(2)] + json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + s[m.end(2):])
if q: print(f'{len(q)} sayfanın soru-cevabı ' + ('eski' if KONTROL else 'güncellendi'))
if KONTROL: n += q
if KONTROL and n: print('\n'.join(n))
print(f'{len(n)} sayfanın başlığı ' + ('içeriğine uymuyor' if KONTROL else 'düzeltildi'))
sys.exit(1 if KONTROL and n else 0)
