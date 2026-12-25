// Güncellik denetiminin karşılaştırma kuralları (23.12.2026): rehberdeki tutar ve saatler, kaynağın kendi biçiminde aranır.
// Biçim farkları burada çözülür: 1.170 = 1,170 = 1 170 ; 5,9 = 5.90 ; "55–60 €" iki tutardır ; 18.00 = 6 pm = 18h = 18 Uhr.
// Eskiden ayraçlar silinip alt dize aranıyordu; "25" her sayfada bulunuyor, "5,90" ise "590" ile eşleşiyordu. Artık sayı sınırına bakılır.
// Test: node kaynak/nobetci/eslesme-test.js
const crypto = require("crypto");
const ISO = "EUR GBP USD AUD CAD NZD CHF BAM CZK PLN HUF RON RSD MKD ALL ISK DKK NOK SEK TRY MDL BGN GEL AZN AMD EGP AED SAR QAR JOD KWD BHD OMR MAD TND DZD ZAR JPY KRW CNY TWD HKD MOP SGD INR THB MYR IDR VND MVR LKR NPR BTN BDT PKR PHP KHR LAK MMK MNT KZT KGS UZS TJS TMT BRL ARS CLP COP PEN UYU PYG BOB MXN CRC GTQ HNL NIO PAB DOP JMD TTD BBD BSD BZD XCD GYD SRD CUP HTG KES TZS UGX RWF BIF ETB GHS NGN XOF XAF CDF GMD SLE GNF MZN ZMW ZWG MWK BWP NAD LSL SZL MGA MUR SCR CVE AOA ILS IQD IRR SYP LBP RUB UAH BYN FJD PGK SBD VUV WST TOP XPF BND";
const BIRIM = "AU\\$|US\\$|NZ\\$|CA\\$|HK\\$|NT\\$|A\\$|C\\$|S\\$|R\\$|€|£|\\$|₺|¥|₩|₹|฿|₫|₱|₦|₪|₸|₾|₼|KM|Kč|zł|Ft|lei|leu|lek|kr|TL|leva?|yen|won|yuan|rupi|baht|RM|peso|sol|euro|avro|dolar|sterlin|dirhem|dinar|riyal|lari|manat|som|tenge|denar|dong|ruble|frank|forint|kron|rand|tala|kina|kwacha|şilin|birr|cedi|naira|CFA|" + ISO.split(" ").join("|");
// Kaynak sayfası her dilde olabilir: yanında para birimi olan sayı "güçlü" eşleşmedir
const BIRIM_K = BIRIM + "|euros?|dollars?|pounds?|leke|din|den\\.?|ден|дин|лв|руб|₽|грн|₴|сўм|元|円|원|บาท|درهم|ريال|جنيه|دينار|франк|kuna|złotych|korun|koron|kronor|kroner|Rs\\.?|INR|Rp\\.?|P|R|K|B|Tk|Birr|Ksh|TSh|UGX|USh|FCFA|CFA|NT\\$|HK\\$|A\\$|C\\$|NZ\\$|GH₵|Lt|Esc";
const SAYI = "\\d{1,3}(?:[.,'’ \\u00a0\\u202f]\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,]\\d{1,2})?(?!\\d)";
const HARFSIZ = "(?![A-Za-zçğıöşüÇĞİÖŞÜ])", HARFSIZ_O = "(?<![A-Za-zçğıöşüÇĞİÖŞÜ])";
const PARA = new RegExp("(?:" + HARFSIZ_O + "(?:" + BIRIM + ")\\s?(" + SAYI + ")(?:\\s?[–/-]\\s?(" + SAYI + "))?)|(?:(?<![\\d.,])(?:(" + SAYI + ")\\s?[–/-]\\s?)?(" + SAYI + ")\\s?(?:" + BIRIM + ")" + HARFSIZ + ")", "g");
const deger = s => { s = s.replace(/[\s\u00a0\u202f'’]/g, "");
  const m = s.match(/^(.*?)(?:[.,](\d{1,2}))?$/); return +(m[1].replace(/[.,]/g, "") + (m[2] ? "." + m[2] : "")); };
const tutarlar = s => { const o = []; for (const m of s.matchAll(PARA)) for (const x of m.slice(1)) if (x) o.push(x); return [...new Set(o)]; };

const AY = {ocak: 1, şubat: 2, mart: 3, nisan: 4, mayıs: 5, haziran: 6, temmuz: 7, ağustos: 8, eylül: 9, ekim: 10, kasım: 11, aralık: 12};
const TARIH = /(\d{1,2})\s(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)\s(20\d\d)|\b(\d{1,2})\.(\d{1,2})\.(20\d\d)\b/g;
const tarihler = s => [...s.matchAll(TARIH)].map(m => ({i: m.index, son: m.index + m[0].length, t: m[1] ? new Date(Date.UTC(+m[3], AY[m[2].toLowerCase()] - 1, +m[1])) : new Date(Date.UTC(+m[6], +m[5] - 1, +m[4]))})).filter(x => !isNaN(x.t));
// "5,90 €; 1 Ocak 2027'den 6,15 €": tarihten sonraki tutar gelecek takıma girer. "31 Aralık 2026'ya kadar 5 €" bugünün tutarıdır.
function takimlar(s, bugun) {
  const gelecekBol = []; let son = 0; const g = [];
  for (const d of tarihler(s)) { if (d.t <= bugun || /^['’]?\w*\s(?:kadar|sonuna)/.test(s.slice(d.son, d.son + 14))) continue;
    const kalan = s.slice(d.son), b = kalan.search(/\)|\.\s(?=[A-ZÇĞİÖŞÜ])/); gelecekBol.push([d.i, d.son + (b < 0 ? kalan.length : b)]); }
  let simdi = ""; for (const [a, b] of gelecekBol) { if (b <= son) continue; simdi += s.slice(son, Math.max(son, a)) + " | "; g.push(s.slice(Math.max(son, a), b).replace(TARIH, " ")); son = b; }
  simdi += s.slice(son); const S = [...new Set(tutarlar(simdi.replace(TARIH, " ")).map(deger))], G = [...new Set(tutarlar(g.join(" | ")).map(deger))];
  return {simdi: S, gelecek: G};
}

// Saatler: dakika cinsinden. Rehber metni 24 saat ve noktalı yazar (9.00–17.30).
const dk = (h, m) => ((+h % 24) * 60 + +(m || 0)) % 1440;
function saatler(s) {
  const t = s.replace(TARIH, " ").replace(PARA, " "), o = new Set();
  for (const m of t.matchAll(/(?<![\d.,:])([01]?\d|2[0-4])[.:]([0-5]\d)(?![\d%]|[.,]\d|\s?(?:km|m|kg|metre|milyon|saat)\b)/g)) o.add(dk(m[1], m[2]));
  return [...o];
}
function kaynakSaatleri(s) {   // sayfadaki her olası saat (12 saatlik yazımda öğleden sonrası da)
  const o = new Map(), ek = (d, i) => { (o.get(d) || o.set(d, []).get(d)).push(i); };
  const on2 = /\d\s?[ap]\.?\s?m\b/i.test(s);
  for (const m of s.matchAll(/(?<![\d.,:/])([01]?\d|2[0-4])\s?(?:[.:hH]\s?([0-5]\d)|(?=\s?(?:[ap]\.?\s?m\b|uhr\b|h\b|hrs\b|óra|horas?\b|heures?\b|[–-]\s?\d{1,2}\s?(?:[ap]\.?\s?m\b|uhr\b|h\b))))(?![\d]|[./]\d{2,4})(?:\s?([ap])\.?\s?m\b)?/gi)) {
    const h = +m[1], d = m[2] || 0, i = m.index;
    if (m[3]) { ek(dk(h % 12 + (m[3].toLowerCase() === "p" ? 12 : 0), d), i); if (h === 12) ek(720 + +d, i); }   // "12 am" kimi sayfada öğle anlamında
    else { const ard = s.slice(i, i + 14).match(/^\d{1,2}(?:[:.]\d\d)?\s?[–-]\s?\d{1,2}(?:[:.]\d\d)?\s?([ap])\.?\s?m/i);
      ek(dk(h, d), i); if (on2 && h < 13 && ard) ek(dk(h % 12 + 12, d), i); }
  }
  for (const m of s.matchAll(/\b([01]\d|2[0-3])([0-5]\d)\s?(?:hrs?|hours|h)\b/gi)) ek(dk(m[1], m[2]), m.index);
  for (const m of s.matchAll(/\bnoon\b|\bmidday\b/gi)) ek(720, m.index);
  for (const m of s.matchAll(/\bmidnight\b|\bminuit\b|\bmedianoche\b|\bMitternacht\b/gi)) ek(0, m.index);
  return o;
}
const GUN = [/pazartesi/i, /(?<!cumar)salı(?! günü adı)/i, /çarşamba/i, /perşembe/i, /(?<!.)cuma(?!rtesi)|\scuma(?!rtesi)/i, /cumartesi/i, /(?:^|[\s(])pazar(?!tesi|ı|lar|da)/i];
const GUN_K = ["monday|mon\\b|montag|lundi|lunes|luned[iì]|segunda|maandag|понедельник|poniedzia|pondělí|hétfő|luni\\b|δευτέρα|月曜|周一|星期一|الاثنين|pazartesi", "tuesday|tue\\b|dienstag|mardi|martes|marted[iì]|terça|dinsdag|вторник|wtorek|úterý|kedd|marți|τρίτη|火曜|周二|星期二|الثلاثاء|salı", "wednesday|wed\\b|mittwoch|mercredi|miércoles|mercoled[iì]|quarta|woensdag|среда|środa|středa|szerda|miercuri|τετάρτη|水曜|周三|星期三|الأربعاء|çarşamba", "thursday|thu\\b|donnerstag|jeudi|jueves|gioved[iì]|quinta|donderdag|четверг|czwartek|čtvrtek|csütörtök|joi\\b|πέμπτη|木曜|周四|星期四|الخميس|perşembe", "friday|fri\\b|freitag|vendredi|viernes|venerd[iì]|sexta|vrijdag|пятница|piątek|pátek|péntek|vineri|παρασκευή|金曜|周五|星期五|الجمعة|cuma", "saturday|sat\\b|samstag|samedi|sábado|sabato|zaterdag|суббота|sobota|szombat|sâmbătă|σάββατο|土曜|周六|星期六|السبت|cumartesi", "sunday|sun\\b|sonntag|dimanche|domingo|domenica|zondag|воскресенье|niedziela|neděle|vasárnap|duminică|κυριακή|日曜|周日|星期日|الأحد|pazar"].map(x => new RegExp("(?:^|[^\\p{L}])(?:" + x + ")", "iu"));
const gunler = s => GUN.map((r, i) => r.test(s) ? i : -1).filter(i => i >= 0);

// Sayfanın olgu taşıyan satırları: tutar, saat, gün, kapalı/bilet sözcükleri. Her gün değişen gürültü (şu an açık, sayaç) sayılmaz.
const OLGU = /\d\s?(?:[ap]\.?m\b|h\b|uhr\b)|\d{1,2}[.:]\d{2}|\b(?:fares?|prices?|admission|tickets?|closed|opening|hours|öffnungszeiten|geschlossen|horaires|fermé|tarif\w*|orari|chiuso|cerrado|horario|kapalı|ücret\w*|bilet\w*)\b/i;
const GURULTU = /^(?:open|closed|feedback|share|cookie|menu)\b.{0,12}$|closes in|opens in|^(?:today|now)\b|(?:open|closed) now|#saat#|last (?:updated|modified|reviewed)|son güncelleme|cookies?|©|all rights reserved|\bviews?\b|\b20\d\d-\d\d-\d\dT/i;
// Araç belgesi kuralı taşıyan satırlar (yol-belge.json kaynaklarının dillerinde)
const BELGE = /licen[cs]e|driving permit|\bIDP\b|insur|green card|vehicle|registration|power of attorney|führerschein|fahrzeug|versicherung|grüne karte|zulassung|permis|assurance|carte (?:verte|grise)|patente|assicurazione|permiso|conducir|seguro|vozač|osiguranj|zelen|vozil|prawo jazdy|ubezpiecz|pojazd|carta de condução|jogosítvány|vezetői|biztosítás|ruhsat|ehliyet|sürücü belgesi|sigorta|yeşil kart|vekâlet|vekalet|taşıt|άδεια|ασφάλ|όχημα|свидетельств|посвідчення|страхув|кола?\b|водач|застрахов|rijbewijs|verzekering|voertuig|körkort|försäkring|førerkort|ajokort|vakuutus|juhilu|kindlustus|apliecīb|apdrošin|ferry|crossing|feribot/i;
const oz = s => crypto.createHash("sha1").update(s).digest("base64").slice(0, 6);
const satirOz = s => oz(s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""));
const PARA_K = new RegExp("(?:" + BIRIM_K + ")\\.?\\s{0,2}(?:" + SAYI + ")|(?:" + SAYI + ")(?:\\s?[–/-]\\s?(?:" + SAYI + "))?(?:,-|,–)?\\s{0,2}(?:" + BIRIM_K + ")(?!\\p{L})", "gu");
// Bir sayfanın dizini: değer → {para, satir[]}, saat → satır, gün → satır, olgu satırları
function dizin(metin) {
  const satir = metin.split("\n"), bas = []; let i = 0; for (const s of satir) { bas.push(i); i += s.length + 1; }
  const nerede = p => { let a = 0, b = bas.length - 1; while (a < b) { const c = (a + b + 1) >> 1; bas[c] <= p ? a = c : b = c - 1; } return a; };
  const deg = new Map(), ek = (v, s, para) => { const e = deg.get(v) || deg.set(v, {para: false, satir: new Set()}).get(v); e.satir.add(s); if (para) e.para = true; };
  satir.forEach((s, n) => {
    for (const m of s.matchAll(new RegExp("(?<![\\d.,])(?:" + SAYI + ")", "g"))) { ek(deger(m[0]), n); if (/\s/.test(m[0])) for (const p of m[0].split(/\s/)) if (/\d/.test(p)) ek(deger(p), n); }
    for (const m of s.matchAll(/(?<![\d.,])\d{1,3}(?:[.,]\d{3})+(?!\d)/g)) if (/^\d{1,3}[.,]\d{3}$/.test(m[0])) ek(+m[0].replace(",", "."), n);   // 1.170 kimi sayfada üç haneli ondalıktır
    for (const m of s.matchAll(PARA_K)) for (const x of m[0].matchAll(new RegExp(SAYI, "g"))) ek(deger(x[0]), n, true);
  });
  // tablo: birim bir üst ya da alt satırda tek başına duruyorsa
  satir.forEach((s, n) => { if (new RegExp("^\\W*(?:" + BIRIM_K + ")\\W*$", "u").test(s.trim())) for (const k of [n - 1, n + 1]) if (/^[\d.,\s]+$/.test(satir[k] || "")) ek(deger(satir[k].trim()), k, true); });
  const st = new Map(); for (const [d, yer] of kaynakSaatleri(metin)) st.set(d, [...new Set(yer.map(nerede))]);
  const gn = GUN_K.map(r => satir.flatMap((s, n) => r.test(s) ? [n] : []));
  const olgu = [...new Set(satir.filter(s => (OLGU.test(s) || s.match(PARA_K)) && !GURULTU.test(s)).map(s => s.trim()))];
  let hepsi; return {satir, deg, saat: st, gun: gn, olgu, satirlar: () => hepsi || (hepsi = new Set(satir.map(satirOz))), maskeli: /#saat#/.test(metin)};
}

/* Kaydı kaynak dizinleriyle karşılaştır. Dönen: {durum, eksik[], kanit[]}
   eslesti : bütün tutar ve saatler kaynakta, güçlü biçimde (para birimi yanında, ondalıklı, 100 ve üstü ya da saat)
   zayif   : hepsi kaynakta var ama en az biri yalın küçük sayı ("25"); değişimi, geçtiği satırlardan izlenir
   sozel   : kayıtta karşılaştırılacak sayı yok (yalnız "pazartesi kapalı" gibi); gün satırları ya da sayfanın olgu satırları izlenir
   eksik   : en az bir tutar ya da saat kaynakta yok */
function karsilastir(tr, dizinler, bugun, kural) {
  const t = takimlar(tr, bugun), st = saatler(tr), gn = gunler(tr), saatli = dizinler.filter(d => !d.maskeli), kanit = new Set();
  const bul = v => { let en = null; for (const d of dizinler) { const e = d.deg.get(v); if (!e) continue; const g = e.para || !Number.isInteger(v) || v >= 100; if (!en || (g && !en.g)) en = {g, d, e}; } return en; };
  const dene = L => { const r = {eksik: [], zayif: false, k: []}; for (const v of L) { if (!v) { r.zayif = true; continue; }   // "0 €" ücretsiz demektir, sayı aranmaz
    const b = bul(v); if (!b) { r.eksik.push(v); continue; } if (!b.g) r.zayif = true; r.k.push(...[...b.e.satir].slice(0, 12).map(n => satirOz(b.d.satir[n]))); } return r; };
  let p = dene(t.simdi), gecis = false;
  if (p.eksik.length && t.gelecek.length) { const g = dene(t.gelecek); if (!g.eksik.length) { p = g; gecis = true; } }
  p.k.forEach(x => kanit.add(x));
  const ss = st.map(d => { for (const x of saatli) if (x.saat.has(d)) { x.saat.get(d).slice(0, 6).forEach(n => kanit.add(satirOz(x.satir[n]))); return null; } return String(Math.floor(d / 60)).padStart(2, "0") + "." + String(d % 60).padStart(2, "0"); }).filter(Boolean);
  const eksik = p.eksik.map(String).concat(saatli.length || !st.length ? ss : []);
  if (eksik.length) return {durum: "eksik", eksik, kanit: [], gecis};
  if (st.length && !saatli.length) return {durum: t.simdi.length || t.gelecek.length ? "zayif" : "sozel", eksik: [], kanit: [...kanit], gecis, maskeli: true};
  if (kural && !t.simdi.length && !t.gelecek.length) {   // sayısız kural cümlesi: sayfanın belge satırları izlenir; hiç yoksa kaynak kuralı artık söylemiyor olabilir
    for (const d of dizinler) d.satir.filter(s => s.length > 24 && s.length < 900 && BELGE.test(s) && !GURULTU.test(s)).forEach(s => kanit.add(satirOz(s)));
    return kanit.size ? {durum: "sozel", eksik: [], kanit: [...kanit].slice(0, 20), gecis} : {durum: "eksik", eksik: ["kural satırı"], kanit: [], gecis}; }
  if (!t.simdi.length && !t.gelecek.length && !st.length) { for (const d of dizinler) { for (const g of gn) d.gun[g].slice(0, 6).forEach(n => kanit.add(satirOz(d.satir[n]))); if (!gn.length) d.olgu.slice(0, 20).forEach(x => kanit.add(satirOz(x))); } return {durum: "sozel", eksik: [], kanit: [...kanit].slice(0, 20), gecis}; }
  return {durum: p.zayif ? "zayif" : "eslesti", eksik: [], kanit: [...kanit].slice(0, 20), gecis};
}
module.exports = {tutarlar, deger, takimlar, saatler, kaynakSaatleri, tarihler: s => tarihler(s).filter(x => !/^['’]?[a-zçğıöşü]*\s(?:beri|bu yana)/.test(s.slice(x.son, x.son + 14))).map(x => x.t), gunler, dizin, karsilastir, satirOz, oz, BIRIM, AY};
