// Yoldayız rota seçenekleri (29.12.2026): İstanbul–Dedeağaç'ta sınır kapıları, km ve trafiksiz süre; kapı seçimi yolu ve sürüş ekranını değiştirir;
// trafikli süre yalnız açılınca sorulur, yanıt gelmezse ya da sunucu kapalıysa trafiksiz süre kalır. Dışarı istek çıkmaz. node kaynak/test/yol-secenek-test.js   canlı: BASE=https://verotrip.com
const pw = require("playwright"), {karo} = require("./yol-ortak.js"), http = require("http"), fs = require("fs"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), DILLER = (process.env.DILLER || "tr,en,de,fr,nl,es,it,ru,ar,zh,ja").split(","), hata = [];
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2", webmanifest:"application/manifest+json"};
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
(async () => {
  const s = http.createServer((q, a) => { let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html"); if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); }
    a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream", "cache-control":"no-store"});
    if (f.endsWith(".html")) a.end(fs.readFileSync(f, "utf8").replace(/;? *upgrade-insecure-requests;?/g, "")); else fs.createReadStream(f).pipe(a); });
  await new Promise(r => s.listen(0, r)); const BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await karo(await pw[process.env.MOTOR || "chromium"].launch(), PNG);
  const CORS = {"access-control-allow-origin":"*"};
  const dil = async L => { const ek = m => hata.push(L + ": " + m), c = await b.newContext({viewport:{width:390, height:844}, isMobile:true, hasTouch:true, locale:L, serviceWorkers:"block"}), p = await c.newPage(), sorulan = []; let cevap = 200, km = [];
    await c.route("**/v1/sure", r => { const g = JSON.parse(r.request().postData()); sorulan.push(g); r.fulfill(cevap === 200 ? {status:200, headers:CORS, contentType:"application/json", body:JSON.stringify({km:km[sorulan.length - 1], sn:15000, gec:600})} : {status:cevap, headers:CORS, body:"{}"}); });
    p.on("pageerror", e => ek("JS hatası " + e.message)); p.on("console", m => { if (/Content Security Policy/.test(m.text())) ek("CSP: " + m.text().slice(0, 150)); });
    await c.addInitScript(() => { localStorage.setItem("vt-cerez", "0"); if (!localStorage.getItem("vt-yol")) localStorage.setItem("vt-yol", JSON.stringify({a:"TR|Istanbul", b:"GR|Alexandroupoli", pas:"TR", git:1})); });
    const liste = () => p.$$eval(".y-secim [data-sec]", l => l.map(x => ({v:x.dataset.sec, t:x.innerText, on:x.getAttribute("aria-pressed") === "true"})));
    const ac = async () => { await p.waitForSelector("#ym-git:not([disabled])", {timeout:30000}); await p.waitForTimeout(800); if (!(await p.evaluate(() => document.getElementById("yd").open))) await p.click("#ym-devam:not([hidden]) button", {timeout:30000}); /* seçenekler kendiliğinden listelenir */ await p.waitForSelector(".y-secim [data-sec]", {timeout:60000}); };
    try { await p.goto(BASE + "/" + L + "/road-trip/"); await ac();
      const l = await liste(), ad = l.map(x => x.t).join(" / "); for (const k of ["İpsala", "Pazarkule", "Kapıkule"]) if (!ad.includes(k)) ek(k + " seçeneği yok: " + ad.slice(0, 300));
      if (/undefined|NaN|\{\w+\}/.test(await p.innerText(".y-secim"))) ek("bozuk metin"); if (!l[0].on || l[0].v !== "") ek("en hızlı yol seçili değil");
      if (await p.evaluate(() => { const e = document.querySelector(".y-secim"); return e.scrollWidth > e.clientWidth; })) ek("seçenekler yana taşıyor");
      if (sorulan.length) ek("izinsiz süre soruldu");
      // trafikli süre: her seçenek için kalkış, varış ve en çok üç ara nokta; uzunluğu tutmayan yanıt gösterilmez. Yazılan km okunur, mil gösterilen dil yoktur
      km = await p.$$eval(".y-secim [data-sec] small", l => l.map(x => { const t = x.textContent.replace(/[٠-٩]/g, c => c.charCodeAt(0) - 1632); return +t.match(/\d[\d.,٬\u00a0\u202f]*/)[0].replace(/\D/g, ""); })); km[1] *= 2;
      await p.click('[data-a="bilgi"]'); await p.click('[data-a="sure"]'); await p.waitForFunction(n => document.querySelectorAll(".y-secim em").length >= n - 1, l.length, {timeout:20000}).catch(() => ek("trafikli süreler gelmedi"));
      if (sorulan.length !== l.length) ek("sorulan seçenek sayısı " + sorulan.length + "/" + l.length); if (sorulan.some(g => !g.o || !g.v || g.a.length > 3 || g.y)) ek("süre sorgusunda fazla bilgi");
      if ((await p.$$(".y-secim em")).length !== l.length - 1) ek("uzunluğu tutmayan yanıt gösterildi");
      // Pazarkule seçilince yol ve sürüş ekranı o kapıdan
      const pz = l.find(x => x.t.includes("Pazarkule")), once = await p.innerText(".y-oz"); await p.click(`[data-sec="${pz.v}"]`); await p.waitForTimeout(800);
      if ((await p.innerText(".y-oz")) === once) ek("seçimden sonra yol değişmedi"); if (!(await liste()).find(x => x.v === pz.v).on) ek("seçilen işaretli değil");
      await p.click("[data-su=ac]"); await p.waitForFunction(() => /Pazarkule/.test((document.querySelector("#y-sur .su-buyuk") || {}).textContent || ""), null, {timeout:40000}).catch(() => ek("sürüş ekranı seçilen kapıyı göstermiyor")); await p.click("[data-su=kapa]");
      // sunucu kapalıysa trafiksiz süre kalır
      cevap = 404; await p.reload(); await ac(); await p.waitForTimeout(1500);
      if ((await p.$$(".y-secim em")).length) ek("kapalıyken trafikli süre gösterildi"); if ((await liste()).length < 3) ek("kapalıyken seçenekler yok");
      // kapatınca yeni istek gitmez
      // trafikli süre bir kez açılmış olsa da yeni açılışta düğmeye basmadan TomTom’a sorulmaz
      { const n0 = sorulan.length; await p.reload(); await ac(); await p.waitForTimeout(900); if (sorulan.length !== n0 || !(await p.$('[data-a="bilgi"]'))) ek("düğmeye basmadan trafikli süre soruldu"); await p.click('[data-a="bilgi"]'); await p.click('[data-a="sure"]'); await p.waitForTimeout(500); }
      await p.click('[data-a="sure-kap"]'); const n = sorulan.length; await p.waitForTimeout(700); if (sorulan.length !== n || !(await p.$('[data-a="sure"]'))) ek("trafikli süre kapanmadı");
    } catch (e) { ek(e.message.split("\n").slice(0, 6).join(" ")); } await c.close(); };
  for (let i = 0; i < DILLER.length; i += 3) await Promise.all(DILLER.slice(i, i + 3).map(dil));
  await b.close(); s.close(); console.log(hata.length ? "Rota seçenekleri testi: " + hata.length + " hata\n- " + hata.join("\n- ") : "Rota seçenekleri testi temiz (" + DILLER.length + " dil)"); process.exit(hata.length ? 1 : 0);
})();
