// Vize modülünü üretir: vize/*.json verisini template.html'e gömer → vize/vize-bilgisi.html
const fs = require('fs');
const P = '/mnt/project-files/vize/';
const min = f => JSON.stringify(JSON.parse(fs.readFileSync(P + f, 'utf8'))).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
let t = fs.readFileSync(__dirname + '/template.html', 'utf8');
t = t.replace('__TR__', () => min('turk-vatandaslari.json')).replace('__GIRIS__', () => min('turkiyeye-giris.json')).replace('__PT__', () => min('pasaport-turleri.json')).replace('/*__TU__*/', () => fs.readFileSync(__dirname + '/turk-ceviri.js', 'utf8'));
fs.writeFileSync(P + 'vize-bilgisi.html', t);
console.log('ok', (fs.statSync(P + 'vize-bilgisi.html').size / 1024).toFixed(1) + ' KB');
