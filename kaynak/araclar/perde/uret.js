// Ön cam modülü üreticisi. Kullanım (depo kökünde): node kaynak/araclar/perde/uret.js
// metin.py → metin.json; çıktı app/oncam.<özet>.js, vt.kaynak.js'teki adı günceller.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), vm = require('vm');
const oku = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const metin = JSON.parse(oku('metin.json')), DIL = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'];
const anahtar = o => Object.keys(o).sort().join() + Object.keys(o.c).sort().join();
for (const l of DIL) if (!metin[l] || anahtar(metin[l]) !== anahtar(metin.en)) throw new Error('metin eksik: ' + l);
const css = oku('oncam.css').replace(/\/\*[^*]*\*\//g, '').replace(/\n+/g, '');
const js = oku('oncam.js').replace('__METIN__', () => JSON.stringify(metin)).replace('__CSS__', () => css).replace('__CIZIM__', () => oku('cizim.js'));
if (/__[A-Z]+__/.test(js)) throw new Error('yer tutucu kaldı'); new vm.Script(js);
for (const x of fs.readdirSync('app')) if (/^oncam\.[0-9a-f]{10}\.js$/.test(x)) fs.unlinkSync('app/' + x);
const f = '/app/oncam.' + crypto.createHash('sha256').update(js).digest('hex').slice(0, 10) + '.js', VT = 'app/vt.kaynak.js';
fs.writeFileSync('.' + f, js);
const vt = fs.readFileSync(VT, 'utf8'); if (!/\/app\/oncam\.[0-9a-f]{10}\.js/.test(vt)) throw new Error('vt.kaynak.js içinde oncam adı yok');
fs.writeFileSync(VT, vt.replace(/\/app\/oncam\.[0-9a-f]{10}\.js/, f));
console.log(f, js.length);
