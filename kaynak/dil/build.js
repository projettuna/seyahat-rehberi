// Dil modülü: dil/ingilizce.json → template.html → dil/dil-oranlari.html
const fs = require('fs');
const P = '/mnt/project-files/dil/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'ingilizce.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'dil-oranlari.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'dil-oranlari.html').size / 1024).toFixed(1) + ' KB');
