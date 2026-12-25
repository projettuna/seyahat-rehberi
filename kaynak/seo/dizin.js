// Google dizini için yayın adımı (14.12.2026, "Google'daki düşüşü geri kazan").
// Neden: 8-9 Aralık Google spam güncellemesinden sonra gösterimler ~%99 düştü. Google'a giden HTML'de içerik yoktu
// (<main id="view"> boş, yalnız ~75 kelime kabuk, yabancı dilde bile Türkçe kabuk metni) ve site haritasında
// 2.211 "vize-giris" + rehbersiz ülke kabuğu gibi birbirine benzeyen ince sayfalar vardı.
// Bu betik yalnız yayın paketini değiştirir (depoya yazılmaz; yayin.yml'de PDF'lerden sonra çalışır):
//  1) İnce sayfalar: noindex,follow + site haritasından çıkar. Ziyaretçi için sayfa aynen durur.
//     - /<dil>/vize-giris/… (hepsi)
//     - /<dil>/ulke-xx/ : veri/ulke-rehber/XX.json olmayan (rehbersiz) ülkeler, bütün dillerde
//       (22.12.2026 ölçümü: bu kalıpta sayfanın kendi metni 0-23 kelime)
//     Rehber eklenen ülke otomatik olarak dizine geri girer.
//     17.12.2026 (Tuna onayı, "ince sayfaları ayıkla"): TR ve EN DIŞINDAKİ 9 dilde yalnız gerçekten çevrilmiş sayfa
//     türleri (CEVRILI) dizine girer. Ülke/şehir rehberi gövdesi yalnız tr/en yazılı (9 dilde İngilizce metin),
//     sihirbaz sayfaları 11 dilde aynı kalıp → noindex. Yeni üretilen sayfa türü de TUR listesine elle eklenmedikçe
//     noindex olur (yeni kalıp sayfa çoğaltma durur). Dizinden çıkan sayfalara giden hreflang bağlantıları
//     site haritasından ve sayfa başlarından silinir.
//     23.12.2026: 9 dilde rehber gövdesi çevrildi. dizin-dil.json "acik" listesine yazılan dilin (ya da ülkenin) rehberleri dizine girer; dil dil açılır.
//  2) Ön çizim: site haritasında kalan ve <main id="view"> boş olan sayfalar tarayıcıda açılır; çizilen içerik,
//     menü, altbilgi ve atla bağlantısı HTML'e yazılır. vt.js açılışta view.innerHTML'i baştan yazdığı için
//     ziyaretçi aynı sayfayı görür; Google ise içeriği JavaScript beklemeden okur.
//     22.12.2026: araç (modül) sayfaları da: çerçevenin (iframe) görünen metni sadeleştirilip #modhost'a yazılır (.modon);
//     vt.js çerçeve yüklenince bunu kaldırır, ziyaretçi aynı içeriği çerçevede görür. Yalnız statik metni olan sayfalarda
//     (künye, araçlar…) içerik zaten HTML'de; orada menü, altbilgi ve arama/dil etiketleri sayfanın dilinde yazılır.
//     /tr/vize/<ülke>/ sayfalarına ortak vize tablosu YAZILMAZ (200 sayfada aynı metin olurdu; kendi metinleri HTML'de).
//     Kök sayfa (/) İngilizce çizilir (başlığı da İngilizce). Baskı kapağı (.pcover) ve yerel saat HTML'e yazılmaz.
//  3) Site haritasında lastmod gerçek güne çekilir (kayıtların çoğu 29.11'de kalmıştı): ülke/şehir sayfasında ülke verisindeki
//     (veri/ulke-rehber/XX.json) en yeni kontrol günü; ayrıca HTML içeriği değişen her sayfa için en az ICERIK günü.
//  4) Dizine alma ölçütü (22.12.2026, Tuna "dizine alma ölçütü"): ülke ve şehir rehberleri çizildikten sonra ölçülür. Sayfanın kendi
//     metni = aynı dildeki en çok 2 rehber sayfasında geçen 5 kelimelik dizilerin kapladığı kelime sayısı; özel ad ve rakamlar
//     maskelenir, yani kalıp cümlede yalnız ülke adını değiştirmek "kendi metni" sayılmaz. TR ve EN ortalaması OLCUT'un altındaysa
//     sayfa ziyaretçiye açık kalır ama noindex olur ve haritadan çıkar; metni zenginleşince sonraki yayında kendiliğinden döner.
//     Çizilemeyen sayfa ölçülmez: noindex olmaz, haritada kalır; yayın özetinde uyarı olarak yazılır (24.12.2026).
//     22.12 ölçümü (EN): rehbersiz ülke kalıbı 0-23, rehberli ülke ortanca 301, şehir ortanca 1.281 kelime. Sayılar yayın özetinde.
//     24.12.2026: aynı ölçü kalıp sayfalara da uygulanır (KALIP: /tr/vize/<ülke>, basvuru-xx, sihirbaz-xx; canlıda ortanca 6, 9 ve 11-27 kelime).
//     Aynı soruyu ülke rehberi zaten cevaplıyor; bu sayfalar ziyaretçiye açık kalır, dizinde rehber durur.
//  5) sitemap-eski.xml (24.12.2026, geçici): eskiden haritada olup artık dizine girmeyen ya da yönlenen adresler (eski-adres.txt), değiştikleri günle.
//     Neden: Search Console'da dizindeki 1.000 örnek sayfanın 958'i 14.12 düzeltmesinden ÖNCE okunmuştu; Google noindex'i ancak sayfayı yeniden okuyunca
//     görür. Google'ın (J. Mueller) önerdiği yol: kaldırılan adresleri birkaç ay ayrı bir haritada göster. ESKI_SON gününden sonra yazılmaz.
// Kullanım: node kaynak/seo/dizin.js <kök> [taban-url]   (taban verilmezse yalnız 1. adım)
//           DIZIN_DIL=tr,en ile ön çizim dillere sınırlanır; DIZIN_PAR eşzamanlı sekme sayısı (varsayılan 6).
'use strict';
const fs = require('fs'), path = require('path');
// Çizilmemiş sayfa: #view boştur ya da içinde yalnız kaynak/yayin/hizli.js'in baştan yazdığı kapak fotoğrafı vardır (.onkap).
const BOS = /(<main id="view" tabindex="-1">)(?:<section class="chero has-ph onkap"(?:(?!<\/section>)[\s\S])*<\/section>)?(<\/main>)/;
const R = path.resolve(process.argv[2] || '.'), BASE = process.argv[3] || '', SITE = 'https://verotrip.com';
const rehber = new Set(fs.readdirSync(path.join(R, 'veri/ulke-rehber')).filter(f => /^[A-Z]{2}\.json$/.test(f)).map(f => f.slice(0, 2).toLowerCase()));
// Dizine girebilen sayfa türleri (adresin dilden sonraki ilk parçası; ulke-xx → ulke, sihirbaz-xx → sihirbaz).
// YENİ TÜR EKLEMEDEN ÖNCE: gerçek, sayfaya özgü içerik mi? 11 dilde aynı kalıbı çoğaltan tür eklenmez (8-9.12 spam güncellemesi).
const TUR = new Set(['', 'pasaport', 'ucus', 'hazirlik', 'fiyat', 'uyarilar', 'etias-eta', 'dogrulayici', 'basvuru', 'vize', 'vize-yesil',
  'konsolosluk', 'konsolosluk-turkiyede', 'seyahatim', 'tavsiye', 'saglik', 'saglik-asi', 'kontrol', 'esim', 'hava', 'hava-grev', 'pratik',
  'etkinlik', 'dil', 'cerez', 'gizlilik', 'kosullar', 'kunye', 'hakkimizda', 'schengen-90-180', 'visa-free-map', 'travel-map', 'road-trip', 'visa-free-together', 'open-visa-data', 'digital-arrival-cards', 'passport-validity', 'schengen-visa-refusal-rates', 'daily-country', 'trip-budget', 'world-events', 'travel-tools', 'airport-to-city', 'guides', 'europe-vignettes', 'city-pass-calculator', 'sehirler', 'rehberler', 'ulkeler', 'havalimani', 'ne-degisti',
  'greek-islands-visa-on-arrival', 'griechische-inseln-visum-bei-ankunft', 'ulke', 'sihirbaz']);
