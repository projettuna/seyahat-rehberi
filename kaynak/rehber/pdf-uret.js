// Cep rehberi PDF'leri (Tuna 5.12: "PDF hazır, kaydetmek için dokun" telefonda çalışmıyordu, tema da değişiyordu).
// Yayın adımında (.github/workflows/yayin.yml) çalışır: her şehir sayfası ve şehirsiz rehberli ülke için
// tr ve en dilinde, pasaportsuz (genel) ve TR pasaportlu iki sürüm üretir: pdf/<dil>/<iso>[-<şehir>][-tr].pdf
// Sitedeki düğme bu dosyaya düz indirme bağlantısıdır (vt.js pdfUrl). Depoya yazılmaz; yalnız yayına girer.
// Çalıştırma: yerel sunucu açıkken  BASE=http://localhost:8801 node kaynak/rehber/pdf-uret.js   (SINIR=n: ilk n iş, SEC=desen: adı uyanlar; test için)
// PDF_PARCA=i/n: işin i. parçası (1..n). Parçalar kesişmez, birlikte tam listeyi verir; PR testi ve yayın paralel koşar (22.12.2026).
// LISTE=1: tarayıcı açmadan beklenen dosya yollarını yazar (çapraz testte bağlantı denetimi için; PDF'lerin kendisini parçalar üretir).
// Herhangi bir PDF üretilemezse ya da çok küçükse çıkış kodu 1 olur ve yayın durur.
const fs = require("fs"), path = require("path");
const BASE = process.env.BASE || "http://localhost:8801", OUT = process.env.OUT || "pdf", SINIR = +process.env.SINIR || 0, FOTO_DPI = +process.env.FOTO_DPI || 150;
const SEH = JSON.parse(fs.readFileSync("veri/ulke-rehber/sehirler.json", "utf8")).sehirler || [];
const isler = [];
// SURUMLU=1 (.github/workflows/pdf-dil.yml): DIL dilinin PDF'leri GitHub sürüm dosyası adlarıyla üretilir: VeroTrip-<iso>[-<şehir>][-tc]-<dil>.pdf (tc = Türk pasaportlu sürüm).
// 9 çeviri dilinde yalnız çevirisi biten ülkeler, tek sürüm. ESKI=dosya: {ad: özet}; içeriği değişmeyen PDF yeniden üretilmez. Yeni özetler OUT/ozet.json'a yazılır. EN_COK=n: bir koşuda en çok n PDF.
const DIL = process.env.DIL || "", SURUMLU = !!process.env.SURUMLU, EN_COK = +process.env.EN_COK || Infinity;
const ULK = fs.readdirSync("veri/ulke-rehber").filter(f => /^[A-Z]{2}\.json$/.test(f)).map(f => f.slice(0, 2)).sort();
const TRZ = ULK.filter(iso => { if (SEH.some(s => s.iso === iso)) return false; const d = JSON.parse(fs.readFileSync(`veri/ulke-rehber/${iso}.json`, "utf8"));
  return !!d.zengin && !!((d.gezilecek || []).length || (d.zengin.bolgeler || []).length); }); // yalnız vize + güvenlik ülkesinde (ET, NG) sayfada da PDF yok
