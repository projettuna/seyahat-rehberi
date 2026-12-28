#!/bin/bash
# Kuzey Amerika (ABD, Kanada, Meksika) yol verisini baştan üretir -> veri/yol/na (OKU-na.md). 4 çekirdek, 16 GB; ham veri hazırsa ~10 dk.
# Kullanım: bash na_hepsi.sh <yardımcı veri klasörü>   (ne_10m_populated_places.geojson, cities500.json, admin1.json)
set -e
cd "$(dirname "$0")"; export BOLGE=na YAN_IS=${YAN_IS:-/tmp/na}; E=$1
[ -d "$YAN_IS/ham" ] || python3 na_indir.py   # Overture yolları (~40 dk); devir notundaki ortak klasörde hazır kopyası var
python3 na_ek.py                              # Meksika'nın "unclassified" kır yolları (bir kez)
python3 hazir.py 4                            # her parçanın ülkesi
python3 na_hiz.py                             # ABD ve Kanada varsayılan hızları
python3 feribot.py                            # feribot-na.json (yeniden seçme: na_feribot.py)
rm -f ../../../veri/yol/na/ag.json "$YAN_IS/y.json" "$YAN_IS/libdij.so"
python3 na_ag.py "$E/ne_10m_populated_places.geojson" "$E/cities500.json"
python3 na_yer.py "$E/cities500.json" "$E/admin1.json"
rm -rf "$YAN_IS/blok" "$YAN_IS/yan"
python3 blok.py | sort -rn | awk '{print $2}' | OMP_NUM_THREADS=1 xargs -r -P 4 -n 4 python3 blok.py
python3 karo.py "$YAN_IS/yan"
python3 paketle.py ../../../veri/yol/na/ag.json "$YAN_IS/yan" ../../../veri/yol/na
python3 na_harita.py
python3 sinir_bol.py --yaz                   # sınırı geçen yol parçaları (ag.json ve karolara "sb"); gecit.py damgasından önce
python3 ../gecit/gecit.py                     # kışın kapanan yol, sınır kapısı, feribot -> veri/yol/na/gecit.json (damga değiştiği için her üretimde)
