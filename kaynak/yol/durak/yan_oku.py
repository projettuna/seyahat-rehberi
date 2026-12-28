"""Kasaba yolu karelerini (veri/yol/yan, biçimi rota.js karoEkle'nin üstünde) kenar kenar okur; yol-cek.py, bagla.py ve calisma-guncelle.py kullanır. Ek kurulum gerekmez."""
import glob, json, os
BOLGE = 'na/' if os.environ.get('BOLGE') == 'na' else ''  # veri/yol/na: ABD, Kanada, Meksika
def kenarlar(R):
    """{'ad': karenin adı, 'i': karedeki sırası, 'bolge': işleme bölgesi, 'u': ülke sırası (ag.json "u"), 'km', 'c': kaba çizgi [(boylam, enlem)]}"""
    for f in sorted(glob.glob(f'{R}/veri/yol/{BOLGE}yan/*.json')):
        ad = os.path.basename(f)[:-5]; o = json.load(open(f, encoding='utf-8')); d, e = o['d'], o['e']; n = []; x = y = i = 0; j = 0
        for k in range(0, len(d), 2): x += d[k]; y += d[k+1]; n.append((x, y))
        while i < len(e):
            a, b, km, u, _, g = e[i:i+6]; p, q = n[a]; c = [(p/1e4, q/1e4)]
            for k in range(i+6, i+6+2*g, 2): p += e[k]*10; q += e[k+1]*10; c.append((p/1e4, q/1e4))
            c.append((n[b][0]/1e4, n[b][1]/1e4)); i += 6+2*g; j += 1
            if u: yield dict(ad=ad, i=j-1, bolge=f'{int(c[0][1]//6*6)}_{int(c[0][0]//8*8)}', u=u, km=km/100, c=c)  # ülkesi 0 olan araba feribotudur, yola oturtulmaz
