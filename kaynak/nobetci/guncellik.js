// Güncellik denetimi (22.12.2026, Tuna: "arka planda güncellik hep kontrol edilmeli, bulgu istemiyorum"; 23.12.2026 genişletildi).
// Rehber verisindeki her fiyat/ücret/saat kaydını kaynağın son okunan metniyle, vize tablosunu resmî vize sayfalarındaki
// değişikliklerle karşılaştırır. Token harcamaz; yalnız GitHub Actions'ta çalışır. Claude yalnız listelenen satırlara bakar.
// Kullanım: node kaynak/nobetci/guncellik.js [durum-klasörü]        → günlük tarama (rapor; çıkış kodu 0)
//           node kaynak/nobetci/guncellik.js --pr                    → PR testi: kaynak ya da kontrol tarihi olmayan kayıt varsa çıkış 1
//           node kaynak/nobetci/guncellik.js --okunacak <durum>      → bugün okunacak fiyat/saat kaynakları (boşlukla)
//           node kaynak/nobetci/guncellik.js --vize-adresler [durum] → vize sayfaları (her gün) ve başvuru sayfaları (haftada bir)
// Kaydın durumu (eslesme.js): eslesti, zayif (yalın küçük sayı; geçtiği satırlar izlenir), sozel (sayı yok; gün/olgu satırları izlenir),
//   eksik (kaynak okundu ama tutar ya da saat içinde yok), okunamadi (kaynak otomatik okunamıyor). Son ikisi elle bakılır ve raporda ayrı sayılır.
// Günlük taramanın bulduğu sınıflar:
//   DEGISTI  : daha önce kaynakta bulunan tutar/saat artık yok, izlenen satırlar değişmiş ya da vize sayfasında ilgili satır değişmiş
//   TARIH    : metinde ya da vize kuralında tarih geçti / 10 gün içinde geçecek; geçiş tarifesinin, elle okunan yakıt fiyatının ya da kurun süresi bitti
//   SURE     : elle bakılan kayıt 45, kaynağıyla otomatik izlenen kayıt 180, genel bilgi (acil numara, priz…) 180 günü aştı
//   CELISKI  : aynı bilgi iki yerde farklı (yeni görülen; vize hücresinde her zaman)
//   KAYNAK   : kaynak adresi ya da kontrol tarihi yok
//   ELLE     : eksik ve okunamadi kayıtlar; son kontrolü en eski olanlar, günde en az 30, hepsi 30 günde bir döner
// Durum: <durum>/guncellik/durum.json, rapor: guncellik-sonuc.md + guncellik-sonuc.json (elle bakılacakların tam listesi içinde)
const fs = require("fs"), path = require("path"), crypto = require("crypto"), E = require("./eslesme.js");
const ARG = process.argv.slice(2), VAR = a => ARG.includes(a), PR = VAR("--pr"), DURUM = ARG.find(a => !a.startsWith("--")) || "";
const D = path.join(__dirname, "../../veri/ulke-rehber"), BUGUN = process.env.BUGUN ? new Date(process.env.BUGUN + "T12:00:00Z") : new Date();
const SURE = {elle: +process.env.SURE_ELLE || 45, oto: +process.env.SURE_OTO || 180, genel: +process.env.SURE_GENEL || 180, vize: +process.env.SURE_VIZE || 30, basvuru: 90};
const OKUMA_OMRU = 14;   // kaynağın son başarılı okuması bundan eskiyse "okunamadı" sayılır
const SAAT = /\b(?:[01]?\d|2[0-3])[:.][0-5]\d\s?(?:–|-|to|ile|bis|à)\s?(?:[01]?\d|2[0-3])[:.][0-5]\d\b|\b(?:opening hours|open daily|closed on|açılış saat|kapalı)\b/i;
const ALAN = ["metin", "aciklama", "not", "cevap", "deger", "giris", "fiyat", "ucret", "saat", "ceza"];
const ozet = u => (parseInt(crypto.createHash("sha1").update(u).digest("hex").slice(0, 8), 16) >>> 0).toString(36);
const adresler = k => [].concat(k || []).map(x => typeof x === "string" ? x : x && x.url).filter(u => u && /^https?:/.test(u)).map(u => u.split("#")[0]);
const {tutarlar, tarihler} = E, gunFark = t => Math.floor((BUGUN - Date.parse(t)) / 864e5), TARIHLI = /^20\d\d-\d\d-\d\d$/;

