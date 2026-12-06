// Ülke sayfaları için özet: içerik thread'inin JSON'larını YALNIZCA OKUR, rehber/kaynak/ulkeler-ozet.json üretir.
// Kullanım: node rehber/kaynak/ulke-ozet.js  (build.js bunu otomatik çağırır)
const fs = require('fs'); const P = '/mnt/project-files/';
const J = f => { try { return JSON.parse(fs.readFileSync(P + f, 'utf8')); } catch (e) { return null; } };
const vt = J('vize/turk-vatandaslari.json'), vg = J('vize/turkiyeye-giris.json'), bv = J('basvuru/ulkeler.json'),
      tk = J('konsolosluk/yurtdisindaki-turk-temsilcilikleri.json'), yk = J('konsolosluk/turkiyedeki-yabanci-temsilcilikler.json'),
      tv = J('tavsiye/tavsiyeler.json'), pt = J('vize/pasaport-turleri.json'), sg = J('saglik/saglik.json'), ek = (J('ulke/ulke-bilgi.json') || {}).ulkeler || {};
const SCH = 'AT BE CZ DK EE FI FR DE GR HU IS IT LV LI LT LU MT NL NO PL PT SK SI ES SE CH HR BG RO'.split(' ');
const EU = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ');
const SILA = 'DE AT SI HR RS BG HU RO IT GR'.split(' ');
const O = {};
const u = iso => (O[iso] = O[iso] || {});
(vt?.ulkeler || []).forEach(x => { if (!x.iso || x.iso.length !== 2) return; Object.assign(u(x.iso), {ad: x.ulke, vt: [x.durum, x.sure_metin || null, x.resmi_metin]}); });
(vg?.ulkeler || []).forEach(x => { if (!x.iso || x.iso.length !== 2) return; Object.assign(u(x.iso), {en: x.ulke_en, vg: [x.durum, x.sure && x.sure.gun || null, x.resmi_metin_en]}); });
(bv?.ulkeler || []).forEach(x => { u(x.iso).bv = {nereye: x.nereye, en: (x.nereye_i18n || {}).en, i18n: x.nereye_i18n || {}, araci: x.araci && x.araci.ad, resmi: x.resmi}; });
(tk?.ulkeler || []).forEach(x => { if (x.iso) u(x.iso).tk = x.temsilcilikler.map(t => t.ad_i18n && t.ad_i18n.en ? [t.ad, t.tur, t.web, t.ad_i18n.en] : [t.ad, t.tur, t.web]); });
(yk?.ulkeler || []).forEach(x => { if (x.iso) u(x.iso).yk = x.temsilcilikler.map(t => [t.tur, t.s]); });
// Pasaport türleri (içerik: vize/pasaport-turleri.json): pt = {hususi:[durum, kaynak, not], ...}; bilgi_yok olanlar atlanır.
(pt?.ulkeler || []).forEach(x => { if (!x.iso || x.iso.length !== 2 || !O[x.iso]) return; const r = {};
  ['hususi', 'hizmet', 'diplomatik'].forEach(t => { const v = (x.turler || {})[t]; if (v && v.durum && v.durum !== 'bilgi_yok') r[t] = [v.durum, v.kaynak || null, v.not || null]; });
  if (Object.keys(r).length) O[x.iso].pt = r; });
// Türkiye de bir ülke sayfasıdır (Tuna 6.12): yabancı pasaportla Türkiye kartı eski vize sayfasına değil /ulke-tr/ rehberine gider. vt/vg yoktur; giriş kuralı ziyaretçinin pasaportunun vg'sinden gelir.
Object.assign(u('TR'), {ad: 'Türkiye', en: 'Türkiye', ara: 'Turkey Turkiye Türkei Turquie Turquía Turchia Turkije Турция تركيا 土耳其 トルコ'});
Object.entries(tv?.ulkeler || {}).forEach(([iso, x]) => { if (O[iso] && x.us) u(iso).tv = [x.us[0], x.us[1]]; });
(sg?.cdc || []).forEach(c => (c.yer || []).forEach(iso => { if (O[iso]) (u(iso).sg = u(iso).sg || []).push([c.lv, c.t]); }));
Object.keys(O).forEach(iso => { const o = O[iso];
  if (SCH.includes(iso)) o.sch = 1; if (EU.includes(iso)) o.eu = 1; if (SILA.includes(iso)) o.sila = 1;
  if (iso === 'GR' || iso === 'BG') o.kapi = 1; if (iso === 'GR') o.ada = 1;
  if (ek[iso]) o.ek = ek[iso]; });
const FTEK = {}; // listede olmayan ülkeler (ör. TR) için fotoğraf
// Ülke fotoğrafları (Tasarım: depo foto/ iş akışı çıktısı, rehber/foto/fotolar.json): ft = [yer, sahip, lisans, lisans_url, commons sayfası]
Object.entries((J('rehber/foto/fotolar.json') || {}).ulkeler || {}).forEach(([iso, f]) => { const ft = [f.yer, f.sahip, f.lisans, f.lisans_url, f.sayfa]; if (O[iso]) O[iso].ft = ft; else FTEK[iso] = ft; if (iso === 'TR') FTEK.TR = ft; });
const PT = pt ? {turler: Object.fromEntries(Object.entries(pt.turler).map(([k, v]) => [k, {renk: v.renk, ad: v.ad}])), kaynaklar: pt.kaynaklar, kanun: pt.kanun, son_kontrol: pt.son_kontrol} : null;
// Ortaklık kutuları (Ticaret: rehber/kaynak/ortaklar.json); yalnızca aktif olanlar
const ORT = ((J('rehber/kaynak/ortaklar.json') || {}).ortaklar || []).filter(o => o.aktif);
const out = {ort: ORT, pt: PT, son_kontrol: [vt, vg, bv, tk, yk, tv, sg].map(x => x && x.son_kontrol).filter(Boolean).sort().pop(), ulkeler: O, ftek: FTEK};
fs.writeFileSync(__dirname + '/ulkeler-ozet.json', JSON.stringify(out));
console.log('ülke özeti:', Object.keys(O).length, 'ülke,', Math.round(JSON.stringify(out).length / 1024), 'KB');
