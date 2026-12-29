#!/usr/bin/env python3
"""Pasaport geçerlilik kurallarını GOV.UK içerik API'sinden okur, veri/araclar/pasaport-gecerlilik.json yazar (AR-GE 23.12.2026).
Kaynak: GOV.UK foreign travel advice, "Passport validity requirements" bölümü (Open Government Licence v3.0). GOV.UK dışı her kural ELLE'de kendi resmî kaynağıyla durur.
Metin tanınmazsa ya da beklenen kural değişirse betik durur: kural elle okunmadan veri değişmez (--kabul ile yeni parmak izi yazılır).
Kural: r = v varıştan sonra | c ülkeden çıkıştan sonra | s kalış süresince | b vize başvurusundan sonra | z vizenin bitişinden sonra | k kaynakta süre yok; n sayı, u = a ay | g gün;
p boş sayfa, y10 = en çok 10 yıl önce verilmiş, r2/n2/u2 = ek koşul, o = tavsiye [r,n,u]. Kullanım: python3 kaynak/araclar/pasaport_gecerlilik_veri.py <depo> [--kabul]"""
import concurrent.futures as F, datetime, hashlib, html, json, re, subprocess, sys
R = sys.argv[1] if len(sys.argv) > 1 else '.'; KABUL = '--kabul' in sys.argv
CIK = f'{R}/veri/araclar/pasaport-gecerlilik.json'; BUGUN = datetime.date.today().isoformat()
SLUG = json.load(open(f'{R}/kaynak/araclar/govuk-ulke.json', encoding='utf-8'))
SAY = {'one': 1, 'two': 2, 'three': 3, 'a': 1}
def api(s):
    for _ in range(4):
        x = subprocess.run(['curl', '-sS', '--max-time', '40', f'https://www.gov.uk/api/content/foreign-travel-advice/{s}'], capture_output=True, text=True).stdout
        try: return json.loads(x)
        except ValueError: pass
    raise SystemExit('okunamadı: ' + s)
def metin(d):
    for p in d['details'].get('parts', []):
        if p['slug'] == 'entry-requirements':
            b = p['body'] if isinstance(p['body'], str) else next(x['content'] for x in p['body'] if x['content_type'] == 'text/html')
            m = re.search(r'<h2[^>]*>\s*Passport validity requirements\s*</h2>(.*?)(?=<h2|$)', b, re.S)
            return re.sub(r'\s*\n\s*', '\n', re.sub(r'[ \t\xa0]+', ' ', html.unescape(re.sub(r'<[^>]+>', '', re.sub(r'</(p|li|h\d)>', '\n', m.group(1)))))).strip() if m else ''
    return ''
def kural(T):
    t = re.split(r'\n(?:Make sure you get your passport stamped|Residents|Checks at border|Previous travel)', T)[0]; o = {}
    for x in t.split('\n'):  # oturanlara özel satırlar turisti ilgilendirmez
        if re.search(r'resident|residence|live in', x, re.I) and not re.search(r'visiting or resident', x): continue
        m = re.search(r"(?:‘expiry date’(?: that is)?|expiry date|valid for)(?: of)?(?: at least| more than)? (\d+|one) (day|month)s? (after|from) (?:the (?:date|day) )?(?:of )?(you(?:’re)? (?:arrive|enter|plan to leave|are leaving|leave)|your date of entry|your visa expires|your visa application|the date of your visa|arrive)?", x)
        if m and 'r' not in o:
            n = int(SAY.get(m.group(1), m.group(1))); y = m.group(4) or ''; tail = x[m.start():m.end() + 40]
            r = 'z' if 'visa expires' in tail else 'b' if 'visa application' in tail else 'c' if 'leav' in y else 'v' if re.search('arriv|enter|entry', tail) else '?'
            o.update(r=r, n=n, u=m.group(2)[0].replace('d', 'g').replace('m', 'a'))
        elif 'r' not in o and re.search(r'valid (?:for|when|until|on)? ?(?:the )?(?:whole |proposed |planned )?(?:duration|length)|valid for the (?:proposed )?(?:duration|length)|‘expiry date’ after the (?:date|day) you (?:plan to|are) leav', x): o['r'] = 's'
    for x in T.split('\n'):
        m = re.search(r'(\d+|one|two|three|a) (?:additional )?(?:consecutive )?blank (?:consecutive )?page', x)
        if m and 'p' not in o: o['p'] = int(SAY.get(m.group(1), m.group(1)))
        if re.search(r'‘date of issue’ less than 10 years|issued less than 10 years|issued within the previous 10', x): o['y10'] = 1
    return o
