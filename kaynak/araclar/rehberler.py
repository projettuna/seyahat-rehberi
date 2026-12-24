#!/usr/bin/env python3
"""/<11 dil>/guides/: gezi türüne göre rehberler (22.12.2026 pilotu; Tuna "ar ge fikirlerini uygulayalım", adres SEO thread'iyle kararlaştırıldı).
Kural: her rehber elle yazılır, şehir sayfasının metnini tekrar etmez, tek bir gezi türünün sorusunu cevaplar ve her rakamın resmî kaynağı vardır.
Kalıp çoğaltma YOK: 31.12.2026 Search Console kontrolüne kadar yeni rehber eklenmez. 11 dilde; TR ve EN dışı Google'a kapalı (dizin.js YALNIZ_TR_EN).
Veri: kaynak/araclar/rehberler.json. Kullanım: python3 kaynak/araclar/rehberler.py <depo>. Fiyat değişince JSON'u ve "kontrol" tarihini güncelle."""
import html, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import sayfa, sitemap, faq_ld, sss_html, tum, cev, iki, REKLAM, D9, D11, CSS
R = sys.argv[1] if len(sys.argv) > 1 else '.'
D = json.load(open(f'{R}/kaynak/araclar/rehberler.json', encoding='utf-8'))
ORT = {o['id']: o for o in json.load(open(f'{R}/kaynak/rehber/ortaklar.json', encoding='utf-8'))['ortaklar'] if o['aktif']}
e = html.escape
T = {'tr': dict(ana='Ana sayfa', hub='Gezi türüne göre rehberler', oku='Rehberi aç', ucret='Kim ne öder?', plan='3 günlük plan', toplam='Toplam ne tutar?', bil='Gitmeden bil', kay='Kaynaklar',
                kon='Bütün fiyat ve saatler şu tarihte kontrol edildi:', sss='Sık sorulan sorular', kk='Kaynak', et='Reklam', ac='Bu bağlantılardan satın alırsanız komisyon kazanırız; ödediğiniz fiyat değişmez.',
                sehir='{s} şehir rehberi', dahaca='Şehrin tamamı için', diger='Diğer rehberler', otel='Otel fiyatlarını karşılaştır (Expedia)',
                htitle='Gezi Türüne Göre Şehir Rehberleri | VeroTrip', hdesc='Çocukla Roma, çift olarak Paris, az bütçeyle Londra: gezi türüne göre 3 günlük planlar, resmî bilet kuralları ve gerçek fiyatlar.',
                hgiris='Aynı şehir çocukla, sevgiliyle ya da az bütçeyle bambaşka gezilir. Bu rehberler tek bir gezi türünün sorularını cevaplar: kim ne öder, hangi gün ne yapılır, neyi önceden ayırtmak gerekir.'),
     'en': dict(ana='Home', hub='Guides by trip type', oku='Open the guide', gun='Day {n}: {b}', ucret='Who pays what?', plan='The 3-day plan', toplam='What does it add up to?', bil='Know before you go', kay='Sources',
                kon='All prices and hours were checked on', sss='Frequently asked questions', kk='Source', et=REKLAM['en'], ac='If you buy through these links we earn a commission; your price does not change.',
                sehir='{s} city guide', dahaca='For the whole city', diger='Other guides', otel='Compare hotel prices (Expedia)',
                htitle='City Guides by Trip Type: Family, Couple, Budget | VeroTrip', hdesc='Rome with kids, Paris for couples, London on a budget: 3-day plans by trip type, with official ticket rules and real prices.',
                hgiris='The same city is a different trip with children, with a partner or on a tight budget. Each guide answers the questions of one kind of trip: who pays what, what to do on which day and what to book ahead.')}
T = tum(T)
for l in D9:
    T[l]['et'] = REKLAM[l]
    for g in D['rehber']:
        for x in (g, g['gygad'], g['ucret']): x[l] = cev(l, x['en'])
CSS3 = """<style>
.gz table{width:100%;border-collapse:collapse;font-size:15px;margin:8px 0}
.gz th,.gz td{text-align:start;vertical-align:top;padding:8px 0;padding-inline-end:10px;border-bottom:1px solid var(--line,rgba(127,127,127,.25));overflow-wrap:break-word}
.gz td:last-child,.gz th:last-child{padding-inline-end:0}
.gz td{font-weight:400}.gz td:first-child{font-weight:600}.gz h3{margin:18px 0 4px}
.gz-r p{margin:6px 0}.gz-r a{display:inline-block;min-height:24px;font-weight:600}
</style>"""

