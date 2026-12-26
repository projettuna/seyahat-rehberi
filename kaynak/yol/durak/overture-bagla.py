#!/usr/bin/env python3
"""Yoldayız durakları, 5. adım: Overture kayıtlarını süzer, OpenStreetMap duraklarıyla karşılaştırır ve ayrı dosyalara yazar.
Süzgeç: kaynağın kategorisi yetmez (çekici diye römork satıcısı, servis diye oto yıkama yazılabiliyor); yerin kendi adı ya da web adresi de işi söylemeli.
"Markanın kendi listesinde": AllThePlaces, üreticilerin sitelerindeki servis listelerini toplar; yalnız bu kayıtlar o markanın servisi sayılır.
Balkan ülkelerinde çekici: kategorisi ne olursa olsun adı açıkça çekici diyen ve telefonu olan yer alınır, güven sınırı 0,5'tir (küçük işletmeler kaynakta bu değeri alıyor); listede "Gitmeyin, arayın" yazar.
Yazar: veri/yol/durak/o-<enlem>_<boylam>.json {m: adlar, s: [[tür, dx, dy, ad, ek]], e: {OSM durağının sırası: {n: telefon, c: çekici, yt: [markalar]}}} ve liste.json'a o, ot, osay.
bagla.py'den SONRA çalışır (o bütün dosyaları silip yeniden yazar). Sayfadan çıkmak isteyen işletmenin Overture kimliği overture-cikar.json'a eklenir.
Türkiye'nin şarj istasyonları EPDK'nın halka açık servisinden gelir (epdk-cek.py → <klasör>/epdk.json); dosya varsa Overture'ın Türkiye şarj kayıtları yazılmaz.
Kullanım: python3 kaynak/yol/durak/overture-bagla.py <depo> <klasör> [--ornek]     (önce overture-cek.py; gerekir: numpy, scipy)"""
import collections, difflib, glob, json, math, os, random, re, sys, unicodedata
import numpy as np
from scipy.spatial import cKDTree
R, K = sys.argv[1:3]; H = f'{R}/veri/yol/' + ('na/' if os.environ.get('BOLGE') == 'na' else '') + 'durak'; B0 = os.path.dirname(os.path.abspath(__file__))
OZEL = str.maketrans({'ı': 'i', 'ł': 'l', 'ø': 'o', 'đ': 'd', 'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ς': 'σ', '’': "'"})
def sade(s): return re.sub(r'\s+', ' ', ''.join(c for c in unicodedata.normalize('NFD', (s or '').replace('İ', 'i').lower()) if not unicodedata.combining(c)).translate(OZEL)).strip()
def rx(s): return re.compile('|'.join(sade(x) for x in s.split('|')))
T_KAT = {'towing_service', 'emergency_roadside_service', 'roadside_assistance'}; S_KAT = {'automotive_repair', 'automotive_service', 'hybrid_car_repair', 'motorcycle_repair', 'auto_electrical_repair', 'auto_body_shop'}; L_KAT = {'tire_dealer_and_repair', 'tire_shop'}
# çekici: adında bu işi açıkça söyleyenler; KES tek başına yeter, ZAYIF yalnız kategorisi çekici olanda (vinç, "assistance", "recovery" başka işlerde de geçer)
KES = rx(r'\bcekici|oto ?kurtar|arac kurtar|yol yardim|abschlepp|abshlepp|pannendienst|pannenhilfe|bergedienst|bergungsdienst|remorquage|remorqueur|soccorso ?stradale|autosoccorso|soccorso ?aci|carr?o ?attrezzi|pomoc drogowa|holowani|autoholowani|\blaweta|\blawety|odtahov|odtah\b|odtahy|odtahovk|automent|auto ?mentes|autovontat|tractari|пътна помощ|patna pomosht|репатрак|οδικη βοηθεια|odiki voi?theia|slep ?sluzb|\bslep\b|шлеп|vucna sluzb|pomoc na (?:putu|cesti)|avtovlek|помош на пат|karrotrec|karotrec|sleepdienst|takeldienst|takelbedrijf|takelwerken|autoberging|pechhulp|bargning|bilberging|bilbergning|autohjaelp|autohjalp|autoberg|hinaus|puksiir|treilerabi|evakuator|evakuacij|эвакуатор|евакуатор|\btowing\b|tow truck|towtruck|\bwrecker|servicio de gruas?|breakdown recovery|breakdown service|vehicle recovery|car recovery|auto recovery|roadside (?:assist|recovery|rescue)|road assistance|road rescue|reboques?\b|pronto.?socorro auto|asistencia en carretera|auxilio en carretera|asistenta rutiera')
ZAYIF = rx(r'\bgruas?\b|recovery|breakdown|depann|assistance|asistencia|bergung|\bberging|redning|\bfalck\b|\bviking\b|γεραν|\bgerano|\bodtah|\bvontat|\btow\b|vejhj|24 ?h? auto help|\bsoccorso|kurtarma|\btralas|techpomoc|pomoc drog|\btakel|platform[ae]? auto')
# Balkan ülkeleri: her kategoride aranan kesin çekici adları ve web adresleri ("slepih" körler demektir, "šlep" tek başına lokanta adı da olur)
BALKAN = {'AL', 'BA', 'BG', 'CY', 'GR', 'HR', 'HU', 'MD', 'ME', 'MK', 'MT', 'RO', 'RS', 'SI', 'XK'}
B_KES = rx(r'\b(?:auto|moto)? ?s?h?lep ?(?:sluzb|slluzhb)|\b(?:auto|moto) ?-?slep\b|\bslep (?:auto|sluzb)|\bshlep\b|шлеп|\bv(?:u[ck]|le[ck])n[ai] (?:slep )?sluzb|влечн\w* служб|autobartj|auto bartj|karr?oa?trec|\btractari\b(?!.*tractoare)|automent|auto ?mentes|avtovlek|pomo(?:c|k|s|sh|ch)? na (?:pat|put|cest)|помош на пат|пътна помощ|patna pomosht|репатрак|οδικη βοηθεια|odiki voi?theia|road(?:side)? assist|\btowing\b|tow truck|asistence rrugore|asistenta rutiera')
B_SITE = re.compile(r'slepsluzb|vucnasluzb|vlecnasluzb|avtovlek|tractari|automent|patnapomo|putnapomo|odikivo|karrotrec|repatrak')
B_DEGIL = rx(r'automent(?:o|ok)\b.*(?:berles|kolcson)|automentosok|centrum|accessor|aksesoar')
B_KAT = re.compile(r'restaurant|cafe|\bbar\b|gym|library|insurance|community|sports|jet_ski|boat|hotel|lodging|museum|school')
C_DEGIL = rx(r'arama kurtarma|ceki demiri|cekici parca|cekici aksesuar|towbar|tow bar|tow ?hitch|roof ?rack|anhanger(?!.*abschlepp)|scrap|epave|demoliz|verwertung|casse auto|data recovery|debt|ambulan|marine|\bboat|yacht|\bsea ?tow|deniz|\bstorage|remolques|attaches? remorque|attelage|parking|vinc kiral|asansor|\btir cekici|cekici(?:ler)? (?:satis|galeri|alim|dorse)|dorse|2\.? ?el|ikinci el|traktor|yedek parca|locksmith|cilingir|oto ?cam|reederei|bugsier|schiff|schlepper')
# servis: adında tamir, servis, atölye anlamı geçenler (rota ülkelerinin dilleri)
SER = rx(r'\bgarages?\b|(?:auto|car|motor|vehicle|van|bike|motorcycle|mechanical|engine)s? ?(?:repairs?|servic(?:e|es|ing)|centres?|center|mechanics?|workshop)\b|\bmechanics?\b|\bmot (?:&|and|test|cent|service|repair)|servicing|oto (?:ozel )?(?:servis|tamir|mekanik|bakim)|\btamir|ozel servis|yetkili servis|otomotiv (?:ozel )?servis|car servis|motor servis|mekanik|(?:volkswagen|renault|fiat|ford|opel|peugeot|citroen|toyota|hyundai|honda|nissan|kia|bmw|mercedes|audi|skoda|seat|volvo|dacia) (?:ozel )?servis|werkstatt|\bkfz|auto ?-?service|autotechnik|autoreparatur|autobedrijf|autoservis|auto ?servis|avto ?servis|autoopravn|garaget?\b|mecani(?:que|c|co|ca)\b|reparations? auto|auto ?officina|\bofficin|autoriparazion|riparazion|\btaller(?:es|s)?\b|\btallers\b|\boficina|reparac|warsztat|mechanik|autoserwis|auto ?-?serwis|\bserwis\b|auto ?szerviz|\bszerviz|autojavit|service auto|автосервиз|авто ?сервиз|автосервис|\bсервиз|\bсервис|\bсто\b|συνεργειο|synergeio|\bservis\b|bilverkst|\bverkstad|bilservice|bilverksted|\bverksted|autovaerksted|vaerksted|\bbilcenter|autokorjaamo|korjaamo|autohuolto|\bhuolto|serviss\b|autoserviss|autoservisas|\bservisas|autoremon|autoteenindus|oto ?elektrik|auto ?elektri[kc]|auto ?electric|elettrauto|auto ?elektryk|autoelettric|bosch car service|motrio|eurorepar|autofit|ad ?expert')
ELEK = rx(r'oto ?elektrik|auto ?elektri|auto ?-?electric|elettrauto|autoelettric|elektromechanik|electricidad (?:del )?auto|авто ?електр'); AKU = rx(r'\baku\b|\bakuler|\baku ve\b|batterie|batteri(?:er)?\b|battery|batteries|bateria|akumulator|акумулатор|μπαταρι')
LAS = rx(r'llanta|llantera|vulcanizadora|lastik|lastic|reifen|\btyres?\b|\btires?\b|pneu|gomm[ea]|gommist|\bband(?:en)?\b|bandencentrale|opony|opon\b|wulkaniz|gumi|gumarstvi|anvelop|vulcaniz|vulkaniz|гуми|\bгума|ελαστικ|elastik|вулканиз|neumatic|rengas|\bdack|\bdekk|\bdaek|rehv|riep|padang|guma\b|gumiserv|euromaster|kwik ?fit|vianor|first ?stop|point ?s\b|michelin|bridgestone|goodyear|pirelli|continental|vergolst|premio|driver center|norauto|feu vert|шин[аио]|\bgoma\b|balans')
DEGIL = rx(r'yikama|pilot garage|computest|oto ?rapor|dynobil|garantili arabam|\bwash|lavage|lavagg|\blavad|detail|kuafor|polish|polis\b|pasta cila|ekspertiz|expertiz|expertise|muayene|tuvturk|controle technique|kontrola pojazdow|stacja kontroli|traktor|tractor|landtechnik|landmaschin|agri|tarim|forklift|stapler|glass|scheibe|pare.?brise|oto ?cam|\bcamc[ii]|vidri|cristal|windscreen|windshield|window|tint|\bparts\b|parca|ersatzteil|ricambi|recambio|repuesto|pieces|czesci|sanayi sitesi|kaporta|karoser|kaross|carross|carrozz|chapa|lackier|\black|boyasiz|boya\b|paint|bodyshop|body shop|smart repair|dent\b|tuning|folier|wrap|\bfolia|plaka|\bplates?\b|anahtar|\bkeys?\b|locksmith|bisiklet|bicicl|bicycle|\bcycles?\b|\bvelos?\b|fahrrad|\brower|\bpolkupyor|sykkel|cykel|\bfiets|phone|computer|laptop|\bpc\b|\bit\b|informati|boat|marine|caravan|wohnmobil|camper|handy|pompa|boiler|caldai|chauffage|heizung|kombi servis|klima servis|beyaz esya|buzdolab|asansor|elevator|\blift|hydraul|hidrolik|rent|kiral|verleih|locat|mietw|\bhire\b|school|\bschul|\bskol|surucu|scrap|demoliz|hurda|\bcasse|verwert|insurance|sigorta|\bshoe|schuh|sewing|nah(?:erei|masch)|clock|watch|\buhr|jewel|furniture|mobel|schneider|gardin|\bdoors?\b|garage door|garagentor|\btore?\b|portail|parking|parkhaus|tiefgarage|storage|coffee|cafe|\bbar\b|restaurant|\bpub\b|hotel|music|records|church|\bpol(?:ice|izei)|driving|taxi|\bbus\b|otobus|kamyon|\btir\b|\btruck|\blkw\b|nutzfahrz|ciezarow|camion|academy|akadem|hospital|clinic|klinik|\bshop fitt|turbo ?(?:sarj|lader)|dpf|partikel|chiptuning|remap|autoradio|\bhifi|alarm|cleaning|reinig|temizlik|vending|toner|printer|prufstelle|padagog|behindert|lebenshilfe|kreativ|theater|kunst|трактор|\bstakl|стъкл|ντουλαπ|мебел')
isim = lambda r: sade(r['ad'])
site = lambda r: re.sub(r'[-_/.]', ' ', re.sub(r'^https?://(www\.)?', '', sade(r['w']))).split(' ')[0]
SPAM = re.compile(r'\+?\d[\d ()/-]{7,}\d|\b7\s*/\s*24\b|\b24\s*/\s*7\b|\b7\s*/\s*48\b')
def temiz(ad, u):
    """Görünen ad: içindeki telefon numarası ve işaret kalabalığı gider; "HİZmetlerİ" gibi bozuk büyük harfler düzelir"""
    a = SPAM.sub(' ', ad); a = re.sub(r'[\U0001F000-\U0001FFFF\u2600-\u27BF\uFE0F®™✅⭐]', '', a); a = re.split(r'\s[|•]\s|/{2,}', a)[0] or a.replace('/', ' '); a = re.sub(r'\s+', ' ', a).strip(' -–|,;:/*"\'')
    if u == 'TR':
        d = lambda w: w[:1] + w[1:].replace('İ', 'i').replace('I', 'ı').lower()
        a = ' '.join(d(w) if re.search(r'[a-zçğıöşü][A-ZÇĞİÖŞÜ]', w) and not re.fullmatch(r'(?:Mc|Mac)?[A-Z][a-zçğıöşü]+(?:[A-Z][a-zçğıöşü]+)+', w) or re.search(r'[A-ZÇĞİÖŞÜ]{2,}[a-zçğıöşü]+[A-ZÇĞİÖŞÜ]|İ[a-z]+İ|^[A-ZÇĞİÖŞÜ]{2,}[a-zçğıöşü]{2,}$', w) else w for w in a.split(' '))
    return a if len(a) <= 60 else a[:58].rsplit(' ', 1)[0]+'…'
