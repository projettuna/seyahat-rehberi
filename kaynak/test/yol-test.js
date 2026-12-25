// Yoldayız (/road-trip/) testi: klavyeyle form, dört ekran, pasaporta göre içerik ve internetsiz açılış (25.12.2026).
// Yerel: node kaynak/test/yol-test.js   Canlı: BASE=https://verotrip.com node kaynak/test/yol-test.js (canlıda internetsiz bölümünün sunucu durdurma adımı atlanır)
const {chromium} = require("playwright"), {bolum, karo} = require("./yol-ortak.js"), http = require("http"), fs = require("fs"), os = require("os"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), DILLER = (process.env.DILLER || "tr,en,de,fr,nl,es,it,ru,ar,zh,ja").split(",");
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2", webmanifest:"application/manifest+json"};
let surum = "test-a", acik = true;
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => {
  if (!acik) return q.socket.destroy();
  let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); }
  a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream", "cache-control":"no-store"});
  if (f === path.join(KOK, "sw.js")) return a.end(fs.readFileSync(f, "utf8").replace("__SURUM__", surum)); fs.createReadStream(f).pipe(a); }).listen(0, () => r(s)); });
const hata = [];
const hazirla = async (p, base, L) => { await p.goto(base + "/" + L + "/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:20000}); await p.click('[data-cz="0"]', {timeout:1500}).catch(() => {}); };
// Şehir adı sayfanın dilinde değişir; sayfadaki tam adı alıp tuş tuş yazar
const SIRA = "tr,en,de,fr,nl,es,it,ru,ar,zh,ja".split(","), SEHIR = JSON.parse(fs.readFileSync(path.join(KOK, "veri/yol/ag.json"), "utf8")).s;
const yaz = async (p, L, alan, k) => { const x = SEHIR.find(s => [].concat(s[3])[1] === k || [].concat(s[3])[0] === k), ad = [].concat(x[3])[SIRA.indexOf(L)] || [].concat(x[3])[0]; await p.focus(alan); await p.fill(alan, ""); await p.keyboard.type(ad, {delay:5}); await p.keyboard.press("Enter"); };
const rota = async (p, L, a, b, pas, moto) => { await yaz(p, L, "#ym-a", a); await yaz(p, L, "#ym-b", b); await p.selectOption("#ym-pas", pas); if (moto) await p.click('[data-arac="m"]'); await p.click("#ym-git"); await p.waitForSelector("#yd[open]", {timeout:5000}); return p.evaluate(() => { const d = vtYol.durum(); return {km:Math.round(d.R.km), u:d.R.ulke.map(x => x.i)}; }); };
const metin = async p => { await p.evaluate(() => document.querySelectorAll("#y-m details").forEach(d => d.open = true)); return p.innerText("#y-kay"); };
(async () => {
  const s = process.env.BASE ? null : await sunucu(), BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await karo(await chromium.launch());
  const sayfa = async (L, w) => { const c = await b.newContext({viewport:{width:w, height:844}, locale:L, serviceWorkers:"block"}), p = await c.newPage(), ek = m => hata.push(L + " " + w + ": " + m); p.on("pageerror", e => ek("JS hatası " + e.message)); await p.route(/googletagmanager|google-analytics/, r => r.abort()); return {c, p, ek}; };
  // 0) Türkiye'nin 922 ilçesinin hepsi kendi yerinde bulunuyor (25.12.2026: Kaş ve on ilçe listeden düşmüştü)
  { const n = t => t.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[^a-z0-9]/g, ""), oku = f => JSON.parse(fs.readFileSync(path.join(KOK, f), "utf8")), I = oku("kaynak/test/tr-ilceler.json").il, Y = oku("veri/yol/yer.json"), G = oku("veri/yol/ag.json"), l = {}, ekle = (a, x, y) => (l[n(a)] = l[n(a)] || []).push([x, y]);
    Y.u.TR.forEach(z => ekle(z[0], z[1], z[2])); G.s.filter(h => G.u[h[0]] === "TR").forEach(h => new Set([h[4], ...h[3]]).forEach(a => ekle(a, G.d[2 * h[1]], G.d[2 * h[1] + 1])));
    const ada = ["Marmara", "Bozcaada", "Gökçeada"], sayi = Object.values(I).flat().length, yok = Object.entries(I).flatMap(([il, d]) => d.filter(([a, x, y]) => !ada.includes(a) && !(l[n(a)] || []).some(q => x === undefined || Math.hypot((q[0] / 100 - x) * .78, q[1] / 100 - y) * 111 < 12)).map(d => il + "/" + d[0]));
    if (sayi !== 922) hata.push("ilçe listesi 922 değil: " + sayi); if (yok.length) hata.push("listede olmayan ilçe: " + yok.join(", ")); }
  // 1) Her dilde form ve dört ekran
  for (const L of DILLER) for (const w of L === "tr" || L === "ar" ? [390, 1280] : [390]) { const {c, p, ek} = await sayfa(L, w);
    try { await hazirla(p, BASE, L); const r = await rota(p, L, "Istanbul", "Alexandroupoli", "TR");
      if (r.u.join() !== "TR,GR" || r.km < 270 || r.km > 310) ek("İstanbul–Dedeağaç yolu yanlış: " + JSON.stringify(r));
      const tas = async ad => { if (await p.evaluate(() => { const k = document.getElementById("y-kay"); return k.scrollWidth - k.clientWidth; }) > 0) ek(ad + " yana taşıyor"); if (/undefined|NaN|\{[a-z]\}|\[object/.test(await metin(p))) ek(ad + " ekranında bozuk metin"); };
      await tas("ilk ekran"); if ((await p.$$("#y-tb button")).length < 4) ek("ilk ekranda bölüm eksik"); await bolum(p, "h"); await tas("hazırlık"); await bolum(p, "y"); await tas("yol"); if (!(await metin(p)).includes("130")) ek("Türkiye otoyol sınırı yok");
      await p.click(".y-btn.go"); await tas("yeni ülke"); if (!(await p.innerText("#yd h2")).trim()) ek("yeni ülke başlığı yok"); await bolum(p, "m"); await tas("masraf"); if (!/7[.,٫]76/.test(await metin(p))) console.log("not: " + L + " masraf toplamı değişmiş (yakıt haftalık yenilenir)");
      await p.click("#y-acil"); await tas("acil"); if (!(await metin(p)).includes("112")) ek("acil ekranında 112 yok");
      await p.reload(); await p.waitForSelector("#yd[open]", {timeout:20000}).catch(() => ek("yenileyince ekran açılmıyor")); await p.goBack(); await p.waitForTimeout(300); if (!(await p.isVisible("#y-tb"))) ek("geri tuşu bölümden ilk ekrana dönmedi"); await p.goBack(); await p.waitForTimeout(300); if (await p.evaluate(() => document.getElementById("yd").open)) ek("geri tuşu ekranı kapatmıyor"); if (!p.url().includes("/road-trip/")) ek("geri tuşu sayfadan çıkardı");
    } catch (e) { ek(e.message.split("\n")[0]); } await c.close(); }
  // 2) Türkiye'den geçmeyen yolda Türkiye'ye özgü içerik çıkmaz; motosiklet ve feribot da çalışır
  for (const [a, z, pas, moto, var_] of [["Munich", "Zagreb", "DE", 0, "AT"], ["Paris", "London", "IN", 0, "GB"], ["Vienna", "Budapest", "TR", 1, "HU"], ["Istanbul", "Thessaloniki", "US", 1, "GR"]]) { const {c, p, ek} = await sayfa("tr", 390), ad = a + "–" + z + " " + pas;
    try { await hazirla(p, BASE, "tr"); const r = await rota(p, "tr", a, z, pas, moto); if (!r.u.includes(var_)) ek(ad + " ülkeleri yanlış: " + r.u);
      let t = await metin(p); for (const [k, x] of [["h", ""], ["y", ""], ["m", ""]]) { await bolum(p, k); t += await metin(p); }
      if (pas !== "TR" && /çıkış harcı/i.test(t)) ek(ad + ": Türk pasaportuna özgü çıkış harcı görünüyor"); if (!r.u.includes("TR") && pas !== "TR" && /HGS|Türkiye/.test(t)) ek(ad + ": Türkiye'ye özgü içerik görünüyor"); if (/undefined|NaN|\{[a-z]\}/.test(t)) ek(ad + ": bozuk metin");
    } catch (e) { ek(ad + " " + e.message.split("\n")[0]); } await c.close(); }
  // 2b) İlçe, sokak ve kapı numarası: tuş tuş yazılır, yer listeden bulunur, sokak ayrı alana düşer, dışarıya istek gitmez; yenileyince ve yön değişince korunur
  { const {c, p, ek} = await sayfa("tr", 390), dis = []; p.on("request", r => { if (!r.url().startsWith(BASE) && !/googletagmanager|google-analytics|tile\.openstreetmap\.org/.test(r.url())) dis.push(r.url()); });
    try { await hazirla(p, BASE, "tr"); await p.focus("#ym-a"); await p.keyboard.type("Bağdat Caddesi 300 Maltepe", {delay:5}); await p.waitForSelector("#ym-a-l b", {timeout:20000}); await p.keyboard.press("Enter");
      const d = () => p.evaluate(() => ["ym-a", "ym-as", "ym-b", "ym-bs"].map(i => document.getElementById(i).value)); let v = await d(); if (v[0] !== "Maltepe, İstanbul, Türkiye" || v[1] !== "Bağdat Caddesi 300") ek("Maltepe adresi yanlış ayrıldı: " + v);
      await p.focus("#ym-b"); await p.keyboard.type("Leoforos Dimokratias 200, Alexandroupoli", {delay:5}); await p.keyboard.press("Enter"); v = await d(); if (v[2] !== "Dedeağaç, Yunanistan" || v[3] !== "Leoforos Dimokratias 200") ek("Dedeağaç adresi yanlış ayrıldı: " + v);
      await p.fill("#ym-as", "Bağdat Caddesi 302"); await p.selectOption("#ym-pas", "TR"); await p.click("#ym-git"); await p.waitForSelector("#yd[open]"); const q = await p.evaluate(() => { const d = vtYol.durum(); return {km:d.R.km, u:d.R.ulke.map(x => x.i).join()}; }); if (q.u !== "TR,GR" || q.km < 295 || q.km > 335) ek("Maltepe–Dedeağaç yolu yanlış: " + JSON.stringify(q));
      const g = new URL(await p.getAttribute(".y-yt", "href")).searchParams; if (g.get("origin") !== "Bağdat Caddesi 302, Maltepe, İstanbul, Türkiye" || g.get("destination") !== "Leoforos Dimokratias 200, Alexandroupoli, Greece") ek("yol tarifi bağlantısı yanlış: " + g); if (!(await metin(p)).includes("Bağdat Caddesi 302, Maltepe")) ek("ilk ekranda açık adres yok");
      await p.reload(); await p.waitForSelector("#yd[open]", {timeout:20000}); if (Math.abs(await p.evaluate(() => vtYol.durum().R.km) - q.km) > 1) ek("yenileyince yol değişti"); await p.click(".y-x"); await p.click("#ym-ters"); v = await d(); if (v[0] !== "Dedeağaç, Yunanistan" || v[1] !== "Leoforos Dimokratias 200" || v[3] !== "Bağdat Caddesi 302") ek("yön değişince adres karıştı: " + v);
      for (const [y, ist] of [["10 Downing Street, London", "Londra, Birleşik Krallık|10 Downing Street"], ["Kadıköy", "Kadıköy, İstanbul, Türkiye|"], ["maltepe istanbul", "Maltepe, İstanbul, Türkiye|"], ["Karl-Marx-Straße 5, 12043 Berlin", "Berlin, Almanya|Karl-Marx-Straße 5, 12043"]]) { await p.fill("#ym-a", ""); await p.focus("#ym-a"); await p.keyboard.type(y, {delay:3}); await p.waitForSelector("#ym-a-l li[data-n]", {timeout:15000}); await p.waitForTimeout(100); await p.keyboard.press("Enter"); v = await d(); if (v[0] + "|" + v[1] !== ist) ek(y + " yanlış ayrıldı: " + v[0] + "|" + v[1]); }
      if (dis.length) ek("adres yazılırken dışarı istek gitti: " + dis[0]);
    } catch (e) { ek("adres: " + e.message.split("\n")[0]); } await c.close(); }
  await b.close();
  // 3) İnternetsiz: kaydet, site yeni sürüme geçsin, sunucu dursun, tarayıcı yeniden açılsın
  if (s) { const d = fs.mkdtempSync(path.join(os.tmpdir(), "yol-")), o = {viewport:{width:390, height:844}, locale:"tr"}, ek = m => hata.push("internetsiz: " + m);
    try { let c = await karo(await chromium.launchPersistentContext(d, o)), p = await c.newPage(); await hazirla(p, BASE, "tr"); await rota(p, "tr", "Istanbul", "Alexandroupoli", "TR"); await p.waitForFunction(() => vtYol.durum().hazir === 2, null, {timeout:30000});
      surum = "test-b"; const h = await c.newPage(); await h.goto(BASE + "/tr/"); await h.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update(); }); await h.waitForTimeout(2500);
      if (!(await h.evaluate(() => caches.keys())).includes("vt-yol")) ek("yeni sürüm yol kaydını sildi"); await c.close(); acik = false;
      c = await karo(await chromium.launchPersistentContext(d, o)); p = await c.newPage(); p.on("pageerror", e => ek("JS hatası " + e.message)); await c.setOffline(true); await p.goto(BASE + "/tr/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:15000});
      await p.click("#ym-devam button"); await bolum(p, "y"); await p.click(".y-btn.go"); if (!(await p.innerText("#yd h2")).includes("Yunanistan")) ek("Yunanistan kartı açılmadı"); await p.waitForTimeout(400);
      if (await p.evaluate(() => [...document.querySelectorAll("#yd img")].some(i => !i.naturalWidth))) ek("bayraklar yok"); if (!(await p.evaluate(() => caches.match("/veri/yol/yer.json")))) ek("ilçe listesi kaydedilmedi"); await p.click("#y-acil"); if (!(await metin(p)).includes("112")) ek("acil ekranı yok"); await c.close();
    } catch (e) { ek(e.message.split("\n")[0]); } fs.rmSync(d, {recursive:true, force:true}); }
  if (s) s.close(); if (hata.length) { console.log("Yoldayız testi: " + hata.length + " hata"); hata.forEach(h => console.log("- " + h)); process.exit(1); } console.log("Yoldayız testi temiz (" + DILLER.length + " dil, internetsiz açılış dahil)"); process.exit(0);
})();
