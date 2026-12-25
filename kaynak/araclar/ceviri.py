#!/usr/bin/env python3
"""Yolculuk araçlarının 9 dildeki metinleri: eksikleri çıkarır, çevirileri yükler, denetler (23.12.2026).
Katalog: kaynak/araclar/ceviri/<dil>.json = {İngilizce metin: çeviri}. Aynı İngilizce sözcük iki araçta farklı çevrilecekse anahtar "araç::metin" yazılır.
  python3 kaynak/araclar/ceviri.py cikar <dosya>      bütün üreteçleri koşar, çevirisi eksik metinleri [{"en","tr","arac","dil"}] olarak yazar
  python3 kaynak/araclar/ceviri.py ekle <dil> <dosya> {İngilizce: çeviri} dosyasını kataloğa ekler (var olanı ezer)
  python3 kaynak/araclar/ceviri.py denetle [dil…]     yer tutucu, HTML etiketi, bağlantı ve sayı eksiği arar; hata varsa çıkış kodu 1"""
import json, os, re, subprocess, sys, tempfile
from collections import Counter
B = os.path.dirname(os.path.abspath(__file__)); D9 = ('de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja')
URETEC = [f'{B}/{x}.py' for x in ('harita', 'gezi-harita', 'yol', 'birlikte', 'schengen', 'schengen_ret', 'varis_karti', 'vinyet', 'sehir-karti', 'bilmece', 'butce', 'etkinlik-takvimi', 'havalimani', 'rehberler', 'hub')] + [f'{B}/../seo/hakkimizda.py']
yol = lambda l: f'{B}/ceviri/{l}.json'
oku = lambda f: json.load(open(f, encoding='utf-8')) if os.path.exists(f) else {}

def yaz(l, k): open(yol(l), 'w', encoding='utf-8').write(json.dumps(k, ensure_ascii=False, indent=0) + '\n')

def rakam(s):
    """Metindeki sayılar, ayraçsız ("1,234.50" ile "1.234,50" aynı sayılır)."""
    s = re.sub(r'https?://\S+|href="[^"]*"', ' ', s)
    return Counter(re.sub(r'\D', '', x) for x in re.findall(r'\d(?:[\d.,\u00a0\u202f ]*\d)?', re.sub(r'(?<=\d)[.,](?=\s|$)', ' ', s)))

def hatalar(en, c):
    h = []
    for ad, r in (('yer tutucu', r'\{\w+\}'), ('etiket', r'</?[a-z][^>]*>')):
        if Counter(re.findall(r, en)) != Counter(re.findall(r, c)): h.append(ad)
    if not c.strip(): h.append('boş')
    a, b = rakam(en), rakam(c)
    e = [x for x in a - b if x not in ''.join(b)]; f = [x for x in b - a if int(x) > 31 and x not in ''.join(a)]
    if e or f: h.append(f'sayı eksik {e} fazla {f}')
    if re.search(r'[—]', c) and '—' not in en: h.append('uzun çizgi')
    return h

def cikar(hedef):
    f = tempfile.mktemp(); g = tempfile.mktemp()
    kok = os.path.dirname(os.path.dirname(B))
    for u in URETEC: subprocess.run([sys.executable, u, kok], env={**os.environ, 'ARAC_EKSIK': f, 'ARAC_CIFT': g}, check=True)
    tr = {}
    for s in open(g, encoding='utf-8'): a, b = json.loads(s); tr.setdefault(a, b)
    o = {}
    for s in open(f, encoding='utf-8') if os.path.exists(f) else ():
        a, k, l = json.loads(s); x = o.setdefault(k, {'en': k, 'tr': tr.get(k, ''), 'arac': [], 'dil': l}); x['arac'].append(a[:-3])
    json.dump(list(o.values()), open(hedef, 'w', encoding='utf-8'), ensure_ascii=False, indent=0); print(len(o), 'metin →', hedef)

if __name__ == '__main__':
    if sys.argv[1:2] == ['cikar']: cikar(sys.argv[2])
    elif sys.argv[1:2] == ['ekle']:
        l = sys.argv[2]; yeni = oku(sys.argv[3]); assert l in D9 and all(isinstance(v, str) and v.strip() for v in yeni.values())
        yaz(l, {**oku(yol(l)), **yeni}); print(l, len(yeni), 'metin eklendi')
    elif sys.argv[1:2] == ['denetle']:
        n = 0
        for l in sys.argv[2:] or D9:
            for k, c in oku(yol(l)).items():
                h = hatalar(k.split('::')[-1], c)
                if h: n += 1; print(l, '|', '; '.join(h), '|', k[:160], '|', c[:160])
        print(n, 'bulgu'); sys.exit(bool(n))
    else: print(__doc__)
