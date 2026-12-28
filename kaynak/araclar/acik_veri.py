#!/usr/bin/env python3
"""Açık vize verisi (Tuna CC BY 4.0 onayı ve Hukuk son metin onayı 30.11.2026; şartlar: ar-ge/acik-veri-uygulama-notu.md).
Üretir: /veri/acik/visa-requirements.csv, sources.csv, visa-requirements.json ve /<11 dil>/open-visa-data/ sayfası.
Resmî metinden alıntı (not alanları) bilerek yazılmaz. Vize verisi değişince yeniden koş. Kullanım: python3 kaynak/araclar/acik_veri.py <depo>"""
import csv, glob, html, io, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, CSS, BUGUN, cev, sayi, D9
R = sys.argv[1] if len(sys.argv) > 1 else '.'
SLUG = 'open-visa-data'
D = {'serbest_dolasim': 'free_movement', 'vizesiz': 'visa_free', 'kapida': 'visa_on_arrival', 'on_izin': 'electronic_authorisation', 'evize': 'e_visa',
     'kosullu_evize': 'conditional_e_visa', 'vize': 'visa_required', 'ozel': 'special_case'}
LIS = 'https://creativecommons.org/licenses/by/4.0/'
NOTICE = "For information only. The official source prevails; check before you travel. Status labels are VeroTrip's interpretation."
UYARI = "Bilgi amaçlıdır. Resmî kaynak esastır; seyahatten önce kontrol edin. Durum etiketleri VeroTrip'in yorumudur."
kay = json.load(open(f'{R}/veri/pasaport/index.json', encoding='utf-8'))['kaynaklar']
# Kontrol tarihi hedefe göredir: kural hedef ülkenin sayfasından okunur. Pasaport dosyasının tarihi yalnız yedektir.
KONT = {}
for f in glob.glob(f'{R}/veri/rotalar/*.json'):
    d = json.load(open(f, encoding='utf-8'))
    if isinstance(d, dict) and d.get('hedef') and d.get('son_kontrol'): KONT[d['hedef']] = d['son_kontrol']
sat, kul = [], set()
for f in sorted(glob.glob(f'{R}/veri/pasaport/*.json')):
    d = json.load(open(f, encoding='utf-8'))
    if 'hedefler' not in d: continue
    for h, v in sorted(d['hedefler'].items()):
        su = v.get('sure'); g = p = ''
        if isinstance(su, dict): g, p = su['gun'], su.get('donem') or ''
        elif su == '1 yıl': g = 365
        elif su: g = str(su).split('/')[0]; p = str(su).split('/')[1] if '/' in str(su) else ''
        kul.add(v['kaynak'])
        sat.append([d['pasaport'], h, D[v['durum']], g, p, v.get('gecerli_baslangic') or '', v.get('gecerli_bitis') or '', v['kaynak'], KONT.get(h, d['son_kontrol'])])
ALAN = ['passport', 'destination', 'status', 'max_stay_days', 'period_days', 'valid_from', 'valid_to', 'source_id', 'last_checked']
KAY = [[k, a.get('ad_en') or a['ad'], a['url']] for k in sorted(kul) for a in kay[k]]
os.makedirs(f'{R}/veri/acik', exist_ok=True)
def yaz(ad, bas, s):
    b = io.StringIO(); w = csv.writer(b, lineterminator='\n'); w.writerow(bas); w.writerows(s)
    open(f'{R}/veri/acik/{ad}', 'w', encoding='utf-8').write(b.getvalue()); return len(b.getvalue().encode())
