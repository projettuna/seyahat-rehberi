// Yoldayız sunucusu: arkadaş grubu, sınır bekleme süresi ve isimsiz yol uyarıları (Cloudflare Workers + D1; aynı kod calistir.mjs ile herhangi bir Node sunucusunda da çalışır).
// Bütün istekler POST + JSON gövde (önkontrol isteği doğmasın diye text/plain), GET /v1/sinir ve GET /v1/uyari herkese açık.
// Takma ad, durum ve konum telefonda şifrelenir; bu kod onları okuyamaz. Kurulum: OKU.md. Test: kaynak/test/yol-sunucu-test.js
import KAPILAR from "../kapilar.json" with {type: "json"};
import POSTA from "./posta.json" with {type: "json"};
const GUN = 864e5, UYE_UST = 12, PENCERE = 2 * 36e5, EN_AZ = 5, EN_AZ_AG = 3, ESIK = 2, SINIR = {kur: 30, katil: 60, olcum: 60, uyari: 10, oy: 60, sokak: 150, adres: 40, sarj: 80, trafik: 3000, karo: 6000, rota: 300, sure: 120}, UYARI = 2 * 36e5;
const b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const rast = n => b64(crypto.getRandomValues(new Uint8Array(n)));
const ozet = async s => b64(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))));
class Red extends Error { constructor(kod, ad) { super(ad); this.kod = kod; } }
const metin = (x, en, ust, ad) => { if (typeof x !== "string" || x.length < en || x.length > ust || !/^[\w-]+$/.test(x)) throw new Red(400, ad); return x; };
const gunYaz = t => new Date(t).toISOString().slice(0, 10);
// Gezinin son günü (UTC) bittikten 9,5 saat sonra silinir: UTC+14'te bile yerel gün bittikten sonra 24 saat dolmadan silinmiş olur (temizlik 15 dakikada bir). UTC-9 ve doğusunda son gün bitmeden silinmez; yollar Avrupa ve Türkiye'dedir
const bitis = son => { if (typeof son !== "string" || !/^\d{4}-\d\d-\d\d$/.test(son)) throw new Red(400, "son"); const t = Date.parse(son + "T00:00:00Z"); if (!(t >= Date.now() - 2 * GUN && t <= Date.now() + 61 * GUN) || gunYaz(t) !== son) throw new Red(400, "son"); return t + GUN + 9.5 * 36e5; };

async function ag(env, istek) {
  const gun = gunYaz(Date.now());
  let r = await env.DB.prepare("SELECT d FROM tuz WHERE gun=?").bind(gun).first();
  if (!r) { await env.DB.prepare("INSERT OR IGNORE INTO tuz VALUES (?,?)").bind(gun, rast(18)).run(); r = await env.DB.prepare("SELECT d FROM tuz WHERE gun=?").bind(gun).first(); }
  // IPv6'da tek kullanıcı bütün /64'e sahiptir: ilk dört bölüm sayılır
  let ip = istek.headers.get("cf-connecting-ip") || "yok"; if (ip.includes(":")) { const [a, b] = ip.split("::"), x = a.split(":"), y = b ? b.split(":") : []; if (ip.includes("::")) while (x.length + y.length < 8) x.push("0"); ip = x.concat(y).slice(0, 4).join(":"); }
  return {gun, h: (await ozet(r.d + ip)).slice(0, 16)};
}
async function kota(env, istek, is, adet = 1) {
  const x = await ag(env, istek), r = await env.DB.prepare("INSERT INTO sayac VALUES (?1,?2,?3) ON CONFLICT(a) DO UPDATE SET n=n+?3 RETURNING n").bind(is + x.h, x.gun, adet).first();
  if (r.n > SINIR[is]) throw new Red(429, "kota"); return x.h;
}
async function grupBul(env, g) { const r = await env.DB.prepare("SELECT * FROM grup WHERE id=? AND bitis>?").bind(metin(g, 8, 40, "g"), Date.now()).first(); if (!r) throw new Red(404, "grup"); return r; }
async function ben(env, q, onayli = true) {
  const g = await grupBul(env, q.g), r = await env.DB.prepare("SELECT u,t,onay FROM uye WHERE g=? AND u=?").bind(g.id, metin(q.u, 4, 40, "u")).first();
  if (!r || r.t !== await ozet(metin(q.t, 16, 80, "t"))) throw new Red(404, "uye"); if (onayli && !r.onay) throw new Red(403, "onay"); return {g, u: r.u, onay: r.onay};
}
const grupSil = (env, g) => env.DB.batch([env.DB.prepare("DELETE FROM uye WHERE g=?").bind(g), env.DB.prepare("DELETE FROM grup WHERE id=?").bind(g)]);

const don = (env, g) => env.DB.prepare("UPDATE grup SET don=1 WHERE id=?").bind(g).run();
const km = (x1, y1, x2, y2) => Math.hypot((x1 - x2) * Math.cos(y1 * Math.PI / 180), y1 - y2) * 111.2;
// Bir ağın bir uyarıya tek oyu vardır. "Hâlâ var" uyarıyı 2 saat daha tutar ve "yok" oylarını siler; iki ayrı ağın "yok" demesi kaldırır, tek bildirimli uyarıyı bildiren de kaldırabilir
async function oyla(env, i, h, v) {
  if (v) await env.DB.batch([env.DB.prepare("DELETE FROM oy WHERE i=? AND v=0").bind(i), env.DB.prepare("INSERT INTO oy VALUES (?,?,1) ON CONFLICT(i,ag) DO UPDATE SET v=1").bind(i, h), env.DB.prepare("UPDATE uyari SET z=? WHERE i=?").bind(Date.now(), i)]);
  else { const l = (await env.DB.prepare("SELECT ag,v FROM oy WHERE i=?").bind(i).all()).results, var_ = l.filter(x => x.v), yok = new Set(l.filter(x => !x.v).map(x => x.ag)).add(h);
    if (yok.size >= 2 || var_.every(x => x.ag === h)) await env.DB.batch([env.DB.prepare("DELETE FROM oy WHERE i=?").bind(i), env.DB.prepare("DELETE FROM uyari WHERE i=?").bind(i)]);
    else await env.DB.prepare("INSERT OR IGNORE INTO oy VALUES (?,?,0)").bind(i, h).run(); }
}

// Sokak önerisi ve adresin yeri: TomTom Orbis (Suggest v3, Geocode v2). Anahtar yalnız burada, gizli değer TOMTOM; yoksa özellik kapalıdır (404 "kapali").
// TomTom'a yalnız yazılan sokak ve seçilen yerin merkezi gider, ziyaretçinin IP adresi gitmez. Yanıt hiçbir yere yazılmaz: TomTom şartı 11.4 saklamayı yasaklar
const DIL = {tr: "tr-TR", en: "en-GB", de: "de-DE", fr: "fr-FR", nl: "nl-NL", es: "es-ES", it: "it-IT", ru: "ru-RU", ar: "ar", zh: "zh-CN", ja: "ja-JP"}, CAP = 40000;
// Yoldayız yol ağındaki ülkeler; sokak yalnız bunlarda aranır. Yer adı yazılmadan sorulunca sayfa bölgeyi q.b ile söyler: "na" Kuzey Amerika, "hepsi" iki bölge, yoksa Avrupa
const ULKE = "AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM TR XK".split(" "), ULKE_NA = ["US", "CA", "MX"];
const ulkeler = b => b === "na" ? ULKE_NA : b === "hepsi" ? ULKE.concat(ULKE_NA) : ULKE;
const sokakOku = q => { const m = typeof q.q === "string" ? q.q.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim() : ""; if (m.length < 3 || m.length > 160) throw new Red(400, "q"); if (!Object.hasOwn(DIL, q.l)) throw new Red(400, "l"); if (q.x === undefined && q.y === undefined && q.u === undefined) return {m, x: null, y: null, u: "", l: DIL[q.l]};
  if (!Number.isFinite(q.x) || !Number.isFinite(q.y) || Math.abs(q.x) > 180 || Math.abs(q.y) > 85) throw new Red(400, "yer"); if (typeof q.u !== "string" || !/^[A-Z]{2}$/.test(q.u)) throw new Red(400, "u"); return {m, x: Math.round(q.x * 100) / 100, y: Math.round(q.y * 100) / 100, u: q.u, l: DIL[q.l]}; };
