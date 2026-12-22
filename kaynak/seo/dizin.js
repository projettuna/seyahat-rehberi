// Google dizini için yayın adımı (14.12.2026, "Google'daki düşüşü geri kazan").
// Neden: 8-9 Aralık Google spam güncellemesinden sonra gösterimler ~%99 düştü. Google'a giden HTML'de içerik yoktu
// (<main id="view"> boş, yalnız ~75 kelime kabuk, yabancı dilde bile Türkçe kabuk metni) ve site haritasında
// 2.211 "vize-giris" + rehbersiz ülke kabuğu gibi birbirine benzeyen ince sayfalar vardı.
// Bu betik yalnız yayın paketini değiştirir (depoya yazılmaz; yayin.yml'de PDF'lerden sonra çalışır):
//  1) İnce sayfalar: noindex,follow + site haritasından çıkar. Ziyaretçi için sayfa aynen durur.
//     - /<dil>/vize-giris/… (hepsi)
//     - /<dil>/ulke-xx/ : veri/ulke-rehber/XX.json olmayan (rehbersiz) ülkeler, TR ve EN hariç
//     Rehber eklenen ülke otomatik olarak dizine geri girer.
//     17.12.2026 (Tuna onayı, "ince sayfaları ayıkla"): TR ve EN DIŞINDAKİ 9 dilde yalnız gerçekten çevrilmiş sayfa
//     türleri (CEVRILI) dizine girer. Ülke/şehir rehberi gövdesi yalnız tr/en yazılı (9 dilde İngilizce metin),
//     sihirbaz sayfaları 11 dilde aynı kalıp → noindex. Yeni üretilen sayfa türü de TUR listesine elle eklenmedikçe
//     noindex olur (yeni kalıp sayfa çoğaltma durur). Dizinden çıkan sayfalara giden hreflang bağlantıları
//     site haritasından ve sayfa başlarından silinir.
//  2) Ön çizim: site haritasında kalan ve <main id="view"> boş olan sayfalar tarayıcıda açılır; çizilen içerik,
//     menü, altbilgi ve atla bağlantısı HTML'e yazılır. vt.js açılışta view.innerHTML'i baştan yazdığı için
//     ziyaretçi aynı sayfayı görür; Google ise içeriği JavaScript beklemeden okur.
// Kullanım: node kaynak/seo/dizin.js <kök> [taban-url]   (taban verilmezse yalnız 1. adım)
//           DIZIN_DIL=tr,en ile ön çizim dillere sınırlanır; DIZIN_PAR eşzamanlı sekme sayısı (varsayılan 6).
'use strict';
const fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || '.'), BASE = process.argv[3] || '', SITE = 'https://verotrip.com';
const rehber = new Set(fs.readdirSync(path.join(R, 'veri/ulke-rehber')).filter(f => /^[A-Z]{2}\.json$/.test(f)).map(f => f.slice(0, 2).toLowerCase()));
// Rehbersiz ülke sayfası TR ve EN'de dizinde kalır (Google gösterimi bu sayfalardan geliyor, ör. en/ulke-gt "guatemala visa requirements").
// Dizine girebilen sayfa türleri (adresin dilden sonraki ilk parçası; ulke-xx → ulke, sihirbaz-xx → sihirbaz).
// YENİ TÜR EKLEMEDEN ÖNCE: gerçek, sayfaya özgü içerik mi? 11 dilde aynı kalıbı çoğaltan tür eklenmez (8-9.12 spam güncellemesi).
const TUR = new Set(['', 'pasaport', 'ucus', 'hazirlik', 'fiyat', 'uyarilar', 'etias-eta', 'dogrulayici', 'basvuru', 'vize', 'vize-yesil',
  'konsolosluk', 'konsolosluk-turkiyede', 'seyahatim', 'tavsiye', 'saglik', 'saglik-asi', 'kontrol', 'esim', 'hava', 'hava-grev', 'pratik',
  'etkinlik', 'dil', 'cerez', 'gizlilik', 'kosullar', 'kunye', 'hakkimizda', 'schengen-90-180', 'visa-free-map', 'trip-budget', 'world-events', 'travel-tools', 'airport-to-city', 'sehirler', 'rehberler', 'ulkeler', 'havalimani', 'ne-degisti',
  'greek-islands-visa-on-arrival', 'griechische-inseln-visum-bei-ankunft', 'ulke', 'sihirbaz']);
