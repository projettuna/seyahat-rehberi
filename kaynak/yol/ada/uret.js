// Yoldayız: adalar, Monako ve ana ağın uzak kaldığı kıyılar için ek yollar ve feribot hatları (25.12.2026) → veri/yol/ada.json.
// ag.json'a dokunmaz: sayfa bu dosyayı yüklenirken ağın sonuna ekler (rota.js adaEkle). ag.json değişirse yeniden üretilir; "n" uymazsa sayfa eki yok sayar.
// Kullanım: node kaynak/yol/ada/uret.js <depo> <ham.json>     ham.json: Overture Maps ulaşım verisi (OpenStreetMap, ODbL), nasıl çıkarıldığı OKU.md'de
// Çıktı: {n:[ag.json düğüm, kenar sayısı], u:[ag.json'da olmayan ülkeler], kap:[ag.json'da artık sefer olmayan feribot kenarları],  h:[ilk kenar, [km başına maliyet × 10 ya da 0]], s:[[ülke sırası, boylam, enlem, [11 dilde ad], anahtar]…], d:[…], e:[…]}; d ve e biçimi ag.json ile aynı, koordinat 0,001 derece. Kenar türü 2: araba alan feribot, 5: araba aldığı doğrulanamayan feribot, 6: yalnız yazın işleyen arabalı feribot. bk: [[e sırası, sefer olmayan ilk gün, son gün]…] duyurulmuş bakım. sz: [[e sırası, sezonun ilk günü, son günü ya da 0]…] kışın durmuş, sezonu duyurulmuş hat.
const fs = require("fs"), path = require("path"), [R, HAM] = process.argv.slice(2);
const M = new Function(fs.readFileSync(path.join(__dirname, "..", "rota.js"), "utf8") + ";return{agHazir,yakinYol,bagla}")();
// Hatların 25.12.2026'da işletmeci ve sefer sitelerinden yapılan ikinci kontrolü (kaynaklar OKU.md'de)
// ag.json'da (Natural Earth) çizili ama artık araba taşımayan ya da hiç olmayan hatlar: kenar sırası. ag.json'a dokunulmaz, sayfa bu kenarlardan geçmez.
const KAPA = [407, 494, 601, 748, 1031, 1050, 1180, 2414, 1482, 1939, 2172, 2284, 2319, 2495, 2607, 2620, 3393, 3616, 3897, 4433, 4536, 4571, 4692, 4747, 5040, 5635, 5670, 6456, 6629, 6894, 7771, 7954, 8050];
const TIP5 = /^(Penzance - St Mary's|Årsta - Utö|Quiberon\/Houat|Κως - Μπόντρουμ)/; // ziyaretçi arabası almıyor ya da aldığı doğrulanamadı
// yalnız yazın araba taşıyan hatlar (Atlânticoline Beyaz ve Lila hat; 2026'da haziran–eylül): kenar türü 6, sayfa mevsimi yazar
const TIP6 = /^(Velas – Graciosa|Graciosa – Praia da Vitória|Madalena – Calheta|Calheta – Angra do Heroísmo)$/;
// duyurulmuş bakım: [hat, ilk seferi olmayan gün, son gün (yeniden satılan ilk günden önceki)]; dnoticias.pt 11.12.2026: Lobo Marinho 4 Ocak 2027'den yaklaşık altı hafta yok, 1 Mart'tan sonrası satışta. Günü geçince silinir
const BAKIM = [["Funchal – Porto Santo", "2027-01-04", "2027-02-28"]];
// kışın çalışmayan hatların duyurulmuş sezonu: [hat, ilk sefer, son sefer ya da 0 (duyurulmadı)]; kaynaklar OKU.md'de. Rota sezon dışındaki tarihte bu hattı, başka yol varsa seçmez; yeni sezon duyurulunca yenilenir
const SEZON = [["Tórshavn - Seyðisfjörður", "2027-03-30", "2027-11-04"], ["Isle of Man - Dublin", "2027-03-25", 0], ["Poole (UK) - Jersey (GBJ)", "2027-03-24", "2027-10-01"]];
const HATYOK = h => h.ad === "Madalena – Velas" /* kışın işleyen Yeşil hat São Roque–Velas arasındadır; doğrudan hat doğrulanamadı */ || h.ad === "Palermo - Ustica" && !h.c[0].startsWith("497d27"); // aynı hattın üç çizimi var; uzunu kalır, adadaki ucu yola bağlı iskeleye verilir
// işleyen ama iki kaynakta da olmayan arabalı hatlar, elle; çizgi kabaca, uzunluk çizgiden: [ülke, ülke, noktalar]
const HATEK = [["GB", "GB", [[-354.5, 5861.2], [-351, 5880], [-345, 5892], [-333, 5894.5], [-329.7, 5896.2]]], ["GB", "GB", [[-316, 5863.9], [-308, 5871], [-300, 5878], [-296, 5882.5]]], ["GB", "GB", [[-208, 5714.5], [-190, 5750], [-235, 5880], [-285, 5905], [-296, 5900.5]]], ["GB", "GB", [[-296, 5900.5], [-265, 5915], [-160, 5965], [-105, 6005], [-114, 6016]]],
  ["IT", "MT", [[1484.6, 3671.3], [1465, 3610], [1451, 3589.5]]], ["NO", "DK", [[1003.5, 5904.5], [1002, 5890], [996.5, 5759.5]]], ["GB", "NL", [[-26.5, 5374.2], [5, 5360], [40, 5345], [380, 5205], [415, 5196]]],
  ["NO", "NO", [[562.2, 5902.3], [552, 5904.5], [540.4, 5906.3]], 1], // Mekjarvik–Kvitsøy (Boreal, araba alır; 25.12.2026 fergeruter.info): Rogfast açılana kadar adanın tek yolu
  ["TR", "GR", [[2669.2, 3931.4], [2665, 3928], [2660, 3917], [2656.1, 3910.2]]], ["IT", "AL", [[1686.5, 4113.8], [1690, 4117], [1938, 4129], [1945.4, 4130.8]]],
  // yıl boyu işleyen uzun hatlar: ara ülke atlanınca (örneğin İngiltere'ye girmeden İrlanda–Fransa) yol bunlardan geçer
  ["DE", "NO", [[1014.5, 5432.5], [1030, 5450], [1090, 5460], [1100, 5530], [1085, 5600], [1130, 5700], [1080, 5800], [1055, 5910], [1062, 5965], [1074, 5990]]], ["DK", "NO", [[1260, 5571], [1265, 5605], [1200, 5640], [1130, 5740], [1080, 5800], [1055, 5910], [1062, 5965], [1074, 5990]]], ["GB", "NL", [[-144, 5500], [-130, 5501], [440, 5250], [459, 5246]]],
  ["IE", "FR", [[-620, 5334.5], [-600, 5330], [-590, 5215], [-600, 5000], [-300, 4985], [-162, 4965]]], ["IE", "FR", [[-633.5, 5225.5], [-620, 5215], [-600, 5000], [-300, 4985], [-162, 4965]]], ["IE", "FR", [[-633.5, 5225.5], [-620, 5215], [-600, 5000], [-300, 4997], [0, 5030], [140, 5090], [165, 5105], [220, 5104]]], ["IE", "ES", [[-633.5, 5225.5], [-620, 5215], [-600, 5000], [-580, 4850], [-320, 4350], [-306, 4336]]],
  ["GB", "FR", [[-110, 5080.5], [-100, 5055], [-180, 4980], [-250, 4960], [-260, 4885], [-203, 4864.5]]], ["IT", "ES", [[1178, 4210], [1000, 4135], [925, 4131], [850, 4130], [217, 4135]]], ["IT", "AL", [[1350.5, 4362.5], [1370, 4365], [1600, 4240], [1900, 4135], [1945.4, 4130.8]]],
  ["DE", "SE", [[1087, 5394], [1110, 5402], [1220, 5440], [1300, 5500], [1316, 5537]]], ["DE", "SE", [[1087, 5394], [1110, 5402], [1220, 5440], [1260, 5505], [1275, 5545], [1300, 5562]]], ["DE", "LV", [[1087, 5394], [1110, 5402], [1220, 5440], [1300, 5480], [1500, 5510], [2080, 5648], [2101, 5652]]], ["EE", "SE", [[2405, 5935], [2380, 5945], [2000, 5960], [1907, 5972]]],
  ["TR", "KKTC", [[3463.5, 3679], [3468, 3650], [3475, 3570], [3440, 3510], [3394.5, 3512.5]], 1],
  // büyük adaların ana ağda olmayan yıl boyu hatları: Pire–Kandiye (Minoan, Blue Star), Livorno–Olbia (Grimaldi, Moby), Barselona–İbiza (Baleària, GNV, Trasmed)
  ["GR", "GR", [[2363, 3794.5], [2368, 3780], [2380, 3755], [2433, 3700], [2475, 3660], [2510, 3560], [2514.5, 3535]], 1], ["IT", "IT", [[1030, 4355.5], [1020, 4340], [1000, 4295], [985, 4250], [975, 4150], [962, 4096], [953, 4092]], 1], ["ES", "ES", [[217.5, 4136], [200, 4080], [172, 3910], [158, 3889], [144.6, 3891]], 1],
  // Pire'den On İki Ada'nın ana hatları (kaynak veride Kalimnos ve Kos'a Pire bağı eksik)
  ["GR", "GR", [[2363, 3794.5], [2368, 3780], [2400, 3760], [2500, 3725], [2560, 3722], [2640, 3700], [2690, 3690], [2698.6, 3694.8]], 1], ["GR", "GR", [[2363, 3794.5], [2368, 3780], [2400, 3760], [2500, 3725], [2560, 3722], [2640, 3700], [2690, 3688], [2728.8, 3689.8]], 1]];
const A = M.agHazir(JSON.parse(fs.readFileSync(R + "/veri/yol/ag.json"))), Z = JSON.parse(fs.readFileSync(HAM)), N0 = A.d.length / 2, E0 = A.e.length;
for (const u of ["KKTC", "IS", "FO", "IM", "JE", "GG"]) if (!A.u.includes(u)) A.u.push(u); const U = A.u, kmh = (a, b) => Math.hypot((a[0] - b[0]) * Math.cos((a[1] + b[1]) / 2 * Math.PI / 18000), a[1] - b[1]) * 1.112;
Z.hat.forEach(h => { if (h.ad === "Palermo - Ustica" && h.c[0].startsWith("497d27")) h.c[1] = Object.keys(Z.uc).find(c => c.startsWith("9e5daf")); });
// 1) ham düğümlerin yeri ve ülkesi
const Y = {}, UL = {}; let yol = Z.yol; for (const [a, b, , u, , p] of yol) { Y[a] = p[0]; Y[b] = p[p.length - 1]; if (u) UL[a] = UL[b] = u; }
for (let d = true; d;) { d = false; for (const r of yol) if (!r[3]) { const u = UL[r[0]] || UL[r[1]]; if (u) { r[3] = UL[r[0]] = UL[r[1]] = u; d = true; } } } // kıyı çizgisinin dışına düşen iskele yolu komşu yolun ülkesini alır (Girne)
for (const k in Z.ky) if (!Y[k]) { Y[k] = Z.ky[k].slice(0, 2); Z.nk[k] = Z.ky[k][2]; } // yolu olmayan tek düğüm: kapının ya da yerleşimin tam üstündeki liman
const komp = {}; yol.forEach(r => { const c = Z.nk[r[0]]; if (r[3]) (komp[c] = komp[c] || {})[r[3]] = (komp[c][r[3]] || 0) + 1; }); // ülkesi yazılmamış ada: önce kendi yollarının, yoksa en yakın yerleşimin ülkesi
const orn = {}; yol.forEach(r => { orn[Z.nk[r[0]]] = r[5][0]; }); for (const k in Z.ky) orn[Z.nk[k]] = orn[Z.nk[k]] || Y[k]; const KU = {}, kul = c => KU[c] !== undefined ? KU[c] : KU[c] = Object.entries(komp[c] || {}).sort((x, y) => y[1] - x[1]).map(x => x[0])[0] || (orn[c] && Z.yer.map(y => [kmh(orn[c], [y[1], y[2]]), y[0]]).filter(x => x[0] < 25).sort((x, y) => x[0] - y[0]).map(x => x[1])[0]);
const son = Object.values(Z.nk).reduce((a, b) => Math.max(a, b), 0); // Melilla parçası (en büyük numara): Fas'a taşan yol alınmaz
yol = yol.filter(r => r[3] || Z.nk[r[0]] !== son).map(r => r[3] ? r : [r[0], r[1], r[2], UL[r[0]] || UL[r[1]] || kul(Z.nk[r[0]]), r[4], r[5], r[6]]).filter(r => U.includes(r[3]));
const no = {}, dg = (k, p) => no[k] !== undefined ? no[k] : (A.d.push(p[0], p[1]), A.k.push([]), no[k] = A.d.length / 2 - 1);
// 2) anakaradaki kapılar ve yolu indirilmemiş limanlar: ağın o noktasına bağlanır (ada yolları eklenmeden önce)
// kapının ülkesi yoksa ya da o ülkede 30 km içinde yol yoksa en yakın yol hangi ülkedeyse o alınır
const enYakin = p => U.map((u, i) => [i && u !== "KKTC" ? (M.yakinYol(A, p[0], p[1], u) || {km:1e9}).km : 1e9, u]).sort((x, y) => x[0] - y[0])[0];
const bag = (k, p, u) => { const q = u && M.yakinYol(A, p[0], p[1], u); if (!q || q.km > 30) { const e = enYakin(p); console.log("kapı ülkesi", k, p.join(), u, q && Math.round(q.km), "→", e[1], e[0].toFixed(1)); u = e[1]; } const n = M.bagla(A, p[0], p[1], u); if (n < 0) throw new Error("bağlanamadı " + k + " " + p); no[k] = n; };
for (const k in Z.kapi) if (Y[k]) bag(k, Y[k], UL[k] || kul(Z.nk[k]));
// kaynağı kopuk gelen köprülü ada, elle (R319): Dooagh, Keel, Achill Sound köprüsü, Mulranny
const ELLE = [["IE", [[-1012.6, 5397.5], [-1007.5, 5397.4], [-998, 5396], [-992.2, 5393.2], [-985, 5391.5], [-978, 5390.5]]]];
ELLE.forEach(([u, p], i) => bag("e" + i, p[p.length - 1], u));
// kaynağın kesitine girmeyen küçük adalar, elle: [ülke, yerleşim, ada iskelesi, karşı iskele, tür]; iskele yeri kabaca (sonuncusu Fanø: Molslinjen araba alır)
const ADA5 = [["FR", [-284.3, 4759.6], [-285.4, 4760.3], [-286.5, 4760.8]], ["IT", [1008, 4571.6], [1009.1, 4569.4], [1010, 4569]], ["SE", [1180, 5760], [1178.5, 5760.8], [1186.4, 5766]], ["DK", [840, 5544.5], [840.6, 5545], [843.4, 5546.8], 2]];
ADA5.forEach(([u, , , k], i) => bag("a" + i, k, u));
// ana ağda olmayan ada (HATEK satırının dördüncü değeri 1): ikinci uç, ek yolların en yakın düğümüne bağlanır
const ucBag = (k, p, u, ada) => { if (!ada) return bag(k, p, u); const y = [...new Set(yol.filter(r => r[3] === u).flatMap(r => [r[0], r[1]]))].filter(q => Y[q]).map(q => [kmh(p, Y[q]), q]).sort((x, y) => x[0] - y[0])[0]; if (!y || y[0] > 5) throw new Error("iskele yola uzak " + k); no[k] = dg(y[1], Y[y[1]]); };
HATEK.forEach(([u, w, p, ada], i) => { ucBag("h" + i, p[0], u); ucBag("i" + i, p[p.length - 1], w, ada); });
const LM = {}; Z.liman.forEach(([c, e, n]) => (LM[c] = LM[c] || []).push(n));
const uclar = {}; for (const h of Z.hat) for (const c of h.c) uclar[c] = 1;
for (const c in uclar) { const p = Z.uc[c].map(v => v * 100), l = (LM[c] || []).filter(n => Y[n]); if (!l.length && Z.dogrudan.includes(c)) { const en = enYakin(p); bag("c" + c, p, en[1]); } }
const EB = A.e.length;
// 3) ham yollar ve feribotlar
const E = A.e.slice(E0).map(e => { const p = [[A.d[2 * e[0]], A.d[2 * e[0] + 1]]]; for (let i = 0; i < e[5].length; i += 2) { const b = p[p.length - 1]; p.push([b[0] + e[5][i], b[1] + e[5][i + 1]]); } p.push([A.d[2 * e[1]], A.d[2 * e[1] + 1]]); return {a:e[0], b:e[1], km:e[2], u:e[3], t:e[4], p, as:e[6] && e[6][0] < E0 ? e[6] : 0, spur:!e[6]}; });
const BUYUK = Object.values(JSON.parse(fs.readFileSync(path.join(__dirname, "buyuk.json")))), icB = (p, b) => p[0] > b[1] * 100 && p[0] < b[3] * 100 && p[1] > b[2] * 100 && p[1] < b[4] * 100;
// z: hızı bilinen yolun (Azor, Madeira, İzlanda, Faroe, Man, Manş Adaları, büyük adalar) maliyeti, saatte 95 km'lik yolun kilometresi cinsinden; rota yavaş dağ yolunu kısa diye seçmesin
for (const [a, b, km, u, t, p, hiz] of yol) { const x = dg(a, Y[a]), y = dg(b, Y[b]), h = hiz || BUYUK.some(q => q[0] === u && icB(p[0], q)) && 45; if (x !== y) E.push({a:x, b:y, km, u:U.indexOf(u), t, p, z:h ? km * 95 / h : undefined, cift:!!h && !hiz}); }
ELLE.forEach(([u, p], i) => E.push({a:dg("b" + i, p[0]), b:no["e" + i], km:p.slice(1).reduce((t, q, j) => t + kmh(p[j], q), 0) * 1.15, u:U.indexOf(u), t:1, p}));
ADA5.forEach(([u, y, l, k, t], i) => { const p = dg("ay" + i, y), q = dg("al" + i, l); E.push({a:p, b:q, km:kmh(y, l) * 1.25, u:U.indexOf(u), t:1, p:[y, l]}, {a:q, b:no["a" + i], km:kmh(l, k), u:0, t:t || 5, p:[l, k]}); });
HATEK.forEach(([, , p], i) => E.push({a:no["h" + i], b:no["i" + i], km:p.slice(1).reduce((t, q, j) => t + kmh(p[j], q), 0), u:0, t:2, p}));
for (const h of Z.hat) { if (HATYOK(h)) continue; if (TIP5.test(h.ad || "")) h.t = 5; if (TIP6.test(h.ad || "")) h.t = 6; const g = h.g.map(p => p.map(v => v * 100)), L = [0]; for (let i = 1; i < g.length; i++) L.push(L[i - 1] + kmh(g[i - 1], g[i])); const T = L[L.length - 1];
  const nokta = c => { if (no["c" + c] !== undefined) return no["c" + c]; const n = dg("c" + c, Z.uc[c].map(v => v * 100)); for (const l of (LM[c] || [])) if (Y[l] && dg(l, Y[l]) >= 0) E.push({a:n, b:no[l], km:Math.max(.1, kmh(Y[l], Z.uc[c].map(v => v * 100))), u:U.indexOf(UL[l] || kul(Z.nk[l])), t:1, p:[Z.uc[c].map(v => v * 100), Y[l]]}); return n; };
  for (let i = 1; i < h.c.length; i++) { const a = nokta(h.c[i - 1]), b = nokta(h.c[i]), s0 = h.at[i - 1] * T, s1 = h.at[i] * T; if (a === b) continue; E.push({a, b, km:s1 - s0, u:0, t:h.t, ad:h.ad, p:[Z.uc[h.c[i - 1]].map(v => v * 100), ...g.filter((q, j) => L[j] > s0 + .01 && L[j] < s1 - .01), Z.uc[h.c[i]].map(v => v * 100)]}); } }
// ülkesi bulunamayan iskele bağı: yakınındaki yolun ülkesi; 30 km içinde kapsadığımız ülke yoksa atılır
for (let i = E.length; i--;) if (E[i].t < 2 && E[i].u < 1) { const e = enYakin(E[i].p[0]); if (e[0] < 30) E[i].u = U.indexOf(e[1]); else E.splice(i, 1); }
// büyük adalar (buyuk.json, buyuk.py): ana ağın o adadaki kaba yolları kapatılır; oradaki şehir ve iskele düğümleri gerçek yola bağlanır
const KAPY = [], yerN = n => [A.d[2 * n], A.d[2 * n + 1]];
for (const b of BUYUK) { const u = U.indexOf(b[0]), yeni = new Set(yol.filter(r => r[0] >= 6e9 && r[0] < 7e9 && r[3] === b[0] && icB(r[5][0], b)).flatMap(r => [no[r[0]], no[r[1]]])); if (!yeni.size) throw new Error("ham.json'da büyük ada yok, önce buyuk.py: " + b);
  const eski = new Set(), kap = j => { const e = A.e[j]; return e[4] < 2 && e[3] === u && icB(yerN(e[0]), b) && icB(yerN(e[1]), b); };
  for (let j = 0; j < A.e.length; j++) if (kap(j)) { A.e[j].slice(0, 2).forEach(n => eski.add(n)); if (j < E0) KAPY.push(j); }
  A.e.slice(0, E0).forEach(e => { if (e[4] >= 2) e.slice(0, 2).forEach(n => { if (icB(yerN(n), b) && [...yeni].some(y => kmh(yerN(n), yerN(y)) < 1.5)) eski.add(n); }); });
  for (let i = E.length; i--;) { const e = E[i]; if (e.as && KAPY.includes(e.as[0])) { eski.add(e.a); eski.add(e.b); E.splice(i, 1); } }
  for (let i = E.length; i--;) { const e = E[i]; if (e.spur && (eski.has(e.a) || eski.has(e.b))) { eski.add(e.a); eski.add(e.b); E.splice(i, 1); } } // kaba yola inen ara bağ: iskele doğrudan gerçek yola bağlanır
  // ham.json'un eski kesitinden kalan, yeni yolun üstünden geçen parçalar atılır: köy ona bağlanınca yolun ucuna kadar gidiyordu. b[5]: adanın eski kesitinin tamamı
  const kare = new Set(); yeni.forEach(n => { const p = yerN(n), x = Math.floor(p[0] / .6), y = Math.floor(p[1] / .5); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) kare.add((x + i) + "," + (y + j)); }); const yakin = n => { const p = yerN(n); return kare.has(Math.floor(p[0] / .6) + "," + Math.floor(p[1] / .5)); };
  for (let i = E.length; i--;) { const e = E[i]; if (e.cift && e.u === u && (b[5] ? icB(yerN(e.a), b) && icB(yerN(e.b), b) : yakin(e.a) && yakin(e.b))) { eski.add(e.a); eski.add(e.b); E.splice(i, 1); } }
  const gor = new Set(A.s.map(s => s[1])); E.forEach(e => { gor.add(e.a); gor.add(e.b); }); A.e.slice(0, E0).forEach(e => { if (e[4] >= 2) { gor.add(e[0]); gor.add(e[1]); } }); [...eski].forEach(n => { if (!gor.has(n)) eski.delete(n); });
  const l = [...yeni]; let uzak = 0; for (const n of eski) { let m = 1e9, k = -1; for (const y of l) { const q = kmh(yerN(n), yerN(y)); if (q < m) { m = q; k = y; } } if (m > 3) console.log("uzak bağ", yerN(n).join(), m.toFixed(1), (A.s.find(s => s[1] === n) || [])[4], A.e.filter(e => e[4] >= 2 && (e[0] === n || e[1] === n)).length); uzak = Math.max(uzak, m); E.push({a:n, b:k, km:Math.max(.05, m), u, t:1, z:Math.max(.05, m) * 95 / 40, p:[yerN(n), yerN(k)]}); }
  console.log("büyük ada", b.join(), "yeni düğüm", yeni.size, "bağlanan", eski.size, "en uzak bağ km", uzak.toFixed(1)); }
