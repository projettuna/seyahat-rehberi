"""Tireli kelime başlık ve düğmelerde satır sonunda bölünmesin (K-ETA, E-10, Schengen-Visum; çapraz test M6, 23.12.2026).
Üretilen HTML'de yalnız başlık, soru ve düğme metnine <span class="tek"> koyar; betik, stil ve etiket özniteliklerine dokunmaz."""
import re
SINIR = {'h1': 14}  # büyük yazıda uzun birleşik kelime 360 px'e sığmaz; ötekilerde 26 harf
KEL = re.compile(r'(?<![\w&;/@.-])[\w./]+(?:[-–][\w./]+)+(?![\w@-])')

def tek(h):
    def blok(m):
        n = SINIR.get(m[1], 26)
        return re.sub(r'(<[^>]*>)|([^<]+)', lambda x: x[1] or KEL.sub(lambda k: f'<span class="tek">{k[0]}</span>' if len(k[0]) <= n else k[0], x[2]), m[0])
    return ''.join(p if p.startswith(('<script', '<style')) else re.sub(r'<(h[1-4]|summary|dt|button)\b[^>]*>.*?</\1>', blok, p, flags=re.S)
                   for p in re.split(r'(<script\b.*?</script>|<style\b.*?</style>)', h, flags=re.S))
