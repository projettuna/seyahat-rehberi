#!/usr/bin/env python3
"""Türkiye posta kodu → ilçe listesi (posta.json). TomTom sokak önerisinde ilçe yazmaz, posta kodu yazar; ilçe buradan bulunur.
Kaynak: PTT posta kodu listesi (postakodu.ptt.gov.tr), npm turkey-neighbourhoods paketinin src/data/neighbourhoods.json dosyası (MIT).
Birden çok ilçede kullanılan kod yazılmaz. Kullanım: npm pack turkey-neighbourhoods; python3 posta-uret.py <neighbourhoods.json>"""
import collections, json, os, sys
m = collections.defaultdict(set)
for _, il, ilce, _, kod in json.load(open(sys.argv[1], encoding="utf-8")): m[kod].add((il, ilce))
o = collections.defaultdict(lambda: collections.defaultdict(list))
for kod, y in sorted(m.items()):
    if len(y) == 1: il, ilce = next(iter(y)); o[il][ilce].append(kod)
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "posta.json"), "w", encoding="utf-8") as f:
    json.dump({ilce + "|" + il: " ".join(k) for il, v in sorted(o.items()) for ilce, k in sorted(v.items())}, f, ensure_ascii=False, indent=0); f.write("\n")
print(len(m), "kod,", sum(len(y) > 1 for y in m.values()), "kod birden çok ilçede")
