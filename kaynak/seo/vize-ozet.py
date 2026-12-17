#!/usr/bin/env python3
"""Ülke sayfası "vize özeti" verisi (SEO dönemi, 17.12.2026).
veri/pasaport/*.json'dan her hedef için pasaport sayısını duruma göre toplar ve
app/vt.*.js içindeki /*VOZ*/ ... /*VOZ-SON*/ arasına gömer. Kapsamı 150 pasaportun
altındaki hedef için özet üretilmez (eksik veri sayı gibi görünmesin).
Kullanım: python3 kaynak/seo/vize-ozet.py <depo>  (sonra yeniden-hash.sh)"""
import json, glob, os, re, sys, collections
R = sys.argv[1] if len(sys.argv) > 1 else '.'
POP = ["US","GB","CA","AU","DE","FR","IN","CN","BR","JP","TR","MX"]
SIRA = ["vizesiz","on_izin","evize","kapida","kosullu_evize","vize","serbest_dolasim","ozel"]
idx = json.load(open(f'{R}/veri/pasaport/index.json'))
KS = idx.get('kaynaklar', {})
D = collections.defaultdict(lambda: {"c": collections.Counter(), "s": collections.Counter(), "k": collections.Counter(), "t": [], "p": {}})
for f in sorted(glob.glob(f'{R}/veri/pasaport/*.json')):
    pp = os.path.basename(f)[:-5]
    if pp in ("index", "KKTC"): continue
    j = json.load(open(f))
    for h, v in (j.get('hedefler') or {}).items():
        d = v.get('durum')
        if d not in SIRA or h == pp: continue
        x = D[h]; x["c"][d] += 1; x["t"].append(j.get('son_kontrol') or '')
        if d == "vizesiz" and isinstance(v.get('sure'), str) and re.fullmatch(r'\d+/\d+', v['sure']): x["s"][v['sure']] += 1
        if v.get('kaynak'): x["k"][v['kaynak']] += 1
        if pp in POP: x["p"][pp] = d
O = {}
for h, x in sorted(D.items()):
    n = sum(x["c"].values())
    if n < 150: continue
    src = []
    for kk, _ in x["k"].most_common(3):
        for s in KS.get(kk, []):
            if s.get('url', '').startswith('https://') and s['url'] not in [y[1] for y in src]:
                src.append([s.get('ad_en') or s.get('ad'), s['url']])
    O[h] = {"n": n, "c": [x["c"].get(d, 0) for d in SIRA],
            "s": x["s"].most_common(1)[0][0] if x["s"] and x["s"].most_common(1)[0][1] * 2 >= x["c"]["vizesiz"] else "",
            "d": min(t for t in x["t"] if t), "p": [[p, x["p"][p]] for p in POP if p in x["p"]], "k": src[:2]}
# İç bağlantı (17.12.2026): gezilecek yeri olan (rehberli) ülkeler; ülke sayfası altında "diğer Schengen rehberleri" için.
REH = sorted(os.path.basename(f)[:-5] for f in glob.glob(f'{R}/veri/ulke-rehber/[A-Z][A-Z].json') if (json.load(open(f, encoding='utf-8')).get('gezilecek')))
js = '/*VOZ*/const VOZ = ' + json.dumps({"sira": SIRA, "h": O, "r": REH}, ensure_ascii=False, separators=(',', ':')) + ';/*VOZ-SON*/'
vt = glob.glob(f'{R}/app/vt.*.js'); vt = [p for p in vt if p.endswith('.js')]
assert len(vt) == 1, vt
s = open(vt[0], encoding='utf-8').read()
if '/*VOZ*/' in s: s = re.sub(r'/\*VOZ\*/.*?/\*VOZ-SON\*/', lambda m: js, s, flags=re.S)
else: s = s.replace('function viewCountry(iso){', js + '\nfunction viewCountry(iso){', 1)
open(vt[0], 'w', encoding='utf-8').write(s)
print(f'{len(O)} hedef özetlendi →', vt[0], f'({len(js)//1024} KB)')