def reklam(g, l):
    t = T[l]; q = g['gyg']; c = g['iso'].lower() + '-guide'
    x = [(f'https://www.getyourguide.com/s/?q={q.replace(" ", "%20")}&partner_id=JYHSFHC&utm_medium=online_publisher&cmp={c}', g['gygad'][l] + ' (GetYourGuide)'),
         (f'https://www.viator.com/searchResults/all?text={q.replace(" ", "+")}&pid=P00334896&mcid=42383&medium=link&campaign={c}', g['gygad'][l] + ' (Viator)')]
    if 'expedia' in ORT: x.append((f"https://expedia.com/affiliate/{g['expedia']}", t['otel']))  # şehrin Expedia kısa adresi (butce.py EXP ile aynı)
    return (f'<div class="arac-kutu gz-r"><span class="vt-ad-tag">{t["et"]}</span>' + ''.join(f'<p><a href="{e(u)}" target="_blank" rel="sponsored nofollow noopener">{e(a)} ↗</a></p>' for u, a in x)
            + f'<p class="not">{t["ac"]}</p></div>')

def tablo(tb, l):
    b, *s = tb[l]
    return '<table><thead><tr>' + ''.join(f'<th scope="col">{e(x)}</th>' for x in b) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{e(x)}</td>' for x in r) + '</tr>' for r in s) + '</tbody></table>'

for l in D11:
    t = T[l]; kon = '.'.join(reversed(D['kontrol'].split('-')))
    for g in D['rehber']:
        m = g[l]
        gv = CSS + CSS3 + '<div class="gz">' + ''.join(f'<p>{e(p)}</p>' for p in m['giris'])
        gv += f'<h2>{t["ucret"]}</h2>' + tablo(g['ucret'], l) + f'<h2>{t["plan"]}</h2>'
        for i, (b, ps) in enumerate(m['plan'], 1): gv += f'<h3>{i}. gün: {e(b)}</h3>' if l == 'tr' else f'<h3>{t["gun"].replace("{n}", str(i)).replace("{b}", e(b))}</h3>'; gv += ''.join(f'<p>{e(p)}</p>' for p in ps)
        gv += reklam(g, l) + f'<h2>{t["toplam"]}</h2>' + ''.join(f'<p>{e(p)}</p>' for p in m['toplam'])
        gv += f'<h2>{t["bil"]}</h2><ul>' + ''.join(f'<li>{e(p)}</li>' for p in m['bil']) + '</ul>' + sss_html(t['sss'], m['sss'], t['kk'])
        nk, ik = ('。', '：') if l in ('zh', 'ja') else ('. ', ' : ' if l == 'fr' else ': ')
        gv += f'<p>{t["dahaca"]}{ik}<a href="/{l}/{g["sehir"]}/">{e(t["sehir"].replace("{s}", m["sehirad"]))}</a>{nk}{t["diger"]}{ik}' + ' · '.join(f'<a href="/{l}/guides/{h["slug"]}/">{e(h[l]["baslik"])}</a>' for h in D['rehber'] if h is not g) + nk.strip() + '</p>'
        gv += f'<h2>{t["kay"]}</h2><ul class="not">' + ''.join(f'<li><a href="{e(u)}" rel="noopener" target="_blank">{e(a)}</a></li>' for a, u in g['kaynak']) + f'</ul><p class="not">{t["kon"]} {kon}.</p></div>'
        sayfa(R, l, 'guides/' + g['slug'], dict(title=m['title'], desc=m['desc'], baslik=m['baslik'], ana=t['ana'], tip='Article', ust=('guides', t['hub'])), gv, [faq_ld(m['sss'])])
    gv = CSS + f'<p>{e(t["hgiris"])}</p>' + ''.join(f'<div class="arac-kutu"><h2 style="margin-top:0;padding-top:0;border:0;font-size:clamp(16px,4.6vw,20px)"><a href="/{l}/guides/{g["slug"]}/">{e(g[l]["baslik"])}</a></h2><p>{e(g[l]["desc"])}</p><p><a href="/{l}/guides/{g["slug"]}/">{t["oku"]} →</a></p></div>' for g in D['rehber'])
    sayfa(R, l, 'guides', dict(title=t['htitle'], desc=t['hdesc'], baslik=t['hub'], ana=t['ana'], tip='CollectionPage'), gv, [{"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": f"https://verotrip.com/{l}/guides/{g['slug']}/", "name": g[l]['baslik']} for i, g in enumerate(D['rehber'])]}])
sitemap(R, 'guides')
for g in D['rehber']: sitemap(R, 'guides/' + g['slug'])
print('guides ok', len(D['rehber']))