// tr/en'de dizinde kalan ama 9 dilde çevirisi olmayan türler (gövde yalnız tr/en ya da 11 dilde aynı kalıp).
// 22.12.2026: vize-yesil (Türk yeşil/gri/siyah pasaportu), basvuru ve dogrulayici (Türkiye'den Schengen başvurusu) yalnız Türkiye'de
// oturanlar içindir; 9 dilde arama karşılığı yok.
const YALNIZ_TR_EN = new Set(['ulke', 'sihirbaz', 'vize-yesil', 'basvuru', 'dogrulayici', 'guides']);
// 23.12.2026: 9 dile çevrilen araçlar ve Hakkımızda: dil dizin-dil.json'da bütünüyle açılınca ("de": "*") rehberleriyle birlikte dizine girer.
const DILLE_ACILAN = new Set(['schengen-90-180', 'visa-free-map', 'travel-map', 'road-trip', 'visa-free-together', 'digital-arrival-cards', 'schengen-visa-refusal-rates', 'daily-country',
  'trip-budget', 'world-events', 'airport-to-city', 'europe-vignettes', 'city-pass-calculator', 'travel-tools', 'open-visa-data', 'hakkimizda']);
// Yalnız Türkiye'den çıkanlara ya da Türkiye'deki yerlere göre hazırlanan araçlar (24.12.2026, denetim O5): başka dilden gelen ziyaretçi "sizin için
// geçerli olmayabilir" perdesiyle karşılaşıyordu. Sayfa açık kalır, yalnız Türkçesi dizindedir. sihirbaz-xx hariç: orada her pasaportun vize durumu var.
const YALNIZ_TR = new Set(['sihirbaz', 'konsolosluk', 'kontrol', 'basvuru', 'havalimani', 'dogrulayici', 'etkinlik']);
const tur = p => { const m = p.match(/^\/[a-z]{2}\/([^/]*)/); return m ? m[1].replace(/^(ulke|sihirbaz|basvuru)-[a-z]{2}$/, '$1') : null; };
const OLCUT = {ulke: 145, sehir: 210};  // kendi metni en az bu kadar kelime (TR+EN ortalaması); şehir eşiği 23.12'de 350'den indi, çünkü gizli baskı kopyası (.pg) artık yazılmıyor ve metin iki kez sayılmıyor (elenen sayfa sayısı aynı: ~145)
const KALIP = /^\/([a-z]{2})(\/(?:vize\/(?!yunan-adalari-)[^/]+|basvuru-[a-z]{2}|sihirbaz-[a-z]{2})\/)$/;  // eşiği OLCUT.ulke; Yunan adaları kapıda vize sayfası kalıp değil
const kapali = new Set();               // ölçütü geçmeyen rehber sayfaları (4. adım doldurur)
// 9 dilin rehberleri (23.12.2026): çevrildi, ama dizin-dil.json "acik" listesine yazılmayan dil ya da ülke noindex kalır (liste boş = hepsi kapalı).
// Neden kademeli: 8.12.2026 spam güncellemesi; ayrıntı /mnt/project-files/seo/9-dil-acilis.md. Deneme: DIZIN_ACIK=de,nl
const acikDil = {...JSON.parse(fs.readFileSync(path.join(__dirname, 'dizin-dil.json'), 'utf8')).acik};
(process.env.DIZIN_ACIK || '').split(',').filter(Boolean).forEach(l => acikDil[l] = '*');
const cevrilen = {};
const dilAcik = (l, iso) => { const a = acikDil[l]; if (!a || a !== '*' && !a.includes(iso)) return false;
  return (cevrilen[l] ??= new Set(JSON.parse(fs.readFileSync(path.join(R, 'veri/ulke-rehber/ceviri', l, 'index.json'), 'utf8')).ulkeler)).has(iso); };
