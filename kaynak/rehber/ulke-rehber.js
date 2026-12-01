// Ülke rehberi açık verisi: icerik/ulke-rehber/ulkeler.json (İçerik: gezilecek yerler, havalimanları) ve pratik.json (Veri Güncelleme: pratik bilgiler)
// -> veri/ulke-rehber/<ISO>.json + index.json. Ülke sayfası (shell.html viewCountry) bu dosyaları gerektiğinde indirir; vt.js büyümez.
// YALNIZ Kalite doğrulamasından geçen veriyle çalıştırılır. pratik.json ayrı onay ister: onaysızsa ikinci argümandaki klasörde bulunmasın.
// Kaynak bağlantısı olmayan gezilecek yer ve havalimanı yazılmaz.
// Kullanım: node kaynak/rehber/ulke-rehber.js [kaynak klasörü, varsayılan /mnt/project-files/icerik/ulke-rehber/] [çıktı, varsayılan veri/ulke-rehber/]
const fs = require('fs'), path = require('path');
const SRC = process.argv[2] || '/mnt/project-files/icerik/ulke-rehber/', OUT = process.argv[3] || 'veri/ulke-rehber/';
const J = f => { try { return JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8')); } catch (e) { return {}; } };
const G = J('ulkeler.json'), PR = J('pratik.json'), g = G.ulkeler || {}, p = PR.ulkeler || {};
const url = x => x && /^https:\/\//.test(x.url || '');
fs.mkdirSync(OUT, {recursive: true});
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.json')) fs.unlinkSync(path.join(OUT, f));
const ix = [];
for (const iso of [...new Set([...Object.keys(g), ...Object.keys(p)])].sort()) {
  if (!/^[A-Z]{2}$/.test(iso)) continue;
  const a = g[iso] || {}, d = {};
  const gz = (a.gezilecek || []).filter(x => x && x.ad && url(x.kaynak)), hv = (a.havalimanlari || []).filter(x => x && x.ad && url(x));
  if (gz.length) d.gezilecek = gz;
  if (hv.length) d.havalimanlari = hv;
  const mv = (a.ulasim || []).filter(x => x && x.ad && (!x.url || url(x))), ks = (a.kaynaklar || []).filter(url);
  if (mv.length) d.ulasim = mv;
  if (ks.length) d.kaynaklar = ks;  // bağlantısı olmayan resmî ulaşım maddesi ülkenin resmî kaynak sayfasına bağlanır
  if (p[iso]) { const x = Object.assign({}, p[iso]); delete x.ayrinti; d.pratik = x; }  // 'ayrinti' yalnız denetim içindir
  if (!Object.keys(d).length) continue;
  d.son_kontrol = [G.son_kontrol, PR.son_kontrol].filter(Boolean).sort().pop() || null;
  fs.writeFileSync(path.join(OUT, iso + '.json'), JSON.stringify(d));
  ix.push(iso);
}
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify({ulkeler: ix, lisans: 'CC BY 4.0', kaynak: 'https://verotrip.com'}));
console.log('ok', ix.length, 'ülke:', ix.join(' '));
