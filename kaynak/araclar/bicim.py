#!/usr/bin/env python3
"""Hazır HTML'de tarih, avro ve noktalamayı sayfanın dilinin biçimine çevirir (app/vt.kaynak.js tarihDil/avroDil/paraDil ile aynı kural).
ortak.py sayfa() her araç sayfasında çağırır. kaynak/seo/uret.js'in ürettiği eski sayfalar için: python3 kaynak/araclar/bicim.py <depo>
Betikler ve stiller değişmez; iki kez çalıştırmak sonucu değiştirmez."""
import glob, json, re, sys

AY = {'en': 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec', 'fr': 'janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.',
      'nl': 'jan feb mrt apr mei jun jul aug sep okt nov dec', 'es': 'ene feb mar abr may jun jul ago sept oct nov dic',
      'it': 'gen feb mar apr mag giu lug ago set ott nov dic', 'ar': 'يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر'}
TARIH = re.compile(r'(?<![\w./-])([0-3]?\d)\.([01]?\d)\.(20\d\d)(?![\w/-]|\.\w)')

def tarih(l, s):
    if l in ('tr', 'de', 'ru'): return s
    def f(m):
        g, a, y = int(m[1]), int(m[2]), m[3]
        if not (1 <= a <= 12 and 1 <= g <= 31): return m[0]
        return f'{y}年{a}月{g}日' if l in ('zh', 'ja') else f'{g} {AY[l].split()[a - 1]} {y}'
    s = TARIH.sub(f, s)
    return re.sub(r'(?<=：) (?=20\d\d年)', '', re.sub(r'(?<=\d日)\.(?=\s|$)', '。', s)) if l in ('zh', 'ja') else s

def avro(l, s):
    if l not in ('en', 'ar', 'zh', 'ja', 'nl') or '€' not in s: return s
    def f(m):
        n = m[1] if l == 'nl' else re.sub(r'\.(\d{3})(?!\d)', r',\1', re.sub(r',(\d{1,2})(?!\d)', r'.\1', m[1]))
        return '€' + n
    s = re.sub(r'(?<![\w€.,])(\d(?:[\d.,]*\d)?(?:\s?[–-]\s?\d(?:[\d.,]*\d)?)?)[ \u00a0]?€(?![\s\u00a0]?\d)', f, s, flags=re.A)
    return re.sub(r'€[ \u00a0]?(?=\d)', '€\u00a0' if l == 'nl' else '€', s)

KOD = '|'.join('AED AFN ALL AMD AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BRL BSD BTN BWP BYN BZD CAD CDF CHF CLP CNY COP CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD GBP GEL GHS GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SLE SRD SSP STN SYP SZL THB TJS TMT TND TRY TTD TWD TZS UAH UGX USD UYU UZS VES VND VUV WST XAF XCD XOF XPF YER ZAR ZMW ZWG'.split())
_S = r'\d(?:[\d.,]*\d)?(?:[ \u00a0\u202f]\d{3}(?!\d))*(?:,\d{1,2}(?!\d))?'
_T = rf'({_S}(?:(?:[\s\u00a0]?[–-][\s\u00a0]?| (?:to|tot|bis|à|a|до|إلى|至|到|/) ){_S})*)'
PARAON = re.compile(rf'(^|[^\w.,€£$-])({KOD}|[€£$])([ \u00a0]?){_T}', re.A)
PARASON = re.compile(rf'(^|[^\w.,€£$-]){_T}([ \u00a0]?)({KOD}|[€£$])(?!\w)', re.A)
_B = r'(?:or|ou|oder|of|ile|veya|или|أو|或|[~x×\\/+–-])'
PARAARD = re.compile(r'(?:[ \u00a0]?(?:or|ou|oder|of|veya|или|أو|或|[~/–-])[ \u00a0]?\d|[.,]?\d|[ \u00a0]?(?:Mio|Mrd|млн|тыс|mil|bin|万|億|ألف))')
PARAONC = re.compile(rf'\d[ \u00a0]?{_B}[ \u00a0]?$')

def _onde(b, l):
    return l not in ('tr', 'de', 'fr', 'es', 'it', 'ru') if b == '€' else l not in ('tr', 'de', 'fr', 'it', 'ru') if b in '£$' else l in ('en', 'nl', 'zh')

def para(l, s):
    """Para birimi ile tutarın sırası: en, nl, zh "MKD 40", öbür dillerde "40 MKD" (app/vt.kaynak.js paraDil ile aynı). Belirsiz yer olduğu gibi kalır."""
    def son(m):
        a, z = s[:m.start()] + m[1], s[m.end():]
        if _onde(m[2], l) or m[3] and re.search(r'\d[ \u00a0]?$', a) or PARAARD.match(z): return m[0]
        return m[1] + m[4] + (m[3] or ' ') + m[2]
    s = PARAON.sub(son, s)
    def on(m):
        a, z = s[:m.start()] + m[1], s[m.end():]
        if not _onde(m[4], l) or re.search(r'(?:[A-Z]{3}|[€£$])[ \u00a0]?$', a) or PARAONC.search(a) or re.match(r'[ \u00a0]?\d', z): return m[0]
        return m[1] + m[4] + ('' if m[4] in '£$' else m[3] or ' ') + m[2]
    return re.sub(r'(^|[^\w$])([£$])[ \u00a0]?(?=\d)', lambda m: m[1] + m[2] + ('\u00a0' if l == 'nl' else '') if _onde(m[2], l) else m[0], PARASON.sub(on, s), flags=re.A)

