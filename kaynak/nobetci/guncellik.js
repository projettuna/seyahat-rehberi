// Güncellik denetimi (22.12.2026, Tuna: "arka planda güncellik hep kontrol edilmeli, bulgu istemiyorum").
// Rehber verisindeki (veri/ulke-rehber/<ISO>.json) her fiyat/ücret/saat kaydını, nöbetçinin o gün okuduğu resmî kaynak
// metniyle karşılaştırır. Token harcamaz; yalnız GitHub Actions'ta çalışır.
// Kullanım: node kaynak/nobetci/guncellik.js [durum-klasörü]      → günlük tarama (rapor; çıkış kodu 0)
//           node kaynak/nobetci/guncellik.js --pr                  → PR testi: kaynak ya da kontrol tarihi olmayan kayıt varsa çıkış 1
// Günlük taramanın bulduğu sınıflar:
//   DEGISTI  : kayıttaki tutarlar önce kaynak metninde vardı, bugünkü okumada yok (kaynak değişmiş olabilir)
//   TARIH    : metinde, kontrol tarihinden sonra gelip geçmiş bir tarih var ("1 Ocak 2027'den itibaren…" gibi; geçiş yapılmalı)
//   SURE     : kontrol tarihi türün son kullanma süresini aştı (fiyat 60 gün, saat 90 gün)
//   CELISKI  : aynı ülkede aynı etiketin yanında farklı tutar geçiyor (aynı bilgi iki yerde farklı olabilir)
//   KAYNAK   : kaynak adresi ya da kontrol tarihi yok
//   ELLE     : kaynak metniyle otomatik eşleşmeyen kayıtlardan kontrolü en eski GUNLUK (varsayılan 30) tanesi; elle okunur,
//              okununca kontrol tarihi yenilenir ve sıra ilerler (bütün liste yaklaşık 25 günde bir döner)
// Durum: <durum>/guncellik/durum.json (kayıt → son eşleştiği gün ve değer özeti), rapor: guncellik-sonuc.md + guncellik-sonuc.json
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const PR = process.argv.includes("--pr"), DURUM = process.argv.slice(2).find(a => !a.startsWith("--")) || "";
const D = path.join(__dirname, "../../veri/ulke-rehber"), BUGUN = process.env.BUGUN ? new Date(process.env.BUGUN + "T12:00:00Z") : new Date();
const SURE = {fiyat: +process.env.SURE_FIYAT || 60, saat: +process.env.SURE_SAAT || 90};
const BIRIM = "€|£|\\$|₺|EUR|GBP|USD|AUD|CAD|NZD|CHF|KM|BAM|Kč|CZK|zł|PLN|Ft|HUF|lei|RON|RSD|MKD|ALL|lek|ISK|DKK|NOK|SEK|kr|TL|TRY|MDL|BGN|leva?|GEL|AZN|EGP|AED|SAR|QAR|JOD|MAD|TND|ZAR|yen|JPY|won|KRW|yuan|CNY|SGD|S\\$|rupi|INR|baht|THB|RM|MYR|IDR|VND|MVR|AU\\$|US\\$|peso|sol";
const PARA = new RegExp("(?:(?:" + BIRIM + ")\\s?(\\d[\\d.,]*\\d|\\d))|(?:(\\d[\\d.,]*\\d|\\d)\\s?(?:" + BIRIM + ")(?![A-Za-zçğıöşü]))", "g");
const SAAT = /\b(?:[01]?\d|2[0-3])[:.][0-5]\d\s?(?:–|-|to|ile|bis|à)\s?(?:[01]?\d|2[0-3])[:.][0-5]\d\b|\b(?:opening hours|open daily|closed on|açılış saat|kapalı)\b/i;
const ALAN = ["metin", "aciklama", "not", "cevap", "deger", "giris", "fiyat", "ucret", "saat"];
const AY = {ocak: 1, şubat: 2, mart: 3, nisan: 4, mayıs: 5, haziran: 6, temmuz: 7, ağustos: 8, eylül: 9, ekim: 10, kasım: 11, aralık: 12};
const ozet = u => (parseInt(crypto.createHash("sha1").update(u).digest("hex").slice(0, 8), 16) >>> 0).toString(36);
const adresler = k => [].concat(k || []).map(x => typeof x === "string" ? x : x && x.url).filter(u => u && /^https?:/.test(u)).map(u => u.split("#")[0]);
const duz = s => s.replace(/[\s\u00a0\u202f.,'’]/g, "");   // 1.170 / 1,170 / 1 170 → 1170 ; 5,90 / 5.90 → 590
const tutarlar = s => { const o = []; let m; PARA.lastIndex = 0; while ((m = PARA.exec(s))) o.push(m[1] || m[2]); return [...new Set(o)]; };
const tarihler = s => { const o = []; let m;
  const a = /(\d{1,2})\s(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)\s(20\d\d)/g; while ((m = a.exec(s))) o.push(new Date(Date.UTC(+m[3], AY[m[2].toLowerCase()] - 1, +m[1])));
  const b = /\b(\d{1,2})\.(\d{1,2})\.(20\d\d)\b/g; while ((m = b.exec(s))) if (+m[2] <= 12) o.push(new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])));
  return o.filter(d => !isNaN(d)); };

