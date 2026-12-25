// Yol durakları ve "Yolda kaldım" testi: 11 dil, gidiş yönünün tarafı, konumun telefonda kalması, köyden başlayan yol, internetsiz açılış (25.12.2026).
// Yerel: node kaynak/test/yol-durak-test.js   Canlı: BASE=https://verotrip.com node kaynak/test/yol-durak-test.js (internetsiz bölümü yalnız yerelde)
const {chromium} = require("playwright"), http = require("http"), fs = require("fs"), os = require("os"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), SIRA = "tr,en,de,fr,nl,es,it,ru,ar,zh,ja".split(","), DILLER = (process.env.DILLER || SIRA.join()).split(",");
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2", webmanifest:"application/manifest+json"};
let acik = true; const hata = [], oku = f => JSON.parse(fs.readFileSync(path.join(KOK, f), "utf8"));
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => { if (!acik) return q.socket.destroy();
  let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); }
  a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream", "cache-control":"no-store"}); fs.createReadStream(f).pipe(a); }).listen(0, () => r(s)); });
const AG = oku("veri/yol/ag.json"), sehir = (L, k) => { const x = AG.s.find(s => [].concat(s[3])[1] === k || [].concat(s[3])[0] === k); return [].concat(x[3])[SIRA.indexOf(L)] || [].concat(x[3])[0]; };
const hazirla = async (p, base, L) => { await p.goto(base + "/" + L + "/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:20000}); await p.click('[data-cz="0"]', {timeout:1500}).catch(() => {}); };
const yaz = async (p, alan, ad) => { await p.focus(alan); await p.fill(alan, ""); await p.keyboard.type(ad, {delay:5}); await p.waitForTimeout(300); await p.keyboard.press("Enter"); };
const rota = async (p, L, a, b, o = {}) => { if (o.koy) { await p.fill("#ym-a", ""); await p.focus("#ym-a"); await p.keyboard.type(a, {delay:5}); await p.waitForFunction(a => [...document.querySelectorAll(".ym-s li")].some(x => x.innerText.startsWith(a)), a, {timeout:15000}); await p.keyboard.press("Enter"); } else await yaz(p, "#ym-a", sehir(L, a)); await yaz(p, "#ym-b", sehir(L, b)); await p.selectOption("#ym-pas", o.pas || "DE"); if (o.moto) await p.click('[data-arac="m"]'); await p.click("#ym-git"); await p.waitForSelector("#yd[open]", {timeout:8000}); await p.click("#y-tb [data-t=r]"); await p.waitForSelector("#yr-l", {timeout:30000}); };
const hepsi = async p => { for (let i = 0; i < 60 && await p.$("[data-r=cok]"); i++) await p.click("[data-r=cok]"); return p.$$eval("#yr-l li", l => l.map(x => x.innerText.replace(/\s+/g, " "))); };
(async () => {
  // 0) Dosyalar: listede olan her kare var, yol dosyalarındaki her durak gerçekten kayıtlı, kenar sayısı ağla uyumlu
  { const l = oku("veri/yol/durak/liste.json"), n = {}; if (!/^\d{4}-\d\d-\d\d$/.test(l.t)) hata.push("durak tarihi yok"); l.d.forEach(k => { const f = "veri/yol/durak/d-" + k + ".json"; n[k] = oku(f).s.length; if (fs.readFileSync(path.join(KOK, f), "utf8").includes("://")) hata.push(f + ": ad yerine web adresi"); });
    const oz = AG.e.length; l.y.forEach(k => { const y = oku("veri/yol/durak/y-" + k + ".json"); for (const j in y.e) { const v = y.e[j]; if (!(+j < oz)) hata.push("ağda olmayan kenar " + j); [2, 3].forEach(i => { if (v[i]) for (let q = 0; q < v[i].length; q += 4) if (!(v[i][q + 1] < n[y.k[v[i][q]]]) || !(v[i][q + 3] >= 0 && v[i][q + 3] <= 5)) { hata.push("y-" + k + " kenar " + j + ": kayıtsız durak"); return; } }); } });
    for (const t of "fepdsl") if (!(l.say[t] > 5000)) hata.push("durak sayısı düşük: " + t + " " + l.say[t]); }
  const s = process.env.BASE ? null : await sunucu(), BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await chromium.launch();
  const sayfa = async (L, w, geo) => { const c = await b.newContext({viewport:{width:w, height:844}, locale:L, serviceWorkers:"block", ...(geo ? {permissions:["geolocation"], geolocation:geo} : {})}), p = await c.newPage(), ek = m => hata.push(L + " " + w + ": " + m); p.on("pageerror", e => ek("JS hatası " + e.message)); await p.route(/googletagmanager|google-analytics/, r => r.abort()); return {c, p, ek}; };
  // 1) Her dilde bütün durak türleri ve "Yolda kaldım"; konum alındıktan sonra hiçbir istek çıkmaz
  const dil = async (L, w) => { const {c, p, ek} = await sayfa(L, w, {latitude:41.0834, longitude:28.3708});
    const bak = async ad => { const m = await p.evaluate(() => { const k = document.getElementById("y-kay"); return [k.scrollWidth - k.clientWidth, k.innerText]; }); if (m[0] > 0) ek(ad + " yana taşıyor"); if (/undefined|NaN|\{[a-z]\}|\[object/.test(m[1])) ek(ad + " ekranında bozuk metin"); return m[1]; };
    try { await hazirla(p, BASE, L); await rota(p, L, "Istanbul", "Alexandroupoli");
      for (const t of "epdslcf") { await p.click(`[data-yr-tur=${t}]`); await bak("durak " + t); } if (!(await p.$$("#yr-l li")).length) ek("yakıt listesi boş");
      await p.waitForLoadState("networkidle", {timeout:30000});
      const ist = []; p.on("request", r => ist.push(r.url())); await p.click("[data-r=konum]"); await p.waitForFunction(() => /\d/.test(document.querySelector("#yr-k").innerText), null, {timeout:8000});
      await p.click("[data-yr-mod=y]"); const y = await bak("en yakın"); if (!/Petrol Ofisi/.test(y)) ek("en yakın yakıt listesinde yanındaki istasyon yok");
      await p.click("[data-r=kal]"); for (const k of "claqs") { await p.click(`[data-yr-kal=${k}]`); await bak("yolda kaldım " + k); } const t = await bak("yolda kaldım"); if (!t.includes("112") || !t.includes("41.08340, 28.37080")) ek("yolda kaldım ekranında 112 ya da konum yok");
      if (ist.length) ek("konum alındıktan sonra istek çıktı: " + ist[0]);
    } catch (e) { ek(e.message.split("\n")[0]); } await c.close(); };
  const is = DILLER.flatMap(L => (L === "tr" || L === "ar" ? [390, 1280] : [390]).map(w => [L, w])); for (let i = 0; i < is.length; i += 3) await Promise.all(is.slice(i, i + 3).map(x => dil(...x)));
  // 2) Gidiş yönünün tarafı: adında yön yazan tesisler. Sağdan akışta iki yön, soldan akışta M1
  const yon = async (a, c2, tur, bekle) => { const {c, p, ek} = await sayfa("en", 390); try { await hazirla(p, BASE, "en"); await rota(p, "en", a, c2, {moto:tur === "m"}); await p.click("[data-yr-tur=d]"); const l = await hepsi(p); for (const [re, r2] of bekle) { const x = l.find(z => re.test(z)); if (!x) ek(`${a}–${c2}: ${re} listede yok`); else if (!r2.test(x)) ek(`${a}–${c2}: ${re} yanlış tarafta: ${x}`); } } catch (e) { ek(a + "–" + c2 + " " + e.message.split("\n")[0]); } await c.close(); };
  const KEN = /On your side/, KAR = /opposite/;
  await Promise.all([yon("Istanbul", "Alexandroupoli", "", [[/Edirne Yönü/, KEN]]), yon("Alexandroupoli", "Istanbul", "", [[/İstanbul Yönü/, KEN]])]);
  await Promise.all([yon("London", "Leeds", "", [[/Tibshelf Services Northbound/, KEN], [/Tibshelf Services Southbound/, KAR]]), yon("Leeds", "London", "", [[/Tibshelf Services Southbound/, KEN]])]);
  await Promise.all([yon("Munich", "Berlin", "m", [[/Köschinger Forst Ost/, KEN], [/Köschinger Forst West/, KAR], [/Frankenwald Ost/, KEN]]), yon("Berlin", "Munich", "", [[/Fläming West/, KEN], [/Fläming Ost/, KAR]])]);
  // 3) Köyden başlayan yol, asıl kenarın yalnız kalan parçasını kullanır: Silivri'den çıkınca geride kalan duraklar görünmez
  { const {c, p, ek} = await sayfa("tr", 390); try { await hazirla(p, BASE, "tr"); await rota(p, "tr", "Silivri", "Alexandroupoli", {koy:1}); await p.click("[data-yr-tur=f]"); const k = await p.evaluate(() => vtYol.durum().R.km), l = await hepsi(p), km = l.map(x => +(x.match(/Kalkıştan ([\d.]+(?:,\d)?) km/) || [])[1]?.replace(".", "").replace(",", ".")); if (l.length < 20) ek("Silivri: durak az " + l.length); if (km.some(x => !(x >= 0 && x <= k * 1.25))) ek("Silivri: yolun dışında uzaklık"); if (l.some((x, i) => i && km[i] < km[i - 1] - .11)) ek("Silivri: sıra bozuk"); } catch (e) { ek("Silivri " + e.message.split("\n")[0]); } await c.close(); }
  await b.close();
  // 4) İnternetsiz: kayıt bitince sunucu durur, tarayıcı yeniden açılır; duraklar ve en yakın çekici/lastikçi yine çalışır
  if (s) { const d = fs.mkdtempSync(path.join(os.tmpdir(), "durak-")), o = {viewport:{width:390, height:844}, locale:"tr", permissions:["geolocation"], geolocation:{latitude:41.0834, longitude:28.3708}}, ek = m => hata.push("internetsiz: " + m);
    try { let c = await chromium.launchPersistentContext(d, o), p = await c.newPage(); await hazirla(p, BASE, "tr"); await rota(p, "tr", "Istanbul", "Alexandroupoli", {pas:"TR"}); await p.waitForFunction(() => vtYol.durum().hazir === 2, null, {timeout:60000}); await c.close(); acik = false;
      c = await chromium.launchPersistentContext(d, o); p = await c.newPage(); p.on("pageerror", e => ek("JS hatası " + e.message)); await c.setOffline(true); await p.goto(BASE + "/tr/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:15000});
      await p.click("#ym-devam button"); await p.click("#y-tb [data-t=r]"); await p.waitForSelector("#yr-l", {timeout:15000}); await p.click("[data-yr-tur=f]"); if ((await p.$$("#yr-l li")).length < 8) ek("yakıt listesi açılmadı"); await p.click("[data-r=konum]"); await p.waitForTimeout(500); await p.click("[data-r=kal]"); await p.click("[data-yr-kal=l]"); if (!(await p.$$("#yd .yr-l li")).length) ek("en yakın lastikçi çıkmadı"); await c.close();
    } catch (e) { ek(e.message.split("\n")[0]); } fs.rmSync(d, {recursive:true, force:true}); }
  if (s) s.close(); if (hata.length) { console.log("Yol durakları testi: " + hata.length + " hata"); hata.forEach(h => console.log("- " + h)); process.exit(1); } console.log("Yol durakları testi temiz (" + DILLER.length + " dil, internetsiz açılış dahil)"); process.exit(0);
})();
