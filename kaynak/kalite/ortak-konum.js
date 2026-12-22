// Kalite: şehir sayfalarındaki tur bağlantılarının konum tablosunu (kaynak/rehber/tur-konum.json) ortakların kendi site haritalarıyla karşılaştırır.
// Düz ad araması başka yerin turlarını gösterebildiği için (Dedeağaç → İskenderiye/Mısır) şehir bağlantıları ortağın konum sayfasına gider.
// Yalnız robots.txt'nin açık bıraktığı site haritaları okunur; arama sayfaları açılmaz, bot engeli çıkarsa zorlanmaz ("OKUNAMADI").
// Kullanım: node kaynak/kalite/ortak-konum.js [liste]   liste: bulunan bütün konumları da "KONUM |" satırıyla yazar (yeni şehir eklerken).
const fs = require('fs'), path = require('path');
const T = path.join(__dirname, '../rehber/tur-konum.json');
const UA = { 'user-agent': 'Mozilla/5.0 (compatible; baglanti-denetimi)', accept: 'text/html,application/xml' };
const bekle = ms => new Promise(r => setTimeout(r, ms));
const al = async u => {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(60000) }); if (r.ok) return await r.text(); if (r.status < 500) { console.log('OKUNAMADI |', r.status, '|', u); return ''; } } catch (e) { if (i === 2) console.log('OKUNAMADI |', e.message, '|', u); }
    await bekle(3000 * (i + 1));
  }
  return '';
};
const loc = s => [...s.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => m[1]);
(async () => {
  const G = new Map(), GY = new Map(), V = new Map(); let gOk = true, vOk = true;
  const gi = loc(await al('https://www.getyourguide.com/sitemap.xml')).filter(u => /sitemap-(city|area|country)(-category)?-\d+\.xml$/.test(u));
  if (!gi.length) gOk = false;
  for (const u of gi) {
    const s = await al(u); if (!s) gOk = false;
    for (const x of loc(s)) {
      let m = x.match(/getyourguide\.com\/([^/]+)-l(\d+)\/$/); if (m) G.set(m[2], m[1] + '-l' + m[2]);
      m = x.match(/getyourguide\.com\/([^/]+-l(\d+)\/food-(?:tours|drink|wine)?[^/]*-tc\d+)\/$/) || x.match(/getyourguide\.com\/([^/]+-l(\d+)\/(?:street-food|culinary|gastronom)[^/]*-tc\d+)\/$/); if (m && !GY.has(m[2])) GY.set(m[2], m[1]);
    }
    await bekle(500);
  }
  for (const [ad, id] of [['Africa-and-Middle-East', 1], ['Asia', 2], ['Australia-and-the-Pacific', 3], ['Caribbean', 4], ['Europe', 6], ['North-America', 8], ['South-America', 9]]) {
    const s = await al(`https://www.viator.com/sitemap/${ad}/d${id}-ttd`), L = [...s.matchAll(/href="(?:https:\/\/www\.viator\.com)?\/([A-Za-z0-9'%.-]+)\/d(\d+)(?:-ttd)?"/g)];
    if (L.length < 20) { vOk = false; console.log('OKUNAMADI | viator', ad, L.length); }
    for (const m of L) V.set(m[2], m[1] + '/d' + m[2]);
    await bekle(1500);
  }
  console.log(`GetYourGuide konum: ${G.size}, yemek sayfası: ${GY.size} · Viator konum: ${V.size}`);
  if (process.argv[2] === 'liste') { for (const v of G.values()) console.log('KONUM | g |', v); for (const v of GY.values()) console.log('KONUM | gy |', v); for (const v of V.values()) console.log('KONUM | v |', v); }
  const D = fs.existsSync(T) ? JSON.parse(fs.readFileSync(T, 'utf8')).sehir : {}; let n = 0, k = 0;
  for (const [s, x] of Object.entries(D)) {
    n++;
    const no = u => (u.match(/-l(\d+)/) || u.match(/\/d(\d+)/) || [])[1];
    if (gOk && x.g && !G.has(no(x.g)) && !x.elle) { k++; console.log('SONUC | konum-yok | GetYourGuide |', s, '|', x.g); }
    if (gOk && x.gy && !GY.has(no(x.gy))) { k++; console.log('SONUC | konum-yok | GetYourGuide yemek |', s, '|', x.gy); }
    if (vOk && x.v && !V.has(no(x.v)) && !x.elle) { k++; console.log('SONUC | konum-yok | Viator |', s, '|', x.v); }
  }
  // Konum sayfası gerçekten o yerin turlarını mı gösteriyor? (sayfada yakındaki başka şehirler sıralanıyor olabilir)
  if (process.argv[2] === 'liste') for (const [s, x] of Object.entries(D)) {
    if (!x.g) continue;
    const id = x.g.match(/-l(\d+)$/)[1], t = await al(`https://www.getyourguide.com/${x.g}/`); await bekle(1200);
    if (!t) { console.log('SAYFA |', s, '|', x.g, '| okunamadı'); continue; }
    const say = {}, gor = new Set(); for (const m of t.matchAll(/\/([a-z0-9-]+-l(\d+))\/[a-z0-9-]+-t(\d+)/g)) if (!gor.has(m[3])) { gor.add(m[3]); say[m[1]] = (say[m[1]] || 0) + 1; }
    const kirinti = [...t.matchAll(/"@type":"ListItem"[^}]*?"name":"([^"]+)"/g)].map(m => m[1]).slice(0, 5).join(' > ');
    console.log('SAYFA |', s, '|', x.g, '|', (t.match(/<title[^>]*>([^<]*)/) || [])[1] || '', '|', kirinti, '| kendi', say[x.g] || 0, '/', gor.size, '|', Object.entries(say).sort((a, b) => b[1] - a[1]).slice(0, 5).map(e => e.join(':')).join(' '));
  }
  console.log(`Tabloda ${n} şehir, ortakta bulunamayan ${k}.`);
})();
