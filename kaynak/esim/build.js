// eSIM modülü: önce python3 kaynak/veri.py (dil/*.json -> esim.json), sonra: node build.js
const fs = require('fs');
const P = '/mnt/project-files/esim/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'esim.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'esim.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'esim.html').size / 1024).toFixed(1) + ' KB');