const ETIKET = new RegExp("((?:[A-Za-zÇĞİÖŞÜçğıöşü0-9’'-]{3,}\\s){2})(?:yaklaşık\\s)?(\\d[\\d.,]*\\d|\\d)\\s?(" + E.BIRIM + ")(?![A-Za-zçğıöşü])", "g");
const kayitlar = [], genel = [];
function gez(o, yol, iso, kay, kon) {
  if (Array.isArray(o)) return o.forEach((x, i) => gez(x, yol + "[" + (x && x.id ? x.id : i) + "]", iso, kay, kon));
  if (!o || typeof o !== "object") return;
  const sirali = Array.isArray(o.kaynak) && o.kaynak.length && o.kaynak.every(Number.isInteger);   // üst listedeki sıra numaraları (havalimanı aracı)
  const k = sirali ? o.kaynak.map(i => [].concat(kay || [])[i]) : o.kaynak !== undefined ? o.kaynak : o.kaynaklar !== undefined ? o.kaynaklar : kay, t = o.kontrol || kon;
  // Kendi kaynağı ve kontrol günü olan kural cümlesi (yol-belge.json: ruhsat, sigorta, ehliyet, vekâlet…) ve kaynaklı telefon numarası (yol yardım)
  if (typeof o.tr === "string" && o.kaynak !== undefined) kayitlar.push({iso, yol, tur: "kural", tr: o.tr, tutar: tutarlar(o.tr), url: adresler(k), kontrol: t || ""});
  if (typeof o.no === "string" && o.kaynak !== undefined && /^[+\d][\d ()-]{2,}$/.test(o.no)) kayitlar.push({iso, yol: yol + "[" + o.no + "]", tur: "numara", tr: o.no, tutar: [], url: adresler(k), kontrol: t || ""});
  for (const a of ALAN) {
    const v = o[a], nesne = v && typeof v === "object" && !Array.isArray(v);
    const tr = nesne ? (v.tr || v.en || "") : typeof v === "string" ? v : "", en = nesne ? (v.en || "") : "";
    if (!tr) continue; const para = tutarlar(tr).length > 0; if (!para && !SAAT.test(tr) && !SAAT.test(en)) { if (o.kontrol) genel.push({iso, yol: yol + "." + a, tr, url: adresler(k), kontrol: o.kontrol}); continue; }
    const ka = o[a + "_kaynak"] !== undefined ? o[a + "_kaynak"] : k;
    kayitlar.push({iso, yol: yol + "." + a, tur: para ? "fiyat" : "saat", tr, tutar: tutarlar(tr), url: adresler(ka), kontrol: t || ""});
  }
  for (const [kk, v] of Object.entries(o)) if (v && typeof v === "object" && !["kaynak", "kaynaklar", "ad", ...ALAN.slice(0, 6)].includes(kk) && !kk.endsWith("_kaynak"))
    gez(v, yol + "." + kk, iso, o[kk + "_kaynak"] || o[kk.replace(/lar$|ler$/, "") + "_kaynak"] || k, t);
}
for (const f of fs.readdirSync(D).filter(f => /^[A-Z]{2}\.json$/.test(f))) gez(JSON.parse(fs.readFileSync(path.join(D, f), "utf8")), f.slice(0, 2), f.slice(0, 2));
// Araç sayfaları (havalimanı ulaşımı, vinyet): aynı kural; kimlik "ARAC"
const DA = path.join(__dirname, "../../veri/araclar");
for (const f of ["havalimani-ulasim.json", "vinyet.json", "yol-belge.json"]) if (fs.existsSync(path.join(DA, f))) gez(JSON.parse(fs.readFileSync(path.join(DA, f), "utf8")), f.replace(".json", ""), "ARAC");
// Yoldayız ülke kuralları (veri/yol/<ISO>.json): hız, ücret, malzeme, alkol, ceza; kimlik "YOL-<ISO>"
const DY = path.join(__dirname, "../../veri/yol");
if (fs.existsSync(DY)) for (const f of fs.readdirSync(DY).filter(f => /^[A-Z]{2}\.json$/.test(f))) gez(JSON.parse(fs.readFileSync(path.join(DY, f), "utf8")), "yol/" + f.slice(0, 2), "YOL-" + f.slice(0, 2));
// Köprü, tünel ve gişe tutarları metin değil sayıdır (gecis[].arac). Süresi (bit) biten ya da 10 gün içinde bitecek, devamı girilmemiş tarife TARIH olur.
const tarife = [], gunIso = n => new Date(BUGUN.getTime() + n * 864e5).toISOString().slice(0, 10), kok = g => String(g.id).replace(/-20\d\d$/, "");
if (fs.existsSync(DY)) for (const f of fs.readdirSync(DY).filter(f => /^[A-Z]{2}\.json$/.test(f))) { const iso = f.slice(0, 2), L = JSON.parse(fs.readFileSync(path.join(DY, f), "utf8")).gecis || [];
  for (const g of L) { const tr = [g.arac.araba, g.arac.moto].filter(x => x).map(x => String(x).replace(".", ",") + " " + g.birim).join(" / "), r = {iso: "YOL-" + iso, yol: `yol/${iso}.gecis[${g.id}].arac`, tur: "fiyat", tr, tutar: tutarlar(tr), url: adresler(g.kaynak), kontrol: g.kontrol || ""};
    const devam = g.bit && L.some(x => x !== g && kok(x) === kok(g) && (x.bas || "") > g.bit); if (g.bit && g.bit < gunIso(0) && devam) continue;
    if (tr) kayitlar.push(r); if (g.bit && g.bit <= gunIso(10) && !devam) tarife.push([r, `geçiş tarifesi ${g.bit} günü ${g.bit < gunIso(0) ? "bitti, sayfada tutar görünmüyor" : "bitiyor"}; yeni tarifeyi resmî kaynaktan gir`]); } }
