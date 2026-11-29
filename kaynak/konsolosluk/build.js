// Konsolosluk modülünü üretir: konsolosluk/*.json verisini template.html'e gömer → konsolosluk/konsolosluklar.html
const fs = require('fs');
const P = '/mnt/project-files/konsolosluk/';
const min = f => JSON.stringify(JSON.parse(fs.readFileSync(P + f, 'utf8'))).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
let t = fs.readFileSync(__dirname + '/template.html', 'utf8');
t = t.replace('__YD__', () => min('yurtdisindaki-turk-temsilcilikleri.json')).replace('__TY__', () => min('turkiyedeki-yabanci-temsilcilikler.json'));
fs.writeFileSync(P + 'konsolosluklar.html', t);
console.log('ok', (fs.statSync(P + 'konsolosluklar.html').size / 1024).toFixed(1) + ' KB');
