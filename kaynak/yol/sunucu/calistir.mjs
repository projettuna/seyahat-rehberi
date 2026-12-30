// Yoldayız sunucusunu Cloudflare olmadan, Node ile çalıştırır (testler ve ileride başka bir sunucuya taşımak için; Node 24, veri tabanı Node'un içindeki SQLite, başka paket gerekmez). Testler de bunu kullanır.
// Ortam: KOKEN izinli site adresi, VERI veri tabanı dosyası, KAPI yerel kapı, UYARI=1 isimsiz yol uyarılarını açar (hukuk kararı olmadan açılmaz). Yalnız 127.0.0.1'i dinler; HTTPS'i önündeki Caddy verir. Hiçbir isteğin kaydı yazılmaz.
import {DatabaseSync} from "node:sqlite"; import http from "node:http"; import fs from "node:fs"; import {pathToFileURL} from "node:url";
import sunucu, {temizle} from "./sunucu.mjs";
export function veriAc(dosya) {
  const db = new DatabaseSync(dosya); db.exec("PRAGMA secure_delete=ON; PRAGMA journal_mode=TRUNCATE; PRAGMA busy_timeout=3000;"); db.exec(fs.readFileSync(new URL("./sema.sql", import.meta.url), "utf8"));
  const on = new Map(), hz = s => { let x = on.get(s); if (!x) on.set(s, x = db.prepare(s)); return x; };
  const is = (s, p = []) => ({bind: (...a) => is(s, a), kos: () => ({meta: {changes: Number(hz(s).run(...p).changes)}}), async run() { return this.kos(); }, async first() { const r = hz(s).get(...p); return r ? {...r} : null; }, async all() { return {results: hz(s).all(...p).map(x => ({...x}))}; }});
  // toplu iş ya tümüyle yazılır ya hiç
  return {db, prepare: s => is(s), batch: async l => { db.exec("BEGIN IMMEDIATE"); try { const o = l.map(x => x.kos()); db.exec("COMMIT"); return o; } catch (e) { db.exec("ROLLBACK"); throw e; } }};
}
export function dinle(env, kapi, ipBul) {
  const s = http.createServer(async (q, a) => {
    try { const p = []; let n = 0; for await (const x of q) { n += x.length; if (n > 40000) { a.writeHead(413, {connection: "close"}); return a.end(); } p.push(x); }
      const h = new Headers(); for (const k of ["origin", "content-type"]) if (q.headers[k]) h.set(k, q.headers[k]); h.set("cf-connecting-ip", ipBul(q));
      const r = await sunucu.fetch(new Request("http://yol" + q.url, {method: q.method, headers: h, body: q.method === "POST" ? Buffer.concat(p) : undefined}), env); r.headers.delete("content-encoding"); /* Node gelen dosyayı açar, başlık eskide kalır */ a.writeHead(r.status, Object.fromEntries(r.headers)); a.end(Buffer.from(await r.arrayBuffer()));
    } catch (e) { if (!a.headersSent) a.writeHead(400); a.end(); } });
  s.requestTimeout = 15000; s.headersTimeout = 10000; return new Promise(r => s.listen(kapi, "127.0.0.1", () => r(s)));
}
if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const {KOKEN = "https://verotrip.com", VERI = "yol.db", KAPI = "8787"} = process.env, DB = veriAc(VERI), env = {DB, KOKEN, UYARI: process.env.UYARI === "1", TOMTOM: process.env.TOMTOM, ROTA: process.env.ROTA};
  // Caddy başlığı kendisi yazar: ziyaretçinin gönderdiği x-forwarded-for'a güvenilmez, son değer alınır
  const s = await dinle(env, +KAPI, q => String(q.headers["x-forwarded-for"] || "yok").split(",").pop().trim());
  const sil = () => temizle(env).catch(e => console.error("temizlik", e.message)); await sil(); setInterval(sil, 15 * 6e4);
  const kapat = () => s.close(() => { DB.db.close(); process.exit(0); }); process.on("SIGTERM", kapat); process.on("SIGINT", kapat); console.log("Yoldayız sunucusu açık: " + KAPI);
}
