// Yoldayız testlerinin ortak adımları: bölümler ilk ekrandan açılır; testte harita karosu istekleri (TomTom, sunucu üzerinden /v1/karo) dışarı çıkmaz.
const KARO = "**/v1/karo/**";
// "‹" ile ilk ekrana dön, sonra bölümü aç (t boşsa ilk ekranda kal)
const bolum = async (p, t) => { for (let i = 0; i < 3 && !(await p.$("#y-tb")); i++) await p.click("#y-geri"); if (t) await p.click(`#y-tb [data-t=${t}]`); };
// png verilmezse karolar hiç inmez: sayfa çizimle çalışır
const karo = async (b, png) => { const yap = c => c.route(KARO, r => png ? r.fulfill({body: png, contentType: "image/png", headers: {"access-control-allow-origin": "*"}}) : r.abort()); if (b.newContext) { const y = b.newContext.bind(b); b.newContext = async o => { const c = await y(o); await yap(c); return c; }; } else await yap(b); return b; };
module.exports = {bolum, karo};
