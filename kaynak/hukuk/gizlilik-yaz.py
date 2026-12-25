#!/usr/bin/env python3
"""metinler.json'daki gizlilik metnini <dil>/gizlilik/index.html sayfalarına yazar (25.12.2026). Sayfanın geri kalanına dokunmaz.
python3 kaynak/hukuk/gizlilik-yaz.py [kök] [metinler.json]   Ardından bicim.py koşulur (tarih ve boşluk biçimi oradan gelir)."""
import html, json, os, re, sys
R = sys.argv[1] if len(sys.argv) > 1 else '.'
M = json.load(open(sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'metinler.json'), encoding='utf-8'))
n = 0
tir = lambda x: html.escape(x, quote=False).replace('"', '&quot;')
for l in 'tr en de fr nl es it ru ar zh ja'.split():
    f = f'{R}/{l}/gizlilik/index.html'; s = open(f, encoding='utf-8').read()
    def par(x):
        x = tir(x).replace('hello@verotrip.com', '<a href="mailto:hello@verotrip.com">hello@verotrip.com</a>')
        return '<p>' + (re.sub(r'\d+/\d+/EU', r'<bdi dir="ltr">\g<0></bdi>', x) if l == 'ar' else x) + '</p>'
    g = ''.join(f'<h2>{tir(b)}</h2>' + ''.join(map(par, p)) for b, p in M[l]['gizlilik']['bolumler'])
    a = s.index('<h2>', s.index('<article class="seo">')); z = s.index(f'<p><a href="/{l}/kosullar/">', a)
    y = s[:a] + g + s[z:]
    y, k = re.subn(r'(<p class="seo-kaynak">[^<\d]*)\d[^<·]*?( ·[^<]*)?(</p>)', lambda m: m[1] + '.'.join(reversed(M['guncelleme_sayfa']['gizlilik'].split('-'))) + (m[2] or '') + m[3], y, count=1); assert k, f
    if y != s: open(f, 'w', encoding='utf-8').write(y); n += 1
print(f'{n} gizlilik sayfası yazıldı')
