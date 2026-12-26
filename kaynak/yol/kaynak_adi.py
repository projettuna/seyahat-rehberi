"""Kaynak adları 11 dilde: kaynak/yol/kaynak-adi.json. yol.py her kaynağın adını buradan geçirir; tanımadığı adda durur.
Böylece veriye Türkçe ya da İngilizce yazılan yeni bir ad, öteki dillerin sayfasına çevrilmeden çıkamaz."""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../araclar')); from ortak import D11, yerel
A = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaynak-adi.json'), encoding='utf-8'))
OZEL = set(A['ozel'])
KOD = 'AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FO FR GB GG GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM TR UA VA XK US CA MX'.split()
ULKE = yerel(KOD, [])[0]
# verideki yazılış → kod: Türkçe ve İngilizce adlar ile kaynağın kendi yazdığı biçimler
YAZIM = {**{ULKE[l][c]: c for l in ('tr', 'en') for c in KOD}, 'Lihtenştayn': 'LI', 'Island': 'IS', 'Faeröer': 'FO', 'Turkey': 'TR', 'USA': 'US', 'Bosnia and Herzegovina': 'BA'}
IKI = {'fr': '\u00a0: ', 'zh': '：', 'ja': '：'}
VIRGUL = {'ar': '، ', 'zh': '，', 'ja': '、'}

def kad(l, ad):
    """Kaynak adının l dilindeki yazılışı."""
    ad = A['es'].get(ad, ad); i = D11.index(l)
    if ad in A['ad']: return A['ad'][ad][i]
    if ad in OZEL or re.fullmatch(r'[a-z0-9-]+(\.[a-z0-9-]+)+', ad): return ad
    m = re.fullmatch(r'GOV\.UK: (.+?) travel advice(?:, (.+))?', ad); bas, u, ek = ('GOV.UK travel advice', m[1], m[2]) if m else (*ad.split(': ', 1), None) if ': ' in ad else (ad, '', None)
    if bas in A['ulkeli'] and u in YAZIM and (not ek or ek in A['ek']):
        return (A['ulkeli'][bas] or [bas] * 11)[i] + IKI.get(l, ': ') + ULKE[l][YAZIM[u]] + (VIRGUL.get(l, ', ') + A['ek'][ek][i] if ek else '')
    raise SystemExit(f'kaynak adının çevirisi yok: "{ad}". kaynak/yol/kaynak-adi.json dosyasına 11 dilde ekleyin (kurumun kendi adıysa "ozel" listesine).')
