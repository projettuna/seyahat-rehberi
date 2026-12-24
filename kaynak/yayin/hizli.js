// Sayfa hızı (24.12.2026, tasarım denetimi O6 ve O7). ad-hash.js en sonda çağırır; depodaki dosyalar değişmez.
// 1) Dil parçası: vt.js on bir dilin metnini birden taşıyordu. Her dil için app/d/vt.<özet>.<dil>.js üretilir; içinde yalnız o dil, yedek
//    olarak İngilizce ve Türkçe kalır. /<dil>/ altındaki sayfalar kendi parçasına bağlanır; kök sayfa ve 404 tam dosyayı kullanır.
//    Dil sözlüğü: anahtarlarının hepsi site dili olan, en az beş dilli ve içinde "en" ya da "tr" olan nesne. CEVIRI'de öbür dillerin yalnız adı ve yönü kalır (dil seçici).
// 2) Kapak: ülke sayfasında fotoğraf betik inene kadar görünmüyordu; aynı <img> boş #view içine baştan yazılır, betik çizince yerini kendi kapağına bırakır.
// 3) Yazı tipi: ilk ekranın yazı tipleri baştan istenir; metin sonradan genişleyip satır atlamaz.
// 4) İkinci deneme: yayın değişirken dağıtım sunucusu yeni dosyaya bir süre "bulunamadı" der ve bu yanıtı saklar. Betik ya da stil yüklenmezse
//    aynı dosya farklı adresle (?y=…) bir kez daha istenir; vt.js o da olmazsa 4 sn sonra sayfayı bir kez yeniler (yeniden denetim Y2).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIL = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'], DS = new Set(DIL);

