// Site aramasının gezilecek yer dizini (denetim 24.12.2026, K1): "colosseum", "Kolosseum", "Kolezyum" aynı yeri bulsun.
//   node kaynak/arama/yer-dizin.js   → veri/arama/<dil>.json (depoya yazılmaz; ad-hash.js her yayında ve testte üretir)
// Satır: [ISO, şehir kimliği ya da "", yer kimliği, sayfanın dilindeki ad, diğer adlar…]. Ad yalnız kendi verimizden gelir.
'use strict';
const fs = require('fs'), path = require('path');
const DILLER = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'], K = 'veri/ulke-rehber';
const oku = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };
const sehir = new Set(oku(K + '/sehirler.json').sehirler.map(x => x.iso + ':' + x.id));
const yerler = fs.readdirSync(K).filter(f => /^[A-Z]{2}\.json$/.test(f)).sort().flatMap(f => {
  const iso = f.slice(0, 2); return (oku(K + '/' + f).gezilecek || []).filter(x => x.id && x.ad).map(x => ({iso, x})); });
fs.mkdirSync('veri/arama', {recursive: true});
for (const d of DILLER) {
  const cv = {}, ceviri = iso => cv[iso] || (cv[iso] = (d === 'tr' || d === 'en' ? null : oku(K + '/ceviri/' + d + '/' + iso + '.json')) || {});
  const s = yerler.map(({iso, x}) => {
    const en = x.ad_en || x.ad, ad = d === 'tr' ? x.ad : ceviri(iso)[en] || en;
    return [iso, sehir.has(iso + ':' + x.bolge) ? x.bolge : '', x.id, ...new Set([ad, en, x.ad])];
  });
  fs.writeFileSync('veri/arama/' + d + '.json', JSON.stringify(s));
}
console.log('Arama yer dizini: ' + yerler.length + ' yer, ' + DILLER.length + ' dil');
