// Ana sayfa araması (Tuna 5.12 kullanıcı turu): yazarken kahraman fotoğrafı eşleşen başka ülkeye geçmez
// ("To" → Togo, "Japonya" → Barbados çıkıyordu) ve Türk olmayan pasaportta Türkiye'ye özel sonuç
// (Türk vatandaşları vizesi, Türk temsilcilikleri, "…temsilciliği (Türkiye'de)", başvuru) listelenmez.
const {chromium} = require("playwright");
const BASE = process.env.BASE || "http://localhost:8765";
const SORGU = ["vize", "Paris", "To", "Tokyo", "Japonya", "Almanya", "Yunan", "Dubai"];
const PASAPORT = ["PL", "DE", "US"];
let hata = 0;
const yaz = (ok, ad, not) => { if (!ok) hata++; console.log((ok ? "✓ " : "✗ ") + ad + (not ? " — " + not : "")); };
(async () => {
  const b = await chromium.launch();
  for (const pp of PASAPORT) {
    const c = await b.newContext({viewport: {width: 1280, height: 800}, serviceWorkers: "block"});
    await c.addInitScript(f => { try { localStorage.setItem("vt-rota", JSON.stringify({from: f, to: "NL", sel: 1})); } catch(e){} }, pp);
    const p = await c.newPage(), er = []; p.on("pageerror", e => er.push(e.message));
    await p.goto(BASE + "/tr/", {waitUntil: "networkidle"}); await p.waitForTimeout(600);
    const iso0 = await p.evaluate(() => (document.getElementById("hbg") || {}).dataset ? document.getElementById("hbg").dataset.iso : "");
    for (const q of SORGU) {
      await p.fill(".hero input", ""); await p.click(".hero input");
      const gorulen = new Set(), trli = new Set();
      for (const ch of q) { await p.keyboard.type(ch); await p.waitForTimeout(250);
        const r = await p.evaluate(() => ({iso: document.getElementById("hbg").dataset.iso || "", li: [...document.querySelectorAll(".hero li")].map(e => e.textContent.trim())}));
        gorulen.add(r.iso); r.li.filter(t => /Türk vatandaşları|Türk temsilcilikleri|\(Türkiye'de\)|resmi vize başvuru adresi/.test(t)).forEach(t => trli.add(t)); }
      const baska = [...gorulen].filter(i => i !== iso0);
      yaz(!baska.length && !trli.size, pp + " pasaportu, \"" + q + "\" yazılırken", (baska.length ? "fotoğraf " + iso0 + " → " + baska.join(",") : "") + (trli.size ? " TR'ye özel: " + [...trli].join(" | ").slice(0, 160) : ""));
    }
    if (er.length) yaz(false, pp + " JS hatası", er[0]);
    await c.close();
  }
  await b.close();
  console.log(hata ? "arama: " + hata + " hata" : "arama: temiz");
  process.exit(hata ? 1 : 0);
})();
