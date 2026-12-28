// Yoldayız dil testi (25.12.2026): Türkçe dışındaki on dilde Türkçe metin ya da çevrilmemiş kaynak adı kalmaz. Hata şuydu: kaynak adları her dilde Türkçe çıkıyordu ("ÖAMTC: İtalya").
// 1) v-<dil>.json ve sayfanın gömülü metinleri (bütün ülkeler)  2) tarayıcıda form, dört ekran ve acil: görünen yazı ile ekran okuyucu etiketleri
// Kaynak adları: kaynak/yol/kaynak-adi.json. node kaynak/test/yol-dil-test.js   DILLER=de,ar ile bölünür
const {chromium} = require("playwright"), {bolum, karo} = require("./yol-ortak.js"), http = require("http"), fs = require("fs"), path = require("path");
const KOK = path.resolve(__dirname, "../.."), SIRA = "tr,en,de,fr,nl,es,it,ru,ar,zh,ja".split(","), DILLER = (process.env.DILLER || SIRA.join()).split(",").filter(l => SIRA.includes(l));
const TUR = {html:"text/html", js:"text/javascript", css:"text/css", json:"application/json", svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2", webmanifest:"application/manifest+json"};
const hata = new Set(), ham = f => fs.readFileSync(path.join(KOK, f), "utf8"), oku = f => JSON.parse(ham(f)), A = oku("kaynak/yol/kaynak-adi.json"), OZEL = new Set(A.ozel), V = Object.fromEntries(SIRA.map(l => [l, oku("veri/yol/v-" + l + ".json")]));

// Türkçe izi: yalnız Türkçede olan harfler, sık sözcükler ve o dilde başka yazılan Türkçe ülke adları. Özel adlar (sınır kapısı, gişe, kurum kısaltması) sayılmaz.
const YER = /İpsala|Kapıkule|Pazarkule|Hamzabeyli|Dereköy|Kınalı|Mahmutbey|GİB|NVİ|(?<!\p{L})[a-z0-9-]+(\.[a-z0-9-]+)+/gu;
const KOD = "AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FO FR GB GG GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM TR XK US CA MX".split(" "), ulke = l => { const d = new Intl.DisplayNames([l], {type:"region"}); return KOD.map(k => d.of(k)); }, UTR = ulke("tr"), UEN = ulke("en");
const SOZ = "için|sayılı|md\\. ?\\d+|değil|yalnız|olarak|ücret\\p{L}*|ülke\\p{L}*|araç|araçlar\\p{L}*|sürücü\\p{L}*|gerek|gerekir|gerekmez|kanun|kanunu|yasa|yasası|yönetmeliği|tebliği|kararname|belediyesi|bakanlığı|hükümeti|hükûmeti|müdürlüğü|dairesi|köprüsü|tarifesi|kuralları|cezaları|hız|kış lastiği|şerit|vinyet|ehliyet|ruhsat|kaynak|yardım merkezi";
const kucuk = t => t.replace(/İ/g, "i").toLowerCase(), izR = Object.fromEntries(SIRA.map(l => { const u = ulke(l), a = UTR.filter((x, i) => kucuk(x) !== kucuk(u[i]) && x !== UEN[i]).map(kucuk); return [l, new RegExp("(?<!\\p{L})(" + SOZ + "|" + a.join("|") + ")(?!\\p{L})", "u")]; }));
const iz = (l, t) => { const s = t.replace(/https?:\/\/\S+/g, "").replace(YER, ""), m = s.match(/[ğĞşŞıİ]/) || kucuk(s).match(izR[l]); return m ? m[0] : ""; };

// Kaynak adı bu dilde mi: kurumun kendi adı ve alan adı her dilde aynıdır; ötekilerin çevirisi listede durur
const alan = a => /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(a), TAM = Object.fromEntries(SIRA.map((l, i) => [l, new Set(Object.values(A.ad).map(x => x[i]))])), HAM = new Set(Object.keys(A.ad).concat(Object.keys(A.es)));
const kaynak = (l, a) => { if (OZEL.has(a) || alan(a) || TAM[l].has(a) || a.startsWith("VeroTrip: ")) return ""; if (HAM.has(a)) return "çevrilmemiş";
  const i = SIRA.indexOf(l), u = ulke(l), b = Object.entries(A.ulkeli).map(([k, v]) => v ? v[i] : k).find(b => a.startsWith(b)); if (!b) return "listede yok"; const y = a.slice(b.length).replace(/^\u00a0?[:：] ?/, "");
  return u.some(x => y === x || y.startsWith(x) && Object.values(A.ek).some(e => y.endsWith(e[i]))) ? "" : "ülke adı bu dilde değil"; };

for (const [k, x] of Object.entries(A.ad).concat(Object.entries(A.ulkeli).filter(q => q[1]), Object.entries(A.ek))) if (x.length !== 11 || x.some(s => !s || !s.trim())) hata.add("kaynak-adi.json: 11 dil yok: " + k); else SIRA.forEach((l, i) => { const z = l === "tr" ? "" : iz(l, x[i]); if (z) hata.add("kaynak-adi.json " + l + ": Türkçe kalmış (" + z + "): " + x[i]); });
for (const l of ["ru", "ar", "zh", "ja"]) for (const [k, x] of Object.entries(A.ad)) if (!/Your Europe \(/.test(k) && new Set(x.slice(1)).size > 3 && !{ru:/[а-яё]/i, ar:/[\u0600-\u06ff]/, zh:/[\u4e00-\u9fff]/, ja:/[\u3040-\u30ff\u4e00-\u9fff]/}[l].test(x[SIRA.indexOf(l)])) hata.add("kaynak-adi.json " + l + ": bu dilin yazısı yok: " + x[SIRA.indexOf(l)]);
// kod olan alanlar (kimlik, pasaport dizisi, plaka, para, adres) yazı değildir
const gez = (l, o, y, f) => { if (Array.isArray(o)) { if (o.length > 1 && typeof o[0] === "string" && /^http/.test(o[1])) return f(o[0], y, 1); o.forEach((x, i) => gez(l, x, y + "." + i, f)); } else if (o && typeof o === "object") Object.entries(o).forEach(([k, x]) => { if (!(y === "" && (k === "p" || k === "kn")) && !["i", "id", "tip", "al", "g", "mu", "mz", "pasD"].includes(k) || k === "al" && typeof x === "object") gez(l, x, y + "." + k, f); }); else if (typeof o === "string") f(o, y, 0); };
let say = 0;
for (const l of SIRA) { gez(l, V[l], "", (s, y, k) => { if (k) { say++; const z = kaynak(l, s); if (z) hata.add("v-" + l + ".json" + y + " kaynak adı " + z + ": " + s); } if (l !== "tr") { const z = iz(l, s); if (z) hata.add("v-" + l + ".json" + y + " Türkçe kalmış (" + z + "): " + s.slice(0, 90)); } });
  // sayfanın çalışırken okuduğu adlar: yakıt, kur, yol çalışması
  const Y = oku("veri/araclar/yol-yakit.json"), C = [...ham("kaynak/yol/calisma-guncelle.py").matchAll(/"[A-Z]{2}": \["([^"]+)", "http/g)].map(m => m[1]); if (C.length < 9) hata.add("calisma-guncelle.py kaynak listesi okunamadı");
  for (const a of [Y.kaynak.ad, Y.kur.kaynak.ad, ...Object.values(Y.ulkeler).filter(u => u.kaynak).map(u => u.kaynak.ad), ...C]) { const z = kaynak(l, V[l].kn[a] || a); if (z) hata.add(l + " yakıt/yol çalışması kaynağı " + z + ": " + a + " (yol.py yeniden koşulmalı)"); } }
if (say < 11 * 400) hata.add("kaynak sayısı beklenenden az, dosyanın biçimi değişmiş olabilir: " + say);

const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => { let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); if (f.startsWith(KOK) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, {"content-type":TUR[f.split(".").pop()] || "application/octet-stream", "cache-control":"no-store"}); fs.createReadStream(f).pipe(a); }).listen(0, () => r(s)); });
(async () => {
  const s = await sunucu(), BASE = "http://localhost:" + s.address().port, b = await karo(await chromium.launch()), SEHIR = oku("veri/yol/ag.json").s;
  const is = DILLER.flatMap(L => [[L, "Rome", "Berlin", "IN"], [L, "Istanbul", "Budapest", "TR"]]);  // üç sayfa yan yana
  await Promise.all([0, 1, 2].map(async () => { while (is.length) { const [L, a, z, pas] = is.shift(), c = await b.newContext({viewport:{width:390, height:844}, locale:L, serviceWorkers:"block"}), p = await c.newPage(), ek = m => hata.add(L + " " + a + "–" + z + ": " + m); p.on("pageerror", e => ek("JS hatası " + e.message)); await p.route(/googletagmanager|google-analytics/, r => r.abort());
    try { await p.goto(BASE + "/" + L + "/road-trip/"); await p.waitForFunction(() => window.vtYol && !document.querySelector("#ym-git").disabled, null, {timeout:20000}); await p.click('[data-cz="0"]', {timeout:1500}).catch(() => {});
      // Görünen yazılar ve etiketler. Dil listesi, işletme/yol adları (bdi), kaza cümlesi (ülkenin dilinde) ve rotanın kendi yer adları dışarıda
      const bak = async (ad, kok) => { if (L === "tr") return; const t = await p.evaluate(kok => { const o = [], k = document.querySelector(kok); k.querySelectorAll("details").forEach(d => d.open = true);
          const w = document.createTreeWalker(k, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (n.data.trim() && !e.closest("script,style,noscript,bdi,select,[lang]:not(html),[hreflang],#y-soz") && e.getClientRects().length) o.push(n.data.trim()); }
          k.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach(e => { if (!e.closest("[lang]:not(html),[hreflang],.leaflet-container")) ["aria-label", "title", "placeholder", "alt"].forEach(x => e.getAttribute(x) && o.push(e.getAttribute(x))); }); return o; }, kok);
        if (!t.length) ek(ad + " boş"); t.forEach(x => { const q = iz(L, x); if (q) ek(ad + " Türkçe kalmış (" + q + "): " + x.slice(0, 90)); }); };
      const kay = async ad => { const k = await p.$$eval("#y-m .y-kay a", l => l.map(x => x.textContent.trim())); if (!k.length) ek(ad + " kaynak listesi yok"); k.forEach(x => { const q = kaynak(L, x.replace(/ \((CC BY 4\.0|Open Government Licence v3\.0|MIT)\)$/, "")); if (q) ek(ad + " kaynak adı " + q + ": " + x); }); };
      await bak("form", "body");
      for (const [alan, k] of [["#ym-a", a], ["#ym-b", z]]) { const x = SEHIR.find(s => s[4] === k)[3], ad = [].concat(x)[SIRA.indexOf(L)] || [].concat(x)[0]; await p.focus(alan); await p.keyboard.type(ad, {delay:5}); await p.keyboard.press("Enter"); }
      await p.selectOption("#ym-pas", pas); await p.click("#ym-git"); await p.waitForSelector("#yd[open]", {timeout:8000}); await bak("ilk ekran", "#yd");
      await bolum(p, "h"); await bak("hazırlık", "#yd"); await kay("hazırlık"); await bolum(p, "m"); await bak("masraf", "#yd"); await kay("masraf");
      await bolum(p, "y"); const n = await p.evaluate(() => vtYol.durum().R.ulke.length); if (n < 3) ek("ülke sayısı az: " + n);
      for (let i = 0; i < n; i++) { await p.waitForTimeout(150); await bak("yol " + (i + 1), "#yd"); await kay("yol " + (i + 1)); if (i < n - 1) { await p.click(".y-btn.go"); await p.waitForTimeout(100); } }
      if (await p.$("#y-tb [data-t=r]") || await bolum(p) || await p.$("#y-tb [data-t=r]")) { await bolum(p, "r"); await p.waitForTimeout(1200); await bak("duraklar", "#yd"); }
      await p.click("#y-acil"); await bak("acil", "#yd"); await kay("acil"); await p.click('[data-r="kal"]'); await p.waitForTimeout(300); await bak("yolda kaldım", "#yd");
    } catch (e) { ek(e.message.split("\n")[0]); } await c.close(); } }));
  await b.close(); s.close(); const h = [...hata]; if (h.length) { console.log("Yoldayız dil testi: " + h.length + " hata"); h.slice(0, 120).forEach(x => console.log("- " + x)); process.exit(1); } console.log("Yoldayız dil testi temiz (" + DILLER.length + " dil, " + say + " kaynak adı)"); process.exit(0);
})();