KOD = dict(US='1', CA='1', MX='52', TR='90', GR='30', NL='31', BE='32', FR='33', ES='34', HU='36', IT='39', RO='40', CH='41', AT='43', GB='44', DK='45', SE='46', NO='47', PL='48', DE='49', PT='351', LU='352', IE='353', AL='355', MT='356', CY='357', FI='358', BG='359', LT='370', LV='371', EE='372', MD='373', AD='376', MC='377', UA='380', RS='381', ME='382', XK='383', HR='385', SI='386', BA='387', MK='389', CZ='420', SK='421', LI='423', SM='378', IS='354')
def tel(r):
    """Yalnız ülkesinin koduyla başlayan numara; yurt dışı kodlu ya da eksik numara yazılmaz"""
    for t in r['t']:
        t = '+'+re.sub(r'\D', '', t); k = KOD.get(r['u'])
        if k and t.startswith('+'+k) and 9 <= len(t) <= 15 and not re.search(r'(\d)\1{6}', t): return t
    return ''
MJ = json.load(open(B0+'/marka.json', encoding='utf-8')); MK = {**{sade(k): k for k in MJ['liste']}, **{sade(k): v for k, v in MJ['yazim'].items()}, 'mercedes-benz vans': 'Mercedes-Benz', 'volkswagen commercial vehicles': 'Volkswagen'}
CIKAR = set(json.load(open(B0+'/overture-cikar.json'))['id'])
def sinif(r):
    """Kayıt → (tür, ek) ya da None"""
    n, w = isim(r), site(r); ks = {q[0] for q in r['s']}; k = r['k']; kt = {k, *r['al']}; x = {}
    if r['i'] in CIKAR or len(n) < 2: return None
    if k == 'ev_charging_station':
        if r['c'] < .75 or not ks & {'Uberall', 'PinMeTo', 'AllThePlaces'} or re.search(r'e-?bike|velo|fahrrad|bicicl|hydrogen|bisiklet', n): return None
        return 'e', x
    if 'AllThePlaces' in ks and sade(r['m']) in MK:  # üreticinin kendi listesi: yalnız servisi olan yerler (salt satış yeri değil)
        if not kt & {'automotive_repair', 'motorcycle_repair'}: return None
        x['yt'] = [MK[sade(r['m'])]]
        if 'motorcycle_repair' in kt or k == 'motorcycle_dealer' or x['yt'][0] == 'BMW Motorrad': x['m'] = 1
        return 's', x
    t = tel(r)
    if t and r['u'] in BALKAN and not B_KAT.search(k) and not B_DEGIL.search(n) and not C_DEGIL.search(n) and not (ks <= {'BrightQuery'} and r['c'] < .95) and (r['c'] >= .5 and B_KES.search(n) or r['c'] >= .6 and k in T_KAT | S_KAT and B_SITE.search(w.replace(' ', ''))):
        return ('s', dict(n=t, c=1)) if k in S_KAT and SER.search(n) and not DEGIL.search(n) else ('c', dict(n=t))
    if r['c'] < .6: return None
    if not t: return None  # aramadan gidilecek kadar kesin değil: telefonsuz kayıt yazılmaz
    sicil = ks <= {'BrightQuery'} and r['c'] < .95  # yalnız şirket sicili: adres ev ya da muhasebeci olabilir; adı açıkça çekici diyorsa telefonu yine işe yarar
    if sicil and not (KES.search(n) and r['c'] >= .6): return None
    x['n'] = t
    tek = bool(KES.search(n)) or k in T_KAT and bool(KES.search(w.replace(' ', '')) or ZAYIF.search(n))
    if (k in T_KAT | S_KAT | L_KAT or k == 'auto_dealer') and tek and not C_DEGIL.search(n) and r['c'] >= .6: 
        if k in S_KAT and SER.search(n) and not DEGIL.search(n): x['c'] = 1  # hem servis hem çekici
        else: return 'c', x
    # yalnız Foursquare: OSM'deki aynı telefonla karşılaştırınca üçte biri 200 m'den uzak çıktı (25.12.2026); çekicide telefon yeter, servis ve lastikçide yazılmaz
    if sicil or ks <= {'Foursquare'} or r['c'] < .7: return None if 'c' not in x else ('c', {'n': t})
    if DEGIL.search(n): return None
    if ELEK.search(n): x['q'] = 1
    if re.search(r'ozel servis|independent (?:garage|\w+ specialist)|freie (?:kfz-? ?)?werkstatt', n): x['oz'] = 1  # kendi adında bağımsız olduğunu söylüyor
    if AKU.search(n): x['a'] = 1
    if k in L_KAT and LAS.search(n) or k in S_KAT and LAS.search(n) and not SER.search(n) and 'balans' not in n: return 'l', x
    if k in L_KAT and SER.search(n): x['l'] = 1; return 's', x
    if k in S_KAT-{'auto_body_shop'} and (SER.search(n) or k == 'auto_electrical_repair' and 'q' in x):
        if LAS.search(n): x['l'] = 1
        if k == 'motorcycle_repair' or re.search(r'moto(?:r?cycle|siklet|rrad|cicl|cykl|s\b)|\bmotor(?:lu)? bisik', n): x['m'] = 1
        return 's', x
    if k == 'battery_store' and 'a' in x: return 's', x
    return None
