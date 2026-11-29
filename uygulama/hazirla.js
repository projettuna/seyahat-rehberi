// Uygulama içeriği canlı siteden (verotrip.com) açılır: site her güncellendiğinde uygulama da güncel olur.
// www/ yalnızca bağlantı yokken gösterilen hata.html sayfasını taşır. Bildirim ve konum için site
// pwa.js içinde Capacitor'u tanır ve yerel bildirim eklentisini kullanır.
const fs = require('fs'), path = require('path');
const W = path.join(__dirname, 'www');
fs.rmSync(W, {recursive: true, force: true}); fs.mkdirSync(W);
fs.copyFileSync(path.join(__dirname, 'hata.html'), path.join(W, 'hata.html'));
fs.copyFileSync(path.join(__dirname, 'hata.html'), path.join(W, 'index.html'));
fs.copyFileSync(path.join(__dirname, '..', 'marka', 'icon-192.png'), path.join(W, 'icon-192.png'));
console.log('www hazır');
