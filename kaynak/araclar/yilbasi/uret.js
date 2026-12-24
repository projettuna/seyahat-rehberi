// Yılbaşı sahnesi üreticisi (24.12.2026). Kullanım (depo kökünde): node kaynak/araclar/yilbasi/uret.js
// Üretir: app/yilbasi.<özet>.js, app/yilbasi-sahne.<özet>.svg (gündüz sahnesinin gecesi), app/yilbasi-vero.<özet>.svg; vt.kaynak.js'teki adı günceller.
// Durak kuralı: saat farkı durak.json'da sabittir; burada IANA saat dilimi verisiyle bu ve gelecek yılbaşı için karşılaştırılır, tutmazsa üretim durur.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), vm = require('vm');
const oku = f => fs.readFileSync(path.join(__dirname, f), 'utf8'), app = f => fs.readdirSync('app').find(x => f.test(x));
const yaz = (ad, uz, s) => { for (const x of fs.readdirSync('app')) if (new RegExp('^' + ad + '\\.[0-9a-f]{10}\\.' + uz + '$').test(x)) fs.unlinkSync('app/' + x);
  const f = '/app/' + ad + '.' + crypto.createHash('sha256').update(s).digest('hex').slice(0, 10) + '.' + uz; fs.writeFileSync('.' + f, s); return f; };
const degis = (s, a, b) => { if (!(a instanceof RegExp ? a.test(s) : s.includes(a))) throw new Error('kaynak çizim değişmiş, bulunamadı: ' + a); return s.replace(a, b); };
const durak = JSON.parse(oku('durak.json')), metin = JSON.parse(oku('metin.json'));

const fark = (tz, t) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric'}).formatToParts(t).map(x => [x.type, +x.value])); return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t) / 36e5; };
const yil = new Date().getUTCFullYear() + (new Date().getUTCMonth() > 5 ? 1 : 0);
for (const [iso, , s, , tz] of durak) for (const y of [yil, yil + 1]) { const t = Date.UTC(y, 0, 1) - s * 36e5; if (fark(tz, t) !== s) throw new Error(iso + ' ' + tz + ' ' + y + ': saat farkı ' + fark(tz, t) + ', durak.json ' + s); }
const DIL = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'], anahtar = Object.keys(metin.en).join();
for (const l of DIL) if (!metin[l] || Object.keys(metin[l]).join() !== anahtar) throw new Error('metin eksik: ' + l);

const DUR = '<g id="dur"/>', DURS = 'svg:has(#dur:target) *{animation:none!important}';
// Gece: her renk laciverte çekilir, pencereler yanar, güneş kalkar (ay CSS'te).
let g = fs.readFileSync('app/' + app(/^sahne\.[0-9a-f]+\.svg$/), 'utf8');
g = degis(g, /<!-- güneş -->[\s\S]*?<!-- bulutlar -->/, '<!-- bulutlar -->');
g = degis(g, '<g stroke="none" opacity=".95">', '<g stroke="none" opacity=".16">');
// yıldızlar: sabit tohumlu, her üretimde aynı yerde
let toh = 7; const rs = () => (toh = toh * 16807 % 2147483647) / 2147483647, yildiz = n => Array.from({length: n}, () => 'M' + Math.round(-1000 + rs() * 3440) + ' ' + Math.round(4 + rs() ** 1.4 * 130) + 'h0').join('');
g = degis(g, /<!-- kuşlar -->\n.*\n/, '');
g = degis(g, '<!-- bulutlar -->', () => '<g fill="none"><path d="' + yildiz(110) + '" stroke="#cfe4f7" stroke-width="2" opacity=".6"/><path class="isik" d="' + yildiz(34) + '" stroke="#ffe9a0" stroke-width="3.4"/></g>\n<!-- bulutlar -->');
const YAN = {'#5cb8ea': '#ffd36b', '#5b3a26': '#ffcf5e', '#f6d77a': '#ffe9a0', '#fff6b0': '#fff3b0'};
g = g.replace(/#[0-9a-f]{6}\b|#fff\b/g, h => { const k = h === '#fff' ? '#ffffff' : h; if (YAN[k]) return YAN[k];
  const c = [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16)), m = [.44, .54, .74], e = [8, 16, 34]; return '#' + c.map((x, i) => Math.min(255, Math.round(x * m[i] + e[i])).toString(16).padStart(2, '0')).join(''); });
