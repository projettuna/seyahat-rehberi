// Fotoğrafları yayın anında küçültür (25.12.2026): site paketi GitHub Pages'in 1 GB sınırına yaklaşmıştı, en büyük pay fotoğraflardaydı.
//   NODE_PATH=<sharp'ın kurulduğu node_modules> node kaynak/yayin/foto-kucult.js [önbellek klasörü]
// Depodaki dosyalar DEĞİŞMEZ; yalnız yayın makinesindeki kopya küçülür. Geri almak için yayin.yml'deki "Fotoğrafları küçült" adımı silinir.
// Ad, adres, biçim (webp) ve piksel ölçüsü aynı kalır. Yeni eklenen fotoğraf için ayrıca iş yapılmaz.
// 1) Hiçbir sayfa, veri ya da betikte adı geçmeyen foto/yer görselleri pakete girmez. Liste elle tutulmaz, her yayında yeniden aranır.
// 2) Kalan fotoğraflar yeniden sıkıştırılır; %5'ten az kazandıran ya da ölçüsü tutmayan sonuç kullanılmaz.
// Google dizini ve paylaşım görseli adımlarından SONRA koşar: paylaşım görseli özgün fotoğraftan üretilsin, sayfaların son hâli taransın.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ONBELLEK = process.argv[2] || '', YER = 'foto/yer', MB = 1048576;
// Ülke fotoğrafı tam genişlikte açılır, daha yüksek kalitede tutulur. Ayar değişirse önbellek anahtarı da değişir.
const AYAR = f => ({quality: f.startsWith(YER + '/') ? 60 : 75, effort: 6});
const METIN = /\.(?:html|js|css|json|xml|txt|csv|webmanifest|svg|ics)$/;
const DISI = new Set(['.git', '.github', 'kaynak', 'sosyal', 'uygulama', 'node_modules']);  // pakete girmeyen klasörler (yayin.yml "Paket boyutu")
const KUNYE = new Set([YER + '/liste.json', YER + '/kaynak.json']);  // bütün fotoğrafların künyesi; burada geçmek kullanım sayılmaz
const COK = .1;  // bundan fazlası kullanılmıyor görünüyorsa arama bozulmuştur, hiçbiri çıkarılmaz

const gez = d => fs.readdirSync(d || '.', {withFileTypes: true}).flatMap(e => {
  const p = d ? d + '/' + e.name : e.name;
  return e.isDirectory() ? (!d && DISI.has(e.name) ? [] : gez(p)) : [p];
});

function kullanilmayan(hepsi) {
  const kok = new Map();
  for (const f of hepsi) { const m = /^foto\/yer\/(.+)-(?:480|800)\.webp$/.exec(f); if (m) kok.set(m[1], [...(kok.get(m[1]) || []), f]); }
  const var_ = new Set();
  for (const f of hepsi) {
    if (!METIN.test(f) || KUNYE.has(f)) continue;
    for (const [s] of fs.readFileSync(f, 'utf8').matchAll(/[a-z]{2}-[a-z0-9-]+/g)) { var_.add(s); var_.add(s.replace(/-(?:480|800)$/, '')); }
  }
  const yok = [...kok.keys()].filter(k => !var_.has(k));
  if (yok.length > kok.size * COK) { console.log('::warning::' + yok.length + '/' + kok.size + ' fotoğraf kullanılmıyor görünüyor; arama güvenilir değil, hiçbiri çıkarılmadı'); return []; }
  return yok.flatMap(k => kok.get(k));
}

(async () => {
  const hepsi = gez(''), boy = f => fs.statSync(f).size;
  const cikan = kullanilmayan(hepsi), cikanBoy = cikan.reduce((n, f) => n + boy(f), 0);
  cikan.forEach(f => fs.unlinkSync(f));
  console.log('Kullanılmayan fotoğraf: ' + cikan.length + ' dosya, ' + (cikanBoy / MB).toFixed(1) + ' MB pakete girmedi');

  const sharp = require('sharp'); sharp.concurrency(1);
  if (ONBELLEK) fs.mkdirSync(ONBELLEK, {recursive: true});
  const atla = new Set(cikan), is = hepsi.filter(f => /^foto\/(?:yer\/)?[^/]+\.webp$/.test(f) && !atla.has(f)), toplam = is.length;
  const kullanilan = new Set(), hata = []; let once = 0, sonra = 0, hazir = 0;
  await Promise.all(Array.from({length: require('os').availableParallelism()}, async () => {
    for (let f; (f = is.pop());) {
      const v = fs.readFileSync(f); let y = null; once += v.length;
      try {
        const a = AYAR(f), ad = crypto.createHash('sha256').update(JSON.stringify([a, sharp.versions.webp])).update(v).digest('hex') + '.webp', c = ONBELLEK && path.join(ONBELLEK, ad);
        kullanilan.add(ad);
        if (c && fs.existsSync(c)) { y = fs.readFileSync(c); hazir++; }
        else { y = await sharp(v).webp(a).toBuffer(); if (c) { fs.writeFileSync(c + '.tmp', y); fs.renameSync(c + '.tmp', c); } }
        const [m, n] = await Promise.all([sharp(v).metadata(), sharp(y).metadata()]);
        if (n.format !== 'webp' || m.width !== n.width || m.height !== n.height) throw new Error('ölçü tutmadı');
        if (y.length < v.length * .95) fs.writeFileSync(f, y); else y = null;
      } catch (e) { y = null; hata.push(f + ': ' + e.message.split('\n')[0]); }
      sonra += (y || v).length;
    }
  }));
  if (ONBELLEK) for (const f of fs.readdirSync(ONBELLEK)) if (!kullanilan.has(f)) fs.unlinkSync(path.join(ONBELLEK, f));  // değişen fotoğrafın eskisi birikmesin
  console.log('Fotoğraf: ' + toplam + ' dosya, ' + (once / MB).toFixed(1) + ' MB → ' + (sonra / MB).toFixed(1) + ' MB (' + hazir + ' önbellekten)');
  hata.slice(0, 10).forEach(h => console.log('::warning::Küçültülemedi, özgünü kaldı: ' + h));
})().catch(e => { console.error(e); process.exit(1); });