SCH = dict(r='c', n=3, u='a', y10=1)
GOV = 'https://www.gov.uk/foreign-travel-advice/%s/entry-requirements'
YE = 'https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals'; YV = 'https://europa.eu/youreurope/citizens/travel/entry-exit/eu-citizen'; FAM = 'https://fam.state.gov/FAM/09FAM/09FAM040309.html'
# GOV.UK metni okunup elle yazılan kurallar (metin kalıba uymuyor)
OKU = {'CO': dict(r='s', o=['c', 6, 'a']), 'MX': dict(r='s', o=['v', 180, 'g']), 'BD': dict(r='k', p=2), 'AF': dict(r='k'), 'CU': dict(r='v', n=6, u='a', r2='c', n2=3, u2='a'), 'CK': dict(r='c', n=6, u='a', p=2),
       'BZ': dict(r='v', n=3, u='a', o=['v', 6, 'a']), 'NP': dict(r='v', n=6, u='a'), 'AD': SCH, 'AR': dict(r='s'), 'LS': dict(r='v', n=90, u='g', p=4)}
# Başka resmî kaynaktan: [kural, kaynak adresi, kaynağın okunduğu gün]
DGM = 'https://migracion.gob.do/en/dgm-announces-extension-simplifying-entry-for-tourists-starting-december-1st/'; CNF = 'https://us.china-embassy.gov.cn/eng/lsfw/zj/notice/202412/t20241224_11516392.htm'
# DO: aynı DGM sayfasında genel kural 6 ay (başlangıcı yazmıyor, varış alındı); kolaylığın 31.12.2027'ye uzadığı kurumun 3, 11 ve 14.12.2026 cevaplarında (metin hâlâ 2026 diyor).
# BB: göç idaresi "at least six (6) months" yazıyor (başlangıcı yazmıyor, varış alındı); GOV.UK ve turizm kurumu kalış süresi diyor, sıkı olan yazıldı.
ELLE = {'DO': [dict(r='v', n=6, u='a'), DGM, '2026-12-23'], 'BB': [dict(r='v', n=6, u='a'), 'https://immigration.gov.bb/pages/visitor.aspx', '2026-12-23'], 'GB': [dict(r='s'), 'https://www.gov.uk/uk-border-control', '2026-12-23'], 'IE': [dict(r='s'), 'https://www.ireland.com/en-us/help-and-advice/practical-information/visas-and-passports/', '2026-12-22'],
        'US': [dict(r='c', n=6, u='a'), FAM, '2026-12-13'], 'MP': [dict(r='c', n=6, u='a'), FAM, '2026-12-13'], 'VA': [SCH, YE, '2026-12-13']}
# KI: turizm kurumu "varıştan sonra" değil, çıkış gününden 6 ay istiyor (GOV.UK varış diyor; sıkı olan yazıldı); 2 boş sayfa GOV.UK'den.
ELLE['KI'] = [dict(r='c', n=6, u='a', p=2), 'https://kiribatitourism.gov.ki/entry-requirements-visa-info', '2026-12-29']
# ABD "altı ay kulübü" (9 FAM 403.9-3(B)(2)(f) tablosu): bu pasaportlarda kalış süresince geçerlilik yeter
KULUP = 'AL AD AO AG AR AM AW AU AT BS BB BE BZ BM BO BA BR BG MM CA CL CO CR CI HR CY CZ DK DM DO EG SV EE ET FM FJ FI FR GA GE DE GR GD GT GN GY HT VA HK HU IS ID IE IN IT JM IL XK LV JP LY LI LB LU MO LT MG MY MK MT MR MV MX MC MU ME MZ MN NL NZ NP NG NO NI PW PA PK PY PE PG PL PT PH RO RU QA SA RS SM SG SK SC ZA KR SI LK KN ES VC SR LC CH TW SE TT TN TH TV UA TR GB UY AE VE ZW UZ'.split()
AB = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH'.split()
eski = json.load(open(CIK, encoding='utf-8')) if __import__('os').path.exists(CIK) else {'k': {}}
with F.ThreadPoolExecutor(12) as ex: D = dict(zip(SLUG, ex.map(api, SLUG.values())))
K = {}; sorun = []
for c, s in SLUG.items():
    if c in ELLE: continue
    t = metin(D[c]); iz = hashlib.sha256(t.encode()).hexdigest()[:10]; k = OKU.get(c) or kural(t)
    e = eski['k'].get(c)
    if not k.get('r') or k['r'] == '?': sorun.append((c, 'kural tanınmadı', t[:300])); continue
    if e and e.get('iz') != iz and c in OKU and not KABUL: sorun.append((c, 'elle okunan metin değişmiş', t[:300]))
    if c != 'PH' and e and {a: e.get(a) for a in 'r n u p y10 r2 n2 u2 o'.split()} != {a: k.get(a) for a in 'r n u p y10 r2 n2 u2 o'.split()} and not KABUL: sorun.append((c, 'kural değişmiş', str(e) + ' -> ' + str(k)))
    K[c] = {**k, 'url': GOV % s, 'g': D[c]['public_updated_at'][:10], 'd': BUGUN, 'iz': iz}
