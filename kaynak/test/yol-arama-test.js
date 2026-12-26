// Yoldayız yer araması (26.12.2026 denetimi K1–K3): kutuya TUŞ TUŞ yazılır, listede ne çıktığına ve hangi yolun açıldığına bakılır.
// Aynı adlı şehirler eyaletiyle seçilir, iki sözcüklü ad yazarken kaybolmaz, eski kayıtlı yol ve paylaşılan bağlantı anahtarları bozulmaz.
// Ayrıca Kuzey Amerika ekranları: eyalet hızı, kur, kapı adı, transit ülke uyarısı, ABD pasaportuna mil. Yerel: node kaynak/test/yol-arama-test.js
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
    const ac = async kal => { if (!kal && p.url().startsWith(BASE)) await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.goto(BASE + "/en/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:20000}); await p.click('[data-cz="0"]', {timeout:1500}).catch(() => {}); await p.evaluate(() => vtYol.hazirAra()); };
    const liste = id => p.$$eval(id + "-l li[data-n]", l => l.map(x => x.innerText.replace(/\s+/g, " ").trim()));
    const yaz = async (id, q) => { await p.focus(id); await p.fill(id, ""); await p.keyboard.type(q, {delay:15}); await p.waitForTimeout(80); return liste(id); };
    await ac();
    // yazılan → listenin ilk satırında olması gereken
    for (const [q, ilk] of [["Portland Maine", /^Portland Maine,/], ["Portland, ME", /^Portland Maine,/], ["Paris, Texas", /^Paris Texas,/], ["Paris TX", /^Paris Texas,/], ["Springfield Illinois", /^Springfield Illinois,/],
      ["Columbus Georgia", /^Columbus Georgia,/], ["Kansas City Kansas", /^Kansas City Kansas,/], ["London Ontario", /^London Ontario,/], ["Las Vegas, NM", /^Las Vegas New Mexico,/],
      ["Las Veg", /^Las Vegas Nevada/], ["Los Ang", /^Los Angeles California/], ["New Or", /^New Orleans/], ["San Fran", /^San Francisco California/], ["New Yo", /^New York City/],
      ["Nova Gor", /^Nova Gorica/], ["San Seb", /San Sebasti/], ["La Spez", /^La Spezia/], ["Den Ha", /^The Hague/], ["Santiago de Com", /^Santiago de Compostela Spain/], ["Santa Cruz de Ten", /Tenerife/],
      ["NYC", /^New York City/], ["CDMX", /^Mexico City/], ["Nevyork", /^New York City/], ["Mazatlan", /^Mazatlán Sinaloa/]]) { const l = await yaz("#ym-a", q); bak(ilk.test(l[0] || ""), ek + `"${q}" → ilk sırada ${l[0]}`); }
    // aynı adlıların hepsi listede ve seçilebilir
    for (const [ad, eyalet] of [["Portland", ["Oregon", "Maine", "Texas"]], ["Springfield", ["Massachusetts", "Missouri", "Illinois", "Ohio", "Oregon", "Vermont"]], ["Las Vegas", ["Nevada", "New Mexico"]], ["Kansas City", ["Missouri", "Kansas"]]]) {
      const l = await yaz("#ym-a", ad); for (const e of eyalet) bak(l.some(x => x.startsWith(ad + " " + e + ",")), ek + `"${ad}" listesinde ${e} yok`); }
    // ağdaki her aynı adlı şehrin anahtarı ayrı
    const cift = await p.evaluate(() => { const g = {}; vtYol.sehirler().forEach(x => g[x.a] = (g[x.a] || 0) + 1); return Object.keys(g).filter(k => g[k] > 1); }); bak(!cift.length, ek + "aynı anahtarlı şehir: " + cift.slice(0, 5));
    // iki sözcüklü her şehir adı, ikinci sözcük yazılırken listede kalır (aynı başlayan 5'ten çok ad yoksa). Bilerek dışarıda: başka bir yerin tam adı olan başlangıçlar
    if (w === 1280) { const r = await p.evaluate(() => { const S = vtYol.sehirler(), l = []; for (const s of S) { const ad = s.na[0]; if (ad.indexOf(" ") < 0) continue; for (let k = ad.indexOf(" ") + 2; k <= ad.length; k++) { const q = ad.slice(0, k); if (q.endsWith(" ") || S.filter(x => x.na.some(m => m.startsWith(q))).length > 5) continue; if (!vtYol.ara(q).some(x => x.a === s.a)) { l.push(q + " → " + s.a); break; } } } return l; });
      const BILINEN = ["san cristobal", "san juan", "san luis", "saint george", "santa rosa"]; const k = r.filter(x => !BILINEN.includes(x.split(" → ")[0])); bak(!k.length, ek + "yazarken kaybolan şehir: " + k.slice(0, 10).join("; ")); }
    // Enter ve kutudan çıkma doğru şehri seçer
    const sec = async (id, q, enter) => { await p.focus(id); await p.fill(id, ""); await p.keyboard.type(q, {delay:15}); await p.waitForSelector(id + "-l li[data-n]", {timeout:5000}).catch(() => {}); await p.waitForTimeout(150); await p.keyboard.press(enter ? "Enter" : "Escape"); await p.evaluate(id => document.querySelector(id).blur(), id); return p.evaluate(id => [vtYol.durum().S[id.slice(-1)], document.querySelector(id).value], id); };
    for (const [q, k] of [["Paris, Texas", /^US@.*Paris,Texas/], ["Portland Maine", /^US\|Portland\|Maine$/], ["Portland, Oregon", /^US\|Portland$/], ["Paris", /^FR\|Paris$/], ["Las Veg", /^US\|Las Vegas$/]]) for (const enter of q === "Las Veg" ? [1] : [1, 0]) {
      const [a, v] = await sec("#ym-a", q, enter); bak(k.test(a), ek + `"${q}" ${enter ? "Enter" : "çıkış"} → ${a} (${v})`); }
    // yol: ekran metni
    const yol = async (a, z, pas) => { await ac(); const A0 = await sec("#ym-a", a, 0), B0 = await sec("#ym-b", z, 0); await p.selectOption("#ym-pas", pas); await p.click("#ym-git"); await p.waitForSelector("#yd[open]", {timeout:30000}).catch(async () => { console.log("açılmadı", a, z, JSON.stringify(await p.evaluate(() => [vtYol.durum().S, document.querySelector("#ym-a").value, document.querySelector("#ym-b").value, document.querySelector("#ym-hata, .ym-hata")?.innerText]))); process.exit(1); }); await p.waitForTimeout(400); return p.innerText("#y-kay"); };
    const km = t => +(t.match(/About ([\d,]+) km/) || [0, "0"])[1].replace(/,/g, "");
    let t = await yol("Boston", "Portland Maine", "DE"); bak(km(t) > 100 && km(t) < 260, ek + "Boston–Portland (Maine) km: " + km(t)); bak(/Portland/.test(t) && !/\smi\)/.test(t), ek + "Alman pasaportunda mil yazıyor");
    // yenileyince kayıtlı yol durur (listedeki kasaba: Kuzey Amerika ağı sonradan iner)
    t = await yol("Paris, Texas", "Dallas", "DE"); bak(km(t) > 100 && km(t) < 250, ek + "Paris (Texas)–Dallas km: " + km(t)); await ac(1); t = await p.evaluate(() => [document.querySelector("#yd[open]") ? document.querySelector("#y-kay").innerText : "", document.querySelector("#ym-devam").innerText, vtYol.durum().S.a]); bak(/Paris/.test(t[0] + t[1]) && /Paris,Texas/.test(t[2]), ek + "Paris (Texas) kaydı yenileyince kayboldu: " + t[2]);
    t = await yol("Toronto", "Vancouver", "TR"); bak(/This route goes through United States/.test(t), ek + "Toronto–Vancouver: ABD'den geçtiği söylenmiyor"); await p.click('.y-ic [data-kac="US"]'); await p.waitForTimeout(300); bak(!/This route goes through/.test(await p.innerText("#y-kay")), ek + "ABD'siz yol seçilemedi");
    t = await yol("New York", "Los Angeles", "US"); bak(/\smi\)/.test(t), ek + "ABD pasaportunda mil yok");
    await p.click("#y-tb [data-t=y]"); await p.waitForSelector("#y-eyhiz", {timeout:15000}); t = await p.innerText("#y-kay"); bak(!/We have no speed limits yet/.test(t) && /mph/.test(t), ek + "eyaletli ülkede hız kutusu yanlış");
    await p.click("#y-geri"); await p.click("#y-tb [data-t=m]"); await p.evaluate(() => document.querySelectorAll("#y-m details").forEach(d => d.open = true)); t = await p.innerText("#y-kay"); bak(/mpg/.test(t) && /gallons of petrol/.test(t), ek + "ABD pasaportunda mpg/galon yok"); bak(!/EU Weekly Oil Bulletin|vignette/i.test(t), ek + "KA yolunda AB bülteni ya da vinyet cümlesi"); bak(!/€0\.00 \+/.test(t), ek + "kur yokken 0,00 € yazıyor");
    const mpg = await p.inputValue("#y-tuk"); bak(Math.abs(+mpg - 235.214583 / 7) < .2, ek + "varsayılan mpg: " + mpg);
    t = await yol("Detroit", "Toronto", "DE"); await p.click("#y-tb [data-t=y]"); t = await p.innerText("#y-kay"); bak(/Ambassador Bridge|Windsor/.test(t), ek + "Detroit–Toronto sınır kapısının adı yok");
    bak(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), ek + "yana taşma");
    await c.close();
  }
  await b.close(); s.close();
  if (hata.length) { console.log(hata.join("\n")); process.exit(1); } console.log("yol arama testi temiz");
})();
