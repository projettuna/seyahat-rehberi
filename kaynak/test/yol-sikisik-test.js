// Yayındaki hâl (26.12.2026): durak ve kasaba yolu dosyaları yalnız .gz olarak durur, sayfada VGZ=1 (kaynak/yayin/sikistir.js). Depoda dosya değiştirmeden
// sunucu aynısını taklit eder. Bakılanlar: duraklar ve kasaba yolu açılır, .json istenmez, internetsiz kayıt açılır, DecompressionStream'i olmayan eski tarayıcı.
// Yerel: node kaynak/test/yol-sikisik-test.js   MOTOR=webkit: iPhone (Safari motoru), yalnız çevrimiçi bölüm
const pw = require("playwright"), MOTOR = process.env.MOTOR || "chromium", chromium = pw[MOTOR], {bolum, karo} = require("./yol-ortak.js"), {sikisir, sayfaYama} = require("../yayin/sikistir.js");
const http = require("http"), fs = require("fs"), os = require("os"), path = require("path"), zlib = require("zlib");
const KOK = path.resolve(__dirname, "../.."), TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2", webmanifest:"application/manifest+json", gz:"application/gzip"};
let acik = true; const hata = [], istek = [], oku = f => JSON.parse(fs.readFileSync(path.join(KOK, f), "utf8"));
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => { if (!acik) return q.socket.destroy();
  const u = decodeURIComponent(q.url.split("?")[0]).slice(1), yok = () => { a.writeHead(404); a.end(); }; let f = path.join(KOK, u); istek.push(u);
  if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  const gz = u.endsWith(".gz") && sikisir(u.slice(0, -3)); if (gz) f = f.slice(0, -3); else if (sikisir(u)) return yok();   // yayında .json silinmiş durumda
  if (!f.startsWith(KOK) || !fs.existsSync(f)) return yok();
  let b = fs.readFileSync(f); if (/[\\/]road-trip[\\/]index\.html$/.test(f)) b = sayfaYama(b.toString()); if (f.endsWith(".html")) b = b.toString().replace(/;? *upgrade-insecure-requests;?/g, "");   // Safari motoru bu kuralı yerel sunucuda da uygular, dosyalar inmez (yol-harita-test ile aynı)
  if (gz) b = zlib.gzipSync(b);
  a.writeHead(200, {"content-type":TUR[gz ? "gz" : f.split(".").pop()] || "application/octet-stream", "cache-control":"no-store"}); a.end(b); }).listen(0, () => r(s)); });
const hazirla = async (p, base) => { await p.goto(base + "/tr/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:20000}); await p.click('[data-cz="0"]', {timeout:1500}).catch(() => 0); };
const yakit = async p => { await bolum(p, "r"); await p.waitForSelector("#yr-l", {timeout:30000}); await p.click("[data-yr-tur=f]"); return (await p.$$("#yr-l li")).length; };
const kayitli = async (p, base, a, b) => { await p.evaluate(([a, z]) => { localStorage.setItem("vt-yol", JSON.stringify({a, b:z, kac:[], pas:"TR", git:0})); history.replaceState(null, ""); }, [a, b]); await p.goto("about:blank"); await hazirla(p, base); await p.click("#ym-git"); await p.waitForSelector("#yd[open]", {timeout:8000}); };
const an = a => { const z = oku("veri/yol/yer.json").u.TR.find(q => q[0] === a); return "TR@" + z[1] + "," + z[2] + "," + z[0] + "," + (z[3] || "") + (z.length > 6 ? "," + z[6] + "," + z[7] : ""); };
(async () => {
  const s = await sunucu(), BASE = "http://localhost:" + s.address().port, tarayici = await karo(await chromium.launch());
  const inen = () => ({d:istek.filter(u => /^veri\/yol\/durak\/.+\.json\.gz$/.test(u)).length, y:istek.filter(u => /^veri\/yol\/yan\/.+\.json\.gz$/.test(u)).length, acik:istek.filter(u => sikisir(u))});
  for (const eski of [false, true]) { const ek = m => hata.push((eski ? "eski tarayıcı: " : "") + m); istek.length = 0;
    const c = await tarayici.newContext({viewport:{width:390, height:844}, locale:"tr", serviceWorkers:"block"}), p = await c.newPage(); p.on("pageerror", e => ek("JS hatası " + e.message));
    const iz = []; p.on("console", m => { if (m.type() === "error") iz.push(m.text()); }); p.on("requestfailed", r => iz.push("inmedi " + r.url().replace(BASE, "")));   // kırmızıysa nedeni günlükte görünsün
    if (eski) await p.addInitScript(() => { delete window.DecompressionStream; });
    try { await hazirla(p, BASE); await kayitli(p, BASE, an("Fethiye"), an("Kaş")); const n = await yakit(p); if (n < 8) ek("Fethiye–Kaş yakıt az " + n);
      const i = inen(); if (!i.d || !i.y) ek("sıkışık dosya istenmedi " + JSON.stringify([i.d, i.y])); if (i.acik.length) ek(".json istendi: " + i.acik[0]);
      if (eski && !istek.some(u => /^app\/gunzip-/.test(u))) ek("yedek açıcı inmedi"); if (!eski && istek.some(u => /^app\/gunzip-/.test(u))) ek("yedek açıcı boşuna indi");
    } catch (e) { ek(e.message.split("\n")[0] + " · " + iz.slice(0, 5).join(" · ")); } await c.close(); }
  // internetsiz: kaydet, sunucuyu kapat, yeniden aç
  if (MOTOR === "chromium") { const ek = m => hata.push("internetsiz: " + m), d = fs.mkdtempSync(path.join(os.tmpdir(), "sikisik-")), o = {viewport:{width:390, height:844}, locale:"tr"};
    try { let c = await karo(await chromium.launchPersistentContext(d, o)), p = await c.newPage(); await hazirla(p, BASE); await kayitli(p, BASE, an("Fethiye"), an("Kaş")); await p.waitForFunction(() => vtYol.durum().hazir === 2, null, {timeout:90000});
      const k = await p.evaluate(async () => { const k = await caches.open("vt-yol"), l = (await k.keys()).map(q => new URL(q.url).pathname).filter(y => /\/yol\/(durak|yan)\//.test(y)), ilk = l.length ? await (await k.match(l[0])).text() : ""; return {n:l.length, gz:l.filter(y => y.endsWith(".gz")).length, ilk:ilk[0]}; });
      if (!k.n || k.gz || k.ilk !== "{") ek("kayıt .json adıyla açılmış durmuyor " + JSON.stringify(k)); await c.close(); acik = false;
      c = await karo(await chromium.launchPersistentContext(d, o)); p = await c.newPage(); p.on("pageerror", e => ek("JS hatası " + e.message)); await c.setOffline(true); await p.goto(BASE + "/tr/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:15000});
      await p.click("#ym-devam button"); const n = await yakit(p); if (n < 8) ek("yakıt az " + n); await c.close();
    } catch (e) { ek(e.message.split("\n")[0]); } fs.rmSync(d, {recursive:true, force:true}); }
  s.close(); await tarayici.close(); if (hata.length) { console.log("Sıkışık yol verisi testi: " + hata.length + " hata"); hata.forEach(h => console.log("- " + h)); process.exit(1); } console.log("Sıkışık yol verisi testi temiz"); process.exit(0);
})();
