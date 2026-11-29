// Hava ve grev uyarıları modülü: önce python3 kaynak/maddeler.py (dil/*.json -> hava.json), sonra: node build.js
const fs = require('fs');
const P = '/mnt/project-files/hava/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'hava.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'uyarilar.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'uyarilar.html').size / 1024).toFixed(1) + ' KB');
