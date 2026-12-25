// Yoldayız sunucusu testi: yetki, onay, silme süresi, ölçüm eşiği, kötüye kullanım (25.12.2026). node kaynak/test/yol-sunucu-test.js
// ADRES=http://127.0.0.1:8787 verilirse çalışan gerçek ortama (wrangler dev) karşı koşar; veritabanına bakan adımlar atlanır.
const {baslat} = require("./yol-sunucu-d1.js"), hata = [], K = "https://verotrip.com"; let say = 0;
const de = (ad, ok) => { say++; if (!ok) hata.push(ad); };
(async () => {
  const s = process.env.ADRES ? {adres: process.env.ADRES} : await baslat(K), gun = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10), J = "k".repeat(43), B = x => (x + "_").padEnd(40, "x");
  const cag = async (is, g, o = {}) => { const r = await fetch(s.adres + "/v1/" + is, {method: o.m || "POST", headers: {origin: o.k === undefined ? K : o.k, "x-ip": o.ip || "1.1.1.1", "content-type": "text/plain"}, body: o.m === "GET" ? undefined : typeof g === "string" ? g : JSON.stringify(g)}); return {s: r.status, g: await r.json(), h: r.headers}; };
  // grup: kur, iste, kabul et
  const a = await cag("kur", {son: gun(3), j: J, b: B("ayse")}), A = a.g; de("grup kurulur", a.s === 200 && A.g && A.u && A.t); de("izinli kökene CORS başlığı", a.h.get("access-control-allow-origin") === K);
  de("yabancı köken reddedilir", (await cag("kur", {son: gun(3), j: J, b: B("x")}, {k: "https://kotu.example"})).s === 403);
  de("yanlış davetle katılınmaz", (await cag("katil", {g: A.g, j: "z".repeat(43), b: B("x")})).s === 404);
  const c = await cag("katil", {g: A.g, j: J, b: B("can")}), C = {g: A.g, ...c.g}, bekler = await cag("oku", C); de("katılma isteği alınır", c.s === 200); de("onaysız kişi üyeleri görmez", bekler.g.onay === 0 && !bekler.g.uye && !JSON.stringify(bekler.g).includes("ayse"));
  de("onaysız kişi kabul edemez", (await cag("kabul", {...C, kim: C.u})).s === 403); de("onaysız kişi çıkaramaz", (await cag("cikar", {...C, kim: A.u})).s === 403);
  de("üye beklediğini görür", (await cag("oku", A)).g.uye.some(x => x.u === C.u && x.onay === 0)); de("kabul", (await cag("kabul", {...A, kim: C.u})).s === 200);
  await cag("durum", {...C, b: B("can-sirada")}); const o = (await cag("oku", A)).g; de("durum gruba görünür", o.uye.length === 2 && o.uye[1].b.startsWith("can-sirada") && o.uye[1].onay === 1); de("üye anahtarı dışarı verilmez", !JSON.stringify(o).includes('"t"'));
  de("yanlış anahtar", (await cag("oku", {...C, t: "y".repeat(24)})).s === 404); de("başkasının adına durum yazılamaz", (await cag("durum", {...C, u: A.u, b: B("sahte")})).s === 404);
  const D2 = (await cag("kur", {son: gun(3), j: J, b: B("baska")})).g; de("başka grubun üyesi okuyamaz", (await cag("oku", {...D2, g: A.g})).s === 404);
  de("kuran olmayan silemez", (await cag("sil", C)).s === 403); de("kuran olmayan tarih değiştiremez", (await cag("tarih", {...C, son: gun(5)})).s === 403); de("kuran olmayan üyeyi çıkaramaz", (await cag("cikar", {...C, kim: A.u})).s === 403);
  de("tarih uzar", (await cag("tarih", {...A, son: gun(9)})).s === 200 && (await cag("oku", C)).g.son === gun(9)); for (const t of [gun(90), gun(-9), "2027-02-31", "yarın", 5]) de("geçersiz tarih " + t, (await cag("tarih", {...A, son: t})).s === 400);
  await cag("cik", A); const d = (await cag("oku", C)).g; de("kuran ayrılınca grup sıradakine geçer", d.kur === C.u && d.uye.length === 1); de("ayrılan okuyamaz", (await cag("oku", A)).s === 404);
  const E = (await cag("katil", {g: A.g, j: J, b: B("eda")})).g; await cag("kabul", {...C, kim: E.u}); de("kuran üyeyi çıkarır", (await cag("cikar", {...C, kim: E.u})).s === 200 && (await cag("oku", {g: A.g, ...E})).s === 404); await cag("cikar", {...C, kim: C.u}); de("kuran kendini çıkaramaz", (await cag("oku", C)).s === 200);
  for (let i = 0; i < 11; i++) await cag("katil", {g: A.g, j: J, b: B("dolgu")}); de("12 kişiden sonra dolu", (await cag("katil", {g: A.g, j: J, b: B("fazla")})).s === 409);
  de("silinen grup yok olur", (await cag("sil", C)).s === 200 && (await cag("oku", C)).s === 404); const Y = (await cag("kur", {son: gun(1), j: J, b: B("yalniz")})).g; await cag("cik", Y); de("son kişi çıkınca grup silinir", (await cag("katil", {g: Y.g, j: J, b: B("x")})).s === 404);
  for (const [ad, g, k] of [["bozuk json", "{", 400], ["dizi", "[]", 400], ["null", "null", 400], ["uzun gövde", JSON.stringify({x: "a".repeat(3000)}), 413], ["html takma ad", {son: gun(1), j: J, b: "<img src=x onerror=alert(1)>zzz"}, 400], ["eksik alan", {son: gun(1)}, 400]]) de(ad, (await cag("kur", g)).s === k);
  de("bilinmeyen yol", (await cag("constructor", {})).s === 404); de("GET ile işlem yok", (await cag("oku", {}, {m: "GET"})).s === 405);
  // sınır ölçümü
  let n = 0; const olc = (dk, ip, ek) => cag("olcum", {n: "olcum-numara-" + (++n), k: "ipsala", y: "GR", s: "diger", a: "a", dk, once: 0, ...ek}, {ip}), bak = async () => (await cag("sinir", null, {m: "GET", k: "https://baska.example"}));
  for (const dk of [40, 60, 50, 90]) await olc(dk, "2.2.2." + dk); let q = (await bak()).g.k["ipsala|GR|diger|a"]; de("dört ölçümde süre verilmez", q && q.n === 4 && q.dk === undefined);
  de("aynı ölçüm iki kez sayılmaz", (await olc(70, "2.2.2.9", {n: "olcum-numara-1"})).s === 200 && (await bak()).g.k["ipsala|GR|diger|a"].dk === undefined);
  await olc(70, "2.2.2.70"); q = (await bak()).g.k["ipsala|GR|diger|a"]; if (s.db) de("beşinci ölçümde ortanca", q.n === 5 && q.dk === 60 && Date.now() - q.z < 6e5); de("ağ özeti dışarı verilmez", !/"ag"|2\.2\.2/.test(JSON.stringify((await bak()).g)));
  for (let i = 0; i < 6; i++) await olc(500, "3.3.3.3", {k: "kapikule", y: "BG"}); de("tek ağdan gelen ölçümler süre olmaz", (await bak()).g.k["kapikule|BG|diger|a"].dk === undefined);
  for (const [ad, ek] of [["bilinmeyen kapı", {k: "olmayan"}], ["_not kapı değil", {k: "_not"}], ["yanlış ülke", {y: "FR"}], ["bir dakika", {dk: 1}], ["metin dakika", {dk: "50"}], ["bir günden uzun", {dk: 2000}], ["gelecek", {once: -5}], ["kuyruk", {s: "x"}]]) de("ölçüm: " + ad, (await olc(30, "4.4.4.4", ek)).s === 400);
  if (s.db) {
    for (let i = 0; i < 70; i++) q = await olc(30, "5.5.5.5", {k: "roszke", y: "RS"}); de("günlük kota", q.s === 429); for (let i = 0; i < 70; i++) q = await olc(30, "2a00:1:2:3::" + i, {k: "roszke", y: "RS"}); de("IPv6 /64 tek ağ sayılır", q.s === 429);
    const dok = JSON.stringify([..."grup uye olcum sayac tuz".split(" ")].map(t => s.db.prepare("SELECT * FROM " + t).all())); de("açık IP hiçbir tabloda yok", !/2\.2\.2\.|5\.5\.5|2a00/.test(dok)); de("davet kanıtı ve üye anahtarı açık yazılmaz", !dok.includes(J) && !dok.includes(D2.t));
    const Z = (await cag("kur", {son: gun(0), j: J, b: B("z")}, {ip: "9.9.9.9"})).g, son = Date.parse(gun(0) + "T00:00:00Z") + 864e5, var_ = () => s.db.prepare("SELECT COUNT(*) n FROM grup WHERE id=?").get(Z.g).n + s.db.prepare("SELECT COUNT(*) n FROM uye WHERE g=?").get(Z.g).n;
    await s.temizle(son + 11 * 36e5); de("son günden 11 saat sonra durur", var_() === 2); await s.temizle(son + 13 * 36e5); de("son günden sonra 24 saat içinde silinir", var_() === 0);
    await s.temizle(Date.now() + 24 * 36e5); de("ağ özeti 24 saatte silinir", s.db.prepare("SELECT COUNT(*) n FROM olcum WHERE ag IS NOT NULL").get().n === 0 && s.db.prepare("SELECT COUNT(*) n FROM olcum").get().n > 0); await s.temizle(Date.now() + 48 * 36e5); de("tuz ve sayaç 48 saatte silinir", s.db.prepare("SELECT (SELECT COUNT(*) FROM tuz)+(SELECT COUNT(*) FROM sayac) n").get().n === 0);
    await s.temizle(Date.now() + 366 * 864e5); de("ölçüm bir yılda silinir", s.db.prepare("SELECT COUNT(*) n FROM olcum").get().n === 0); s.kapat();
  }
  console.log(hata.length ? "Yoldayız sunucu testi: " + hata.length + " hata\n- " + hata.join("\n- ") : "Yoldayız sunucu testi temiz (" + say + " denetim)"); process.exit(hata.length ? 1 : 0);
})();
