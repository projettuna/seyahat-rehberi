// Rehber kabuğunu üretir: her modülün kendi HTML'i, kabuğa ayrı belge (iframe srcdoc) olarak gömülür.
// Kullanım: önce modülleri üret (dogrulayici/kaynak/build.js), sonra: node build.js
const fs = require('fs');
const P = '/mnt/project-files/';
const MODULES = {
  'seyahatim':   {ad: 'Seyahatim', bolum: 'uyarilar', dosya: P + 'seyahatim/seyahatim.html'},
  'dogrulayici': {ad: 'Bu site resmi mi?', bolum: 'guven', dosya: P + 'dogrulayici/bu-site-resmi-mi.html'},
  'kara-yolu':   {ad: 'Avrupa kara yolu ve sıla yolu rehberi', bolum: 'yol', dosya: P + 'sila-yolu/sila-yolu.html'},
  'vize':        {ad: 'Vize bilgisi', bolum: 'guven', dosya: P + 'vize/vize-bilgisi.html'},
  'konsolosluk': {ad: 'Konsolosluklar', bolum: 'guven', dosya: P + 'konsolosluk/konsolosluklar.html'},
  'basvuru':     {ad: 'Resmi başvuru adresleri', bolum: 'guven', dosya: P + 'basvuru/basvuru-adresleri.html'},
  'dil':         {ad: 'Dil bilme oranları', bolum: 'planlama', dosya: P + 'dil/dil-oranlari.html'},
  'etkinlik':    {ad: 'Güncel etkinlikler', bolum: 'planlama', dosya: P + 'etkinlik/etkinlikler.html'},
  'tavsiye':     {ad: 'Resmi seyahat tavsiyeleri', bolum: 'guven', dosya: P + 'tavsiye/tavsiyeler.html'},
  'kontrol':     {ad: 'Yolculuk kontrol listesi', bolum: 'guven', dosya: P + 'kontrol/kontrol-listesi.html'},
  'pratik':      {ad: 'Para ve yakıt', bolum: 'planlama', dosya: P + 'pratik/para-yakit.html'},
  'etias-eta':   {ad: 'ETIAS ve UK ETA', bolum: 'guven', dosya: P + 'etias-eta/etias-eta.html'},
  'esim':        {ad: 'eSIM ve yurt dışında internet', bolum: 'planlama', dosya: P + 'esim/esim.html'},
  'hava':        {ad: 'Hava ve grev uyarıları', bolum: 'uyarilar', dosya: P + 'hava/uyarilar.html'},
  'saglik':      {ad: 'Salgın ve sağlık', bolum: 'uyarilar', dosya: P + 'saglik/saglik.html'},
  'havalimani':  {ad: 'Havalimanı rehberi', bolum: 'planlama', dosya: P + 'havalimani/havalimani-rehberi.html'},
  'yol-uyari':   {ad: 'Yolda uyarı gönder', bolum: 'topluluk', dosya: P + 'topluluk/uyari-formu.html'}
};
// Ortak tema (tema.css): kabuğa ve her modülün sonuna eklenir; modüller aynı token adlarını kullandığı için tek görünüm olur.
// Yazı tipleri kendi sunucumuzdan (depo font/, 'Yazı tipleri' iş akışı). Google'a bağlantı yok: ziyaretçi IP'si dışarı gitmez (Hukuk), sayfa hızlanır.
const FONTS = '/font/fonts.css';
const TEMA = fs.readFileSync(__dirname + '/tema.css', 'utf8');
const temaModul = html => html.replace(/<link[^>]+rel="preconnect"[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>\s*/g, '').replace(/https:\/\/fonts\.googleapis\.com\/css2\?family=[^"']*/g, FONTS) + '<style id="rehber-tema">' + TEMA + '</style>';
require('./ulke-ozet.js');
const ULKE = fs.readFileSync(__dirname + '/ulkeler-ozet.json', 'utf8').replace(/<\//g, '<\\/'), ULKEUI = JSON.stringify(JSON.parse(fs.readFileSync(__dirname + '/ulke-ui.json', 'utf8'))).replace(/<\//g, '<\\/');
const SHZ = (()=>{ try { return fs.readFileSync(P + 'sihirbaz/kurallar.json', 'utf8').replace(/<\//g, '<\\/'); } catch(e) { return 'null'; } })();
const out = {};
for (const [id, m] of Object.entries(MODULES)) out[id] = {ad: m.ad, bolum: m.bolum, html: temaModul(fs.readFileSync(m.dosya, 'utf8'))};
const json = JSON.stringify(out).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const C = {};
for (const l of ['tr','en','de','fr','nl','es','it','ru','ar','zh','ja']) C[l] = JSON.parse(fs.readFileSync(__dirname + '/ceviri/' + l + '.json', 'utf8'));
// Tasarım katmanının metinleri (kısa menü adları, güven şeridi) ayrı dosyada; her dilin ui nesnesine eklenir.
const TAS = JSON.parse(fs.readFileSync(__dirname + '/ceviri/tasarim.json', 'utf8'));
for (const l of Object.keys(C)) { const d = TAS[l] || TAS.en; C[l].ui.navs = d.nav; C[l].ui.trust = d.trust; C[l].ui.skip = d.skip; C[l].ui.footer = d.footer; C[l].ui.brand = TAS.brand; C[l].ui.theme = d.theme; }
const t = fs.readFileSync(__dirname + '/shell.html', 'utf8').replace('/*__TEMA__*/', () => TEMA).replace('__FONTS__', FONTS).replace('__YAPI__', () => JSON.stringify(JSON.parse(fs.readFileSync(__dirname + '/yapi.json', 'utf8'))).replace(/<\//g, '<\\/')).replace('__ULKE__', () => ULKE).replace('__ULKEUI__', () => ULKEUI).replace('__SIHIRBAZ__', () => SHZ).replace('__CEVIRI__', () => JSON.stringify(C).replace(/<\//g, '<\\/'));
// Site araması (arama/kaynak/build.js üretir): ayrı script olarak kabuğun sonuna eklenir.
const ARAMA = fs.existsSync(P + 'arama/arama.js') ? fs.readFileSync(P + 'arama/arama.js', 'utf8').replace(/<\/script/gi, '<\\/script') : '';
fs.writeFileSync(P + 'rehber/seyahat-rehberi.html', t.replace('__MODULES__', () => json).replace('/*__ARAMA__*/', () => ARAMA));
console.log('ok', (fs.statSync(P + 'rehber/seyahat-rehberi.html').size / 1024).toFixed(1) + ' KB');
