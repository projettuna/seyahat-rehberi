// Para ve yakıt modülü: önce python3 kaynak/maddeler.py (dil/*.json -> pratik.json), sonra: node build.js
const fs = require('fs');
const P = '/mnt/project-files/pratik/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'pratik.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'para-yakit.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'para-yakit.html').size / 1024).toFixed(1) + ' KB');
