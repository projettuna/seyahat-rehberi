// Ortak dosya adları (22.12.2026, "Yayın sırasını hızlandır").
// Neden: vt.js/vt.css/seo.css/cerez.js/x.js adında içerik özeti (hash) vardı; tek satırlık değişiklik ~6.030 sayfadaki adı değiştiriyor,
// aynı anda açık iki PR her zaman çakışıyordu. Artık depoda ad SABİT (app/vt.kaynak.js …), özetli adı yayın adımı verir:
// ziyaretçi yine app/vt.<özet>.js görür, tarayıcı önbelleği eskisi gibi içerik değişince yenilenir.
//   node kaynak/yayin/ad-hash.js            yayın ve test: app/<ad>.kaynak.<uz> → app/<ad>.<özet>.<uz>, tüm sayfalardaki başvurular buna çekilir
//   node kaynak/yayin/ad-hash.js --duzelt   depo: eski özetli başvuru taşıyan sayfaları (ör. eski daldan gelen yeni sayfa) sabit ada çeker
// app/m/* modülleri ve svg'ler kapsam dışı; onların adı özetli kalır.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const DOSYA = ['vt.js', 'vt.css', 'seo.css', 'cerez.js', 'x.js'], DUZELT = process.argv.includes('--duzelt');
const sabit = f => { const [ad, uz] = f.split('.'); return ad + '.kaynak.' + uz; };
const app = fs.readdirSync('app'), hata = [];
for (const f of DOSYA) {
  const [ad, uz] = f.split('.');
  const fazla = app.filter(x => x !== sabit(f) && new RegExp('^' + ad + '\\.[0-9a-z]+\\.' + uz + '$').test(x));
  if (!app.includes(sabit(f))) hata.push('app/' + sabit(f) + ' yok');
  if (fazla.length) hata.push('özetli adla dosya var: app/' + fazla.join(', app/') + ' (değişikliği app/' + sabit(f) + ' içine taşıyıp bu dosyayı silin)');
}
if (hata.length) { hata.forEach(h => console.error('::error::' + h)); process.exit(1); }
// Vize özeti (ülke sayfasındaki "Takip ettiğimiz N pasaportun durumu" kutusu) her yayında ve testte veri/ klasöründen yeniden gömülür; sayı ve tarih bayatlamaz (22.12.2026).
if (!DUZELT) require('child_process').execFileSync('python3', ['kaynak/seo/vize-ozet.py', '.'], {stdio: 'inherit'});
// İç notlar ("_not": ortaklık ve hukuk açıklamaları) depoda kalır, ziyaretçiye giden dosyaya girmez (24.12.2026).
if (!DUZELT) {
  const p = 'app/' + sabit('vt.js'), once = fs.readFileSync(p, 'utf8');
  const sonra = once.replace(/"_not"\s*:\s*"(?:[^"\\\n]|\\.)*"\s*,\s*/g, '');
  if (sonra.includes('"_not"')) { console.error('::error::' + p + ': "_not" alanı ayıklanamadı (metin olmalı ve kaydın son alanı olmamalı)'); process.exit(1); }
  fs.writeFileSync(p, sonra);
}
const yeni = {};
for (const f of DOSYA) {
  const [ad, uz] = f.split('.'), k = 'app/' + sabit(f);
  yeni[f] = DUZELT ? k : 'app/' + ad + '.' + crypto.createHash('sha256').update(fs.readFileSync(k)).digest('hex').slice(0, 10) + '.' + uz;
}
const RE = /\/app\/(vt|seo|cerez|x)\.[0-9a-z]+\.(js|css)(?=["'?])/g;
let n = 0, eski = 0;
const gez = d => { for (const e of fs.readdirSync(d, {withFileTypes: true})) {
  if (e.name === '.git' || e.name === 'node_modules' || (d === '.' && /^(app|kaynak|uygulama|pdf|harita|foto)$/.test(e.name))) continue;
  const p = path.join(d, e.name);
  if (e.isDirectory()) { gez(p); continue; }
  if (!e.name.endsWith('.html')) continue;
  const h = fs.readFileSync(p, 'utf8');
  const y = h.replace(RE, (m, ad, uz) => { const k = yeni[ad + '.' + uz]; if (!k) return m; if (!m.includes('.kaynak.')) eski++; return '/' + k; });
  if (y !== h) { fs.writeFileSync(p, y); n++; }
} };
gez('.');
if (!DUZELT) for (const f of DOSYA) fs.renameSync('app/' + sabit(f), yeni[f]);
console.log('Ortak dosyalar: ' + Object.values(yeni).join(', ') + ' · ' + n + ' sayfa güncellendi' + (eski ? ', ' + eski + ' eski özetli başvuru düzeltildi' : ''));
// Çevirisi biten ülkelerin 9 dildeki şehir sayfaları da burada oluşur (depoya yazılmaz; yayın, test ve PDF işleri aynı siteyi görür).
if (!DUZELT) require('child_process').execFileSync('node', ['kaynak/rehber/ceviri.js', 'sayfa'], {stdio: 'inherit'});
// Aramanın gezilecek yer dizini (veri/arama/<dil>.json) da aynı veriden her yayında yeniden üretilir.
if (!DUZELT) require('child_process').execFileSync('node', ['kaynak/arama/yer-dizin.js'], {stdio: 'inherit'});
// Sayfa hızı: dil parçaları, ülke kapağı ve yazı tipleri (24.12.2026). En sonda koşar; yukarıda oluşan şehir sayfalarını da kapsar.
if (!DUZELT) require('child_process').execFileSync('node', ['kaynak/yayin/hizli.js'], {stdio: 'inherit'});
