// Okunurluk testi (Tuna 24.12.2026, Dedeağaç "bu kısım çok net anlaşılır değil"): bilgi doğru olsa da ziyaretçi ilk bakışta anlamalı.
// 1) Veri: "Havalimanından şehre" seçeneklerinde aynı başlık iki kez, "Ulaşım/Konum" gibi anlamsız başlık, başlıkta kaynak anlatımı, süre alanında süre olmayan metin.
// 2) Sayfa: dar sütuna sıkışmış uzun metin (bilgisayar 1280 px, telefon 390 px). Ülke ve şehir sayfaları, 11 dil.
// Yerel: node kaynak/test/okunur-test.js   Canlı: BASE=https://verotrip.com …   Bütün sayfalar × 11 dil: TAM=1   Tek dil: DILLER=tr   Seçili: SAYFALAR=ulke-gr/dedeagac
const {chromium} = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), V = path.join(KOK, "veri/ulke-rehber"), DILLER = (process.env.DILLER || "tr,en,de,fr,nl,es,it,ru,ar,zh,ja").split(","), DIL9 = ["de","fr","nl","es","it","ru","ar","zh","ja"];
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2"};
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => { let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream"}); fs.createReadStream(f).pipe(a); }).listen(0, () => r(s)); });
const hata = [], oku = f => JSON.parse(fs.readFileSync(f, "utf8")), ISO = fs.readdirSync(V).filter(f => /^[A-Z]{2}\.json$/.test(f)).map(f => f.slice(0, 2)), sayfa = [];

// Yalnız başına bir ulaşım seçeneğini anlatmayan başlıklar ve başlığa taşınmış kaynak anlatımı
const UZUN = 330, BOS = /^(ulaşım|konum|süre|mesafe|fiyat|transport|location|journey time|distance|fare)$/i, KAYNAK = /göre\)|işletmecisi|işletmesinin|teyidi|resmî turizm sitesi|according to|confirmed by|official tourism site/i;
for (const iso of ISO) { const d = oku(path.join(V, iso + ".json")), z = d.zengin || {}, cv = {};
  for (const l of DIL9) { const f = path.join(V, "ceviri", l, iso + ".json"); cv[l] = fs.existsSync(f) ? oku(f) : {}; }
  sayfa.push("ulke-" + iso.toLowerCase()); (z.bolgeler || []).filter(b => b.sayfa).forEach(b => sayfa.push("ulke-" + iso.toLowerCase() + "/" + b.id));
  for (const [c, v] of Object.entries(z.cep || {})) { const h = v.havalimani || [], ek = m => hata.push(`veri ${iso} ${c}: ${m}`);
    for (const l of ["tr", "en", ...DIL9]) { const g = {}; h.forEach(x => { const a = l === "tr" || l === "en" ? x.ad[l] : x.ad[l] || cv[l][x.ad.en] || x.ad.en; if (g[a]) ek(`"${a}" başlığı iki kez (${l})`); g[a] = 1; }); }
    for (const x of h) for (const l of ["tr", "en"]) { const a = x.ad[l] || "", s = (x.sure || {})[l] || "", f = x.fiyat && typeof x.fiyat === "object" ? x.fiyat[l] : x.fiyat || "";
      for (const y of [x.not, ...(x.ek || [])]) if (y && (y[l] || "").length > UZUN) ek(`not paragrafı ${y[l].length} karakter (en çok ${UZUN}): "${y[l].slice(0, 50)}…"; ayrıntıyı "ek" listesine bölün`);
      if (BOS.test(a.trim())) ek(`başlık seçeneği anlatmıyor: "${a}"`);
      if (KAYNAK.test(a)) ek(`başlıkta kaynak anlatımı: "${a}"`);
      if (s && (/every |de bir|da bir|\d[.:]\d\d\s*[-–]|\d\s*[ap]m\b/i.test(s))) ek(`süre alanında süre yerine sefer sıklığı ya da saat: "${s}"`);
      if (/^(none|null|undefined|-)$/i.test(f)) ek(`ücret alanı boş değer taşıyor: "${f}"`); } } }

