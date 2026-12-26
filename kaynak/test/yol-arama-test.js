// Yoldayız yer araması (26.12.2026): kutuya TUŞ TUŞ yazılır. İki sözcüklü ad yazarken listeden kaybolmaz ("Nova Gor" köy + sokak sanılmaz). Yerel: node kaynak/test/yol-arama-test.js
const {chromium} = require("playwright"), {karo} = require("./yol-ortak.js"), http = require("http"), fs = require("fs"), path = require("path");
const KOK = path.resolve(__dirname, "../..");
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2"};
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => {
  let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); }
  a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream"}); fs.createReadStream(f).pipe(a); }).listen(0, () => r(s)); });
const hata = [], bak = (ok, m) => { if (!ok) hata.push(m); };
(async () => {
  const s = await sunucu(), BASE = "http://localhost:" + s.address().port, b = await karo(await chromium.launch());
  for (const w of [390, 1280]) {
    const c = await b.newContext({viewport:{width:w, height:844}, locale:"en-GB", serviceWorkers:"block"}), p = await c.newPage(), ek = w + ": ";
    p.on("pageerror", e => hata.push(ek + "JS hatası " + e.message));
    await p.route(u => !u.href.startsWith(BASE), r => r.abort());
    await p.goto(BASE + "/en/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:20000}); await p.click('[data-cz="0"]', {timeout:1500}).catch(() => {}); await p.evaluate(() => vtYol.hazirAra());
    const yaz = async q => { await p.focus("#ym-a"); await p.fill("#ym-a", ""); await p.keyboard.type(q, {delay:15}); await p.waitForTimeout(80); return p.$$eval("#ym-a-l li[data-n]", l => l.map(x => x.innerText.replace(/\s+/g, " ").trim())); };
    for (const [q, ilk] of [["Nova Gor", /^Nova Gorica/], ["San Seb", /San Sebasti/], ["La Spez", /^La Spezia/], ["Den Ha", /^The Hague/], ["Santiago de Com", /^Santiago de Compostela Spain/], ["Santa Cruz de Ten", /Tenerife/], ["Aix en Pro", /^Aix.en.Provence/], ["Le Ha", /^Le Havre/]]) { const l = await yaz(q); bak(ilk.test(l[0] || ""), ek + `"${q}" → ilk sırada ${l[0]}`); }
    // Enter ilk öneriyi seçer
    await yaz("Nova Gor"); await p.keyboard.press("Enter"); const a = await p.evaluate(() => vtYol.durum().S.a); bak(/^SI\b.*Nova Gorica/.test(a), ek + `"Nova Gor" Enter → ${a}`);
    // iki sözcüklü her şehir adı, ikinci sözcük yazılırken listede kalır (aynı başlayan 5'ten çok ad yoksa). Bilerek dışarıda: başka bir yerin tam adı olan başlangıçlar
    if (w === 1280) { const r = await p.evaluate(() => { const S = vtYol.sehirler(), l = []; for (const s of S) { const ad = s.na[0]; if (ad.indexOf(" ") < 0) continue; for (let k = ad.indexOf(" ") + 2; k <= ad.length; k++) { const q = ad.slice(0, k); if (q.endsWith(" ") || S.filter(x => x.na.some(m => m.startsWith(q))).length > 5) continue; if (!vtYol.ara(q).some(x => x.a === s.a)) { l.push(q + " → " + s.a); break; } } } return l; });
      console.log("yazarken listede olmayan:", r.length, r.join("; ")); bak(!r.length, ek + "yazarken kaybolan şehir: " + r.slice(0, 10).join("; ")); }
    bak(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), ek + "yana taşma");
    await c.close();
  }
  await b.close(); s.close();
  if (hata.length) { console.log(hata.join("\n")); process.exit(1); } console.log("yol arama testi temiz");
})();