const yerAdi = q => typeof q.ad === "string" ? q.ad.replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, 80) : "";
async function tomtom(env, yol, surum, dil, govde) {
  // 429 saniyelik sınır da olabilir, aylık sınır da: bir kez beklenip yeniden denenir
  let r; for (let i = 0; i < 2; i++) { if (i) await new Promise(t => setTimeout(t, 1100)); try { r = await fetch("https://api.tomtom.com/maps/orbis/places/" + yol, {method: govde ? "POST" : "GET", signal: AbortSignal.timeout(6000), headers: {"TomTom-Api-Key": env.TOMTOM, "TomTom-Api-Version": surum, Attributes: "results", "Accept-Language": dil, ...(govde ? {"content-type": "application/json"} : {})}, ...(govde ? {body: JSON.stringify(govde)} : {})}); } catch (x) { throw new Red(502, "servis"); } if (r.status !== 429) break; }
  if (r.status === 401 || r.status === 403) throw new Red(404, "kapali"); if (r.status === 429) throw new Red(429, "dolu"); if (!r.ok) throw new Red(502, "servis");
  try { const l = (await r.json()).results; return Array.isArray(l) ? l : []; } catch (x) { throw new Red(502, "servis"); }
}
// Bulunan sokak yazılanla aynı mı: tür sözcükleri ve ekler atılınca adın her sözcüğü yazılanda geçmeli (bir harf farkı ya da yarım yazım kabul). Uymuyorsa yer verilmez, mesafe ilçe merkezinden kalır
const duz = s => String(s || "").replace(/İ/g, "i").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i").replace(/ß/g, "ss").replace(/ø/g, "o").replace(/đ/g, "d").replace(/ł/g, "l").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const TUR = new Set("cadde caddesi cad cd sokak sokagi sok sk bulvar bulvari blv bulv mahalle mahallesi mah mh no street st road rd avenue ave av lane ln drive dr square sq rue boulevard bd bld place pl chemin ch via viale piazza corso calle c avenida avda plaza paseo rua praca yolu ulica ul ulitsa utca ut strada str strasse bulevardul bulevard odos leoforos de di du des del della la le les der den dem am an im und the of".split(" "));
const kok = t => t.replace(/(strasse|str|straat|gatan|vagen|vej|gade|gata|weg|platz)$/, "");
// Yolun türü iki yazımda da belliyse aynı olmalı: "Elazığ Caddesi" yazana "Elazığ Bulvarı" verilmez
const TIP = Object.fromEntries(Object.entries({cad: "cadde caddesi cad cd", sok: "sokak sokagi sok sk", yol: "yolu", blv: "bulvar bulvari blv bulv boulevard bd bulevardul bulevard", st: "street", rd: "road rd", ave: "avenue ave av avenida avda", ln: "lane ln", dr: "drive", sq: "square sq", rue: "rue", pl: "place", via: "via", viale: "viale", pz: "piazza", corso: "corso", calle: "calle", plaza: "plaza", paseo: "paseo"}).flatMap(([k, l]) => l.split(" ").map(t => [t, k])));
const tipler = s => new Set(duz(s).split(" ").map(t => TIP[t]).filter(Boolean));
// PTT listesinden posta kodunun ilçesi ("Merkez" ilçesi ilin adıyla anılır); TomTom sokaklarda ilçeyi yazmaz
const ILCE = {}; for (const k in POSTA) { const [c, i] = k.split("|"); POSTA[k].split(" ").forEach(p => { ILCE[p] = c === "Merkez" ? i : c; }); }
// Kısaltmalar ve rakamla da yazılan Türkçe sayılar iki tarafta da aynı biçime çevrilir
const KISA = {dr: "doktor", prof: "profesor", doc: "docent", sht: "sehit", sehid: "sehit", gen: "general", mar: "maresal", alb: "albay", yzb: "yuzbasi", yuzb: "yuzbasi", bnb: "binbasi", binb: "binbasi", ustgm: "ustegmen", ogrt: "ogretmen", muh: "muhendis", st: "saint", ste: "sainte", iki: "2", uc: "3", dort: "4", bes: "5", alti: "6", yedi: "7", sekiz: "8", dokuz: "9"};
const adlar = s => { const l = duz(s).split(" ").filter(Boolean); return l.map((t, i) => t === "st" && i === l.length - 1 ? t : KISA[t] || t).filter(t => !TUR.has(t)).map(kok).filter(Boolean); };
// Harf hatası bağışlanmaz: "Sezenler" yazana "Sevenler" gösterilmez, doğru yazım öneri listesinden seçilir. Yalnız sondaki tek harflik ek sayılmaz (Egnatia / Egnatias)
const yakin = (a, b) => a === b || Math.min(a.length, b.length) > 5 && Math.abs(a.length - b.length) === 1 && !/\d/.test(a + b) && (a.startsWith(b) || b.startsWith(a));
// "Atatürk Mah. Bahariye Cad" mahalle adıyla Atatürk Caddesi'ne eşlenmez; yazılanda sokakta da yerin adında da olmayan sözcük kalırsa ("Fevzi Paşa" / "Paşa Sokak") sokak tutmamış sayılır. Ayrı ve bitişik yazım aynıdır ("Malhatun" / "Mal Hatun")
export function sokakUyar(yazilan, sokak, yerler) {
  let h = duz(yazilan).split(" "); const m = Math.max(...["mahalle", "mahallesi", "mah", "mh"].map(t => h.lastIndexOf(t))); if (m > 0 && m < h.length - 1) h = h.slice(m + 1);
  const ta = tipler(h.join(" ")), tb = tipler(sokak); if (ta.size && tb.size && ![...tb].some(t => ta.has(t))) return false;
  const a = adlar(h.join(" ")), b = adlar(sokak), c = duz(yerler).split(" ").filter(t => t.length > 2).map(kok); if (!b.length) return false;
  const kalan = l => !l.some(z => z.length > 2 && !/\d/.test(z) && !c.includes(z)); if (b.every(t => a.some(z => yakin(t, z))) && kalan(a.filter(z => !b.some(t => yakin(t, z))))) return true;
  const bb = b.join(""); if (bb.length > 5 && !/\d/.test(bb)) for (let i = 0; i < a.length; i++) for (let j = i + 1; j <= a.length; j++) if (yakin(a.slice(i, j).join(""), bb) && kalan([...a.slice(0, i), ...a.slice(j)])) return true;
  return false;
}
// Kapı numarası sokağın adındaki sayı olamaz: "5 Ocak Cad 54" için 5 numara değil 54 aranır
export function kapiUyar(yazilan, kapi, sokak) { if (!kapi) return false; const k = (duz(kapi).match(/^\d+/) || [""])[0], n = String(yazilan).match(/\d+/g) || []; (String(sokak || "").match(/\d+/g) || []).forEach(z => { const i = n.indexOf(z); if (i >= 0) n.splice(i, 1); }); return n.includes(k); }
const kodu = t => (String(t || "").match(/(?:^|\D)(\d{5})(?!\d)/) || [])[1] || "";
// Geocode listesinden adresin yeri. d 2: kapı, 1: yalnız sokak ya da kavşağı. Aynı ad ve numara birbirinden 1 km'den uzak iki yerde varsa hangisi olduğu bilinemez: cok
// sec: öneriden seçilen satırın yeri; mahallesi tutan öne geçer, yalnız aynı posta kodundaki, posta kodu yoksa aynı belediyedeki sokak alınır. sec yoksa sokak seçilen yerde (s.x, s.y, ad) olmalıdır: Türkiye'de posta kodunun ilçesi, başka ülkede belediyenin adı ya da en çok 10 km uzaklık
// Uzun caddenin posta kodu "3105, 3106" gibi birden çok olabilir; biri tutması yeter
export function adresSec(l, s, ad, sec) {
  const p = duz(sec).replace(/ /g, ""), o = [], adIlce = Object.values(ILCE).some(z => duz(z) === duz(ad));
  for (const x of l) {
    const a = x.address || {}, k = x.position && x.position.coordinates, tr = a.countryCodeIso2 === "TR", pks = String(a.postalCode || "").split(/\s*,\s*/).filter(Boolean), ils = tr ? pks.map(z => ILCE[z]).filter(Boolean) : [], il = ils.find(z => duz(z) === duz(ad) || sec && (" " + duz(sec) + " ").includes(" " + duz(z) + " ")) || ils[0] || "", yl = [a.municipality, a.municipalitySubdivision, a.neighborhood, a.countrySecondarySubdivision, il].filter(Boolean); if (!k || !Number.isFinite(k[0]) || !Number.isFinite(k[1]) || !a.street) continue;
    const u = s.x === null ? 0 : km(k[0], k[1], s.x, s.y); if (u > CAP / 1000 + 1) continue;
    if (sec) { const pk = pks.map(z => duz(z).replace(/ /g, "")); if (!(/\d{3}/.test(sec) && pk.length ? pk.some(z => p.includes(z)) : yl.some(z => (" " + duz(sec) + " ").includes(" " + duz(z) + " ")))) continue; }
    else if (tr && il && adIlce ? duz(il) !== duz(ad) : u > 10 && !yl.some(z => duz(z) === duz(ad))) continue;
    const st = a.street.split(" & "), z = st.find(z => sokakUyar(s.m, z, [...yl, a.countrySubdivision, ad, a.postalCode, sec].join(" "))); if (z) o.push({k, u, st: z, a, il: il || a.municipalitySubdivision && a.municipality === a.countrySubdivision && a.municipalitySubdivision || a.municipality || "", d: st.length === 1 && kapiUyar(s.m, a.houseNumber, z) ? 2 : 1, kv: st.length > 1});
  }
  const d = Math.max(0, ...o.map(x => x.d)), e = o.filter(x => x.d === d), mh = x => sec && x.a.neighborhood && (" " + duz(sec) + " ").includes(" " + duz(x.a.neighborhood) + " ") ? 0 : 1, q = (d === 2 ? e : e.filter(x => !x.kv).concat(e.filter(x => x.kv))).sort((x, y) => mh(x) - mh(y)); if (!d) return null;
  return {...q[0], cok: q.some(x => km(x.k[0], x.k[1], q[0].k[0], q[0].k[1]) > (d === 2 ? 1 : 3)), hepsi: q};
}
// "300" yazana 300A, 300B, 300/6 ayrı ayrı sıralanmaz, tek satırda yazdığı numara çıkar; birebir aynı numara varsa o kalır
const noSade = (b, hn, sk, m) => { if (!hn || !kapiUyar(m, hn, sk) || (duz(m).match(/\d[\p{L}\d]*/gu) || []).includes(duz(hn).replace(/ .*/, "")) && !/[/ -]/.test(hn)) return b; const i = b.lastIndexOf(hn); return i < 0 ? b : b.slice(0, i) + hn.match(/^\d+/)[0] + b.slice(i + hn.length); };
// Öneri satırının adı yazılanla ilgili mi: 0 adın bir sözcüğü yazılanda geçiyor ya da yarım yazılmış, 1 yalnız harf hatası kadar farklı, 2 ilgisiz ("Ledra" yazana "Lemesou"). Başka alfabedeki ad karşılaştırılamaz, kalır
const harf = (a, b) => { let o = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(o[j] + 1, n[j - 1] + 1, o[j - 1] + (a[i - 1] !== b[j - 1])); o = n; } return o[b.length]; };
const ALF = [/\p{Script=Latin}/u, /\p{Script=Greek}/u, /\p{Script=Cyrillic}/u, /\p{Script=Arabic}/u, /\p{Script=Han}/u, /[\p{Script=Hiragana}\p{Script=Katakana}]/u, /\p{Script=Georgian}/u, /\p{Script=Armenian}/u, /\p{Script=Hebrew}/u];
export function adIlgi(yazilan, sokak) {
  const a = adlar(yazilan), b = adlar(sokak); if (!a.length || !b.length) return 0;
  if (!ALF.some(r => r.test(a.join("")) && r.test(b.join(""))) && !b.some(t => /\d/.test(t))) return 0;
  if (b.some(t => a.some(z => t === z || !/^\d/.test(z) && z.length > 1 && t.startsWith(z) || t.length > 3 && z.startsWith(t)))) return 0;
  const bb = b.join(""); if (bb.length > 4 && (a.join("").includes(bb) || bb.startsWith(a.join("")))) return 0;
  return b.some(t => t.length > 5 && a.some(z => z.length > 5 && z[0] === t[0] && harf(z, t) <= (Math.min(z.length, t.length) > 8 ? 2 : 1))) ? 1 : 2;
}
// TomTom satırındaki sokak ve yerler. Başlık ülkeye göre değişir: Türkiye'de "mahalle, sokak 5", Bulgaristan'da "sokak 5, mahalle", İspanya'da "sokak, 5", Macaristan'da başlık yerleşimdir ve sokak alt satırdadır
const TRAD = /^(Türkiye|Turkey|Türkei|Turquie|Turkije|Turquía|Turchia|Турция|تركيا|土耳其|トルコ)$/;
const MACAR = /^(Hungary|Macaristan|Ungarn|Hongrie|Hongarije|Hungría|Ungheria|Венгрия|المجر|هنغاريا|匈牙利|ハンガリー)$/;
export function satirAc(x, m) {
  const p = x.title.split(", "), e = x.address || {}, al = (Array.isArray(x.subtitles) ? x.subtitles : []).filter(z => typeof z === "string" && z), u = al.length > 1 ? al.pop() : "";
  if ((e.countryCodeIso2 === "HU" || MACAR.test(u)) && al.length) { const [, b, il] = al.shift().match(/^(.*?)(?: \(([^)]*)\))?$/); return {b, yer: [...p, il, ...al.join(", ").split(", ")], u}; }
  let i = e.street ? p.findIndex(z => z.includes(e.street)) : -1; if (i < 0) i = p.length > 1 && adIlgi(m, p[p.length - 1]) === 2 && adIlgi(m, p[0]) === 0 ? 0 : p.length - 1;
  let [b] = p.splice(i, 1); if (e.houseNumber && p[i] === e.houseNumber) b += " " + p.splice(i, 1)[0];
  return {b, yer: [...p, null, ...al.join(", ").split(", ")], u};
}
// Seçilecek satır: b sokak ve kapı, a mahalle, ilçe, posta kodu ve şehir, u ülke. ad: yazıda geçen yer; o yerdekiler öne alınır
export function oneriSec(l, ad, m) {
  const o = l.filter(x => (x.type === "street" || x.type === "address") && typeof x.title === "string").map(x => { const r = satirAc(x, m); return {x, r, g: adIlgi(m, (x.address || {}).street || r.b)}; }).filter(z => z.g < 2).map(({x, r, g}, i) => {
    const e = x.address || {}, b = noSade(r.b, e.houseNumber, e.street, m), il = e.countryCodeIso2 === "TR" || !e.countryCodeIso2 && TRAD.test(r.u) /* yoksa başka ülkenin posta kodu Türkiye ilçesine benzer */ ? ILCE[kodu(r.yer.filter(Boolean).join(" "))] || "" : "", n = r.yer.indexOf(null), ek = e.municipalitySubdivision || il;
    const a = (n < 0 ? [...r.yer, ek] : r.yer.map((z, k) => k === n ? ek : z)).filter(z => typeof z === "string" && z).filter((z, n, h) => h.findIndex(w => duz(w) === duz(z)) === n);
    return {i, g, y: ad && [e.municipality, ...a].some(z => (" " + duz(z || "") + " ").includes(" " + duz(ad) + " ")) ? 0 : 1, b: b.slice(0, 120), a: a.join(", ").slice(0, 160), u: r.u.slice(0, 60), t: x.type === "address" ? 1 : 0}; });
  return o.sort((x, y) => x.g - y.g || x.y - y.y || x.i - y.i).filter((x, i, h) => h.findIndex(z => z.b === x.b && z.a === x.a) === i).slice(0, 6).map(({b, a, u, t}) => ({b, a, u, t}));
}