// Görünen her metin bloğu: satır başına düşen harf az ve satır sayısı çoksa metin sütuna sıkışmıştır. Çince ve Japonca harf iki sayılır. Tablo ve bilgi kutusu hücresinde sınır daha sıkı: yan yana sütunlarda uzun metin taranamaz (Dedeağaç); fotoğraflı kartlarda 26-30 harf olağandır.
const sikisik = tel => { const o = [], say = t => [...t].reduce((n, c) => n + (c.codePointAt(0) > 0x2e80 ? 2 : 1), 0);
  for (const e of document.querySelectorAll("#view p, #view dd, #view dt, #view td, #view th, #view li")) { if (!e.getClientRects().length || e.closest(".pg, details:not([open])") || e.querySelector("p, dd, td, li, h3, h4, div, ul")) continue;
    const t = e.innerText.replace(/\s+/g, " ").trim(), n = say(t); if (n < 110) continue; const r = document.createRange(); r.selectNodeContents(e);
    const y = []; for (const k of r.getClientRects()) if (k.width > 2 && !y.some(v => Math.abs(v - k.bottom) < 9)) y.push(k.bottom);
    const s = y.length, hucre = /^(DD|DT|TD|TH)$/.test(e.tagName) || e.closest("dd, td"); if (tel ? (s >= 9 && n / s < 20) : (hucre ? s >= 5 && n / s < 40 : s >= 8 && n / s < 24)) o.push(`${e.tagName.toLowerCase()}${e.className ? "." + String(e.className).split(" ")[0] : ""} < ${e.parentElement.className || e.parentElement.tagName} · ${s} satır, satırda ~${Math.round(n / s)} harf: "${t.slice(0, 60)}…"`); }
  return o; };

(async () => {
  const s = process.env.BASE ? null : await sunucu(), BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await chromium.launch();
  // PR'da Türkçe ve Almanca (en uzun kelimeler) sayfaların altıda biri, öbür dillerde kırkta biri (~2 dk); seçim güne göre kayar, gece turuyla bütün sayfalar dolaşılır. TAM=1 hepsi (~35 dk).
  const gun = Math.floor(Date.now() / 864e5), sec = l => process.env.SAYFALAR ? process.env.SAYFALAR.split(",") : process.env.TAM ? sayfa : sayfa.filter((x, i) => (i + gun) % (l === "tr" || l === "de" ? 6 : 40) === 0).concat("ulke-gr/dedeagac");
  const is = DILLER.flatMap(l => [...new Set(sec(l))].map(y => [l, y])); let n = 0, yok = 0;
  await Promise.all([1, 2, 3, 4].map(async () => { const c = await b.newContext({viewport:{width:1280, height:900}, serviceWorkers:"block"}), p = await c.newPage();
    await p.route(/\.(webp|png|jpg|woff2)(\?|$)|googletagmanager|google-analytics/, r => /woff2/.test(r.request().url()) ? r.continue() : r.abort());
    for (let x; x = is.shift();) { const [l, y] = x;
      if (!process.env.BASE && !fs.existsSync(path.join(KOK, l, y, "index.html"))) { yok++; continue; } // 9 dilin şehir sayfalarını yayın üretir (ad-hash.js)
      try { await p.setViewportSize({width:1280, height:900}); await p.goto(`${BASE}/${l}/${y}/`, {waitUntil:"domcontentloaded"}); await p.waitForSelector("#view .cblock", {timeout:20000});
        await p.evaluate(() => document.querySelectorAll("#view details").forEach(d => d.open = true));
        for (const w of [1280, 390]) { if (w === 390) await p.setViewportSize({width:390, height:844}); (await p.evaluate(sikisik, w === 390)).forEach(m => hata.push(`${l}/${y} ${w}px: ${m}`)); }
        if (++n % 500 === 0) console.log(`… ${n} sayfa, ${hata.length} bulgu`); } catch (e) { hata.push(`${l}/${y}: açılmadı, ${String(e.message).split("\n")[0]}`); } } }));
  await b.close(); if (s) s.close();
  hata.slice(0, 200).forEach(h => console.log("✗ " + h)); console.log(`Okunurluk: ${n} sayfa × 2 genişlik, ${hata.length} bulgu${yok ? `, ${yok} sayfa yerelde yok (yayında üretilir)` : ""}`); process.exit(hata.length || !n ? 1 : 0);
})();
