// Sabit rota haritaları (6.12, Tuna "BU NE": karo gelmeyince gri kutuda yalnız noktalar kalıyordu).
// Yayın adımında (.github/workflows/yayin.yml) PDF'lerden ÖNCE çalışır: her şehir sayfasının ve rehberli ülke sayfasının rota haritalarını
// Leaflet + OSM karolarıyla kurar, tüm karolar yüklenince haritayı harita/<anahtar>.jpg olarak kaydeder. Anahtar sayfadaki plKey() ile aynı
// (yalnız koordinatlardan, dilden bağımsız). Sayfa ve PDF önce bu görseli kullanır; görsel yoksa hareketli haritaya döner.
// Depoya yazılmaz; yalnız yayına girer. Çalıştırma: yerel sunucu açıkken  BASE=http://localhost:8801 node kaynak/rehber/harita-uret.js
// Bir harita karosuz kalırsa o görsel üretilmez (gri görsel asla yazılmaz); karosuz harita sayısı %10'u geçerse çıkış kodu 1 olur.
const fs = require("fs"), path = require("path"), {chromium} = require("playwright");
const BASE = process.env.BASE || "http://localhost:8801", OUT = process.env.OUT || "harita", SEC = process.env.SEC ? new RegExp(process.env.SEC) : null;
const SEH = JSON.parse(fs.readFileSync("veri/ulke-rehber/sehirler.json", "utf8")).sehirler || [];
const yollar = SEH.map(s => `/tr/ulke-${s.iso.toLowerCase()}/${s.id}/`);
for (const f of fs.readdirSync("veri/ulke-rehber").filter(f => /^[A-Z]{2}\.json$/.test(f)).sort()) {
  const d = JSON.parse(fs.readFileSync("veri/ulke-rehber/" + f, "utf8")); if (d.zengin) yollar.push(`/tr/ulke-${f.slice(0, 2).toLowerCase()}/`);
}
const liste = yollar.filter(y => !SEC || SEC.test(y));
(async () => {
  fs.mkdirSync(OUT, {recursive: true});
  const b = await chromium.launch(), c = await b.newContext({viewport: {width: 1200, height: 900}, deviceScaleFactor: 2, colorScheme: "light", serviceWorkers: "block"});
  await c.addInitScript(() => { try { localStorage.setItem("vt-cerez", "0"); localStorage.setItem("vt-theme", "light"); } catch (e) {} });
  let yeni = 0, var_ = 0; const bos = [];
  const p = await c.newPage();
  for (const y of liste) {
    try {
      await p.goto(BASE + y, {waitUntil: "networkidle", timeout: 60000});
      const ks = await p.evaluate(() => [...new Set([...document.querySelectorAll("#view .plmap:not(.pg .plmap)")].map(el => window.plKey(el)).filter(Boolean))]);
      for (const k of ks) {
        const hedef = path.join(OUT, k + ".jpg"); if (fs.existsSync(hedef)) { var_++; continue; }
        let tamam = false;
        for (let deneme = 0; deneme < 2 && !tamam; deneme++) {
          tamam = await p.evaluate(async k => {
            const el = [...document.querySelectorAll("#view .plmap:not(.pg .plmap)")].find(x => window.plKey(x) === k); if (!el) return false;
            el.querySelectorAll(".plst").forEach(x => x.remove()); el.classList.remove("plsab"); el.scrollIntoView({block: "center"});
            if (!el.classList.contains("lf")) { el.dataset.on = ""; await plMake(el); }
            const t0 = Date.now();
            while (Date.now() - t0 < 15000) { await new Promise(r => setTimeout(r, 400)); const ts = [...el.querySelectorAll(".leaflet-tile")]; if (ts.length && ts.every(t => t.complete && t.naturalWidth > 0)) return true; }
            return false;
          }, k);
        }
        if (!tamam) { bos.push(y + " " + k); continue; }
        await p.waitForTimeout(300);
        const kutu = await p.evaluateHandle(k => [...document.querySelectorAll("#view .plmap:not(.pg .plmap)")].find(x => window.plKey(x) === k).querySelector(".plleaf"), k);
        await kutu.asElement().screenshot({path: hedef, type: "jpeg", quality: 82, style: ".leaflet-control-zoom{display:none!important}"}); // 15.12: +/− düğmeleri görsele basılıp PDF'te görünüyordu; OSM atfı kalır
        yeni++; console.log(y, k);
      }
    } catch (e) { bos.push(y + " " + e.message.split("\n")[0]); }
  }
  await b.close();
  const top = yeni + var_ + bos.length;
  console.log(`${liste.length} sayfa, ${yeni} yeni harita, ${var_} önceden vardı, ${bos.length} karosuz`);
  bos.forEach(x => console.error("KAROSUZ " + x));
  if (top && bos.length / top > 0.1) process.exit(1);
})();
