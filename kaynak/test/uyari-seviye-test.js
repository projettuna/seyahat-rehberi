// Ülke sayfası metninde yazan uyarı seviyesi, seviye kaydıyla (kaynak/tavsiye/tavsiyeler.json) aynı mı? (2.01.2027:
// kayıt ABD 4'e çıkmışken sayfalar "3. düzey" diyordu.) Kullanım: node kaynak/test/uyari-seviye-test.js [depo]
const fs = require('fs'), path = require('path');
const R = process.argv[2] || path.join(__dirname, '..', '..');
const J = p => JSON.parse(fs.readFileSync(path.join(R, p), 'utf8'));
const N = J('kaynak/tavsiye/tavsiyeler.json').ulkeler;
const DILLER = 'de fr nl es it ru ar zh ja'.split(' ');
const BOLGE = /these areas|those areas/i; // yalnız bir bölgenin seviyesini anlatan cümle
const SEVIYE = /(?:Stufe|[Nn]iveau|[Nn]ivel|[Ll]ivello|[Уу]ровн?[а-я]*|المستوى|レベル)[^\d.。]{0,14}([1-4])|([1-4])(?:\.|-?го|-?й|-му)?\s*(?:düzey|级|級)/g;
function* metinler(o, yol) {
  if (Array.isArray(o)) for (let i = 0; i < o.length; i++) yield* metinler(o[i], `${yol}[${(o[i] && o[i].id) || i}]`);
  else if (o && typeof o === 'object') {
    if (typeof o.en === 'string') yield [yol, o];
    for (const k in o) if (k !== 'en') yield* metinler(o[k], `${yol}.${k}`);
  }
}
const hata = []; let bakilan = 0;
for (const f of fs.readdirSync(path.join(R, 'veri/ulke-rehber')).filter(f => /^[A-Z]{2}\.json$/.test(f))) {
  const iso = f.slice(0, 2), v = N[iso] || {};
  let ceviri = null;
  for (const [yol, m] of metinler(J('veri/ulke-rehber/' + f), '')) {
    const abd = [];
    for (const c of m.en.split(/(?<=[.!?])\s+/)) {
      if (!/\bUS\b|United States/.test(c) || BOLGE.test(c)) continue;
      for (const x of c.matchAll(/Level ([1-4])/g)) abd.push(+x[1]);
      if (/\bUS (says |advises )?(to )?reconsider(ing)? travel/.test(c)) abd.push(3);
      if (/\bUS (says |advises )?do not travel/.test(c)) abd.push(4);
    }
    const yaz = s => hata.push(`${iso} ${yol}: ${s} | ${m.en.slice(0, 160)}`);
    if (abd.length && v.us) {
      bakilan++;
      const n = Math.max(...abd);
      if (n !== v.us[0]) yaz(`metin ABD ${n}, kayıt ${v.us[0]}`);
      if (!ceviri) ceviri = DILLER.map(l => [l, J(`veri/ulke-rehber/ceviri/${l}/${f}`)]);
      for (const [l, s] of [['tr', m.tr], ...ceviri.map(([l, c]) => [l, c[m.en]])]) {
        const d = [...(s || '').matchAll(SEVIYE)].map(x => +(x[1] || x[2]));
        if (d.length && !d.includes(n)) yaz(`${l} çevirisinde seviye ${d.join(',')}, İngilizcede ${n}`);
      }
    }
    // Kanada: yalnız ülkenin tamamı için kurulan cümle (bölge adıyla süren cümle sayılmaz)
    if (v.ca) for (const c of m.en.split(/(?<=[.!?])\s+/)) {
      const x = c.match(/\bCanada\b[^.;]{0,25}?\b(?:avoid(?:ing)?|advises? against) (all|non-essential) travel(?: to the (?:whole )?country| because [^.]*)?(?=[.,])/);
      if (!x) continue;
      bakilan++;
      const n = x[1] === 'all' ? 3 : 2;
      if (n !== v.ca[0]) yaz(`metin Kanada ${n}, kayıt ${v.ca[0]}`);
    }
  }
}
for (const h of hata) console.log('✗ ' + h);
console.log(`uyarı seviyesi testi: ${bakilan} cümle, ${hata.length} uyumsuz`);
process.exit(hata.length ? 1 : 0);
