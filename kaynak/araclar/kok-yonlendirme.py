"""Dil öneki olmayan kısa adresler: verotrip.com/trip-budget → ziyaretçinin dilindeki sayfa.
Videolarda ve elle yazılan adreslerde dil yazmaz. Dil seçimi app/vt.kaynak.js ile aynı: kayıtlı dil, tarayıcı dili, yoksa İngilizce.
Paylaşılan kısa adreste X, WhatsApp ve Facebook betik çalıştırmaz; önizleme için İngilizce sayfanın og etiketleri kopyalanır.
Kullanım (depo kökünde): python3 kaynak/araclar/kok-yonlendirme.py [kök]"""
import os, re, sys
K = sys.argv[1] if len(sys.argv) > 1 else '.'
DILLER = 'tr en de fr nl es it ru ar zh ja'.split()
ADRES = '''travel-tools road-trip travel-map trip-budget schengen-90-180 airport-to-city city-pass-calculator digital-arrival-cards europe-vignettes
passport-validity visa-free-map visa-free-together schengen-visa-refusal-rates greek-islands-visa-on-arrival world-events
daily-country open-visa-data guides etias-eta ulkeler sehirler seyahatim dogrulayici kontrol esim ne-degisti'''.split()
SAYFA = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>VeroTrip</title><meta name="robots" content="noindex"><meta name="referrer" content="strict-origin-when-cross-origin">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<link rel="canonical" href="https://verotrip.com/en/{a}/">
{og}
<script>(function(){{var D={d},L="en";try{{var v=localStorage.getItem("site-lang")||localStorage.getItem("vize-lang"),n=(navigator.language||"").slice(0,2).toLowerCase();L=D.indexOf(v)>=0?v:D.indexOf(n)>=0?n:"en"}}catch(e){{}}location.replace("/"+L+"/{a}/"+location.search+location.hash)}})()</script>
<noscript><meta http-equiv="refresh" content="0;url=/en/{a}/"></noscript></head><body><a href="/en/{a}/">VeroTrip</a></body></html>
'''
def oku(l, a):
    y = os.path.join(K, l, a, 'index.html')
    h = open(y, encoding='utf-8').read() if os.path.exists(y) else ''
    return h if 'http-equiv="refresh"' not in h else ''
for a in ADRES:
    dil = [l for l in DILLER if oku(l, a)]   # sayfanın olmadığı dilde İngilizcesi açılır
    assert 'en' in dil, a + ': İngilizce sayfa yok'
    if len(dil) < len(DILLER): print(a, 'yalnız', dil)
    os.makedirs(os.path.join(K, a), exist_ok=True)
    open(os.path.join(K, a, 'index.html'), 'w', encoding='utf-8').write(SAYFA.format(a=a, og='\n'.join(re.findall(r'<meta (?:property="og:|name="twitter:)[^>]*>', oku('en', a))), d=str(dil).replace("'", '"').replace(' ', '')))
print('Kısa adres:', len(ADRES))
