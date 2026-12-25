// Yoldayız sunucusu: arkadaş grubu, sınır bekleme süresi ve isimsiz yol uyarıları (Cloudflare Workers + D1; aynı kod calistir.mjs ile herhangi bir Node sunucusunda da çalışır).
// Bütün istekler POST + JSON gövde (önkontrol isteği doğmasın diye text/plain), GET /v1/sinir ve GET /v1/uyari herkese açık.
// Takma ad, durum ve konum telefonda şifrelenir; bu kod onları okuyamaz. Kurulum: OKU.md. Test: kaynak/test/yol-sunucu-test.js
import KAPILAR from "../kapilar.json" with {type: "json"};
const GUN = 864e5, UYE_UST = 12, PENCERE = 2 * 36e5, EN_AZ = 5, EN_AZ_AG = 3, ESIK = 2, SINIR = {kur: 30, katil: 60, olcum: 60, uyari: 10, oy: 60, sokak: 150, adres: 40}, UYARI = 2 * 36e5;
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
async function kota(env, istek, is) {
  const x = await ag(env, istek), r = await env.DB.prepare("INSERT INTO sayac VALUES (?,?,1) ON CONFLICT(a) DO UPDATE SET n=n+1 RETURNING n").bind(is + x.h, x.gun).first();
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
const sokakOku = (q, enAz) => { const m = typeof q.q === "string" ? q.q.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim() : ""; if (m.length < enAz || m.length > 120) throw new Red(400, "q"); if (!Number.isFinite(q.x) || !Number.isFinite(q.y) || Math.abs(q.x) > 180 || Math.abs(q.y) > 85) throw new Red(400, "yer"); if (typeof q.u !== "string" || !/^[A-Z]{2}$/.test(q.u)) throw new Red(400, "u"); if (!Object.hasOwn(DIL, q.l)) throw new Red(400, "l"); return {m, x: Math.round(q.x * 100) / 100, y: Math.round(q.y * 100) / 100, u: q.u, l: DIL[q.l]}; };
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
const kok = t => t.replace(/(strasse|str|straat|gatan|vagen|vej|gade|gata|weg|platz)$/, ""), yakin = (a, b) => { if (a === b) return true; if (a.length < 5 || b.length < 5 || /\d/.test(a + b)) return false; if (a.startsWith(b) || b.startsWith(a)) return true; if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (a[i] === b[i] && i < a.length) i++; return [[1, 1], [1, 0], [0, 1]].some(z => a.slice(i + z[0]) === b.slice(i + z[1])) || a.slice(i, i + 2) === b[i + 1] + b[i] && a.slice(i + 2) === b.slice(i + 2); };
// "Atatürk Mah. Bahariye Cad" mahalle adıyla Atatürk Caddesi'ne eşlenmez; yazılanda sokakta da yerin adında da olmayan sözcük kalırsa ("Fevzi Paşa" / "Paşa Sokak") sokak tutmamış sayılır
export function sokakUyar(yazilan, sokak, yerler) { let a = duz(yazilan).split(" "); const m = Math.max(...["mahalle", "mahallesi", "mah", "mh"].map(t => a.lastIndexOf(t))); if (m > 0 && m < a.length - 1) a = a.slice(m + 1); a = a.map(kok).filter(Boolean); const b = duz(sokak).split(" ").filter(t => t && !TUR.has(t)).map(kok).filter(Boolean), c = duz(yerler).split(" ").map(kok);
  return b.length > 0 && b.every(t => a.some(z => yakin(t, z))) && !a.some(z => z.length > 2 && !/\d/.test(z) && !TUR.has(z) && !b.some(t => yakin(t, z)) && !c.some(t => t.length > 2 && yakin(t, z))); }
export function kapiUyar(yazilan, kapi) { if (!kapi) return false; const k = duz(kapi).split(" ")[0], n = String(yazilan).match(/\d+/g) || []; return n.length > 0 && n.includes((k.match(/^\d+/) || [""])[0]); }

const IS = {
  // Yazarken öneri: yalnız sokak ve adres, seçilen yerin merkezine 40 km içinde. b: sokak ve kapı, a: mahalle, ilçe, posta kodu, şehir. Seçilen ilçedekiler öne alınır
  async sokak(q, env, istek) { if (!env.TOMTOM) throw new Red(404, "kapali"); const s = sokakOku(q, 3), ad = yerAdi(q); await kota(env, istek, "sokak"); const g = {type: "point", coordinates: [s.x, s.y]};
    const l = await tomtom(env, "suggest", "3", s.l, {query: s.m, maxResults: 10, preferences: {geometry: g}, filters: {types: ["street", "address"], countryCodesIso2: [s.u], geometry: {type: "circle", center: g.coordinates, radiusInMeters: CAP}}});
    const o = l.filter(x => (x.type === "street" || x.type === "address") && typeof x.title === "string").map((x, i) => { const p = x.title.split(", "), b = p.pop(), e = x.address || {}, a = [...new Set([...p, e.municipalitySubdivision, ...String((x.subtitles || [])[0] || "").split(", ")].filter(z => typeof z === "string" && z))]; return {i, y: ad && [e.municipality, ...a].some(z => (" " + duz(z || "") + " ").includes(" " + duz(ad) + " ")) ? 0 : 1, b: b.slice(0, 120), a: a.join(", ").slice(0, 120), t: x.type === "address" ? 1 : 0}; });
    return {o: o.sort((x, y) => x.y - y.y || x.i - y.i).filter((x, i, h) => h.findIndex(z => z.b === x.b && z.a === x.a) === i).slice(0, 5).map(x => ({b: x.b, a: x.a, t: x.t}))}; },
  // Adresin yeri. t: 1 kapı, 0 yalnız sokak. Sokak adı yazılanla uyuşmuyorsa ya da 10 km'den uzakta ve seçilen yerin sınırları dışındaysa boş döner.
  // sec: öneriden seçilen satırın a alanı; o zaman yalnız aynı posta kodundaki (yoksa aynı ilçedeki) sokak kabul edilir
  async adres(q, env, istek) { if (!env.TOMTOM) throw new Red(404, "kapali"); const s = sokakOku(q, 3), ad = yerAdi(q), sec = typeof q.sec === "string" ? q.sec.replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, 120) : ""; await kota(env, istek, "adres");
    const p = duz(sec).replace(/ /g, ""), l = await tomtom(env, "geocode?" + new URLSearchParams({query: s.m + (sec || ad ? ", " + (sec || ad) : ""), countryCodesIso2: s.u, maxResults: "10", position: s.x + "," + s.y, radiusInMeters: String(CAP)}), "2", s.l), uy = l.filter(x => { const a = x.address || {}, k = x.position && x.position.coordinates, yl = [a.municipality, a.municipalitySubdivision, a.neighborhood, a.countrySecondarySubdivision].filter(Boolean); if (!k || !Number.isFinite(k[0]) || !Number.isFinite(k[1]) || !a.street) return false; const u = km(k[0], k[1], s.x, s.y); if (u > CAP / 1000 + 1) return false;
      if (sec) { const pk = duz(a.postalCode).replace(/ /g, ""); return (/\d{3}/.test(sec) && pk ? p.includes(pk) : yl.some(z => (" " + duz(sec) + " ").includes(" " + duz(z) + " "))) && sokakUyar(s.m, a.street); }
      return (u <= 10 || ad && [...yl, a.countrySubdivision].some(z => duz(z) === duz(ad))) && sokakUyar(s.m, a.street, [...yl, a.countrySubdivision, ad, a.postalCode].join(" ")); });
    const e = uy.find(x => kapiUyar(s.m, x.address.houseNumber)) || uy[0]; if (!e) return {}; const k = kapiUyar(s.m, e.address.houseNumber);
    return {x: e.position.coordinates[0], y: e.position.coordinates[1], t: k ? 1 : 0, ad: [...new Set([e.address.street + (k ? " " + e.address.houseNumber : ""), e.address.neighborhood, e.address.municipalitySubdivision || e.address.municipality].filter(Boolean))].join(", ").slice(0, 160)}; },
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
  // Şifreli son konum: her yenisi eskisinin üstüne yazılır; b: null paylaşımı durdurur. bit: paylaşımın biteceği an, en çok 12 saat sonra; o an gelince sunucu kendisi siler
  async konum(q, env) { const m = await ben(env, q); if (q.b === null) { await env.DB.prepare("UPDATE uye SET kon=NULL,konb=NULL WHERE g=? AND u=?").bind(m.g.id, m.u).run(); return {}; }
    if (!Number.isInteger(q.bit) || q.bit <= Date.now() || q.bit > Date.now() + 12.1 * 36e5) throw new Red(400, "bit"); await env.DB.prepare("UPDATE uye SET kon=?,konb=? WHERE g=? AND u=?").bind(metin(q.b, 20, 300, "b"), q.bit, m.g.id, m.u).run(); return {}; },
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
    const cevap = (o, s = 200) => new Response(JSON.stringify(o), {status: s, headers: b});
    try {
      const yol = new URL(istek.url).pathname;
      if (istek.method === "GET" && yol === "/v1/sinir") return cevap(await sinir(env));
      if (istek.method === "GET" && yol === "/v1/uyari" && env.UYARI) return cevap(await uyarilar(env));
      if (!izin) throw new Red(403, "koken"); if (istek.method !== "POST") throw new Red(405, "yontem");
      const ad = yol.replace(/^\/v1\//, ""); if (!Object.hasOwn(IS, ad)) throw new Red(404, "yol");
      const h = await istek.text(); if (h.length > 9000) throw new Red(413, "uzun"); let q; try { q = JSON.parse(h); } catch (x) { throw new Red(400, "json"); } if (!q || typeof q !== "object" || Array.isArray(q)) throw new Red(400, "json");
      return cevap(await IS[ad](q, env, istek));
    } catch (x) { return x instanceof Red ? cevap({hata: x.message}, x.kod) : cevap({hata: "sunucu"}, 500); }
  },
  async scheduled(olay, env) { await temizle(env); }
};