// s[i] = "{" iken üst düzey anahtar/değer aralıklarını verir; nesne düz veri değilse (işlev, yayma, bölme, düzenli ifade) null.
function nesne(s, i) {
  const son = s.length, og = []; let k = i + 1;
  const bos = () => { while (k < son && /\s/.test(s[k])) k++; };
  const metin = () => { const q = s[k++]; while (k < son && s[k] !== q) { if (q === '`' && s[k] === '$' && s[k + 1] === '{') return false; k += s[k] === '\\' ? 2 : 1; } k++; return k <= son; };
  for (;;) {
    bos(); if (s[k] === '}') return {og, son: k + 1};
    const b = k; let ad;
    if (s[k] === '"' || s[k] === "'") { if (!metin()) return null; ad = s.slice(b + 1, k - 1); }
    else { while (/[\w$]/.test(s[k] || '')) k++; ad = s.slice(b, k); }
    bos(); if (!ad || s[k] !== ':') return null;
    k++; let d = 0;
    for (;;) {
      const c = s[k];
      if (c === undefined || c === '/' || c === ';') return null;
      if (c === '"' || c === "'" || c === '`') { if (!metin()) return null; continue; }
      if (c === '=' && s[k + 1] === '>') return null;
      if (d === 0 && (c === ',' || c === '}')) break;
      if (c === '{' || c === '[' || c === '(') d++; else if (c === '}' || c === ']' || c === ')') d--;
      k++;
    }
    og.push([ad, b, k]);
    if (s[k] === ',') k++;
  }
}
// Metin, yorum ve düzenli ifade içindeki "{" yanlış okunmasın diye yalnız bir değerin başlayabileceği yerdeki "{dil:" kalıbına bakılır.
const BAS = /(?<=[=:,(\[?|&]\s*)\{\s*(?=["']?(?:tr|en|de|fr|nl|es|it|ru|ar|zh|ja)["']?\s*:)/g;
function daralt(s, dil) {
  const kal = new Set([dil, 'en', 'tr']); let out = '', yer = 0, m; BAS.lastIndex = 0;
  while ((m = BAS.exec(s))) {
    const o = nesne(s, m.index); if (!o) continue;
    const ad = o.og.map(x => x[0]); if (ad.length < 5 || !ad.every(x => DS.has(x)) || new Set(ad).size !== ad.length || !(ad.includes('en') || ad.includes('tr'))) continue;
    const ceviri = /const CEVIRI = $/.test(s.slice(Math.max(0, m.index - 20), m.index));
    const p = o.og.map(([a, b, e]) => kal.has(a) ? s.slice(b, e) : ceviri ? JSON.stringify(a) + ':' + JSON.stringify((x => ({ad: x.ad, dir: x.dir}))(JSON.parse(s.slice(s.indexOf('{', b), e)))) : '').filter(Boolean);
    // Yedeği de olmayan sözlük (en ve tr yok, dil yok) boş kalmasın: olduğu gibi bırakılır.
    if (!p.length) continue;
    out += s.slice(yer, m.index) + '{' + p.join(',') + '}'; yer = o.son; BAS.lastIndex = o.son;
  }
  return out + s.slice(yer);
}

// İlk ekranın yazı tipleri: gövde (Plex Sans) ve başlık (Manrope) + dilin kendi alfabesi. Çince ve Japonca cihazın yazı tipini kullanır.
function yaziTipleri() {
  const css = fs.readFileSync('font/fonts.css', 'utf8'), bul = (aile, alt, kalin) => { const m = [...css.matchAll(/\/\* ([\w-]+) \*\/\s*@font-face \{([\s\S]*?)\}/g)].find(x => x[1] === alt && x[2].includes("'" + aile + "'") && x[2].includes('font-weight: ' + kalin)); return m && m[2].match(/url\(([^)]+)\)/)[1]; };
  const latin = [bul('IBM Plex Sans', 'latin', 400), bul('Manrope', 'latin', 800)], o = {};
  for (const l of DIL) o[l] = l === 'ar' ? [bul('IBM Plex Sans Arabic', 'arabic', 400), bul('IBM Plex Sans Arabic', 'arabic', 600)]
    : l === 'ru' ? [bul('IBM Plex Sans', 'cyrillic', 400), bul('Manrope', 'cyrillic', 800)]
    : l === 'tr' ? latin.concat(bul('IBM Plex Sans', 'latin-ext', 400)) : latin;
  for (const l of DIL) if (o[l].some(x => !x)) throw new Error('yazı tipi bulunamadı: ' + l);
  return o;
}

// vt.js'ten sonra gelen betik onun işlevlerini kullanır; sıra bozulmasın diye ikinci istek document.write ile, ayrıştırma sırasında yazılır.
const YENI = `this.onerror=null;var s=document.createElement('script');s.src=this.src+'?y='+Date.now();document.body.appendChild(s)`;
const ikinci = h => h
  .replace(/<link rel="stylesheet" href="(\/app\/(?:vt|seo)\.[0-9a-f]+\.css)">/g, `<link rel="stylesheet" href="$1" onerror="this.onerror=null;this.href+='?y='+Date.now()">`)
  .replace(/<script src="(\/app\/(?:cerez|x)\.[0-9a-f]+\.js)"><\/script>/g, (_, u) => '<script src="' + u + '" onerror="' + YENI + '"></script>')
  .replace(/<script src="(\/app\/(?:d\/)?vt\.[0-9a-f]+(?:\.[a-z]{2})?\.js)"><\/script>/, (m, u) => m + `<script>if(typeof frameFor==="undefined")document.write('<script src="${u}?y='+Date.now()+'" onerror="vtYok()"><\\/script>');function vtYok(){if(navigator.onLine===false)return;try{if(sessionStorage.getItem("vt-yok"))return;sessionStorage.setItem("vt-yok","1")}catch(e){return}setTimeout(function(){location.reload()},4000)}</script>`);

function calis() {
  const ad = fs.readdirSync('app').filter(f => /^vt\.[0-9a-f]+\.js$/.test(f)); if (ad.length !== 1) throw new Error('app/vt.<özet>.js tek olmalı: ' + ad);
  const kod = fs.readFileSync('app/' + ad[0], 'utf8'), ozet = ad[0].split('.')[1], bag = {};
  fs.rmSync('app/d', {recursive: true, force: true}); fs.mkdirSync('app/d');
  for (const l of DIL) {
    const y = daralt(kod, l); new vm.Script(y, {filename: 'vt.' + l + '.js'}); // bozuk parça yayına çıkmaz: hata burada durur
    if (y.length > kod.length * .85) throw new Error('dil parçası küçülmedi: ' + l);
    bag[l] = '/app/d/vt.' + ozet + '.' + l + '.js'; fs.writeFileSync('.' + bag[l], y);
  }
  const yazi = yaziTipleri(); let n = 0, k = 0;
  for (const l of DIL) (function gez(d) { for (const e of fs.readdirSync(d, {withFileTypes: true})) {
    const p = path.join(d, e.name); if (e.isDirectory()) { gez(p); continue; }
    if (e.name !== 'index.html') continue;
    const h = fs.readFileSync(p, 'utf8'); if (!h.includes('/app/' + ad[0])) continue;
    let y = h.split('src="/app/' + ad[0] + '"').join('src="' + bag[l] + '"');
    if (!y.includes('as="font"')) y = y.replace('<link rel="stylesheet" href="/font/fonts.css">', m => yazi[l].map(u => '<link rel="preload" as="font" type="font/woff2" href="' + u + '" crossorigin>\n').join('') + m);
    const f = /^[a-z]{2}\/ulke-[a-z]{2}\/index\.html$/.test(p.split(path.sep).join('/')) && y.match(/<link rel="preload" as="image" href="([^"]+)" imagesrcset="([^"]+)"/);
    if (f) y = y.replace('<main id="view" tabindex="-1"></main>', () => { k++; return '<main id="view" tabindex="-1"><section class="chero has-ph onkap" aria-hidden="true"><figure class="cph"><img src="' + f[1] + '" srcset="' + f[2] + '" sizes="100vw" alt="" fetchpriority="high" decoding="async"></figure></section></main>'; });
    y = ikinci(y);
    if (y !== h) { fs.writeFileSync(p, y); n++; }
  } })(l);
  for (const p of ['index.html', '404.html']) if (fs.existsSync(p)) fs.writeFileSync(p, ikinci(fs.readFileSync(p, 'utf8')));
  if (!k) throw new Error('hiçbir ülke sayfasına kapak yazılmadı');
  const z = x => Math.round(require('zlib').gzipSync(x).length / 1024);
  console.log('Hız: vt.js ' + z(kod) + ' KB → dil parçası ' + z(fs.readFileSync('.' + bag.en)) + '–' + z(fs.readFileSync('.' + bag.ar)) + ' KB (gzip), ' + n + ' sayfa, ' + k + ' kapak');
}
module.exports = {daralt};
if (require.main === module) calis();
