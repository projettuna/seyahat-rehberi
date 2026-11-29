// Etkinlik modülü: etkinlik/etkinlikler.json → template.html → etkinlik/etkinlikler.html
const fs = require('fs');
const P = '/mnt/project-files/etkinlik/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'etkinlikler.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'etkinlikler.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'etkinlikler.html').size / 1024).toFixed(1) + ' KB');
