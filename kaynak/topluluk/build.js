// Yolda uyarı gönder modülü: metin.json (11 dil) template.html'e gömülür -> topluluk/uyari-formu.html
const fs = require('fs');
const P = '/mnt/project-files/topluluk/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(__dirname + '/metin.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'uyari-formu.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__METIN__', () => s));
console.log('ok', (fs.statSync(P + 'uyari-formu.html').size / 1024).toFixed(1) + ' KB');
