// Seyahat tavsiyeleri modülü: önce python3 kaynak/birlestir.py (ham/*.json -> tavsiyeler.json), sonra: node build.js
const fs = require('fs');
const P = '/mnt/project-files/tavsiye/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'tavsiyeler.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'tavsiyeler.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'tavsiyeler.html').size / 1024).toFixed(1) + ' KB');
