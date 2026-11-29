// Rehber kabuğunu üretir: her modülün kendi HTML'i, kabuğa ayrı belge (iframe srcdoc) olarak gömülür.
// Kullanım: önce modülleri üret (dogrulayici/kaynak/build.js), sonra: node build.js
const fs = require('fs');
const P = '/mnt/project-files/';
const MODULES = {
  'dogrulayici': {ad: 'Bu site resmi mi?', bolum: 'guven', dosya: P + 'dogrulayici/bu-site-resmi-mi.html'},
  'kara-yolu':   {ad: 'Avrupa kara yolu ve sıla yolu rehberi', bolum: 'yol', dosya: P + 'sila-yolu/sila-yolu.html'},
  'vize':        {ad: 'Vize bilgisi', bolum: 'guven', dosya: P + 'vize/vize-bilgisi.html'},
  'konsolosluk': {ad: 'Konsolosluklar', bolum: 'guven', dosya: P + 'konsolosluk/konsolosluklar.html'},
  'basvuru':     {ad: 'Resmi başvuru adresleri', bolum: 'guven', dosya: P + 'basvuru/basvuru-adresleri.html'},
  'dil':         {ad: 'Dil bilme oranları', bolum: 'planlama', dosya: P + 'dil/dil-oranlari.html'},
  'etkinlik':    {ad: 'Güncel etkinlikler', bolum: 'planlama', dosya: P + 'etkinlik/etkinlikler.html'}
};
const out = {};
for (const [id, m] of Object.entries(MODULES)) out[id] = {ad: m.ad, bolum: m.bolum, html: fs.readFileSync(m.dosya, 'utf8')};
const json = JSON.stringify(out).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const C = {};
for (const l of ['tr','en','de','fr','nl','es','it','ru','ar','zh','ja']) C[l] = JSON.parse(fs.readFileSync(__dirname + '/ceviri/' + l + '.json', 'utf8'));
const t = fs.readFileSync(__dirname + '/shell.html', 'utf8').replace('__CEVIRI__', () => JSON.stringify(C).replace(/<\//g, '<\\/'));
fs.writeFileSync(P + 'rehber/seyahat-rehberi.html', t.replace('__MODULES__', () => json));
console.log('ok', (fs.statSync(P + 'rehber/seyahat-rehberi.html').size / 1024).toFixed(1) + ' KB');
