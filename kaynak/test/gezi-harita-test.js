// Seyahat haritam (/travel-map/) ve kural değişti uyarısı testi, 11 dilde, klavyeyle (24.12.2026).
// Yerel: node kaynak/test/gezi-harita-test.js   Canlı: BASE=https://verotrip.com node kaynak/test/gezi-harita-test.js
const {chromium} = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), DILLER = (process.env.DILLER || "tr,en,de,fr,nl,es,it,ru,ar,zh,ja").split(",");
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2"};
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => { let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream"}); fs.createReadStream(f).pipe(a); }).listen(0, () => r(s)); });
const gun = n => { const d = new Date(Date.now() + n*864e5); return d.getFullYear() + "-" + ("0" + (d.getMonth()+1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
(async () => {
  const s = process.env.BASE ? null : await sunucu(), BASE = process.env.BASE || "http://localhost:" + s.address().port, b = await chromium.launch(), hata = [];
  const bir = async (L, w) => { const c = await b.newContext({viewport:{width:w, height:844}, serviceWorkers:"block", locale:L, acceptDownloads:true}), p = await c.newPage(), ek = m => hata.push(L + " " + w + ": " + m);
    p.on("pageerror", e => ek("JS hatası " + e.message)); await p.route(/googletagmanager|google-analytics/, r => r.abort());
    const adR = new Intl.DisplayNames([L], {type:"region"}), H = () => p.evaluate(() => JSON.parse(localStorage.getItem("vt-harita") || "{}")), sakla = (k, v) => p.evaluate(([k, v]) => v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k), [k, v]);
    const tas = async ad => { if (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) > 0) ek(ad + " yana taşıyor"); };
    const ac = async () => { await p.goto(BASE + "/" + L + "/travel-map/", {waitUntil:"load"}); await p.waitForFunction(() => window.vtHz && document.querySelectorAll("#th-svg path").length > 170, null, {timeout:20000}); };
    try {
      await ac(); await p.click('[data-cz="0"]').catch(() => {}); if (await p.isVisible("#th-gk")) ek("boş haritada görsel hazırlanmış");
      // Arama kutusu klavyeyle tuş tuş: tam ad + Enter işaretler, kutu temizlenir, imleç kutuda kalır
      for (const k of ["IT", "NE", "GN", "US", "SG", "GL"]) { await p.focus("#th-ara"); await p.keyboard.type(adR.of(k), {delay:10}); await p.keyboard.press("Enter"); if (!(await H()).g?.[k]) ek("ad yazılıp Enter'a basınca işaretlenmedi: " + adR.of(k));
        const o = await p.evaluate(() => [document.activeElement.id, document.querySelector("#th-ara").value].join("|")); if (o !== "th-ara|") ek("Enter'dan sonra arama kutusu: " + o); await p.fill("#th-ara", ""); }
      await p.focus("#th-ara"); await p.keyboard.type("qqzz"); if (!await p.isVisible("#th-yok")) ek("bulunamadı yazısı çıkmıyor"); await p.keyboard.press("Enter"); await p.fill("#th-ara", "");
      const say = () => p.evaluate(() => [1,2,3].map(i => document.getElementById("th-n" + i).textContent)); let n = await say(); if (n[0] !== "5" || !/2[.,٫]6/.test(n[1]) || n[2] !== "0") ek("sayılar yanlış: " + n);
      if (!/1/.test(await p.innerText("#th-ek"))) ek("yüzdeye girmeyen yer yazmıyor");
      // Düğmeler klavyeyle: boşluk tuşu işaretler, odak düğmede kalır; "gittim" ile "gideceğim" birbirini kapatır
      const dg = t => '#th-liste [data-c="GR"][data-t="' + t + '"]'; await p.focus(dg("p")); await p.keyboard.press("Space"); if (await p.getAttribute(dg("p"), "aria-pressed") !== "true") ek("boşluk tuşu gideceğim işaretlemedi");
      if (await p.evaluate(() => document.activeElement.dataset.c + document.activeElement.dataset.t) !== "GRp") ek("işaretleyince odak kayboldu"); if ((await say())[2] !== "1") ek("gideceği ülke sayısı yanlış");
      await p.focus(dg("g")); await p.keyboard.press("Enter"); let h = await H(); if (!h.g.GR || h.p.GR) ek("gittim işareti gideceğimi kapatmadı");
      // Haritaya dokunmak bilgi kutusunu açar; yakınlaştırma sayfayı taşırmaz
      await p.evaluate(() => document.querySelector('#th-svg [data-c="BR"]').dispatchEvent(new MouseEvent("click", {bubbles:true}))); if (!(await p.innerText("#th-bilgi")).includes(adR.of("BR"))) ek("haritaya dokununca ülke açılmadı");
      await p.click('#th-bilgi [data-t="g"]'); if (await p.evaluate(() => document.activeElement.dataset.c) !== "BR") ek("bilgi kutusunda odak kayboldu"); await p.click("#th-ya"); await p.click("#th-ya"); await tas("yakınlaşmış harita"); await p.click("#th-uz"); await p.click("#th-uz");
      if (!/(^| )g( |$)/.test(await p.getAttribute('#th-svg [data-c="BR"]', "class"))) ek("gidilen ülke haritada boyanmadı");
      // Vizesiz liste: resmî veriyle aynı, gidilen ülke yok, seyahat uyarısı olan yer yok
      await p.selectOption("#th-vp", "BR"); await p.waitForSelector("#th-vl li", {timeout:15000}); if (await p.isVisible("#th-vh")) { await p.focus("#th-vh"); await p.keyboard.press("Enter"); if (await p.evaluate(() => document.activeElement === document.body)) ek("hepsini gösterince odak kayboldu"); }
      const f = await p.evaluate(async () => { const [v, t] = await Promise.all(["/veri/araclar/vize-harita.json", "/veri/tavsiye-ozet.json"].map(u => fetch(u).then(r => r.json()))), g = JSON.parse(localStorage.getItem("vt-harita")).g, li = [...document.querySelectorAll("#th-vl li [data-t=g]")].map(x => x.dataset.c);
        return {n:li.length, kotu:li.filter(c => g[c] || !new RegExp("(^| )" + c + "[sv]").test(v.p.BR)), uy:li.filter(c => { const u = t.u[c] || {}; return ["donot","most","noness"].includes((u.uk||[])[0]); }), bos:document.querySelector(".arac").innerText.match(/undefined|NaN|\{\w\}|\bnull\b/)}; });
      if (f.n < 50 || f.kotu.length || f.uy.length || f.bos) ek("vizesiz liste hatalı: " + JSON.stringify(f));
      // Görsel: üç konu × iki boy; bayrak sayısı yazılan sayıyla aynı, indirilen dosya PNG ve doğru boyda; klavyeyle seçilir
      const hazir = m => p.waitForFunction(() => !document.querySelector("#th-gi").disabled, null, {timeout:15000}).catch(() => ek("görsel hazırlanmadı: " + m)), etk = () => p.getAttribute("#th-tuval", "aria-label"), YIL = new Date().getFullYear() - (new Date().getMonth() ? 0 : 1);
      await p.focus('[data-m="y"]'); await p.keyboard.press("Enter"); await p.waitForTimeout(400); if (await p.isVisible("#th-gk") || !(await p.innerText("#th-gbos")).includes(YIL)) ek("yıl seçilmeden yıl görseli çıktı");
      for (const k of ["IT", "GL"]) { await p.focus('#th-yil [data-y="' + k + '"]'); await p.keyboard.press("Space"); if (await p.evaluate(() => document.activeElement.dataset.y) !== k) ek("yıl düğmesinde odak kayboldu"); }
      let d, y; for (const [m, f, ht] of [["y","s",1920], ["a","p",1350], ["a","s",1920], ["p","p",1350], ["p","s",1920]]) { await p.focus('[data-m="' + m + '"]'); await p.keyboard.press("Space"); await p.focus('[data-f="' + f + '"]'); await p.keyboard.press("Space"); await p.waitForTimeout(250); await hazir(m + f);
        const e = await etk(); if (/undefined|NaN|[{}]/.test(e) || (x => x.length < 3 || +x[0] !== (m === "y" ? 1 : 7) || +x[1] !== (m === "y" ? 7 : 188) || !(m === "y" ? /188/ : m === "a" ? /3[.,٫]6/ : /\d{2,3}/).test(e.split(". ").slice(1).join(". ")))(e.split(": ").slice(1).join(": ").replace(YIL, "").match(/\d+/g) || [])) ek("görselin sayısı yanlış (" + m + "): " + e);
        [d] = await Promise.all([p.waitForEvent("download"), p.click("#th-gi")]); y = fs.readFileSync(await d.path()); if (y.toString("latin1", 1, 4) !== "PNG" || y.readUInt32BE(16) !== 1080 || y.readUInt32BE(20) !== ht) ek("indirilen görsel bozuk: " + m + f); }
      // Paylaşım metni: ziyaretçinin dilinde, sayı + tek etiket; X'e yalnız metin ve sayfa adresi gider, ülke listesi gitmez
      const mt = await p.innerText("#th-et"); if (!/7/.test(mt) || !mt.endsWith(" #MyCountryCount verotrip.com/travel-map")) ek("paylaşım metni yanlış: " + mt);
      await p.evaluate(() => { window.open = u => { window.xa = u; return null; }; navigator.clipboard.writeText = x => { window.kopya = x; return Promise.resolve(); }; }); await p.focus("#th-x"); await p.keyboard.press("Enter"); await p.focus("#th-xk"); await p.keyboard.press("Enter"); await p.waitForTimeout(100);
      const xa = new URL(await p.evaluate(() => window.xa || "about:blank")); if (xa.origin + xa.pathname !== "https://x.com/intent/post" || xa.searchParams.get("url") !== "https://verotrip.com/travel-map/" || xa.searchParams.get("text") !== mt.replace(" verotrip.com/travel-map", "")) ek("X bağlantısı yanlış: " + xa.href);
      if (await p.evaluate(() => window.kopya) !== mt || !await p.innerText("#th-xo")) ek("metin kopyalanmadı");
      // Verisi eksik pasaportta sayı yok
      if (await p.$('#th-vp option[value="KY"]')) { await p.selectOption("#th-vp", "KY"); await p.waitForTimeout(400); if (await p.isVisible("#th-gk")) ek("verisi eksik pasaportta sayı verildi"); await p.selectOption("#th-vp", "BR"); await p.waitForTimeout(400); await hazir("p2"); }
      // Video: MP4 çıkarabilen tarayıcıda
      if (["tr", "ar"].includes(L) && await p.isVisible("#th-vd")) { await p.click("#th-vd"); await p.waitForSelector("#th-vi", {timeout:30000}).catch(() => ek("video hazırlanmadı")); [d] = await Promise.all([p.waitForEvent("download"), p.click("#th-vi")]); y = fs.readFileSync(await d.path()); if (y.toString("latin1", 4, 8) !== "ftyp" || y.length < 2e5) ek("video bozuk: " + y.length); if (process.env.EKRAN) fs.writeFileSync(process.env.EKRAN + "/v-" + L + ".mp4", y); }
      // Yedek: indir, haritayı temizle (iki basış), geri yükle; yabancı dosya reddedilir
      [d] = await Promise.all([p.waitForEvent("download"), p.click("#th-di")]); y = await d.path(); await p.click("#th-ds"); if (!Object.keys((await H()).g).length) ek("tek basışta harita silindi"); await p.click("#th-ds"); if (Object.keys((await H()).g).length || (await say())[0] !== "0") ek("harita temizlenmedi");
      await p.setInputFiles("#th-df", {name:"a.json", mimeType:"application/json", buffer:Buffer.from('{"g":{"FR":"e"}}')}); await p.waitForFunction(() => document.querySelector("#th-dm").textContent); if (Object.keys((await H()).g).length) ek("yabancı dosya yüklendi");
      await p.setInputFiles("#th-df", {name:"b.json", mimeType:"application/json", buffer:fs.readFileSync(y)}); await p.waitForFunction(() => document.querySelector("#th-n1").textContent === "7", null, {timeout:5000}).catch(() => ek("yedek geri gelmedi")); await tas("harita sayfası");
      await p.reload(); await p.waitForFunction(() => window.vtHz); if ((await say())[0] !== "7") ek("işaretler yenilemede kayboldu");
      if (!(await H()).y?.IT?.includes(YIL)) ek("yıl işareti yedekle geri gelmedi");
      // Meydan okuma: bağlantı yalnız ülke listesini taşır, okununca adresten silinir, karşılaştırma işaretledikçe güncellenir
      await p.evaluate(() => { navigator.clipboard.writeText = x => { window.kopya = x; return Promise.resolve(); }; }); await p.focus("#th-mk"); await p.keyboard.press("Enter"); await p.waitForTimeout(100); const bg = await p.evaluate(() => window.kopya), kod = (bg || "").split("#h=")[1] || "";
      if (!/^https:\/\/verotrip\.com\/travel-map\/#h=([A-Z]{2}){8}$/.test(bg) || !kod.includes("IT")) ek("meydan okuma bağlantısı yanlış: " + bg);
      await sakla("vt-harita", {g:{IT:"e", JP:"e"}, p:{}, x:[]}); await p.goto("about:blank"); await p.goto(BASE + "/" + L + "/travel-map/#h=" + kod + "ZZXN", {waitUntil:"load"}); await p.waitForFunction(() => window.vtHz && document.querySelectorAll("#th-svg path").length > 170); if (/#/.test(p.url())) ek("liste adreste kaldı");
      const kr = () => p.evaluate(() => [...document.querySelectorAll("#th-kr h3")].map(x => x.textContent.match(/\((\d+)\)/)[1]).join()); if (await kr() !== "1,8,1") ek("karşılaştırma yanlış: " + await kr()); await tas("karşılaştırma");
      await p.click('#th-liste [data-c="US"][data-t="g"]'); if (await kr() !== "2,7,1") ek("karşılaştırma güncellenmedi: " + await kr()); if (/undefined|\{/.test(await p.innerText("#th-kr"))) ek("karşılaştırmada boş değer");
      await p.focus("#th-cx"); await p.keyboard.press("Enter"); if (await p.isVisible("#th-kr") || (await H()).g.FR) ek("karşılaştırma kapanmadı ya da arkadaşın ülkeleri kaydedildi"); await p.reload(); await p.waitForFunction(() => window.vtHz); if (await p.isVisible("#th-kr")) ek("kapatılan karşılaştırma geri geldi");
      // Biten gezi kendiliğinden "gidildi"; elle kaldırılınca geri gelmez; süren gezi "gideceğim"
      await sakla("vt-harita"); await sakla("vt-gezi", {y:[{p:"DE"}], d:[{i:"PT", b:gun(-9), e:gun(-3)}, {i:"ES", b:gun(-3), e:gun(4)}]}); await ac(); await p.waitForTimeout(300); h = await H(); n = await say(); if (h.g?.PT !== gun(-3) || !h.y?.PT?.includes(+gun(-3).slice(0,4)) || h.g?.ES || n[0] !== "1" || n[2] !== "1") ek("biten gezi gidildi olmadı: " + JSON.stringify([h, n]));
      await p.click('#th-liste [data-c="PT"][data-t="g"]'); await ac(); await p.waitForTimeout(1200); if ((await H()).g?.PT) ek("kaldırılan ülke geri geldi");
      // Kural uyarısı: gezisi olmayana çıkmaz; geziyi etkileyen kural her sayfada çıkar, "gizle" kalıcıdır, gezi sayfasında durur
      const kart = async (g, yol) => { await sakla("vt-gezi", g); await p.goto(BASE + "/" + L + yol, {waitUntil:"load"}); await p.waitForFunction(() => window.vtHz); await p.waitForTimeout(2200); return p.evaluate(() => { const k = document.querySelector("#vtkr"); return k ? {n:k.querySelectorAll("li").length, t:k.innerText, u:[...k.querySelectorAll("li a")].map(a => a.getAttribute("href"))} : null; }); };
      await sakla("vt-harita"); await sakla("vt-kural"); if (await kart(null, "/")) ek("gezisi olmayana uyarı çıktı");
      const ky = await p.evaluate(async t => (await (await fetch("/uyarilar.json")).json()).kayitlar.find(x => x.bitis && x.tarih > t && x.pasaport && x.ulke.length === 1), gun(3)), P = ky.pasaport[0], I = ky.ulke[0], son = Math.round((Date.parse(ky.tarih) - Date.now())/864e5);
      if (await kart({y:[{p:P}], d:[{i:I, b:gun(1), e:gun(2)}]}, "/")) ek("kural değişmeden biten gezide uyarı çıktı: " + ky.id);
      const g = {y:[{p:P}], d:[{i:I, b:gun(son+10), e:gun(son+15)}]}; let k = await kart(g, "/"); if (!k || !k.u.some(u => u.endsWith("#" + ky.id)) || !k.t.includes(ky.baslik[L]) || /undefined|\{/.test(k.t)) ek("geziyi etkileyen kural çıkmadı: " + ky.id + " " + JSON.stringify(k));
      await tas("uyarılı ana sayfa"); await p.focus("#vtkr button"); await p.keyboard.press("Enter"); if (await p.$("#vtkr")) ek("uyarı gizlenmedi"); if (await kart(g, "/ulkeler/")) ek("gizlenen uyarı geri geldi");
      await kart(g, "/seyahatim/"); if (!await p.$("#gdkr li")) ek("gezi sayfasında uyarı yok"); if (await p.$("#vtkr")) ek("gezi sayfasında uyarı iki kez");
      // Aynı gezinin vize cevabı değişirse (eski cevap kayıttan bozularak) eski → yeni yazılır
      const g2 = {y:[{p:"BR"}], d:[{i:"PT", b:gun(60), e:gun(65)}]}; await sakla("vt-kural"); if (await kart(g2, "/")) ek("değişiklik yokken uyarı çıktı"); const oku = await p.evaluate(() => { const o = JSON.parse(localStorage.getItem("vt-kural")), a = Object.keys(o.v)[0]; if (a) { o.v[a] = "vize|"; o.gun = ""; localStorage.setItem("vt-kural", JSON.stringify(o)); } return a; });
      k = await kart(g2, "/"); if (!oku || !k || k.n !== 1 || !k.t.includes(adR.of("PT"))) ek("değişen vize cevabı yazılmadı: " + oku + " " + JSON.stringify(k)); if (process.env.EKRAN) { await p.screenshot({path:process.env.EKRAN + "/u-" + L + w + ".png"}); console.log(L, k && k.t.replace(/\n+/g, " / ")); }
      // "Gideceğim" işareti de uyarı getirir (üstte seçili pasaportla)
      await sakla("vt-kural"); await sakla("vt-gezi"); await p.evaluate(p => localStorage.setItem("vt-rota", JSON.stringify({...JSON.parse(localStorage.getItem("vt-rota") || "{}"), from:p, sel:1})), P); await ac(); await p.waitForTimeout(1500);
      if (son <= 180 && I !== P) { await p.click('#th-liste [data-c="' + I + '"][data-t="p"]'); await p.waitForSelector("#vtkr li", {timeout:5000}).catch(() => ek("gideceğim işareti uyarı getirmedi")); }
    } catch (e) { ek("test durdu: " + e.message.split("\n")[0]); } await c.close(); };
  const is = DILLER.map((L, i) => [L, [360, 390, 1280][i % 3]]).concat(DILLER.includes("ar") ? [["ar", 1280]] : []); await Promise.all([0,1,2,3].map(async () => { while (is.length) await bir(...is.shift()); }));
  await b.close(); if (s) s.close(); hata.forEach(h => console.log("HATA " + h)); console.log("Seyahat haritası: " + DILLER.length + " dil, " + hata.length + " hata"); process.exit(hata.length ? 1 : 0);
})();
