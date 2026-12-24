// Yayın değişirken sayfa boş kalmasın (24.12.2026, yeniden denetim Y2). yayin.yml'de paketlemeden hemen önce koşar.
// Neden: betik, stil ve modül adları her sürümde değişir (app/vt.<özet>.js, app/d/…, app/m/…). Yayından sonra ~10 dakika eski HTML hâlâ
// saklıdır ve eski adı ister; dosya kalkmışsa sayfa boş kalır. Bu betik canlıdaki sürümün artık kullanılmayan dosyalarını pakete geri koyar.
//   app/surum.json   {dosya: {ad: sha256}, eski: [[ad, sha256, bırakıldığı an]]}; sonraki yayın listeyi buradan okur ve inen içeriği bununla karşılaştırır.
// Bir dosya en az bir yayın boyunca, arka arkaya yayınlarda da en az SAAT kadar kalır. Eklenenler TAVAN'ı, paket PAKET'i aşmaz (Pages sınırı 1 GB).
// Yeni pakette olan dosyanın üzerine yazılmaz. Canlıya ulaşılamazsa yayın durmaz: yalnız uyarı yazılır.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const SITE = process.argv[2] || 'https://verotrip.com', SAAT = 1, MB = 1048576, TAVAN = 60 * MB, PAKET = 980 * MB;
const OZET = /^app\/(?:[a-z]\/)?[\w-]+\.[0-9a-f]{8,12}(?:\.[a-z]{2})?\.(?:js|css|html|svg)$/;
const DISI = /^\.\/(?:\.git|\.github|kaynak|sosyal|uygulama)$/; // pakete girmeyen klasörler (yayin.yml "Paket boyutu")
const gez = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => DISI.test(d + '/' + e.name) ? [] : e.isDirectory() ? gez(d + '/' + e.name) : [d + '/' + e.name]);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const uyar = m => console.log('::warning::' + m);
const al = async u => { const r = await fetch(SITE + '/' + u + '?y=' + Date.now(), {signal: AbortSignal.timeout(20000)}); if (!r.ok) throw new Error(u + ' ' + r.status); return Buffer.from(await r.arrayBuffer()); };
// Canlıdaki sürümün listesi yoksa (bu adımdan önceki sürüm) adlar 11 dilin ana sayfasından ve oradaki vt.js'ten okunur; sha bilinmez.
const listesiz = async () => {
  const k = {}, ad = m => [...String(m).matchAll(/app\/(?:[a-z]\/)?[\w-]+\.[0-9a-f]{8,12}(?:\.[a-z]{2})?\.(?:js|css|html|svg)/g)].forEach(x => k[x[0]] = '');
  for (const l of ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja']) ad(await al(l + '/'));
  const vt = Object.keys(k).find(f => /\/vt\..*\.js$/.test(f)); if (vt) ad(await al(vt));
  return {dosya: k, eski: []};
};

(async () => {
  const dosya = {}, simdi = Date.now(), eski = []; let boy = 0;
  for (const f of gez('app')) if (OZET.test(f)) dosya[f] = sha(fs.readFileSync(f));
  if (!Object.keys(dosya).some(f => f.startsWith('app/d/'))) throw new Error('dil parçaları yok: önce ad-hash.js koşmalı');
  const sinir = Math.min(TAVAN, PAKET - gez('.').reduce((n, f) => n + fs.statSync(f).size, 0));
  if (sinir <= 0) uyar('Paket ' + PAKET / MB + ' MB sınırında: önceki sürümün dosyaları eklenmedi');
  else try {
    const c = await al('app/surum.json').then(JSON.parse, listesiz);
    const aday = Object.entries(c.dosya).map(([f, h]) => [f, h, simdi]).concat(c.eski.filter(x => simdi - x[2] < SAAT * 3600e3)).filter(([f]) => OZET.test(f) && !dosya[f] && !fs.existsSync(f));
    for (const [f, h, t] of aday) try {
      const b = await al(f), g = sha(b);
      if (h && g !== h) throw new Error(f + ' içeriği listedeki özetle uyuşmuyor');
      if (boy + b.length > sinir) { uyar('Yer kalmadı, eklenmedi: ' + f); continue; }
      boy += b.length; fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, b); eski.push([f, g, t]);
    } catch (e) { uyar('Önceki sürümün dosyası alınamadı: ' + e.message); }
  } catch (e) { uyar('Önceki sürümün listesi okunamadı: ' + e.message); }
  fs.writeFileSync('app/surum.json', JSON.stringify({dosya, eski}));
  console.log('Önceki sürüm: ' + eski.length + ' dosya bir yayın daha duruyor (' + (boy / MB).toFixed(1) + ' MB), bu sürümde ' + Object.keys(dosya).length + ' özetli dosya');
})().catch(e => { console.error('::error::' + e.message); process.exit(1); });
