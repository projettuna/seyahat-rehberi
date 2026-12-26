#!/usr/bin/env node
// Yayın kopyasında yol durağı ve kasaba yolu dosyalarını gzip'ler (26.12.2026). GitHub Pages sitenin AÇILMIŞ boyutunu sayar (sınır 1 GB);
// bu iki klasör ~190 MB'tı, sıkışık ~60 MB. Depodaki dosyalar değişmez. Sayfa tarafı kaynak/yol/durak.js (vAl): VGZ=1 olunca adı + ".gz" ister, kendisi açar.
// Kullanım (yayin.yml, paket boyutundan hemen önce; dosyaları SİLER, yalnız yayın kopyasında koşulur): node kaynak/yayin/sikistir.js .
// Sayfalardan biri beklenen işareti taşımıyorsa hiçbir şey değiştirmeden hata verir: yayın durur, eski site yayında kalır.
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const KLASOR = ['veri/yol/durak', 'veri/yol/yan', 'veri/yol/na/durak', 'veri/yol/na/yan'], ONCE = 'const VGZ=0;', SONRA = 'const VGZ=1;';
const DILLER = 'tr,en,de,fr,nl,es,it,ru,ar,zh,ja'.split(',');
const sikisir = y => /^veri\/yol\/(na\/)?(durak|yan)\/[^/]+\.json$/.test(y);
const sayfaYama = h => { if (h.split(ONCE).length !== 2) throw new Error('VGZ işareti yok ya da birden çok'); return h.replace(ONCE, SONRA); };
module.exports = { sikisir, sayfaYama };
if (require.main === module) {
  const R = path.resolve(process.argv[2] || '.');
  const sayfalar = DILLER.map(d => path.join(R, d, 'road-trip/index.html')).map(f => [f, sayfaYama(fs.readFileSync(f, 'utf8'))]);
  let n = 0, once = 0, sonra = 0;
  for (const k of KLASOR) for (const a of fs.readdirSync(path.join(R, k))) {
    if (!sikisir(k + '/' + a)) continue;
    const f = path.join(R, k, a), b = fs.readFileSync(f), z = zlib.gzipSync(b, { level: 9 });
    fs.writeFileSync(f + '.gz', z); fs.unlinkSync(f); n++; once += b.length; sonra += z.length;
  }
  if (!n) throw new Error('sıkıştırılacak dosya yok');
  for (const [f, h] of sayfalar) fs.writeFileSync(f, h);
  // açık veri lisansı (ODbL) alan kişi dosyaların biçimini bilsin
  fs.appendFileSync(path.join(R, 'veri/yol/durak/KAYNAK.txt'), '\nOn verotrip.com the d-, n-, o- and y- files are published gzip-compressed, as are liste.json and the files in /veri/yol/yan/ (same name + ".gz").\n');
  const mb = x => (x / 1048576).toFixed(1);
  console.log(`Yol verisi sıkıştırıldı: ${n} dosya, ${mb(once)} MB → ${mb(sonra)} MB`);
}