// Yakıt: AB, GB, TR ve IS fiyatını yayın kendisi yeniler (yakit-guncelle.py); öbürleri (Sırbistan: her cuma yeni tavan fiyat) ve elle girilen kur elle okunur
const YF = path.join(DA, "yol-yakit.json");
if (fs.existsSync(YF)) { const j = JSON.parse(fs.readFileSync(YF, "utf8"));
  for (const [iso, y] of Object.entries(j.ulkeler)) if (y.gecerli_bitis && !["GB", "TR", "IS"].includes(iso)) { const r = {iso: "ARAC", yol: "yol-yakit." + iso, tur: "fiyat", tr: `${y.benzin95} / ${y.dizel} ${y.birim}`, tutar: [], url: adresler(y.kaynak), kontrol: y.kontrol || ""};
    if (y.gecerli_bitis < gunIso(0)) tarife.push([r, `yakıt fiyatının süresi ${y.gecerli_bitis} günü bitti, sayfada görünmüyor; yeni duyuruyu oku`]); }
  for (const [b, x] of Object.entries((j.kur || {}).elle || {})) if (gunFark(x.tarih) > 45) tarife.push([{iso: "ARAC", yol: "yol-yakit.kur." + b, tr: String(x.r), url: adresler(x.kaynak), kontrol: x.tarih}, `elle girilen kur ${gunFark(x.tarih)} günlük; 60 günde sayfadan düşer`]); }
// Yol durakları (OpenStreetMap, Overture, EPDK ve DE/FR/NL resmî şarj listeleri, en eskisi sayılır): ayda bir kendiliğinden yeniden üretilir (.github/workflows/yol-durak.yml); 45 günü geçen harita günü uyarı verir
const DL = path.join(__dirname, "../../veri/yol/durak/liste.json");
if (fs.existsSync(DL)) { const dl = JSON.parse(fs.readFileSync(DL, "utf8")), t = [dl.t, dl.ot, dl.et, dl.rt].filter(Boolean).sort()[0]; if (gunFark(t) > 45) tarife.push([{iso: "ARAC", yol: "yol-durak", tr: t, url: ["https://www.openstreetmap.org/copyright"], kontrol: t}, `yol durakları haritası ${gunFark(t)} günlük; "Yoldayız durak listesi" iş akışı neden yenilemedi, bak`]); }
// Vinyet fiyat tablosu metin değil dizi: [gün, fiyat]
const VF = path.join(DA, "vinyet.json");
if (fs.existsSync(VF)) { const j = JSON.parse(fs.readFileSync(VF, "utf8")); for (const u of j.ulkeler || []) for (const [g, f] of u.urun || []) { const tr = `${String(f).replace(".", ",")} ${u.birim}`; if (tutarlar(tr).length) kayitlar.push({iso: "ARAC", yol: `vinyet.${u.iso}.urun[${g}]`, tur: "fiyat", tr, tutar: tutarlar(tr), url: adresler(u.kaynak || u.kaynaklar || u.resmi || u.url), kontrol: u.kontrol || j.kontrol || ""}); } }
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

// Vize ve başvuru sayfaları: {iso, tur, url, kontrol}. Schengen ortak listesi de bir hedeftir; başvuru adresleri veri/basvuru-yolu.json'dan
const SF = path.join(DR, "schengen.json"), sch = fs.existsSync(SF) ? JSON.parse(fs.readFileSync(SF, "utf8")) : null;
const BF = path.join(__dirname, "../../veri/basvuru-yolu.json"), bas = fs.existsSync(BF) ? JSON.parse(fs.readFileSync(BF, "utf8")) : null;
const httpler = o => typeof o === "string" ? (/^https?:\/\//.test(o) ? [o.split("#")[0]] : []) : o && typeof o === "object" ? Object.values(o).flatMap(httpler) : [];
const vizeSayfa = rotalar.flatMap(r => adresler(r.kaynaklar).map(url => ({iso: r.hedef, tur: "vize", url, kontrol: r.son_kontrol})));
if (sch) for (const url of new Set(httpler(sch))) vizeSayfa.push({iso: "SCHENGEN", tur: "vize", url, kontrol: sch.son_kontrol});
const basSayfa = bas ? [...new Set(httpler({a: bas.sch_kaynak, b: bas.kolay}))].map(url => ({iso: "SCHENGEN", tur: "basvuru", url, kontrol: bas.son_kontrol}))
  .concat(Object.entries(bas.ulkeler).flatMap(([iso, u]) => [...new Set(httpler(u))].map(url => ({iso, tur: "basvuru", url, kontrol: u.kontrol || bas.son_kontrol})))) : [];

const oku = f => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return {}; } };
const yasGun = z => z ? (BUGUN - Date.parse(z)) / 864e5 : Infinity;
if (VAR("--vize-adresler")) {   // başvuru sayfası son okumadan 6,5 gün geçince yeniden okunur
  const vp = DURUM ? oku(path.join(DURUM, "guncellik/vize/parmakizi.json")) : {}, v = new Set(vizeSayfa.map(x => x.url));
  const b = basSayfa.map(x => x.url).filter(u => { const e = vp["x-" + ozet(u)] || {}; return Math.min(yasGun(e.son_okuma), yasGun(e.son_deneme)) > 6.5; });
  console.log([...new Set([...v, ...b])].join(" ")); process.exit(0);
}

