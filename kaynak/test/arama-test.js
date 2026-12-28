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
    await p.goto(BASE + "/tr/", {waitUntil: "networkidle"}); await p.waitForTimeout(600); await p.click("#gdul");
    const iso0 = await p.evaluate(() => (document.getElementById("hbg") || {}).dataset ? document.getElementById("hbg").dataset.iso : "");
    for (const q of SORGU) {
      await p.fill("#q", ""); await p.click("#q");
      const gorulen = new Set(), trli = new Set();
      for (const ch of q) { await p.keyboard.type(ch); await p.waitForTimeout(250);
        const r = await p.evaluate(() => ({iso: (document.getElementById("hbg") || {dataset:{}}).dataset.iso || "", li: [...document.querySelectorAll("#results li")].map(e => e.textContent.trim())}));
        gorulen.add(r.iso); r.li.filter(t => /Türk vatandaşları|Türk temsilcilikleri|\(Türkiye'de\)|resm[iî] vize başvuru adresi/.test(t)).forEach(t => trli.add(t)); }
      const baska = [...gorulen].filter(i => i !== iso0);
      yaz(!baska.length && !trli.size, pp + " pasaportu, \"" + q + "\" yazılırken", (baska.length ? "fotoğraf " + iso0 + " → " + baska.join(",") : "") + (trli.size ? " TR'ye özel: " + [...trli].join(" | ").slice(0, 160) : ""));
    }
    if (er.length) yaz(false, pp + " JS hatası", er[0]);
    await c.close();
  }
  // Denetim 24.12.2026 (K1): 11 dilde ülke + vize, ülke + şehir, yazım hatası, ünlü yer, kısaltma, boş sonuç.
  // [sorgu, ilk sonucun adresi (parça), çıkmaması gereken adres parçaları, "toplam sonuç en çok"]
  const VJ = "/ulke-jp/#c-vize", ROMA = "/ulke-it/roma/", KOL = "/ulke-it/roma/#y-kolezyum";
  const DIL = {
    en: [["visa japan", VJ], ["japan visa", VJ], ["visa tokyo", VJ], ["italy rome", ROMA], ["rome 3 days", ROMA, ["ulke-ro"]], ["Romw", ROMA], ["Barcelna", "/ulke-es/barselona/"], ["colosseum", KOL], ["esim", "/esim/"], ["USA", "/ulke-us/", ["ulke-kr", "ulke-tn"], 1], ["UK", "/ulke-gb/", ["ulke-al", "ulke-lu"], 1], ["hotel rome", ROMA + "#c-kalinacak"], ["xqzkw", "/ulke-"], ["Georgia", "/ulke-ge/"]],
    tr: [["japonya vize", VJ], ["japonya için vize gerekli mi", VJ], ["italya roma", ROMA], ["Kolezyum", KOL], ["roma 3 gün", ROMA], ["ABD", "/ulke-us/", [], 1], ["japonyaya", "/ulke-jp/"], ["vizesiz", "/visa-free-map/"]],
    de: [["japan visum", VJ], ["Japanvisum", VJ], ["Kolosseum", KOL], ["Muenchen", "/ulke-de/munih/"]], fr: [["visa japon", VJ], ["tour eiffel", "/ulke-fr/paris/#y-eyfel"], ["Colisée", KOL]],
    nl: [["visum japan", VJ], ["rome 3 dagen", ROMA]], es: [["visado japón", VJ], ["coliseo", KOL], ["EE.UU.", "/ulke-us/"]], it: [["visto giappone", VJ], ["colosseo", KOL]],
    ru: [["виза в Японию", VJ], ["колизей", KOL], ["США", "/ulke-us/", [], 1]], ar: [["تأشيرة اليابان", VJ], ["إيطاليا روما", ROMA]], zh: [["日本签证", VJ], ["意大利罗马", ROMA], ["斗兽场", KOL]], ja: [["日本 ビザ", VJ], ["イタリアローマ", ROMA], ["コロッセオ", KOL]]};
  await Promise.all(Object.entries(DIL).map(async ([l, xs]) => { const p = await b.newPage({viewport: {width: 390, height: 844}}), er = []; p.on("pageerror", e => er.push(e.message));
    await p.goto(BASE + "/" + l + "/", {waitUntil: "load"}); await p.click("#gdul"); await p.focus("#q"); await p.waitForTimeout(1500);
    for (const [q, ilk, yok, cok] of xs) { await p.fill("#q", q); await p.waitForTimeout(60);
      const r = await p.evaluate(() => [...document.querySelectorAll("#results a")].map(a => a.getAttribute("href").replace(/^#(ulke-[a-z]{2})(?:-([a-z0-9-]+))?$/, (m, u, s) => "/" + u + "/" + (s ? s + "/" : "")).replace(/^#([a-z-]+)$/, "/$1/")));
      yaz(r[0] && r[0].includes(ilk) && !(yok || []).some(y => r.some(x => x.includes(y))) && !(cok && r.length > cok), l + " \"" + q + "\"", r.slice(0, 4).join(" · ") || "boş"); }
    if (er.length) yaz(false, l + " JS hatası", er[0]); await p.close(); }));
  await b.close();
  console.log(hata ? "arama: " + hata + " hata" : "arama: temiz");
  process.exit(hata ? 1 : 0);
})();
