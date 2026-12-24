#!/usr/bin/env python3
"""Bölüm sayfalarının (Ülkeler, Şehirler, Cep rehberleri, Vize, Uçuş, Hazırlık) Google başlığı: "Städte · VeroTrip" gibi tek kelimelik başlık kalmasın (23.12.2026, SEO taraması).
Kalıplar: metinler.json "bolum", 11 dil. "bolumAciklama" varsa sayfanın Google açıklaması da oradan yazılır (çok kısa kalanlar için; 24.12.2026). Tekrar koşulabilir. Kullanım: python3 kaynak/seo/bolum-baslik.py <depo>; --kontrol yazmaz, uymayan sayfaları listeler (çıkış kodu 1)."""
import datetime, html, json, os, re, sys
ARG = [a for a in sys.argv[1:] if not a.startswith('--')]; R = ARG[0] if ARG else '.'; KONTROL = '--kontrol' in sys.argv
M = json.load(open(f'{R}/kaynak/seo/metinler.json', encoding='utf-8')); B = M['bolum']; n = []
for b in ('ulkeler', 'sehirler', 'rehberler', 'pasaport', 'ucus', 'hazirlik'):
    for l, k in B[b].items():
        f = f'{R}/{l}/{b}/index.html'
        if not os.path.exists(f): continue
        s = open(f, encoding='utf-8').read(); m = re.search(r'<title>([^<]*)</title>', s)
        if not m or 'http-equiv="refresh"' in s: continue
        y = re.search(r'20\d\d', html.unescape(m[1])); y = y[0] if y else str(datetime.date.today().year)
        eski, yeni = html.unescape(m[1]), k.replace('{y}', y)
        vt = re.search(r'window\.VT_PAGE=\{[^\n]*?"title":\s*("(?:[^"\\]|\\.)*")', s)  # açılan sayfanın sekme başlığı da aynı olmalı
        if re.sub(r' [|·] VeroTrip$', '', eski) == yeni and (not vt or re.sub(r' [|·] VeroTrip$', '', json.loads(vt[1])) == yeni): continue
        n.append(f'/{l}/{b}/: {eski}')
        if KONTROL: continue
        kac = html.escape(yeni, quote=True); js = json.dumps(yeni, ensure_ascii=False).replace('<', '\\u003c')
        s = re.sub(r'<title>[^<]*</title>', lambda _: f'<title>{html.escape(yeni, quote=False)}</title>', s, count=1)
        s = re.sub(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"', lambda x: x[1] + kac + '"', s)
        s = re.sub(r'(window\.VT_PAGE=\{[^\n]*?"title":\s*)"(?:[^"\\]|\\.)*"', lambda x: x[1] + js, s, count=1)
        s = s.replace('"name":' + json.dumps(eski, ensure_ascii=False), '"name":' + js)
        open(f, 'w', encoding='utf-8').write(s)
for b, dil in M.get('bolumAciklama', {}).items():
    for l, yeni in dil.items():
        f = f'{R}/{l}/{b}/index.html'
        if not os.path.exists(f): continue
        s = open(f, encoding='utf-8').read(); m = re.search(r'<meta name="description" content="([^"]*)"', s)
        if not m or 'http-equiv="refresh"' in s or html.unescape(m[1]) == yeni: continue
        n.append(f'/{l}/{b}/ açıklama: {html.unescape(m[1])}')
        if KONTROL: continue
        s = re.sub(r'(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"', lambda x: x[1] + html.escape(yeni, quote=True) + '"', s)
        s = s.replace('"description":' + json.dumps(html.unescape(m[1]), ensure_ascii=False), '"description":' + json.dumps(yeni, ensure_ascii=False).replace('<', '\\u003c'))
        open(f, 'w', encoding='utf-8').write(s)
if KONTROL and n: print('\n'.join(n))
print(f'{len(n)} bölüm sayfasının başlığı ya da açıklaması ' + ('kalıba uymuyor' if KONTROL else 'düzeltildi'))
sys.exit(1 if KONTROL and n else 0)
