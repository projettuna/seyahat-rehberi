// Kontrol listesi modülü: önce python3 kaynak/maddeler.py (dil/*.json -> kontrol.json), sonra: node build.js
const fs = require('fs');
const P = '/mnt/project-files/kontrol/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'kontrol.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'kontrol-listesi.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'kontrol-listesi.html').size / 1024).toFixed(1) + ' KB');