if sorun:
    for x in sorun: print(*x, sep=' | ')
    sys.exit(f'{len(sorun)} ülke elle okunmalı')
for c, (k, u, d) in ELLE.items(): K[c] = {**k, 'url': u, 'd': d}
# Hedef ülkenin kendi resmî sayfası GOV.UK'den sıkıysa o yazılır (veri/rotalar kaydıyla aynı kaynak)
K['PH'].update(r='c', n=6, u='a', url=json.load(open(f'{R}/veri/rotalar/PH.json'))['kaynaklar'][0]['url'], d=json.load(open(f'{R}/veri/rotalar/PH.json'))['son_kontrol']); K['PH'].pop('g')
# Schengen ülkelerinde GOV.UK metni AB'nin kendi sayfasıyla aynı; bütün AB dışı pasaportlar için yazılan AB sayfası kaynak gösterilir
for c in AB:
    if c not in ('CY', 'IE'):
        if {a: K[c].get(a) for a in SCH} != SCH: sys.exit(c + ': Schengen kuralından farklı, elle bak')
        K[c].update(url=YE, d='2026-12-13'); K[c].pop('g')
MFA = 'https://www.mfa.gov.tr/turk-vatandaslarinin-tabi-oldugu-vize-uygulamalari.tr.mfa'; MD = json.load(open(f'{R}/veri/pasaport/TR.json'))['son_kontrol']
CNV = sorted(p for p, v in json.load(open(f'{R}/veri/rotalar/CN.json'))['pasaportlar'].items() if v.get('gecerli_bitis') == '2028-12-31' or p == 'BN')  # tek taraflı vizesiz liste
O = {'ab': dict(p=AB, h=AB + ['AD', 'MC', 'SM', 'VA'], k=dict(r='s', url=YV, d='2026-12-13')), 'abd': dict(p=KULUP, h=['US', 'MP'], k=dict(r='s', url=FAM, d='2026-12-13')),
     'do': dict(p=[x for x in AB if x not in ('IS', 'LI', 'NO', 'CH')] + 'US CA GB BR CL AR CO EC'.split(), h=['DO'], son='2027-12-31', k=dict(r='s', url=DGM, d='2026-12-23')),
     'cn': dict(p=CNV, h=['CN'], k=dict(r='s', url=CNF, d='2026-12-23')),  # vizesiz giren pasaportta kalış süresi yeter (Büyükelçilik SSS 7); vize başvurusunda 6 ay
     'tr': dict(p=['TR'], h=['HK', 'MO'], k=dict(r='v', n=6, u='a', url=MFA, d=MD))}
# Pasaporta özel kurallar (AU→NZ, IN→NP, TR→GE; denetim 24.12.2026): elle okunur, nt = on bir dilde hazır cümle
O.update(json.load(open(f'{R}/kaynak/araclar/pasaport-istisna.json', encoding='utf-8')))
json.dump({'aciklama': 'Pasaport geçerlilik kuralları; üreten kaynak/araclar/pasaport_gecerlilik_veri.py. GOV.UK içeriği Open Government Licence v3.0.', 'kontrol': BUGUN, 'k': dict(sorted(K.items())), 'o': O}, open(CIK, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(K), 'ülke')
