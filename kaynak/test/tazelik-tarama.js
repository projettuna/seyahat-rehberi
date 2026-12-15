// Tazelik taraması (15.12.2026, Tuna: güncellik çok önemli, eski fiyat kalmasın).
// veri/ulke-rehber/<ISO>.json içindeki fiyat, ücret ve saat içeren her kaydı bulur; kaydın kendisinde ya da üst nesnesinde
// kaynak (url) ve kontrol tarihi var mı, kontrol tarihi GUN günden (varsayılan 90) eski mi diye bakar.
// Çıktı: tazelik-sonuc.md (issue gövdesi) ve özet satırı. Rapor amaçlıdır, çıkış kodu her zaman 0.
// Çalıştırma: node kaynak/test/tazelik-tarama.js   (GUN=90, ULKELER=AT,FR; varsayılan Avrupa)
// Haftalık iş akışı: .github/workflows/tazelik.yml (issue açar/günceller, temizse kapatır).
const fs = require("fs"), path = require("path");
const AVRUPA = "AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM TR XK VA".split(" ");
const ULK = process.env.ULKELER ? process.env.ULKELER.split(",") : AVRUPA, GUN = +process.env.GUN || 90, BUGUN = Date.now();
const PARA = /(?:[€£$₺]\s?\d|\d[\d.,]*\s?(?:€|£|₺|EUR|GBP|USD|CHF|KM|BAM|Kč|CZK|zł|PLN|Ft|HUF|lei|RON|RSD|MKD|ALL|ISK|DKK|NOK|SEK|kr|TL|TRY|MDL|BGN|leva?)\b)/;
const SAAT = /\b(?:[01]?\d|2[0-3])[:.][0-5]\d\s?(?:–|-|to|ile|bis|à)\s?(?:[01]?\d|2[0-3])[:.][0-5]\d\b|\b(?:opening hours|open daily|closed on|açılış saat|kapalı)\b/i;
const url = k => [].concat(k || []).some(x => x && (x.url || typeof x === "string"));
const satir = [], say = {kayit: 0, kaynaksiz: 0, tarihsiz: 0, eski: 0};
function gez(o, yol, iso, kay, kon) {
  if (Array.isArray(o)) return o.forEach((x, i) => gez(x, yol + "[" + i + "]", iso, kay, kon));
  if (!o || typeof o !== "object") return;
  const k = o.kaynak !== undefined ? o.kaynak : kay, t = o.kontrol || kon;
  for (const a of ["metin", "aciklama", "not", "cevap", "deger", "giris", "fiyat", "ucret", "saat"]) {
    const v = o[a]; const s = v && typeof v === "object" && !Array.isArray(v) ? (v.en || v.tr || "") : typeof v === "string" ? v : "";
    if (!s || !(PARA.test(s) || SAAT.test(s))) continue;
    say.kayit++;
    const tur = PARA.test(s) ? "fiyat" : "saat", gun = t ? Math.floor((BUGUN - Date.parse(t)) / 864e5) : null;
    const ka = o[a + "_kaynak"] !== undefined ? o[a + "_kaynak"] : k; // kardeş alan kuralı: giris + giris_kaynak
    const sorun = !url(ka) ? (say.kaynaksiz++, "kaynak yok") : !t ? (say.tarihsiz++, "kontrol tarihi yok") : gun > GUN ? (say.eski++, gun + " gün önce kontrol edildi (" + t + ")") : "";
    if (sorun) satir.push([iso, yol + "." + a, tur, sorun, s.replace(/\s+/g, " ").slice(0, 110)]);
  }
  for (const [kk, v] of Object.entries(o)) if (v && typeof v === "object" && !["kaynak", "metin", "aciklama", "not", "cevap", "deger", "giris", "ad"].includes(kk) && !kk.endsWith("_kaynak")) gez(v, yol + "." + kk, iso, o[kk + "_kaynak"] || o[kk.replace(/lar$|ler$/, "") + "_kaynak"] || k, t);
}
for (const iso of ULK) {
  const f = path.join("veri/ulke-rehber", iso + ".json"); if (!fs.existsSync(f)) continue;
  gez(JSON.parse(fs.readFileSync(f, "utf8")), iso, iso, undefined, undefined);
}
const ozet = `Tazelik: ${say.kayit} fiyat/saat kaydı; kaynak yok ${say.kaynaksiz}, kontrol tarihi yok ${say.tarihsiz}, ${GUN} günden eski ${say.eski}.`;
let md = "### " + ozet + "\n\nHer satır: ülke · kayıt yolu · tür · sorun · metnin başı. Resmî kaynaktan yeniden okuyup değeri ve `kontrol` tarihini güncelleyin; teyit edilemeyen kayıt silinir.\n\n";
md += satir.length ? "| Ülke | Kayıt | Tür | Sorun | Metin |\n|---|---|---|---|---|\n" + satir.slice(0, 300).map(r => "| " + r.map(x => String(x).replace(/\|/g, "/")).join(" | ") + " |").join("\n") + (satir.length > 300 ? "\n\n…ve " + (satir.length - 300) + " kayıt daha (tazelik-sonuc.md iş akışı çıktısında)." : "") : "Sorunlu kayıt yok.";
fs.writeFileSync("tazelik-sonuc.md", md + "\n");
console.log(ozet);
