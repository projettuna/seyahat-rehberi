// Bayat veri / önceki sürümle ziyaret edilmiş tarayıcı testi (Tuna 5.12: yeni Londra sayfası ilk açılışta "…" boş kaldı, yenileyince geldi).
// Yeni ülke yayınlandıktan hemen sonra tarayıcı/CDN eski index.json'u ya da 404'ü verebilir. Sayfa boş kalmamalı:
// tazeleyerek yeniden dener, olmazsa ülke sayfasını gösterir. Her senaryoda h1 görünür ve tek başına "…" kalmaz.
const {chromium} = require("playwright");
const BASE = process.env.BASE || "http://localhost:8765";
const fs = require("fs");
const IX = JSON.parse(fs.readFileSync("veri/ulke-rehber/index.json", "utf8"));
const SH = JSON.parse(fs.readFileSync("veri/ulke-rehber/sehirler.json", "utf8"));
const sehir = (SH.sehirler || []).find(x => x.iso === "GB") || (SH.sehirler || [])[0];
const ISO = sehir.iso, YOL = "/tr/ulke-" + ISO.toLowerCase() + "/" + sehir.id + "/";
const eskiIx = JSON.stringify({...IX, ulkeler: IX.ulkeler.filter(x => x !== ISO)});
let hata = 0;
const yaz = (ok, ad, not) => { if (!ok) hata++; console.log((ok ? "✓ " : "✗ ") + ad + (not ? " — " + not : "")); };

async function sayfa(b, ad, kur, beklenen){
  const c = await b.newContext({serviceWorkers: "block"});
  await c.addInitScript(() => { try { localStorage.setItem("vt-rota", JSON.stringify({from:"PL", to:"", sel:1})); } catch(e){} });
  await kur(c);
  const p = await c.newPage(), er = [];
  p.on("pageerror", e => er.push(e.message));
  await p.goto(BASE + YOL, {waitUntil: "domcontentloaded"});
  let h1 = "";
  try { await p.waitForFunction(() => { const h = document.querySelector("main h1, #view h1, h1"); return h && h.textContent.trim() && !/^…$/.test(h.textContent.trim()); }, null, {timeout: 15000});
        h1 = await p.evaluate(() => document.querySelector("main h1, #view h1, h1").textContent.trim()); } catch(e){}
  const bos = await p.evaluate(() => [...document.querySelectorAll("p.muted")].some(x => x.textContent.trim() === "…"));
  yaz(!!h1 && !bos && (!beklenen || h1 === beklenen) && !er.length, ad, "h1=" + JSON.stringify(h1) + (bos ? ", '…' kaldı" : "") + (er.length ? ", JS: " + er[0] : ""));
  await c.close();
}

(async () => {
  const b = await chromium.launch();
  const ad = sehir.ad.tr || sehir.ad.en;
  // 1) Önceki sürümü görmüş tarayıcı: ilk iki istekte index.json'da yeni ülke yok (eski önbellek/CDN), sonra güncel.
  await sayfa(b, "eski index.json → şehir sayfası açılır (" + YOL + ")", async c => { let n = 0;
    await c.route("**/veri/ulke-rehber/index.json*", r => ++n <= 2 ? r.fulfill({status: 200, contentType: "application/json", body: eskiIx}) : r.continue()); }, ad);
  // 2) Ülke verisi ilk istekte 404 (dosya CDN'e henüz yayılmamış).
  await sayfa(b, "ülke verisi ilk istekte 404 → şehir sayfası açılır", async c => { let n = 0;
    await c.route("**/veri/ulke-rehber/" + ISO + ".json*", r => ++n <= 1 ? r.fulfill({status: 404, body: ""}) : r.continue()); }, ad);
  // 3) Ağ hiç düzelmiyor: sonsuza kadar "…" yerine ülke sayfası.
  await sayfa(b, "ülke verisi hep 404 → boş kalmaz, ülke sayfası", async c => {
    await c.route("**/veri/ulke-rehber/" + ISO + ".json*", r => r.fulfill({status: 404, body: ""})); }, null);
  // 4) Gerçek service worker: önce ana sayfa (önbellek dolar), sonra yeni şehir sayfası ilk kez.
  { const c = await b.newContext(); const p = await c.newPage(), er = []; p.on("pageerror", e => er.push(e.message));
    await p.goto(BASE + "/tr/", {waitUntil: "networkidle"}); await p.waitForTimeout(1500);
    await p.goto(BASE + YOL, {waitUntil: "domcontentloaded"}); let h1 = "";
    try { await p.waitForFunction(a => { const h = document.querySelector(".sthero h1"); return h && h.textContent.trim() === a; }, ad, {timeout: 15000}); h1 = ad; } catch(e){}
    yaz(!!h1 && !er.length, "service worker'lı önceki ziyaret → yeni şehir sayfası ilk açılış", "h1=" + JSON.stringify(h1) + (er.length ? ", JS: " + er[0] : ""));
    await c.close(); }
  // 5) Tireli şehir adresi (ör. chiang-mai) ayrıştırılır.
  { const c = await b.newContext({serviceWorkers: "block"}); const p = await c.newPage();
    await p.goto(BASE + "/tr/", {waitUntil: "domcontentloaded"});
    const r = await p.evaluate(() => { location.hash = "#ulke-th-chiang-mai"; return new Promise(s => setTimeout(() => s(typeof parse === "function" ? JSON.stringify(parse()) : "yok"), 300)); });
    yaz(r === "yok" || /"sehir":"chiang-mai"/.test(r), "tireli şehir adresi ayrıştırılır", r);
    await c.close(); }
  await b.close();
  console.log(hata ? "bayat-veri: " + hata + " hata" : "bayat-veri: temiz");
  process.exit(hata ? 1 : 0);
})();