for (const l of DIL ? [DIL] : ["tr", "en"]) {
  const cv = l === "tr" || l === "en" ? null : JSON.parse(fs.readFileSync(`veri/ulke-rehber/ceviri/${l}/index.json`, "utf8")).ulkeler;
  for (const pf of cv ? [""] : ["", "TR"]) {
    const ekle = (iso, id) => { if (cv && !cv.includes(iso)) return; const i = iso.toLowerCase(), a = i + (id ? "-" + id : "");
      isler.push({l, pf, iso, url: `/${l}/ulke-${i}/${id ? id + "/" : ""}`, dosya: SURUMLU || cv ? `VeroTrip-${a}${pf ? "-tc" : ""}-${l}.pdf` : `${l}/${a}${pf ? "-tr" : ""}.pdf`}); };
    // İngilizce şehir PDF'inin TR pasaportlu sürümü 22.12'den beri üretilmez: genelden tek farkı konsolosluk kutusuydu, yayın paketi 1 GB sınırına dayandı. vt.js pdfUrl aynı kuralı uygular.
    if (!(l === "en" && pf)) for (const s of SEH) ekle(s.iso, s.id);
    for (const iso of TRZ) ekle(iso, "");
  }
}
const [PI, PN] = (process.env.PDF_PARCA || "1/1").split("/").map(Number);
if (!(PN >= 1 && PI >= 1 && PI <= PN)) { console.error("HATA PDF_PARCA geçersiz: " + process.env.PDF_PARCA); process.exit(1); }
const SEC = process.env.SEC ? new RegExp(process.env.SEC) : null; // SEC=desen: yalnız adı uyan PDF'ler (yerel deneme)
const liste = (SINIR ? isler.slice(0, SINIR) : isler).filter(x => !SEC || SEC.test(x.dosya)).filter((_, k) => k % PN === PI - 1);
// process.exit değil return: exit, boruya yazılan listeyi ara sıra yarıda kesiyordu (23.12: 150 denemede 2).
if (process.env.LISTE) { process.stdout.write(liste.map(x => (process.env.LISTE === "2" ? x.iso + " " + x.dosya : OUT + "/" + x.dosya) + "\n").join("")); return; }
// İçerik özeti: PDF'e giren HTML (basım tarihi hariç), içindeki fotoğraflar, baskı stili ve OZET_SURUM. Üretim yöntemi değişir de bütün PDF'ler yenilensin istenirse OZET_SURUM artırılır.
const OZET_SURUM = "1", sha = x => require("crypto").createHash("sha256").update(x).digest("hex").slice(0, 16), fotoOz = {}, ESKI = process.env.ESKI ? JSON.parse(fs.readFileSync(process.env.ESKI, "utf8")) : null, YENI = {};
const STIL = ESKI && sha(fs.readFileSync("app/" + fs.readdirSync("app").find(f => /^vt\.[0-9a-z]+\.css$/.test(f)), "utf8").split("\n").filter(x => /\.pg|@page/.test(x)).join("\n"));
// İlk geçen bugünün tarihi kapaktaki "bu rehber … tarihinde alındı" satırıdır ve sayılmaz. İçerikteki kontrol tarihleri kalır; hepsi silinirse o gün kontrol edilen sayfa ertesi gün boş yere "değişmiş" çıkar.
const ozet = async p => { const {h, f} = await p.evaluate(() => { const g = document.querySelector(".pg"), b = dmy(new Date().toISOString().slice(0, 10)); return {h: g.outerHTML.replace(b, ""), f: [...g.querySelectorAll("img")].map(x => x.getAttribute("src") || "")}; });
  return sha([OZET_SURUM, STIL, h, ...f.map(u => fotoOz[u] = fotoOz[u] || (u[0] === "/" && fs.existsSync("." + u) ? sha(fs.readFileSync("." + u)) : u))].join("\n")); };
