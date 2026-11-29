// Seyahatim modülünü ve verisini üretir.
// Çıktılar: seyahatim/seyahatim.html (rehbere gömülen modül), seyahatim/veri/seyahatim.json (çalışma anında okunan veri).
// Veri tek doğruluk kaynaklarından birleştirilir: vize/*.json, tavsiye/tavsiyeler.json, kontrol/kontrol.json, hava/hava.json.
// Kullanım: node seyahatim/kaynak/build.js
const fs = require('fs');
const P = '/mnt/project-files/';
const J = f => JSON.parse(fs.readFileSync(P + f, 'utf8'));
const vt = J('vize/turk-vatandaslari.json'), vg = J('vize/turkiyeye-giris.json');
const tv = J('tavsiye/tavsiyeler.json'), k = J('kontrol/kontrol.json');
let hv = null; try { hv = J('havalimani/havalimanlari.json'); delete hv._not; } catch (e) { console.warn('havalimanlari.json yok'); }
let h = null; try { h = J('hava/hava.json'); } catch (e) { console.warn('hava.json yok, hava bölümü bağlantıyla sınırlı'); }
const D = {
  uretim: new Date().toISOString().slice(0, 10),
  vt: {kaynak: vt.kaynak, son: vt.son_kontrol, u: {}},
  vg: {kaynak: vg.kaynak, son: vg.son_kontrol, evize: vg.resmi_evize, u: {}},
  tv: {son: tv.son_kontrol, kaynaklar: Object.fromEntries(Object.entries(tv.kaynaklar).map(([g, o]) => [g, {ad: o.ad, url: o.url}])), u: {}},
  k: {son: k.son_kontrol, maddeler: k.maddeler, kaynaklar: k.kaynaklar, metin: {}},
  hv: hv,
  h: h ? {son: h.son_kontrol, kaynaklar: h.kaynaklar, metin: {}} : null,
  kapilar: {
    kaynak: 'https://ticaret.gov.tr/gumruk-islemleri/gumruk-idareleri/hudut-kapilari/kara-hudut-kapilari',
    BG: [['Kapıkule', 'Kapitan Andreevo'], ['Hamzabeyli', 'Lesovo'], ['Dereköy', 'Malko Tarnovo']],
    GR: [['İpsala', 'Kipoi'], ['Pazarkule', 'Kastanies']]
  }
};
for (const u of vt.ulkeler) D.vt.u[u.iso] = [u.durum, u.sure_metin || null, u.resmi_metin];
for (const u of vg.ulkeler) D.vg.u[u.iso] = [u.durum, u.resmi_metin_en];
for (const [iso, o] of Object.entries(tv.ulkeler)) {
  const r = {};
  for (const g of ['us', 'ca', 'de', 'uk']) if (o[g]) r[g] = g === 'uk' ? o[g].slice(0, 3) : o[g];
  D.tv.u[iso] = r;
}
for (const [l, m] of Object.entries(k.metin)) D.k.metin[l] = m;
if (h) for (const [l, m] of Object.entries(h.metin)) { const o = {}; for (const id of ['mgm', 'meteoalarm', 'wmo', 'yol', 'ucak', 'c28', 'italya', 'teyit']) if (m[id]) o[id] = m[id]; D.h.metin[l] = o; }
fs.writeFileSync(P + 'seyahatim/veri/seyahatim.json', JSON.stringify(D));
fs.writeFileSync(P + 'seyahatim/seyahatim.html', fs.readFileSync(__dirname + '/template.html', 'utf8'));
console.log('ok veri', (fs.statSync(P + 'seyahatim/veri/seyahatim.json').size / 1024).toFixed(1) + ' KB');
