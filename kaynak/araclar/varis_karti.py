#!/usr/bin/env python3
"""/<11 dil>/digital-arrival-cards/: ücretsiz dijital varış kartlarının resmî adresleri (AR-GE 22.12.2026, trafik fikri 3).
Veri varis-karti.json; şartlar FCDO seyahat sayfalarından (Open Government Licence v3.0) ve ülkelerin kendi sayfalarından.
"Ücretsiz" yalnız kaynakta yazıyorsa gösterilir. Aynı kaydı veri/ulke-rehber/<ISO>.json içine "varis" olarak 11 dilde yazar:
ülke sayfasındaki "Giriş ve vize", tarih özeti ve cep rehberi oradan okur (kaynak/test/varis-test.js denetler). Kullanım: python3 kaynak/araclar/varis_karti.py <depo>"""
import html, json, os, sys
B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
from ortak import sayfa, sitemap, CSS, faq_ld, sss_html, tum, cev, yerel, sirala, LOC, D9
R = sys.argv[1] if len(sys.argv) > 1 else '.'; SLUG = 'digital-arrival-cards'; e = html.escape
D = json.load(open(f'{B}/varis-karti.json', encoding='utf-8')); K = D['k']
AD = {'TH': ('Tayland', 'Thailand'), 'MY': ('Malezya', 'Malaysia'), 'SG': ('Singapur', 'Singapore'), 'PH': ('Filipinler', 'Philippines'), 'ID': ('Endonezya', 'Indonesia'),
      'KR': ('Güney Kore', 'South Korea'), 'JP': ('Japonya', 'Japan'), 'TW': ('Tayvan', 'Taiwan'), 'CN': ('Çin', 'China'), 'IN': ('Hindistan', 'India'), 'KH': ('Kamboçya', 'Cambodia'),
      'LA': ('Laos', 'Laos'), 'VN': ('Vietnam', 'Vietnam'), 'BN': ('Brunei', 'Brunei'), 'MV': ('Maldivler', 'Maldives'), 'BD': ('Bangladeş', 'Bangladesh'), 'NZ': ('Yeni Zelanda', 'New Zealand'),
      'ZA': ('Güney Afrika', 'South Africa'), 'MU': ('Mauritius', 'Mauritius'), 'DO': ('Dominik Cumhuriyeti', 'Dominican Republic'), 'JM': ('Jamaika', 'Jamaica'), 'CW': ('Curaçao', 'Curaçao'),
      'AW': ('Aruba', 'Aruba'), 'LC': ('Saint Lucia', 'Saint Lucia'), 'KN': ('Saint Kitts ve Nevis', 'Saint Kitts and Nevis'), 'GT': ('Guatemala', 'Guatemala'), 'HN': ('Honduras', 'Honduras'), 'BZ': ('Belize', 'Belize'),
      'BB': ('Barbados', 'Barbados'), 'TT': ('Trinidad ve Tobago', 'Trinidad and Tobago'), 'SR': ('Surinam', 'Suriname'), 'PG': ('Papua Yeni Gine', 'Papua New Guinea'),
      'NG': ('Nijerya', 'Nigeria'), 'GH': ('Gana', 'Ghana'), 'TZ': ('Tanzanya', 'Tanzania'), 'CV': ('Yeşil Burun Adaları', 'Cape Verde')}
