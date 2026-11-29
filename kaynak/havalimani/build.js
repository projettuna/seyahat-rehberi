// Havalimanı rehberi modülü: önce python3 kaynak/havalimanlari.py, sonra: node build.js -> havalimani/havalimani-rehberi.html
const fs = require('fs');
const P = '/mnt/project-files/havalimani/';
const s = JSON.stringify(JSON.parse(fs.readFileSync(P + 'havalimanlari.json', 'utf8'))).replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(P + 'havalimani-rehberi.html', fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s));
console.log('ok', (fs.statSync(P + 'havalimani-rehberi.html').size / 1024).toFixed(1) + ' KB');
