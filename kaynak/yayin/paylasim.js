// Sosyal medyada paylaşılan ülke ve şehir sayfasının kendi görseli (denetim 24.12.2026, O1/S11). Önceden bütün sayfalarda tek genel görsel vardı.
//   node kaynak/yayin/paylasim.js uret http://localhost:8801   foto/paylasim/<yer>-<tr|en|x>.jpg (1200×630); Playwright gerekir
//   node kaynak/yayin/paylasim.js yama                         sayfalardaki og:image, dosyası olan yerlerde bu görsele çevrilir (ad-hash.js'ten sonra)
// Görselde yerin kendi fotoğrafı, adı, bayrağı, VeroTrip işareti ve fotoğraf künyesi bulunur. Her dil için ayrı görsel paketi ~270 MB büyütürdü:
// adı Türkçe ya da İngilizce adla aynı olan diller o görseli, kalanlar adsız olanı (x) kullanır. Dosyalar depoya yazılmaz.
'use strict';
const fs = require('fs'), path = require('path');
const HEDEF = 'foto/paylasim', SITE = 'https://verotrip.com', DILLER = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'];
const oku = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const kac = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Uygulamadaki ülke verisi (fotoğraf künyesi: ft = [başlık, sahip, lisans, lisans adresi, sayfa])
function ulkeler() {
  const f = fs.readdirSync('app').find(x => /^vt\.[0-9a-z]+\.js$/.test(x)), t = fs.readFileSync('app/' + f, 'utf8'), satir = t.slice(t.indexOf('const ULKE = ') + 13).split('\n')[0];
  return JSON.parse(satir.replace(/;\s*$/, '')).ulkeler;
}
function yerler() {
  const u = ulkeler(), dn = Object.fromEntries(DILLER.map(d => [d, new Intl.DisplayNames([d], {type: 'region'})])), cv = {};
  for (const d of DILLER.slice(2)) cv[d] = oku('veri/ulke-rehber/ceviri/' + d + '/index.json').sehir || {};
  const out = [];
  const ulkeAd = (iso, o, d) => { let n; try { n = dn[d].of(iso); } catch (e) {} return n && n !== iso ? n.replace('Соединенн', 'Соединённ') : (d === 'tr' ? o.ad : (o.adl || {})[d] || o.en) || o.en || o.ad; };  // uygulamadaki cName ile aynı
  for (const [iso, o] of Object.entries(u)) { const k = iso.toLowerCase(), foto = 'foto/' + k + '-1600.webp';
    if (o.ft && fs.existsSync(foto)) out.push({yol: 'ulke-' + k, ad: Object.fromEntries(DILLER.map(d => [d, ulkeAd(iso, o, d)])), iso, foto, kunye: [o.ft[1], o.ft[2]]}); }
  const rehber = {};
  for (const s of oku('veri/ulke-rehber/sehirler.json').sehirler) { const foto = 'foto/yer/' + s.foto + '-800.webp';
    const b = ((rehber[s.iso] ??= oku('veri/ulke-rehber/' + s.iso + '.json')).zengin.bolgeler || []).find(x => x.id === s.id);
    if (!s.foto || !fs.existsSync(foto) || !b || !b.foto || b.foto.d !== s.foto || !b.foto.sahip) continue;
    out.push({yol: 'ulke-' + s.iso.toLowerCase() + '/' + s.id, ad: Object.fromEntries(DILLER.map(d => [d, (cv[d] || {})[s.iso + ':' + s.id] || s.ad[d] || s.ad.en])), iso: s.iso, foto, kunye: [b.foto.sahip, b.foto.lisans]}); }
  return out;
}
const dosya = (y, t) => HEDEF + '/' + y.yol.slice(5).replace('/', '-') + '-' + t + '.jpg';
const tur = (y, d) => y.ad[d] === y.ad.en ? 'en' : y.ad[d] === y.ad.tr ? 'tr' : 'x';

