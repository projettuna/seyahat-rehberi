// Ziyaretçi testi: araç sayfaları ve tarih kutularına gerçek ziyaretçi gibi klavyeyle, yarım, ters ve olmayacak değerler yazılır; 11 dil (24.12.2026).
// Kural: olmayacak değer sessizce düzeltilip hesaplanmaz, nedeni yazılır; girilenler yenilemede ve dil değişince kaybolmaz; üstteki pasaport araca da geçer.
// Yerel: node kaynak/test/ziyaretci-form-test.js   Canlı: BASE=https://verotrip.com node kaynak/test/ziyaretci-form-test.js   Tek dil: DILLER=tr
// iPhone (Safari motoru): MOTOR=webkit node kaynak/test/ziyaretci-form-test.js; tarayıcı başka yerdeyse WEBKIT=<yol>. iPhone'da tarih tekerlekle seçilir, tuşla yazılmaz: değer tek seferde verilir.
const {chromium, webkit, devices} = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), IOS = process.env.MOTOR === "webkit", DILLER = (process.env.DILLER || "tr,en,de,fr,nl,es,it,ru,ar,zh,ja").split(",");
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2"};
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => { let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream"}); if (f.endsWith(".html")) a.end(fs.readFileSync(f, "utf8").replace(/upgrade-insecure-requests;?/g, "")); else fs.createReadStream(f).pipe(a); }) // Safari motoru bu kuralı yerel sunucuda da uygular, dosyalar inmez
  .listen(0, () => r(s)); });
