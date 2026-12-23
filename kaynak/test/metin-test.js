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
    // Fiyat alanı bütün dillerde aynı metindir; sayı ayraçsız ve noktalı ondalıkla yazılır (13000 KRW, 7.10 €), site gösterirken dile göre biçimler (fyD).
    if (typeof x.deger === 'string') for (const t of x.deger.match(/\d[\d.,]*\d/g) || [])
      if (!/^\d{1,2}\.\d{1,2}\.\d{4}$/.test(t) && (!/^\d+(\.\d+)?$/.test(t) || (/^[1-9]\d*\.\d{3}$/.test(t) && !/BHD|KWD|OMR|JOD|TND|LYD|\bDT\b/.test(x.deger))))
        h.push([yol + '.deger', '-', 'fiyat ayraçsız yazılır (13000 KRW, 7.10 €); binlik ayracı ve virgüllü ondalık olmaz', x.deger]);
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
// PDF rehberin arayüz cümleleri: 11 dilin hepsinde bulunsun, hitap rehber metniyle aynı olsun (siz / usted / voi / 您); ortak ETIAS uyarısı da her dilde
// Testte ve yayında dosyanın adı özetlidir (kaynak/yayin/ad-hash.js): vt.kaynak.js ya da vt.<özet>.js
const APP = path.join(__dirname, '../../app'), VT = fs.readFileSync(path.join(APP, fs.readdirSync(APP).find(f => /^vt\.(kaynak|[0-9a-f]+)\.js$/.test(f))), 'utf8'), DILLER = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'];
const SEN = {tr: /\b(ülkenin buradaki|pasaportunu|verini)(?![\wçğıöşüzn])/, es: /\b(tu|tus|elige|consulta)\b/, it: /\b(tuo|tua|tuoi|tue|scegli|verifica|acquisti)\b/, zh: /你/, de: /\b(du|dein\w*)\b/i, fr: /\b(tu|ton|ta|tes)\b/, nl: /\b(je|jouw|jij)\b/};
const nesne = (ad, desen) => { const m = VT.match(desen); if (!m) { hata.push(['app/vt.kaynak.js ', ad, '-', 'metin bulunamadı', '']); return []; }
  const o = Function('return (' + m[1] + ')')(); return o.metin && o.ceza ? [[ad + '.metin', o.metin], [ad + '.ceza', o.ceza]] : [[ad, o]]; };
const PDF_UI = [...nesne('ETIAS_H', /const ETIAS_H = (\{.*\});/), ...['pgTmsGenel', 'temsilYok', 'pgPlanD', 'pgNot'].flatMap(k => nesne(k, new RegExp('\\b' + k + ':\\s*(\\{[^{}]*\\})'))),
  ...['adD', 'printNote'].map(k => [k, Object.fromEntries([...VT.matchAll(new RegExp('"' + k + '":"((?:[^"\\\\]|\\\\.)*)"', 'g'))].map((m, i) => [DILLER[i], m[1]]))])];
for (const [ad, o] of PDF_UI) for (const l of DILLER) {
  if (!o[l]) hata.push(['app/vt.kaynak.js ', ad, l, 'çeviri eksik', '']);
  else if (SEN[l] && SEN[l].test(o[l])) hata.push(['app/vt.kaynak.js ', ad, l, 'hitap rehberle aynı değil', o[l]]);
}
// Vize metinleri 11 dilde: "Nasıl başvurulur" kutusu ve Dışişleri'nin yabancılar için giriş metni (İngilizcesi değişen metnin çevirisi yenilenir)
const VERI = path.join(__dirname, '../../veri'), oku = f => JSON.parse(fs.readFileSync(path.join(VERI, f), 'utf8'));
for (const [iso, u] of Object.entries(oku('basvuru-yolu.json').ulkeler)) for (const a of ['n', 'u', 's']) if (u[a]) for (const l of DILLER)
  if (!u[a][l]) hata.push(['basvuru-yolu ', iso + '.' + a, l, 'çeviri eksik', u[a].en]);
const ozet = s => { let x = 5381; for (let i = 0; i < s.length; i++) x = (Math.imul(x, 33) ^ s.charCodeAt(i)) >>> 0; return x.toString(16); };
const GIRIS = Object.entries(JSON.parse(VT.match(/^const ULKE = (\{.*\});?$/m)[1]).ulkeler).filter(([, u]) => u.vg && u.vg[2]);
if (GIRIS.length < 150) hata.push(['app/vt.kaynak.js ', 'ULKE.vg', '-', 'Türkiye’ye giriş metinleri okunamadı', '']);
for (const l of DILLER) if (l !== 'en') { const g = oku('mfa-ceviri/' + l + '.json').g || {};
  for (const [iso, u] of GIRIS) if (!g[ozet(u.vg[2])]) hata.push(['mfa-ceviri ', iso, l, 'çeviri eksik (kaynak/vize/resmi-ceviri/yabanci)', u.vg[2]]); }
// "İlk 60 saniye" kutusu kısa acil numaraların etiketini dokuz dilde I60E sözlüğünden alır; sözlükte olmayan etiketin numarası o dillerde hiç görünmez (denetim 23.12.2026).
const I60E_T = Function('return (' + (VT.match(/^const I60E = (\{.*?\})(?=, I60T = )/m) || [, '{}'])[1] + ')')();
for (const f of dosya) for (const n of ((JSON.parse(fs.readFileSync(path.join(KLASOR, f), 'utf8')).acil || {}).numaralar || [])) { const en = (n.metin || {}).en || '';
  if (/^\d{2,4}$/.test(String(n.no || '')) && DILLER.some(l => l !== 'tr' && l !== 'en' && !((I60E_T[en] || I60E_T[en.replace(/ \(.*$/, '')] || {})[l])))
    hata.push([f.slice(0, 2) + ' ', 'acil.numaralar ' + n.no, '-', 'etiketin dokuz dildeki karşılığı app/vt.kaynak.js I60E sözlüğünde yok', en]); }
hata.forEach(([u, yol, l, k, m]) => console.log('HATA ' + u + yol + ' [' + l + '] ' + k + (m ? ': ' + m.slice(0, 140) : '')));
console.log('Metin testi: ' + dosya.length + ' ülke, ' + hata.length + ' hata');
process.exit(hata.length || !dosya.length ? 1 : 0);
