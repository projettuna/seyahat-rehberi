#!/usr/bin/env python3
"""Yayında: NOBIL'in Norveç ve İsveç şarj yerlerini durak listesine ekler (resmi-sarj.py --nobil) ve sayfanın kare listesini yeniler.
Ya hep ya hiç: kopyada çalışır, yarıda kalırsa veri/yol/durak değişmeden kalır. Kullanım: NOBIL_KEY=... python3 kaynak/yol/durak/nobil-ekle.py [indirilmiş dosyaların klasörü]"""
import importlib.util, os, shutil, subprocess, sys, tempfile
B = os.path.dirname(os.path.abspath(__file__)); s = importlib.util.spec_from_file_location('yk', f'{B}/yerine-koy.py'); yk = importlib.util.module_from_spec(s); s.loader.exec_module(yk)
ATIF = ('\n- Charging stations in Norway and Sweden: NOBIL database (https://info.nobil.no), administered by Enova SF, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). '
        'Filtered, shortened and compared with OpenStreetMap by VeroTrip. Retrieval date: liste.json, field "nt".\n')
with tempfile.TemporaryDirectory() as g:
    K = sys.argv[1] if sys.argv[1:] else g; H = yk.H(''); shutil.copytree(H, f'{g}/r/veri/yol/durak')
    subprocess.run([sys.executable, f'{B}/resmi-sarj.py', f'{g}/r', K, '--nobil', *([] if sys.argv[1:] else ['--indir'])], check=True)
    yeni = f'{H}.yeni'; shutil.rmtree(yeni, ignore_errors=True); shutil.copytree(f'{g}/r/veri/yol/durak', yeni)  # .yeni: yayındaki "yarım kalan" temizliği siler
    V = f'{g}/v'; os.mkdir(V); yk.kareler({b: yeni if b == '' else yk.H(b) for b in yk.BOLGELER}, V)
    shutil.rmtree(H); os.rename(yeni, H)
    for f in os.listdir(V): shutil.copy(f'{V}/{f}', f'{yk.R}/veri/yol/{f}')
    # Atıf yalnız yayındaki kopyaya yazılır: depoda veri/yol/durak değişirse aylık paket kullanılmaz (yerine-koy.py, taban)
    with open(f'{H}/KAYNAK.txt', 'a', encoding='utf-8') as k: k.write(ATIF)
