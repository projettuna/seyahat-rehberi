#!/bin/bash
# Kasaba ve köy yollarını baştan üretir (OKU.md). İş klasörü: YAN_IS (varsayılan /tmp/yan-is, ~14 GB); 4 çekirdek ve 16 GB bellekle ~1 saat. Yarıda kalırsa yeniden koşulur, biten kare ve bölge atlanır.
set -e
cd "$(dirname "$0")"; export YAN_IS=${YAN_IS:-/tmp/yan-is}; mkdir -p "$YAN_IS"
python3 indir.py                # Overture yolları, 2 derecelik kareler
[ -f "$YAN_IS/ulke.pkl" ] || python3 ulke.py
python3 hazir.py 4              # her parçanın ülkesi ve ana ağdaki yolun üstünde olup olmadığı
python3 feribot.py               # fiyort ve ırmak feribotları (feribot.json; hatların seçimi: feribot_cek.py, feribot_sec.py, OKU.md)
python3 -c 'import dij'
python3 blok.py | sort -rn | awk '{print $2}' | OMP_NUM_THREADS=1 xargs -r -P 4 -n 4 python3 blok.py   # 3 derecelik bölgelerde komşu yerler arasındaki en hızlı yollar
python3 blok.py iskele          # feribot iskelelerinden çevredeki yerlere giden yollar (~1 dk)
python3 omurga.py               # büyük şehirler arası en hızlı yollar
python3 karo.py "$YAN_IS/yan"   # kareler ve ana.json
python3 agduz.py "$YAN_IS/ag.json"
python3 paketle.py "$YAN_IS/ag.json" "$YAN_IS/yan" ../../../veri/yol