// tr/en'de dizinde kalan ama 9 dilde çevirisi olmayan türler (gövde yalnız tr/en ya da 11 dilde aynı kalıp).
const YALNIZ_TR_EN = new Set(['ulke', 'sihirbaz']);
const tur = p => { const m = p.match(/^\/[a-z]{2}\/([^/]*)/); return m ? m[1].replace(/^(ulke|sihirbaz|basvuru)-[a-z]{2}$/, '$1') : null; };
const ince = p => {
  const m = p.match(/^\/([a-z]{2})\//); if (!m) return false;
  const l = m[1], t = tur(p), trEn = /^(tr|en)$/.test(l);
  if (!TUR.has(t)) return true;
  if (!trEn && YALNIZ_TR_EN.has(t)) return true;
  const u = p.match(/^\/[a-z]{2}\/ulke-([a-z]{2})\/$/);
  return !!(u && !trEn && !rehber.has(u[1]));
};
const dosya = p => path.join(R, p.slice(1), 'index.html');

// ---- 1. ince sayfalar ----
let smPath = path.join(R, 'sitemap.xml'), sm = fs.readFileSync(smPath, 'utf8'), cik = 0, ni = 0;
sm = sm.replace(/<url><loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>.*?<\/url>\n?/g, (u, p) => ince(p) ? (cik++, '') : u);
const altSil = h => h.replace(/<(?:xhtml:)?link rel="alternate" hreflang="[^"]+" href="https:\/\/verotrip\.com(\/[^"]*)"\/?>\n?/g, (a, p) => ince(p) ? '' : a);
sm = altSil(sm);
fs.writeFileSync(smPath, sm);
const gez = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? gez(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []);
for (const l of fs.readdirSync(R).filter(d => /^[a-z]{2}$/.test(d) && fs.statSync(path.join(R, d)).isDirectory())) {
  for (const f of gez(path.join(R, l))) {
    const p = '/' + path.relative(R, path.dirname(f)).split(path.sep).join('/') + '/';
    let h = fs.readFileSync(f, 'utf8');
    const h0 = h; h = altSil(h);
    if (!ince(p) || /<meta name="robots"/.test(h)) { if (h !== h0) fs.writeFileSync(f, h); continue; }
    h = h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex,follow">');
    h = h.replace(/<script type="application\/ld\+json">.*?<\/script>\n?/, '');
    fs.writeFileSync(f, h); ni++;
  }
}
const kalan = [...sm.matchAll(/<loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>/g)].map(m => m[1]);
console.log('Dizin: ' + ni + ' ince sayfa noindex, site haritasından ' + cik + ' adres çıktı, ' + kalan.length + ' adres kaldı');
const llms = path.join(R, 'llms.txt');
if (fs.existsSync(llms)) fs.writeFileSync(llms, fs.readFileSync(llms, 'utf8').replace(/all \d+ pages/, 'all ' + kalan.length + ' pages'));
if (!BASE) process.exit(0);

// ---- 2. ön çizim ----
const diller = (process.env.DIZIN_DIL || '').split(',').filter(Boolean);
const is = kalan.filter(p => p !== '/' && fs.existsSync(dosya(p)) && (!diller.length || diller.includes(p.split('/')[1])))
  .filter(p => /<main id="view" tabindex="-1"><\/main>/.test(fs.readFileSync(dosya(p), 'utf8')));
const pw = require('playwright');
(async () => {
  const b = await pw.chromium.launch(), t0 = Date.now(); let ok = 0, bos = [];
  const ctx = await b.newContext({serviceWorkers: 'block', viewport: {width: 1280, height: 900}});
  await ctx.route('**/*', r => { const u = r.request().url(); return u.startsWith(BASE) && !/\.(jpe?g|png|webp|woff2?)(\?|$)/.test(u) ? r.fallback() : r.abort(); });
  const kuyruk = is.slice();
  const isci = async () => {
    const pg = await ctx.newPage();
    for (let p; (p = kuyruk.shift());) {
      try {
        await pg.goto(BASE + p, {waitUntil: 'load', timeout: 30000});
        await pg.waitForFunction(() => { const v = document.getElementById('view'); return v && v.innerText.trim().length > 40; }, null, {timeout: 8000}).catch(() => {});
        const x = await pg.evaluate(() => {
          const v = document.getElementById('view'), g = id => { const e = document.getElementById(id); return e ? e.innerHTML : ''; };
          v.querySelectorAll('script').forEach(s => s.remove());
          return {view: v.innerHTML, kelime: v.innerText.split(/\s+/).filter(Boolean).length, menu: g('menu'), footnav: g('footnav'), footbrand: g('footbrand'),
            foot: g('foot'), skip: (document.getElementById('skip') || {}).textContent || '', bsl: g('bsl')};
        });
        if (x.kelime < 30) { bos.push(p); continue; }
        let h = fs.readFileSync(dosya(p), 'utf8');
        const koy = (re, s) => { h = h.replace(re, (m, a, c) => a + s.replace(/\$/g, '$$$$') + c); };
        koy(/(<main id="view" tabindex="-1">)(<\/main>)/, x.view);
        koy(/(<nav class="hnav" aria-label="[^"]*" id="menu">)(<\/nav>)/, x.menu);
        koy(/(<nav id="footnav" aria-label="VeroTrip">)(<\/nav>)/, x.footnav);
        koy(/(<div class="fb" id="footbrand">)(<\/div>)/, x.footbrand);
        koy(/(<small class="bsl" id="bsl">)(<\/small>)/, x.bsl);
        if (x.foot) koy(/(<footer id="foot">)[^<]*(<\/footer>)/, x.foot);
        if (x.skip) koy(/(<a class="skip" href="#view" id="skip">)[^<]*(<\/a>)/, x.skip);
        fs.writeFileSync(dosya(p), h); ok++;
      } catch (e) { bos.push(p + ' (' + e.message.split('\n')[0] + ')'); }
    }
    await pg.close();
  };
  await Promise.all(Array.from({length: +process.env.DIZIN_PAR || 6}, isci));
  await b.close();
  console.log('Ön çizim: ' + ok + '/' + is.length + ' sayfa, ' + Math.round((Date.now() - t0) / 1000) + ' sn' + (bos.length ? '; çizilemeyen ' + bos.length + ': ' + bos.slice(0, 10).join(', ') : ''));
})().catch(e => { console.error(e); process.exit(1); });
