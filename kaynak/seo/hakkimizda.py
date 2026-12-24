#!/usr/bin/env python3
"""/<11 dil>/hakkimizda/: kim olduğumuz, bilgiyi nereden aldığımız, nasıl güncel tuttuğumuz, nasıl para kazandığımız
(SEO güven sayfası, 17.12.2026; Google 9.12 güncellemesi sonrası E-E-A-T). Kalıp: aynı dildeki /kunye/ sayfası (baş, kabuk, altbilgi).
TR ve EN buradadır, öbür 9 dil kaynak/araclar/ceviri/<dil>.json içinden gelir. Metindeki her iddia sitenin bugünkü işleyişine dayanır; ortak/işleyiş değişirse burayı güncelle.
Kullanım: python3 kaynak/seo/hakkimizda.py <depo>  (sitemap'e de ekler; dizin.js TUR listesinde 'hakkimizda' olmalı)"""
import html, json, os, re, sys, datetime
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'araclar'))
from ortak import tum, D11, bicimle
R = sys.argv[1] if len(sys.argv) > 1 else '.'
BUGUN = datetime.date.today().isoformat()
T = {
'tr': dict(baslik="Hakkımızda: kimiz, bilgiyi nereden alıyoruz", title="Hakkımızda: kimiz, bilgiyi nereden alıyoruz | VeroTrip",
  desc="VeroTrip'i kim yapıyor, vize ve gezi bilgisini hangi resmî kaynaklardan alıyor, nasıl güncel tutuyor ve nasıl para kazanıyor.",
  ana="Ana sayfa", bolumler=[
  ("Biz kimiz", ["VeroTrip (verotrip.com), İstanbul'da Tuna Coşkun'un yürüttüğü bağımsız bir seyahat rehberidir. Hiçbir devlet kurumu, büyükelçilik, konsolosluk ya da vize aracı kurumuyla bağlantımız yoktur; vize başvurusu almayız, randevu satmayız.",
    'İletişim: <a href="mailto:iletisim@verotrip.com">iletisim@verotrip.com</a> · adres ve diğer bilgiler <a href="/tr/kunye/">Künye</a> sayfasında.']),
  ("Bilgiyi nereden alıyoruz", ["Vize ve giriş kuralları resmî kaynaklardan gelir: ülkelerin dışişleri ve göç idaresi sayfaları, Avrupa Birliği mevzuatı (EUR-Lex), büyükelçilik sayfaları. Gezilecek yerler, ulaşım ve fiyatlar için ülkelerin resmî turizm kurumlarını, ulaşım işletmecilerini ve müze/işletme sayfalarını kullanırız.",
    "Rehberdeki her bilginin yanında kaynağının bağlantısı ve son kontrol tarihi durur. Resmî kaynağını bulamadığımız bilgiyi yayımlamayız ya da açıkça \"doğrulanacak\" diye işaretleriz. Başka sitelerin puanlarını, yorumlarını ve fotoğraflarını kopyalamayız; fotoğraflar açık lisanslıdır ve sahibi yazılır."]),
  ("Nasıl güncel tutuyoruz", ["Kullandığımız resmî kaynak sayfaları her gün otomatik olarak okunur; içeriği değişen sayfa işaretlenir ve bilgi yeniden kontrol edilir. Bağlantılar düzenli olarak taranır.",
    "Fiyat içeren bilgi 180 gün, diğer bilgiler 365 gün yeniden kontrol edilmezse sayfada bilginin eski olabileceğini belirten bir not çıkar. Hata görürseniz her sayfadaki \"Hata mı gördünüz?\" düğmesiyle ya da e-postayla bildirin; düzeltmeyi kaynağıyla yaparız."]),
  ("Nasıl para kazanıyoruz", ["Site ücretsizdir; üyelik ve ödeme duvarı yoktur. Bazı konaklama, tur, araç kiralama ve ulaşım bağlantılarında (ör. Booking.com, GetYourGuide, Viator, DiscoverCars, Omio) bu bağlantıdan yapılan rezervasyon için ortaktan komisyon alabiliriz. Bu bağlantılar her zaman \"Reklam\" diye işaretlidir.",
    "Vize ve giriş bilgisinin yanında reklam bağlantısı olmaz. Ortaklar yazdığımız bilgiyi, sıralamayı ya da vize sonucunu değiştiremez; para karşılığı içerik yayımlamayız."]),
  ("Açık veri", ['Ülke rehberi verimiz <a href="https://creativecommons.org/licenses/by/4.0/deed.tr" rel="noopener">CC BY 4.0</a> lisansıyla açıktır; kaynak göstererek kullanabilirsiniz. Çerezler ve kişisel veriler için <a href="/tr/gizlilik/">Gizlilik</a> sayfasına bakın.'])]),
'en': dict(baslik="About us: who we are and where our information comes from", title="About VeroTrip: Who We Are and Where Our Information Comes From",
  desc="Who runs VeroTrip, which official sources our visa and travel information comes from, how we keep it up to date and how we make money.",
  ana="Home", bolumler=[
  ("Who we are", ["VeroTrip (verotrip.com) is an independent travel guide run by Tuna Coşkun in İstanbul. We are not affiliated with any government, embassy, consulate or visa agency; we do not accept visa applications or sell appointments.",
    'Contact: <a href="mailto:iletisim@verotrip.com">iletisim@verotrip.com</a> · address and other details on the <a href="/en/kunye/">imprint</a> page.']),
  ("Where our information comes from", ["Visa and entry rules come from official sources: foreign ministry and immigration authority pages, European Union law (EUR-Lex) and embassy pages. For sights, transport and prices we use national tourism boards, transport operators and the venues' own pages.",
    "Every fact in a guide shows a link to its source and the date we last checked it. If we cannot find an official source, we do not publish the fact or we clearly mark it as unverified. We do not copy ratings, reviews or photos from other sites; photos are openly licensed and credited."]),
  ("How we keep it up to date", ["The official source pages we use are read automatically every day; a page whose content changed is flagged and the fact is checked again. Links are scanned regularly.",
    "If a price has not been re-checked for 180 days, or any other fact for 365 days, the page shows a note that it may be out of date. If you spot a mistake, use the \"Spotted a mistake?\" button on every page or email us; we correct it with a source."]),
  ("How we make money", ["The site is free, with no account and no paywall. On some hotel, tour, car rental and transport links (for example Booking.com, GetYourGuide, Viator, DiscoverCars, Omio) we may earn a commission from the partner if you book through the link. These links are always labelled \"Ad\".",
    "There are no ad links next to visa and entry information. Partners cannot change what we write, the order of results or a visa answer, and we do not publish paid content."]),
  ("Open data", ['Our country guide data is open under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>; you may reuse it with attribution. For cookies and personal data see <a href="/en/gizlilik/">Privacy</a>.'])])}
