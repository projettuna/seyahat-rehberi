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
  // 0) Türkiye'nin 922 ilçesinin hepsi kendi yerinde bulunuyor (25.12.2026: Kaş ve on ilçe listeden düşmüştü)
  { const n = t => t.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[^a-z0-9]/g, ""), oku = f => JSON.parse(fs.readFileSync(path.join(KOK, f), "utf8")), I = oku("kaynak/test/tr-ilceler.json").il, Y = oku("veri/yol/yer.json"), G = oku("veri/yol/ag.json"), l = {}, ekle = (a, x, y) => (l[n(a)] = l[n(a)] || []).push([x, y]);
    Y.u.TR.forEach(z => ekle(z[0], z[1], z[2])); G.s.filter(h => G.u[h[0]] === "TR").forEach(h => new Set([h[4], ...h[3]]).forEach(a => ekle(a, G.d[2 * h[1]], G.d[2 * h[1] + 1])));
    { const A = oku("veri/yol/ada.json"), U = G.u.concat(A.u); A.s.filter(h => U[h[0]] === "TR").forEach(h => new Set([h[4], ...h[3].map(a => a.replace(/ Adası$/, ""))]).forEach(a => ekle(a, h[1], h[2]))); }
    const sayi = Object.values(I).flat().length, yok = Object.entries(I).flatMap(([il, d]) => d.filter(([a, x, y]) => !(l[n(a)] || []).some(q => x === undefined || Math.hypot((q[0] / 100 - x) * .78, q[1] / 100 - y) * 111 < 12)).map(d => il + "/" + d[0]));
    if (sayi !== 922) hata.push("ilçe listesi 922 değil: " + sayi); if (yok.length) hata.push("listede olmayan ilçe: " + yok.join(", ")); }
  // 0b) Adalar, Monako ve Kıbrıs: ek ağ ana ağa uyuyor, listedeki her yere yol var, mesafeler ve feribotlar beklenen aralıkta (elle denetlenmiş değerler, 25.12.2026)
  { const oku = f => JSON.parse(fs.readFileSync(path.join(KOK, f), "utf8")), F = new Function(fs.readFileSync(path.join(KOK, "kaynak/yol/rota.js"), "utf8") + ";return{agHazir,adaEkle,yolBul,bagla}")(), X = oku("veri/yol/ada.json"), G0 = oku("veri/yol/ag.json");
    if (X.n[0] !== G0.d.length / 2 || X.n[1] !== G0.e.length) hata.push("ada.json ag.json'a uymuyor: node kaynak/yol/ada/uret.js yeniden koşulmalı");
    else { X.kap.forEach(j => { if (G0.e[j][4] !== 2) hata.push("kapatılan kenar feribot değil: " + j); }); if (X.e.some(q => q[3] < 0 || q[4] < 2 && !q[3])) hata.push("ada.json'da ülkesiz yol var");
      const G = F.agHazir(F.adaEkle(G0, X)), ist = G.s.find(s => s[4] === "Istanbul")[1], yol = (a, k) => { const s = G.as.find(q => q[4] === k), n = F.bagla(G, s[1], s[2], G.u[s[0]]); return n < 0 ? null : F.yolBul(G, a, n, []); };
      G.as.forEach(s => { if (s[3].length !== 11 || s[3].some(a => !a)) hata.push("ada adı eksik: " + s[4]); const o = yol(ist, s[4]); if (!o) hata.push("adaya yol yok: " + s[4]); else if (o.feribot.some(f => f.bel)) hata.push("araba aldığı belirsiz hat: " + s[4]); });
      for (const [k, a, b, f] of [["Chios", 600, 690, [15]], ["Kos", 640, 710, [15, 91, 42, 160]], ["Corfu", 830, 920, [35]], ["Kyrenia", 890, 1000, [120]], ["Monaco", 2100, 2280, []], ["Limassol", 960, 1060, [1047]], ["Gökçeada", 300, 360, [28]], ["Gran Canaria", 3700, 4100, [1268]]]) { const o = yol(ist, k), g = o && o.feribot.map(q => Math.round(q.km)); if (!o || o.km < a || o.km > b || g.join() !== f.join()) hata.push("İstanbul–" + k + " beklenmedik: " + (o ? Math.round(o.km) + " km, feribot " + g : "yol yok")); }
      // Türkiye'den arabayla Midilli'ye Ayvalık'tan, İtalya'dan Arnavutluk'a Bari'den geçilir
      for (const [x, y, f] of [["Istanbul", "Mitilini", 26], ["Bari", "Tirana", 219]]) { const n = q => G.s.find(s => s[4] === q)[1], o = F.yolBul(G, n(x), n(y), []); if (!o || o.feribot.map(q => Math.round(q.km)).join() !== String(f)) hata.push(x + "–" + y + " beklenen feribottan geçmiyor"); }
      // deniz: aynı ülkede feribottan sonra devam eden yol çizgisi denizin üstünden düz geçmez
      const o = yol(G.s.find(s => s[4] === "Athens")[1], "Santorini"); if (!o || !o.ulke[0].yol.some(p => p[2])) hata.push("feribot sonrası yol çizgisi denizden geçiyor"); } }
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
  // 1b) Her dilde feribotlu yol: deniz mesafesi ayrı yazar; Kıbrıs'ın iki yakası ve feribotu olmayan ada açık mesaj verir; Monako'ya karadan gidilir
  for (const L of DILLER) { const {c, p, ek} = await sayfa(L, 390), X = JSON.parse(fs.readFileSync(path.join(KOK, "veri/yol/ada.json"), "utf8")).s, ad = k => X.find(s => s[4] === k)[3][SIRA.indexOf(L)];
    const git = async (a, z) => { await p.evaluate(([a, z]) => { const v = JSON.parse(localStorage.getItem("vt-yol") || "{}"); v.a = a; v.b = z; v.kac = []; v.t = "h"; localStorage.setItem("vt-yol", JSON.stringify(v)); history.replaceState(null, ""); }, [a, z]); await p.reload(); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:20000}); await p.click("#ym-git"); };
    try { await hazirla(p, BASE, L); await yaz(p, L, "#ym-a", "Istanbul"); await p.focus("#ym-b"); await p.keyboard.type(ad("Chios").replace(/ \(.*/, ""), {delay:5}); await p.waitForTimeout(150); await p.keyboard.press("Enter"); await p.selectOption("#ym-pas", "DE"); await p.click("#ym-git"); await p.waitForSelector("#yd[open] #y-fer", {timeout:8000});
      if (!/15/.test(await p.innerText("#y-fer li"))) ek("feribotun deniz mesafesi yok"); if (!(await p.waitForFunction(() => / – /.test(document.querySelector("#y-fer li").textContent), null, {timeout:15000}).catch(() => 0))) ek("iskele adları yazmıyor: " + await p.innerText("#y-fer li"));
      for (const t of ["h", "y", "r", "m"]) { await p.click("#y-tb [data-t=" + t + "]"); await p.waitForTimeout(t === "r" ? 900 : 60); if (/undefined|NaN|\{[a-z]\}|\[object/.test(await metin(p))) ek("Sakız " + t + " ekranında bozuk metin"); if (await p.evaluate(() => { const k = document.getElementById("y-kay"); return k.scrollWidth - k.clientWidth; }) > 0) ek("Sakız " + t + " yana taşıyor"); }
      await p.click('[data-a="cik"]').catch(() => 0); await git("KKTC|Kyrenia", "CY|Limassol"); const m1 = await p.innerText("#ym-durum"); if (!m1 || await p.evaluate(() => document.getElementById("yd").open)) ek("Kıbrıs'ın iki yakası için mesaj yok");
      await git("PT|Lisbon", "PT@-1693,3267,Funchal,Madeira"); const m2 = await p.innerText("#ym-durum"); if (!m2 || m2 === m1) ek("Funchal için mesaj yok"); await git("TR|Istanbul", "KKTC|Kyrenia"); await p.waitForSelector("#yd[open] #y-fer", {timeout:5000}).catch(() => ek("Girne yolu açılmıyor")); for (const t of ["y", "m"]) { await p.click("#y-tb [data-t=" + t + "]"); if (t === "y") await p.click(".y-btn.go"); if (/undefined|NaN|KKTC@|\[object/.test(await metin(p)) || await p.$('#yd a[href*="ulke-kktc"]')) ek("Girne " + t + " ekranı bozuk"); }
      await git("FR|Nice", "MC|Monaco"); await p.waitForSelector("#yd[open]", {timeout:5000}); if (await p.$("#y-fer")) ek("Monako yolunda feribot görünüyor");
    } catch (e) { ek("feribotlu yol: " + e.message.split("\n")[0]); } await c.close(); }
  // 2) Türkiye'den geçmeyen yolda Türkiye'ye özgü içerik çıkmaz; motosiklet ve feribot da çalışır
  for (const [a, z, pas, moto, var_] of [["Munich", "Zagreb", "DE", 0, "AT"], ["Paris", "London", "IN", 0, "GB"], ["Vienna", "Budapest", "TR", 1, "HU"], ["Istanbul", "Thessaloniki", "US", 1, "GR"]]) { const {c, p, ek} = await sayfa("tr", 390), ad = a + "–" + z + " " + pas;
    try { await hazirla(p, BASE, "tr"); const r = await rota(p, "tr", a, z, pas, moto); if (!r.u.includes(var_)) ek(ad + " ülkeleri yanlış: " + r.u);
      let t = await metin(p); for (const [k, x] of [["y", ""], ["m", ""]]) { await p.click(`#y-tb [data-t=${k}]`); t += await metin(p); }
      if (pas !== "TR" && /çıkış harcı/i.test(t)) ek(ad + ": Türk pasaportuna özgü çıkış harcı görünüyor"); if (!r.u.includes("TR") && pas !== "TR" && /HGS|Türkiye/.test(t)) ek(ad + ": Türkiye'ye özgü içerik görünüyor"); if (/undefined|NaN|\{[a-z]\}/.test(t)) ek(ad + ": bozuk metin");
    } catch (e) { ek(ad + " " + e.message.split("\n")[0]); } await c.close(); }
  // 2b) İlçe, sokak ve kapı numarası: tuş tuş yazılır, yer listeden bulunur, sokak yerin önünde aynı kutuda kalır, dışarıya istek gitmez; yenileyince ve yön değişince korunur
  { const {c, p, ek} = await sayfa("tr", 390), dis = []; p.on("request", r => { if (!r.url().startsWith(BASE) && !/googletagmanager|google-analytics/.test(r.url())) dis.push(r.url()); });
    try { await hazirla(p, BASE, "tr"); await p.focus("#ym-a"); await p.keyboard.type("Bağdat Caddesi 300 Maltepe", {delay:5}); await p.waitForSelector("#ym-a-l b", {timeout:20000}); await p.keyboard.press("Enter");
      const d = () => p.evaluate(() => ["ym-a", "ym-b"].map(i => document.getElementById(i).value)); let v = await d(); if (v[0] !== "Bağdat Caddesi 300, Maltepe, İstanbul, Türkiye") ek("Maltepe adresi yanlış: " + v);
      await p.focus("#ym-b"); await p.keyboard.type("Leoforos Dimokratias 200, Alexandroupoli", {delay:5}); await p.keyboard.press("Enter"); v = await d(); if (v[1] !== "Leoforos Dimokratias 200, Dedeağaç, Yunanistan") ek("Dedeağaç adresi yanlış: " + v);
      await p.selectOption("#ym-pas", "TR"); await p.click("#ym-git"); await p.waitForSelector("#yd[open]"); const q = await p.evaluate(() => { const d = vtYol.durum(); return {km:d.R.km, u:d.R.ulke.map(x => x.i).join()}; }); if (q.u !== "TR,GR" || q.km < 295 || q.km > 335) ek("Maltepe–Dedeağaç yolu yanlış: " + JSON.stringify(q));
      const g = new URL(await p.getAttribute(".y-yt", "href")).searchParams; if (g.get("origin") !== "Bağdat Caddesi 300, Maltepe, İstanbul, Türkiye" || g.get("destination") !== "Leoforos Dimokratias 200, Alexandroupoli, Greece") ek("yol tarifi bağlantısı yanlış: " + g); if (!(await metin(p)).includes("Bağdat Caddesi 300, Maltepe")) ek("hazırlık ekranında açık adres yok");
      await p.reload(); await p.waitForSelector("#yd[open]", {timeout:20000}); if (Math.abs(await p.evaluate(() => vtYol.durum().R.km) - q.km) > 1) ek("yenileyince yol değişti"); await p.click(".y-x"); await p.click("#ym-ters"); v = await d(); if (v[0] !== "Leoforos Dimokratias 200, Dedeağaç, Yunanistan" || v[1] !== "Bağdat Caddesi 300, Maltepe, İstanbul, Türkiye") ek("yön değişince adres karıştı: " + v);
      for (const [y, ist] of [["10 Downing Street, London", "10 Downing Street, Londra, Birleşik Krallık"], ["Kadıköy", "Kadıköy, İstanbul, Türkiye"], ["maltepe istanbul", "Maltepe, İstanbul, Türkiye"], ["Karl-Marx-Straße 5, 12043 Berlin", "Karl-Marx-Straße 5, 12043, Berlin, Almanya"]]) { await p.fill("#ym-a", ""); await p.focus("#ym-a"); await p.keyboard.type(y, {delay:3}); await p.waitForSelector("#ym-a-l li[data-n] .ym-by:not(.ym-pin)", {timeout:15000}); await p.waitForTimeout(100); await p.keyboard.press("Enter"); v = await d(); if (v[0] !== ist) ek(y + " yanlış anlaşıldı: " + v[0]); }
      if (dis.length) ek("adres yazılırken dışarı istek gitti: " + dis[0]);
    } catch (e) { ek("adres: " + e.message.split("\n")[0]); } await c.close(); }
  await b.close();
  // 3) İnternetsiz: kaydet, site yeni sürüme geçsin, sunucu dursun, tarayıcı yeniden açılsın
  if (s) { const d = fs.mkdtempSync(path.join(os.tmpdir(), "yol-")), o = {viewport:{width:390, height:844}, locale:"tr"}, ek = m => hata.push("internetsiz: " + m);
    try { let c = await chromium.launchPersistentContext(d, o), p = await c.newPage(); await hazirla(p, BASE, "tr"); await rota(p, "tr", "Istanbul", "Alexandroupoli", "TR"); await p.waitForFunction(() => vtYol.durum().hazir === 2, null, {timeout:30000});
      surum = "test-b"; const h = await c.newPage(); await h.goto(BASE + "/tr/"); await h.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update(); }); await h.waitForTimeout(2500);
      if (!(await h.evaluate(() => caches.keys())).includes("vt-yol")) ek("yeni sürüm yol kaydını sildi"); await c.close(); acik = false;
      c = await chromium.launchPersistentContext(d, o); p = await c.newPage(); p.on("pageerror", e => ek("JS hatası " + e.message)); await c.setOffline(true); await p.goto(BASE + "/tr/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:15000});
      await p.click("#ym-devam button"); await p.click("#y-tb [data-t=y]"); await p.click(".y-btn.go"); if (!(await p.innerText("#yd h2")).includes("Yunanistan")) ek("Yunanistan kartı açılmadı"); await p.waitForTimeout(400);
      if (await p.evaluate(() => [...document.querySelectorAll("#yd img")].some(i => !i.naturalWidth))) ek("bayraklar yok"); if (!(await p.evaluate(() => caches.match("/veri/yol/yer.json")))) ek("ilçe listesi kaydedilmedi"); await p.click("#y-acil"); if (!(await metin(p)).includes("112")) ek("acil ekranı yok"); await c.close();
    } catch (e) { ek(e.message.split("\n")[0]); } fs.rmSync(d, {recursive:true, force:true}); }
  if (s) s.close(); if (hata.length) { console.log("Yoldayız testi: " + hata.length + " hata"); hata.forEach(h => console.log("- " + h)); process.exit(1); } console.log("Yoldayız testi temiz (" + DILLER.length + " dil, internetsiz açılış dahil)"); process.exit(0);
})();