const gun = n => new Date(Date.now() + n*864e5).toISOString().slice(0, 10), tus = d => d.slice(5, 7) + d.slice(8) + d.slice(0, 4); // en-US tarih kutusunun yazım sırası
(async () => {
  const s = process.env.BASE ? null : await sunucu(), BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await (IOS ? webkit.launch({executablePath:process.env.WEBKIT || undefined}) : chromium.launch()), hata = [];
  const bir = async (L, w) => { const c = await b.newContext({...(IOS ? devices["iPhone 13"] : {viewport:{width:w, height:844}}), serviceWorkers:"block", locale:"en-US"}), p = await c.newPage(); let yer = ""; const ek = m => hata.push(L + " " + w + " " + yer + ": " + m);
    p.on("pageerror", e => ek("JS hatası " + e.message)); await p.route(/googletagmanager|google-analytics/, r => r.abort()); await p.addInitScript(() => { try { localStorage.setItem("vt-cerez", "0"); } catch (e) {} });
    const git = async (y, q) => { yer = y; await p.goto(BASE + "/" + L + "/" + y + "/" + (q || ""), {waitUntil:"load"}); };
    const yaz = async (k, m) => { await p.click(k); if (await p.$eval(k, x => x.type !== "date")) await p.press(k, "Control+a"); else await p.focus(k); await p.keyboard.type(m, {delay:15}); };
    const tarihYaz = async (f, k, d) => { if (IOS) { await f.fill(k, d); return f.$eval(k, x => x.blur()); } await f.focus(k); await p.keyboard.type(tus(d), {delay:15}); };
    const tarih = async (k, d) => { await p.$eval(k, x => x.blur()); await tarihYaz(p, k, d); const v = await p.inputValue(k); if (v !== d) ek(k + " yazılamadı: " + v); };
    const kotu = k => p.$$eval(k + " .kotu", x => x.filter(e => e.offsetParent).length), rakam = async k => +((await p.innerText(k)).match(/\d+/) || [])[0];
    const pas = async i => { await p.evaluate(() => scrollTo({top:0, behavior:"instant"})); await p.waitForSelector("#ppsel"); // telefonda çip sayfa başındayken görünür
      await p.selectOption("#ppsel", i); };
    try {
      await git("schengen-90-180"); // çıkışı yazılmamış kalış kontrol gününe kadar sürer
      await tarih(".sch-a", gun(-14)); await p.click("#sch-hesapla"); let n = await rakam("#sch-sonuc .buyuk"); if (n !== 15) ek("çıkışsız kalış 15 gün sayılmalı: " + n);
      await tarih(".sch-b", gun(-20)); await p.click("#sch-hesapla"); if (!await kotu("#sch-sonuc")) ek("çıkış girişten önce, uyarı yok");
      await tarih(".sch-b", gun(-10)); await p.click("#sch-hesapla"); n = await rakam("#sch-sonuc .buyuk"); if (n !== 5) ek("5 günlük kalış yanlış: " + n);
      await p.click("#sch-temizle"); await tarih(".sch-b", gun(-10)); await p.click("#sch-hesapla"); if (!await kotu("#sch-sonuc")) ek("girişi eksik kalışa uyarı yok");
      for (const k of [".sch-a", "#sch-c"]) { await p.click("#sch-temizle"); await tarih("#sch-c", gun(0)); await tarih(".sch-a", gun(-14)); await tarih(k, "0020-07-12"); await p.click("#sch-hesapla"); if (!await kotu("#sch-sonuc") || await p.$("#sch-sonuc .buyuk")) ek(k + " yılı yarım (0020), yine de hesaplandı"); }

      await git("trip-budget");
      for (const [k, m] of [["#bt-o","-50"],["#bt-g","0"],["#bt-g","2.5"],["#bt-g","999"],["#bt-k","-1"]]) { const e = await p.inputValue(k); await yaz(k, m); if (!await kotu("#bt-sonuc") || await p.$("#bt-sonuc table")) ek(k + "=" + m + " kabul edildi"); await p.fill(k, e); }
      await p.press("#bt-g", "Control+a"); await p.press("#bt-g", "Backspace"); if (!await kotu("#bt-sonuc")) ek("boş gün sayısı kabul edildi");
      await yaz("#bt-g", "5"); await yaz("#bt-k", "2"); await yaz("#bt-o", "100"); await p.selectOption("#bt-s", "2"); await p.uncheck('#bt-y [data-i="1"]');
      if (await kotu("#bt-sonuc")) ek("doğru değerde uyarı kaldı"); if (/×\s*(\n|$)/m.test(await p.innerText("#bt-sonuc"))) ek("yarım çarpım satırı");
      const oku = () => p.evaluate(() => ["bt-s","bt-g","bt-k","bt-o"].map(i => document.getElementById(i).value).join() + "|" + [...document.querySelectorAll("#bt-y input")].map(x => +x.checked).join("")), t0 = await p.innerText("#bt-sonuc"), v0 = await oku();
      await p.reload(); if (await oku() !== v0 || await p.innerText("#bt-sonuc") !== t0) ek("yenilemede girilenler kayboldu: " + await oku() + " ≠ " + v0);
      const D2 = L === "en" ? "de" : "en"; await p.waitForFunction(() => typeof setSiteLang === "function"); await Promise.all([p.waitForURL("**/" + D2 + "/trip-budget/**"), p.evaluate(l => { document.querySelectorAll('link[hreflang]').forEach(x => x.remove()); setSiteLang(l); }, D2)]); await p.waitForLoadState("load"); if (await oku() !== v0) ek("dil değişince girilenler kayboldu: " + await oku());
      await git("trip-budget"); await p.fill("#bt-t", gun(-40)); if (!await kotu("#bt-sonuc")) ek("geçmiş gezi tarihine uyarı yok");

      await git("europe-vignettes"); for (const m of ["0","-5","400"]) { await yaz("#vn-gun", m); if (await p.isHidden("#vn-hata")) ek("gün sayısı " + m + " kabul edildi"); } await yaz("#vn-gun", "12"); if (await p.isVisible("#vn-hata")) ek("12 günde uyarı kaldı");

      await git("passport-validity"); await p.selectOption("#pg-h", "TH"); await tarih("#pg-a", gun(60)); await tarih("#pg-z", gun(70)); await tarih("#pg-b", gun(400)); if (!await p.$("#pg-s .buyuk")) ek("sonuç yok");
      await tarih("#pg-w", gun(500)); if (!await kotu("#pg-s")) ek("veriliş bitişten sonra, uyarı yok"); await p.fill("#pg-w", ""); await p.reload(); if (await p.inputValue("#pg-b") !== gun(400)) ek("yenilemede tarih kayboldu");
      await pas("IN"); if (await p.inputValue("#pg-p") !== "IN") ek("üstte seçilen pasaport araca geçmedi");
      await git("visa-free-map"); await p.waitForFunction(() => document.querySelectorAll("#vh-p option").length > 50); await pas("BR"); if (await p.inputValue("#vh-p") !== "BR" || !/p=BR/.test(p.url())) ek("üstte seçilen pasaport araca geçmedi");
      await git("visa-free-together"); await p.waitForSelector("#vb-0-0"); await pas("JP"); if (await p.inputValue("#vb-0-0") !== "JP") ek("üstte seçilen pasaport araca geçmedi");
      await git("ne-degisti"); await pas("ZA"); if (await p.inputValue("#nd-p") !== "ZA") ek("üstte seçilen pasaport araca geçmedi");

      // Telefonda karşılaştırma tabloları: ülke adı ortasından bölünmez, sütun başlığı gizliyken değerin adı yazar
      await p.setViewportSize({width:390, height:844});
      for (const y of ["passport-validity","airport-to-city","europe-vignettes","schengen-visa-refusal-rates"]) { await git(y); const r = await p.evaluate(() => { const o = [], g = document.createRange();
          document.querySelectorAll("td:first-child, td:first-child a").forEach(d => d.childNodes.forEach(n => { if (n.nodeType !== 3 || !d.offsetParent) return; for (const m of n.data.matchAll(/[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Arabic}\p{M}]{4,}/gu)) { g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (new Set([...g.getClientRects()].map(x => Math.round(x.top))).size > 1) o.push(m[0]); } }));
          return {o, t:Math.max(document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('.arac table')].filter(x => x.offsetParent).map(x => Math.floor(x.getBoundingClientRect().right - x.closest('.arac').getBoundingClientRect().right))), e:[...document.querySelectorAll(".hv-tab td:nth-child(n+3),.vn-tab td:nth-child(n+2)")].filter(d => !d.dataset.b).length}; });
        if (r.o.length) ek("bölünen kelime: " + r.o.slice(0, 5)); if (r.t > 0) ek("yana taşıyor " + r.t); if (r.e) ek("adı yazmayan hücre " + r.e); }
      await p.setViewportSize({width:w, height:844});

      // Ülke sayfasındaki tarih kutusu: ters ve geçmiş tarih uyarılır, hesaplanmaz; yazılan silinmez
      await pas("TR"); await git("ulke-it"); await p.waitForSelector(".tdate .tdb", {timeout:15000}); await tarih(".tdb", gun(60)); await tarih(".tde", gun(50)); await p.waitForTimeout(300);
      const td = () => p.evaluate(() => ({u:(document.querySelector(".tdate .tdh") || {}).textContent, h:document.querySelector(".gzo").innerHTML.length, e:document.querySelector(".tde").value})); let d = await td(); if (!d.u || d.h || d.e !== gun(50)) ek("ters tarih: " + JSON.stringify(d));
      await tarih(".tde", gun(65)); await p.waitForSelector(".gzo .gzl", {timeout:8000}).catch(() => ek("düzeltilen tarihte sonuç yok")); d = await td(); if (d.u) ek("düzeltilen tarihte uyarı kaldı");
      if (!IOS) { const g = gun(66); await p.focus(".tdb"); await p.focus(".tde"); await p.keyboard.type(tus(g).slice(0, 4)); await p.evaluate(() => show(true)); await p.keyboard.type(tus(g).slice(4)); if (await p.inputValue(".tde") !== g) ek("yazarken gelen veri yarım tarihi sildi: " + await p.inputValue(".tde"));
        await p.evaluate(() => { window.eskiKutu = document.querySelector(".tdate"); document.activeElement.blur(); }); await p.waitForFunction(() => !eskiKutu.isConnected, null, {timeout:4000}).catch(() => ek("bekleyen çizim yapılmadı")); }
      await tarih(".tdb", gun(-60)); await tarih(".tde", gun(-50)); await p.waitForTimeout(300); d = await td(); if (!d.u || d.h) ek("geçmiş tarih: " + JSON.stringify(d));
      const ugec = d.u; for (const [x, y] of [[gun(30), gun(760)], [gun(30), gun(4000)], ["0020-07-12", ""]]) { if (y) await tarih(".tde", y); await tarih(".tdb", x); await p.$eval(".tdb", x => x.blur()); await p.waitForTimeout(300); d = await td(); if (!d.u || d.u === ugec || d.h) ek("olmayacak tarih " + x + "–" + y + ": " + JSON.stringify(d)); if (await p.inputValue(".tdb") !== x) ek("yazılan silindi: " + x); }
      await tarih(".tdb", gun(30)); await tarih(".tde", gun(395)); await p.waitForSelector(".gzo .gzl", {timeout:8000}).catch(() => ek("bir yıllık gezide sonuç yok"));

      // Şehir kartı: hiçbir yer seçili değilken karşılaştırma yapılmaz; seçim yenilemede ve dil değişince kalır
      await git("city-pass-calculator"); const kart = () => p.evaluate(() => ({u:document.getElementById("ck-bos").checkVisibility(), t:document.getElementById("ck-top").textContent, f:[...document.querySelectorAll("[data-p]")].map(x => x.textContent).join(""), i:document.querySelectorAll(".ck-s .iyi").length, s:[...document.querySelectorAll(".ck input")].map(x => +x.checked).join("")}));
      let k = await kart(); if (k.u || !/95/.test(k.t) || !k.f || k.i !== 1) ek("açılış: " + JSON.stringify(k)); for (const x of await p.$$("[data-y]:checked")) await x.uncheck(); k = await kart(); if (!k.u || k.f || k.i || /\d/.test(k.t)) ek("boş seçim: " + JSON.stringify(k));
      await p.check('[data-y="3"]'); await p.check("#ck-kis"); k = await kart(); if (k.u || !/18/.test(k.t) || !k.f) ek("tek yer: " + JSON.stringify(k)); await p.reload(); if (JSON.stringify(await kart()) !== JSON.stringify(k)) ek("yenilemede seçim kayboldu: " + JSON.stringify(await kart())); await p.goto(BASE + "/" + D2 + "/city-pass-calculator/"); if ((await kart()).s !== k.s) ek("dil değişince seçim kayboldu");

      // Seyahatim'in kendi formu (sayfa içinde ayrı belge): boş, ters, geçmiş, uzak ve çok uzun tarih kaydedilmez, nedeni yazılır; yarım form yenilemede geri gelir
      const mod = async () => { const f = await (await p.waitForSelector("iframe", {timeout:15000})).contentFrame(); await f.waitForSelector("#notes p", {timeout:15000}); return f; };
      await git("seyahatim"); let f = await mod(); await f.click("#addb"); await f.waitForSelector("#fbas"); if (await f.$eval("#fvat", x => x.value)) await f.selectOption("#fvat", "");
      // Sabit 80 ms yavaş koşucuda ilk gönderimde yetmiyordu: eski uyarı silinir, yeni uyarı ya da kaydın sonucu beklenir (beklenen sonuç aynı).
      const kay = async () => { await f.evaluate(() => { const h = document.getElementById("fh"); if (h) { h.hidden = true; h.textContent = ""; } }); await f.click('#tf button[type="submit"]');
        await f.waitForFunction(() => { const h = document.getElementById("fh"); return !h || (!h.hidden && h.textContent.trim()); }, null, {timeout:5000}).catch(() => {}); await p.waitForTimeout(80); return f.evaluate(() => { const h = document.getElementById("fh"), x = document.querySelector('#tf [aria-invalid="true"]'); return {u:h && !h.hidden ? h.textContent : "", k:x ? x.id : "", n:document.querySelectorAll(".trip[data-id]").length}; }); }, gor = new Set();
      const bek = async (ad, id) => { const r = await kay(); if (!r.u || r.k !== id || r.n) ek(ad + " kabul edildi ya da yanlış kutu: " + JSON.stringify(r)); gor.add(r.u); }, ft = (k, d) => tarihYaz(f, k, d);
      await bek("vatandaşlık boş", "fvat"); await f.selectOption("#fvat", "DE"); await bek("ülke boş", "fdest"); await f.selectOption("#fdest", "IT"); await bek("gidiş boş", "fbas"); await ft("#fbas", "0020-07-12"); await bek("yıl yarım", "fbas"); await ft("#fbas", gun(60));
      await ft("#fbit", gun(50)); await bek("ters tarih", "fbit"); await ft("#fbit", gun(760)); await bek("iki yıllık gezi", "fbit"); await ft("#fbas", gun(-60)); await ft("#fbit", gun(-50)); await bek("geçmiş tarih", "fbit"); await ft("#fbas", gun(60)); await ft("#fbit", gun(65));
      if (!IOS) { await f.press("#fbit", "Control+a"); await f.press("#fbit", "Backspace"); await f.focus("#fbas"); await f.focus("#fbit"); await p.keyboard.type("01"); await bek("yarım dönüş", "fbit"); await ft("#fbit", gun(65)); }
      await f.click("#fno"); await p.keyboard.type("uçak"); await bek("uçuş kodu", "fno"); await f.fill("#fno", ""); await p.keyboard.type("tk"); await f.evaluate(() => render()); await p.keyboard.type(" 1234"); if (await f.inputValue("#fno") !== "tk 1234") ek("yazarken gelen veri imleci düşürdü: " + await f.inputValue("#fno")); if (gor.size !== 8) ek("uyarı sayısı 8 değil: " + [...gor].join(" | "));
      await p.waitForTimeout(300); await p.reload(); f = await mod(); const g0 = await f.evaluate(() => ["fvat","fdest","fbas","fbit","fno"].map(i => (document.getElementById(i) || {}).value).join()); if (g0 !== ["DE","IT",gun(60),gun(65),"TK1234"].join()) ek("yenilemede form kayboldu: " + g0);
      await p.goto(BASE + "/" + D2 + "/seyahatim/"); f = await mod(); if (!await f.$("#tf")) ek("dil değişince form kayboldu"); let r = await kay(); if (r.u || r.n !== 1 || await f.$("#tf")) ek("doğru form kaydedilmedi: " + JSON.stringify(r));
      await p.reload(); f = await mod(); if (await f.$("#tf")) ek("kaydedilen form yeniden açıldı"); await f.click("[data-del]"); await f.evaluate(() => onSiteLang(L)); /* onay açıkken yeniden çizim pencereyi silmemeli */ if (!await f.$("#dN")) ek("yeniden çizimde onay penceresi kayboldu"); await f.click("#dN"); if (await f.$$eval(".trip[data-id]", x => x.length) !== 1) ek("vazgeçince de silindi"); await f.click("[data-del]"); await f.click("#dY"); await p.waitForTimeout(100); if (await f.$$eval(".trip[data-id]", x => x.length)) ek("seyahat silinmedi");

      // Vize sihirbazı: tarayıcının geri tuşu bir soru geri gider, yenileme cevapları silmez
      await git("sihirbaz"); await p.waitForSelector("[data-wz]", {timeout:15000}); const adim = () => p.evaluate(() => ((document.querySelector(".wzprog span") || {}).textContent || "").match(/\d+/g).join("/")), a0 = await adim();
      for (let i = 0; i < 3; i++) await p.click("[data-wz]"); const a3 = await adim(); if (a0.split("/")[1] !== a3.split("/")[1]) ek("soru sayısı yolda değişti: " + a0 + " → " + a3); if (+a3.split("/")[0] !== 4) ek("dördüncü soruda değil: " + a3);
      await p.reload(); await p.waitForSelector("[data-wz]", {timeout:15000}); if (await adim() !== a3) ek("yenilemede baştan başladı: " + await adim());
      await p.goBack(); await p.waitForTimeout(200); if (!/sihirbaz/.test(p.url()) || +(await adim()).split("/")[0] !== 3 || !await p.$(".wzopt.on")) ek("geri tuşu: " + p.url() + " " + await adim());
      await p.click("[data-wzback]"); await p.waitForTimeout(200); if (+(await adim()).split("/")[0] !== 2) ek("sayfadaki geri: " + await adim());

      yer = "arama"; await p.goto(BASE + "/" + L + "/", {waitUntil:"load"}); await p.click("#gdul");
      for (const [q, h] of [["newyork","new-york"],["scotland","ulke-gb"],["capetown","cape-town"]]) { await p.fill("#q", q); await p.waitForFunction(h => [...document.querySelectorAll("#results a")].some(a => a.getAttribute("href").includes(h)), h, {timeout:8000}).catch(() => ek('"' + q + '" bulunmuyor')); }

      yer = "gezi formu"; await p.goto(BASE + "/" + L + "/", {waitUntil:"load"}); await p.waitForFunction(() => window.vtHz); await p.evaluate(() => { const s = document.getElementById('gdpl'); if (s && s.hidden) document.getElementById('gdpb').click(); }); await p.selectOption(".gdp", "DE"); await p.fill(".gds", "Paris"); await p.waitForSelector('.gdl [role="option"]', {timeout:8000}); await p.press(".gds", "Enter");
      const uy = async () => { await p.click(".gdgo"); return (await p.innerText("#gdh")).trim(); }, u0 = await uy(); await tarih(".gdb", "0020-07-12"); const u1 = await uy(); if (!u0 || !u1 || u0 === u1 || await p.getAttribute(".gdb", "aria-invalid") !== "true") ek("yılı yarım tarih için ayrı uyarı yok: " + u1);
      await tarih(".gdb", gun(30)); await tarih(".gde", gun(760)); const u2 = await uy(); if (!u2 || u2 === u1 || u2 === u0 || /seyahatim/.test(p.url()) || await p.getAttribute(".gde", "aria-invalid") !== "true") ek("iki yıllık durak kabul edildi: " + u2);
    } catch (e) { ek(String(e.message).split("\n").slice(0, 3).join(" ")); } await c.close(); };
  const is = DILLER.map((L, i) => [L, i % 2 ? 1280 : 390]); await Promise.all([0,1,2].map(async () => { while (is.length) await bir(...is.shift()); }));
  await b.close(); if (s) s.close(); console.log(hata.length ? "Ziyaretçi testi: " + hata.length + " hata\n" + hata.join("\n") : "Ziyaretçi testi" + (IOS ? " (iPhone)" : "") + ": " + DILLER.length + " dil temiz"); process.exit(hata.length ? 1 : 0);
})();