T = tum(T)
def yap(l):
    t = T[l]; s = open(f'{R}/{l}/kunye/index.html', encoding='utf-8').read()
    eT = re.search(r'<title>([^<]*)</title>', s).group(1); eD = re.search(r'<meta name="description" content="([^"]*)"', s).group(1)
    s = s.replace(eT, html.escape(t['title'])).replace(eD, html.escape(t['desc']))
    # hreflang: kunye'nin satırları silinip bu sayfanınkiler yazılır
    s = re.sub(r'<link rel="alternate" hreflang="[a-zA-Z-]+" href="https://verotrip\.com/[a-z]{2}/kunye/">\n', '', s)
    s = s.replace(f'verotrip.com/{l}/kunye/"', f'verotrip.com/{l}/hakkimizda/"')  # yalnız sayfanın kendi adresi; alttaki künye bağlantısı kalır
    s = s.replace(f'<link rel="canonical" href="https://verotrip.com/{l}/hakkimizda/">', f'<link rel="canonical" href="https://verotrip.com/{l}/hakkimizda/">\n' + ''.join(f'<link rel="alternate" hreflang="{x}" href="https://verotrip.com/{x}/hakkimizda/">\n' for x in D11) + '<link rel="alternate" hreflang="x-default" href="https://verotrip.com/en/hakkimizda/">')
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": t['ana'], "item": f"https://verotrip.com/{l}/"}, {"@type": "ListItem", "position": 2, "name": t['baslik'], "item": f"https://verotrip.com/{l}/hakkimizda/"}]},
        {"@type": "AboutPage", "@id": f"https://verotrip.com/{l}/hakkimizda/", "url": f"https://verotrip.com/{l}/hakkimizda/", "name": t['baslik'], "description": t['desc'], "inLanguage": l, "dateModified": BUGUN,
         "about": {"@type": "Organization", "name": "VeroTrip", "url": "https://verotrip.com/", "email": "iletisim@verotrip.com", "founder": {"@type": "Person", "name": "Tuna Coşkun"}}}]}
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False, separators=(',', ':')) + '</script>', s, count=1, flags=re.S)
    s = re.sub(r'window\.VT_PAGE=\{[^<]*\};', lambda m: 'window.VT_PAGE=' + json.dumps({"path": f"/{l}/hakkimizda/", "key": "__yok", "title": t['title']}, ensure_ascii=False) + ';', s, count=1)
    govde = f'<article class="seo"><nav class="seo-yol" aria-label="breadcrumb"><a href="/{l}/">{t["ana"]}</a></nav><h1>{html.escape(t["baslik"])}</h1>' + ''.join(
        f'<h2>{html.escape(h)}</h2>' + ''.join(f'<p>{p}</p>' for p in ps) for h, ps in t['bolumler']) + '</article>'
    s = re.sub(r'(<div class="wrap" id="seoblok">)<article class="seo">.*?</article>', lambda m: m.group(1) + govde, s, count=1, flags=re.S)
    os.makedirs(f'{R}/{l}/hakkimizda', exist_ok=True); open(f'{R}/{l}/hakkimizda/index.html', 'w', encoding='utf-8').write(bicimle(l, s))
for l in T: yap(l)
sm = open(f'{R}/sitemap.xml', encoding='utf-8').read()
alt = ''.join(f'<xhtml:link rel="alternate" hreflang="{x}" href="https://verotrip.com/{x}/hakkimizda/"/>' for x in D11)
sm = re.sub(r'<url><loc>https://verotrip\.com/[a-z]{2}/hakkimizda/</loc>.*?</url>\n', '', sm)
yeni = ''.join(f'<url><loc>https://verotrip.com/{l}/hakkimizda/</loc><lastmod>{BUGUN}</lastmod>{alt}</url>\n' for l in D11)
sm = sm.replace('<url><loc>https://verotrip.com/tr/kunye/</loc>', yeni + '<url><loc>https://verotrip.com/tr/kunye/</loc>', 1)
open(f'{R}/sitemap.xml', 'w', encoding='utf-8').write(sm)
print('11 dil hakkimizda + sitemap')