// Kaynak metinleri: nöbetçinin günlük okuması (saatler maskeli) ve saatleri saklayan "okuma" klasörü. Kimliğin sonundaki özet adresi belirler.
const metinler = new Map(), denendi = new Map();
if (DURUM) for (const [p, kl] of [["parmakizi.json", "metin"], ["okuma/parmakizi.json", "okuma/metin"]]) for (const [id, e] of Object.entries(oku(path.join(DURUM, p)))) {
  const h = id.split("-").pop(), f = path.join(DURUM, kl, id + ".txt"), okuma = kl !== "metin", d = denendi.get(h) || {};
  const z = [e.son_okuma, e.son_deneme, d.z].filter(Boolean).sort().pop() || ""; if (okuma) d.z = z;
  if (e.neden && (!d.neden || e.son_deneme > d.nz)) { d.neden = e.neden; d.nz = e.son_deneme || ""; } denendi.set(h, d);
  if (e.son_okuma && e.hash && fs.existsSync(f)) (metinler.get(h) || metinler.set(h, []).get(h)).push({z: e.son_okuma, f, okuma});
}
if (VAR("--okunacak")) {   // iki buçuk günde bir okunur (yeniden deneme de); 1 ve 2 Ocak'ta hepsi her gün, yılbaşı zamları için
  const sinir = BUGUN.getUTCMonth() === 0 && BUGUN.getUTCDate() <= 2 ? 0.5 : 2.5, gor = new Map();
  for (const u of new Set(kayitlar.flatMap(r => r.url))) { const y = yasGun((denendi.get(ozet(u)) || {}).z); if (y > sinir) gor.set(u, y); }
  console.log([...gor].sort((a, b) => b[1] - a[1]).map(x => x[0]).join(" ")); process.exit(0);
}
const dizinler = new Map(), dizinAl = f => { if (!dizinler.has(f)) { const t = fs.readFileSync(f, "utf8"); dizinler.set(f, t.length < 200 || t.startsWith("ikili dosya") ? null : E.dizin(t)); } return dizinler.get(f); };
const kaynakDizin = r => r.url.flatMap(u => { const l = (metinler.get(ozet(u)) || []).filter(x => yasGun(x.z) <= OKUMA_OMRU).sort((a, b) => b.z.localeCompare(a.z)).map(x => ({...x, d: dizinAl(x.f)})).filter(x => x.d);
  // nöbetçinin günlük metni süzülmüştür (ücret maddesi, saat satırı düşebilir): tam okuma dört günden yeniyse her zaman birlikte aranır
  if (!l.length) return []; const acik = l.find(x => !x.d.maskeli), tam = l.find(x => x.okuma && yasGun(x.z) <= 4); return [...new Set([l[0], acik, tam].filter(Boolean).map(x => x.d))]; });

const bulgu = [], say = {kayit: kayitlar.length, eslesti: 0, zayif: 0, sozel: 0, eksik: 0, okunamadi: 0, genel: genel.length};
const ekle = (r, sinif, not, ek) => bulgu.push({iso: r.iso, yol: r.yol, sinif, not, metin: (r.tr || "").replace(/\s+/g, " ").slice(0, 120), kaynak: r.url[0] || "", ...ek});
const tarihSor = (r, kontrol) => !TARIHLI.test(kontrol || "") || isNaN(Date.parse(kontrol)) ? "kontrol tarihi yok ya da biçimi bozuk" : Date.parse(kontrol) > BUGUN.getTime() + 864e5 ? "kontrol tarihi gelecekte (" + kontrol + ")" : "";
for (const r of kayitlar) { const t = tarihSor(r, r.kontrol); if (!r.url.length) ekle(r, "KAYNAK", "kaynak adresi yok"); else if (t) ekle(r, "KAYNAK", t); }
const vize = (r, sinif, not, ek) => bulgu.push({iso: r.hedef, yol: "vize", sinif, not, metin: "", kaynak: adresler(r.kaynaklar)[0] || "", ...ek});
for (const r of rotalar) { const t = tarihSor(r, r.son_kontrol); if (!adresler(r.kaynaklar).length) vize(r, "KAYNAK", "vize hedefinin resmî kaynak adresi yok"); else if (t) vize(r, "KAYNAK", t); }
if (PR) {
  const k = bulgu.filter(b => b.sinif === "KAYNAK");
  console.log(`Güncellik (PR): ${say.kayit} fiyat/saat kaydı ve ${rotalar.length} vize hedefi; kaynağı ya da kontrol tarihi eksik ${k.length}.`);
  k.slice(0, 50).forEach(b => console.log(`✗ ${b.iso} ${b.yol}: ${b.not} — ${b.metin}`));
  if (k.length) console.log("Her fiyat, ücret ve saat kaydında resmî kaynak adresi (kaynak.url) ve okunduğu gün (kontrol: YYYY-AA-GG) zorunludur.");
  process.exit(k.length ? 1 : 0);
}

