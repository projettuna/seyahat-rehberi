// veri/ulke-rehber/pdf.json okuru (vt.js pdfSur ile aynı kural): {<dil>: [eksiksiz ülkeler], eksik: {<dil>: {<ISO>: [dosyası henüz yüklenmemiş şehirler, "" = ülke rehberi]}}}.
// Yeni şehir eklenince ülkenin hazır şehirleri inmeye devam eder; hiç dosyası olmayan ülke iki listede de yoktur.
'use strict';
const sehir = (iso, dosya, l) => dosya.slice(`VeroTrip-${iso}`.length, -`-${l}.pdf`.length).replace(/-tc$/, '').replace(/^-/, '');
const hazir = (p, l, iso, id) => { const e = ((p.eksik || {})[l] || {})[iso]; return (p[l] || []).includes(iso) || !!e && !e.includes(id); };
// liste: [[ISO, dosya], ...] (pdf-uret.js LISTE=2), v: sürümde duran dosya adları. Şehrin bütün dosyaları (Türk pasaportuna özel olan dahil) duruyorsa hazırdır.
const dizin = (liste, v, l) => { const u = {}; for (const [iso, d] of liste) { const id = sehir(iso, d, l); u[iso] = u[iso] || {}; u[iso][id] = u[iso][id] !== false && v.has(d); }
  const tam = [], eksik = {}; for (const iso of Object.keys(u).sort()) { const y = Object.keys(u[iso]).filter(i => !u[iso][i]); if (!y.length) tam.push(iso); else if (y.length < Object.keys(u[iso]).length) eksik[iso] = y; } return {tam, eksik}; };
module.exports = {sehir, hazir, dizin};