def epdk():
    """EPDK listesi → e kayıtları. Yalnız halka açık olanlar; konumu kaba (en çok 3 basamak), birçok adrese aynı yazılmış ya da adresindeki ilden 150 km'den uzak olanlar yazılmaz"""
    D = json.load(open(f'{K}/epdk.json', encoding='utf-8'))['data']; D = [r for r in D if r['hizmetSekli'] == 'HALKA_ACIK' and r['enlem'] and r['boylam'] and r['soketler']]
    il = lambda r: sade(r['adres'].split('/')[-1]); nok = collections.Counter((r['enlem'], r['boylam']) for r in D); mer = collections.defaultdict(list); o = []; at = collections.Counter()
    for r in D: mer[il(r)].append((r['enlem'], r['boylam']))
    mer = {k: np.median(v, axis=0) for k, v in mer.items()}; bas = lambda v: len(str(v).split('.')[-1]); TIP = dict(DC_CCS='c', AC_TYPE2='t', DC_CHADEMO='d')
    for r in D:
        m = mer[il(r)]
        if min(bas(r['enlem']), bas(r['boylam'])) <= 3 and max(bas(r['enlem']), bas(r['boylam'])) <= 4: at['kaba konum'] += 1; continue
        if nok[r['enlem'], r['boylam']] >= 6: at['aynı nokta'] += 1; continue
        if math.hypot((r['boylam']-m[1])*.77, r['enlem']-m[0])*111.2 > 150: at['ilinden uzak'] += 1; continue
        b = re.sub(r'\s+', ' ', re.sub(r' (?:ANONİM|LİMİTED) ŞİRKETİ$| A\.? ?Ş\.?$', '', r['marka'].strip())); b = b.replace('i', 'İ').upper() if b.islower() and len(b) <= 4 else b; n = re.sub(r'\s+', ' ', r['sarjIstasyonuAdi']).strip(); w = [float(s['soketGucu'] or 0) for s in r['soketler']]
        g = b if sade(n) == sade(b) else n if sade(b) in sade(n) else f'{b} – {n}'; x = dict(s=''.join(k for k in 'ctd' if any(TIP.get(s['soketTuru']) == k for s in r['soketler'])), sk=len(w))
        if 1 <= max(w) <= 1000: x['g'] = round(max(w))
        o.append(dict(i=r['sarjIstasyonuNo'], ad=n, m=b, g=g if len(g) <= 60 else g[:58].rsplit(' ', 1)[0]+'…', u='TR', c=1, x=r['boylam'], y=r['enlem'], tur='e', x_=x, ep=1))
    print('EPDK', len(D), 'halka açık; yazılmayan', dict(at)); return o