// as: [ag.json kenarı, başı, sonu 0-1] → çıktıda kenarın 7. öğesi (rota.js, bagla): yolun gerçek çizgisi, durakları ve yol çalışmaları asıl kenara göre kayıtlıdır
// 4) iki komşulu ara düğümleri erit, feribotun çıkmaz deniz uçlarını at, çizgiyi sadeleştir
const G = new Map(), ek = (x, e) => { G.has(x) || G.set(x, new Set()); G.get(x).add(e); }, sil = e => { G.get(e.a).delete(e); G.get(e.b).delete(e); }; E.forEach(e => { ek(e.a, e); ek(e.b, e); });
for (let d = true; d;) { d = false; for (const [x, g] of G) if (x >= N0 && g.size === 1) { const e = [...g][0]; if (e.t >= 2) { sil(e); d = true; } } }
for (const x of [...G.keys()]) { if (x < N0) continue; const g = [...G.get(x)]; if (g.length !== 2) continue; const [e, f] = g; if (e.u !== f.u || e.t !== f.t) continue; const a = e.a === x ? e.b : e.a, b = f.a === x ? f.b : f.a; if (a === b || a === x || b === x) continue;
  let m = {a, b, km:e.km + f.km, u:e.u, t:e.t, ad:e.ad, z:e.z && f.z && e.z + f.z, p:(e.b === x ? e.p : [...e.p].reverse()).concat((f.a === x ? f.p : [...f.p].reverse()).slice(1))};
  // aynı asıl kenarın iki parçası birleşince bağ sürer; parça hep asıl kenarın yönünde yazılır
  if (e.as && f.as && e.as[0] === f.as[0]) { if (e.b === x && f.a === x) m.as = [e.as[0], e.as[1], f.as[2]]; else if (e.a === x && f.b === x) m = {...m, a:b, b:a, p:m.p.reverse(), as:[e.as[0], f.as[1], e.as[2]]}; }
  sil(e); sil(f); ek(a, m); ek(b, m); G.delete(x); }
