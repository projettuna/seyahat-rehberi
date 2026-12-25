#!/usr/bin/env python3
"""Yoldayız durakları: yol-durak.yml'nin her ay ürettiği listeyi (GitHub sürümü "yol-durak") bu kopyadaki veri/yol/durak yerine koyar; main değişmez.
Yayında (yayin.yml) ve güncellik denetiminde koşar. Paket şu üç durumda kullanılmaz, depodaki liste kalır: indirilemedi ya da eksik;
paket üretildikten sonra depodaki durak dosyaları ya da rota ağı değişti (elle düzeltme aylık paketten önce gelir); paketin listesi depodakinden eski.
Hata yayını durdurmaz: uyarı yazar, 0 ile çıkar. Yarıda kesilirse depodaki liste bütün kalır.
Kullanım: python3 kaynak/yol/durak/yerine-koy.py [paket.tar.gz]
          python3 kaynak/yol/durak/yerine-koy.py --paketle <paket.tar.gz>     (yol-durak.yml: yeni üretilen dosyalardan paket yapar)"""
import glob, io, json, os, re, shutil, signal, subprocess, sys, tarfile, tempfile, urllib.request
R = os.path.abspath(f'{os.path.dirname(os.path.abspath(__file__))}/../../..'); H = f'{R}/veri/yol/durak'
ADRES = 'https://github.com/projettuna/seyahat-rehberi/releases/download/yol-durak/yol-durak.tar.gz'; DOSYA = re.compile(r'(?:[dyo]--?\d+_-?\d+|n-a?-?\d+_-?\d+|liste)\.json')
def taban():
    """Depodaki durak dosyalarının ve rota ağının git özeti: paket hangi hâlin üstüne üretildiyse yalnız onda kullanılır"""
    return ' '.join(subprocess.run(['git', '-C', R, 'rev-parse', f'HEAD:{y}'], capture_output=True, text=True, check=True).stdout.strip() for y in ('veri/yol/durak', 'veri/yol/ag.json'))
def kareler(L, nereye=None):
    """Sayfa hangi karelerin dosyası olduğunu v-<dil>.json'dan okur (yol.py aynı listeyi yazar)"""
    for f in glob.glob(f'{R}/veri/yol/v-*.json'):
        v = json.load(open(f, encoding='utf-8')); v['dk']['k'], v['dk']['o'] = L['d'], L['o']
        with open(f'{nereye}/{os.path.basename(f)}' if nereye else f, 'w', encoding='utf-8') as y: json.dump(v, y, ensure_ascii=False, separators=(',', ':'))
def degistir(yeni, eski, V):
    """Hazır duran yeni listeyle depodakinin yerini değiştirir: yalnız ad değişir (milisaniyeler). Adım bu sırada kesilirse önce iş biter; hata çıkarsa eskisi geri konur."""
    for s in (signal.SIGTERM, signal.SIGINT, signal.SIGHUP): signal.signal(s, signal.SIG_IGN)
    geri = []
    try:
        for kaynak, hedef in [(yeni, H), *((f'{V}/{f}', f'{R}/veri/yol/{f}') for f in sorted(os.listdir(V)))]:
            y = f'{eski}/{os.path.basename(hedef)}'; os.rename(hedef, y); geri.append((y, hedef)); os.rename(kaynak, hedef)
    except BaseException:
        for y, hedef in reversed(geri):
            if os.path.isdir(hedef): shutil.rmtree(hedef)
            os.rename(y, hedef)
        raise
def koy(paket):
    """Yeni liste önce .git altında (aynı diskte, yayına girmeyen yerde) eksiksiz hazırlanır; o bitene kadar depodaki listeye dokunulmaz"""
    G = subprocess.run(['git', '-C', R, 'rev-parse', '--absolute-git-dir'], capture_output=True, text=True, check=True).stdout.strip()
    with tempfile.TemporaryDirectory(dir=G, prefix='yol-durak-') as g:
        yeni, eski, V = f'{g}/yeni', f'{g}/eski', f'{g}/v'
        for d in (yeni, eski, V): os.mkdir(d)
        os.chmod(yeni, os.stat(H).st_mode)
        with tarfile.open(fileobj=io.BytesIO(paket), mode='r:gz') as t:
            P = json.load(t.extractfile('paket.json'))
            if P['taban'] != taban(): return 'depodaki dosyalar paketten sonra değişmiş, depodaki liste kaldı'
            for u in t.getmembers():
                if u.isfile() and DOSYA.fullmatch(u.name):
                    with open(f'{yeni}/{u.name}', 'wb') as y: y.write(t.extractfile(u).read())
        L = json.load(open(f'{yeni}/liste.json')); E = json.load(open(f'{H}/liste.json'))
        if L['t'] < E['t']: return 'paketin listesi depodakinden eski, depodaki kaldı'
        gerek = {'liste.json', *(f'{h}-{k}.json' for h in 'dyon' for k in L.get(h, []))}
        if gerek != set(os.listdir(yeni)): return 'paket eksik, depodaki liste kaldı'
        for f in os.listdir(H):
            if not DOSYA.fullmatch(f): shutil.copy(f'{H}/{f}', yeni)
        kareler(L, V); degistir(yeni, eski, V)
    return f"aylık liste kondu: OpenStreetMap {L['t']}, Overture {L['ot']}, EPDK {L['et']}, resmî şarj {L['rt']}; {len(gerek)} dosya"
if __name__ == '__main__':
    if sys.argv[1:2] == ['--paketle']:
        L = json.load(open(f'{H}/liste.json')); kareler(L)
        with tarfile.open(sys.argv[2], 'w:gz') as t:
            b = json.dumps(dict(taban=taban(), t=L['t'])).encode(); u = tarfile.TarInfo('paket.json'); u.size = len(b); t.addfile(u, io.BytesIO(b))
            for f in sorted(os.listdir(H)):
                if DOSYA.fullmatch(f): t.add(f'{H}/{f}', f)
        print('paket', round(os.path.getsize(sys.argv[2])/1e6, 1), 'MB'); sys.exit()
    try:
        if sys.argv[1:]: b = open(sys.argv[1], 'rb').read()
        else: b = urllib.request.urlopen(ADRES, timeout=120).read()
        print('Yol durakları:', koy(b))
    except urllib.error.HTTPError as x: print('Yol durakları: aylık paket henüz yok, depodaki liste kaldı' if x.code == 404 else f'::warning::yol durakları paketi indirilemedi ({x}), depodaki liste kaldı')
    except Exception as x: print(f'::warning::yol durakları paketi kullanılamadı ({x!r}), depodaki liste kaldı')
