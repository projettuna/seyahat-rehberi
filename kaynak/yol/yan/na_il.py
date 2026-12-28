# Kuzey Amerika şehirlerinin eyaleti/ili -> kaynak/yol/na-il.json ({"x,y" (×100): ad}). Aynı adlı şehirler (Portland, Springfield…) bununla ayrılır; yol.py na/sehir.json'a yazar.
# Kullanım: python3 kaynak/yol/yan/na_il.py <cities500.json> <admin1.json>   (dosyalar na_yer.py'dekilerle aynı: GeoNames, CC BY 4.0)
import json, math, sys, unicodedata
C = json.load(open(sys.argv[1], encoding='utf-8')).values()
BA = {x['code']: x['name'] for x in json.load(open(sys.argv[2], encoding='utf-8'))}
A = json.load(open('veri/yol/na/ag.json', encoding='utf-8'))
def nrm(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
km = lambda a, b, c, d: math.hypot((a-c)*math.cos(math.radians(b)), b-d)*111.2
E = json.load(open('veri/yol/eyalet-sinir.json', encoding='utf-8'))  # cities500'de yeri olmayan köyler (Nelson House) sınır çokgeninden
def icinde(x, y, h): return sum(1 for a, b in zip(h, h[-1:] + h[:-1]) if (a[1] > y) != (b[1] > y) and x < (b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]) % 2
C = [c for c in C if c['countrycode'] in ('US', 'CA', 'MX')]
o, yok = {}, []
for s in A['s']:
    u, x, y = A['u'][s[0]], A['d'][2*s[1]]/100, A['d'][2*s[1]+1]/100
    ad = {nrm(s[4]), *map(nrm, s[3])}
    yakin = sorted(((km(x, y, c["longitude"], c["latitude"]), c["countrycode"], c["admin1code"], c) for c in C if c["countrycode"] == u and abs(c["latitude"]-y) < .5 and abs(c["longitude"]-x) < .7), key=lambda z: z[0])
    ayni = [z for z in yakin if z[0] < 30 and (nrm(z[3]['name']) in ad or ad & {nrm(a) for a in z[3]['alternatenames']})]
    z = max(ayni, key=lambda z: (nrm(z[3]['name']) == nrm(s[4]), z[3]['population'] / (1 + z[0]))) if ayni else (yakin[0] if yakin else None)
    if not ayni: yok.append((s[4], u, z and (z[3]['name'], round(z[0], 1), BA.get(u+'.'+z[2]))))
    b = BA.get(u+'.'+z[2]) if z else None
    if not b: b = next((v['ad'] for k, v in E.items() if k.startswith(u) and any(icinde(x, y, h) for h in v['h'])), None)
    if not b: b = min((min(km(x, y, *p) for h in v['h'] for p in h), v['ad']) for k, v in E.items() if k.startswith(u))[1]  # kıyı köyü: kaba çokgenin dışında
    cokgen = [v['ad'] for k, v in E.items() if u != 'MX' and k.startswith(u) and any(icinde(x, y, h) for h in v['h'])]
    if len(cokgen) == 1 and cokgen[0] != b and b != 'District of Columbia': b = cokgen[0]  # ikiz sınır şehri (Bristol): yol düğümünün durduğu yaka
    if not b: raise SystemExit('eyaletsiz: ' + s[4])
    o[f'{A["d"][2*s[1]]},{A["d"][2*s[1]+1]}'] = b
json.dump(o, open('kaynak/yol/na-il.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
print(len(A['s']), len(o), 'adı tutmayan:', len(yok)); [print(' ', q) for q in yok[:40]]