async function uret(base) {
  let sharp = null; try { sharp = require('sharp'); } catch (e) { console.log('::warning::sharp yok, paylaşım görselleri tarayıcının JPEG\'iyle yazılıyor (yaklaşık %30 daha büyük)'); }  // mozjpeg: aynı kalite, daha küçük dosya
  const {chromium} = require('playwright'), is = yerler().flatMap(y => [...new Set(DILLER.map(d => tur(y, d)))].map(t => ({y, t}))), toplam = is.length, b = await chromium.launch();
  fs.mkdirSync(HEDEF, {recursive: true});
  const css = '*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;display:flex;background:#14324a;color:#fff;font-family:"Manrope","IBM Plex Sans",sans-serif;overflow:hidden}' +
    '.s{width:440px;height:630px;padding:48px 40px 40px;display:flex;flex-direction:column}.m{display:flex;align-items:center;gap:14px;font-weight:800;font-size:34px}.m img{width:64px;height:64px;border-radius:50%;box-shadow:0 0 0 3px #fff}' +
    '.o{margin:auto 0}.b{width:96px;height:72px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,.7)}.b img{width:100%;height:100%;display:block;object-fit:cover}h1{margin:22px 0 0;font-weight:800;line-height:1.08}.y .b{width:200px;height:150px}' +
    '.k{font:400 15px/1.35 "IBM Plex Sans",sans-serif;color:#cfe6ee;overflow-wrap:anywhere}.f{width:760px;height:630px;object-fit:cover;display:block}';
  const hata = []; let n = 0;
  await Promise.all(Array.from({length: 4}, async () => {
    const p = await b.newPage({viewport: {width: 1200, height: 630}});
    await p.goto(base + '/robots.txt');  // yazı tipleri aynı adresten yüklensin
    await p.setContent('<!doctype html><html><head><base href="' + base + '/"><link rel="stylesheet" href="/font/fonts.css"><style>' + css + '</style></head><body><div class="s"><div class="m"><img src="/marka/icon-192.png" alt="">VeroTrip</div><div class="o"><div class="b"></div><h1></h1></div><div class="k"></div></div><img class="f" alt=""></body></html>', {waitUntil: 'load'});
    for (let x; (x = is.shift());) { const {y, t} = x;
      try {
        await p.evaluate(async ({foto, ad, kunye, bayrak}) => {
          const h = document.querySelector('h1'), f = document.querySelector('.f'), b = document.querySelector('.b img') || document.querySelector('.b').appendChild(new Image());
          h.textContent = ad; document.body.className = ad ? '' : 'y'; let px = 64; h.style.fontSize = px + 'px'; await document.fonts.ready; while (px > 26 && (h.scrollWidth > h.clientWidth || h.offsetHeight > 230)) h.style.fontSize = (px -= 2) + 'px';
          document.querySelector('.k').textContent = kunye; f.src = foto; b.src = bayrak; await Promise.all([f.decode(), b.decode()]);
        }, {foto: '/' + y.foto, ad: t === 'x' ? '' : y.ad[t], kunye: 'Photo: ' + y.kunye.filter(Boolean).join(', '), bayrak: '/bayrak/' + y.iso.toLowerCase() + '.svg'});
        if (sharp) fs.writeFileSync(dosya(y, t), await sharp(await p.screenshot({type: 'jpeg', quality: 95})).jpeg({quality: 68, mozjpeg: true}).toBuffer());  // ara görsel PNG olunca üretim birkaç kat uzuyor
        else await p.screenshot({path: dosya(y, t), type: 'jpeg', quality: 68});
        n++;
      } catch (e) { hata.push(dosya(y, t) + ': ' + e.message.split('\n')[0]); }
    } }));
  await b.close();
  const mb = fs.readdirSync(HEDEF).reduce((a, f) => a + fs.statSync(HEDEF + '/' + f).size, 0) / 1048576;
  console.log('Paylaşım görseli: ' + n + '/' + toplam + ', ' + mb.toFixed(1) + ' MB'); hata.slice(0, 10).forEach(h => console.log('::warning::' + h));
  if (hata.length > toplam * .02) process.exit(1);
}
function yama() {
  let n = 0, yok = 0;
  for (const y of yerler()) for (const d of DILLER) { const f = path.join(d, y.yol, 'index.html'), g = dosya(y, tur(y, d));
    if (!fs.existsSync(f)) continue; if (!fs.existsSync(g)) { yok++; continue; }
    const h = fs.readFileSync(f, 'utf8'), s = h.replace(/(<meta property="og:image" content=")[^"]*"/, (_, a) => a + SITE + '/' + g + '"').replace(/(<meta property="og:image:alt" content=")[^"]*"/, (_, a) => a + kac(y.ad[d]) + ' · VeroTrip"');
    if (s !== h) { fs.writeFileSync(f, s); n++; } }
  console.log('Paylaşım görseli: ' + n + ' sayfa kendi görseline bağlandı' + (yok ? ', ' + yok + ' sayfada genel görsel kaldı' : ''));
}
const [is, base] = process.argv.slice(2);
if (is === 'uret' && base) uret(base.replace(/\/$/, '')).catch(e => { console.error(e); process.exit(1); });
else if (is === 'yama') yama();
else { console.error('kullanım: node kaynak/yayin/paylasim.js uret <adres> | yama'); process.exit(2); }