const kayitlar = [];
function gez(o, yol, iso, kay, kon) {
  if (Array.isArray(o)) return o.forEach((x, i) => gez(x, yol + "[" + (x && x.id ? x.id : i) + "]", iso, kay, kon));
  if (!o || typeof o !== "object") return;
  const sirali = Array.isArray(o.kaynak) && o.kaynak.length && o.kaynak.every(Number.isInteger);   // üst listedeki sıra numaraları (havalimanı aracı)
  const k = sirali ? o.kaynak.map(i => [].concat(kay || [])[i]) : o.kaynak !== undefined ? o.kaynak : o.kaynaklar !== undefined ? o.kaynaklar : kay, t = o.kontrol || kon;
  for (const a of ALAN) {
    const v = o[a], nesne = v && typeof v === "object" && !Array.isArray(v);
    const tr = nesne ? (v.tr || v.en || "") : typeof v === "string" ? v : "", en = nesne ? (v.en || "") : "";
    if (!tr) continue; const para = tutarlar(tr).length > 0; if (!para && !SAAT.test(tr) && !SAAT.test(en)) continue;
    const ka = o[a + "_kaynak"] !== undefined ? o[a + "_kaynak"] : k;
    kayitlar.push({iso, yol: yol + "." + a, tur: para ? "fiyat" : "saat", tr, tutar: tutarlar(tr), url: adresler(ka), kontrol: t || ""});
  }
  for (const [kk, v] of Object.entries(o)) if (v && typeof v === "object" && !["kaynak", "kaynaklar", "ad", ...ALAN.slice(0, 6)].includes(kk) && !kk.endsWith("_kaynak"))
    gez(v, yol + "." + kk, iso, o[kk + "_kaynak"] || o[kk.replace(/lar$|ler$/, "") + "_kaynak"] || k, t);
}
for (const f of fs.readdirSync(D).filter(f => /^[A-Z]{2}\.json$/.test(f))) gez(JSON.parse(fs.readFileSync(path.join(D, f), "utf8")), f.slice(0, 2), f.slice(0, 2));
// Araç sayfaları (havalimanı ulaşımı, vinyet): aynı kural; kimlik "ARAC"
const DA = path.join(__dirname, "../../veri/araclar");
for (const f of ["havalimani-ulasim.json", "vinyet.json"]) if (fs.existsSync(path.join(DA, f))) gez(JSON.parse(fs.readFileSync(path.join(DA, f), "utf8")), f.replace(".json", ""), "ARAC");
// Gezi kartlarındaki bilet ve kapalı gün bilgisi (veri/ziyaret.json): bugün geçerli fiyat "fiyat", kapalı günler "saat" kaydı sayılır
const ZF = path.join(__dirname, "../../veri/ziyaret.json");
if (fs.existsSync(ZF)) for (const [k, y] of Object.entries(JSON.parse(fs.readFileSync(ZF, "utf8")).y)) {
  const gunu = BUGUN.toISOString().slice(0, 10), f = (y.f || []).find(x => !x[0] || x[0] >= gunu), iso = k.slice(0, 2), ad = k.slice(3), kontrol = y.t || "";
  if (f) { const tr = [f[1], y.ea].filter(Boolean).join(" / "); kayitlar.push({iso, yol: "ziyaret[" + ad + "].f", tur: "fiyat", tr, tutar: tutarlar(tr), url: adresler(y.fu || y.u), kontrol}); }
  if (y.g || y.k || y.rez || y.rd) kayitlar.push({iso, yol: "ziyaret[" + ad + "].kapali", tur: "saat", tr: "kapalı günler ve rezervasyon: " + JSON.stringify({k: y.k, g: y.g, rez: y.rez, rd: y.rd}), tutar: [], url: adresler(y.u), kontrol});
}
// Vize tablosu (veri/rotalar/<hedef>.json): hedefin resmî kaynak adresleri, son_kontrol ve tarihli kurallar
const DR = path.join(__dirname, "../../veri/rotalar"), rotalar = fs.existsSync(DR) ? fs.readdirSync(DR).filter(f => /^[A-Z]{2}\.json$/.test(f)).map(f => JSON.parse(fs.readFileSync(path.join(DR, f), "utf8"))) : [];
// Pasaport sayfaları vize kaynağının yanında hedefin kendi kontrol tarihini gösterir: veri/pasaport/index.json "kontrol" haritası
// (kaynak anahtarı → veri/rotalar/<anahtar>.json son_kontrol). --vize-kontrol-yaz haritayı yeniler; yayın paketi kurulurken her seferinde çalışır (yayin.yml), böylece eskimez.
const PIX = path.join(__dirname, "../../veri/pasaport/index.json"), pixHam = fs.existsSync(PIX) ? fs.readFileSync(PIX, "utf8") : "", pix = pixHam ? JSON.parse(pixHam) : null, PIXSON = pixHam.endsWith("\n");
const vizeKontrol = () => { const o = {}; for (const k of Object.keys((pix && pix.kaynaklar) || {}).sort()) { const f = path.join(DR, k + ".json"); if (fs.existsSync(f)) { const t = JSON.parse(fs.readFileSync(f, "utf8")).son_kontrol; if (t) o[k] = t; } } return o; };
if (process.argv.includes("--vize-kontrol-yaz")) { pix.kontrol = vizeKontrol(); fs.writeFileSync(PIX, JSON.stringify(pix, null, 1) + (PIXSON ? "\n" : "")); console.log("kontrol haritası:", Object.keys(pix.kontrol).length, "hedef"); process.exit(0); }
if (process.argv.includes("--vize-adresler")) { console.log([...new Set(rotalar.flatMap(r => adresler(r.kaynaklar)))].join(" ")); process.exit(0); }

