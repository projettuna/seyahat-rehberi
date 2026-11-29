// Salgın ve sağlık modülü: önce python3 kaynak/maddeler.py (dil/*.json -> saglik.json), sonra: node build.js
const fs = require('fs');
const P = '/mnt/project-files/saglik/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'saglik.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'saglik.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'saglik.html').size / 1024).toFixed(1) + ' KB');
