#!/usr/bin/env python3
"""Eyalet kural metinlerinin 9 dildeki çevirisi: hiçbir satır eksik ya da sahipsiz değil, İngilizcedeki her sayı çeviride de var.
Yerel: python3 kaynak/test/eyalet-ceviri-test.py"""
import json, os, re, sys
R = os.path.abspath(f'{os.path.dirname(os.path.abspath(__file__))}/../..'); sys.path.insert(0, f'{R}/kaynak/araclar')
from yol_eyalet import KONU, ozet
def sayilar(s):
    s = s.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩０１２３４５６７８９', '01234567890123456789'))
    s = re.sub(r'(?<=\d)[,.\u00a0\u202f\u066c](?=\d{3}(?!\d))|(?<=\d) (?=\d{3}(?!\d))', '', s)
    return {float(x) for x in re.findall(r'\d+(?:\.\d+)?', re.sub(r'(?<=\d)[,\u066b](?=\d)', '.', s))}
en = {ozet(x['metin']['en']): x['metin']['en'] for c in ('US', 'CA') for v in json.load(open(f'{R}/veri/yol/eyalet/{c}.json', encoding='utf-8'))['eyalet'].values() for k, x in v.items() if k in KONU}
hata = []
for l in 'de fr nl es it ru ar ja zh'.split():
    t = json.load(open(f'{R}/kaynak/yol/eyalet-ceviri/{l}.json', encoding='utf-8'))
    hata += [f'{l}: {len(set(en) - set(t))} satırın çevirisi yok ({", ".join(sorted(set(en) - set(t))[:5])})'] if set(en) - set(t) else []
    hata += [f'{l}: {len(set(t) - set(en))} sahipsiz çeviri'] if set(t) - set(en) else []
    hata += [f'{l} {k}: sayı eksik {sorted(sayilar(en[k]) - sayilar(t[k]))}' for k in en if k in t and sayilar(en[k]) - sayilar(t[k])]
print('\n'.join(hata) or f'eyalet çevirileri tamam: {len(en)} metin x 9 dil'); sys.exit(1 if hata else 0)