const elle = [], bulgu = [], say = {kayit: kayitlar.length, izlenen: 0, izlenemeyen: 0, okunamayan: 0};
const ekle = (r, sinif, not) => bulgu.push({iso: r.iso, yol: r.yol, sinif, not, metin: r.tr.replace(/\s+/g, " ").slice(0, 120), kaynak: r.url[0] || ""});
for (const r of kayitlar) {
  if (!r.url.length) ekle(r, "KAYNAK", "kaynak adresi yok");
  else if (!/^20\d\d-\d\d-\d\d$/.test(r.kontrol) || isNaN(Date.parse(r.kontrol))) ekle(r, "KAYNAK", "kontrol tarihi yok ya da biçimi bozuk");
  else if (Date.parse(r.kontrol) > BUGUN.getTime() + 864e5) ekle(r, "KAYNAK", "kontrol tarihi gelecekte (" + r.kontrol + ")");
}
const vize = (r, sinif, not, p) => bulgu.push({iso: r.hedef, yol: "vize" + (p ? "." + p : ""), sinif, not, metin: p ? JSON.stringify((r.pasaportlar || {})[p]).slice(0, 120) : "", kaynak: adresler(r.kaynaklar)[0] || ""});
for (const r of rotalar) {
  if (!adresler(r.kaynaklar).length) vize(r, "KAYNAK", "vize hedefinin resmî kaynak adresi yok");
  else if (!/^20\d\d-\d\d-\d\d$/.test(r.son_kontrol || "")) vize(r, "KAYNAK", "vize hedefinde son_kontrol yok ya da biçimi bozuk");
}
if (PR) {
  const k = bulgu.filter(b => b.sinif === "KAYNAK");
  console.log(`Güncellik (PR): ${say.kayit} fiyat/saat kaydı ve ${rotalar.length} vize hedefi; kaynağı ya da kontrol tarihi eksik ${k.length}.`);
  k.slice(0, 50).forEach(b => console.log(`✗ ${b.iso} ${b.yol}: ${b.not} — ${b.metin}`));
  if (k.length) console.log("Her fiyat, ücret ve saat kaydında resmî kaynak adresi (kaynak.url) ve okunduğu gün (kontrol: YYYY-AA-GG) zorunludur.");
  process.exit(k.length ? 1 : 0);
}