// ——— Günlük tarama ———
const dp = DURUM && path.join(DURUM, "guncellik/durum.json"), durum = dp ? oku(dp) : {}, gun = BUGUN.toISOString().slice(0, 10), yeni = {}, etiket = {}, elle = [];
for (const [r, not] of tarife) ekle(r, "TARIH", not);
const rakam = x => String(x).replace(/\D/g, "");
for (const r of kayitlar) {
  const anahtar = r.iso + " " + r.yol, oz = ozet(r.tr), once = durum[anahtar], d = once && once.oz === oz ? once : null, yas = TARIHLI.test(r.kontrol) ? gunFark(r.kontrol) : null;
  const gecen = tarihler(r.tr).filter(t => t <= BUGUN && r.kontrol && t > new Date(r.kontrol + "T23:59:59Z"));
  if (gecen.length) ekle(r, "TARIH", "metindeki tarih geçti: " + gecen.map(t => t.toISOString().slice(0, 10)).join(", ") + " (eski değeri çıkar, yenisini kaynaktan teyit et)");
  const kd = kaynakDizin(r), s = !kd.length ? {durum: "okunamadi", eksik: [], kanit: []}
    : r.tur === "numara" ? (kd.some(x => x.satir.some(z => rakam(z).includes(rakam(r.tr)))) ? {durum: "eslesti", eksik: [], kanit: []} : {durum: "eksik", eksik: [r.tr], kanit: []}) : E.karsilastir(r.tr, kd, BUGUN, r.tur === "kural");
  let y = {oz, d: s.durum};
  if (["eslesti", "zayif", "sozel"].includes(s.durum)) {
    y.g = gun; const izle = s.durum !== "eslesti" && d && d.k && d.k.length ? d.k : null;
    if (izle) {   // yalın sayı ya da sözel kayıt: geçen kontrolde görülen satırların yarıdan çoğu kaybolduysa bakılır; kontrol tarihi yenilenince yeni satırlar esas alınır
      const kalan = izle.filter(h => kd.some(x => x.satirlar().has(h))).length;
      if (kalan * 2 < izle.length && !(d.deg && r.kontrol >= d.deg)) { y.k = izle; y.deg = d.deg || gun; ekle(r, "DEGISTI", `kaynakta izlenen ${izle.length} satırdan ${izle.length - kalan} tanesi değişti (${y.deg})`); }
      else y.k = kalan * 2 < izle.length ? s.kanit : izle;
    } else if (s.durum !== "eslesti" && s.kanit.length) y.k = s.kanit;
  } else if (s.durum === "eksik" && d && d.g && !(d.deg && r.kontrol >= d.deg)) {
    y = {...d, deg: d.deg || gun}; ekle(r, "DEGISTI", `${d.g} günü kaynakta vardı, artık yok: ${s.eksik.join(", ")}`, {eksik: s.eksik});
  } else { y.ilk = d && d.ilk || gun; elle.push({...r, durum: s.durum, eksik: s.eksik, ilk: y.ilk}); }
  yeni[anahtar] = y; say[s.durum]++; if (s.gecis) say.gecis = (say.gecis || 0) + 1;
  const sinir = s.durum === "eksik" || s.durum === "okunamadi" ? SURE.elle : SURE.oto;
  if (yas !== null && yas > sinir) ekle(r, "SURE", `${yas} gün önce kontrol edildi (${r.kontrol}); sınır ${sinir} gün`);
  // çelişki: tutarın hemen önündeki iki kelime etiket sayılır; ceza tutarları suça göre değişir, karşılaştırılmaz
  if (r.tur === "fiyat" && !r.yol.endsWith(".ceza")) for (const m of r.tr.matchAll(ETIKET)) { const e = r.iso + "|" + m[1].trim().toLowerCase() + "|" + m[3]; (etiket[e] = etiket[e] || new Map()).set(E.deger(m[2]), r); }
}
for (const r of genel) if (TARIHLI.test(r.kontrol) && gunFark(r.kontrol) > SURE.genel) ekle(r, "SURE", `genel bilgi ${gunFark(r.kontrol)} gün önce kontrol edildi (${r.kontrol}); sınır ${SURE.genel} gün`);
// Etiket benzerliği sezgiseldir (çoğu farklı bilet türü): her çift yalnız ilk görüldüğü üç gün listelenir
const cel = durum["#celiski"], cy = {};
for (const [e, m] of Object.entries(etiket)) if (m.size > 1) { const r = [...m.values()], h = ozet(e + [...m.keys()].sort().join()); cy[h] = cel ? cel[h] || gun : "2026-01-01";
  if (gunFark(cy[h]) < 3 && cel) ekle(r[0], "CELISKI", `"${e.split("|")[1]}" yanında farklı tutarlar: ${[...m.keys()].join(" / ")} ${e.split("|")[2]}; öteki kayıt ${r[r.length - 1].yol}`); }
yeni["#celiski"] = cy;