n, u = len(K), sum(x[4] == 'u' for x in K)
T = {
'tr': dict(title='Dijital Varış Kartı İsteyen Ülkeler ve Resmî Adresleri | VeroTrip', baslik='Dijital varış kartı: resmî adresler', ana='Ana sayfa',
  desc='Tayland TDAC, Malezya MDAC, Singapur SGAC ve toplam {n} ülkenin varış formu: resmî adresi, ne zaman doldurulur, ücretli mi? Sahte sitelere para vermeyin.',
  lede='Birçok ülke girişten önce internette bir form doldurmanızı istiyor. Aşağıda {n} ülkenin resmî adresi var. {u} tanesinin ücretsiz olduğu kaynağında açıkça yazıyor.',
  uyari='<b>Bu formlar vize değildir.</b> Arama sonuçlarındaki bazı siteler ücretsiz form için para ister. Adresi tarayıcıya kendiniz yazın.',
  ara='Ülke ara', yok='Bu ülke listemizde yok. Form istemediği anlamına gelmez, ülkenin resmî sayfasına bakın.', z='Zorunlu', i='İsteğe bağlı ya da kâğıdı da var', uc='Ücretsiz', par='Ücretli', bil='Ücret bilgisi kaynakta yazmıyor', git='Resmî formu aç', kay='Kaynak', ulke='Ülke sayfası',
  fc='Birleşik Krallık seyahat sayfası (GOV.UK)', ucr='Ülkenin resmî açıklaması', hab='Göçmenlik açıklamasının haberi', kont='Son kontrol: 24 Aralık 2026. Kurallar pasaporta, giriş kapısına ve yolculuğun türüne göre değişebilir. GOV.UK bilgileri Open Government Licence v3.0 ile kullanıldı.', sb='Sık sorulanlar',
  sss=[('Varış kartı vize yerine geçer mi?', 'Hayır. Vize gerekiyorsa ayrıca almanız gerekir. Pasaportunuza göre kuralı <a href="/tr/pasaport/">vize sayfamızda</a> görebilirsiniz.'),
       ('Açtığım sitenin resmî olduğunu nasıl anlarım?', 'Alan adının sonuna bakın. Tayland\'da .go.th, Singapur\'da .gov.sg, Tayvan\'da .gov.tw gibi devlet uzantıları olur. Emin değilseniz <a href="/tr/dogrulayici/">Bu site resmi mi?</a> aracını kullanın.'),
       ('Sahte siteye para ödedim, ne yapmalıyım?', 'Kartınızı veren bankayı hemen arayın ve işleme itiraz edin. Formu resmî sitede yeniden doldurun. Sahte siteye pasaport bilgisi verdiyseniz ülkenin göçmenlik birimine de bildirin.')]),
'en': dict(title='Digital Arrival Cards by Country: Official Links | VeroTrip', baslik='Digital arrival cards: the official links', ana='Home',
  desc='Thailand TDAC, Malaysia MDAC, Singapore SGAC and {n} countries in total: the official address, when to fill it in and whether it is free. Do not pay fake sites.',
  lede='Many countries ask you to fill in an online form before you arrive. Here are the official addresses for {n} countries. For {u} of them, the source clearly says the form is free.',
  uyari='<b>These forms are not visas.</b> Some sites in search results charge for a free form. Type the address into your browser yourself.',
  ara='Search a country', yok='This country is not on our list. That does not mean it asks for no form; check the country\'s official site.', z='Required', i='Optional, or paper also accepted', uc='Free', par='Fee applies', bil='Source does not mention a fee', git='Open the official form', kay='Source', ulke='Country page',
  fc='UK travel advice (GOV.UK)', ucr='Official notice', hab='News report of the immigration notice', kont='Last checked: 24 December 2026. Rules can differ by passport, point of entry and type of trip. GOV.UK information is used under the Open Government Licence v3.0.', sb='Common questions',
  sss=[('Does an arrival card replace a visa?', 'No. If you need a visa, you must get it separately. See the rule for your passport on our <a href="/en/pasaport/">visa page</a>.'),
       ('How do I know a site is official?', 'Look at the end of the domain name. Governments use endings such as .go.th in Thailand, .gov.sg in Singapore and .gov.tw in Taiwan. If you are not sure, use our <a href="/en/dogrulayici/">Is this site official?</a> tool.'),
       ('I paid a fake site. What now?', 'Call your card issuer straight away and dispute the payment. Fill in the form again on the official site. If you gave a fake site your passport details, tell the country\'s immigration office too.')])}
T = {l: {**t, **{k: t[k].replace('{n}', str(n)).replace('{u}', str(u)) for k in ('desc', 'lede')}} for l, t in tum(T).items()}
YER = yerel(set(AD), [])[0]
ULKE = lambda c, l: AD[c][l == 'en'] if l not in D9 else YER[l][c]
def kaynaklar(x):
    # Sıra: ülkenin kendi açıklaması, sonra GOV.UK (Çin sayfasında kart geçmez)
    url, fc, kay = x[2], x[5], x[6]
    return ([kay] if kay and kay.rstrip('/') != url.rstrip('/') else []) + ([f'https://www.gov.uk/foreign-travel-advice/{fc}/entry-requirements'] if x[0] != 'CN' else [])
def rehbere_yaz():
    for f in sorted(os.listdir(f'{R}/veri/ulke-rehber')):
        c = f[:-5]
        if len(c) != 2 or not f.endswith('.json'): continue
        p = f'{R}/veri/ulke-rehber/{f}'; ham = open(p, encoding='utf-8').read(); d = json.loads(ham)
        x = next((x for x in K if x[0] == c), None); eski = d.pop('varis', None)
        if x:
            o = x[9] if len(x) > 9 else {}; dil = lambda tr, en: {'tr': tr, 'en': en, **{l: cev(l, en) for l in D9}}
            d['varis'] = {'ad': x[1], 'url': x[2], 'durum': x[3], **({'ucret': x[4]} if x[4] != '?' else {}), 'metin': dil(x[7], x[8]),
                          **({'gec': {'son': o['gec']['son'], 'metin': dil(o['gec']['tr'], o['gec']['en'])}} if 'gec' in o else {}),
                          **{k: o[k] for k in ('y', 'm', 'md', 'kn') if k in o}, 'kaynak': kaynaklar(x), 'kontrol': D['kontrol']}
        if d.get('varis') != eski: open(p, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ('\n' if ham.endswith('\n') else ''))