// Günlük tarama
const dp = DURUM && path.join(DURUM, "guncellik/durum.json"), durum = dp && fs.existsSync(dp) ? JSON.parse(fs.readFileSync(dp, "utf8")) : {};
const oku = f => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return {}; } };
const iz = DURUM ? [[oku(path.join(DURUM, "parmakizi.json")), path.join(DURUM, "metin")], [oku(path.join(DURUM, "okuma/parmakizi.json")), path.join(DURUM, "okuma/metin")]] : [];
const metinBul = (iso, u) => { let en = null;   // iki okuma klasöründen en yeni ve okunmuş olanı
  for (const [p, kl] of iz) for (const id of ["r-" + iso + "-" + ozet(u), "x-" + ozet(u)]) { const e = p[id], f = path.join(kl, id + ".txt");
    if (e && fs.existsSync(f)) { const z = e.son_okuma || e.tarih || ""; if (!en || z > en.z) en = {z, ok: (e.durum || "okundu") === "okundu", f}; } }
  return en; };
const gun = BUGUN.toISOString().slice(0, 10), yeni = {}, etiket = {};
for (const r of kayitlar) {
  const anahtar = r.iso + " " + r.yol, d = durum[anahtar], oz = ozet(r.tr);
  const yas = r.kontrol ? Math.floor((BUGUN - Date.parse(r.kontrol)) / 864e5) : null;
  if (yas !== null && yas > SURE[r.tur]) ekle(r, "SURE", `${yas} gün önce kontrol edildi (${r.kontrol}); ${r.tur} için sınır ${SURE[r.tur]} gün`);
  const gecen = tarihler(r.tr).filter(t => t <= BUGUN && r.kontrol && t > new Date(r.kontrol + "T23:59:59Z"));
  if (gecen.length) ekle(r, "TARIH", "metindeki tarih geçti: " + gecen.map(t => t.toISOString().slice(0, 10)).join(", ") + " (eski değeri çıkar, yenisini kaynaktan teyit et)");
  let es = null;
  if (r.tutar.length && r.url.length) {
    const m = r.url.map(u => metinBul(r.iso, u)).filter(Boolean);
    if (!m.length || !m.some(x => x.ok)) say.okunamayan++;
    else { const t = duz(m.filter(x => x.ok).map(x => fs.readFileSync(x.f, "utf8")).join("\n")); es = r.tutar.every(x => t.includes(duz(x))); }
  }
  if (es === true) { say.izlenen++; yeni[anahtar] = {oz, eslesti: gun}; }
  else {
    if (es === false && d && d.oz === oz && d.eslesti) { ekle(r, "DEGISTI", `tutarlar ${d.eslesti} günü kaynakta vardı, bugünkü okumada yok`); yeni[anahtar] = d; }
    else { say.izlenemeyen++; elle.push(r); if (d && d.oz === oz) yeni[anahtar] = d; }
  }
  // çelişki: tutarın hemen önündeki iki kelime etiket sayılır
  if (r.tur === "fiyat") { let m; const re = new RegExp("((?:[A-Za-zÇĞİÖŞÜçğıöşü0-9’'-]{3,}\\s){2})(?:yaklaşık\\s)?(\\d[\\d.,]*\\d|\\d)\\s?(" + BIRIM + ")(?![A-Za-zçğıöşü])", "g");
    while ((m = re.exec(r.tr))) { const e = r.iso + "|" + m[1].trim().toLowerCase() + "|" + m[3]; (etiket[e] = etiket[e] || new Map()).set(m[2], r); } }
}
// Vize: süre (30 gün), tarihli kuralın bitişi, resmî kaynak sayfasının son kontrolden sonra değişmesi
const SV = +process.env.SURE_VIZE || 30, vp = DURUM ? oku(path.join(DURUM, "guncellik/vize/parmakizi.json")) : {}, vd = durum["#vize"] || {}, vy = {};
say.vize = rotalar.length; say.vizeKaynak = 0; say.vizeOkunan = 0;
for (const r of rotalar) {
  if (!/^20\d\d-\d\d-\d\d$/.test(r.son_kontrol || "")) continue;
  const yas = Math.floor((BUGUN - Date.parse(r.son_kontrol)) / 864e5);
  if (yas > SV) vize(r, "SURE", `vize tablosu ${yas} gün önce kontrol edildi (${r.son_kontrol}); sınır ${SV} gün`);
  for (const [p, v] of Object.entries(r.pasaportlar || {})) { if (!v || !v.gecerli_bitis) continue;
    const kalan = Math.ceil((Date.parse(v.gecerli_bitis + "T23:59:59Z") - BUGUN) / 864e5);
    if (kalan < 0) vize(r, "TARIH", `tarihli kural ${v.gecerli_bitis} günü bitti; hücre hâlâ "${v.durum}". Uzatma var mı resmî kaynaktan bak, yoksa hücreyi güncelle`, p);
    else if (kalan <= 10) vize(r, "TARIH", `tarihli kural ${kalan} gün sonra bitiyor (${v.gecerli_bitis}); uzatma ya da yeni kuralı resmî kaynaktan teyit et`, p); }
  for (const u of adresler(r.kaynaklar)) { const id = "x-" + ozet(u), e = vp[id]; say.vizeKaynak++;
    if (!e || (e.durum || "okundu") !== "okundu" || !e.hash) continue; say.vizeOkunan++;
    const o = vd[id], deg = (e.tarih || "").slice(0, 10);
    if (!o || o.hash === e.hash || r.son_kontrol >= deg) { vy[id] = {hash: !o || r.son_kontrol >= deg ? e.hash : o.hash}; continue; }
    vy[id] = o; vize(r, "DEGISTI", `resmî vize sayfası ${deg} günü değişti, tablo en son ${r.son_kontrol} günü kontrol edildi: ${u}`); }
}
yeni["#vize"] = vy;
for (const [e, m] of Object.entries(etiket)) if (m.size > 1) { const r = [...m.values()]; ekle(r[0], "CELISKI", `"${e.split("|")[1]}" yanında farklı tutarlar: ${[...m.keys()].join(" / ")} ${e.split("|")[2]}; öteki kayıt ${r[1].yol}`); }

