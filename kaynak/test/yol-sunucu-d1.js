// Yoldayız sunucusunu testte bellekteki veri tabanıyla çalıştırır (kaynak/yol/sunucu/calistir.mjs).
const path = require("path"), url = require("url"), yol = f => url.pathToFileURL(path.resolve(__dirname, "../yol/sunucu", f)).href;
// {adres, env, db, durum, kapat, temizle}: istek adresi x-ip başlığından ya da 1.1.1.1; durum.acik=false iken sunucu yanıt vermez
async function baslat(koken) {
  const c = await import(yol("calistir.mjs")), m = await import(yol("sunucu.mjs")), DB = c.veriAc(":memory:"), env = {DB, KOKEN: koken || "", UYARI: true}, durum = {acik: true}, s = await c.dinle(env, 0, q => q.headers["x-ip"] || "1.1.1.1");
  s.prependListener("request", q => { if (!durum.acik) q.socket.destroy(); }); return {adres: "http://127.0.0.1:" + s.address().port, env, db: DB.db, durum, temizle: t => m.temizle(env, t), kapat: () => s.close()};
}
module.exports = {baslat};