// Şarjda anlık boş/dolu: resmî açık kaynaktan yalnız sorulan istasyonların ham cevabı geçer; çözümleme telefonda yapılır (ücretsiz planda işlemci süresi 10 ms).
// Kaynağa istasyonun yeri ya da numarası gider, ziyaretçinin IP adresi gitmez. DE listesinde yalnız lisansı yazılı kaynaklar vardır: yeni kaynak eklenmeden önce /ocpdb/api/public/v1/sources'taki lisansına bakılır
const SARJ_DE = "datex2_chargecloud,datex2_e_clearing_net,datex2_ecomovement,datex2_enbw,datex2_ewe,datex2_inergia,datex2_smatrics,datex2_taubert,datex2_tesla,datex2_wirelane";
const SARJ = {
  DE: ([y, x]) => "https://api.mobidata-bw.de/ocpdb/api/public/v1/locations?" + new URLSearchParams({lat: y, lon: x, radius: "80", limit: "30", source_uids: SARJ_DE}),
  NL: ([y, x]) => "https://dotnl.ndw.nu/api/rest/geojson/dynamic-road-status/charge-point-data/v1/features?bbox=" + [x - .0013, y - .0008, x + .0013, y + .0008].map(v => v.toFixed(5)).join(","),
  FI: i => "https://afir.digitraffic.fi/api/charging-network/v1/locations/statuses?id=" + i,
  LT: "https://ev.vialietuva.lt/ocpi/2.3.0/locations", LU: "https://data.public.lu/en/datasets/r/22f9d77a-5138-4b02-b315-15f306b77034",
  FR: "https://proxy.transport.data.gouv.fr/resource/consolidation-nationale-irve-dynamique",
  LV: "https://www.transportdata.gov.lv/api/v1/"
};
class Ham { constructor(m, k) { this.m = m; this.k = k; } }
// Aynı cevap 60 saniye bellekte durur (yalnız bu sunucu kopyasında, veri tabanına yazılmaz). cf: Cloudflare'in ara belleği de en çok 60 saniye tutar; Lüksemburg "bir gün sakla" der ve sık sorana 429 verir
const sarjBel = new Map();
async function sarjAl(url) {
  const n = Date.now(); for (const [k, v] of sarjBel) if (n - v.z > 6e4) sarjBel.delete(k); const b = sarjBel.get(url); if (b) return b.m;
  let r; try { r = await fetch(url, {signal: AbortSignal.timeout(12000), headers: {accept: "*/*", "accept-encoding": "gzip"}, cf: {cacheEverything: true, cacheTtlByStatus: {"200-299": 60, "300-599": 0}}}); if (!r.ok) return null; const m = (await r.text()).trim(); if (m.length > 3e6 || !/^[{<]/.test(m)) return null; if (sarjBel.size < 60) sarjBel.set(url, {z: n, m}); return m; } catch (x) { return null; }
}
// Fransa'nın dosyası büyüktür (10 MB, sıkışık 2 MB): okunmadan, geldiği gibi akıtılır. Süre sınırı yalnız cevabın başlamasınadır
async function sarjAk(url) {
  const c = new AbortController(), z = setTimeout(() => c.abort(), 12000); let r;
  try { r = await fetch(url, {signal: c.signal, headers: {accept: "text/csv", "accept-encoding": "gzip"}, cf: {cacheEverything: true, cacheTtlByStatus: {"200-299": 60, "300-599": 0}}}); } catch (x) { return null; } finally { clearTimeout(z); }
  if (!r.ok || !r.body || !/^text\/csv/.test(r.headers.get("content-type") || "")) { if (r.body) await r.body.cancel(); return null; } return new Ham(r.body, r.headers.get("content-encoding"));
}
// Letonya anahtar ister (gizli değer LV_SARJ, yoksa kapalı) ve dosyanın numarası 15 dakikada bir değişir: önce numara sorulur, sonra dosya alınır. Metne çevrilmeden saklanır (2,7 MB)
async function sarjLv(env) {
  const n = Date.now(), b = sarjBel.get("LV"); if (b && n - b.z <= 6e4) return b.m; const h = {"x-api-key": env.LV_SARJ, "content-type": "application/json"};
  try { let r = await fetch(SARJ.LV + "metadata/file/info", {signal: AbortSignal.timeout(6000), headers: h}); if (!r.ok) return null; const i = (await r.json()).files[0].file_id;
    r = await fetch(SARJ.LV + "get/file/download-file", {method: "POST", signal: AbortSignal.timeout(9000), headers: h, body: JSON.stringify({file_id: String(i)})}); if (!r.ok || !/xml/.test(r.headers.get("content-type") || "")) return null; const m = await r.arrayBuffer(); if (m.byteLength > 1e7) return null; sarjBel.set("LV", {z: n, m}); return m; } catch (x) { return null; }
}

// Harita karesi: büyüklük 9-12, Avrupa ve Türkiye çevresi (boylam -32..46, enlem 27..72) ya da Kuzey Amerika (boylam -170..-50, enlem 14..72)
const kareUyar = k => { const m = typeof k === "string" && k.match(/^(9|1[0-2])\/(\d{1,4})\/(\d{1,4})$/); if (!m) return false; const n = 2 ** m[1], x = m[2] / n * 360 - 180, y = Math.atan(Math.sinh(Math.PI * (1 - 2 * m[3] / n))) * 180 / Math.PI; return String(+m[2]) === m[2] && String(+m[3]) === m[3] && (x >= -33 && x <= 46 && y >= 27 && y <= 73 || x >= -170 && x <= -50 && y >= 14 && y <= 73); };

// Harita görseli: GET /v1/karo/<a|k>/<z>/<x>/<y>, a açık, k koyu. TomTom Orbis raster karo v1; yalnız Avrupa, Türkiye çevresi ve Kuzey Amerika. TomTom'a yalnız karonun numarası gider, ziyaretçinin IP adresi gitmez.
// Karo saklanmaz (TomTom şartı 11.4); yalnız tarayıcıya TomTom'un verdiği süre kadar saklama izni geçer. Ayda 200 bin karo ücretsiz, aşılırsa 429 döner, sayfa çizime döner
const karoUyar = (z, x, y) => { if (z > 18) return false; const n = 2 ** z; if (x >= n || y >= n) return false; if (z < 4) return true; const bati = x / n * 360 - 180, dogu = (x + 1) / n * 360 - 180, en = v => Math.atan(Math.sinh(Math.PI * (1 - 2 * v / n))) * 180 / Math.PI, kuzey = en(y), guney = en(y + 1); return guney <= 75 && kuzey >= 10 && (dogu >= -35 && bati <= 50 && kuzey >= 25 || dogu >= -172 && bati <= -48); };
async function karo(env, istek, b, koyu, z, x, y) {
  if (!env.TOMTOM) throw new Red(404, "kapali"); if (!karoUyar(z, x, y)) throw new Red(400, "karo"); await kota(env, istek, "karo");
  let r; try { r = await fetch(`https://api.tomtom.com/maps/orbis/map-display/tile/${z}/${x}/${y}.png?style=street-${koyu ? "dark" : "light"}&tileSize=512`, {signal: AbortSignal.timeout(8000), headers: {"TomTom-Api-Key": env.TOMTOM, "TomTom-Api-Version": "1"}}); } catch (e) { throw new Red(502, "servis"); }
  if (!r.ok) { if (r.body) await r.body.cancel(); throw r.status === 401 || r.status === 403 ? new Red(404, "kapali") : r.status === 429 ? new Red(429, "dolu") : new Red(502, "servis"); }
  return new Response(r.body, {headers: {...b, "content-type": "image/png", "cache-control": r.headers.get("cache-control") || "no-store"}});
}
// Rota noktası: [enlem, boylam], 5 ondalık
const nokta = p => { if (!Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite) || Math.abs(p[0]) > 80 || Math.abs(p[1]) > 180) throw new Red(400, "yer"); return p.map(v => Math.round(v * 1e5) / 1e5); };

