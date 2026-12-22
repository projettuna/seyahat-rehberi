"""Cep rehberi PDF'lerini kayıpsız sıkıştırır (22.12.2026, yayın paketi 1 GB sınırı): nesne akışları + yeniden sıkıştırılmış akışlar.
Görüntü, yazı, bağlantı ve erişilebilirlik etiketleri değişmez. Kullanım: python3 pdf-sik.py <klasör>   (pikepdf gerekir)
Sayfa sayısı tutmazsa ya da dosya küçülmezse özgün PDF yerinde kalır."""
import os, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import pikepdf


def sik(f):
    once, gec = os.path.getsize(f), str(f) + ".gecici"
    try:
        with pikepdf.open(f) as p:
            sayfa = len(p.pages)
            p.save(gec, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True, recompress_flate=True)
        with pikepdf.open(gec) as p:
            tamam = len(p.pages) == sayfa and os.path.getsize(gec) < once
        if tamam:
            os.replace(gec, f)
    except Exception as e:
        print(f"::warning::{f} sıkıştırılamadı: {e}")
    if os.path.exists(gec):
        os.remove(gec)
    return once, os.path.getsize(f)


if __name__ == "__main__":
    with ProcessPoolExecutor() as h:
        b = list(h.map(sik, sorted(Path(sys.argv[1]).rglob("*.pdf"))))
    print(f"Sıkıştırma: {len(b)} PDF, {sum(x for x, _ in b) / 1e6:.0f} MB → {sum(y for _, y in b) / 1e6:.0f} MB")