rehbere_yaz()
STIL = '''<style>.vk{border-top:1px solid var(--line,rgba(127,127,127,.25));padding:14px 0}.arac .vk h2{margin:0;padding:0;border:0;font-size:20px}.vk p{margin:6px 0}.vk[hidden]{display:none}
.vk-e span{display:inline-block;font-size:13px;border-radius:999px;padding:2px 10px;margin:0 0 4px;margin-inline-end:6px;border:1px solid var(--line,rgba(127,127,127,.35))}.vk-e .iyi{border-color:var(--ok,#17803d);color:var(--ok,#17803d)}.vk-a{overflow-wrap:anywhere;font-size:14px}</style>'''
JS = '''<script>(function(){var q=document.getElementById("vk-ara"),y=document.getElementById("vk-yok"),k=[].slice.call(document.querySelectorAll(".vk"));function d(s){return s.toLocaleLowerCase(__L__).normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/ı/g,"i")}
[].forEach.call(document.querySelectorAll("[data-son]"),function(p){if(new Date().toISOString().slice(0,10)>p.getAttribute("data-son"))p.hidden=true});
q.addEventListener("input",function(){var a=d(q.value.trim()),n=0;k.forEach(function(e){var g=!a||d(e.getAttribute("data-a")).indexOf(a)>=0;e.hidden=!g;if(g)n++});y.hidden=n>0})})();</script>'''
for l, t in T.items():
    li = 0 if l == 'tr' else 1
    if l in D9: K = sirala(l, K, lambda x: ULKE(x[0], l))
    else: K = sorted(K, key=lambda x: AD[x[0]][li].translate(str.maketrans('ÇŞĞÜÖİçşğüöı', 'CSGUOIcsguoi')))
    g = CSS + STIL + f'<p class="seo-lede">{t["lede"]}</p><div class="arac-kutu"><p>{t["uyari"]}</p></div><label for="vk-ara">{t["ara"]}</label><input id="vk-ara" type="search" autocomplete="off">'
    g += f'<p id="vk-yok" hidden>{t["yok"]}</p>'
    for x in K:
        c, ad, url, d, uc, fc, kay, *me = x[:9]; gec = (x[9] if len(x) > 9 else {}).get('gec')
        ks = [(a, t['fc'] if 'www.gov.uk/' in a else t['hab'] if 'businesstoday.in' in a else t['ucr']) for a in kaynaklar(x)]
        sf = f' · <a href="/{l}/ulke-{c.lower()}/">{t["ulke"]}</a>' if os.path.exists(f'{R}/{l}/ulke-{c.lower()}/index.html') else ''
        kayn = (f'{t["kay"]}: ' + ' · '.join(f'<a href="{e(a)}" target="_blank" rel="noopener">{b}</a>' for a, b in ks)) if ks else ''
        gecici = f'<p data-son="{gec["son"]}">{e(gec["tr"] if l == "tr" else cev(l, gec["en"]))}</p>' if gec else ''
        g += (f'<section class="vk" data-a="{e(" ".join([*([ULKE(c, l)] if l in D9 else []), *AD[c], ad]))}"><h2>{ULKE(c, l)}</h2><p>{e(ad)}</p><p class="vk-e"><span>{t[d]}</span><span{" class=iyi" if uc == "u" else ""}>{t[{"u": "uc", "p": "par"}.get(uc, "bil")]}</span></p>'
              f'<p>{e(me[li] if l not in D9 else cev(l, me[1]))}</p>{gecici}<p class="vk-a"><a href="{e(url)}" target="_blank" rel="noopener"><b>{t["git"]}</b></a> <code>{e(url.split("/")[2])}</code></p><p class="not">{kayn}{sf}</p></section>')
    g += f'<p class="not">{t["kont"]}</p>' + sss_html(t['sb'], t['sss']) + JS.replace('__L__', json.dumps(LOC[l]))
    sayfa(R, l, SLUG, {**t, 'tip': 'WebPage'}, g, [faq_ld(t['sss'])])
sitemap(R, SLUG); print(SLUG, n, 'ülke', u, 'ücretsiz')
