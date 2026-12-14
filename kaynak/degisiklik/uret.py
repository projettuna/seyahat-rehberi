#!/usr/bin/env python3
"""Ne değişti (/tr/ne-degisti/, /en/ne-degisti/) ve Instagram bağlantı sayfası (/ig/) üretici (14.12.2026).
Depo kökünde çalıştırın: python3 kaynak/degisiklik/uret.py
- Veri: kaynak/degisiklik/kayitlar.json (yalnız resmî kaynakla doğrulanmış kayıtlar), kaynak/degisiklik/ig.json (Instagram gönderileri).
- Kalıp: /<dil>/cerez/index.html (kabuk + çerez onayı + CSP); içerik JS'siz HTML olarak #seoblok içine yazılır.
- Ne değişti sayfaları sitemap.xml'e eklenir (tr/en hreflang); /ig/ noindex, sitemap'te yok.
uret.js tüm siteyi yeniden ürettiğinde bu betik ondan sonra yeniden çalıştırılmalı."""
import json, os, re, html, datetime
SITE = 'https://verotrip.com'
E = lambda s: html.escape(str(s), quote=True)
D = json.load(open('kaynak/degisiklik/kayitlar.json', encoding='utf-8'))
IG = json.load(open('kaynak/degisiklik/ig.json', encoding='utf-8'))
OZ = json.load(open('kaynak/rehber/ulkeler-ozet.json', encoding='utf-8'))['ulkeler']
EN_AD = {'BB': 'Barbados', 'ME': 'Montenegro', 'GB': 'United Kingdom', 'BG': 'Bulgaria', 'CY': 'Cyprus', 'RU': 'Russia'}
AY = {'tr': ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
      'en': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']}
def tarih(s, l):
    y, m, d = map(int, s.split('-'))
    return '%d %s %d' % (d, AY[l][m - 1], y)
def ulke_ad(iso, l):
    return (OZ.get(iso) or {}).get('ad', iso) if l == 'tr' else EN_AD.get(iso, iso)
T = {
 'tr': dict(title='Ne değişti? Vize, giriş kuralı ve ücret değişiklikleri | VeroTrip', h1='Ne değişti?',
            desc='Vize ve giriş kuralları, seyahat izni ücretleri, para birimi ve resmî uyarılardaki son değişiklikler: tarih, etkilenen pasaportlar ve resmî kaynak bağlantısıyla, en yeni üstte.',
            lede='Seyahatini etkileyen son kural değişiklikleri, en yeni üstte. Her kayıtta yürürlük tarihi, etkilenen pasaportlar ve resmî kaynak var; resmî kaynakla doğrulanmayan bilgi bu listeye girmez.',
            tur={'vize': 'Vize kuralı', 'ucret': 'Ücret', 'para': 'Para birimi', 'uyari': 'Resmî uyarı'}, yururluk='Tarih', etk='Etkilenen', kay='Resmî kaynak', rehber='{c} rehberi ve vize bilgisi',
            site_h='Sitede yeni eklenen uyarılar', site_p='Bunlar yeni kural değil; ülke sayfalarına yeni eklediğimiz, yolculuğu etkileyen önemli kurallar.', eklendi='Sitede', kontrol='Son kontrol', ana='Ana sayfa', etias='ETIAS ve UK ETA sayfası'),
 'en': dict(title="What's changed? Visa, entry rule and fee changes | VeroTrip", h1="What's changed?",
            desc='Recent changes to visa and entry rules, travel permit fees, currencies and official advisories: with date, affected passports and a link to the official source, newest first.',
            lede='Recent rule changes that affect your trip, newest first. Each entry gives the date, the passports affected and the official source; nothing goes on this list unless an official source confirms it.',
            tur={'vize': 'Visa rule', 'ucret': 'Fee', 'para': 'Currency', 'uyari': 'Official advisory'}, yururluk='Date', etk='Affected', kay='Official source', rehber='{c} guide and visa information',
            site_h='Newly added warnings on the site', site_p='These are not new rules; they are important rules we have just added to the country pages.', eklendi='Added', kontrol='Last checked', ana='Home', etias='ETIAS and UK ETA page'),
}
CSS = ('<style>.nd{border:1px solid var(--line,rgba(127,127,127,.25));border-radius:14px;padding:14px 16px;margin:14px 0}'
       '.nd h3{margin:4px 0 8px;font-size:18px;line-height:1.3}.nd-et{display:inline-block;font-size:13px;font-weight:600;padding:2px 10px;border-radius:999px;background:var(--accent-soft,rgba(11,92,173,.1));color:var(--accent,#0b5cad);margin-inline-end:8px}'
       '.nd-t{font-size:14px;color:var(--muted,#666)}.nd p{margin:6px 0}.nd ul{margin:4px 0 0;padding-inline-start:20px}.nd li{margin:2px 0}'
       '.ig{list-style:none;padding:0;margin:12px 0}.ig li{margin:10px 0}.ig a.ig-k{display:block;border:1px solid var(--line,rgba(127,127,127,.25));border-radius:14px;padding:14px 16px;text-decoration:none;color:inherit}'
       '.ig a.ig-k b{display:block;font-size:17px}.ig a.ig-k span{font-size:14px;color:var(--muted,#666)}.ig-tr{font-size:14px;margin:4px 4px 0}</style>')
def kayit(k, l, site=False):
    t = T[l]
    h = '<section class="nd" id="' + E(k['id']) + '">'
    h += '<p class="nd-t"><span class="nd-et">' + E(t['site_h'] if site else t['tur'][k['tur']]) + '</span>' + E(t['eklendi'] if site else t['yururluk']) + ': <time datetime="' + k['tarih'] + '">' + tarih(k['tarih'], l) + '</time></p>'
    h += '<h3>' + E(k['baslik'][l]) + '</h3><p>' + E(k['metin'][l]) + '</p>'
    h += '<p><b>' + E(t['etk']) + ':</b> ' + E(k['etkilenen'][l]) + '</p>'
    h += '<p><b>' + E(t['kay']) + ':</b></p><ul>' + ''.join('<li><a href="' + E(s['url']) + '" rel="noopener">' + E(s['ad']) + '</a></li>' for s in k['kaynaklar']) + '</ul>'
    ic = []
    if k.get('ulke') and os.path.exists('%s/ulke-%s/index.html' % (l, k['ulke'].lower())):
        ic.append('<a href="/%s/ulke-%s/">%s</a>' % (l, k['ulke'].lower(), E(t['rehber'].replace('{c}', ulke_ad(k['ulke'], l)))))
    for y in k.get('ic', []):
        if os.path.exists('%s/%s/index.html' % (l, y)): ic.append('<a href="/%s/%s/">%s</a>' % (l, y, E(t['etias'] if y == 'etias-eta' else y)))
    if ic: h += '<p>' + ' · '.join(ic) + '</p>'
    return h + '</section>'
def patch(src, path, lang, title, desc, body, alts=None, noindex=False, ld=None):
    s = src
    if lang != re.search(r'<html lang="(\w+)"', s).group(1): raise SystemExit('kalıp dili uyuşmuyor')
    s = re.sub(r'<title>.*?</title>', '<title>' + E(title) + '</title>', s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="' + E(desc) + '">', s, count=1)
    if noindex:
        s = re.sub(r'<link rel="canonical" href="[^"]*">\n?', '<meta name="robots" content="noindex,follow">\n', s, count=1)
        s = re.sub(r'(<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?)+', '', s, count=1)
        s = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', '', s, count=1, flags=re.S)
    else:
        s = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="' + SITE + path + '">', s, count=1)
        s = re.sub(r'(<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?)+', ''.join('<link rel="alternate" hreflang="%s" href="%s%s">\n' % (h, SITE, u) for h, u in alts), s, count=1)
        s = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>', s, count=1, flags=re.S)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="' + E(title) + '">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="' + E(desc) + '">', s, count=1)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="' + SITE + path + '">', s, count=1)
    s = re.sub(r'window\.VT_PAGE=\{.*?\};', lambda m: 'window.VT_PAGE=' + json.dumps({"path": path, "key": "__yok", "title": title}, ensure_ascii=False) + ';', s, count=1)
    s, n = re.subn(r'<div class="wrap" id="seoblok">.*?</article></div>', lambda m: '<div class="wrap" id="seoblok"><article class="seo">' + body + '</article></div>', s, count=1, flags=re.S)
    if n != 1: raise SystemExit('seoblok bulunamadı: ' + path)
    return s
def write(rel, s):
    os.makedirs(os.path.dirname(rel), exist_ok=True)
    open(rel, 'w', encoding='utf-8').write(s)

# 1) Ne değişti
kay = sorted(D['kayitlar'], key=lambda k: k['tarih'], reverse=True)
site = sorted(D['site'], key=lambda k: k['tarih'], reverse=True)
son = max([k['tarih'] for k in kay + site] + [D['son_kontrol']])
alts = [('tr', '/tr/ne-degisti/'), ('en', '/en/ne-degisti/'), ('x-default', '/en/ne-degisti/')]
for l in ('tr', 'en'):
    t, path = T[l], '/%s/ne-degisti/' % l
    body = CSS + '<nav class="seo-yol" aria-label="breadcrumb"><a href="/%s/">%s</a></nav><h1>%s</h1><p class="seo-lede">%s</p>' % (l, E(t['ana']), E(t['h1']), E(t['lede']))
    body += ''.join(kayit(k, l) for k in kay)
    if site: body += '<h2>' + E(t['site_h']) + '</h2><p>' + E(t['site_p']) + '</p>' + ''.join(kayit(k, l, True) for k in site)
    body += '<p class="seo-kaynak">' + E(t['kontrol']) + ': ' + tarih(D['son_kontrol'], l) + '</p>'
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": t['ana'], "item": SITE + '/' + l + '/'}, {"@type": "ListItem", "position": 2, "name": t['h1'], "item": SITE + path}]},
        {"@type": "WebPage", "@id": SITE + path, "url": SITE + path, "name": t['title'], "description": t['desc'], "inLanguage": l, "dateModified": son, "isPartOf": {"@id": SITE + "/#website"}}]}
    src = open('%s/cerez/index.html' % l, encoding='utf-8').read()
    write(path[1:] + 'index.html', patch(src, path, l, t['title'], t['desc'], body, alts=alts, ld=ld))

