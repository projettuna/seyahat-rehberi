// Gezi dosyası testi: ilk ekran formu ve /seyahatim/ iş listesi, 11 dilde (24.12.2026).
// Yerel: node kaynak/test/gezi-dosya-test.js   Canlı: BASE=https://verotrip.com node kaynak/test/gezi-dosya-test.js
const {chromium} = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), DILLER = (process.env.DILLER || "tr,en,de,fr,nl,es,it,ru,ar,zh,ja").split(",");
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2"};
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => { let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream"}); fs.createReadStream(f).pipe(a); }).listen(0, () => r(s)); });
const gun = n => new Date(Date.now() + n*864e5).toISOString().slice(0, 10);
(async () => {
  const s = process.env.BASE ? null : await sunucu(), BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await chromium.launch(), hata = [];
  const bir = async (L, w) => { const c = await b.newContext({viewport:{width:w, height:844}, serviceWorkers:"block", locale:L}), p = await c.newPage(), ek = m => hata.push(L + " " + w + ": " + m);
    p.on("pageerror", e => ek("JS hatası " + e.message)); await p.route(/googletagmanager|google-analytics/, r => r.abort());
    try {
      await p.goto(BASE + "/" + L + "/", {waitUntil:"load"}); await p.click('[data-cz="0"]').catch(() => {});
      const adR = new Intl.DisplayNames([L], {type:"region"}), tas = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (await tas() > 0) ek("ana sayfa yana taşıyor");
      // Tarih alanları klavyeyle, tuş tuş doldurulur (24.12.2026, Tuna: pasaport tarihinde yıl yazarken imleç başa dönüyordu; p.fill değeri tek seferde atadığı için bunu görmüyordu).
      // Tarayıcının tarih alanı bölüm sırası (gün/ay/yıl) sayfa dilinden değil tarayıcının kendi yerel ayarından gelir: geçici bir alana yazarak bulunur.
      let SIRA = null; const sirasi = async () => { if (SIRA) return SIRA; for (const o of [["month","day","year"], ["day","month","year"], ["year","month","day"]]) {
        await p.evaluate(() => { const i = document.createElement("input"); i.type = "date"; i.id = "tsira"; document.body.append(i); }); await p.focus("#tsira");
        for (const t of o) await p.keyboard.type(t==="year" ? "2030" : t==="month" ? "10" : "23"); const v = await p.inputValue("#tsira"); await p.evaluate(() => document.getElementById("tsira").remove()); if (v === "2030-10-23") return SIRA = o; }
        ek("tarih alanının bölüm sırası bulunamadı"); return SIRA = ["month","day","year"]; };
      const yaz = async (sel, iso) => { const sira = await sirasi(), [yy, mm, dd] = iso.split("-"); await p.focus(sel);
        for (const t of sira) await p.keyboard.type(t==="year" ? yy : t==="month" ? mm : dd, {delay:40}); await p.waitForTimeout(300); const v = await p.inputValue(sel).catch(() => "?"); if (v !== iso) ek("klavyeyle yazılan tarih tutmuyor (" + sel + "): " + iso + " yazıldı, alan " + (v || "boş")); };

      const bulut = () => p.evaluate(() => { const h = document.querySelector(".gdhero"), k = h.querySelector(".gdlk"); if (h.classList.contains("ylhero") && !h.classList.contains("yb-on")) return 0; /* noktalı harita zemindir */ return Math.round(h.getBoundingClientRect().bottom - k.getBoundingClientRect().bottom - parseFloat(getComputedStyle(h, "::after").height)); });
      if (await bulut() < 0) ek("bulut ana sayfadaki bağlantının arkasına giriyor");
      await p.evaluate(() => { const s = document.getElementById('gdpl'); if (s && s.hidden) document.getElementById('gdpb').click(); }); await p.click(".gdgo"); if (!(await p.innerText("#gdh")).trim()) ek("boş form uyarı vermiyor"); if (/seyahatim/.test(p.url())) ek("boş form gönderildi");
      // İki yolcu, üç durak: Schengen → Birleşik Krallık → Schengen
      await p.selectOption(".gdp", "PH"); await p.click('[data-gdek="y"]'); await p.selectOption(".gdy:nth-child(2) .gdp", "BR");
      const dur = [["Paris", 200, 203], [adR.of("GB"), 203, 206], [adR.of("IT"), 206, 212]];
      for (let i = 0; i < dur.length; i++) { const r = ".gdd:nth-child(" + (i+1) + ") "; if (i) await p.click('[data-gdek="d"]'); await p.fill(r + ".gds", dur[i][0]); await p.waitForSelector(r + '[role="option"]', {timeout:8000}); await p.press(r + ".gds", "Enter"); if (i) await p.fill(r + ".gdb", gun(dur[i][1])); else await yaz(r + ".gdb", gun(dur[i][1])); await p.fill(r + ".gde", gun(dur[i][2])); }
      const sec = await p.evaluate(() => [...document.querySelectorAll(".gdd")].map(x => x.dataset.i + ":" + x.dataset.c).join()); if (sec !== "FR:paris,GB:,IT:") ek("yanlış durak seçildi: " + sec);
      await Promise.all([p.waitForURL(/seyahatim/), p.click(".gdgo")]); await p.waitForSelector(".gdi ol li", {timeout:15000});
      const oku = () => p.evaluate(() => ({t:document.querySelector("#gdx").innerText, k:[...document.querySelectorAll("[data-gdok]")].map(x => x.dataset.gdok), kart:document.querySelectorAll(".gdc").length, acil:document.querySelectorAll(".gdr.ac").length, m:!document.getElementById("modhost").hidden}));
      let o = await oku(); if (/undefined|NaN|\{\w\}|\bnull\b/.test(o.t)) ek("sayfada boş değer: " + (o.t.match(/.{0,30}(undefined|NaN|\{\w\}|null).{0,20}/) || [])[0]);
      if (o.kart !== 3) ek("durak kartı 3 değil: " + o.kart); if (o.m) ek("eski modül kendiliğinden açık");
      const sv = o.k.filter(k => k.startsWith("sv|")); if (sv.length !== 1 || !/IT1$/.test(sv[0])) ek("Schengen başvurusu tek satırda, en uzun kalınan ülkeye ve çok girişli olmalı: " + sv);
      if (o.k.filter(k => k.startsWith("vz|GB")).length !== 2) ek("Birleşik Krallık vize ve ETA satırları eksik: " + o.k);
      if (await tas() > 0) ek("gezi sayfası yana taşıyor");
      // Pasaport süresi: gezi sonrasına yetmeyen tarih "Hemen" satırı üretir; işaretlenen iş yenilemede kalır
      await yaz('[data-gdp="0"]', gun(215)); await p.waitForSelector('[data-gdok="py|0"]', {timeout:8000}).catch(() => ek("süresi yetmeyen pasaport uyarısı yok"));
      await p.check('[data-gdok="' + sv[0] + '"]'); await p.reload(); await p.waitForSelector(".gdi ol li", {timeout:15000}); if (!await p.isChecked('[data-gdok="' + sv[0] + '"]')) ek("işaret yenilemede kayboldu");
      // Tarihi klavyeyle rakam rakam yazmak: kutu yazarken yeniden çizilmez, imleç başa dönmez (Tuna, 24.12: "01.10.0002")
      const rakam = async (s, ad) => { const g = await p.$(s); await g.evaluate(x => { x.value = ""; x.focus(); }); for (const t of await sirasi()) await p.keyboard.type(t==="year" ? "2032" : t==="month" ? "05" : "15", {delay:40}); await p.waitForTimeout(400);
        const r = await g.evaluate(x => [x.isConnected, document.activeElement === x, x.value].join()); if (r !== "true,true,2032-05-15") ek(ad + " klavyeyle yazılamıyor: " + r); };
      await rakam('[data-gdp="0"]', "pasaport bitiş tarihi"); if ((await p.evaluate(() => JSON.parse(localStorage.getItem("vt-gezi")).y[0].s)) !== "2032-05-15") ek("yazılan pasaport tarihi kaydedilmiyor"); if (await p.$('[data-gdok="py|0"]')) ek("tarih düzelince pasaport uyarısı kalkmıyor");
      await p.goto(BASE + "/" + L + "/ulke-fr/", {waitUntil:"networkidle"}); await p.waitForFunction(() => window.vtHz); await p.waitForSelector(".tdb", {timeout:15000}); await rakam(".tdb", "ülke sayfasında varış"); await rakam(".tde", "ülke sayfasında dönüş"); await p.goto(BASE + "/" + L + "/seyahatim/"); await p.waitForSelector(".gdi ol li", {timeout:15000});
      const dis = await p.evaluate(() => location.search + location.hash); if (dis) ek("gezi bilgisi adrese yazılıyor: " + dis);
      await p.click('[data-gdb="sl"]'); await p.click('[data-gdb="sl"]'); await p.waitForSelector("#gdf"); if (await p.evaluate(() => localStorage.getItem("vt-gezi"))) ek("gezi silinmedi");
      // Ülke sayfasındaki gezi tarihleri de klavyeyle (bitiş alanı yıl yazılırken siliniyordu, 24.12.2026)
      await p.goto(BASE + "/" + L + "/ulke-it/", {waitUntil:"networkidle"}); await p.waitForFunction(() => window.vtHz); await p.waitForSelector(".tdate .tdb", {timeout:15000}); await yaz(".tdate .tdb", gun(200)); await yaz(".tdate .tde", gun(208)); await p.goto(BASE + "/" + L + "/", {waitUntil:"load"});
      await p.click("#gdul"); await p.fill("#q", adR.of("JP")); await p.waitForSelector('#results a[href*="ulke-jp"]', {timeout:8000}).catch(() => ek("ülke araması açılmıyor"));
      // Tarihli kural: KW → AL 1.1.2027'den sonra vize ister; aynı ülkede art arda duraklar birlikte sayılır (IN → TH 30 gün sınırı, 20 + 20 gün)
      await p.evaluate(g => localStorage.setItem("vt-gezi", JSON.stringify(g)), {y:[{p:"KW"},{p:"IN"}], d:[{i:"AL", b:"2027-02-08", e:"2027-02-12"},{i:"TH", b:"2027-03-01", e:"2027-03-20"},{i:"TH", b:"2027-03-20", e:"2027-04-08"}]});
      if (Date.now() < Date.parse("2027-02-08")) { await p.goto(BASE + "/" + L + "/seyahatim/"); await p.waitForSelector(".gdi ol li", {timeout:15000}); o = await oku(); if (!o.k.some(k => k.startsWith("vz|ALvize"))) ek("KW → AL Şubat 2027 vize istemiyor: " + o.k);
        const th = await p.evaluate(async () => (await (await fetch("/veri/pasaport/IN.json")).json()).hedefler.TH), sure = parseInt((th.sure && th.sure.gun) || th.sure, 10); if (th.durum === "vizesiz" && sure < 39 && !o.k.some(k => k.startsWith("as|TH"))) ek("art arda duraklarda gün sınırı aşımı görülmüyor: " + o.k); if (o.k.filter(k => k.startsWith("vr|TH")).length > 1) ek("aynı ülkenin giriş formu iki kez yazılıyor"); }
      // Çakışan duraklar en üstte söylenir; aynı gün geçiş ve aynı ülkede günübirlik yer çakışma değildir
      const cak = async d => { await p.evaluate(g => localStorage.setItem("vt-gezi", JSON.stringify(g)), {y:[{p:"DE"}], d}); await p.goto(BASE + "/" + L + "/seyahatim/"); await p.waitForSelector(".gdi ol li", {timeout:15000}); return (await oku()).k.map(k => k.startsWith("ck|")); };
      let k = await cak([{i:"DE", c:"berlin", b:gun(100), e:gun(104)},{i:"IT", c:"roma", b:gun(102), e:gun(107)}]); if (!k[0] || k.filter(Boolean).length !== 1) ek("çakışan duraklar en üstte söylenmiyor");
      if (/undefined|\{\w\}/.test((await oku()).t)) ek("çakışma satırında boş değer");
      k = await cak([{i:"FR", c:"paris", b:gun(100), e:gun(104)},{i:"FR", b:gun(102), e:gun(102)},{i:"IT", b:gun(104), e:gun(107)}]); if (k.some(Boolean)) ek("çakışmayan duraklar çakışıyor deniyor");
      // Bundan sonrası dile bağlı değil: tr, en ve ar (sağdan sola) yeter; DILLER ile tek dil verilirse o da koşar
      if (DILLER.length > 3 && !["tr","en","ar"].includes(L)) return await c.close();
      // Yarım bırakılan form yenilemede ve başka sayfadan dönünce kalır, kaydedilince kalkar
      await p.evaluate(() => localStorage.removeItem("vt-gezi")); await p.goto(BASE + "/" + L + "/"); await p.evaluate(() => { const s = document.getElementById('gdpl'); if (s && s.hidden) document.getElementById('gdpb').click(); }); await p.selectOption(".gdp", "BR"); await p.click('[data-gdek="d"]'); await p.fill(".gdd:nth-child(2) .gds", adR.of("JP")); await p.waitForSelector('.gdd:nth-child(2) [role="option"]', {timeout:8000}); await p.press(".gdd:nth-child(2) .gds", "Enter"); await p.fill(".gdd:nth-child(2) .gdb", gun(50));
      const yarim = () => p.evaluate(() => [document.querySelector(".gdp").value, document.querySelectorAll(".gdd").length, ...[...document.querySelectorAll(".gdd")].map(r => r.dataset.i + r.querySelector(".gdb").value)].join()), bek = ["BR", 2, "", "JP" + gun(50)].join();
      await p.reload({waitUntil:"load"}); if (await yarim() !== bek) ek("yarım form yenilemede silindi: " + await yarim());
      await p.goto(BASE + "/" + L + "/ulke-fr/", {waitUntil:"load"}); await p.goto(BASE + "/" + L + "/", {waitUntil:"load"}); if (await yarim() !== bek) ek("yarım form başka sayfadan dönünce silindi: " + await yarim());
      await p.click('[data-gdsil="d"]'); await p.fill(".gds", adR.of("JP")); await p.waitForSelector('[role="option"]'); await p.press(".gds", "Enter"); await p.fill(".gdb", gun(50)); await p.fill(".gde", gun(55)); await Promise.all([p.waitForURL(/seyahatim/), p.click(".gdgo")]); await p.waitForSelector(".gdi ol li", {timeout:15000}); if (await p.evaluate(() => sessionStorage.getItem("vt-gezi-taslak"))) ek("kaydedilen gezinin taslağı kalkmıyor");
      // vt.js geç inerse (yavaş telefon): yayındaki gibi HTML'de hazır gelen formda doldurulanlar silinmez, basılan düğmeler boşa gitmez
      await p.goto(BASE + "/" + L + "/"); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.goto(BASE + "/" + L + "/", {waitUntil:"load"}); const hazir = await p.evaluate(() => document.getElementById("view").innerHTML), ana = BASE + "/" + L + "/";
      await p.route(ana, async r => { const y = await r.fetch(), h = await y.text(); await r.fulfill({response:y, body:h.replace(/(<main id="view" tabindex="-1">)(<\/main>)/, (_, x, z) => x + hazir + z)}); });
      await p.route(/\/app\/(d\/)?vt\./, async r => { await new Promise(t => setTimeout(t, 3000)); await r.continue().catch(() => {}); });
      const doldur = async () => { await p.goto(ana, {waitUntil:"commit"}); await p.waitForSelector("#gdf", {state:"attached"}); await p.evaluate(() => { const s = document.getElementById('gdpl'); if (s && s.hidden) document.getElementById('gdpb').click(); }); await p.selectOption(".gdp", "PH"); await p.fill(".gds", "Paris"); await p.fill(".gdb", gun(200)); await p.fill(".gde", gun(204)); };
      await doldur(); await p.click('[data-gdek="d"]'); await p.click('[data-gdek="y"]'); await p.click("#gdul"); await p.fill("#q", adR.of("JP"), {timeout:2000}).catch(() => ek("vt.js inmeden basılan arama düğmesi boşa gidiyor"));
      if (await p.evaluate(() => !!window.vtHz || typeof show === "function")) ek("geciktirme çalışmadı, vt.js erken indi");
      await p.waitForLoadState("load"); await p.waitForTimeout(700);
      const v = await p.evaluate(() => { const g = k => (document.querySelector(k) || {}).value; return [g(".gdp"), !!g(".gds"), document.querySelector(".gdd").dataset.i, g(".gdb"), g(".gde"), document.querySelectorAll(".gdd").length, document.querySelectorAll(".gdy").length, !!document.querySelector(".gdy .rtsel .flag:not(.any)"), document.activeElement.id].join(); });
      if (v !== ["PH", true, "FR", gun(200), gun(204), 2, 2, true, "q"].join()) ek("vt.js inince form silindi: " + v);
      await p.waitForSelector('#results a[href*="ulke-jp"]', {timeout:8000}).catch(() => ek("vt.js inmeden yazılan arama sonuç vermiyor"));
      await p.addInitScript(() => sessionStorage.removeItem("vt-gezi-taslak")); await doldur(); await p.click(".gdgo"); await p.waitForURL(/seyahatim/, {timeout:12000}).catch(() => ek("vt.js inmeden gönderilen form boşa gidiyor"));
    } catch (e) { ek(String(e.message).split("\n")[0]); } await c.close(); };
  const is = DILLER.map((L, i) => [L, i % 2 ? 1280 : 360]); await Promise.all([0,1,2,3].map(async () => { while (is.length) await bir(...is.shift()); }));
  await b.close(); if (s) s.close(); console.log(hata.length ? "Gezi dosyası: " + hata.length + " hata\n" + hata.join("\n") : "Gezi dosyası: " + DILLER.length + " dil temiz"); process.exit(hata.length ? 1 : 0);
})();
