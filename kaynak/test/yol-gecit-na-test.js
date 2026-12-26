// Yoldayız Kuzey Amerika: kışın kapanan yol, sınır kapısı ve feribotlar (veri/yol/na/gecit.json, kaynak/yol/gecit/kaynak_na.py). Yerel: node kaynak/test/yol-gecit-na-test.js
const fs = require("fs"), path = require("path"), KOK = path.resolve(__dirname, "../.."), oku = f => JSON.parse(fs.readFileSync(path.join(KOK, "veri/yol/na", f), "utf8")), hata = [];
const F = new Function(fs.readFileSync(path.join(KOK, "kaynak/yol/rota.js"), "utf8") + ";return{agHazir,gecitEkle,gecitDurum,karoEkle,yolKis}")(), AG = oku("ag.json"), G = oku("gecit.json"), dosya = new Set(fs.readdirSync(path.join(KOK, "veri/yol/na/yan")));
if (G.g !== AG.kr.g) hata.push("gecit.json başka üretimden kalmış: BOLGE=na python3 kaynak/yol/gecit/gecit.py");
const say = G.p.map(() => 0); G.a.forEach(q => { if (!AG.e[q[0]]) hata.push("geçidin ana yolu yok: " + q); say[q[1]]++; }); const anahtar = new Set();
for (const f of dosya) { const K = oku("yan/" + f), n = []; let x = 0, y = 0; for (let i = 0; i < K.d.length; i += 2) { x += K.d[i]; y += K.d[i + 1]; n.push(x + "," + y); } for (let i = 0; i < K.e.length; i += 6 + 2 * K.e[i + 5]) { const k = [n[K.e[i]], n[K.e[i + 1]], K.e[i + 2]].join(); if (G.y[k]) anahtar.add(k); } }
for (const k in G.y) { if (!anahtar.has(k)) hata.push("geçidin yolu karelerde yok: " + k); for (let i = 0; i < G.y[k].length; i += 2) say[G.y[k][i]]++; }
G.p.forEach((p, i) => { if (!say[i]) hata.push(p[0] + " hiçbir yolda değil"); if (![1, 2].includes(p[1]) || p[1] === 1 && !G.k[p[8]] || p[8] >= 0 && !/^https:\/\//.test(G.k[p[8]][1]) || p[7] && p[7] > G.t) hata.push(p[0] + " kaydı bozuk"); });
if ((G.u || []).some(i => !G.p[i] || G.p[i][1] !== 2 || G.p[i][6] || !G.k[G.p[i][8]]) || G.p.some(p => p[8] < 0)) hata.push("doğrulanamayan kayıt kesin ya da bağlantısız");
// yollar: [ad, başlangıç [boylam, enlem], varış, geçit adı]; yazın geçitten geçer, kışın (30.12.2026) dolaşır ya da başka yol yoksa uyarır
const dugum = (A, x, y) => { let en = 0, d = 1e9; for (let i = 0; i < A.k.length; i++) { if (!A.k[i].length) continue; const u = Math.hypot((A.d[2 * i] / 100 - x) * Math.cos(y * Math.PI / 180), A.d[2 * i + 1] / 100 - y); if (u < d) { d = u; en = i; } } return en; };
for (const [ad, a, b, gecit] of [["Tioga", [-119.12, 37.96], [-119.79, 37.71], "Tioga Pass (SR 120)"], ["SR 20", [-120.19, 48.47], [-121.75, 48.53], "North Cascades Highway (SR 20)"], ["Chief Mountain", [-113.42, 48.75], [-113.83, 49.06], "Chief Mountain sınır kapısı"], ["Tobermory", [-81.66, 45.25], [-82.01, 45.66], "Tobermory – South Baymouth (Chi-Cheemaun)"]]) {
  const i = G.p.findIndex(p => p[0] === gecit), sonuc = {};
  for (const gun of ["2027-08-10", "2026-12-30"]) { const A = F.gecitEkle(F.agHazir(oku("ag.json")), G); A.gun = gun; const s = new Set();
    for (const [x, y] of [a, b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]]) for (const v of [-.25, .25]) for (const w of [-.35, .35]) s.add(Math.floor(y + v) + "_" + Math.floor(x + w));
    for (const k of s) if (dosya.has(k + ".json")) F.karoEkle(A, oku("yan/" + k + ".json")); const y = F.yolKis(A, dugum(A, ...a), dugum(A, ...b), []);
    sonuc[gun] = y && {km: Math.round(y.km), gec: y.gec.map(z => z[0]), dol: y.dol}; }
  const yaz = sonuc["2027-08-10"], kis = sonuc["2026-12-30"]; console.log(ad, "yaz", yaz && yaz.km, "kış", kis && kis.km);
  if (!yaz || yaz.gec.includes(i)) hata.push(ad + ": yazın yol yok ya da kapalı sayılıyor");
  if (!kis || !(kis.dol.includes(i) || kis.gec.includes(i))) hata.push(ad + ": kışın ne dolaşıyor ne uyarıyor " + JSON.stringify(kis)); }
// sayfada (11 dil): önce python3 kaynak/araclar/yol.py . ile paketlenir; yoksa atlanır. Kışın: doğrulanmış kayıt kaynağıyla, doğrulanamayan yalnız "kapalı olabilir" + resmî sayfa bağlantısıyla; yazın kutu yok
const sayfa = async () => {
  const {chromium} = require("playwright"), {karo} = require("./yol-ortak.js"), http = require("http");
  const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", woff2:"font/woff2", webmanifest:"application/manifest+json"};
  const s = await new Promise(r => { const s = http.createServer((q, a) => { let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html"); if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream"}); fs.createReadStream(f).pipe(a); }).listen(0, () => r(s)); });
  const b = new Date(), yil = b.getUTCMonth() || b.getUTCDate() > 14 ? b.getUTCFullYear() + 1 : b.getUTCFullYear(), tar = await karo(await chromium.launch()), p = await (await tar.newContext({viewport:{width:390, height:844}, serviceWorkers:"block"})).newPage(), gor = {};
  p.on("pageerror", e => hata.push("JS hatası " + e.message));
  const git = async (a, z, t) => { await p.evaluate(([a, z, t]) => { localStorage.setItem("vt-yol", JSON.stringify({a, b:z, kac:[], pas:"TR", tarih:t, git:0})); history.replaceState(null, ""); }, [a, z, t]); await p.reload(); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:40000}); await p.click("#ym-git"); await p.waitForFunction(() => vtYol.durum().R, null, {timeout:40000}); await p.waitForTimeout(1500);
    return p.evaluate(() => { const k = document.querySelector("#y-gec"); return k ? {m:k.textContent, l:[...k.querySelectorAll("li a")].map(a => a.href), tasma:k.scrollWidth > k.clientWidth + 1} : null; }); };
  const TOB = ["CA@-8166,4525,Tobermory,", "CA@-8201,4566,South Baymouth,"], VT = ["US@-7269,4447,Stowe,", "US@-7283,4464,Jeffersonville,"];
  try { for (const l of ["en", "de", "fr", "nl", "it", "es", "ar", "ru", "zh", "ja", "tr"]) { await p.goto("http://localhost:" + s.address().port + "/" + l + "/road-trip/");
      const v = await git(...VT, yil + "-01-15"), c = await git(...TOB, yil + "-01-15");
      if (!v || !v.m.includes("Smugglers") || !v.l.some(u => u.startsWith("https://vtrans.vermont.gov/")) || v.tasma || /[{}]|undefined|Invalid/.test(v.m)) hata.push(l + ": doğrulanamayan kayıt kutusu yanlış " + JSON.stringify(v));
      if (!c || !c.m.includes("Chi-Cheemaun") || !c.m.includes("ontarioferries") && !c.m.includes("Ontario Ferries") || c.tasma || /[{}]|undefined|Invalid/.test(c.m)) hata.push(l + ": feribot kutusu yanlış " + JSON.stringify(c));
      if (v) { if (gor[v.m]) hata.push(l + " metni " + gor[v.m] + " ile aynı"); gor[v.m] = l; }
      if (l === "tr" || l === "en") console.log(v && v.m, "\n", c && c.m);
      if (l === "tr") { const y = await git(...VT, yil + "-08-15"); if (y) hata.push("yazın kış uyarısı: " + y.m); } } }
  catch (e) { hata.push("sayfa: " + e.message.split("\n")[0]); }
  await tar.close(); s.close(); };
(fs.existsSync(path.join(KOK, "tr/road-trip/index.html")) ? sayfa() : Promise.resolve(console.log("sayfa testi atlandı: paketlenmemiş"))).then(() => { console.log(hata.length ? hata.join("\n") : "TEMİZ: " + G.p.length + " kayıt"); process.exit(hata.length ? 1 : 0); });