const IS = {
  // Yola çıkmadan önce bir rota seçeneğinin şu anki trafikle süresi (TomTom Orbis Routing v2). o: kalkış, v: varış, a: aradan geçilen en çok 5 nokta (sınır geçişi ya da yolun ortası; TomTom'un yolu seçeneğe benzesin). Yeni rota önerilmez, yalnız süre döner; hiçbir yere yazılmaz.
  // SURE "1" değilse ya da SURE_KAPALI konmuşsa kapalıdır (iş akışı "Yoldayız sunucusu", sure: kapat; siteyi yayımlamak gerekmez)
  async sure(q, env, istek) { if (!env.TOMTOM || env.SURE !== "1" || env.SURE_KAPALI) throw new Red(404, "kapali"); const o = nokta(q.o), v = nokta(q.v), a = q.a === undefined ? [] : q.a; if (!Array.isArray(a) || a.length > 5) throw new Red(400, "a"); const l = [o, ...a.map(nokta), v]; await kota(env, istek, "sure"); let r;
    try { r = await fetch(`https://api.tomtom.com/maps/orbis/routing/calculateRoute/${l.join(":")}/json?traffic=live&routeRepresentation=encodedPolyline`, {signal: AbortSignal.timeout(12000), headers: {"TomTom-Api-Key": env.TOMTOM, "TomTom-Api-Version": "2"}}); } catch (e) { throw new Red(502, "servis"); }
    if (!r.ok) throw r.status === 401 || r.status === 403 ? new Red(404, "kapali") : r.status === 429 ? new Red(429, "dolu") : r.status === 400 ? new Red(422, "yol") : new Red(502, "servis");
    try { const s = (await r.json()).routes[0].summary; if (!Number.isFinite(s.travelTimeInSeconds)) throw 0; return {km: Math.round(s.lengthInMeters / 100) / 10, sn: s.travelTimeInSeconds, gec: s.trafficDelayInSeconds || 0}; } catch (e) { throw new Red(502, "servis"); } },
  // Trafiğe göre rota (TomTom Orbis Routing v2; ayda 20 bin sorgu ücretsiz). o: bulunulan yer, v: varış, y: şu an izlenen yolun en çok 200 noktası (varsa daha hızlısı bunun yanında sorulur).
  // Bulunulan yer TomTom'a gider (IP adresi gitmez), hiçbir yere yazılmaz. Cevap: {r: [{km, sn, gec, p, h, ay}]}; y varsa ilki izlenen yol, ikincisi (varsa) daha iyisi. p: kodlanmış çizgi, h: hassasiyeti, ay: ayrıldığı yer [enlem, boylam]
  async rota(q, env, istek) { if (!env.TOMTOM || env.ROTA !== "1") throw new Red(404, "kapali"); const o = nokta(q.o), v = nokta(q.v); let y = null;
    if (q.y !== undefined) { if (!Array.isArray(q.y) || q.y.length < 2 || q.y.length > 200) throw new Red(400, "y"); y = q.y.map(nokta); }
    await kota(env, istek, "rota"); let r;
    try { r = await fetch(`https://api.tomtom.com/maps/orbis/routing/calculateRoute/${o}:${v}/json?traffic=live&routeRepresentation=encodedPolyline${y ? "&alternativeType=betterRoute&maxAlternatives=1" : ""}`, {method: y ? "POST" : "GET", signal: AbortSignal.timeout(12000), headers: {"TomTom-Api-Key": env.TOMTOM, "TomTom-Api-Version": "2", ...(y ? {"content-type": "application/json"} : {})}, ...(y ? {body: JSON.stringify({supportingPoints: y.map(p => ({latitude: p[0], longitude: p[1]}))})} : {})}); } catch (e) { throw new Red(502, "servis"); }
    if (!r.ok) throw r.status === 401 || r.status === 403 ? new Red(404, "kapali") : r.status === 429 ? new Red(429, "dolu") : r.status === 400 ? new Red(422, "yol") : new Red(502, "servis");
    let l; try { l = (await r.json()).routes.map(t => { const s = t.summary, g = t.legs[0], d = s.deviationPoint; return {km: Math.round(s.lengthInMeters / 100) / 10, sn: s.travelTimeInSeconds, gec: s.trafficDelayInSeconds, p: g.encodedPolyline, h: g.encodedPolylinePrecision, ay: d ? [d.latitude, d.longitude] : null}; }); } catch (e) { throw new Red(502, "servis"); }
    if (!l.length || l.some(t => typeof t.p !== "string")) throw new Red(502, "servis"); return {r: l}; },
  // u: ülke; DE ve NL'de p: en çok 8 istasyonun [enlem, boylam]'ı, FI'de i: en çok 8 resmî istasyon numarası. LT, LU, FR ve LV tek dosyadır, hangi istasyona bakıldığı hiç gelmez. Cevap: DE, NL, FI'de sırayla ham cevapların dizisi (alınamayan null), LT, LU, FR ve LV'de dosyanın kendisi
  async sarj(q, env, istek) {
    if (typeof q.u !== "string" || !Object.hasOwn(SARJ, q.u)) throw new Red(400, "u"); const k = SARJ[q.u]; let l = null;
    if (typeof k === "function") { l = q.u === "FI" ? q.i : q.p; if (!Array.isArray(l) || !l.length || l.length > 8) throw new Red(400, "p");
      l = l.map(p => { if (q.u === "FI") { if (typeof p !== "string" || !/^[\w.:*-]{1,80}$/.test(p)) throw new Red(400, "p"); return p; } if (!Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite) || p[0] < 45 || p[0] > 60 || p[1] < 0 || p[1] > 20) throw new Red(400, "p"); return p.map(v => Math.round(v * 1e5) / 1e5); }); }
    if (q.u === "LV" && !env.LV_SARJ) throw new Red(404, "kapali"); await kota(env, istek, "sarj"); if (q.u === "LV") { const m = await sarjLv(env); if (!m) throw new Red(502, "servis"); return new Ham(m); }
    if (q.u === "FR") { const h = await sarjAk(k); if (!h) throw new Red(502, "servis"); return h; }
    if (!l) { const m = await sarjAl(k); if (m === null) throw new Red(502, "servis"); return new Ham(m); }
    const o = await Promise.all(l.map(p => sarjAl(k(p)))); if (o.every(m => m === null)) throw new Red(502, "servis"); return new Ham("[" + o.map(m => m === null || m[0] !== "{" ? "null" : m).join(",") + "]"); },
  // Yazarken öneri: yalnız sokak ve adres. Yazıda bir yer adı geçiyorsa x, y, u, ad o yerindir ve 40 km çevresinde aranır; geçmiyorsa haritamızdaki bütün ülkelerde
  async sokak(q, env, istek) { if (!env.TOMTOM) throw new Red(404, "kapali"); const s = sokakOku(q), ad = yerAdi(q); await kota(env, istek, "sokak"); const g = {type: "point", coordinates: [s.x, s.y]};
    const l = await tomtom(env, "suggest", "3", s.l, {query: s.m, maxResults: 10, ...(s.x === null ? {} : {preferences: {geometry: g}}), filters: {types: ["street", "address"], countryCodesIso2: s.u ? [s.u] : ulkeler(q.b), ...(s.x === null ? {} : {geometry: {type: "circle", center: g.coordinates, radiusInMeters: CAP}})}});
    return {o: oneriSec(l, ad, s.m)}; },
  // Adresin yeri: t 1 kapı, 0 yalnız sokak; u ülke, i ilçe ya da belediye. Tutmazsa boş, aynı ad birden çok yerdeyse cok döner. İlk sorguda kapı çıkmazsa yer adı olmadan bir kez daha sorulur (yer adı bazen sokak adını bastırır)
  async adres(q, env, istek) { if (!env.TOMTOM) throw new Red(404, "kapali"); const s = sokakOku(q), ad = yerAdi(q), sec = typeof q.sec === "string" ? q.sec.replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, 160) : ""; if (s.x === null && !sec) throw new Red(400, "yer"); await kota(env, istek, "adres");
    const sor = m => tomtom(env, "geocode?" + new URLSearchParams({query: m, countryCodesIso2: s.u || ulkeler(q.b).join(","), maxResults: "10", ...(s.x === null ? {} : {position: s.x.toFixed(2) + "," + s.y.toFixed(2), radiusInMeters: String(CAP)})}), "2", s.l);
    let e = adresSec(await sor(s.m + (sec || ad ? ", " + (sec || ad) : "")), s, ad, sec); if (!sec && ad && (!e || e.d < 2 && /\d/.test(s.m))) { const e2 = adresSec(await sor(s.m), s, ad, ""); if (e2 && (!e || e2.d > e.d)) e = e2; }
    // Arapça, Çince, Japonca ve Rusça yer adı aramayı bazen bozar: bulunmazsa yalnız posta kodu ve Latin harfli kısımla bir kez daha sorulur, sonuç yine seçilen satıra göre denetlenir
    if (!e && sec) { const k = sec.replace(/[\p{Script=Arabic}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Cyrillic}ー]+/gu, " ").replace(/[\s,،]+/g, " ").trim(); if (k !== sec.replace(/[\s,،]+/g, " ").trim()) e = adresSec(await sor(s.m + (k ? ", " + k : "")), s, ad, sec); }
    if (!e) return {}; if (e.cok && !sec) return {cok: 1};
    return {x: e.k[0], y: e.k[1], t: e.d === 2 ? 1 : 0, u: String(e.a.countryCodeIso2 || "").slice(0, 2), i: e.il.slice(0, 80), ad: [...new Set([e.d !== 2 ? e.st : /^(US|CA)$/.test(e.a.countryCodeIso2) ? e.a.houseNumber + " " + e.st /* ABD ve Kanada numarayı öne yazar */ : e.st + " " + e.a.houseNumber, e.a.neighborhood, e.il].filter(Boolean))].join(", ").slice(0, 160)}; },
  // Canlı trafik: k en çok 40 harita karesi, "z/x/y". TomTom Orbis "vector incident tiles" (ayda 200 bin kare ücretsiz; aşılırsa 429 döner, ücret çıkmaz). TomTom'a yalnız kare numarası gider, yanıt hiçbir yere yazılmaz.
  // Yanıt ikilidir: sırayla her kare için 4 bayt uzunluk ve karenin kendisi; 0xFFFFFFFF o kare alınamadı demektir. Kota kare sayar. Ücretsiz Worker bir istekte en çok 50 dış istek yapar, onun için 40
  async trafik(q, env, istek) { if (!env.TOMTOM) throw new Red(404, "kapali"); const l = q.k; if (!Array.isArray(l) || !l.length || l.length > 40 || new Set(l).size !== l.length || !l.every(kareUyar)) throw new Red(400, "k"); await kota(env, istek, "trafik", l.length); let red = 0;
    const p = await Promise.all(l.map(async k => { try { const r = await fetch("https://api.tomtom.com/maps/orbis/traffic/incidents/vector/tile/" + k, {signal: AbortSignal.timeout(15000), headers: {"TomTom-Api-Key": env.TOMTOM, "TomTom-Api-Version": "2"}}); if (r.status === 204) return new Uint8Array(0); if (!r.ok) { red = r.status; return null; } return new Uint8Array(await r.arrayBuffer()); } catch (x) { return null; } }));
    if (p.every(x => !x)) { if (red === 401 || red === 403) throw new Red(404, "kapali"); throw red === 429 ? new Red(429, "dolu") : new Red(502, "servis"); }
    const o = new Uint8Array(p.reduce((n, x) => n + 4 + (x ? x.length : 0), 0)), v = new DataView(o.buffer); let i = 0; for (const x of p) { v.setUint32(i, x ? x.length : 0xffffffff); i += 4; if (x) { o.set(x, i); i += x.length; } } return o; },
  // Grup kurar. j: katılma kanıtı, b: şifreli takma ad ve durum, son: gezinin son günü
  async kur(q, env, istek) { const s = bitis(q.son), b = metin(q.b, 20, 600, "b"), j = await ozet(metin(q.j, 20, 80, "j")); await kota(env, istek, "kur"); const g = rast(9), u = rast(6), t = rast(18);
    await env.DB.batch([env.DB.prepare("INSERT INTO grup (id,j,kur,son,bitis) VALUES (?,?,?,?,?)").bind(g, j, u, q.son, s), env.DB.prepare("INSERT INTO uye (g,u,t,b,onay,sira) VALUES (?,?,?,?,1,0)").bind(g, u, await ozet(t), b),
      env.DB.prepare("INSERT INTO gunluk VALUES (?,1) ON CONFLICT(gun) DO UPDATE SET n=n+1").bind(gunYaz(Date.now()))]); return {g, u, t}; },
  // Davetle katılma isteği: gruptan biri kabul edene kadar hiçbir şey görmez
  async katil(q, env, istek) { const b = metin(q.b, 20, 600, "b"), j = metin(q.j, 20, 80, "j"); await kota(env, istek, "katil"); const g = await grupBul(env, q.g); if (g.j !== await ozet(j)) throw new Red(404, "grup"); const u = rast(6), t = rast(18);
    const r = await env.DB.prepare("INSERT INTO uye (g,u,t,b,onay,sira) SELECT ?1,?2,?3,?4,0,(SELECT COALESCE(MAX(sira),0)+1 FROM uye WHERE g=?1) WHERE (SELECT COUNT(*) FROM uye WHERE g=?1)<?5").bind(g.id, u, await ozet(t), b, UYE_UST).run();
    if (!r.meta.changes) throw new Red(409, "dolu"); return {u, t, n: g.n}; },
  async oku(q, env) { const m = await ben(env, q, false); if (!m.onay) return {onay: 0, son: m.g.son}; const r = await env.DB.prepare("SELECT u,b,onay,CASE WHEN konb>?2 THEN kon END kon FROM uye WHERE g=?1 ORDER BY sira").bind(m.g.id, Date.now()).all(); const w = await env.DB.prepare("SELECT w FROM uye WHERE g=? AND u=?").bind(m.g.id, m.u).first(); return {onay: 1, son: m.g.son, kur: m.g.kur, uye: r.results, n: m.g.n, don: m.g.don, w: w.w}; },
  // Anahtar yenileme: biri ayrılınca kalanlardan biri yeni anahtarı her üye için ayrı şifreler; çevrimdışı üye için zarflar sırayla birikir, üye yeni sürüme geçince silinir. Yalnız sıradaki sürüm kabul edilir; eski davet bağlantısı ve bekleyen istekler düşer
  async anahtar(q, env) { const m = await ben(env, q), n = q.n; if (n !== m.g.n + 1 || n > 200) throw new Red(409, "surum"); const j = await ozet(metin(q.j, 20, 80, "j")), r = await env.DB.prepare("SELECT u FROM uye WHERE g=? AND onay=1").bind(m.g.id).all(), l = q.l;
    if (!l || typeof l !== "object" || Array.isArray(l) || Object.keys(l).length !== r.results.length || !r.results.every(x => Object.hasOwn(l, x.u))) throw new Red(409, "uyeler"); r.results.forEach(x => metin(l[x.u], 20, 600, "l"));
    const x = await env.DB.prepare("UPDATE grup SET n=?,j=?,don=0 WHERE id=? AND n=?").bind(n, j, m.g.id, n - 1).run(); if (!x.meta.changes) throw new Red(409, "surum");
    await env.DB.batch([env.DB.prepare("DELETE FROM uye WHERE g=? AND onay=0").bind(m.g.id), ...r.results.map(y => env.DB.prepare("UPDATE uye SET w=COALESCE(w||' ','')||? WHERE g=? AND u=?").bind(l[y.u], m.g.id, y.u))]); return {}; },
  async durum(q, env) { const m = await ben(env, q, false); await env.DB.prepare("UPDATE uye SET b=? WHERE g=? AND u=?").bind(metin(q.b, 20, 600, "b"), m.g.id, m.u).run(); if (q.n === m.g.n) await env.DB.prepare("UPDATE uye SET w=NULL WHERE g=? AND u=?").bind(m.g.id, m.u).run(); return {}; },
  // Şifreli son konum: her yenisi eskisinin üstüne yazılır; b: null paylaşımı durdurur. bit: paylaşımın biteceği an, en çok 24 saat sonra; o an gelince sunucu kendisi siler
  async konum(q, env) { const m = await ben(env, q); if (q.b === null) { await env.DB.prepare("UPDATE uye SET kon=NULL,konb=NULL WHERE g=? AND u=?").bind(m.g.id, m.u).run(); return {}; }
    if (!Number.isInteger(q.bit) || q.bit <= Date.now() || q.bit > Date.now() + 24.1 * 36e5) throw new Red(400, "bit"); await env.DB.prepare("UPDATE uye SET kon=?,konb=? WHERE g=? AND u=?").bind(metin(q.b, 20, 300, "b"), q.bit, m.g.id, m.u).run(); return {}; },
  // Kabul: gruptaki herkes. Çıkarma: bekleyeni herkes geri çevirebilir, gruptakini yalnız kuran çıkarır
  async kabul(q, env) { const m = await ben(env, q); await env.DB.prepare("UPDATE uye SET onay=1 WHERE g=? AND u=?").bind(m.g.id, metin(q.kim, 4, 40, "kim")).run(); return {}; },
  async cikar(q, env) { const m = await ben(env, q), r = await env.DB.prepare("SELECT onay FROM uye WHERE g=? AND u=?").bind(m.g.id, metin(q.kim, 4, 40, "kim")).first(); if (r && r.onay && m.g.kur !== m.u) throw new Red(403, "kuran"); await env.DB.prepare("DELETE FROM uye WHERE g=? AND u=? AND u<>?").bind(m.g.id, q.kim, m.u).run(); if (r && r.onay && q.kim !== m.u) await don(env, m.g.id); return {}; },
  async tarih(q, env) { const s = bitis(q.son), m = await ben(env, q); if (m.g.kur !== m.u) throw new Red(403, "kuran"); await env.DB.prepare("UPDATE grup SET son=?,bitis=? WHERE id=?").bind(q.son, s, m.g.id).run(); return {}; },
  // Ayrılan kişinin satırı hemen silinir; kuran ayrılırsa grup sıradaki üyeye geçer, onaylı üye kalmazsa grup da silinir
  async cik(q, env) { const m = await ben(env, q, false); await env.DB.prepare("DELETE FROM uye WHERE g=? AND u=?").bind(m.g.id, m.u).run(); if (m.onay) { const r = await env.DB.prepare("SELECT u FROM uye WHERE g=? AND onay=1 ORDER BY sira LIMIT 1").bind(m.g.id).first(); if (!r) await grupSil(env, m.g.id); else await don(env, m.g.id); if (r && m.g.kur === m.u) await env.DB.prepare("UPDATE grup SET kur=? WHERE id=?").bind(r.u, m.g.id).run(); } return {}; },
  async sil(q, env) { const m = await ben(env, q); if (m.g.kur !== m.u) throw new Red(403, "kuran"); await grupSil(env, m.g.id); return {}; },
  // Sınır ölçümü. k: kapı, y: girilen ülke, s: pasaport kuyruğu (ab | diger), a: araç (a | m), dk: dakika, once: kaç dakika önce geçti (internetsiz bekleyen ölçüm)
  async olcum(q, env, istek) { const k = KAPILAR[metin(q.k, 2, 30, "k")]; if (!Array.isArray(k) || k.slice(0, 2).indexOf(q.y) < 0) throw new Red(400, "k"); if (q.s !== "ab" && q.s !== "diger" || q.a !== "a" && q.a !== "m") throw new Red(400, "s");
    if (!Number.isInteger(q.dk) || q.dk < 2 || q.dk > 1440) throw new Red(400, "dk"); if (!Number.isInteger(q.once) || q.once < 0 || q.once > 1440) throw new Red(400, "once"); const n = metin(q.n, 12, 40, "n"), h = await kota(env, istek, "olcum");
    const z = Math.floor((Date.now() - q.once * 6e4) / 3e5) * 3e5; await env.DB.prepare("INSERT OR IGNORE INTO olcum VALUES (?,?,?,?,?,?,?,?)").bind(n, q.k, q.y, q.s, q.a, q.dk, z, h).run(); return {}; },
  // Yol uyarısı. t: kaza | cisim, x y: boylam enlem (üç ondalığa, yaklaşık 100 m'ye yuvarlanır), yon: gidiş yönü 0-359 ya da null. Serbest metin yoktur. 500 m içindeki aynı tür uyarı yeni kayıt açmaz, onu doğrular
  async uyari(q, env, istek) { if (!env.UYARI) throw new Red(404, "yol"); if (q.t !== "kaza" && q.t !== "cisim") throw new Red(400, "t"); if (!Number.isFinite(q.x) || !Number.isFinite(q.y) || Math.abs(q.x) > 180 || Math.abs(q.y) > 85) throw new Red(400, "yer"); if (q.yon !== null && !(Number.isInteger(q.yon) && q.yon >= 0 && q.yon < 360)) throw new Red(400, "yon");
    const h = await kota(env, istek, "uyari"), x = Math.round(q.x * 1e3) / 1e3, y = Math.round(q.y * 1e3) / 1e3, l = (await env.DB.prepare("SELECT i,x,y,yon FROM uyari WHERE t=? AND z>? AND y BETWEEN ? AND ?").bind(q.t, Date.now() - UYARI, y - .005, y + .005).all()).results;
    const e = l.find(u => km(x, y, u.x, u.y) <= .5 && (u.yon === null || q.yon === null || Math.abs((u.yon - q.yon + 540) % 360 - 180) <= 90)), i = e ? e.i : rast(6); if (!e) await env.DB.prepare("INSERT INTO uyari VALUES (?,?,?,?,?,?)").bind(i, q.t, x, y, q.yon, Date.now()).run(); await oyla(env, i, h, 1); return {i}; },
  async oy(q, env, istek) { if (!env.UYARI) throw new Red(404, "yol"); const i = metin(q.i, 6, 12, "i"); if (q.v !== 0 && q.v !== 1) throw new Red(400, "v"); const h = await kota(env, istek, "oy"); if (!await env.DB.prepare("SELECT i FROM uyari WHERE i=? AND z>?").bind(i, Date.now() - UYARI).first()) throw new Red(404, "uyari"); await oyla(env, i, h, q.v); return {}; }
};
// En az ESIK ayrı ağdan bildirilen uyarı herkese görünür, tek bildirim yayımlanmaz. Bütün uyarılar tek listede verilir: hangi yola bakıldığı sunucuya hiç gelmez. n: kaç ayrı ağ bildirdi
const uyarilar = async env => ({t: Date.now(), u: (await env.DB.prepare("SELECT * FROM (SELECT i,t,x,y,yon,z,(SELECT COUNT(*) FROM oy WHERE oy.i=uyari.i AND v=1) n FROM uyari WHERE z>?) WHERE n>=? ORDER BY z DESC LIMIT 2000").bind(Date.now() - UYARI, ESIK).all()).results});
// Son iki saatin ölçümleri: en az 5 ölçüm ve 3 ayrı ağ yoksa süre verilmez, yalnız kaç ölçüm olduğu
async function sinir(env) {
  const r = await env.DB.prepare("SELECT k,y,s,a,dk,z,ag FROM olcum WHERE z>? ORDER BY dk").bind(Date.now() - PENCERE).all(), g = {}, o = {};
  r.results.forEach(x => { const a = [x.k, x.y, x.s, x.a].join("|"); (g[a] = g[a] || []).push(x); });
  for (const a in g) { const l = g[a], n = l.length, ok = n >= EN_AZ && new Set(l.map(x => x.ag)).size >= EN_AZ_AG; o[a] = ok ? {n, dk: Math.round((l[(n - 1) >> 1].dk + l[n >> 1].dk) / 2), z: Math.max(...l.map(x => x.z))} : {n: Math.min(n, EN_AZ - 1)}; }
  return {t: Date.now(), k: o};
}
export async function temizle(env, simdi = Date.now()) {
  const eski = gunYaz(simdi - GUN);
  await env.DB.batch([env.DB.prepare("DELETE FROM uye WHERE g IN (SELECT id FROM grup WHERE bitis<=?)").bind(simdi), env.DB.prepare("DELETE FROM grup WHERE bitis<=?").bind(simdi),
    env.DB.prepare("DELETE FROM sayac WHERE gun<?").bind(eski), env.DB.prepare("DELETE FROM tuz WHERE gun<?").bind(eski), env.DB.prepare("DELETE FROM gunluk WHERE gun<?").bind(gunYaz(simdi - 400 * GUN)),
    // ağ özeti 23 saatte silinir (temizlik 15 dakikada bir çalışır), ölçümün saati yuvarlanır; ölçüm bir yıl sonra tümden silinir
    env.DB.prepare("UPDATE olcum SET ag=NULL, z=z-z%3600000 WHERE ag IS NOT NULL AND z<=?").bind(simdi - 23 * 36e5), env.DB.prepare("DELETE FROM olcum WHERE z<=?").bind(simdi - 365 * GUN),
    env.DB.prepare("UPDATE uye SET kon=NULL,konb=NULL WHERE konb<=?").bind(simdi), env.DB.prepare("DELETE FROM uyari WHERE z<=?").bind(simdi - UYARI), env.DB.prepare("DELETE FROM oy WHERE i NOT IN (SELECT i FROM uyari)")]);
}
export default {
  async fetch(istek, env) {
    const kok = istek.headers.get("origin") || "", izin = (env.KOKEN || "").split(",").includes(kok), b = {"content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff", vary: "Origin", ...(izin ? {"access-control-allow-origin": kok} : {})};
    const cevap = (o, s = 200) => o instanceof Ham ? new Response(o.m, {status: s, headers: {...b, "content-type": "text/plain; charset=utf-8", ...(o.k ? {"content-encoding": o.k} : {})}}) : new Response(JSON.stringify(o), {status: s, headers: b});
    try {
      const yol = new URL(istek.url).pathname;
      if (istek.method === "GET" && yol === "/v1/sinir") return cevap(await sinir(env));
      if (istek.method === "GET" && yol === "/v1/uyari" && env.UYARI) return cevap(await uyarilar(env));
      if (!izin) throw new Red(403, "koken");
      const k = istek.method === "GET" && yol.match(/^\/v1\/karo\/([ak])\/(\d{1,2})\/(\d{1,6})\/(\d{1,6})$/); if (k) return await karo(env, istek, b, k[1] === "k", +k[2], +k[3], +k[4]);
      if (istek.method !== "POST") throw new Red(405, "yontem");
      const ad = yol.replace(/^\/v1\//, ""); if (!Object.hasOwn(IS, ad)) throw new Red(404, "yol");
      const h = await istek.text(); if (h.length > 9000) throw new Red(413, "uzun"); let q; try { q = JSON.parse(h); } catch (x) { throw new Red(400, "json"); } if (!q || typeof q !== "object" || Array.isArray(q)) throw new Red(400, "json");
      const o = await IS[ad](q, env, istek); return o instanceof Uint8Array ? new Response(o, {headers: {...b, "content-type": "application/vnd.mapbox-vector-tile"}}) : cevap(o);
    } catch (x) { return x instanceof Red ? cevap({hata: x.message}, x.kod) : cevap({hata: "sunucu"}, 500); }
  },
  async scheduled(olay, env) { await temizle(env); }
};
