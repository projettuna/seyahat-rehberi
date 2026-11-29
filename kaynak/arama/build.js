// Site araması: modül verilerinden indeks üretir, motorla birlikte tek dosyaya yazar → arama/arama.js
// Kullanım: node arama/kaynak/build.js  (rehber build.js'den önce). Veri kaynağı modüllerin kendi JSON'larıdır.
const fs = require('fs');
const P = '/mnt/project-files/';
const J = f => JSON.parse(fs.readFileSync(P + f, 'utf8'));
const LANGS = ['tr','en','de','fr','nl','es','it','ru','ar','zh','ja'];

const TR = J('vize/turk-vatandaslari.json').ulkeler, GI = J('vize/turkiyeye-giris.json').ulkeler;
const BAS = J('basvuru/ulkeler.json').ulkeler.map(u => u.iso.toUpperCase());
const KT = J('konsolosluk/yurtdisindaki-turk-temsilcilikleri.json').ulkeler, KY = J('konsolosluk/turkiyedeki-yabanci-temsilcilikler.json').ulkeler;
const TAV = Object.keys(J('tavsiye/tavsiyeler.json').ulkeler);

// Ülkeler: tüm veri setlerinin birleşimi. a=Türkçe resmi ad, t=Türk vatandaşı durumu, ts=süre, g=ziyaretçi durumu, gs=süre, f=olanaklar
const C = {};
const get = iso => (C[iso = String(iso).toUpperCase()] = C[iso] || {i: iso, f: ''});
TR.forEach(u => { const c = get(u.iso); c.a = u.ulke; c.t = u.durum; if (u.sure) c.ts = u.sure; });
GI.forEach(u => { const c = get(u.iso); c.e = u.ulke_en; c.g = u.durum; if (u.sure) c.gs = u.sure; });
BAS.forEach(i => get(i).f += 'b');
KT.forEach(u => get(u.iso).f += 'k');
KY.forEach(u => get(u.iso).f += 'y');
TAV.forEach(i => get(i).f += 'v');
get('TR').f += 'y';
// Ülke sayfası (#ulke-xx) olan ülkeler: rehber/kaynak/ulkeler-ozet.json (tasarım/içerik üretir)
try { Object.keys(J('rehber/kaynak/ulkeler-ozet.json').ulkeler).forEach(i => { if (C[i.toUpperCase()]) C[i.toUpperCase()].f += 'u'; }); } catch (e) { console.warn('ulkeler-ozet.json okunamadı'); }
const ULKE = Object.values(C).filter(c => /^[A-Z]{2}$|^KKTC$/.test(c.i));

// İçerik maddeleri (11 dil, başlık + kısa metin)
const ICERIK = [];
const ekle = (dosya, liste, href) => { const d = J(dosya); d[liste].forEach(m => {
  const t = {}; LANGS.forEach(l => { const x = (d.metin[l] || {})[m.id]; if (x) t[l] = [x[0], String(x[1] || '').replace(/\s+/g, ' ').slice(0, 220)]; });
  ICERIK.push({h: href(m), t, m: dosya.split('/')[0]}); });
  return d; };
const MODAD = {};
for (const [dosya, liste, href] of [
  ['kontrol/kontrol.json', 'maddeler', () => '#kontrol'],
  ['pratik/pratik.json', 'maddeler', m => '#pratik' + (m.sekme === 'yakit' ? '-yakit' : '')],
  ['hava/hava.json', 'maddeler', m => '#hava' + (m.sekme === 'grev' ? '-grev' : '')],
  ['saglik/saglik.json', 'maddeler', m => '#saglik' + (m.sekme === 'asi' ? '-asi' : '')],
  ['esim/esim.json', 'notlar', () => '#esim']]) {
  const d = ekle(dosya, liste, href), k = dosya.split('/')[0]; MODAD[k] = {};
  LANGS.forEach(l => { const u = (d.metin[l] || {})._ui; if (u) MODAD[k][l] = u.h1 || u.t || u.title || ''; });
}

const veri = {ulke: ULKE, icerik: ICERIK, modad: MODAD};
const motor = fs.readFileSync(__dirname + '/motor.js', 'utf8');
const out = '/* VeroTrip arama: üretildi ' + new Date().toISOString().slice(0, 10) + ' — kaynak arama/kaynak/ */\n(function(){var VERI=' + JSON.stringify(veri).replace(/<\//g, '<\\/') + ';\n' + motor + '\n})();\n';
fs.writeFileSync(P + 'arama/arama.js', out);
console.log('ok', ULKE.length, 'ülke,', ICERIK.length, 'madde,', (out.length / 1024).toFixed(1) + ' KB');