if __name__ == '__main__':
    L = json.load(open(f'{H}/liste.json')); KARE = set(L['d']); kare = lambda y, x: f'{math.floor(y)}_{math.floor(x)}'
    EP = epdk() if os.path.exists(f'{K}/epdk.json') else []; A = [r for r in EP if kare(r['y'], r['x']) in KARE]; ele = collections.Counter(); at = collections.defaultdict(list)
    for l in open(f'{K}/ov.jsonl', encoding='utf-8'):
        r = json.loads(l)
        if r['c'] < (.5 if r['u'] in BALKAN else .6): continue
        if kare(r['y'], r['x']) not in KARE: continue
        if EP and r['u'] == 'TR' and r['k'] == 'ev_charging_station': continue
        s = sinif(r)
        if not s: ele[r['k']] += 1; at[r['k']].append(r); continue
        r['tur'], r['x_'] = s; r['g'] = temiz(r['ad'], r['u'])
        if r['g']: A.append(r)
    print('uygun', len(A), collections.Counter(r['tur'] for r in A))
    if '--ornek' in sys.argv:
        random.seed(5)
        for u in ('TR', 'DE', 'FR', 'IT', 'GB', 'ES', 'PL', 'GR', 'BG', 'RS', 'RO', 'NL'):
            for t in 'csl':
                q = [r for r in A if r['tur'] == t and r['u'] == u]; print(u, t, len(q), [r['g'][:34] for r in random.sample(q, min(len(q), 16))])
            q = [r for r in at['towing_service'] if r['u'] == u and r['c'] >= .6]; print(u, 'ELENEN çekici', len(q), [r['ad'][:34] for r in random.sample(q, min(len(q), 14))])
        sys.exit()
    # ---------- aynı yer: aynı telefon (300 m), benzer ad (150 m) ya da aynı tür 15 m içinde ----------
    GENEL = set('auto oto autos car cars servis service services garage garaj gmbh ltd limited sarl srl s.r.l. sas sa ag kg co the and und ve et de la le di & - ozel yetkili otomotiv lastik reifen pneus gomme tyres tyre taller talleres kfz werkstatt autoservis autoservice autohaus center centre sti'.split())
    oz = lambda s: {w for w in re.split(r'[^\w.]+', sade(s)) if w and w not in GENEL and len(w) > 1}
    def benzer(a, b):
        if not a or not b: return False
        u, v = (re.sub(r'[^\w]', '', sade(q)) for q in (a, b))  # "KwikFit" ile "Kwik Fit"
        if u and (u == v or min(len(u), len(v)) >= 8 and difflib.SequenceMatcher(None, u, v).ratio() >= .9): return True
        x, y = oz(a), oz(b)
        if x and y: return len(x & y)/min(len(x), len(y)) >= .6 or difflib.SequenceMatcher(None, ''.join(sorted(x)), ''.join(sorted(y))).ratio() >= .85
        return sade(a) == sade(b)
    ara = lambda y, x: np.c_[np.asarray(x)*np.cos(np.radians(np.asarray(y))), np.asarray(y)]*111200
    son9 = lambda t: re.sub(r'\D', '', t)[-9:]
    def ayni(a, b, d):  # a, b: (tür, ad, telefon)
        if (a[0] == 'e') != (b[0] == 'e'): return 0
        if a[0] == 'e': return 1 if d <= 60 else 0
        if a[2] and b[2] and son9(a[2]) == son9(b[2]): return 2
        if d <= 150 and benzer(a[1], b[1]): return 2
        return 1 if d <= 15 and a[0] == b[0] else 0
    once = lambda r: (-('ep' in r), -('yt' in r['x_']), -(r['tur'] == 'c' or 'c' in r['x_']), -r['c'], r['i'])
    A.sort(key=once); P = ara([r['y'] for r in A], [r['x'] for r in A]); C = lambda r: (r['tur'], r['g'], r['x_'].get('n', '')); say_ep = []; KD = cKDTree(P); at_ = set()
    komsu = KD.query_ball_point(P, 300)
    for i, r in enumerate(A):
        if i in at_: continue
        for j in sorted(komsu[i]):
            if j <= i or j in at_: continue
            q = A[j]
            if 'ep' in r and 'ep' in q:  # resmî listede yan yana iki istasyon ayrı istasyondur; işletmecisi ve adı da aynıysa tek yerde gösterilir, soketleri toplanır
                if np.hypot(*(P[i]-P[j])) <= 50 and re.sub(r'\W', '', sade(r['g'])) == re.sub(r'\W', '', sade(q['g'])):
                    at_.add(j); a, b = r['x_'], q['x_']; a['sk'] += b['sk']; a['s'] = ''.join(k for k in 'ctd' if k in a['s']+b['s']); a.update({'g': max(a.get('g', 0), b['g'])} if 'g' in b else {}); say_ep.append(r['g'])
                continue
            v = ayni(C(r), C(q), float(np.hypot(*(P[i]-P[j]))))
            if not v: continue
            if v == 1 and r['tur'] != 'e' and ('yt' in r['x_']) != ('yt' in q['x_']): continue
            at_.add(j)
            if v == 2 or 'yt' in q['x_']:
                for k_, w in q['x_'].items():
                    if k_ == 'yt': r['x_']['yt'] = list(dict.fromkeys(r['x_'].get('yt', []) + w))
                    elif k_ != 'm': r['x_'].setdefault(k_, w)
                if q['tur'] == 'c' and r['tur'] != 'c': r['x_']['c'] = 1
    print('Overture içinde aynı yer', len(at_), 'EPDK tekrarı', len(say_ep), say_ep[:5]); A = [r for i, r in enumerate(A) if i not in at_]
    # Kuzey Amerika'da aynı telefonla onlarca şehirde çekici kaydı açan ilan siteleri var (ör. tek numara 53 yerde): 8'den çok kayıtlı numara çekici sayılmaz
    if os.environ.get('BOLGE') == 'na':
        n_ = collections.Counter(son9(r['x_']['n']) for i, r in enumerate(A) if r['tur'] == 'c' and r['x_'].get('n'))
        s_ = len(A); A = [r for r in A if not (r['tur'] == 'c' and r['x_'].get('n') and n_[son9(r['x_']['n'])] > 8)]; print('ilan çekici kaydı atıldı', s_ - len(A))
    O = []
    DG = {}  # d dosyalarının liste damgası (bagla.py), aynen o dosyalarına geçer
    for k_ in L['d']:
        d = json.load(open(f'{H}/d-{k_}.json', encoding='utf-8')); DG[k_] = {'g': d['g']} if 'g' in d else {}; a, b = map(int, k_.split('_'))
        for i, s in enumerate(d['s']):
            if s[0] in 'slce': O.append((k_, i, s[0], d['m'][s[3]] if s[3] >= 0 else '', a+s[2]/1e5, b+s[1]/1e5, s[4] if len(s) > 4 else {}))
    KO = cKDTree(ara([o[4] for o in O], [o[5] for o in O])); P = ara([r['y'] for r in A], [r['x'] for r in A]); E = collections.defaultdict(dict); Y = []; say = collections.Counter(); kul = set()
    for r, p, l in zip(A, P, KO.query_ball_point(P, 300)):
        if 'ep' in r:  # OSM'deki istasyon aynı işletmecinin ya da adsızsa soket bilgisi ona eklenir; başka işletmeciyse ayrı istasyondur
            q = [(float(np.hypot(*(p-KO.data[i]))), i) for i in l if O[i][2] == 'e']; q = [(z, i) for z, i in q if z <= 100 and (not O[i][3] or benzer(r['m'], O[i][3]) or benzer(r['ad'], O[i][3]) or sade(r['m']).replace(' ', '') in sade(O[i][3]).replace(' ', ''))]
            q = [(z, i) for z, i in q if (O[i][0], O[i][1]) not in kul]
            if q: i = min(q)[1]; o = O[i]; kul.add((o[0], o[1])); E[o[0]][o[1]] = r['x_']; say['EPDK ile tamamlanan OSM'] += 1
            else: Y.append(r)
            continue
        en = max(((ayni(C(r), (O[i][2], O[i][3], O[i][6].get('n', '')), float(np.hypot(*(p-KO.data[i])))), -float(np.hypot(*(p-KO.data[i]))), i) for i in l), default=(0, 0, 0))
        if not en[0] or en[0] == 1 and 'yt' in r['x_']: Y.append(r); continue
        say['OSM\'de var ' + r['tur']] += 1
        if en[0] < 2: continue
        o = O[en[2]]; z = {}
        if r['x_'].get('n') and not o[6].get('n'): z['n'] = r['x_']['n']
        if (r['tur'] == 'c' or r['x_'].get('c')) and o[2] != 'c' and not o[6].get('c'): z['c'] = 1
        if r['x_'].get('yt') and o[2] == 's': z['yt'] = r['x_']['yt']
        if z: E[o[0]][o[1]] = {**E[o[0]].get(o[1], {}), **z}; say.update('eklenen ' + q for q in z)
    # ---------- dosyalar ----------
    for f in glob.glob(f'{H}/o-*.json'): os.remove(f)
    g = collections.defaultdict(list)
    for r in Y: g[kare(r['y'], r['x'])].append(r)
    for k_ in sorted(set(g) | set(E)):
        a, b = map(int, k_.split('_')); m = {}; s = []
        for r in sorted(g[k_], key=lambda r: (r['tur'], r['y'], r['x'], r['i'])): s.append([r['tur'], round((r['x']-b)*1e5), round((r['y']-a)*1e5), m.setdefault(r['g'], len(m))] + ([r['x_']] if r['x_'] else []))
        json.dump(dict(**DG[k_], m=list(m), s=s, e={str(i): z for i, z in sorted(E[k_].items())}), open(f'{H}/o-{k_}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    L['o'] = sorted(set(g) | set(E)); L['ot'] = json.load(open(f'{K}/ov.meta.json'))['surum'].split('.')[0]; L['osay'] = {**collections.Counter(r['tur'] for r in Y), 'yt': sum('yt' in r['x_'] for r in Y) + say['eklenen yt'], 'c2': sum(r['tur'] != 'c' and 'c' in r['x_'] for r in Y)}
    L.pop('et', None); L.pop('esay', None)
    if EP: L['et'] = json.load(open(f'{K}/epdk.meta.json'))['gun']; L['esay'] = sum('ep' in r for r in Y) + say['EPDK ile tamamlanan OSM']
    json.dump(L, open(f'{H}/liste.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(dict(say)); print('yazılan', L['osay'], 'dosya', len(L['o']), 'MB', round(sum(os.path.getsize(f) for f in glob.glob(f'{H}/o-*.json'))/1e6, 1), 'en büyük KB', max(os.path.getsize(f) for f in glob.glob(f'{H}/o-*.json'))//1024)
    for u in ('TR', 'GR', 'BG', 'RS', 'DE', 'FR', 'IT'): print(u, dict(collections.Counter(r['tur'] + ('*' if 'yt' in r['x_'] else '') for r in Y if r['u'] == u)))
