# Türk pasaport türlerine göre vize durumu -> vize/pasaport-turleri.json
# Kaynak 1: T.C. Dışişleri "Türk Vatandaşlarının Tabi Olduğu Vize Uygulamaları" (turk-vatandaslari.json, metin kelimesi kelimesine).
#   Yalnızca metinde ADI GEÇEN pasaport türü için durum yazılır; adı geçmeyen tür "bilgi_yok".
# Kaynak 2: AB Resmî Gazetesi 2023/C 340/09 (27.9.2023), Tüzük 2018/1806 md. 6 ulusal muafiyetleri, tablo 1.1.1 TURKEY satırları
#   (EUR-Lex HTML tablosundan hücre hücre okundu, 29.11.2026). "yes" = vizeden muaf; boş = muafiyet yok, vize gerekir.
import json, os
P = '/mnt/project-files/vize/'
TR = json.load(open(P + 'turk-vatandaslari.json', encoding='utf-8'))
K = '2026-11-29'
TUR = ['umuma', 'hususi', 'hizmet', 'diplomatik']
MFA = (TR['kaynak'], 'T.C. Dışişleri Bakanlığı, Türk Vatandaşlarının Tabi Olduğu Vize Uygulamaları')
EU = ('https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:C:2023:340:FULL',
      'AB Resmî Gazetesi C 340, 27.9.2023: üye devletlerin ulusal vize muafiyetleri (Tüzük 2018/1806 md. 6)')

# Dışişleri metninde adı geçen türler ve durumları (metin okunarak elle çıkarıldı; d = umuma dışındaki türlerin durumu).
# Biçim: iso: {tur: (durum, not)}
M = {}
def hepsi(iso, durum, turler=TUR, notlar=None):
    M[iso] = {t: (durum, (notlar or {}).get(t)) for t in turler}
for iso in ['AZ','WS','BY','BW','BN','EC','FJ','GE','JM','JP','QA','KZ','NI','PA','PY','ST','SG','TO','TV','UA','ID']:
    hepsi(iso, 'vizesiz')
hepsi('CR', 'vizesiz')
hepsi('ZM', 'vizesiz', ['umuma','hususi','hizmet'])
hepsi('ER', 'vize'); hepsi('NZ', 'vize'); hepsi('GB', 'vize')
hepsi('IE', 'vize', ['umuma','hususi','hizmet'])
hepsi('CD', 'vize', ['umuma','hususi','hizmet']); hepsi('LA', 'vize', ['umuma','hususi','hizmet'])
hepsi('LR', 'vize', ['umuma','hususi','hizmet']); hepsi('TG', 'vize', ['umuma','hususi','hizmet'])
hepsi('CV', 'kapida'); hepsi('SZ', 'kapida'); hepsi('LK', 'evize')
hepsi('SD', 'kapida', ['umuma','hususi','hizmet'])
hepsi('NA', 'kapida', ['umuma','hususi'])
hepsi('SA', 'evize', ['umuma','hizmet'])
M['HT'] = {'umuma': ('kapida', None), 'hususi': ('vize', 'Varışta turist kartı imkânı resmî metinde yalnızca umuma mahsus pasaport için yazıyor.'),
           'hizmet': ('vize', 'Varışta turist kartı imkânı resmî metinde yalnızca umuma mahsus pasaport için yazıyor.'),
           'diplomatik': ('vize', 'Varışta turist kartı imkânı resmî metinde yalnızca umuma mahsus pasaport için yazıyor.')}
M['MX'] = {'umuma': ('evize', None), 'hususi': ('vize', 'e-Vize yalnızca umuma mahsus pasaporta açık; hususi pasaport için Meksika temsilciliğine başvurulur.'),
           'hizmet': ('vize', 'e-Vize yalnızca umuma mahsus pasaporta açık; hizmet pasaportu için Meksika temsilciliğine başvurulur.')}
M['TW'] = {'umuma': ('evize', None), 'hususi': ('evize', None),
           'hizmet': ('vize', 'Ücretsiz e-Vize imkânı resmî metinde yalnızca umuma mahsus ve hususi pasaport için yazıyor.'),
           'diplomatik': ('vize', 'Ücretsiz e-Vize imkânı resmî metinde yalnızca umuma mahsus ve hususi pasaport için yazıyor.')}
NOT_NL = 'Dışişleri: hususi pasaportla Hollanda havalimanlarından Schengen dışına aktarmada havalimanı transit vizesi gerekir.'

