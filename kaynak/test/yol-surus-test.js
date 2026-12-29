// Yoldayız sürüş ekranı (27.12.2026): 11 dil, sahte konumla İstanbul–Dedeağaç; sınıra kalan yol, hız sınırları, sıradaki duraklar, yoldan ayrılma, kapanış, internetsiz.
// node kaynak/test/yol-surus-test.js   (iPhone motoru: MOTOR=webkit) DILLER=tr,ar ile bölünür; canlı: BASE=https://verotrip.com. Harita karosu istekleri dışarı çıkmaz.
const pw = require("playwright"), {karo} = require("./yol-ortak.js"), http = require("http"), fs = require("fs"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), DILLER = (process.env.DILLER || "tr,en,de,fr,nl,es,it,ru,ar,zh,ja").split(","), hata = [];
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2", webmanifest:"application/manifest+json"};
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
(async () => {
  const s = http.createServer((q, a) => { let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html"); if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); }
    a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream", "cache-control":"no-store"});
    // sahte konum için yolun gerçek noktaları sayfadan okunur
    if (f.endsWith(".html")) a.end(fs.readFileSync(f, "utf8").replace(/;? *upgrade-insecure-requests;?/g, "").replace("function suYer(){", "window.__dk=()=>DK&&{p:DK.p,km:DK.km};function suYer(){")); else fs.createReadStream(f).pipe(a); });
  await new Promise(r => s.listen(0, r)); const BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await karo(await pw[process.env.MOTOR || "chromium"].launch(), PNG);
  const kanca = h => h.replace("function suYer(){", "window.__dk=()=>DK&&{p:DK.p,km:DK.km};function suYer(){");
  const dil = async (L, w, h) => { const ek = m => hata.push(L + " " + w + "x" + h + ": " + m), c = await b.newContext({viewport:{width:w, height:h}, isMobile:true, hasTouch:true, locale:L, serviceWorkers:"block", permissions:["geolocation"], geolocation:{latitude:0, longitude:0, accuracy:5000}}), p = await c.newPage(), kr = [];
    if (process.env.BASE) await c.route(BASE + "/*/road-trip/", async r => { const y = await r.fetch(); await r.fulfill({response:y, body:kanca(await y.text())}); });
    p.on("pageerror", e => ek("JS hatası " + e.message)); p.on("console", m => { if (/Content Security Policy/.test(m.text())) ek("CSP: " + m.text().slice(0, 150)); }); p.on("request", r => { if (/\/v1\/karo\/|openstreetmap\.org/.test(r.url())) kr.push(r.url()); });
    await c.addInitScript(() => { localStorage.setItem("vt-cerez", "0"); if (!localStorage.getItem("vt-yol")) localStorage.setItem("vt-yol", JSON.stringify({a:"TR|Istanbul", b:"GR|Alexandroupoli", pas:"TR", git:1})); });
    const yazi = q => p.evaluate(q => (document.querySelector("#y-sur " + q) || {}).innerText || "", q);
    const git = async k => { const g = await p.evaluate(k => { const d = window.__dk(), q = d.p.find(x => x[2] >= k); return {latitude:q[1], longitude:q[0], accuracy:10}; }, k); await c.setGeolocation(g); };
    const bekle = f => p.waitForFunction(f, null, {timeout:15000});
    try { await p.goto(BASE + "/" + L + "/road-trip/"); await p.click("#ym-devam:not([hidden]) button", {timeout:30000}); await p.click("[data-su=ac]"); await p.waitForSelector("#y-sur .su-hiz>div>div", {state:"attached", timeout:40000});
      // konum doğruluğu kötüyse yer sayılmaz
      if (!(await yazi(".su-d"))) ek("konum yokken bekleme yazısı yok");
      await git(238); await bekle(() => !document.querySelector("#y-sur .su-d").textContent && /11/.test(document.querySelector("#y-sur .su-buyuk b").textContent.replace(/[١]/g, "1")) || document.documentElement.lang === "ar" && !document.querySelector("#y-sur .su-d").textContent);
      const hiz = await p.$$eval("#y-sur .su-hiz i", l => l.length); if (hiz !== 4) ek("Türkiye'de " + hiz + " hız levhası"); if ((await p.$$("#y-sur .su-dur>a[href]")).length !== 3) ek("sıradaki üç durak yok " + await yazi(".su-dur"));
      if (await p.locator("#y-sur .su-h .su-uc").count() !== 2) ek("yolun başında ve sonunda işaret yok"); if (await p.evaluate(() => [...document.querySelectorAll("#y-sur .su-cv b")].some(b => !b.textContent))) ek("alt şeritte kalan yol, süre ya da varış saati yok"); if (await p.locator("#y-sur .leaflet-tile").count()) ek("izinsiz sürüş haritası görseli"); if (await p.locator("#y-sur .su-h path").count() < 2) ek("yol çizgisi yok"); if (!(await p.$("#y-sur .su-ben"))) ek("konum işareti yok");
      const t = await p.evaluate(() => { const e = document.getElementById("y-sur"), o = [], g = e.querySelector(".su-bil"); const sn = e.querySelector(".su-more small"); if (!sn.offsetHeight) o.push("süre tahmini notu görünmüyor"); if (e.scrollWidth > e.clientWidth || g.scrollWidth > g.clientWidth) o.push("yana taşıyor"); if (e.querySelector(".su-h").getBoundingClientRect().height < 160) o.push("harita çok küçük"); if (innerHeight > innerWidth && e.querySelector(".su-more").getBoundingClientRect().bottom > innerHeight + 1) o.push("ayrıntılar düğmesi ekran dışında"); if (/undefined|NaN|\{\w+\}/.test(e.innerText)) o.push("bozuk metin " + e.innerText.slice(0, 200)); return o; }); t.forEach(ek);
      await c.setGeolocation({latitude:41.25, longitude:28.75, accuracy:10}); await p.waitForSelector("#y-sur .su-sec:not([hidden])"); if (await p.isVisible("#y-sur .su-izin")) ek("izin kutusu seçim düğmelerinin üstünde"); await p.click("[data-su=kalsin]"); await git(238); await bekle(() => !document.querySelector("#y-sur .su-d").textContent);
      const once0 = kr.length; if (once0 && await p.$("#y-sur .su-izin")) ek("izin verilmeden harita istendi"); await p.click("[data-su=hk]"); await bekle(() => document.querySelector("#y-sur .leaflet-tile")); if (kr.length <= once0) ek("izinden sonra harita istenmedi");
      if (await p.$("#y-sur .su-izin") || !(await p.isVisible("#y-sur .su-kr"))) ek("izinden sonra kaynak yazısı yok");
      // dar ve alçak ekranda izin kutusu açıkken de pusulaya dokunulur (düğme sırasının boşluğu dokunuşu yutmaz)
      if (await p.isVisible("#y-sur .su-izin") && await p.evaluate(() => { const n = document.querySelector("#y-sur .su-yon"); if (n.hidden) return false; const r = n.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !(h && h.closest(".su-yon")); })) ek("izin kutusu açıkken pusulaya dokunulamıyor");
      // GPS hızı: konum hızı yoksa tire; haritada genel hız sınırı yazmaz (29.12.2026)
      if (/50.{0,3}90|٥٠.{0,3}٩٠/.test(await yazi(".su-alt"))) ek("haritada genel hız sınırları yazıyor");
      await p.evaluate(() => { const g = navigator.geolocation, w = g.watchPosition.bind(g); window.__ver = null; g.watchPosition = (ok, no, o) => { window.__ver = v => ok({coords:v, timestamp:Date.now()}); return w(ok, no, o); }; }); await p.click("#y-sur .su-kapa"); await p.click("[data-su=ac]"); await p.waitForSelector("#y-sur .su-hiz>div>div", {state:"attached"});
      if ((await p.evaluate(() => { const q = window.__dk().p.find(x => x[2] >= 238); window.__ver({longitude:q[0], latitude:q[1], accuracy:10, speed:null, heading:null}); return document.querySelector("#y-sur .su-gps b").textContent; })) !== "–") ek("hız verisi yokken tire yok");
      const hizli = await p.evaluate(() => { const q = window.__dk().p.find(x => x[2] >= 238); window.__ver({longitude:q[0], latitude:q[1], accuracy:10, speed:25, heading:270}); return document.querySelector("#y-sur .su-gps b").textContent; }); if (!/^(90|٩٠)$/.test(hizli)) ek("GPS hızı yanlış: " + hizli);
      await p.waitForFunction(() => document.querySelector("#y-sur .su-gps b").textContent === "–", null, {timeout:9000}).catch(() => ek("eski hız ekranda kaldı"));
      await git(238);
      // gidiş yönü yukarı: harita döner; pusula kuzeyi yukarı alır
      const don = () => p.evaluate(() => getComputedStyle(document.querySelector("#y-sur .su-don")).transform);
      await p.waitForTimeout(700); if ((await don()) === "none" || (await don()) === "matrix(1, 0, 0, 1, 0, 0)") ek("harita gidiş yönüne dönmedi"); await p.click("[data-su=yon]"); await p.waitForTimeout(700); if (!/^matrix\(1, 0, 0, 1,|^none/.test(await don())) ek("pusula kuzeyi yukarı almadı " + await don()); await p.click("[data-su=yon]");
      // parmakla kaydırınca takip biter, düğmeyle döner
      const k = await p.locator("#y-sur .su-h").boundingBox(); await p.mouse.move(k.x + k.width / 2, k.y + k.height / 3); await p.mouse.down(); await p.mouse.move(k.x + k.width / 2 + 90, k.y + k.height / 3 + 60, {steps:6}); await p.mouse.up(); await p.click("[data-su=takip]"); if (await p.isVisible("[data-su=takip]")) ek("takibe dönülmedi");
      await p.click("#y-sur .su-more"); if (!(await p.isVisible("#y-sur .su-gm"))) ek("ayrıntılar açılmadı"); const tas = await p.evaluate(() => { const g = document.querySelector("#y-sur .su-bil"); return g.scrollWidth > g.clientWidth; }); if (tas) ek("ayrıntılar yana taşıyor"); await p.click("#y-sur .su-in"); if (await p.isVisible("#y-sur .su-gm")) ek("ayrıntılar kapanmadı");
      // konum gelirken dokunma: hiçbir düğme yeniden kurulmaz, parmak basılıyken gelen konum tıklamayı yutmaz (29.12.2026, iPhone'da birkaç kez basmak gerekiyordu)
      const DG = "#y-sur button, #y-sur a, #y-sur summary"; await p.evaluate(q => document.querySelectorAll(q).forEach(n => n.dataset.iz = "1"), DG); await git(240); await p.waitForTimeout(4600); await git(238);
      const yeniden = await p.evaluate(q => [...document.querySelectorAll(q)].filter(n => !n.dataset.iz && n.closest(".su-bil,.su-ust,.su-alt")).map(n => n.className || n.tagName), DG); if (yeniden.length) ek("konum gelince yeniden kurulan düğme: " + yeniden.join(", "));
      for (const [q, ac] of [[".su-more"], [".su-acil"], [".su-kapa"], [".su-hn summary", 1], [".su-dur>a[data-t=e]", 1], [".su-dur>a[data-t=f]", 1]]) { if (ac) { await p.click("#y-sur .su-more"); await p.waitForTimeout(100); }
        const n = p.locator("#y-sur " + q); await n.scrollIntoViewIfNeeded(); const r = await n.boundingBox(); await p.evaluate(q => { window.__tik = 0; document.querySelector("#y-sur " + q).addEventListener("click", x => { window.__tik++; x.preventDefault(); x.stopImmediatePropagation(); }, {capture:true, once:true}); }, q);
        await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await git(q.length % 2 ? 239 : 240.5); await p.waitForTimeout(250); await p.mouse.up(); if (!(await p.evaluate(() => window.__tik))) ek("basılırken konum gelince dokunma kayboldu: " + q); if (ac) await p.click("#y-sur .su-in"); }
      await git(238); await bekle(() => /11|١١/.test(document.querySelector("#y-sur .su-buyuk b").textContent));
      // yoldan ayrılınca son yer korunur
      const once = await yazi(".su-buyuk b"); await c.setGeolocation({latitude:41.5, longitude:26.6, accuracy:10}); await bekle(() => document.querySelector("#y-sur .su-d").textContent); if ((await yazi(".su-buyuk b")) !== once) ek("yoldan ayrılınca uzaklık değişti " + once + " → " + await yazi(".su-buyuk b"));
      // Yunanistan: varışa kalan ve ülkenin sınırları
      await git(280); await bekle(() => !document.querySelector("#y-sur .su-d").textContent && /30|٣٠/.test(document.querySelector("#y-sur .su-hiz i").textContent));
      // Yunanistan şehir içi 30, geniş yolda 50: levha 30 gösterir, ülke notu 50'yi söyler
      await p.click("#y-sur .su-more"); await p.click("#y-sur .su-hn summary"); if (!/50|٥٠/.test(await yazi(".su-hn p"))) ek("Yunanistan hız notunda 50 yok"); await p.click("#y-sur .su-in");
      // internet gidince rakamlar güncellenmeye devam eder
      await c.setOffline(true); const x = await yazi(".su-buyuk b"); await git(287); await p.waitForFunction(x => document.querySelector("#y-sur .su-buyuk b").innerText !== x, x, {timeout:15000}); await c.setOffline(false);
      // geri tuşu ve Esc yalnız sürüş ekranını kapatır
      await p.goBack(); await p.waitForTimeout(300); if (await p.$("#y-sur") || !(await p.$("#y-tb"))) ek("geri tuşu yol ekranına dönmedi"); await p.click("[data-su=ac]"); await p.keyboard.press("Escape"); await p.waitForTimeout(200); if (await p.$("#y-sur") || !(await p.evaluate(() => document.getElementById("yd").open))) ek("Esc yalnız sürüş ekranını kapatmadı");
      await p.click("[data-su=ac]"); await p.click("[data-su=acil]"); await p.waitForTimeout(200); if (await p.$("#y-sur") || !(await p.$(".y-no"))) ek("acil ekranı açılmadı");
      // yoldan uzaktayken "Konumumdan yol çiz": başlangıç bulunulan yer olur, cihaza girilen başlangıç yazılı kalır
      await c.setGeolocation({latitude:41.25, longitude:28.75, accuracy:10}); await p.click('[data-a="kapa"]'); await p.click("[data-su=ac]"); await p.waitForSelector("#y-sur .su-sec:not([hidden]) [data-su=buradan]", {timeout:30000});
      const bas = await yazi("header small"); await p.click("[data-su=buradan]"); await p.waitForFunction(x => { const n = document.querySelector("#y-sur header small"), d = window.__dk(); return n.textContent !== x && d && document.querySelector("#y-sur .su-hiz>div>div") && document.querySelector("#y-sur .su-sec").hidden; }, bas, {timeout:30000});
      const yazildi = () => p.evaluate(() => { const t = localStorage.getItem("vt-yol"); return JSON.parse(t).a !== "TR|Istanbul" || /@2875(\.0)?,4125/.test(t); });
      if (await yazildi()) ek("bulunulan yer cihaza yazıldı");
      // uzaklaşınca yine sorulur; yolda kalmak seçilince düğmeler kapanır ve yol değişmez
      const yeni = await yazi("header small"); await c.setGeolocation({latitude:41.7, longitude:27.0, accuracy:10}); await p.click("#y-sur .su-sec:not([hidden]) [data-su=kalsin]"); if (await p.isVisible("#y-sur .su-sec")) ek("kalınca seçim düğmeleri kapanmadı"); if ((await yazi("header small")) !== yeni) ek("kalınca yol değişti");
      // yol değiştirme düğmesi (⇅) de bulunulan yeri cihaza ya da varış kutusuna taşımaz
      await p.click("[data-su=kapa]"); await p.evaluate(() => { document.getElementById("yd").close(); document.getElementById("ym-ters").click(); });
      if (await p.evaluate(() => /@2875(\.0)?,4125/.test(localStorage.getItem("vt-yol")) || JSON.parse(localStorage.getItem("vt-yol")).b !== "TR|Istanbul")) ek("⇅ sonrası bulunulan yer cihaza yazıldı");
    } catch (e) { ek(e.message.split("\n").slice(0, 2).join(" ")); } await c.close(); };
  for (let i = 0; i < DILLER.length; i += 3) await Promise.all(DILLER.slice(i, i + 3).map(L => dil(L, 390, 844)));
  await dil("de", 360, 640); await dil("de", 320, 568); await dil("ru", 844, 390); await dil("tr", 390, 664);
  await b.close(); s.close(); console.log(hata.length ? "Sürüş ekranı testi: " + hata.length + " hata\n- " + hata.join("\n- ") : "Sürüş ekranı testi temiz (" + DILLER.length + " dil)"); process.exit(hata.length ? 1 : 0);
})();
