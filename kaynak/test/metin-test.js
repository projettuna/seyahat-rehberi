// Metin kalitesi testi (içerik denetimi 22.12.2026): ülke rehberi metinlerinde bir kez düzeltilen kalıplar geri gelmesin.
// Metin ziyaretçiye seslenir; kaynağın ne "saydığını" anlatmaz, rehberin kendini anlatmaz, bilgi yoksa "tutar yok" yazmaz.
// Tarayıcı istemez. Çalıştırma: node kaynak/test/metin-test.js
const fs = require('fs'), path = require('path');
const KLASOR = path.join(__dirname, '../../veri/ulke-rehber'), CEP_SINIR = 330;

// [kural, desen]: her metinde aranır
const KALIP = [
  ['boş yer tutucu', /(^|\s)yok yaş|\bno-?ne years\b|\byok year|\bundefined\b|\[object|\bNaN\b|\bTODO\b|\bnull\b/],
  ['rehber kendini anlatıyor', /^Bu (kısa )?rehber\b|^This (short )?guide\b|ilk sürüm|first version of this/i],
  ['"tutar yok" cümlesi', /resm[iî] sayfada tutar yok|no amount (is )?(given )?on the official page/i],
  ['kaynağı anlatıyor', /resm[iî] (portal|site|sayfa|turizm sitesi)\S* [^.]{0,80}(sayıyor|öneriyor|anlatıyor)|the official (portal|site|page) (lists|counts|recommends)\b/i],
  ['boşluk veya noktalama', / {2,}| [,;](?=\s)|,,|\.\.(?!\.)|\(\s*\)/],
];
const TANITIM = /bilgiler .{0,80}dayanır|information (here )?is based on/i;

function denetle(ad, d) {
  const h = [];
  (function gez(x, yol) {
    if (typeof x === 'string') return;
    if (Array.isArray(x)) return x.forEach((y, i) => gez(y, yol + '[' + (y && y.id || i) + ']'));
    if (!x || typeof x !== 'object') return;
    if (typeof x.tr === 'string' && typeof x.en === 'string') {
      for (const l of ['tr', 'en']) {
        if (!x[l].trim() && (x.tr + x.en).trim()) h.push([yol, l, 'bir dil boş', '']);
        for (const [k, r] of KALIP) if (r.test(x[l])) h.push([yol, l, k, x[l]]);
        if (/tanitim|ozet/.test(yol) && TANITIM.test(x[l])) h.push([yol, l, 'rehber kendini anlatıyor', x[l]]);
        if (/^\.zengin\.cep\b/.test(yol) && x[l].length > CEP_SINIR) h.push([yol, l, 'cep notu ' + x[l].length + ' karakter (en çok ' + CEP_SINIR + ')', x[l]]);
      }
      return;
    }
    for (const k in x) if (k !== 'kaynak') gez(x[k], yol + '.' + k);
  })(d, '');
  return h.map(y => [ad, ...y]);
}
const dosya = fs.readdirSync(KLASOR).filter(f => /^[A-Z]{2}\.json$/.test(f)).sort();
const hata = dosya.flatMap(f => denetle(f.slice(0, 2), JSON.parse(fs.readFileSync(path.join(KLASOR, f), 'utf8'))));
// Araç modülleri: kendini deneme sürümü diye tanıtan ya da "sonraki sürümde" diye söz veren metin kalmasın
const MODUL = path.join(__dirname, '../../app/m'), DENEME = /prototi?p\w*|прототип|原型|プロトタイプ|نموذج أولي|sonraki sürüm\S*|later version|späteren Version|version ultérieure/i;
for (const f of fs.readdirSync(MODUL).filter(f => f.endsWith('.html'))) {
  const s = fs.readFileSync(path.join(MODUL, f), 'utf8'), m = s.replace(/\.prototype\b/g, '').match(DENEME);
  if (m) hata.push(['app/m/' + f, '', '-', 'deneme sürümü ifadesi', m[0]]);
}
hata.forEach(([u, yol, l, k, m]) => console.log('HATA ' + u + yol + ' [' + l + '] ' + k + (m ? ': ' + m.slice(0, 140) : '')));
console.log('Metin testi: ' + dosya.length + ' ülke, ' + hata.length + ' hata');
process.exit(hata.length || !dosya.length ? 1 : 0);