b1 = yaz('visa-requirements.csv', ALAN, sat); yaz('sources.csv', ['source_id', 'name', 'url'], KAY)
from collections import Counter
say = Counter(x[1] for x in sat); cok = sum(v >= 100 for v in say.values()); az = sum(v < 20 for v in say.values())
kont = max(x[-1] for x in sat); hed = len({x[1] for x in sat}); pas = len({x[0] for x in sat})
json.dump({'license': 'CC BY 4.0', 'license_url': LIS, 'attribution': 'VeroTrip (verotrip.com)', 'notice': NOTICE, 'uyari': UYARI, 'generated': BUGUN,
           'last_checked': kont, 'fields': ALAN, 'sources': {k: [{'name': n, 'url': u} for q, n, u in KAY if q == k] for k in sorted(kul)}, 'rows': sat},
          open(f'{R}/veri/acik/visa-requirements.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# Lisans ve sorumluluk notu 11 dilde (Hukuk şartı)
NOT11 = {'tr': "Lisans: CC BY 4.0. Bilgi amaçlıdır, resmî kaynak esastır. Durum etiketleri VeroTrip'in yorumudur.",
 'en': "Licence: CC BY 4.0. For information only; the official source prevails. Status labels are VeroTrip's interpretation.",
 'de': 'Lizenz: CC BY 4.0. Nur zur Information; maßgeblich ist die offizielle Quelle. Die Statusangaben sind eine Einordnung von VeroTrip.',
 'fr': "Licence : CC BY 4.0. À titre d'information ; la source officielle fait foi. Les statuts sont une interprétation de VeroTrip.",
 'nl': 'Licentie: CC BY 4.0. Alleen ter informatie; de officiële bron is leidend. De statuslabels zijn een interpretatie van VeroTrip.',
 'es': 'Licencia: CC BY 4.0. Solo con fines informativos; prevalece la fuente oficial. Las categorías son una interpretación de VeroTrip.',
 'it': "Licenza: CC BY 4.0. Solo a scopo informativo; fa fede la fonte ufficiale. Le categorie sono un'interpretazione di VeroTrip.",
 'ru': 'Лицензия: CC BY 4.0. Только для информации; приоритет имеет официальный источник. Статусы являются интерпретацией VeroTrip.',
 'ar': 'الترخيص: CC BY 4.0. للمعلومات فقط، والمرجع هو المصدر الرسمي. تصنيفات الحالة هي تفسير VeroTrip.',
 'zh': '许可：CC BY 4.0。仅供参考，以官方来源为准。状态标签为 VeroTrip 的解读。',
 'ja': 'ライセンス：CC BY 4.0。情報提供のみを目的とし、公式情報源が優先します。区分は VeroTrip の解釈です。'}
bin_ = lambda n, l: f'{n:,}'.replace(',', '.' if l == 'tr' else ',')
T = {
'tr': dict(title='Açık Vize Verisi: Pasaport ve Ülkeye Göre CSV, JSON | VeroTrip', baslik='Açık vize verisi', ana='Ana sayfa',
  desc=f'{pas} pasaport için {hed} hedefin vize kuralı, her satırda kaynağı ve kontrol tarihiyle. CSV ve JSON, CC BY 4.0 lisansıyla ücretsiz.',
  lede='Sitemizdeki vize verisini herkes indirip kullanabilir. Her satırda pasaport, hedef, vize durumu, kalış süresi, kaynak ve son kontrol tarihi var.',
  oz=f'{bin_(len(sat), "tr")} satır, {pas} pasaport, {hed} hedef. Son kontrol: {kont}.', ind='İndir', alan='Alanlar', eksik='Neler eksik?',
  eks=f'Her pasaport ve ülke çifti dolu değil. {cok} hedefte 100 ya da daha çok pasaportun kuralı var; {az} hedefte ise şimdilik yalnız birkaç pasaportun kuralı bulunuyor. Doğrulanmış bilgimiz yoksa satır da yoktur, boşluğu tahminle doldurmuyoruz. Veri umuma mahsus (turistik) pasaport ve kısa ziyaret içindir. Oturum izni, transit vize ve çalışma kuralları dosyada yok.',
  atif='Nasıl atıf verilir?', at='Kullandığınız yerde şu bağlantıyı gösterin:', hata='Yanlış ya da eski bir satır görürseniz resmî kaynağıyla birlikte bize yazın: hello@verotrip.com', lis='Lisans ve sorumluluk notu',
  ac=['pasaport (ISO 3166-1 alpha-2; KKTC ve XK ayrıca)', 'hedef ülke', 'vize durumu', 'en uzun kalış, gün', 'kalışın sayıldığı dönem, gün (ör. 90/180 için 180)', 'kuralın başladığı tarih, varsa', 'kuralın bittiği tarih, varsa', 'sources.csv içindeki kaynak', 'son kontrol tarihi']),
'en': dict(title='Open Visa Requirements Data by Passport: CSV, JSON | VeroTrip', baslik='Open visa requirements data', ana='Home',
  desc='Visa rules of {hed} destinations for {pas} passports, with the source and the date checked on every row. Free CSV and JSON under CC BY 4.0.',
  lede='Anyone can download and use the visa data behind this site. Every row has the passport, destination, visa status, length of stay, source and date last checked.',
  oz='{satir} rows, {pas} passports, {hed} destinations. Last checked: {kont}.', ind='Download', alan='Fields', eksik='What is missing?',
  eks='Not every passport and country pair is covered. {cok} destinations list 100 or more passports; {az} destinations cover only a few passports so far. If we have no verified information there is no row; we do not fill gaps with guesses. The data covers ordinary (tourist) passports and short visits. Residence permits, transit visas and work rules are not included.',
  atif='How to credit us', at='Show this link where you use the data:', hata='If you see a wrong or outdated row, write to us with the official source: hello@verotrip.com', lis='Licence and disclaimer',
  ac=['passport (ISO 3166-1 alpha-2, plus KKTC and XK)', 'destination', 'visa status', 'longest stay, in days', 'period the stay is counted in, in days (180 for 90/180)', 'date the rule starts, if any', 'date the rule ends, if any', 'source in sources.csv', 'date last checked'])}
DEG = lambda l: dict(satir=bin_(len(sat), l) if l not in D9 else sayi(l, len(sat)), pas=str(pas), hed=str(hed), kont=kont, cok=str(cok), az=str(az))
def koy(t, l):
    for k, v in DEG(l).items(): t = {a: b.replace('{' + k + '}', v) if isinstance(b, str) else b for a, b in t.items()}
    return t
T = {'tr': T['tr'], **{l: koy(cev(l, T['en']), l) for l in ('en', *D9)}}
U = 'https://verotrip.com/veri/acik/'
for l, t in T.items():
    g = CSS + '<style>.av-t{overflow-x:auto}.av-t table{border-collapse:collapse;font-size:15px}.av-t td{padding:6px 0;padding-inline-end:12px;vertical-align:top;border-bottom:1px solid var(--line,rgba(127,127,127,.2))}.arac code{overflow-wrap:anywhere;direction:ltr;unicode-bidi:isolate}.av-t code{overflow-wrap:normal;white-space:nowrap}[dir=rtl] .arac p>code:only-child{display:block;text-align:right}[dir=rtl] .arac p.not[lang]:not([lang=ar]){direction:ltr;text-align:right}</style>'
    g += f'<p class="seo-lede">{t["lede"]}</p><div class="arac-kutu"><p><b>{t["oz"]}</b></p><h2>{t["ind"]}</h2><ul>' + ''.join(f'<li><a href="/veri/acik/{a}" download>{a}</a></li>' for a in ('visa-requirements.csv', 'sources.csv', 'visa-requirements.json')) + '</ul></div>'
    g += f'<h2>{t["alan"]}</h2><div class="av-t"><table>' + ''.join(f'<tr><td><code>{a}</code></td><td>{html.escape(b)}</td></tr>' for a, b in zip(ALAN, t['ac'])) + '</table></div>'
    g += '<p><code>status</code>: ' + ', '.join(f'<code>{x}</code>' for x in D.values()) + f'</p><h2>{t["eksik"]}</h2><p>{t["eks"]}</p><p>{t["hata"]}</p>'
    g += f'<h2>{t["atif"]}</h2><p>{t["at"]}</p><p><code>{html.escape(f"""<a href="https://verotrip.com/{l}/{SLUG}/">VeroTrip open visa data</a>, CC BY 4.0""")}</code></p>'
    g += f'<h2>{t["lis"]}</h2><p><a href="{LIS}" rel="license noopener" target="_blank">CC BY 4.0</a></p>' + ''.join(f'<p class="not" translate="no" lang="{k}"' + (' dir="rtl"' if k == 'ar' else '') + f'>{html.escape(v)}</p>' for k, v in sorted(NOT11.items(), key=lambda x: x[0] != l))
    ds = {"@type": "Dataset", "name": t['baslik'], "description": t['desc'] + ' ' + t['lede'], "url": f"https://verotrip.com/{l}/{SLUG}/", "license": LIS, "isAccessibleForFree": True, "dateModified": kont,
          "creator": {"@type": "Organization", "name": "VeroTrip", "url": "https://verotrip.com/"}, "variableMeasured": ALAN,
          "distribution": [{"@type": "DataDownload", "encodingFormat": m, "contentUrl": U + a} for a, m in (('visa-requirements.csv', 'text/csv'), ('visa-requirements.json', 'application/json'))]}
    sayfa(R, l, SLUG, {**t, 'tip': 'WebPage'}, g, [ds])
sitemap(R, SLUG)
print('açık veri', len(sat), 'satır', pas, 'pasaport', hed, 'hedef', b1 // 1024, 'KB')
