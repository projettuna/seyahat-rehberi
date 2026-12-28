#!/usr/bin/env python3
"""Yoldayız durakları, 4. adım: Overture Places'ten (Overture Maps Foundation, aylık, hesapsız) araç servisi, lastikçi, çekici ve şarj kayıtlarını indirir.
Kaynak: s3://overturemaps-us-west-2/release/<sürüm>/theme=places/type=place. Lisans kayda göre CDLA-Permissive-2.0, Apache-2.0 (Foursquare) ya da CC0-1.0 (AllThePlaces).
Balkan ülkelerinde çekicilerin çoğu başka kategoride (taşımacılık, oto galeri) ya da kategorisiz kayıtlı: oralarda adı çekici diyen yerler kategorisine bakılmadan alınır.
Çıktı: <klasör>/ov.jsonl ve <klasör>/ov.meta.json (sürüm). Bütün dosya inmez, yalnız gereken sütunlar okunur (~2 dakika).
Kullanım: python3 kaynak/yol/durak/overture-cek.py <klasör>     (gerekir: pip install pyarrow)"""
import json, os, sys
import pyarrow as pa, pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as pf
K = sys.argv[1]; S = pf.S3FileSystem(region='us-west-2', anonymous=True); KOK = 'overturemaps-us-west-2/release'
TUR = ['towing_service', 'emergency_roadside_service', 'roadside_assistance', 'automotive_repair', 'automotive_service', 'hybrid_car_repair', 'motorcycle_repair', 'auto_electrical_repair', 'tire_dealer_and_repair', 'tire_shop', 'battery_store', 'auto_dealer', 'motorcycle_dealer', 'auto_body_shop', 'ev_charging_station']
BALKAN = ['AL', 'BA', 'BG', 'CY', 'GR', 'HR', 'HU', 'MD', 'ME', 'MK', 'MT', 'RO', 'RS', 'SI', 'XK']
# kaba süzgeç (aksanlı ve aksansız yazımlar); asıl süzgeç overture-bagla.py'de
CEKICI = r'(?i)[sš]lep|shlep|шлеп|v[lu][ečc]+n[ai] slu[zž]b|влечн|autobartj|karr?oa?trec|tract[aă]ri|autom[eé]nt|aut[oó]ment|avtovlek|pomo[cćčšk]h? na (?:pat|put|cest)|помош на пат|пътна помощ|patna pomosht|репатрак|οδικ[ηή] βο[ηή]θεια|odiki voi?theia|roadside assist|road assist|towing|tow truck|asistence rrugore|asisten[tț][aă] rutier'
SUTUN = ['id', 'names', 'taxonomy', 'confidence', 'addresses', 'brand', 'phones', 'websites', 'sources', 'bbox', 'operating_status']
surum = sorted(x.base_name for x in S.get_file_info(pf.FileSelector(KOK)) if x.type == pf.FileType.Directory)[-1]
D = ds.dataset(f'{KOK}/{surum}/theme=places/type=place', filesystem=S, format='parquet')
x, y = pc.field('bbox', 'xmin'), pc.field('bbox', 'ymin'); n = 0
KUTU = (-170, -50, 14, 72) if os.environ.get('BOLGE') == 'na' else (-32, 46, 27, 72)
with open(f'{K}/ov.jsonl', 'w', encoding='utf-8') as f:
    for b in D.to_batches(columns=SUTUN, filter=(x > KUTU[0]) & (x < KUTU[1]) & (y > KUTU[2]) & (y < KUTU[3]), batch_size=100000, batch_readahead=6, fragment_readahead=4):
        tur = pc.fill_null(pc.is_in(pc.struct_field(b['taxonomy'], 'primary'), pa.array(TUR)), False); ad = pc.fill_null(pc.match_substring_regex(pc.struct_field(b['names'], 'primary'), CEKICI), False)
        for r in b.filter(pc.or_(tur, ad)).to_pylist():
            k = (r['taxonomy'] or {}).get('primary') or ''
            if k not in TUR and ((r['addresses'] or [None])[0] or {}).get('country') not in BALKAN: continue
            if r['operating_status'] not in (None, 'open') or (r['confidence'] or 0) < .5: continue
            a = (r['addresses'] or [None])[0] or {}; m = r['brand'] or {}
            f.write(json.dumps(dict(i=r['id'], k=k, al=(r['taxonomy'] or {}).get('alternates') or [], ad=(r['names'] or {}).get('primary') or '', c=round(r['confidence'], 3), x=round(r['bbox']['xmin'], 5), y=round(r['bbox']['ymin'], 5),
                u=a.get('country'), t=r['phones'] or [], w=(r['websites'] or [''])[0], m=(m.get('names') or {}).get('primary') or '',
                s=sorted({(s['dataset'], (s['update_time'] or '')[:10]) for s in r['sources'] if s['dataset'] != 'Overture'})), ensure_ascii=False)+'\n'); n += 1
json.dump(dict(surum=surum), open(f'{K}/ov.meta.json', 'w')); print('kayıt', n, surum)