let uretilen = 0, ayni = 0, kalan = 0;
const {chromium} = require("playwright"); // LISTE'den sonra: yayının sayım adımında playwright kurulu değil
(async () => {
  const b = await chromium.launch(), hata = [];
  const tek = async is => {
    const c = await b.newContext({viewport: {width: 1200, height: 900}, colorScheme: "light"});
    await c.addInitScript(pf => { try { localStorage.setItem("vt-rota", JSON.stringify({from: pf, to: "", sel: pf ? 1 : 0})); localStorage.setItem("vt-theme", "light"); } catch (e) {} window.print = () => {}; }, is.pf);
    // Sürüm dosyası koşusunda harita/ klasörü yoktur: sabit rota haritaları canlı siteden alınır (Yayin onları üretmiş olur).
    if (process.env.HARITA) await c.route("**/harita/*.jpg", async r => { try { const y = await fetch(process.env.HARITA + new URL(r.request().url()).pathname); if (!y.ok) throw 0; await r.fulfill({contentType: "image/jpeg", body: Buffer.from(await y.arrayBuffer())}); } catch (e) { await r.fulfill({status: 404}); } });
    const p = await c.newPage(), er = []; p.on("pageerror", e => er.push(e.message));
    try {
      await p.goto(BASE + is.url, {waitUntil: "networkidle", timeout: 60000});
      await p.waitForSelector(".pg", {state: "attached", timeout: 20000});
      let oz; if (ESKI) { oz = await ozet(p); if (ESKI[is.dosya] === oz) { ayni++; await c.close(); return; } if (uretilen >= EN_COK) { kalan++; await c.close(); return; } uretilen++; }
      // Haritalar kâğıt boyutunda kurulur ve kadraja alınır (6.12: ekran boyutunda kurulunca duraklar PDF'te kesiliyordu).
      await p.emulateMedia({media: "print"});
      // Sitedeki eski PDF düğmesinin yaptığı hazırlık: katlı bölümleri aç, rota haritalarını kur, fotoğrafları bekle.
      await p.evaluate(async () => {
        document.querySelectorAll(".cblock details").forEach(d => d.open = true);
        document.body.classList.add("pgprep");
        const ms = [...document.querySelectorAll(".pg .plmap")];
        await Promise.race([Promise.all(ms.map(m => (window.plStatic ? plStatic(m) : Promise.resolve(false)).then(ok => ok || plMake(m)))), new Promise(r => setTimeout(r, 15000))]); // önce yayında üretilen sabit harita görseli (harita-uret.js)
        const im = [...document.querySelectorAll(".pg img")];
        im.forEach(x => x.loading = "eager"); // sayfada tembel yüklenir (telefon boşuna indirmesin), PDF için hepsi gelsin
        await Promise.race([Promise.all(im.map(x => x.complete ? 0 : new Promise(r => { x.addEventListener("load", r); x.addEventListener("error", r); }))), new Promise(r => setTimeout(r, 15000))]);
        if (window.plFitAll) window.plFitAll();
        // Kadraj değişince yeni döşemeler iner: hepsi gelene kadar (en çok 12 sn) bekle.
        const t0 = Date.now();
        while (Date.now() - t0 < (document.querySelector(".pg .leaflet-tile[data-rt]") ? 30000 : 12000)) { await new Promise(r => setTimeout(r, 400)); const ts = [...document.querySelectorAll(".pg .leaflet-tile")]; if (ts.length && ts.every(x => x.complete && x.naturalWidth > 0)) break;
          // Tek döşeme ağ hatasıyla düşerse (11.12: Oslo #1 7/8) en çok 5 kez, 2,5 sn arayla yeniden iste (bekleme 30 sn'ye uzar).
          ts.filter(x => x.complete && !x.naturalWidth && +(x.dataset.rt || 0) < 5 && Date.now() - +(x.dataset.rtt || 0) > 2500).forEach(x => { x.dataset.rtt = Date.now(); x.dataset.rt = +(x.dataset.rt || 0) + 1; x.src = x.src.replace(/([?&])rt=\d+/, "").replace(/[?&]$/, "") + (x.src.includes("?") ? "&" : "?") + "rt=" + x.dataset.rt; }); }
        await new Promise(r => setTimeout(r, 500));
      });
      // Denetim: her rota haritasında bütün durak işaretleri harita kutusunun içinde olmalı.
      const kes = await p.evaluate(() => [...document.querySelectorAll(".pg .plmap.lf")].flatMap(el => { const b = el.querySelector(".plleaf").getBoundingClientRect(); return [...el.querySelectorAll(".plpin")].filter(m => { const r = m.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return x < b.left || x > b.right || y < b.top || y > b.bottom; }).map(m => (el.closest(".plr") && el.closest(".plr").querySelector("h3") ? el.closest(".plr").querySelector("h3").textContent : "?") + " #" + m.textContent); }));
      if (kes.length) hata.push(is.dosya + ": haritada kadraj dışı durak " + kes.join(", "));
      // Denetim (Tuna 6.12 "BU NE": gri zemin üstünde yalnız noktalar): her rota haritasında harita karoları gerçekten yüklenmiş olmalı.
      // Karo sunucusuna ulaşılamazsa PDF yayına çıkmaz; boş gri harita asla basılmaz.
      const gri = await p.evaluate(() => [...document.querySelectorAll(".pg .plmap:not(.plsab)")].map((el, i) => { const ts = [...el.querySelectorAll(".leaflet-tile")], ok = ts.filter(t => t.complete && t.naturalWidth > 0).length; return {i, lf: el.classList.contains("lf"), n: ts.length, ok}; }).filter(x => !x.lf || !x.n || x.ok < x.n));
      if (gri.length) hata.push(is.dosya + ": haritada karo yok ya da eksik (gri harita) " + gri.map(x => "#" + (x.i + 1) + " " + x.ok + "/" + x.n).join(", "));
      const hedef = path.join(OUT, is.dosya); fs.mkdirSync(path.dirname(hedef), {recursive: true});
      // Boyut (6.12): Chrome webp fotoğrafları PDF'e kayıpsız gömüyordu (şehir başı ~3 MB, yayın paketi 1 GB'ı aşıp Pages yüklemesi düşüyordu).
      // Aynı kökenli fotoğraflar JPEG'e çevrilir; Chrome JPEG'i olduğu gibi gömer (~5 kat küçük). Harita döşemeleri ve SVG'ler dokunulmaz.
      await p.evaluate(async dpi => {
        for (const x of document.querySelectorAll(".pg img")) {
          try {
            const u = new URL(x.currentSrc || x.src, location.href);
            if (u.origin !== location.origin || !/\.webp$/.test(u.pathname) || !x.naturalWidth) continue;
            // Baskı boyutu (22.12): foto kâğıtta kapladığı alana göre FOTO_DPI'ye indirilir (küçük kutuda 480 px ≈ 300 dpi gereksizdi). Harita görselinde yazı var, küçültülmez.
            const k = x.getBoundingClientRect(), harita = !!x.closest(".plmap");
            const o = harita || !k.width ? 1 : Math.min(1, Math.max(k.width / x.naturalWidth, k.height / x.naturalHeight) * dpi / 96);
            const c = document.createElement("canvas"); c.width = Math.round(x.naturalWidth * o); c.height = Math.round(x.naturalHeight * o);
            const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(x, 0, 0, c.width, c.height);
            const j = c.toDataURL("image/jpeg", harita ? 0.78 : 0.65);
            x.removeAttribute("srcset");
            await new Promise(r => { x.onload = r; x.onerror = r; x.src = j; });
          } catch (e) {}
        }
      }, FOTO_DPI);
      await p.pdf({path: hedef, preferCSSPageSize: true, printBackground: true});
      const n = fs.statSync(hedef).size;
      if (n < 30000) hata.push(is.dosya + ": çok küçük (" + n + " bayt)");
      if (er.length) hata.push(is.dosya + ": sayfa hatası " + er.join("; "));
      if (oz) { if (hata.some(h => h.startsWith(is.dosya + ":"))) fs.unlinkSync(hedef); else YENI[is.dosya] = oz; } // hatalı PDF yüklenmez, eskisi yerinde kalır
      console.log(is.dosya, Math.round(n / 1024) + " KB");
    } catch (e) { hata.push(is.dosya + ": " + e.message.split("\n")[0]); }
    await c.close();
  };
  // 15.12: 4'lü gruplar en yavaş sayfayı bekliyordu (yayın 28 dk). Artık iş havuzu: biri bitince sıradaki başlar. PDF_PAR eşzamanlı sekme (varsayılan 5).
  // EN_COK sınırında sıra: ONCE'ye uyanlar (tarihe bağlı metin), hiç yüklenmemiş dosyalar, sonra en eski yüklenenler (ESKI yükleme sırasındadır; hep listenin başı yenilenip sonu eski kalmasın).
  const sira = ESKI ? new Map(Object.keys(ESKI).map((d, i) => [d, i])) : null, once = process.env.ONCE ? new RegExp(process.env.ONCE) : null, yer = x => once && once.test(x.dosya) ? -2 : sira.has(x.dosya) ? sira.get(x.dosya) : -1;
  const kuyruk = ESKI ? liste.slice().sort((a, b) => yer(a) - yer(b)) : liste.slice();
  await Promise.all(Array.from({length: +process.env.PDF_PAR || 5}, async () => { for (let is; (is = kuyruk.shift());) await tek(is); }));
  await b.close();
  if (ESKI) { fs.mkdirSync(OUT, {recursive: true}); fs.writeFileSync(path.join(OUT, "ozet.json"), JSON.stringify({ozet: YENI, kalan})); console.log("üretilen " + Object.keys(YENI).length + ", değişmeyen " + ayni + ", sonraki koşuya kalan " + kalan); }
  console.log(liste.length + " PDF, " + hata.length + " hata");
  if (hata.length) { hata.forEach(h => console.error("HATA " + h)); process.exit(1); }
})();
