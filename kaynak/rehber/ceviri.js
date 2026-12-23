// Rehber çevirileri (22.12.2026, Tuna "kullanıcı hangi dilde görüntülüyorsa cep rehberi o dilde insin").
// Türkçe ve İngilizce metin veri/ulke-rehber/<ISO>.json içindedir. Öbür 9 dil: veri/ulke-rehber/ceviri/<dil>/<ISO>.json = {İngilizce metin: çeviri}.
// Anahtar İngilizce metnin kendisidir: metin düzeltilince eski çeviri kullanılmaz (sayfada ve PDF'te güncel İngilizcesi çıkar), "cikar" yeni metni yeniden ister.
//   node kaynak/rehber/ceviri.js durum [dil]                 dil × ülke eksik metin sayısı
//   node kaynak/rehber/ceviri.js cikar <dil> <ISO,ISO> <dosya>  çevrilecek metinleri "no<TAB>İngilizce" satırları olarak yazar (o dilde daha önce çevrilmiş aynı metin kendiliğinden alınır)
//   node kaynak/rehber/ceviri.js ekle <dil> <ISO,ISO> <kaynak dosya> <çeviri dosyası>  "no<TAB>çeviri" satırlarını denetler ve yazar; sorunlu satır yazılmaz, listelenir
//   node kaynak/rehber/ceviri.js dizin [dil]                 index.json (biten ülkeler, şehir adları); ekle bunu kendisi yapar
//   node kaynak/rehber/ceviri.js denetle                     bütün çeviriler: rakam, saat, adres, biçim, karışmış dil (PR testi)
//   node kaynak/rehber/ceviri.js sayfa                       yayın/test: çevirisi biten ülkelerin o dildeki şehir sayfaları (depoya yazılmaz; ad-hash.js çağırır)
'use strict';
const fs = require('fs'), path = require('path');
const V = 'veri/ulke-rehber', C = V + '/ceviri', DIL = ['de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'];
const oku = f => JSON.parse(fs.readFileSync(f, 'utf8')), varmi = f => fs.existsSync(f);
const vt = fs.readFileSync('app/' + fs.readdirSync('app').find(f => /^vt\.[0-9a-z]+\.js$/.test(f)), 'utf8');
const cvGez = new Function(vt.match(/\/\*CEVIRI-GEZ\*\/([\s\S]*?)\/\*CEVIRI-GEZ-SON\*\//)[1] + ';return cvGez;')(); // sitedeki gezinti işlevinin aynısı
const ISO = fs.readdirSync(V).filter(f => /^[A-Z]{2}\.json$/.test(f)).map(f => f.slice(0, 2)).sort();
const metinler = (iso, l) => { const s = new Set(); cvGez(oku(`${V}/${iso}.json`), l, (o, k, e) => s.add(e)); return [...s]; };
const sozluk = (l, iso) => varmi(`${C}/${l}/${iso}.json`) ? oku(`${C}/${l}/${iso}.json`) : {};
const eksik = (l, iso) => { const d = sozluk(l, iso); return metinler(iso, l).filter(e => !d[e]); };

// ---- denetim: rakam, bağlantı ve biçim çeviride değişmemeli ----
const AR = '٠١٢٣٤٥٦٧٨٩';
const duz = s => s.replace(/[٠-٩]/g, c => AR.indexOf(c)).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
// "9.30 pm" → 2130 gibi: 12 saatlik İngilizce saat, çeviride 24 saatlik yazılabilir.
const sayilar = (s, en) => { s = duz(s); const o = [];
  if (en) s = s.replace(/\b(\d{1,2})(?:[:.](\d\d))?(?:\s*[–-]\s*(\d{1,2})(?:[:.](\d\d))?)?\s*([ap])\.?m\b\.?/gi, (m, h, d, h2, d2, a) => { const c = (x, y) => ((+x % 12) + (/p/i.test(a) ? 12 : 0)) + (y ? ':' + y : '');
    o.push(h2 ? {k: [h, d, h2, d2].filter(Boolean).map(Number), alt: [c(h, d), c(h2, d2)].join(':').split(':').map(Number), alt2: [h, d].filter(Boolean).map(Number).concat(c(h2, d2).split(':').map(Number))} : {k: [h, d].filter(Boolean).map(Number), alt: c(h, d).split(':').map(Number)}); return ' '; });
  const t = (s.replace(/(\d)[\s\u00a0\u202f](?=\d{3}(?!\d))/g, '$1').replace(/(\d)[.,'’](?=\d{3}(?!\d))/g, '$1').match(/\d+/g) || []).map(Number);
  return {t, o}; };
// Yazıyla da yazılabilen küçük sayılar ve :00 eki serbest: karşılaştırma 0'lar atılarak yapılır; 1-12 arası İngilizcede rakam yoksa çeviride fazladan görünebilir.
const cok = a => { const m = {}; a.forEach(x => { if (x) m[x] = (m[x] || 0) + 1; }); return m; };
const rakamFark = (en, c) => { const a = sayilar(en, 1), b = cok(sayilar(c).t), A = cok(a.t), eks = [];
  for (const k in A) { const n = A[k] - (b[k] || 0); if (n > 0) eks.push(k); else b[k] -= A[k]; }
  for (const g of a.o) { const al = [g.k, g.alt, g.alt2].filter(Boolean).find(x => x.filter(Boolean).every(y => (b[y] || 0) > 0)); if (al) al.filter(Boolean).forEach(y => b[y]--); else eks.push('saat ' + g.k.join(':')); }
  const fazla = Object.keys(b).filter(k => b[k] > 0 && (+k > 12 || A[k]));
  return {eks, fazla: fazla.filter(k => !(a.o.length && +k <= 24))}; };
const yuzyil = /\b\d{1,2}(?:st|nd|rd|th)[- ]centur/i;
const YAZI = {ru: /[а-я]/i, ar: /[\u0600-\u06ff]/, zh: /[\u4e00-\u9fff]/, ja: /[\u3040-\u30ff\u4e00-\u9fff]/};
const AY = 'January February March April May June July August September October November December'.split(' ');
const sorun = (l, en, c) => { const s = [];
  if (!c || !c.trim()) return ['boş'];
  if (/[\t\n\r\u2063]|<[a-z/]/i.test(c)) s.push('biçim karakteri');
  // Çince ve Japoncada ay adı rakamla yazılır (4月): sayım dışı tutulur, İngilizcedeki aylarla ayrıca karşılaştırılır.
  if (l === 'zh' || l === 'ja') { const ay = duz(c).match(/\d{1,2}(?=\s*月)/g) || []; AY.forEach((a, i) => { if (a !== 'May' && en.includes(a) && ay.length && !ay.some(x => +x === i + 1)) s.push('ay ' + a); });
    if (AY.some(a => en.includes(a))) c = duz(c).replace(/\d{1,2}(\s*月)/g, '$1'); }
  const {eks, fazla} = rakamFark(en, /24[- ]hour|24\/7|around the clock/i.test(en) ? c.replace(/\b24 (?:heures |ore )?(?:sur|su) 24\b/i, '24') : c); // Romen rakamıyla yüzyıl (fr/es/it/ru) serbest
  if (eks.length && !(yuzyil.test(en) && /\b[IVX]{1,5}(?:er|e)?\b/.test(c))) s.push('eksik rakam ' + eks.join(', '));
  if (fazla.length) s.push('fazla rakam ' + fazla.join(', '));
  const u = t => (t.match(/\b(?:https?:\/\/|www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|org|net|gov|eu|gr|int|info|fr|de|it|es|uk|tr|va)(?:\/[^\s,;)。、）]*)?/gi) || []).map(x => x.replace(/[.]$/, '').toLowerCase());
  const U = u(c); u(en).forEach(x => { if (!U.includes(x)) s.push('adres ' + x); });
  ['€', '£', '$', '°'].forEach(x => { if (en.includes(x) && !c.includes(x) && !(x === '€' && /евро|يورو|欧元|ユーロ|Euro/i.test(c)) && !(x === '£' && /фунт|جنيه|英镑|ポンド/.test(c)) && !(x === '$' && /долл|دولار|美元|加元|澳元|ドル|元/.test(c)) && !(x === '°' && /℃|度|درجة/.test(c))) s.push('işaret ' + x); });
  if (YAZI[l] && en.length > 40 && !YAZI[l].test(c)) s.push('çevrilmemiş');
  if (!YAZI[l] && en.length > 60 && en === c) s.push('çevrilmemiş');
  if (l !== 'zh' && l !== 'ja' && en.length > 60 && c.length < en.length * 0.5) s.push('çok kısa');
  if ((l === 'zh' || l === 'ja') && en.length > 60 && c.length < en.length * 0.17) s.push('çok kısa');
  if (l === 'zh' && /[\u3040-\u309f]/.test(c)) s.push('Japonca harf');
  if (/[ğşı]/.test(c) && !/[ğşı]/.test(en)) s.push('Türkçe harf');
  return s; };

const dizin = l => { const f = `${C}/${l}/index.json`, eski = varmi(f) ? oku(f) : {}, ulkeler = [], sehir = {};
  // Biten ülke: bütün metinleri çevrili. Bir kez bitince, sonradan değişen birkaç metin (en çok %10) ülkeyi listeden düşürmez; o metinler İngilizce görünür.
  for (const iso of ISO) { const d = sozluk(l, iso); if (!Object.keys(d).length) continue; const t = metinler(iso, l), e = t.filter(x => !d[x]).length;
    if (e && !((eski.ulkeler || []).includes(iso) && e <= t.length * 0.1)) continue;
    ulkeler.push(iso); ((oku(`${V}/${iso}.json`).zengin || {}).bolgeler || []).forEach(b => { const a = b['ad_' + l] || d[b.ad_en]; if (b.sayfa && a) sehir[iso + ':' + b.id] = a.replace(/\s*[(（].*[)）]$/, ''); }); }
  fs.mkdirSync(`${C}/${l}`, {recursive: true});
  fs.writeFileSync(f, JSON.stringify({ulkeler, sehir}, null, 0) + '\n'); return ulkeler; };

const [, , is, ...a] = process.argv, liste = s => s.toUpperCase().split(',').filter(x => { if (!ISO.includes(x)) throw new Error('rehber yok: ' + x); return true; });
if (is === 'durum') {
  for (const l of a[0] ? [a[0]] : DIL) { const b = [], k = []; let n = 0; for (const iso of ISO) { const e = eksik(l, iso).length; n += e; (e ? k : b).push(e ? iso + ' ' + e : iso); }
    console.log(l + ': biten ' + b.length + '/' + ISO.length + (b.length ? ' (' + b.join(' ') + ')' : '') + ', eksik metin ' + n + (a[0] ? '\n' + k.join(' · ') : '')); }
} else if (is === 'cikar') {
  const [l, i, f] = a, hafiza = {}; ISO.forEach(x => Object.assign(hafiza, sozluk(l, x)));
  const yeni = new Set(); let al = 0;
  for (const iso of liste(i)) { const d = sozluk(l, iso); let n = 0; for (const e of eksik(l, iso)) if (hafiza[e]) { d[e] = hafiza[e]; n++; } else yeni.add(e);
    if (n) { al += n; yaz(l, iso, d); } }
  fs.writeFileSync(f, [...yeni].map((e, k) => (k + 1) + '\t' + e.replace(/\s+/g, ' ')).join('\n') + '\n');
  console.log(yeni.size + ' metin, ' + [...yeni].join('').length + ' harf → ' + f + (al ? ' (' + al + ' metin eski çeviriden alındı)' : ''));
} else if (is === 'ekle') {
  const [l, i, kf, cf] = a, sat = f => new Map(fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map(x => { const m = x.match(/^(\d+)\t(.*)$/); if (!m) { console.log('BİÇİM ' + f + ': ' + x.slice(0, 80)); return [null]; } return [m[1], m[2].trim()]; }));
  const K = sat(kf), T = sat(cf), h = new Map(); let kotu = 0;
  for (const [no, en] of K) { if (no === null) continue; const c = T.get(no); if (c === undefined) { kotu++; console.log(no + '\tYOK'); continue; } const s = sorun(l, en, c); if (s.length && !(process.env.KABUL || '').split(',').includes(no)) { kotu++; console.log(no + '\t' + s.join('; ') + '\n   EN ' + en + '\n   ' + l.toUpperCase() + ' ' + c); } else h.set(en, c); }
  for (const iso of liste(i)) { const d = sozluk(l, iso); for (const e of eksik(l, iso)) { const c = h.get(e.replace(/\s+/g, ' ')); if (c) d[e] = c; } yaz(l, iso, d); }
  const b = dizin(l); console.log(h.size + ' çeviri yazıldı, ' + kotu + ' sorunlu. ' + liste(i).map(x => x + (b.includes(x) ? ' bitti' : ' eksik ' + eksik(l, x).length)).join(', '));
  if (kotu) process.exitCode = 1;
} else if (is === 'dizin') (a[0] ? [a[0]] : DIL).forEach(l => console.log(l, dizin(l).join(' ')));
else if (is === 'denetle') {
  // Bilerek kabul edilen satırlar: ceviri/<dil>/kabul.json (İngilizce metin listesi).
  let n = 0, h = 0; for (const l of DIL) { const kf = `${C}/${l}/kabul.json`, kabul = new Set(varmi(kf) ? oku(kf) : []);
    const ix = varmi(`${C}/${l}/index.json`) ? oku(`${C}/${l}/index.json`) : null; if (!ix) { h++; console.log('::error::' + l + ' index.json yok'); continue; }
    ix.ulkeler.forEach(i => { if (!varmi(`${C}/${l}/${i}.json`)) { h++; console.log('::error::' + l + ' ' + i + ' dizinde var, dosyası yok'); } });
    for (const iso of ISO) for (const [en, c] of Object.entries(sozluk(l, iso))) { n++; const s = kabul.has(en) ? [] : sorun(l, en, c); if (s.length) { h++; if (h < 60) console.log('::error::' + l + ' ' + iso + ' ' + s.join('; ') + ' | ' + en.slice(0, 160) + ' | ' + c.slice(0, 160)); } } }
  console.log('Çeviri denetimi: ' + n + ' metin, ' + h + ' sorun'); process.exitCode = h ? 1 : 0;
} else if (is === 'sayfa') {
  const SEHIR = oku('kaynak/seo/metinler.json').sehir, duzHtml = t => t.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&amp;/g, '&');
  const KISA = oku('kaynak/seo/metinler.json').sehirKisa, gen = t => [...t].reduce((a, c) => a + (c.codePointAt(0) > 0x2e80 ? 2 : 1), 0);
  let n = 0; for (const l of DIL) { const f = `${C}/${l}/index.json`; if (!varmi(f)) continue; const ix = oku(f), esAd = {}; Object.values(ix.sehir).forEach(x => esAd[x] = (esAd[x] || 0) + 1);  // aynı adlı şehirlerin (Kingston/Kingstown: zh 金斯敦) başlığına ülke eklenir
    for (const iso of ix.ulkeler) for (const b of (oku(`${V}/${iso}.json`).zengin || {}).bolgeler || []) { if (!b.sayfa) continue;
      const u = `/${l}/ulke-${iso.toLowerCase()}/`, y = u + b.id + '/', h = y.slice(1) + 'index.html'; if (varmi(h)) continue;
      // Başlık ve açıklama şehrin kendisini anlatır (23.12.2026; önce "Tokio · VeroTrip" + ülke açıklamasıydı). Kalıplar: kaynak/seo/metinler.json "sehir".
      const ulke = fs.readFileSync(u.slice(1) + 'index.html', 'utf8'), ad = ix.sehir[iso + ':' + b.id] || b.ad_en, ulkeAd = duzHtml((ulke.match(/<meta name="description" content="([^":：]+?)\s*[:：]/) || [])[1] || '');
      if (!ulkeAd) throw new Error('ülke adı okunamadı: ' + u);
      const [uzun, acik] = SEHIR[l].map((k, i) => k.replace('{c}', !i && esAd[ad] > 1 ? ad + (/^(zh|ja)$/.test(l) ? '（' + ulkeAd + '）' : ' (' + ulkeAd + ')') : ad).replace('{u}', ulkeAd).replace('{y}', new Date().getUTCFullYear())), kac = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
      const bas = gen(uzun) > 70 && gen(ad) > 14 ? KISA[l].replace('{c}', ad).replace('{y}', new Date().getUTCFullYear()) : uzun;  // Google ~60 harften sonrasını keser
      const s = ulke.replace(/<title>.*?<\/title>/s, () => '<title>' + kac(bas) + '</title>').replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, (_, x) => x + kac(acik) + '"')
        .replace(/(<meta property="og:title" content=")[^"]*"/, (_, x) => x + kac(bas) + '"')
        .replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="https://verotrip.com' + y + '">').replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?/g, '')
        .replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="https://verotrip.com' + y + '">').replace(/<script type="application\/ld\+json">.*?<\/script>\n?/s, '')
        .replace(/window\.VT_PAGE=\{.*?\};/, () => 'window.VT_PAGE=' + JSON.stringify({path: y, key: `ulke-${iso.toLowerCase()}-${b.id}`, title: bas}).replace(/</g, '\\u003c') + ';');
      if (!s.includes(y)) throw new Error('kalıp tutmadı: ' + h);
      fs.mkdirSync(path.dirname(h), {recursive: true}); fs.writeFileSync(h, s); n++; } }
  // Yapısal veri (23.12.2026): 11 dilde her şehir sayfası Ana sayfa › Ülke › Şehir yolunu ve WebPage kaydını taşır; adlar sayfanın kendi başlığından okunur.
  let v = 0; for (const l of ['tr', 'en', ...DIL]) for (const d of fs.readdirSync(l).filter(x => /^ulke-[a-z]{2}$/.test(x))) {
    const uh = fs.readFileSync(`${l}/${d}/index.html`, 'utf8'), al = (h, r) => duzHtml((h.match(r) || [])[1] || ''), ev = (uh.match(/"position":1,"name":("(?:[^"\\]|\\.)*")/) || [])[1];
    for (const c of fs.readdirSync(`${l}/${d}`)) { const f = `${l}/${d}/${c}/index.html`; if (!varmi(f)) continue;
      const h = fs.readFileSync(f, 'utf8'); if (h.includes('http-equiv="refresh"') || h.includes('BreadcrumbList')) continue;
      const S = 'https://verotrip.com/', u = `${S}${l}/${d}/${c}/`, ac = al(h, /<meta name="description" content="([^"]*)"/), m = ac.match(/^(.+?)\s*[(（](.+?)[)）]\s*[:：]/), uAd = m && m[2]; if (!ev || !m) continue;
      const o = {'@context': 'https://schema.org', '@graph': [{'@type': 'BreadcrumbList', itemListElement: [[JSON.parse(ev), `${S}${l}/`], [uAd, `${S}${l}/${d}/`], [m[1], u]].map(([name, item], i) => ({'@type': 'ListItem', position: i + 1, name, item}))},
        {'@type': 'WebPage', '@id': u, url: u, name: al(h, /<title>([^<]*)<\/title>/), description: ac, inLanguage: l, isPartOf: {'@id': S + '#website'}, about: {'@type': 'TouristDestination', name: m[1], containedInPlace: {'@type': 'Country', name: uAd}}, dateModified: (h.match(/"dateModified": ?"([^"]+)"/) || [])[1]}]};
      const t = '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>\n';
      fs.writeFileSync(f, h.replace(/<script type="application\/ld\+json">.*?<\/script>\n?/s, '').replace(/<\/head>/, () => t + '</head>')); v++; } }
  console.log('Şehir yapısal verisi: ' + v);
  console.log('Çevrilmiş şehir sayfası: ' + n);
} else { console.error('Kullanım için dosyanın başına bakın'); process.exit(2); }
function yaz(l, iso, d) { const t = new Set(metinler(iso, l)), o = {}; Object.keys(d).filter(k => t.has(k)).sort().forEach(k => o[k] = d[k]); fs.mkdirSync(`${C}/${l}`, {recursive: true}); fs.writeFileSync(`${C}/${l}/${iso}.json`, JSON.stringify(o, null, 0).replace(/","/g, '",\n"') + '\n'); }