// ——— Vize ———
// Tarihli kurallar hedef başına tek satır. Son 10 günde kontrol edilmişse bitiş gününe kadar yeniden yazılmaz.
const metinTR = x => typeof x === "string" ? x : x && x.tr || "";
for (const r of rotalar) {
  if (!TARIHLI.test(r.son_kontrol || "")) continue;
  const grup = {}; for (const [p, v] of Object.entries(r.pasaportlar || {})) { if (!v || !v.gecerli_bitis) continue;
    const kalan = Math.ceil((Date.parse(v.gecerli_bitis + "T23:59:59Z") - BUGUN) / 864e5);
    if (kalan < 0 || (kalan <= 10 && gunFark(r.son_kontrol) > 10 - kalan)) (grup[v.gecerli_bitis] = grup[v.gecerli_bitis] || []).push(p); }
  for (const [t, p] of Object.entries(grup)) vize(r, "TARIH", `tarihli kural ${t} günü ${Date.parse(t + "T23:59:59Z") < BUGUN ? "bitti" : "bitiyor"} (${p.length} pasaport: ${p.join(" ")}); uzatma ya da yeni kuralı resmî kaynaktan teyit et`, {pasaport: p});
  const not = {}; for (const [p, v] of [["genel", {not: r.not_genel}], ...Object.entries(r.pasaportlar || {})]) for (const t of tarihler(metinTR(v && v.not).replace(/[^.;]*\b(?:okundu|kontrol edildi|güncel|tarihli|yayımla\w*|açıkla\w*)\b[^.;]*/g, ""))) { const g = t.toISOString().slice(0, 10); if (t <= BUGUN && g > r.son_kontrol) (not[g] = not[g] || []).push(p); }
  for (const [g, p] of Object.entries(not)) vize(r, "TARIH", `vize notundaki tarih geçti: ${g} (${p.slice(0, 12).join(" ")}${p.length > 12 ? " …" : ""})`);
}
if (bas) for (const [iso, u] of Object.entries(bas.ulkeler)) { const k = u.kontrol || bas.son_kontrol, g = tarihler(metinTR(u.n)).filter(t => t <= BUGUN && t.toISOString().slice(0, 10) > k); if (g.length) bulgu.push({iso, yol: "basvuru-yolu." + iso, sinif: "TARIH", not: "başvuru notundaki tarih geçti: " + g.map(t => t.toISOString().slice(0, 10)).join(", "), metin: metinTR(u.n).slice(0, 120), kaynak: httpler(u)[0] || ""}); }
// Aynı vize cevabı iki dosyada durur (rotalar/<hedef>, pasaport/<pasaport>); durum ya da gün sayısı ayrılırsa biri yanlıştır
const DP = path.join(__dirname, "../../veri/pasaport"), pas = {}, gunSay = s => { const m = String(s && typeof s === "object" ? s.gun ?? "" : s ?? "").match(/\d+/); return m ? +m[0] : null; };
for (const r of rotalar) for (const [p, v] of Object.entries(r.pasaportlar || {})) {
  if (!(p in pas)) { const f = path.join(DP, p + ".json"); pas[p] = fs.existsSync(f) ? oku(f).hedefler || {} : null; }
  const h = pas[p] && pas[p][r.hedef]; if (!h || !v) continue; const a = gunSay(v.sure), b = gunSay(h.sure);
  if (h.durum !== v.durum || (a && b && a !== b)) vize(r, "CELISKI", `${p} pasaportu: rotalar "${v.durum}${a ? " " + a + " gün" : ""}", pasaport dosyası "${h.durum}${b ? " " + b + " gün" : ""}"`, {yol: "vize." + p});
}
// Resmî vize ve başvuru sayfası: yalnız ülke adı, vize sözcüğü, süre ya da ücret taşıyan satırların değişmesi sayılır.
// Karşılaştırma dayanağı, son kontrolde geçerli olan metindir (guncellik/vize/dayanak); son_kontrol yenilenince bugünkü metin dayanak olur.
const VD = DURUM && path.join(DURUM, "guncellik/vize"), vp = VD ? oku(path.join(VD, "parmakizi.json")) : {}, vd = durum["#sayfa"] || {}, vy = {}, okunmaz = {};
const PAS = Object.keys(pas), ADLAR = PAS.filter(p => /^[A-Z]{2}$/.test(p)).map(p => [p, [...new Set(["en", "fr", "es", "pt", "de", "it", "tr", "ru", "ar"].map(l => new Intl.DisplayNames([l], {type: "region"}).of(p)).filter(a => a && a !== p && a.length > 3))]]);
const adRe = new RegExp("(?<!\\p{L})(?:" + ADLAR.flatMap(x => x[1]).map(a => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).sort((a, b) => b.length - a.length).join("|") + ")(?!\\p{L})", "iu");
const VIZE = /\bvisas?\b|\bvisum|\bvisad|\bvize|виз|تأشير|签证|ビザ|査証|비자|\bpass?port|паспорт|exempt|waiver|\be-?ta\b|\betias\b|\bfees?\b|\bnationals?\b|\bcitizens? of\b|\b\d+\s?(?:days?|months?|jours?|días?|dias|tage|giorni|gün|дн|يوم)\b/i;
const HABER = /^\W*(?:\d{1,2}[./ -](?:\d{1,2}|\p{L}+)[./ -]20\d\d|\p{L}+ \d{1,2},? 20\d\d)\W*$|\b(?:ago|views?|visitors?|cookies?|last updated|last modified|read more|copyright)\b/iu;
// Haber sayfasında yan sütundaki başlıklar her gün değişir: orada yalnız ülke adı geçen satır, giriş/yolcu sözcüğü taşımıyorsa ya da liste öğesi değilse sayılmaz.
// Öteki sayfalarda ülke adı geçen her satır sayılır (liste ve tablo satırları). Soru satırı hiçbir yerde kural söylemez.
// bakildi.json: değişikliğe bakıldı, vize kuralı aynı. Yalnız karşılaştırma dayanağı yenilenir; hedefin son_kontrol tarihi (sitede görünür) değişmez.
const BAKILDI = oku(path.join(__dirname, "bakildi.json"));
const HABERSAYFA = /\/(?:news|haber\w*|berita|mediahub|press\w*|noticias?|actualites?|article|detail)\b|\/20\d\d\/\d{1,2}\//i;
const YOLCU = /\b(?:citizens?|travell?ers?|tourists?|entry|permits?|border|ciudadan\w+|turistas?|ressortissants?|cidad[ãa]os?|cittadini|warga negara|bebas|staatsangehörige\w*|vatandaş\w*)\b|граждан|въезд|مواطن|دخول/iu, adHepsi = new RegExp(adRe.source, "giu");
const listeOge = s => ((s.match(adHepsi) || []).length > 5 && (s.match(/[,;、،]/g) || []).length > 4) || s.replace(adHepsi, "").replace(/\P{L}/gu, "").length <= 25;
const ilgili = (t, haber) => { const o = new Map(); for (const s of t.split("\n")) if (s.length < 600 && !HABER.test(s) && !/[?？؟]\s*$/.test(s) && (VIZE.test(haber ? s.replace(/\bnational\b/gi, "") : s) || (adRe.test(s) && (!haber || YOLCU.test(s) || listeOge(s))))) o.set(E.satirOz(s), s.trim()); return o; };
say.vize = rotalar.length; say.vizeKaynak = new Set(vizeSayfa.map(x => x.url)).size; say.basvuruKaynak = new Set(basSayfa.map(x => x.url)).size; say.vizeOkunan = 0; say.basvuruOkunan = 0;
const hedefOku = {}, sayfalar = new Map(); for (const x of [...vizeSayfa, ...basSayfa]) { const k = sayfalar.get(x.url); if (k) { k.iso.add(x.iso); if (x.tur === "vize") k.tur = "vize"; if ((x.kontrol || "") < k.kontrol) k.kontrol = x.kontrol || ""; } else sayfalar.set(x.url, {tur: x.tur, iso: new Set([x.iso]), kontrol: x.kontrol || ""}); }
if (VD) for (const [url, x] of sayfalar) {
  const id = "x-" + ozet(url), e = vp[id], f = path.join(VD, "metin", id + ".txt"), df = path.join(VD, "dayanak", id + ".txt"), taze = e && e.hash && yasGun(e.son_okuma) <= OKUMA_OMRU && fs.existsSync(f);
  for (const i of x.iso) (hedefOku[i] = hedefOku[i] || []).push(!!taze && x.tur === "vize");
  if (!taze) { okunmaz[url] = e && e.neden || "henüz okunmadı"; if (vd[id]) vy[id] = vd[id]; continue; }
  x.tur === "vize" ? say.vizeOkunan++ : say.basvuruOkunan++;
  const t = fs.readFileSync(f, "utf8"), o = vd[id], yaz = () => { fs.mkdirSync(path.dirname(df), {recursive: true}); fs.writeFileSync(df, t); vy[id] = {t: gun}; };
  if (!o || !fs.existsSync(df) || (o.deg && [x.kontrol, (BAKILDI[url] || {}).gun || ""].some(k => k >= o.deg))) { yaz(); continue; }
  const hb = HABERSAYFA.test(url), A = ilgili(fs.readFileSync(df, "utf8"), hb), B = ilgili(t, hb), cik = [...A].filter(([h]) => !B.has(h)).map(y => y[1]), gel = [...B].filter(([h]) => !A.has(h)).map(y => y[1]);
  if (!cik.length && !gel.length) { vy[id] = {t: o.t}; continue; }
  // sayfanın yarısından çoğu bir anda gittiyse çoğu kez yarım yüklenmiştir: ancak ertesi okumada da öyleyse bildirilir
  if (cik.length >= 8 && cik.length * 2 > A.size && !o.deg && !(o.yarim && o.yarim < gun)) { vy[id] = {t: o.t, yarim: o.yarim || gun}; say.yarim = (say.yarim || 0) + 1; continue; }
  vy[id] = {t: o.t, deg: o.deg || gun}; const hepsi = [...cik, ...gel].join("\n"), p = ADLAR.filter(([, a]) => a.some(n => new RegExp("(?<!\\p{L})" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?!\\p{L})", "iu").test(hepsi))).map(y => y[0]);
  bulgu.push({iso: [...x.iso].join(" "), yol: x.tur, sinif: "DEGISTI", not: `resmî sayfada ${cik.length} ilgili satır gitti, ${gel.length} geldi (${vy[id].deg})${p.length ? "; adı geçen pasaport: " + p.slice(0, 15).join(" ") : ""}`, metin: [...cik.slice(0, 3).map(s => "− " + s.slice(0, 160)), ...gel.slice(0, 3).map(s => "+ " + s.slice(0, 160))].join(" ¦ "), kaynak: url, cikan: cik.slice(0, 40), gelen: gel.slice(0, 40)});
}
// Sayfaları okunabilen hedef, değişiklik olmadıkça 180 gün geçerli sayılır; okunamayan sayfası olan hedef 30 günde bir elle bakılır
say.vizeElle = 0; say.vizeSure = 0;   // süresi dolanlardan günde en eski 10 hedef listelenir, toplamı özette yazar
for (const r of [...rotalar].sort((a, b) => String(a.son_kontrol).localeCompare(String(b.son_kontrol)))) { if (!TARIHLI.test(r.son_kontrol || "")) continue; const h = hedefOku[r.hedef] || [], tam = h.length && h.every(Boolean); if (!tam) say.vizeElle++;
  const y = gunFark(r.son_kontrol), sn = tam ? SURE.oto : SURE.vize; if (y > sn && ++say.vizeSure <= 10) vize(r, "SURE", `vize tablosu ${y} gün önce kontrol edildi (${r.son_kontrol}); sınır ${sn} gün${tam ? "" : ", resmî sayfalarının bir bölümü otomatik okunamıyor"}`); }
if (bas && TARIHLI.test(bas.son_kontrol || "") && gunFark(bas.son_kontrol) > SURE.basvuru) bulgu.push({iso: "HEPSI", yol: "basvuru-yolu", sinif: "SURE", not: `başvuru sayfaları ${gunFark(bas.son_kontrol)} gün önce kontrol edildi; sınır ${SURE.basvuru} gün`, metin: "", kaynak: ""});
yeni["#sayfa"] = vy;

// Elle sırası: listeye girdiğinden beri bakılmamış ya da son bakışı 25 günü geçmiş kayıtlar
// Elle kaydın sırası son okunduğu güne göredir (25 gün); eskiden kaynakta bulunup kaybolan tutar zaten DEGISTI olarak hemen gelir.
const bekleyen = elle.filter(r => !r.kontrol || gunFark(r.kontrol) >= 25), kota = +process.env.GUNLUK || Math.max(30, Math.ceil(elle.length / 30));
bekleyen.sort((a, b) => (a.kontrol || "").localeCompare(b.kontrol || "") || (a.iso + a.yol).localeCompare(b.iso + b.yol)); say.elleBekleyen = bekleyen.length;
for (const r of bekleyen.slice(0, kota)) ekle(r, "ELLE", (r.durum === "eksik" ? "kaynakta bulunamadı: " + r.eksik.join(", ") : "kaynak otomatik okunamıyor") + "; son kontrol " + (r.kontrol || "yok"));
const okunamayan = {}; for (const r of elle) if (r.durum === "okunamadi") for (const u of r.url) { const o = okunamayan[u] = okunamayan[u] || {url: u, kayit: 0, neden: (denendi.get(ozet(u)) || {}).neden || "henüz okunmadı"}; o.kayit++; }
const sinif = s => bulgu.filter(b => b.sinif === s).length, oto = say.eslesti + say.zayif + say.sozel;
const ozt = `Güncellik ${gun}: ${say.kayit} fiyat/saat kaydının ${oto} tanesi kaynağıyla otomatik izleniyor (tutarı ya da saati kaynakta ${say.eslesti}, satırından izlenen ${say.zayif + say.sozel}); elle bakılan ${say.eksik + say.okunamadi} (kaynağında bulunamayan ${say.eksik}, kaynağı okunamayan ${say.okunamadi}), sırada ${say.elleBekleyen}. Vize: ${say.vize} hedef, ${say.vizeKaynak} resmî sayfadan ${say.vizeOkunan} okundu, okunamayan sayfası olan hedef ${say.vizeElle}; başvuru sayfası ${say.basvuruOkunan}/${say.basvuruKaynak}. Bakılacak: kaynak değişti ${sinif("DEGISTI")}, tarihi geçti ${sinif("TARIH")}, süresi doldu ${sinif("SURE") + Math.max(0, say.vizeSure - 10)}, çelişki ${sinif("CELISKI")}, kaynak/tarih eksik ${sinif("KAYNAK")}, elle sırası ${sinif("ELLE")}.`;
const SIRA = ["DEGISTI", "TARIH", "KAYNAK", "CELISKI", "SURE", "ELLE"]; bulgu.sort((a, b) => SIRA.indexOf(a.sinif) - SIRA.indexOf(b.sinif) || a.iso.localeCompare(b.iso));
const kac = x => String(x).replace(/\|/g, "/").replace(/@/g, "@\u200b").replace(/</g, "&lt;").replace(/\s+/g, " ");
let md = "### " + ozt + "\n\nHer satır resmî kaynaktan yeniden okunur; değer ve `kontrol` tarihi güncellenir. Teyit edilemeyen tutar kesin bilgi gibi bırakılmaz. Liste her gün yeniden üretilir.\n\n";
md += bulgu.length ? "| Sınıf | Ülke | Kayıt | Neden | Metin | Kaynak |\n|---|---|---|---|---|---|\n" + bulgu.slice(0, 120).map(b => "| " + [b.sinif, b.iso, b.yol, b.not, b.metin, b.kaynak].map(kac).join(" | ") + " |").join("\n") + (bulgu.length > 120 ? `\n\n…ve ${bulgu.length - 120} kayıt daha (guncellik-sonuc.json).` : "") : "Bakılacak kayıt yok.";
const om = Object.values(okunamayan).sort((a, b) => b.kayit - a.kayit), nedenler = {}; for (const n of [...om.map(o => o.neden), ...Object.values(okunmaz)]) { const k = /HTTP \d+/.test(n) ? n.match(/HTTP \d+/)[0] : /çok kısa/.test(n) ? "boş ya da çok kısa sayfa" : /Timeout|süre/.test(n) ? "zaman aşımı" : /bot/.test(n) ? "bot engeli" : /okunmadı/.test(n) ? n : "bağlantı hatası"; nedenler[k] = (nedenler[k] || 0) + 1; }
md += `\n\n### Otomatik okunamayan kaynaklar: ${om.length} fiyat/saat, ${Object.keys(okunmaz).length} vize ve başvuru sayfası\n\nNeden: ${Object.entries(nedenler).sort((a, b) => b[1] - a[1]).map(x => x.join(" ")).join(", ")}. En çok kaydı etkileyenler:\n\n` + om.slice(0, 25).map(o => `- ${o.kayit} kayıt, ${kac(o.neden).slice(0, 60)}: ${o.url}`).join("\n");
md = md.slice(0, 64000);
fs.writeFileSync("guncellik-sonuc.md", md + "\n"); fs.writeFileSync("guncellik-sonuc.json", JSON.stringify({tarih: gun, say, bulgu, elle: elle.map(({iso, yol, durum, eksik, kontrol, url, tr}) => ({iso, yol, durum, eksik, kontrol, url, tr})), okunamayan: om, vizeOkunamayan: okunmaz}, null, 1));
if (dp) { fs.mkdirSync(path.dirname(dp), {recursive: true}); fs.writeFileSync(dp, JSON.stringify(yeni)); }
console.log(ozt);
