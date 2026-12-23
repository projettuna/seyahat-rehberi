#!/usr/bin/env python3
"""Fotoğrafsız kartlara indirilmiş yer fotoğrafını bağlar (Tuna 6.12: "hala fotoğraf olmayan yerler var").
Depo kökünde: python3 kaynak/rehber/foto-bagla.py
- foto/yer/kaynak.json'da (Yer fotograflari iş akışı) kartın kimliğiyle AYNI anahtar varsa ve dosya indirilmişse kartın foto alanı doldurulur.
- Yalnız açık eşleşme: anahtar = kart kimliği (ya da aşağıdaki ESLE tablosu). Tahmin yok; fotoğrafı olan karta dokunulmaz.
- Ülke betiği (/mnt/project-files/urun-site/ulke-betik/<iso>.py) yeniden çalışınca bu betiği de yeniden çalıştırın.
Kartlar: gezilecek, zengin.yeme_icme, zengin.yeme_yer, zengin.kalinacak."""
import json, os, glob
K = json.load(open('foto/yer/kaynak.json', encoding='utf-8'))
# Kart kimliği liste anahtarından farklıysa (ör. ID'de "yogyakarta" anahtarı şehir kapağına, Prambanan'a ait; gezilecek "yogyakarta" kartı Kraton'dur)
ESLE = {('ID', 'gezilecek', 'yogyakarta'): 'kraton',
        # 11.12 Avrupa: aynı yeri gösteren mevcut fotoğraf
        ('SK', 'yeme_yer', 'ufo-yemek'): 'ufo', ('TR', 'yeme_yer', 'kadikoy-yemek'): 'ist-kadikoy', ('ME', 'yeme_yer', 'istiridye-yemek'): 'hercegnovi',
        ('IS', 'yeme_yer', 'midbaer-yemek'): 'reykjavik', ('IT', 'yeme_yer', 'bacari'): 'venedik-merkez', ('ES', 'yeme_yer', 'barceloneta-yemek'): 'barceloneta',
        ('FR', 'yeme_yer', 'nissarde'): 'vieuxnice', ('GR', 'yeme_yer', 'dd-sahil-yemek'): 'fener',
        ('NL', 'kalinacak', 'ams-noord'): 'noord', ('IS', 'kalinacak', 'rvk-laugardalur'): 'laugardalslaug', ('BG', 'kalinacak', 'sof-merkez'): 'serdika',
        ('BD', 'kalinacak', 'bd-gulshan'): 'gulshan', ('BD', 'kalinacak', 'bd-kolatoli'): 'kolatoli', ('PK', 'kalinacak', 'pk-gulberg'): 'gulberg', ('PK', 'kalinacak', 'pk-karimabad'): 'baltit',
        ('TJ', 'kalinacak', 'tj-rudaki'): 'rudaki', ('TM', 'kalinacak', 'tm-merkez'): 'askabat', ('TL', 'kalinacak', 'tl-dili'): 'dili', ('TL', 'kalinacak', 'tl-beloi'): 'atauro'}
# Bilerek fotoğrafsız bırakılanlar (marka logosu görünüyordu, 6.12): bağlanmaz.
HARIC = {('ID', 'sate-klathak'), ('VN', 'ca-phe-trung')}
n = 0
for f in sorted(glob.glob('veri/ulke-rehber/[A-Z][A-Z].json')):
    iso = os.path.basename(f)[:2]; d = json.load(open(f, encoding='utf-8')); z = d.get('zengin') or {}; FK = K.get(iso, {}); deg = 0
    for g, xs in (('gezilecek', d.get('gezilecek') or []), ('yeme_icme', z.get('yeme_icme') or []), ('yeme_yer', z.get('yeme_yer') or []), ('kalinacak', z.get('kalinacak') or [])):
        for x in xs:
            if not isinstance(x, dict) or x.get('foto') or (iso, x.get('id')) in HARIC: continue
            key = ESLE.get((iso, g, x.get('id')), x.get('id'))
            k = FK.get(key)
            if not k or not os.path.exists('foto/yer/%s-%s-480.webp' % (iso.lower(), key)): continue
            x['foto'] = {"d": iso.lower() + '-' + key, "sahip": k.get('sahip'), "lisans": k.get('lisans'), "sayfa": k.get('sayfa')}; deg += 1
    if deg:
        json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); n += deg; print(iso, deg)
print('bağlanan fotoğraf', n)