# 2) /ig/ (İngilizce önde, Türkçe bağlantı altta; noindex)
def utm(u, gid): return u + '?utm_source=instagram&utm_medium=social&utm_campaign=' + gid
li = []
for g in IG['gonderiler']:
    if not os.path.exists('en/%s/index.html' % g['yol']): raise SystemExit('sayfa yok: en/' + g['yol'])
    tr = '<p class="ig-tr"><a href="%s" lang="tr">Türkçe: %s</a></p>' % (E(utm('/tr/' + g['yol'], g['id'])), E(g['tr'])) if os.path.exists('tr/%s/index.html' % g['yol']) else ''
    li.append('<li data-t="%s"><a class="ig-k" href="%s"><b>%s</b><span>verotrip.com</span></a>%s</li>' % (g['tarih'], E(utm('/en/' + g['yol'], g['id'])), E(g['en']), tr))
nd = 'ig-ne-degisti'
li.append('<li><a class="ig-k" href="%s"><b>What\'s changed? Visa and entry rule changes</b><span>verotrip.com</span></a><p class="ig-tr"><a href="%s" lang="tr">Türkçe: Ne değişti? Vize ve giriş kuralı değişiklikleri</a></p></li>' % (E(utm('/en/ne-degisti/', nd)), E(utm('/tr/ne-degisti/', nd))))
li.append('<li><a class="ig-k" href="%s"><b>Country guides</b><span>verotrip.com</span></a><p class="ig-tr"><a href="%s" lang="tr">Türkçe: Ülke rehberleri</a></p></li>' % (E(utm('/en/ulkeler/', 'ig-ulkeler')), E(utm('/tr/ulkeler/', 'ig-ulkeler'))))
gizle = '<script>(function(){var d=new Date(),b=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);document.querySelectorAll(".ig li[data-t]").forEach(function(x){if(x.getAttribute("data-t")>b)x.remove()})})();</script>'
body = CSS + '<h1>VeroTrip on Instagram</h1><p class="seo-lede">The pages behind our latest posts, newest first. <span lang="tr">Son gönderilerimizin sayfaları, en yeni üstte.</span></p><ul class="ig">' + ''.join(li) + '</ul>' + gizle + '<p class="seo-kaynak"><a href="https://www.instagram.com/verotrip.official/" rel="noopener">@verotrip.official</a></p>'
src = open('en/cerez/index.html', encoding='utf-8').read()
write('ig/index.html', patch(src, '/ig/', 'en', 'VeroTrip on Instagram: latest posts', 'Links to the VeroTrip pages behind our latest Instagram posts.', body, noindex=True))

# 3) sitemap
sm = open('sitemap.xml', encoding='utf-8').read()
sm = re.sub(r'<url><loc>' + re.escape(SITE) + r'/(?:tr|en)/ne-degisti/</loc>.*?</url>\n?', '', sm, flags=re.S)
xl = ''.join('<xhtml:link rel="alternate" hreflang="%s" href="%s%s"/>' % (h, SITE, u) for h, u in alts if h != 'x-default')
ek = ''.join('<url><loc>%s/%s/ne-degisti/</loc><lastmod>%s</lastmod>%s</url>\n' % (SITE, l, son, xl) for l in ('tr', 'en'))
sm = sm.replace('</urlset>', ek + '</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write(sm)
print('ne-degisti:', len(kay), 'kural +', len(site), 'site kaydı; ig:', len(IG['gonderiler']), 'gönderi; sitemap + 2')
