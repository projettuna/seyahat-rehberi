# Yazı tiplerini kendi sunucumuzdan sunmak için (Hukuk: ziyaretçi IP'si Google'a gitmesin; Tasarım: hız).
# font/kaynak.txt'deki Google Fonts CSS'ini woff2 olarak indirir, font/*.woff2 ve font/fonts.css üretir.
# Aileler SIL Open Font License 1.1 (Manrope, IBM Plex Sans, IBM Plex Sans Arabic, IBM Plex Mono, Bricolage Grotesque, Figtree).
import os, re, hashlib, urllib.request
D = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
css = get(open(os.path.join(D, "kaynak.txt")).read().strip()).decode()
for f in os.listdir(D):
    if f.endswith(".woff2"): os.remove(os.path.join(D, f))
def yerel(m):
    u = m.group(1); b = get(u); n = hashlib.sha1(u.encode()).hexdigest()[:12] + ".woff2"
    open(os.path.join(D, n), "wb").write(b); return "url(/font/" + n + ")"
css = re.sub(r"url\((https://fonts\.gstatic\.com/[^)]+)\)", yerel, css)
open(os.path.join(D, "fonts.css"), "w").write("/* VeroTrip: kendi sunucumuzdan yazı tipleri (SIL OFL 1.1). Üretici: font/indir.py */\n" + css)
print(len(re.findall("@font-face", css)), "font-face,", len([f for f in os.listdir(D) if f.endswith(".woff2")]), "dosya")
