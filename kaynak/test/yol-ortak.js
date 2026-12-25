// Yoldayız testlerinin ortak adımları: bölümler ilk ekrandan açılır; testte OpenStreetMap'in karo sunucusuna istek gitmez.
const KARO = "https://tile.openstreetmap.org/**";
// "‹" ile ilk ekrana dön, sonra bölümü aç (t boşsa ilk ekranda kal)
const bolum = async (p, t) => { for (let i = 0; i < 3 && !(await p.$("#y-tb")); i++) await p.click("#y-geri"); if (t) await p.click(`#y-tb [data-t=${t}]`); };
// png verilmezse karolar hiç inmez: sayfa çizimle çalışır
const karo = async (b, png) => { const yap = c => c.route(KARO, r => png ? r.fulfill({body: png, contentType: "image/png"}) : r.abort()); if (b.newContext) { const y = b.newContext.bind(b); b.newContext = async o => { const c = await y(o); await yap(c); return c; }; } else await yap(b); return b; };
module.exports = {bolum, karo};