const dp = (p, e) => { if (p.length < 3) return p; const a = p[0], b = p[p.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, x = 0; for (let i = 1; i < p.length - 1; i++) { const d = L ? Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]); if (d > m) { m = d; x = i; } } return m > e ? [...dp(p.slice(0, x + 1), e).slice(0, -1), ...dp(p.slice(x), e)] : [a, b]; };
const kn = new Set(); G.forEach(g => g.forEach(e => kn.add(e)));
// aynı iki düğüm arasında en kısa (hızı biliniyorsa en hızlı) kenar yeter
const ik = new Map(); for (const e of kn) { const k = Math.min(e.a, e.b) + "|" + Math.max(e.a, e.b) + "|" + (e.t >= 2); if (e.a !== e.b && (!ik.has(k) || (e.z && ik.get(k).z ? ik.get(k).z > e.z : ik.get(k).km > e.km))) ik.set(k, e); }
const yn = new Map(), d = [], yuv = v => Math.round(v * 10) / 10, sira = x => { if (x < N0) return x; if (!yn.has(x)) { yn.set(x, N0 + d.length / 2); d.push(yuv(A.d[2 * x]), yuv(A.d[2 * x + 1])); } return yn.get(x); };
const sirali = [...ik.values()].sort((x, y) => x.u - y.u || x.a - y.a), cik = sirali.map(e => { const p = dp(e.p, e.t >= 2 ? 2 : .5).map(q => q.map(yuv)), f = []; let o = p[0]; for (const q of p.slice(1, -1)) { f.push(yuv(q[0] - o[0]), yuv(q[1] - o[1])); o = q; } return [sira(e.a), sira(e.b), +e.km.toFixed(e.z ? 2 : e.km < 10 ? 1 : 0) || (e.z ? .01 : .1), e.u, e.t, f, ...(e.as && e.t < 2 ? [[e.as[0], +e.as[1].toFixed(5), +e.as[2].toFixed(5)]] : [])]; });
// adaların, Monako'nun ve Kıbrıs'ın 11 dilde adları (adlar.json; Wikidata, CC0). Konum ana yerleşimindir, adı adadan başkaysa ayraç içinde yazılır
const s = JSON.parse(fs.readFileSync(path.join(__dirname, "adlar.json"))).map(([u, x, y, yer, , ad, k]) => [U.indexOf(u), Math.round(x * 1000) / 10, Math.round(y * 1000) / 10, ad.map(a => yer ? a + " (" + yer + ")" : a), k]);
const gunlu = l => l.map(([ad, b, s]) => { const j = sirali.findIndex(e => e.t >= 2 && e.ad === ad); if (j < 0) throw new Error("tarihi yazılan hat yok " + ad); return [j, b, s]; }), bk = gunlu(BAKIM), sz = gunlu(SEZON);
// h: [ilk kenar, [maliyet/km × 10 …]]; 0: bilinmiyor, rota.js'teki sınıf katsayısı geçerli
const hj = sirali.findIndex(e => e.z), h = hj < 0 ? 0 : [hj, sirali.slice(hj, sirali.findLastIndex(e => e.z) + 1).map(e => e.z ? Math.round(e.z / e.km * 10) : 0)];
for (const j of KAPA) if (A.e[j][4] !== 2 && j < E0) throw new Error("kapatılan kenar feribot değil " + j);
// iskelenin bilinen adı: en yakın yerleşim yanıltıyorsa (Keratsíni değil Pire); [boylam, enlem, ad ya da 11 dilde ad]
const LIMAN = [[2363, 3794, ["Pire", "Piraeus", "Piräus", "Le Pirée", "Piraeus", "El Pireo", "Il Pireo", "Пирей", "بيرايوس", "比雷埃夫斯", "ピレウス"]], [2364, 3786, 0], [2375, 3765, 0], [-634, 5225, "Rosslare"], [-620, 5344, "Dublin"], [-80, 5070, "Portsmouth"], [-82, 5053, "Portsmouth"], [1351, 4363, "Ancona"], [1362, 4355, "Ancona"], [-17, 5081, "Newhaven"], [140, 5195, "Harwich"], [417, 5194, "Hoek van Holland"], [1226, 4542, "Venezia"], [-144, 5500, "Newcastle"], [220, 5104, "Dunkerque"], [-35, 4932, "Caen"], [226, 4144, "Barcelona"], [157, 4119, "Barcelona"], [-324, 4345, "Santander"], [-306, 4336, "Bilbao"], [953, 4260, "Bastia"], [1352, 3817, "Palermo"], [845, 4426, "Savona"], [1907, 5972, "Kapellskär"], [1678, 5860, "Nynäshamn"], [1019, 5441, "Kiel"], [1181, 5764, "Göteborg"], [1196, 5782, "Göteborg"], [3463, 3679, "Mersin"], [1308, 5538, "Trelleborg"], [259, 3941, "Palma"], [252, 3953, "Palma"], [2036, 6366, "Umeå"], [2520, 6022, "Helsinki"], [-24.5, 5374, "Hull"]];
const LIMAN2 = [[997, 5760, "Hirtshals"], [-199, 5071, "Poole"], [-203, 4864, "Saint-Malo"], [-291, 5403, "Heysham"], [-580, 5485, "Larne"], [-109, 5081, "Portsmouth"], [-300, 5341, "Liverpool"], [-682, 6155, "Krambatangur (Suðuroy)"], [-666, 6225, "Syðradalur (Kalsoy)"], [-667, 6201, "Nólsoy"], [-682, 6196, "Gamlarætt"], [-688, 6196, "Hestur"], [-1400, 6526, "Seyðisfjörður"], [-2012, 6353, "Landeyjahöfn"], [-2319, 6553, "Brjánslækur"], [-2273, 6508, "Stykkishólmur"], [-1802, 6654, "Grímsey"], [-1853, 6597, "Dalvík"]]; // kuzey hatları (kuzey.py)
LIMAN.push(...LIMAN2); LIMAN.forEach(x => { if (!x[2]) x[2] = LIMAN[0][2]; });
const y = JSON.stringify({_kaynak:"© OpenStreetMap contributors, Overture Maps Foundation (2026-12-16), ODbL 1.0", n:[N0, E0], kap:KAPA.concat(KAPY), bk, sz, h, u:U.slice(JSON.parse(fs.readFileSync(R + "/veri/yol/ag.json")).u.length), l:LIMAN, s, d, e:cik});
fs.writeFileSync(R + "/veri/yol/ada.json", y); console.log("ada.json düğüm", d.length / 2, "kenar", cik.length, "feribot", cik.filter(e => e[4] >= 2).length, Math.round(y.length / 1024) + " KB, sıkışık " + Math.round(require("zlib").gzipSync(y).length / 1024) + " KB");
