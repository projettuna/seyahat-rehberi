#!/usr/bin/env python3
"""Güncel main'i (ya da verilen dalları) bu dala alır; tek satırlık JSON ve site haritası çakışmalarını yapısal olarak çözer.
Neden (22.12.2026): veri dosyaları tek satır olduğu için git, farklı ülkelere dokunan iki dalı bile çakışık sayar.
  python3 kaynak/yayin/birlestir.py                    origin/main'i al
  python3 kaynak/yayin/birlestir.py origin/dal1 ...    toplu PR için dalları sırayla al
JSON: üç yönlü birleştirme (ortak ata, bu dal, gelen). İki taraf AYNI alanı farklı değiştirdiyse seçim yapılmaz: alanın yolu
yazılır, dosya çakışık kalır, çıkış kodu 1 olur; elle çözün. Yalnız şu alanlar kendiliğinden çözülür: son kontrol günü (yenisi), kapsam/toplam sayıları (iki fark toplanır).
"""
import json, re, subprocess, sys

def git(*a, ham=False):
    r = subprocess.run(['git', *a], capture_output=True)
    return r.stdout if ham else r.stdout.decode('utf8')

YOK = object()
GUN = re.compile(r'^\d{4}-\d\d-\d\d$')

def kimlik(liste):
    """Nesne listesi için benzersiz anahtar; yoksa None."""
    if not all(isinstance(x, dict) for x in liste): return None
    for k in (('iso', 'id'), ('id',), ('iso',), ('kod',)):
        if all(all(isinstance(x.get(a), str) for a in k) for x in liste):
            v = [tuple(x[a] for a in k) for x in liste]
            if len(set(v)) == len(v): return k
    return None

def birles(b, o, t, yol, cakisma):
    if o is YOK and t is YOK: return YOK
    if o is not YOK and t is not YOK and o == t: return o
    if b is not YOK and o is not YOK and o == b: return t
    if b is not YOK and t is not YOK and t == b: return o
    if o is YOK and b is YOK: return t
    if t is YOK and b is YOK: return o
    if isinstance(o, dict) and isinstance(t, dict):
        bb = b if isinstance(b, dict) else {}
        c = {}
        sirali = list(t) == sorted(t)
        for k in [*t, *[k for k in o if k not in t]]:
            v = birles(bb.get(k, YOK), o.get(k, YOK), t.get(k, YOK), yol + '/' + str(k), cakisma)
            if v is not YOK: c[k] = v
        return {k: c[k] for k in sorted(c)} if sirali and len(t) > 2 else c
    if isinstance(o, list) and isinstance(t, list) and isinstance(b, list):
        hepsi = b + o + t
        if all(isinstance(x, (str, int)) for x in hepsi) and all(len(set(x)) == len(x) for x in (b, o, t)):
            c = [x for x in t if x in o or x not in b] + [x for x in o if x not in t and x not in b]
            return sorted(c) if t == sorted(t) else c
        k = kimlik(b) and kimlik(o) and kimlik(t)
        if k and kimlik(b) == kimlik(o) == k:
            an = lambda x: tuple(x[a] for a in k)
            B, O, T = ({an(x): x for x in l} for l in (b, o, t))
            c = {}
            for a in [*T, *[a for a in O if a not in T]]:
                v = birles(B.get(a, YOK), O.get(a, YOK), T.get(a, YOK), yol + '/' + '-'.join(a), cakisma)
                if v is not YOK: c[a] = v
            return [c[a] for a in (sorted(c) if list(T) == sorted(T) else c)]
    ad = yol.rsplit('/', 1)[-1]
    if (ad in ('kapsam', 'toplam', 'hedef_sayisi') or yol.startswith('/kapsam/')) and all(type(x) is int for x in (b, o, t)): return o + t - b
    if ad == 'son_kontrol' and all(isinstance(x, str) and GUN.match(x) for x in (o, t)): return max(o, t)
    cakisma.append(yol)
    return t

def yaz_bicimi(metin):
    v = json.loads(metin); son = '\n' if metin.endswith('\n') else ''
    for kw in (dict(separators=(',', ':')), dict(indent=1), dict(indent=2), dict()):
        if json.dumps(v, ensure_ascii=False, **kw) + son == metin: return kw, son
    return None, son