const ince = p => {
  if (kapali.has(p)) return true;
  const m = p.match(/^\/([a-z]{2})\//); if (!m) return false;
  const l = m[1], t = tur(p), trEn = /^(tr|en)$/.test(l);
  if (!TUR.has(t)) return true;
  if (l !== 'tr' && YALNIZ_TR.has(t) && !/\/sihirbaz-/.test(p)) return true;
  const ui = (p.match(/^\/[a-z]{2}\/ulke-([a-z]{2})\//) || [])[1];
  if (!trEn && YALNIZ_TR_EN.has(t) && !(t === 'ulke' && dilAcik(l, ui.toUpperCase()))) return true;
  if (!trEn && DILLE_ACILAN.has(t) && acikDil[l] !== '*') return true;
  const u = p.match(/^\/[a-z]{2}\/ulke-([a-z]{2})\/$/);
  return !!(u && !rehber.has(u[1]));
};
const cokAyni = p => /^\/tr\/vize\/[^/]+\/$/.test(p);
const dosya = p => path.join(R, p.slice(1), 'index.html');

// ---- 1. ince sayfalar ----
let smPath = path.join(R, 'sitemap.xml'), sm = fs.readFileSync(smPath, 'utf8'), cik = 0, ni = 0;
// Açık dillerin şehir sayfaları yayında üretilir (ceviri.js sayfa): site haritasına eklenir, dil eşleri (hreflang) bütün dillerde karşılıklı yazılır.
if (Object.keys(acikDil).length) {
  const DILLER = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'];
  sm = sm.replace(/<url><loc>https:\/\/verotrip\.com\/en(\/ulke-([a-z]{2})\/[a-z0-9-]+\/)<\/loc><lastmod>([^<]*)<\/lastmod>.*?<\/url>\n?/g, (_, y, iso, g) => {
    const d = DILLER.filter(l => fs.existsSync(dosya('/' + l + y)) && !ince('/' + l + y)), es = [...d.map(l => [l, l]), ['x-default', 'en']];
    for (const l of d) { const f = dosya('/' + l + y); let h = fs.readFileSync(f, 'utf8').replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?/g, '');
      h = h.replace(/(<link rel="canonical" href="[^"]*">\n?)/, (m) => m.trimEnd() + '\n' + es.map(([k, x]) => '<link rel="alternate" hreflang="' + k + '" href="' + SITE + '/' + x + y + '">\n').join('')); fs.writeFileSync(f, h); }
    return d.map(l => '<url><loc>' + SITE + '/' + l + y + '</loc><lastmod>' + g + '</lastmod>' + d.map(x => '<xhtml:link rel="alternate" hreflang="' + x + '" href="' + SITE + '/' + x + y + '"/>').join('') + '</url>\n').join('');
  });
  sm = sm.replace(/<url><loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>.*?<\/url>\n?/g, (() => { const v = new Set(); return (u, p) => v.has(p) ? '' : (v.add(p), u); })());
}
sm = sm.replace(/<url><loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>.*?<\/url>\n?/g, (u, p) => ince(p) ? (cik++, '') : u);
const ICERIK = '2026-12-22';  // ön çizim kapsamı/kalıbı ziyaretçinin gördüğü metni toptan değiştirince bu günü güncelle; küçük düzeltmede dokunma
const veriGun = {};
const gunU = iso => veriGun[iso] ??= (() => { const f = path.join(R, 'veri/ulke-rehber', iso.toUpperCase() + '.json'), bugun = new Date().toISOString().slice(0, 10);
  if (!fs.existsSync(f)) return '';
  return [...fs.readFileSync(f, 'utf8').matchAll(/"kontrol"\s*:\s*"(?:(\d{4}-\d\d-\d\d)|(\d\d)\.(\d\d)\.(\d{4}))"/g)].map(m => m[1] || m[4] + '-' + m[3] + '-' + m[2]).filter(g => g <= bugun).sort().pop() || ''; })();
sm = sm.replace(/<loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc><lastmod>([^<]*)<\/lastmod>/g, (a, p, g) => {
  const u = p.match(/^\/[a-z]{2}\/ulke-([a-z]{2})\//), f = path.join(R, p.slice(1), 'index.html');
  const cizilir = fs.existsSync(f) && BOS.test(fs.readFileSync(f, 'utf8')) && !/__yok/.test(fs.readFileSync(f, 'utf8'));
  return a.replace('<lastmod>' + g, '<lastmod>' + [g, u ? gunU(u[1]) : '', cizilir ? ICERIK : ''].sort().pop());
});
const altSil = h => h.replace(/<(?:xhtml:)?link rel="alternate" hreflang="[^"]+" href="https:\/\/verotrip\.com(\/[^"]*)"\/?>\n?/g, (a, p) => ince(p) ? '' : a);
sm = altSil(sm);
fs.writeFileSync(smPath, sm);
const noindex = h => h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">')
  .replace(/<script type="application\/ld\+json">.*?<\/script>\n?/, '');
const gez = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? gez(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []);
for (const l of fs.readdirSync(R).filter(d => /^[a-z]{2}$/.test(d) && fs.statSync(path.join(R, d)).isDirectory())) {
  for (const f of gez(path.join(R, l))) {
    const p = '/' + path.relative(R, path.dirname(f)).split(path.sep).join('/') + '/';
    let h = fs.readFileSync(f, 'utf8');
    const h0 = h; h = altSil(h);
    if (!ince(p) || /<meta name="robots"/.test(h) || h.includes('http-equiv="refresh"')) {  // yönlendirmeye noindex konmaz: Google hedefi değil etiketi okurdu
      if (h !== h0) fs.writeFileSync(f, h); continue; }
    fs.writeFileSync(f, noindex(h)); ni++;
  }
}
const kalan = [...sm.matchAll(/<loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>/g)].map(m => m[1]);
console.log('Dizin: ' + ni + ' ince sayfa noindex, site haritasından ' + cik + ' adres çıktı, ' + kalan.length + ' adres kaldı');
// ---- 1b. başlık ve açıklama boyu ----  Google'da kesilen metin: 75 birimi aşan başlıkta sayım listesi düşer ("Nassau … Travel Guide (2026)"), 185'i aşan açıklama cümle ya da
// sözcük sonunda biter (Çince/Japonca harf 2 birim). Kaynak metin değişmez; app'in sekme başlığı (VT_PAGE.title) da aynı kalsın diye birlikte yazılır.
{
  const en = t => [...t].reduce((a, c) => a + (c.codePointAt(0) > 0x2e80 ? 2 : 1), 0), kac = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const coz = t => t.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const kis = t => { let k = '', w = 0; for (const c of t) { w += en(c); if (w > 180) break; k += c; }
    const c = k.match(/^[\s\S]*[.;。；؛](?=\s|$|[^\d\s])/); if (c && en(c[0]) > 90) return c[0].replace(/[;；؛]$/, /[;]$/.test(c[0]) || /؛$/.test(c[0]) ? '.' : '。');
    return (/[\u3040-\u9fff]$/.test(k) ? k : k.replace(/\s+\S*$/, '')).replace(/[,،、:;(\s]+$/, '') + '…'; };
  let nb = 0, na = 0;
  for (const p of kalan) { const f = dosya(p); if (!fs.existsSync(f)) continue; let h = fs.readFileSync(f, 'utf8'); const h0 = h;
    const bt = coz((h.match(/<title>([^<]*)<\/title>/) || [])[1] || ''), m = en(bt) > 75 && (bt.match(/^(.{12,}?)\s?[:：] .+( \(\d{4}\))$/) || bt.match(/^(.+) \| VeroTrip()$/));
    if (m) { const y = m[1] + m[2]; h = h.replace(/<title>[^<]*<\/title>/, () => '<title>' + kac(y) + '</title>').replace(/(<meta property="og:title" content=")[^"]*"/, (_, x) => x + kac(y) + '"')
      .replace(/(window\.VT_PAGE=\{[^\n]*?"title":\s*)"(?:[^"\\]|\\.)*"/, (_, x) => x + JSON.stringify(y).replace(/</g, '\\u003c')); nb++; }
    const ac = coz((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    if (en(ac) > 185) { const y = kac(kis(ac)); h = h.replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, (_, x) => x + y + '"'); na++; }
    if (h !== h0) fs.writeFileSync(f, h); }
  console.log('Uzun metin: ' + nb + ' başlık, ' + na + ' açıklama kısaltıldı');
}
// ---- 5. sitemap-eski.xml ----
const ESKI_SON = '2027-04-30';
const eskiHarita = () => {
  if (new Date().toISOString().slice(0, 10) > ESKI_SON) return;
  const acik = new Set([...sm.matchAll(/<loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>/g)].map(m => m[1])), u = [];
  for (const p of fs.readFileSync(path.join(__dirname, 'eski-adres.txt'), 'utf8').split('\n').filter(Boolean)) {
    if (acik.has(p) || !fs.existsSync(dosya(p))) continue;
    const h = fs.readFileSync(dosya(p), 'utf8'), yon = h.includes('http-equiv="refresh"');
    if (!yon && !/<meta name="robots"[^>]*noindex/.test(h)) continue;
    // noindex'in konduğu gün: vize-giris 14.12 (#306), 9 dilin rehber ve sihirbazı 17.12 (#336), 9 dilin öbürleri 22.12 (#370); kalıplar ve yönlendirmeler 24.12
    const t = tur(p), g = yon || /^\/(tr|en)\//.test(p) && t !== 'vize-giris' ? '2026-12-24' : t === 'vize-giris' ? '2026-12-14' : /^(ulke|sihirbaz)$/.test(t) ? '2026-12-17' : '2026-12-22';
    u.push('<url><loc>' + SITE + p + '</loc><lastmod>' + g + '</lastmod></url>');
  }
  fs.writeFileSync(path.join(R, 'sitemap-eski.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + u.join('\n') + '\n</urlset>\n');
  console.log('Eski adres haritası: ' + u.length + ' adres (sitemap-eski.xml, ' + ESKI_SON + ' gününe kadar)');
};
if (!BASE) { eskiHarita(); process.exit(0); }

// ---- 2. ön çizim ----
const diller = (process.env.DIZIN_DIL || '').split(',').filter(Boolean);
const is = kalan.filter(p => fs.existsSync(dosya(p)) && (!diller.length || diller.includes(p.split('/')[1] || 'en')))
  .filter(p => BOS.test(fs.readFileSync(dosya(p), 'utf8')));
// ---- 3. dizine alma ölçütü ----
const olc = () => {
  if (diller.length && !(diller.includes('tr') && diller.includes('en'))) return;
  const puan = {}, say = {ulke: 0, sehir: 0, kalip: 0};
  const cizili = p => !BOS.test(fs.readFileSync(dosya(p), 'utf8'));  // çizilemeyen sayfada yalnız kapak durur (hizli.js); ölçülürse haksız yere noindex olur
  for (const l of ['tr', 'en']) {
    const gecis = new Map(), sayfa = kalan.map(p => p.match(/^\/([a-z]{2})(\/ulke-([a-z]{2})\/(?:[^/]+\/)?)$/) || p.match(KALIP)).filter(m => m && m[1] === l && (KALIP.test(m[0]) || rehber.has(m[3]) && cizili(m[0]))).map(m => {
      const h = fs.readFileSync(dosya(m[0]), 'utf8'), i = h.indexOf('<main id="view"');
      const t = h.slice(i, h.indexOf(KALIP.test(m[0]) ? '<footer' : '</main>', i)).replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
      const w = (t.match(/[\p{L}\p{N}]+/gu) || []).map(x => /^\p{Lu}|\d/u.test(x) ? '#' : x);
      return {ad: m[2], w, dizi: w.slice(4).map((_, k) => w.slice(k, k + 5).join(' '))};
    });
    for (const s of sayfa) for (const d of new Set(s.dizi)) gecis.set(d, (gecis.get(d) || 0) + 1);
    for (const s of sayfa) {
      const c = new Uint8Array(s.w.length);
      s.dizi.forEach((d, k) => { if (gecis.get(d) <= 2 && d.split('#').length <= 3) c.fill(1, k, k + 5); });
      (puan[s.ad] ??= []).push(c.reduce((a, x) => a + x, 0));
    }
  }
  const zayif = Object.entries(puan).map(([ad, x]) => [ad, Math.round(x.reduce((a, b) => a + b, 0) / x.length)])
    .filter(([ad, x]) => { const t = KALIP.test('/tr' + ad) ? 'kalip' : /^\/ulke-..\/$/.test(ad) ? 'ulke' : 'sehir'; say[t]++; return x < (OLCUT[t] || OLCUT.ulke); }).sort((a, b) => a[1] - b[1]);
  // Yarıdan çoğu düşüyorsa sayfa kalıbı değişmiş ve ölçüm bozulmuş demektir: rehberleri topluca dizinden çıkarma, uyar.
  if (zayif.filter(([ad]) => !KALIP.test('/tr' + ad)).length * 2 > say.ulke + say.sehir) { console.log('::warning::Dizin ölçütü rehberlerin yarısından çoğunu eledi, uygulanmadı (dizin.js OLCUT)'); return; }
  for (const [ad] of zayif) for (const l of fs.readdirSync(R).filter(d => /^[a-z]{2}$/.test(d))) kapali.add('/' + l + ad);
  sm = altSil(sm.replace(/<url><loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>.*?<\/url>\n?/g, (u, p) => kapali.has(p) ? '' : u));
  fs.writeFileSync(smPath, sm);
  for (const [ad] of zayif) for (const l of fs.readdirSync(R).filter(d => /^[a-z]{2}$/.test(d))) {
    const f = dosya('/' + l + ad); if (!fs.existsSync(f)) continue;
    const h = altSil(fs.readFileSync(f, 'utf8'));
    fs.writeFileSync(f, /<meta name="robots"/.test(h) ? h : noindex(h));
  }
  console.log('Dizine alma ölçütü: ' + say.ulke + ' ülke ve ' + say.sehir + ' şehir rehberi, ' + say.kalip + ' kalıp sayfa ölçüldü, ' + zayif.length + ' tanesi kendi metni az olduğu için noindex' +
    (zayif.length ? ': ' + zayif.map(z => z.join(' ')).join(', ') : '') + ' (en az ülke ' + OLCUT.ulke + ', şehir ' + OLCUT.sehir + ' kelime)');
};

const pw = require('playwright');
// Sayfanın kendi sunucusundan istediği ve henüz okunup bitmemiş veri dosyalarını sayar (sayfa ve modül çerçevesi).
// 24.12.2026: "view içinde 40 harf var" ölçütü başlık ve tarih kutusuyla doluyor, rehber verisi gelmeden sayfa kaydediliyordu
// (canlıda 43 ülke sayfası yarım, 9 ülke noindex). Artık bütün veri okununca ve ülke/şehir rehberi yüklenince kaydedilir.
const veriSayaci = () => {
  const s = window.__veri = {acik: 0, son: 0, hata: 0};
  const izle = p => { s.acik++; const bitti = () => { s.acik--; s.son = performance.now(); }; p.then(bitti, () => { s.hata++; bitti(); }); return p; };
  const f = window.fetch, bizim = new WeakSet();
  window.fetch = function (u) {
    const p = f.apply(this, arguments); let kendi = false;
    try { kendi = new URL(u && u.url || u, document.baseURI).origin === (location.origin === 'null' || location.protocol === 'about:' ? parent.location.origin : location.origin); } catch (e) {}
    return kendi ? izle(p.then(r => { bizim.add(r); if (r.status >= 500) s.hata++; return r; })) : p;
  };
  for (const k of ['json', 'text']) { const e = Response.prototype[k]; Response.prototype[k] = function () { const p = e.call(this); return bizim.has(this) ? izle(p) : p; }; }
};
// Sayfa kaydedilmeye hazır mı? iso: rehberli ülke ya da şehir sayfasının ülkesi (vt.js'in URH'sinde verisi dolmuş olmalı).
const hazir = iso => {
  const c = document.body.classList, v = document.getElementById('view');
  if (c.contains('statik')) return true;
  const durgun = w => { const s = w.__veri; return !s || !s.acik && w.performance.now() - s.son > 100; };
  if (!durgun(window)) return false;
  if (c.contains('mod')) { const f = document.querySelector('#modhost iframe:not([hidden])'), d = f && f.contentDocument;
    return !!(d && d.body && d.readyState === 'complete' && durgun(f.contentWindow) && d.body.innerText.trim().length > 40); }
  if (iso && !(typeof URH === 'object' && URH[iso] && Object.keys(URH[iso]).length)) return false;
  return !!v && v.innerText.trim().length > 40;
};
// Tarayıcıda çalışır: çerçevedeki görünen içeriği düz başlık/paragraf/liste/tablo olarak döndürür (betik, form, simge ve kapalı açılır kutular yok).
const modulMetni = () => {
  const f = document.querySelector('#modhost iframe:not([hidden])'), d = f && f.contentDocument; if (!d || !d.body) return '';
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const TUT = {H1: 'h2', H2: 'h2', H3: 'h3', H4: 'h4', P: 'p', UL: 'ul', OL: 'ol', LI: 'li', TABLE: 'table', TR: 'tr', TD: 'td', TH: 'th', BLOCKQUOTE: 'blockquote', DL: 'dl', DT: 'dt', DD: 'dd', B: 'b', STRONG: 'b'};
  const AT = /^(SCRIPT|STYLE|TITLE|META|LINK|NOSCRIPT|SVG|IMG|SELECT|INPUT|TEXTAREA|LABEL|CANVAS|IFRAME|TEMPLATE|DATALIST)$/i;
  const yaz = n => {
    if (n.nodeType === 3) return esc(n.nodeValue.replace(/\s+/g, ' '));
    if (n.nodeType !== 1 || AT.test(n.tagName) || !n.checkVisibility() && getComputedStyle(n).display !== 'contents') return '';
    const ic = [...n.childNodes].map(yaz).join(''); if (!ic.trim()) return ic ? ' ' : '';
    if (n.tagName === 'A') { const h = n.getAttribute('href') || '', r = n.getAttribute('rel');
      return /^https?:\/\//.test(h) ? '<a href="' + esc(h) + '"' + (r ? ' rel="' + esc(r) + '"' : '') + '>' + ic + '</a>' : ic; }
    const t = TUT[n.tagName]; if (t) return '<' + t + '>' + ic + '</' + t + '>';
    return /^(inline|contents)$/.test(getComputedStyle(n).display) ? ic : '<div>' + ic + '</div>';
  };
  let h = [...d.body.childNodes].map(yaz).join('');
  for (let o; o !== h;) { o = h; h = h.replace(/<div>\s*(<div>(?:(?!<\/?div>)[\s\S])*<\/div>)\s*<\/div>/g, '$1'); }
  return h.replace(/ {2,}/g, ' ');
};
(async () => {
  const t0 = Date.now(), SONTUR = 2; let ok = 0, mod = 0, bos = [], tur0 = 0, ilkEksik = 0;
  // Tarayıcı 5–6 bin sayfadan sonra bellekten düşüyordu (23.12.2026): her TUR sayfada yenisi açılır; düşerse kalan sayfalar sonraki tarayıcıyla çizilir.
  const TURSAYI = 1200, tekrar = new Set();
  let kuyruk = [], ctx; const kalanlar = [];
  const isci = async () => {
    const pg = await ctx.newPage();
    for (let p; (p = kuyruk.shift());) {
      try {
        await pg.goto(BASE + p, {waitUntil: 'load', timeout: 30000});
        // Üç tür sayfa: vt.js'in çizdiği (view dolar), modül (body.mod, çerçeve), statik (body.statik, metni zaten HTML'de).
        const iso = ((p.match(/^\/[a-z]{2}\/ulke-([a-z]{2})\//) || [])[1] || '');
        const doldu = await pg.waitForFunction(hazir, rehber.has(iso) ? iso.toUpperCase() : '', {timeout: tur0 ? 30000 : 10000}).then(() => true, () => false);
        const hata = await pg.evaluate(() => { const f = document.querySelector('#modhost iframe:not([hidden])'); return [window, f && f.contentWindow].reduce((a, w) => a + (w && w.__veri ? w.__veri.hata : 0), 0); });
        // Yarım sayfa kaydedilmez, sonraki turda yeniden denenir. Son turda yalnız yan veri eksikse eldeki içerik yazılır.
        if (!doldu || hata && tur0 < SONTUR) { bos.push(p); continue; }
        if (await pg.evaluate(() => document.body.classList.contains('mod'))) await pg.waitForTimeout(150);
        const x = await pg.evaluate(() => {
          const v = document.getElementById('view'), g = id => { const e = document.getElementById(id); return e ? e.innerHTML : ''; }, c = document.body.classList;
          const y = id => { const e = document.getElementById(id); return e ? e.textContent : ''; }, al = id => { const e = document.getElementById(id); return e ? e.getAttribute('aria-label') || '' : ''; };
          // .pg = yalnız yazdırma/PDF için gizli kopya: ikinci <h1> ve aynı metnin tekrarı olmasın (sayfa açılınca vt.js yeniden kurar)
          v.querySelectorAll('script,.pcover,.pg').forEach(s => s.remove());
          v.querySelectorAll('select.ppyers option:not([value=""])').forEach(o => o.remove());  // 200 ülkelik liste her sayfaya yazılmaz; vt.js açılışta doldurur
          v.querySelectorAll('.ilk60 li').forEach(li => { const b = li.querySelector('b'); if (b && /^\d{1,2}[:.]\d{2}/.test(b.textContent.trim())) li.remove(); });
          return {tur: c.contains('statik') ? 'statik' : c.contains('mod') ? 'mod' : 'view', view: v.innerHTML, harf: v.innerText.replace(/\s+/g, '').length,
            menu: g('menu'), menuAd: al('menu'), footnav: g('footnav'), footbrand: g('footbrand'), foot: g('foot'), skip: y('skip'), bsl: g('bsl'), ara: y('hqlbl'), dil: y('langlbl'), hb: al('hburger')};
        });
        let m = '', mid = '';
        if (x.tur === 'mod' && !cokAyni(p)) {
          m = await pg.evaluate(modulMetni);
          if (m.replace(/<[^>]+>/g, '').replace(/\s+/g, '').length < (/^\/(zh|ja)\//.test(p) ? 60 : 150)) { bos.push(p); m = ''; }
          else mid = await pg.evaluate(() => Object.keys(frames).find(k => !frames[k].hidden) || '');
        }
        if (x.tur === 'view' && x.harf < (/^\/(zh|ja)\//.test(p) ? 50 : 120)) { bos.push(p); continue; }
        let h = fs.readFileSync(dosya(p), 'utf8');
        const koy = (re, s) => { if (s) h = h.replace(re, (m, a, c) => a + s + c); };
        koy(BOS, x.view);
        if (m) { h = h.replace(/<div class="wrap modwrap" id="modhost" hidden><\/div>/, () => '<div class="wrap modwrap" id="modhost"><div class="modon" data-m="' + mid + '">' + m + '</div></div>'); mod++; }
        koy(/(<nav class="hnav" aria-label=")[^"]*(" id="menu">)/, x.menuAd);
        koy(/(<nav class="hnav" aria-label="[^"]*" id="menu">)(<\/nav>)/, x.menu);
        koy(/(<label class="vh" for="hq" id="hqlbl">)[^<]*(<\/label>)/, x.ara);
        koy(/(<span class="vh" id="langlbl">)[^<]*(<\/span>)/, x.dil);
        koy(/(<button class="hburger" id="hburger"[^>]*aria-label=")[^"]*(")/, x.hb);
        koy(/(<nav id="footnav" aria-label="VeroTrip">)(<\/nav>)/, x.footnav);
        koy(/(<div class="fb" id="footbrand">)(<\/div>)/, x.footbrand);
        koy(/(<small class="bsl" id="bsl">)(<\/small>)/, x.bsl);
        koy(/(<footer id="foot">)[^<]*(<\/footer>)/, x.foot);
        koy(/(<a class="skip" href="#view" id="skip">)[^<]*(<\/a>)/, x.skip);
        // Araç/sihirbaz sayfalarında arama metninin (.seo) başlığı ikinci <h1> olmasın.
        if (x.tur === 'view' && /<h1/.test(x.view)) h = h.replace(/(<article class="seo">(?:(?!<\/article>)[\s\S])*?)<h1>([\s\S]*?)<\/h1>/, '$1<h2 class="sh1">$2</h2>');
        if (p === '/') h = h.replace(/<html lang="[a-z]+" dir="ltr">/, '<html lang="en" dir="ltr">');
        fs.writeFileSync(dosya(p), h); ok++;
      } catch (e) {
        if (/closed|crashed/i.test(e.message) && !tekrar.has(p)) { tekrar.add(p); kalanlar.push(p); return; }
        bos.push(p); console.log('  çizim hatası ' + p + ': ' + e.message.split('\n')[0]); }
    }
    await pg.close();
  };
  // tur0 = 0 ilk çizim; eksik kalan sayfalar iki tur daha, az sekmeyle ve uzun süreyle denenir.
  for (let tum = is.slice(); ;) {
    if (!tum.length && !kalanlar.length) {
      if (!tur0) ilkEksik = bos.length;
      if (!bos.length || tur0 === SONTUR) break;
      tur0++; tum = bos; bos = []; tekrar.clear();
    }
    kuyruk = [...kalanlar.splice(0), ...tum.splice(0, TURSAYI)];
    const b = await pw.chromium.launch();
    ctx = await b.newContext({serviceWorkers: 'block', viewport: {width: 1280, height: 900}, locale: 'en-US', timezoneId: 'UTC'});
    await ctx.addInitScript(veriSayaci);
    await ctx.route('**/*', r => { const u = r.request().url(); return u.startsWith(BASE) && !/\.(jpe?g|png|webp|woff2?)(\?|$)/.test(u) ? r.fallback() : r.abort(); });
    await Promise.all(Array.from({length: tur0 ? 2 : +process.env.DIZIN_PAR || 6}, () => isci().catch(() => {})));
    kalanlar.push(...kuyruk.filter(p => !tekrar.has(p) && tekrar.add(p)));
    await b.close().catch(() => {});
  }
  console.log('Ön çizim: ' + ok + '/' + is.length + ' sayfa (' + mod + ' modül metni), ' + Math.round((Date.now() - t0) / 1000) + ' sn' + (ilkEksik ? '; ilk turda eksik kalan ' + ilkEksik + ' sayfa yeniden denendi' : ''));
  if (bos.length) console.log('::warning::Ön çizim: ' + bos.length + ' sayfa üç denemede çizilemedi, haritada kalır ama HTML içeriği eksik: ' + bos.slice(0, 40).join(', '));
  // Onda birinden çoğu çizilemiyorsa sorun tek tek sayfalarda değildir: içeriksiz site yayınlanmaz, eskisi yayında kalır.
  if (bos.length * 10 > is.length) { console.log('::error::Ön çizim sayfaların onda birinden çoğunda başarısız, yayın durduruldu (dizin.js)'); process.exit(1); }
  olc();
  eskiHarita();
})().catch(e => { console.error(e); process.exit(1); });