ISO = re.compile(r'(?<![\w/.-])(20\d\d)-(\d\d)-(\d\d)(?![\w-])')

def fransizca(s):
    """İki nokta, noktalı virgül, soru ve ünlemden önce, « » içinde bölünmez boşluk. HTML varlıklarının (&amp;) noktalı virgülüne dokunmaz."""
    p = re.split(r'(&#?\w+;)', s)
    for i in range(0, len(p), 2):
        x = re.sub(r'(?<=[^\s:;?!(«])[ \u00a0\u202f]?([:;?!])(?=[\s»)]|$)', '\u00a0\\1', p[i])
        if i == 0: x = re.sub(r'^[ \u00a0\u202f]?([:;?!])(?=\s)', '\u00a0\\1', x)  # <b>ad</b>: metin
        p[i] = re.sub(r'«[ \u202f]?(?=[^\s])', '«\u00a0', re.sub(r'(?<=\S)[ \u202f]?»', '\u00a0»', x)).replace('\u00a0\u00a0', '\u00a0')
    return ''.join(p)

def cince(s):
    """Çincede sayı ile hanzi arasında boşluk olmaz (90天 → 90天); Latin harfli adın yanındaki sayı (A2 区, S8) olduğu gibi kalır."""
    if re.search('[\u3040-\u30ff]', s): return s
    H, N = '\u4e00-\u9fff', r'(?:\d(?:[\d.,–/-]*\d)?|\{\w+\})'
    for _ in 1, 2:
        s = re.sub(rf'([{H}（，。；：、]) ({N}) ?(?=[{H}])', r'\1\2', s)
        s = re.sub(rf'(?<![A-Za-z] )(?<![A-Za-z.\d]\d)(?<![A-Za-z.])({N}) (?=[{H}])', lambda m: m[0] if re.search(r'[A-Za-z] ?$', s[max(0, m.start() - 2):m.start()]) else m[1], s)
    return s

def metin(l, s):
    s = para(l, avro(l, tarih(l, ISO.sub(lambda m: f'{int(m[3]):02}.{m[2]}.{m[1]}', s))))
    if l == 'zh': s = cince(s)
    elif l == 'ru': s = s.replace('Соединенные', 'Соединённые').replace('Соединенных', 'Соединённых')
    elif l == 'tr': s = re.sub(r'(?<!kaya )(?<!duvar )\b([Rr])esmi\b', r'\1esmî', s)
    elif l == 'fr' and not re.search('[ğışİ]', s): s = fransizca(s)
    return s

def _ld(l, x):
    if isinstance(x, dict): return {k: v if k in ('@id', '@type', '@context', 'url', 'inLanguage') else _ld(l, v) for k, v in x.items()}
    if isinstance(x, list): return [_ld(l, v) for v in x]
    return metin(l, x) if isinstance(x, str) and not re.match(r'https?:|/|[\w-]+$', x) else x

PARCA = re.compile(r'(<script\b.*?</script>|<style\b.*?</style>|<!--.*?-->|<[^>]*>)', re.S)
NITELIK = re.compile(r'(<meta (?:name|property)="(?:description|og:title|og:description|twitter:title|twitter:description)" content=")([^"]*)(")')

SEKME = re.compile(r'(window\.VT_PAGE=\{[^\n]*?"title":\s*)("(?:[^"\\]|\\.)*")')  # açılan sayfanın sekme başlığı <title> ile aynı kalır

def bicimle(l, s):
    p = PARCA.split(s)
    for i, x in enumerate(p):
        if i % 2 == 0:
            if x.strip(): p[i] = metin(l, x)
        elif x.startswith('<script type="application/ld+json">'):
            b = x[35:-9]; d = json.loads(b); y = _ld(l, d)
            if y != d: p[i] = x[:35] + json.dumps(y, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + x[-9:]
        elif 'window.VT_PAGE=' in x: p[i] = SEKME.sub(lambda m: m[1] + json.dumps(metin(l, json.loads(m[2])), ensure_ascii=False).replace('<', '\\u003c'), x)
        elif x.startswith('<meta '): p[i] = NITELIK.sub(lambda m: m[1] + metin(l, m[2]) + m[3], x)
    s = ''.join(p)
    return s.replace('Соединенн', 'Соединённ') if l == 'ru' else s  # betik verisi ve etiketler de aynı yazımla

if __name__ == '__main__':
    n = 0
    for l in 'tr en de fr nl es it ru ar zh ja'.split():
        for f in glob.glob(f'{sys.argv[1]}/{l}/**/index.html', recursive=True):
            a = open(f, encoding='utf-8').read(); b = bicimle(l, a)
            if a != b: open(f, 'w', encoding='utf-8').write(b); n += 1
    print(n, 'sayfa')
