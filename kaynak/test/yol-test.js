// Yoldayız (/road-trip/) testi: klavyeyle form, dört ekran, pasaporta göre içerik ve internetsiz açılış (25.12.2026).
// Yerel: node kaynak/test/yol-test.js   Canlı: BASE=https://verotrip.com node kaynak/test/yol-test.js (canlıda internetsiz bölümünün sunucu durdurma adımı atlanır)
const {chromium} = require("playwright"), http = require("http"), fs = require("fs"), os = require("os"), path = require("path");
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
const metin = p => p.innerText("#y-kay");
(async () => {
  const s = process.env.BASE ? null : await sunucu(), BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await chromium.launch();
  const sayfa = async (L, w) => { const c = await b.newContext({viewport:{width:w, height:844}, locale:L, serviceWorkers:"block"}), p = await c.newPage(), ek = m => hata.push(L + " " + w + ": " + m); p.on("pageerror", e => ek("JS hatası " + e.message)); await p.route(/googletagmanager|google-analytics/, r => r.abort()); return {c, p, ek}; };
  // 1) Her dilde form ve dört ekran
  for (const L of DILLER) for (const w of L === "tr" || L === "ar" ? [390, 1280] : [390]) { const {c, p, ek} = await sayfa(L, w);
    try { await hazirla(p, BASE, L); const r = await rota(p, L, "Istanbul", "Alexandroupoli", "TR");
      if (r.u.join() !== "TR,GR" || r.km < 270 || r.km > 310) ek("İstanbul–Dedeağaç yolu yanlış: " + JSON.stringify(r));
      const tas = async ad => { if (await p.evaluate(() => { const k = document.getElementById("y-kay"); return k.scrollWidth - k.clientWidth; }) > 0) ek(ad + " yana taşıyor"); if (/undefined|NaN|\{[a-z]\}|\[object/.test(await metin(p))) ek(ad + " ekranında bozuk metin"); };
      await tas("hazırlık"); await p.click("#y-tb [data-t=y]"); await tas("yol"); if (!(await metin(p)).includes("130")) ek("Türkiye otoyol sınırı yok");
      await p.click(".y-btn.go"); await tas("yeni ülke"); if (!(await p.innerText("#yd h2")).trim()) ek("yeni ülke başlığı yok"); await p.click("#y-tb [data-t=m]"); await tas("masraf"); if (!/7[.,٫]76/.test(await metin(p))) console.log("not: " + L + " masraf toplamı değişmiş (yakıt haftalık yenilenir)");
      await p.click("#y-acil"); await tas("acil"); if (!(await metin(p)).includes("112")) ek("acil ekranında 112 yok");
      await p.reload(); await p.waitForSelector("#yd[open]", {timeout:20000}).catch(() => ek("yenileyince ekran açılmıyor")); await p.goBack(); await p.waitForTimeout(300); if (await p.evaluate(() => document.getElementById("yd").open)) ek("geri tuşu ekranı kapatmıyor"); if (!p.url().includes("/road-trip/")) ek("geri tuşu sayfadan çıkardı");
    } catch (e) { ek(e.message.split("\n")[0]); } await c.close(); }
  // 2) Türkiye'den geçmeyen yolda Türkiye'ye özgü içerik çıkmaz; motosiklet ve feribot da çalışır
  for (const [a, z, pas, moto, var_] of [["Munich", "Zagreb", "DE", 0, "AT"], ["Paris", "London", "IN", 0, "GB"], ["Vienna", "Budapest", "TR", 1, "HU"], ["Istanbul", "Thessaloniki", "US", 1, "GR"]]) { const {c, p, ek} = await sayfa("tr", 390), ad = a + "–" + z + " " + pas;
    try { await hazirla(p, BASE, "tr"); const r = await rota(p, "tr", a, z, pas, moto); if (!r.u.includes(var_)) ek(ad + " ülkeleri yanlış: " + r.u);
      let t = await metin(p); for (const [k, x] of [["y", ""], ["m", ""]]) { await p.click(`#y-tb [data-t=${k}]`); t += await metin(p); }
      if (pas !== "TR" && /çıkış harcı/i.test(t)) ek(ad + ": Türk pasaportuna özgü çıkış harcı görünüyor"); if (!r.u.includes("TR") && pas !== "TR" && /HGS|Türkiye/.test(t)) ek(ad + ": Türkiye'ye özgü içerik görünüyor"); if (/undefined|NaN|\{[a-z]\}/.test(t)) ek(ad + ": bozuk metin");
    } catch (e) { ek(ad + " " + e.message.split("\n")[0]); } await c.close(); }
  await b.close();
  // 3) İnternetsiz: kaydet, site yeni sürüme geçsin, sunucu dursun, tarayıcı yeniden açılsın
  if (s) { const d = fs.mkdtempSync(path.join(os.tmpdir(), "yol-")), o = {viewport:{width:390, height:844}, locale:"tr"}, ek = m => hata.push("internetsiz: " + m);
    try { let c = await chromium.launchPersistentContext(d, o), p = await c.newPage(); await hazirla(p, BASE, "tr"); await rota(p, "tr", "Istanbul", "Alexandroupoli", "TR"); await p.waitForFunction(() => vtYol.durum().hazir === 2, null, {timeout:30000});
      surum = "test-b"; const h = await c.newPage(); await h.goto(BASE + "/tr/"); await h.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update(); }); await h.waitForTimeout(2500);
      if (!(await h.evaluate(() => caches.keys())).includes("vt-yol")) ek("yeni sürüm yol kaydını sildi"); await c.close(); acik = false;
      c = await chromium.launchPersistentContext(d, o); p = await c.newPage(); p.on("pageerror", e => ek("JS hatası " + e.message)); await c.setOffline(true); await p.goto(BASE + "/tr/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:15000});
      await p.click("#ym-devam button"); await p.click("#y-tb [data-t=y]"); await p.click(".y-btn.go"); if (!(await p.innerText("#yd h2")).includes("Yunanistan")) ek("Yunanistan kartı açılmadı"); await p.waitForTimeout(400);
      if (await p.evaluate(() => [...document.querySelectorAll("#yd img")].some(i => !i.naturalWidth))) ek("bayraklar yok"); await p.click("#y-acil"); if (!(await metin(p)).includes("112")) ek("acil ekranı yok"); await c.close();
    } catch (e) { ek(e.message.split("\n")[0]); } fs.rmSync(d, {recursive:true, force:true}); }
  if (s) s.close(); if (hata.length) { console.log("Yoldayız testi: " + hata.length + " hata"); hata.forEach(h => console.log("- " + h)); process.exit(1); } console.log("Yoldayız testi temiz (" + DILLER.length + " dil, internetsiz açılış dahil)"); process.exit(0);
})();
