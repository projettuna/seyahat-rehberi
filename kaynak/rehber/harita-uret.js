// Sabit rota haritaları (6.12, Tuna "BU NE": karo gelmeyince gri kutuda yalnız noktalar kalıyordu).
// Yayın adımında (.github/workflows/yayin.yml) PDF'lerden ÖNCE çalışır: her şehir sayfasının ve rehberli ülke sayfasının rota haritalarını
// Leaflet + OSM karolarıyla kurar, tüm karolar yüklenince haritayı harita/<anahtar>.jpg olarak kaydeder. Anahtar sayfadaki plKey() ile aynı
// (yalnız koordinatlardan, dilden bağımsız). Sayfa ve PDF önce bu görseli kullanır; görsel yoksa hareketli haritaya döner.
// Depoya yazılmaz; yalnız yayına girer. Çalıştırma: yerel sunucu açıkken  BASE=http://localhost:8801 node kaynak/rehber/harita-uret.js
// Canlıdan alma (23.12.2026): anahtar koordinatlardan üretildiği için canlıdaki harita/<anahtar>.jpg aynı haritadır; her yayında 180 haritayı karo sunucusundan
// yeniden çizmek yerine oradan alınır. Yeni rota çizilir. Her haritanın otuzda bir günü vardır, o gün yeniden çizilir (harita eskimesin); CANLI="" hepsini çizer.
// Takılma sınırı: sayfa içi işlem 60 sn'de bitmezse sekme kapatılıp yenisi açılır (23.12: karo sunucusu yavaşlayınca bu adım 7,5 dk yerine 27 dk sürdü; iş sınırı 30 dk).
// Bir harita karosuz kalırsa o görsel üretilmez (gri görsel asla yazılmaz); karosuz harita sayısı %10'u geçerse çıkış kodu 1 olur.
// Üst menü (24.12.2026): harita pencerenin üstüne yakın kalınca sabit menü ve gölgesi görsele basılıyordu. Çekimden önce sabit/yapışkan öğeler gizlenir.
// Temiz çekilen jpeg "vt-harita-2" notu taşır; notu olmayan eski görseller her yayında en çok ESKI_SINIR tane olmak üzere yeniden çizilir.
const fs = require("fs"), path = require("path"), {chromium} = require("playwright");
const BASE = process.env.BASE || "http://localhost:8801", OUT = process.env.OUT || "harita", SEC = process.env.SEC ? new RegExp(process.env.SEC) : null;
const SEH = JSON.parse(fs.readFileSync("veri/ulke-rehber/sehirler.json", "utf8")).sehirler || [];
const yollar = SEH.map(s => `/tr/ulke-${s.iso.toLowerCase()}/${s.id}/`);
for (const f of fs.readdirSync("veri/ulke-rehber").filter(f => /^[A-Z]{2}\.json$/.test(f)).sort()) {
  const d = JSON.parse(fs.readFileSync("veri/ulke-rehber/" + f, "utf8")); if (d.zengin) yollar.push(`/tr/ulke-${f.slice(0, 2).toLowerCase()}/`);
}
const CANLI = process.env.CANLI ?? "https://verotrip.com", GUN = Math.floor(Date.now() / 864e5) % 30;
const NOT = Buffer.from("vt-harita-2"), ESKI_SINIR = +(process.env.ESKI_SINIR ?? 80);
const BASLA = Date.now(), ESKI_DK = 10; // eskileri yenilemeye yalnız ilk 10 dk başlanır: karo sunucusu yavaşsa yayın 30 dk sınırına dayanmasın
let eskiHak = ESKI_SINIR;
const notla = f => { const v = fs.readFileSync(f); fs.writeFileSync(f, Buffer.concat([v.subarray(0, 2), Buffer.from([0xff, 0xfe, 0, NOT.length + 2]), NOT, v.subarray(2)])); };
const canlidan = async (k, hedef, eskiOlur) => {
  if (!CANLI) return false;
  try {
    const r = await fetch(`${CANLI}/harita/${k}.jpg`, {signal: AbortSignal.timeout(20000)}); if (!r.ok) return false;
    const v = Buffer.from(await r.arrayBuffer()); if (v.length < 5000 || v[0] !== 0xff || v[1] !== 0xd8 || v[v.length - 2] !== 0xff || v[v.length - 1] !== 0xd9) return false; // yarım ya da jpeg olmayan yanıt yazılmaz
    if (!eskiOlur && eskiHak > 0 && Date.now() - BASLA < ESKI_DK * 6e4 && !v.subarray(0, 64).includes(NOT)) { eskiHak--; return "eski"; }
    fs.writeFileSync(hedef, v); return true;
  } catch (e) { return false; }
};
const sinirli = (is, sn = 60) => { let z; return Promise.race([is, new Promise((_, ret) => { z = setTimeout(() => ret(new Error("TAKILDI " + sn + " sn")), sn * 1000); })]).finally(() => clearTimeout(z)); };
const liste = yollar.filter(y => !SEC || SEC.test(y));
(async () => {
  fs.mkdirSync(OUT, {recursive: true});
  const b = await chromium.launch(), c = await b.newContext({viewport: {width: 1200, height: 900}, deviceScaleFactor: 2, colorScheme: "light", serviceWorkers: "block"});
  await c.addInitScript(() => { try { localStorage.setItem("vt-cerez", "0"); localStorage.setItem("vt-theme", "light"); } catch (e) {} });
  let yeni = 0, var_ = 0, canli = 0; const bos = [];
  let p = await c.newPage();
  for (const y of liste) {
    try {
      await p.goto(BASE + y, {waitUntil: "networkidle", timeout: 60000});
      const ks = await sinirli(p.evaluate(() => [...new Set([...document.querySelectorAll("#view .plmap:not(.pg .plmap)")].map(el => window.plKey(el)).filter(Boolean))]));
      for (const k of ks) {
        const hedef = path.join(OUT, k + ".jpg"); if (fs.existsSync(hedef)) { var_++; continue; }
        let tazele = parseInt(k, 16) % 30 === GUN;
        if (!tazele) { const c = await canlidan(k, hedef); if (c === true) { canli++; continue; } if (c === "eski") tazele = true; }
        let tamam = false;
        for (let deneme = 0; deneme < 2 && !tamam; deneme++) {
          tamam = await sinirli(p.evaluate(async k => {
            const el = [...document.querySelectorAll("#view .plmap:not(.pg .plmap)")].find(x => window.plKey(x) === k); if (!el) return false;
            for (let x = el; x && x !== document.body; x = x.parentElement) if (getComputedStyle(x).display === "none") x.style.setProperty("display", "block", "important"); // kapalı sekmedeki rota: gizliyken çekilemiyordu (24.12.2026)
            el.querySelectorAll(".plst").forEach(x => x.remove()); el.classList.remove("plsab"); el.scrollIntoView({block: "center"});
            if (!el.classList.contains("lf")) { el.dataset.on = ""; await plMake(el); }
            const t0 = Date.now();
            while (Date.now() - t0 < 15000) { await new Promise(r => setTimeout(r, 400)); const ts = [...el.querySelectorAll(".leaflet-tile")]; if (ts.length && ts.every(t => t.complete && t.naturalWidth > 0)) return true; }
            return false;
          }, k)).catch(e => { if (tazele) return false; throw e; });
        }
        if (!tamam && tazele && await canlidan(k, hedef, true)) { canli++; continue; }
        if (!tamam) { bos.push(y + " " + k); continue; }
        await p.evaluate(() => { for (const e of document.querySelectorAll("body *")) if (/^(fixed|sticky)$/.test(getComputedStyle(e).position) && !e.querySelector(".plmap") && !e.closest(".plmap")) e.style.setProperty("display", "none", "important"); });
        await p.waitForTimeout(300);
        try {
          const kutu = await p.evaluateHandle(k => [...document.querySelectorAll("#view .plmap:not(.pg .plmap)")].find(x => window.plKey(x) === k).querySelector(".plleaf"), k);
          await kutu.asElement().screenshot({timeout: 30000, path: hedef, type: "jpeg", quality: 82, style: ".leaflet-control-zoom{display:none!important}"}); // 15.12: +/− düğmeleri görsele basılıp PDF'te görünüyordu; OSM atfı kalır
        } catch (e) { if (await canlidan(k, hedef, true)) { canli++; continue; } throw e; }
        notla(hedef); yeni++; console.log(y, k);
      }
    } catch (e) { bos.push(y + " " + e.message.split("\n")[0]); await sinirli(p.close(), 10).catch(() => {}); p = await c.newPage(); }
  }
  await b.close();
  const top = yeni + var_ + canli + bos.length;
  console.log(`${liste.length} sayfa, ${yeni} yeni harita, ${canli} canlıdan, ${var_} önceden vardı, ${bos.length} karosuz`);
  bos.forEach(x => console.error("KAROSUZ " + x));
  if (top && bos.length / top > 0.1) process.exit(1);
})();
