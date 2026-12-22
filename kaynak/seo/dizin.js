// Google dizini için yayın adımı (14.12.2026, "Google'daki düşüşü geri kazan").
// Neden: 8-9 Aralık Google spam güncellemesinden sonra gösterimler ~%99 düştü. Google'a giden HTML'de içerik yoktu
// (<main id="view"> boş, yalnız ~75 kelime kabuk, yabancı dilde bile Türkçe kabuk metni) ve site haritasında
// 2.211 "vize-giris" + rehbersiz ülke kabuğu gibi birbirine benzeyen ince sayfalar vardı.
// Bu betik yalnız yayın paketini değiştirir (depoya yazılmaz; yayin.yml'de PDF'lerden sonra çalışır):
//  1) İnce sayfalar: noindex,follow + site haritasından çıkar. Ziyaretçi için sayfa aynen durur.
//     - /<dil>/vize-giris/… (hepsi)
//     - /<dil>/ulke-xx/ : veri/ulke-rehber/XX.json olmayan (rehbersiz) ülkeler; TR ve EN'de kalanUlke hariç
//     Rehber eklenen ülke otomatik olarak dizine geri girer.
//     17.12.2026 (Tuna onayı, "ince sayfaları ayıkla"): TR ve EN DIŞINDAKİ 9 dilde yalnız gerçekten çevrilmiş sayfa
//     türleri (CEVRILI) dizine girer. Ülke/şehir rehberi gövdesi yalnız tr/en yazılı (9 dilde İngilizce metin),
//     sihirbaz sayfaları 11 dilde aynı kalıp → noindex. Yeni üretilen sayfa türü de TUR listesine elle eklenmedikçe
//     noindex olur (yeni kalıp sayfa çoğaltma durur). Dizinden çıkan sayfalara giden hreflang bağlantıları
//     site haritasından ve sayfa başlarından silinir.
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
//     22.12 ölçümü (EN): rehbersiz ülke kalıbı 0-23, rehberli ülke ortanca 301, şehir ortanca 1.281 kelime. Sayılar yayın özetinde.
// Kullanım: node kaynak/seo/dizin.js <kök> [taban-url]   (taban verilmezse yalnız 1. adım)
//           DIZIN_DIL=tr,en ile ön çizim dillere sınırlanır; DIZIN_PAR eşzamanlı sekme sayısı (varsayılan 6).
'use strict';
const fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || '.'), BASE = process.argv[3] || '', SITE = 'https://verotrip.com';
const rehber = new Set(fs.readdirSync(path.join(R, 'veri/ulke-rehber')).filter(f => /^[A-Z]{2}\.json$/.test(f)).map(f => f.slice(0, 2).toLowerCase()));
// Rehbersiz ülke sayfası TR ve EN'de yalnız şu durumda dizinde kalır (22.12.2026; öncesinde hepsi kalıyordu, 129 ülke × 2 dil ~330 kelimelik kalıp):
//  - her pasaport için vize özeti olan hedefler (vt.js VOZ verisi, kaynak/seo/vize-ozet.py), ya da
//  - 30.11-8.12.2026'da Search Console'da en az 10 gösterim alan ülkeler (GOSTERIM). Rehberi yazılan ülke kendiliğinden döner.
const GOSTERIM = ['gt', 'gq', 'cv', 'fj', 'uy', 'am', 'az', 'sy', 'mg', 'mx', 'hk', 'by'];
const voz = (fs.readFileSync(path.join(R, 'app', fs.readdirSync(path.join(R, 'app')).find(f => /^vt\.[0-9a-f]+\.js$/.test(f))), 'utf8').match(/\/\*VOZ\*\/const VOZ = (\{.*?\});?\s*\/\*VOZ-SON/s) || [])[1];
if (!voz) throw new Error('vt.js içinde VOZ verisi bulunamadı');
const kalanUlke = new Set([...GOSTERIM, ...Object.keys(JSON.parse(voz).h).map(k => k.toLowerCase())]);
// Dizine girebilen sayfa türleri (adresin dilden sonraki ilk parçası; ulke-xx → ulke, sihirbaz-xx → sihirbaz).
// YENİ TÜR EKLEMEDEN ÖNCE: gerçek, sayfaya özgü içerik mi? 11 dilde aynı kalıbı çoğaltan tür eklenmez (8-9.12 spam güncellemesi).
const TUR = new Set(['', 'pasaport', 'ucus', 'hazirlik', 'fiyat', 'uyarilar', 'etias-eta', 'dogrulayici', 'basvuru', 'vize', 'vize-yesil',
  'konsolosluk', 'konsolosluk-turkiyede', 'seyahatim', 'tavsiye', 'saglik', 'saglik-asi', 'kontrol', 'esim', 'hava', 'hava-grev', 'pratik',
  'etkinlik', 'dil', 'cerez', 'gizlilik', 'kosullar', 'kunye', 'hakkimizda', 'schengen-90-180', 'visa-free-map', 'visa-free-together', 'open-visa-data', 'digital-arrival-cards', 'daily-country', 'trip-budget', 'world-events', 'travel-tools', 'airport-to-city', 'guides', 'europe-vignettes', 'city-pass-calculator', 'sehirler', 'rehberler', 'ulkeler', 'havalimani', 'ne-degisti',
  'greek-islands-visa-on-arrival', 'griechische-inseln-visum-bei-ankunft', 'ulke', 'sihirbaz']);