elle.sort((a, b) => (a.kontrol || "").localeCompare(b.kontrol || "") || (a.iso + a.yol).localeCompare(b.iso + b.yol));
for (const r of elle.slice(0, +process.env.GUNLUK || 30)) ekle(r, "ELLE", "otomatik eşleşmiyor; son kontrol " + (r.kontrol || "yok"));
const sinif = s => bulgu.filter(b => b.sinif === s).length;
const oz = `Güncellik ${gun}: ${say.kayit} fiyat/saat kaydı; kaynakla bugün eşleşen ${say.izlenen}, otomatik eşleşmeyen ${say.izlenemeyen} (kaynağı okunamayan ${say.okunamayan}); ${say.vize} vize hedefi, ${say.vizeKaynak} resmî vize sayfasından ${say.vizeOkunan} okundu. Bakılacak: kaynak değişti ${sinif("DEGISTI")}, tarihi geçti ${sinif("TARIH")}, süresi doldu ${sinif("SURE")}, olası çelişki ${sinif("CELISKI")}, kaynak/tarih eksik ${sinif("KAYNAK")}, elle sırası ${sinif("ELLE")}.`;
const SIRA = ["DEGISTI", "TARIH", "KAYNAK", "SURE", "ELLE", "CELISKI"]; bulgu.sort((a, b) => SIRA.indexOf(a.sinif) - SIRA.indexOf(b.sinif) || a.iso.localeCompare(b.iso));
let md = "### " + oz + "\n\nHer satır resmî kaynaktan yeniden okunur; değer ve `kontrol` tarihi güncellenir. Teyit edilemeyen tutar kesin bilgi gibi bırakılmaz. Liste her gün yeniden üretilir.\n\n";
md += bulgu.length ? "| Sınıf | Ülke | Kayıt | Neden | Metin | Kaynak |\n|---|---|---|---|---|---|\n" + bulgu.slice(0, 250).map(b => "| " + [b.sinif, b.iso, b.yol, b.not, b.metin, b.kaynak].map(x => String(x).replace(/\|/g, "/")).join(" | ") + " |").join("\n") + (bulgu.length > 250 ? `\n\n…ve ${bulgu.length - 250} kayıt daha (guncellik-sonuc.json).` : "") : "Bakılacak kayıt yok.";
fs.writeFileSync("guncellik-sonuc.md", md + "\n"); fs.writeFileSync("guncellik-sonuc.json", JSON.stringify({tarih: gun, say, bulgu}, null, 1));
if (dp) { fs.mkdirSync(path.dirname(dp), {recursive: true}); fs.writeFileSync(dp, JSON.stringify(yeni)); }
console.log(oz);