# AB tablosu 1.1.1, sütun sırası ve TURKEY satırları (hücre metinleri aynen)
SUT = 'BNL BG CZ DK DE EE EL ES FR HR IT CY LV LT HU MT AT PL PT RO SI SK FI SE IS NO CH'.split()
ROW = {
 'diplomatik': 'yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes||yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes (14)',
 'hizmet':     'yes|yes (3)|yes|yes|yes|yes|yes|yes|yes|yes|yes||yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes (14)',
 'hususi':     'yes||yes|yes|yes|yes|yes|yes|yes|yes|yes||yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes|yes (14)',
}
DIP = {'(3)': '30 güne kadar kalış için.', '(14)': 'Resmî görev ya da kazanç getirici bir iş yapmadan yapılan diğer seyahatler için.'}
ISO = {'BNL': ['BE','NL','LU'], 'EL': ['GR']}
for t, r in ROW.items():
    cells = r.split('|'); assert len(cells) == 27, (t, len(cells))
    for kod, c in zip(SUT, cells):
        for iso in ISO.get(kod, [kod]):
            c = c.strip()
            if c.startswith('yes'):
                dn = [DIP[x] for x in DIP if x in c]
                val = ('vizesiz', ' '.join(dn) or None)
            elif c == '':
                val = ('vize', 'AB listesinde bu ülkenin Türk ' + {'hususi':'hususi','hizmet':'hizmet','diplomatik':'diplomatik'}[t] + ' pasaportlarına ulusal vize muafiyeti yok.')
            else:
                raise SystemExit('bilinmeyen hücre ' + c)
            M.setdefault('EU:' + iso, {})[t] = val

out = []
for u in TR['ulkeler']:
    iso = u['iso']; tur = {}
    tur['umuma'] = {'durum': u['durum'], 'kaynak': 'mfa'}
    for t in TUR[1:]:
        if ('EU:' + iso) in M and t in M['EU:' + iso]:
            d, n = M['EU:' + iso][t]; tur[t] = {'durum': d, 'kaynak': 'ab'}
        elif iso in M and t in M[iso]:
            d, n = M[iso][t]; tur[t] = {'durum': d, 'kaynak': 'mfa'}
        else:
            d, n = 'bilgi_yok', None; tur[t] = {'durum': d, 'kaynak': None}
        if n: tur[t]['not'] = n
    # Dışişleri metniyle umuma mahsus durumu tutarlı mı?
    if iso in M and 'umuma' in M[iso]:
        assert M[iso]['umuma'][0] == u['durum'] or (u['durum'] in ('kapida','evize','vize') and M[iso]['umuma'][0] in ('kapida','evize','vize')), (iso, u['durum'], M[iso]['umuma'])
    if iso == 'NL': tur['hususi']['not'] = NOT_NL
    out.append({'iso': iso, 'ulke': u['ulke'], 'turler': tur})

D = {
 '_not': 'Durum kodları vize modülüyle aynı (vizesiz, on_izin, evize, kapida, vize, ozel) + bilgi_yok. Umuma mahsus durumu ana listeden gelir. Diğer türler: Dışişleri metninde adı geçiyorsa oradan, Schengen ülkelerinde AB ulusal muafiyet listesinden. Etiketler bizim özetimizdir; bağlayıcı olan resmî metindir.',
 'son_kontrol': K,
 'turler': {
   'umuma': {'ad': 'Umuma mahsus', 'renk': 'bordo', 'kim': 'Türk vatandaşlarına verilen normal pasaport (5682 sayılı Pasaport Kanunu md. 15).'},
   'hususi': {'ad': 'Hususi damgalı', 'renk': 'yeşil', 'kim': 'Kanunun 14/A maddesinde sayılanlar: 1., 2. ve 3. derece kadrolardaki memurlar ve kamu görevlileri (emekli olanlar dahil), il ve ilçe belediye başkanları, en az 15 yıl kıdemli avukatlar (şartlı), belirli ihracat tutarını aşan firma yetkilileri (4 yıl için); eşleri ve kanundaki koşullarla çocukları.'},
   'hizmet': {'ad': 'Hizmet damgalı', 'renk': 'gri', 'kim': 'Kanunun 14/B maddesi: diplomatik ya da hususi pasaport alamayan ve resmî görevle yurt dışında görevlendirilenler, Türkiye\'nin üyesi olduğu uluslararası kuruluşlarda memur statüsünde çalışanlar, Türk Hava Kurumu ve Kızılay görevlileri; eşleri ve kanundaki koşullarla çocukları.'},
   'diplomatik': {'ad': 'Diplomatik', 'renk': 'siyah', 'kim': 'Dışişleri Bakanlığı ve büyükelçiliklerce verilir (Kanunun 13. maddesi).'}},
 'renk_notu': 'Renkler halk arasındaki adlandırmadır; kanunda pasaport türleri renkle değil adla tanımlanır.',
 'kanun': {'ad': '5682 sayılı Pasaport Kanunu', 'url': 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5682&MevzuatTur=1&MevzuatTertip=3', 'son_kontrol': K},
 'kaynaklar': {'mfa': {'url': MFA[0], 'ad': MFA[1], 'son_kontrol': TR['son_kontrol']},
               'ab': {'url': EU[0], 'ad': EU[1], 'tarih': '2023-09-27', 'son_kontrol': K,
                      'not': 'Üye devletlerin 11.7.2023 itibarıyla bildirdiği liste; daha yeni bir birleşik liste bulunamadı. Yeni bildirimler AB Resmî Gazetesinde ayrıca yayımlanır.'}},
 'ulkeler': out}
json.dump(D, open(P + 'pasaport-turleri.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
from collections import Counter
for t in TUR: print(t, dict(Counter(x['turler'][t]['durum'] for x in out)))