def harita(b, o, t, cakisma):
    """sitemap.xml: her <url> satırı adresiyle anahtarlanır."""
    ayir = lambda s: {re.search(r'<loc>([^<]*)</loc>', x).group(1): x for x in s.split('\n') if '<loc>' in x}
    B, O, T = ayir(b), ayir(o), ayir(t); c = {}
    gun = re.compile(r'<lastmod>([^<]*)</lastmod>')
    for a in [*T, *[a for a in O if a not in T]]:
        x, y, z = B.get(a), O.get(a), T.get(a)
        if y == z or x == y: v = z
        elif x == z: v = y
        elif y and z and gun.sub('', y) == gun.sub('', z): v = max(y, z, key=lambda s: gun.search(s).group(1))
        else: cakisma.append(a); v = z
        if v: c[a] = v
    bas, son = t[:t.index('<url>')], t[t.rindex('</url>') + 6:]
    return bas + '\n'.join(c.values()) + son

def al(kaynak):
    r = subprocess.run(['git', 'merge', '--no-edit', kaynak], capture_output=True, text=True)
    if r.returncode == 0: print(kaynak + ': çakışmasız alındı'); return True
    asama = {}
    for l in git('ls-files', '-u', '-z').split('\0'):
        if l: m, yol = l.split('\t'); _, sha, n = m.split(); asama.setdefault(yol, {})[n] = sha
    if not asama: print(r.stdout + r.stderr); return False
    kalan, tamam = [], []
    # Bütün sürümler tek git süreciyle okunur (yüzlerce dosyada ayrı süreçler dakikalar sürüyordu).
    shalar = sorted({x for s in asama.values() for x in s.values()})
    ham = subprocess.run(['git', 'cat-file', '--batch'], input='\n'.join(shalar).encode(), capture_output=True).stdout
    blob, i = {}, 0
    for x in shalar:
        j = ham.index(b'\n', i); n = int(ham[i:j].split()[2]); blob[x] = ham[j + 1:j + 1 + n]; i = j + n + 2
    for yol, s in sorted(asama.items()):
        if not ('2' in s and '3' in s and (yol.endswith('.json') or yol == 'sitemap.xml')): kalan.append(yol); continue
        b, o, t = (blob[s[n]].decode('utf8') if n in s else None for n in '123'); c = []
        if yol == 'sitemap.xml': metin = harita(b or t, o, t, c)
        else:
            kw, son = yaz_bicimi(t)
            if kw is None: kalan.append(yol + '  (JSON biçimi tanınmadı)'); continue
            try: tabanlar = [json.loads(b) if b else YOK]
            except ValueError:  # birden çok ortak ata: git'in birleştirdiği ata çakışma işareti taşır, gerçek atalar tek tek denenir
                tabanlar = [json.loads(m) for a in git('merge-base', '-a', 'HEAD', kaynak).split() if (m := git('show', f'{a}:{yol}'))] or [YOK]
            v, c = min(((birles(a, json.loads(o), json.loads(t), '', k := []), k) for a in tabanlar), key=lambda x: len(x[1]))
            metin = json.dumps(v, ensure_ascii=False, **kw) + son
        if c: kalan.append(yol + '  (iki taraf da değiştirmiş: ' + ', '.join(c[:8]) + (' …' if len(c) > 8 else '') + ')'); continue
        with open(yol, 'w', encoding='utf8', newline='') as f: f.write(metin)
        tamam.append(yol)
    if tamam: subprocess.run(['git', 'add', '--pathspec-from-file=-'], input='\n'.join(tamam).encode(), check=True)
    print(f'{kaynak}: {len(asama)} çakışmanın {len(asama) - len(kalan)} tanesi yapısal olarak çözüldü')
    if kalan: print('ELLE ÇÖZÜLECEK:\n  ' + '\n  '.join(kalan)); return False
    r = subprocess.run(['git', 'commit', '--no-edit', '-q'], capture_output=True, text=True); print(r.stderr, end='')
    return r.returncode == 0

if __name__ == '__main__':
    if git('status', '--porcelain', '-uno').strip(): sys.exit('Önce değişikliklerinizi commit edin.')
    for k in sys.argv[1:] or ['origin/main']:
        if k.startswith('origin/'): subprocess.run(['git', 'fetch', '-q', 'origin', f'+refs/heads/{k[7:]}:refs/remotes/{k}'], check=True)
        if not al(k): sys.exit(1)
    print('Sonra: python3 kaynak/araclar/harita.py .  (vize verisi değiştiyse), testler, push.')