// tr/en'de dizinde kalan ama 9 dilde çevirisi olmayan türler (gövde yalnız tr/en ya da 11 dilde aynı kalıp).
// 22.12.2026: vize-yesil (Türk yeşil/gri/siyah pasaportu), basvuru ve dogrulayici (Türkiye'den Schengen başvurusu) yalnız Türkiye'de
// oturanlar içindir; 9 dilde arama karşılığı yok.
const YALNIZ_TR_EN = new Set(['ulke', 'sihirbaz', 'vize-yesil', 'basvuru', 'dogrulayici', 'guides']);
const tur = p => { const m = p.match(/^\/[a-z]{2}\/([^/]*)/); return m ? m[1].replace(/^(ulke|sihirbaz|basvuru)-[a-z]{2}$/, '$1') : null; };
const OLCUT = {ulke: 145, sehir: 350};  // kendi metni en az bu kadar kelime (TR+EN ortalaması)
const kapali = new Set();               // ölçütü geçmeyen rehber sayfaları (4. adım doldurur)
const ince = p => {
  if (kapali.has(p)) return true;
  const m = p.match(/^\/([a-z]{2})\//); if (!m) return false;
  const l = m[1], t = tur(p), trEn = /^(tr|en)$/.test(l);
  if (!TUR.has(t)) return true;
  if (!trEn && YALNIZ_TR_EN.has(t)) return true;
  const u = p.match(/^\/[a-z]{2}\/ulke-([a-z]{2})\/$/);
  return !!(u && !rehber.has(u[1]) && !(trEn && kalanUlke.has(u[1])));
};
const cokAyni = p => /^\/tr\/vize\/[^/]+\/$/.test(p);
const dosya = p => path.join(R, p.slice(1), 'index.html');

// ---- 1. ince sayfalar ----
let smPath = path.join(R, 'sitemap.xml'), sm = fs.readFileSync(smPath, 'utf8'), cik = 0, ni = 0;
sm = sm.replace(/<url><loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>.*?<\/url>\n?/g, (u, p) => ince(p) ? (cik++, '') : u);
const ICERIK = '2026-12-22';  // ön çizim kapsamı/kalıbı ziyaretçinin gördüğü metni toptan değiştirince bu günü güncelle; küçük düzeltmede dokunma
const veriGun = {};
const gunU = iso => veriGun[iso] ??= (() => { const f = path.join(R, 'veri/ulke-rehber', iso.toUpperCase() + '.json'), bugun = new Date().toISOString().slice(0, 10);
  if (!fs.existsSync(f)) return '';
  return [...fs.readFileSync(f, 'utf8').matchAll(/"kontrol"\s*:\s*"(?:(\d{4}-\d\d-\d\d)|(\d\d)\.(\d\d)\.(\d{4}))"/g)].map(m => m[1] || m[4] + '-' + m[3] + '-' + m[2]).filter(g => g <= bugun).sort().pop() || ''; })();
sm = sm.replace(/<loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc><lastmod>([^<]*)<\/lastmod>/g, (a, p, g) => {
  const u = p.match(/^\/[a-z]{2}\/ulke-([a-z]{2})\//), f = path.join(R, p.slice(1), 'index.html');
  const cizilir = fs.existsSync(f) && /<main id="view" tabindex="-1"><\/main>/.test(fs.readFileSync(f, 'utf8')) && !/__yok/.test(fs.readFileSync(f, 'utf8'));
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
    if (!ince(p) || /<meta name="robots"/.test(h)) { if (h !== h0) fs.writeFileSync(f, h); continue; }
    fs.writeFileSync(f, noindex(h)); ni++;
  }
}
const kalan = [...sm.matchAll(/<loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>/g)].map(m => m[1]);
console.log('Dizin: ' + ni + ' ince sayfa noindex, site haritasından ' + cik + ' adres çıktı, ' + kalan.length + ' adres kaldı');
if (!BASE) process.exit(0);

// ---- 2. ön çizim ----
const diller = (process.env.DIZIN_DIL || '').split(',').filter(Boolean);
const is = kalan.filter(p => fs.existsSync(dosya(p)) && (!diller.length || diller.includes(p.split('/')[1] || 'en')))
  .filter(p => /<main id="view" tabindex="-1"><\/main>/.test(fs.readFileSync(dosya(p), 'utf8')));
// ---- 3. dizine alma ölçütü ----
const olc = () => {
  if (diller.length && !(diller.includes('tr') && diller.includes('en'))) return;
  const puan = {}, say = {ulke: 0, sehir: 0};
  for (const l of ['tr', 'en']) {
    const gecis = new Map(), sayfa = kalan.map(p => p.match(/^\/([a-z]{2})(\/ulke-([a-z]{2})\/(?:[^/]+\/)?)$/)).filter(m => m && m[1] === l && rehber.has(m[3])).map(m => {
      const h = fs.readFileSync(dosya(m[0]), 'utf8'), i = h.indexOf('<main id="view"');
      const t = h.slice(i, h.indexOf('</main>', i)).replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
      const w = (t.match(/[\p{L}\p{N}]+/gu) || []).map(x => /^\p{Lu}|\d/u.test(x) ? '#' : x);
      return {ad: m[2], w, dizi: w.slice(4).map((_, k) => w.slice(k, k + 5).join(' '))};
    });
    for (const s of sayfa) for (const d of new Set(s.dizi)) gecis.set(d, (gecis.get(d) || 0) + 1);
    for (const s of sayfa) {
      const c = new Uint8Array(s.w.length);
      s.dizi.forEach((d, k) => { if (gecis.get(d) <= 2 && d.split('#').length <= 3) c.fill(1, k, k + 5); });
      if (s.w.length) (puan[s.ad] ??= []).push(c.reduce((a, x) => a + x, 0));  // çizilemeyen (boş) sayfa ölçülmez, 2. adımda raporlanır
    }
  }
  const zayif = Object.entries(puan).map(([ad, x]) => [ad, Math.round(x.reduce((a, b) => a + b, 0) / x.length)])
    .filter(([ad, x]) => { const t = /^\/ulke-..\/$/.test(ad) ? 'ulke' : 'sehir'; say[t]++; return x < OLCUT[t]; }).sort((a, b) => a[1] - b[1]);
  // Yarıdan çoğu düşüyorsa sayfa kalıbı değişmiş ve ölçüm bozulmuş demektir: rehberleri topluca dizinden çıkarma, uyar.
  if (zayif.length * 2 > say.ulke + say.sehir) { console.log('::warning::Dizin ölçütü rehberlerin yarısından çoğunu eledi, uygulanmadı (dizin.js OLCUT)'); return; }
  for (const [ad] of zayif) for (const l of ['tr', 'en']) kapali.add('/' + l + ad);
  sm = altSil(sm.replace(/<url><loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>.*?<\/url>\n?/g, (u, p) => kapali.has(p) ? '' : u));
  fs.writeFileSync(smPath, sm);
  for (const [ad] of zayif) for (const l of fs.readdirSync(R).filter(d => /^[a-z]{2}$/.test(d))) {
    const f = dosya('/' + l + ad); if (!fs.existsSync(f)) continue;
    const h = altSil(fs.readFileSync(f, 'utf8'));
    fs.writeFileSync(f, /<meta name="robots"/.test(h) ? h : noindex(h));
  }
  console.log('Dizine alma ölçütü: ' + say.ulke + ' ülke ve ' + say.sehir + ' şehir rehberi ölçüldü, ' + zayif.length + ' tanesi kendi metni az olduğu için noindex' +
    (zayif.length ? ': ' + zayif.map(z => z.join(' ')).join(', ') : '') + ' (en az ülke ' + OLCUT.ulke + ', şehir ' + OLCUT.sehir + ' kelime)');
};

const pw = require('playwright');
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
  const b = await pw.chromium.launch(), t0 = Date.now(); let ok = 0, mod = 0, bos = [];
  const ctx = await b.newContext({serviceWorkers: 'block', viewport: {width: 1280, height: 900}, locale: 'en-US', timezoneId: 'UTC'});
  await ctx.route('**/*', r => { const u = r.request().url(); return u.startsWith(BASE) && !/\.(jpe?g|png|webp|woff2?)(\?|$)/.test(u) ? r.fallback() : r.abort(); });
  const kuyruk = is.slice();
  const isci = async () => {
    const pg = await ctx.newPage();
    for (let p; (p = kuyruk.shift());) {
      try {
        await pg.goto(BASE + p, {waitUntil: 'load', timeout: 30000});
        // Üç tür sayfa: vt.js'in çizdiği (view dolar), modül (body.mod, çerçeve), statik (body.statik, metni zaten HTML'de).
        await pg.waitForFunction(() => { const c = document.body.classList, v = document.getElementById('view');
          if (c.contains('statik')) return true;
          if (c.contains('mod')) { const f = document.querySelector('#modhost iframe:not([hidden])'), d = f && f.contentDocument; return !!(d && d.body && d.readyState === 'complete' && d.body.innerText.trim().length > 40); }
          return v && v.innerText.trim().length > 40; }, null, {timeout: 8000}).catch(() => {});
        if (await pg.evaluate(() => document.body.classList.contains('mod'))) await pg.waitForTimeout(150);
        const x = await pg.evaluate(() => {
          const v = document.getElementById('view'), g = id => { const e = document.getElementById(id); return e ? e.innerHTML : ''; }, c = document.body.classList;
          const y = id => { const e = document.getElementById(id); return e ? e.textContent : ''; }, al = id => { const e = document.getElementById(id); return e ? e.getAttribute('aria-label') || '' : ''; };
          v.querySelectorAll('script,.pcover').forEach(s => s.remove());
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
        koy(/(<main id="view" tabindex="-1">)(<\/main>)/, x.view);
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
        if (p === '/') h = h.replace(/<html lang="[a-z]+" dir="ltr">/, '<html lang="en" dir="ltr">');
        fs.writeFileSync(dosya(p), h); ok++;
      } catch (e) { bos.push(p + ' (' + e.message.split('\n')[0] + ')'); }
    }
    await pg.close();
  };
  await Promise.all(Array.from({length: +process.env.DIZIN_PAR || 6}, isci));
  await b.close();
  console.log('Ön çizim: ' + ok + '/' + is.length + ' sayfa (' + mod + ' modül metni), ' + Math.round((Date.now() - t0) / 1000) + ' sn' + (bos.length ? '; çizilemeyen ' + bos.length + ': ' + bos.slice(0, 10).join(', ') : ''));
  olc();
})().catch(e => { console.error(e); process.exit(1); });
