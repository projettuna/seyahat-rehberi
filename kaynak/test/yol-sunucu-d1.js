// Yoldayız sunucusunu ağsız çalıştırır: Cloudflare D1 yerine Node'un sqlite'ı (25.12.2026). Testlerde kullanılır.
const {DatabaseSync} = require("node:sqlite"), http = require("http"), fs = require("fs"), path = require("path"), url = require("url");
const DIZIN = path.resolve(__dirname, "../yol/sunucu");
function d1() {
  const db = new DatabaseSync(":memory:"); db.exec(fs.readFileSync(path.join(DIZIN, "sema.sql"), "utf8"));
  const hazir = (s, p = []) => ({ bind: (...a) => hazir(s, a), run: async () => { const r = db.prepare(s).run(...p); return {meta: {changes: Number(r.changes)}}; },
    first: async () => { const r = db.prepare(s).get(...p); return r ? {...r} : null; }, all: async () => ({results: db.prepare(s).all(...p).map(x => ({...x}))}) });
  return {db, prepare: s => hazir(s), batch: async l => { const o = []; for (const x of l) o.push(await x.run()); return o; }};
}
// {adres, env, db, kapat, dur, temizle}: gerçek HTTP sunucusu; istek adresi x-ip başlığından ya da 1.1.1.1
async function baslat(koken) {
  const m = await import(url.pathToFileURL(path.join(DIZIN, "sunucu.mjs")).href), DB = d1(), env = {DB, KOKEN: koken || ""}, durum = {acik: true};
  const s = http.createServer(async (q, a) => { if (!durum.acik) return q.socket.destroy(); let g = ""; for await (const p of q) g += p;
    const h = new Headers(q.headers); h.set("cf-connecting-ip", q.headers["x-ip"] || "1.1.1.1"); const r = await m.default.fetch(new Request("http://x" + q.url, {method: q.method, headers: h, body: q.method === "POST" ? g : undefined}), env); a.writeHead(r.status, Object.fromEntries(r.headers)); a.end(await r.text()); });
  await new Promise(r => s.listen(0, r)); return {adres: "http://localhost:" + s.address().port, env, db: DB.db, durum, temizle: t => m.temizle(env, t), kapat: () => s.close()};
}
module.exports = {baslat};