g = degis(g, '</style>', DURS + '</style>' + DUR);

// Vero: kep yerine parti şapkası, pasaport yerine maytap.
let v = fs.readFileSync('app/' + app(/^vero\.[0-9a-f]+\.svg$/), 'utf8');
v = degis(v, 'viewBox="0 0 240 300"', 'viewBox="-12 -40 252 340"');
v = degis(v, /<g transform="rotate\(-10 40 84\)">[\s\S]*?<\/g>\n/, `<path d="M42 116L28 42" stroke="#8a97a3" stroke-width="5"/>
<g stroke="none"><circle cx="27" cy="36" r="30" fill="url(#par)"/></g>
<g class="mt" fill="none" stroke-width="3.5"><path d="M27 24V6M27 48v14M15 36H-1M39 36h16M19 28L7 16M35 44l11 11M35 28l12-12M19 44L8 55" stroke="#ffd166"/></g>
<g class="mt m2" fill="none" stroke-width="3"><path d="M22 25L16 9M32 47l6 15M16 41L1 47M38 31l15-6M32 25l6-15M22 47l-6 14M16 31L2 25M38 41l15 6" stroke="#fff"/></g><circle cx="27" cy="36" r="6" fill="#fff" stroke="none"/>\n`);
v = degis(v, /<!-- şapka -->[\s\S]*?<\/g><\/svg>/, `<!-- parti şapkası -->
<g transform="rotate(9 124 44)"><path d="M80 48L122-26q3-5 6 0l42 74q-45-20-90 0z" fill="#f07c2a"/><path d="M95 22q30-13 60 0l9 16q-39-15-78 0zM111-7q14-6 28 0l7 13q-21-8-42 0z" fill="#ffd166" stroke-width="3"/><path d="M80 48q45-20 90 0" fill="none" stroke-width="5"/>
<path d="M125-27l-13-9M125-27l0-12M125-27l13-9M125-27l-14 3M125-27l14 3" stroke="#22b8b4" stroke-width="6"/><circle cx="125" cy="-27" r="7" fill="#7fe3de" stroke-width="3"/></g>
</g></svg>`);
v = degis(v, '</defs>', '<radialGradient id="par"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient></defs>');
v = degis(v, '@media (prefers-reduced-motion:reduce){', '.mt{animation:mt 1.1s ease-in-out infinite;transform-origin:27px 36px}.m2{animation-delay:-.55s}@keyframes mt{0%,100%{transform:scale(.75);opacity:.55}50%{transform:scale(1.08);opacity:1}}@media (prefers-reduced-motion:reduce){.mt{animation:none}');
v = degis(v, '</style>', DURS + '</style>' + DUR);

const sahne = yaz('yilbasi-sahne', 'svg', g), vero = yaz('yilbasi-vero', 'svg', v);
const css = oku('yilbasi.css').replace(/\n+/g, '').replace(/__SAHNE__/g, sahne).replace(/__VERO__/g, vero);
const js = oku('yilbasi.js').replace('__DURAK__', () => JSON.stringify(durak.map(d => d.slice(0, 4)))).replace('__METIN__', () => JSON.stringify(metin)).replace('"__SAHNE__"', JSON.stringify(sahne)).replace('"__VERO__"', JSON.stringify(vero)).replace('__CSS__', () => css);
if (/__[A-Z]+__/.test(js)) throw new Error('yer tutucu kaldı'); new vm.Script(js);
const f = yaz('yilbasi', 'js', js), VT = 'app/vt.kaynak.js';
fs.writeFileSync(VT, degis(fs.readFileSync(VT, 'utf8'), /\/app\/yilbasi\.[0-9a-f]{10}\.js/, f));
console.log(f, js.length, sahne, g.length, vero, v.length);
