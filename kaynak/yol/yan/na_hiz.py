# ABD ve Kanada'da ana yol altı sınıfların varsayılan hızını yükseltir: indir.py'nin Avrupa'ya göre hızları (ikinci sınıf yol 58 km/sa) kırsal ABD yolunu (55 mil ≈ 88 km/sa)
# yavaş gösteriyor, en hızlı yol diye geniş dolanan yol seçiliyordu (Joquin–McKenzie 75 yerine 98 km). Yalnız varsayılanda duran parçalar değişir; hız sınırı ya da toprak kaplama yüzünden
# daha yavaş yazılan parça kalır. Ham kare bir kez işlenir ('hz' işareti). Kullanım: BOLGE=na YAN_IS=/tmp/na python3 na_hiz.py   (hazir.py'den sonra)
import os
from saha import *
YENI = {1: (88, 96), 2: (68, 80), 3: (58, 74), 4: (46, 62)}  # sınıf: (indir.py'nin varsayılanı, yeni)
say = 0
for f in os.listdir(W+'/ham'):
    if f.startswith('900_') or f.count('.') != 1: continue
    z = dict(np.load(W+'/ham/'+f))
    if 'hz' in z or not len(z['c']): continue
    e = np.load(W+'/ek/'+f); us = (e['ua'] == 0) | (e['ua'] == 1); v = z['v'].copy()
    for c, (es, yeni) in YENI.items():
        w = us & (z['c'] == c) & (np.abs(z['v']-es) < .01); v[w] = yeni; say += int(w.sum())
    z['v'] = v; z['hz'] = np.array(1); np.savez(W+'/ham/'+f, **z)
print('hızı yükseltilen parça', say)
