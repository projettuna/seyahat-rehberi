/* VeroTrip service worker: çevrimdışı çalışma, seyahat uyarıları için cihazda bildirim, ileride push.
   Seyahatler ve izinler IndexedDB "verotrip"/"kv" deposunda (Seyahatim modülü yazar); hiçbiri sunucuya gitmez.
   Yayında bir dosya değişince SURUM'ü artırın. */
const SURUM = "vt-2026-11-29a";
const CORE = ["/", "/site.webmanifest", "/pwa.js", "/marka/icon-192.png", "/marka/icon-512.png", "/marka/bildirim-rozet-96.png", "/veri/seyahatim.json", "/uyarilar.json"];
const FONT = "vt-font";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SURUM).then(c => Promise.all(CORE.map(u => c.add(new Request(u, {cache: "reload"})).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SURUM && k !== FONT).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Ağ öncelikli; ağ 5 sn içinde yanıt vermezse ya da hata verirse önbellek.
function networkFirst(req, fallback){
  return new Promise(resolve => {
    let done = false;
    const fromCache = () => caches.match(req, {ignoreSearch: req.mode === "navigate"}).then(r => r || (fallback ? caches.match(fallback) : null)).then(r => { if (r && !done){ done = true; resolve(r); } return r; });
    const t = setTimeout(fromCache, 5000);
    fetch(req).then(r => {
      clearTimeout(t);
      if (r && r.ok){ const cp = r.clone(); caches.open(SURUM).then(c => c.put(req, cp)); }
      if (!done){ done = true; resolve(r); }
    }).catch(() => { clearTimeout(t); fromCache().then(r => { if (!done){ done = true; resolve(r || Response.error()); } }); });
  });
}
function staleWhileRevalidate(req, cacheName){
  return caches.open(cacheName).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin === location.origin){
    if (req.mode === "navigate") return e.respondWith(networkFirst(req, "/"));
    if (u.pathname === "/uyarilar.json" || u.pathname.startsWith("/veri/") || u.pathname === "/sw.js") return e.respondWith(networkFirst(req));
    return e.respondWith(staleWhileRevalidate(req, SURUM));
  }
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") return e.respondWith(staleWhileRevalidate(req, FONT));
});

// ---- IndexedDB (Seyahatim modülüyle aynı şema) ----
function idb(){ return new Promise((res, rej) => { const r = indexedDB.open("verotrip", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function kvGet(k){ const db = await idb(); return new Promise(res => { const q = db.transaction("kv").objectStore("kv").get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(undefined); }); }
async function kvSet(k, v){ const db = await idb(); return new Promise(res => { const t = db.transaction("kv", "readwrite"); t.objectStore("kv").put(v, k); t.oncomplete = () => res(); t.onerror = () => res(); }); }

// Bildirim metinleri (11 dil). {c} ülke, {n} gün.
const NT = {
  tr:{s7:"{c}: yolculuğa {n} gün kaldı", s1:"{c}: yarın yola çıkıyorsunuz", sb:"Vize, belge, hava ve grev uyarılarını gözden geçirin.", nw:"{c}: yeni resmi değişiklik"},
  en:{s7:"{c}: {n} days to go", s1:"{c}: you leave tomorrow", sb:"Review visa, documents, weather and strike alerts.", nw:"{c}: new official change"},
  de:{s7:"{c}: noch {n} Tage", s1:"{c}: morgen geht es los", sb:"Prüfen Sie Visum, Unterlagen, Wetter- und Streikwarnungen.", nw:"{c}: neue amtliche Änderung"},
  fr:{s7:"{c} : J-{n}", s1:"{c} : départ demain", sb:"Vérifiez visa, documents, alertes météo et grèves.", nw:"{c} : nouveau changement officiel"},
  nl:{s7:"{c}: nog {n} dagen", s1:"{c}: morgen vertrekt u", sb:"Controleer visum, documenten, weer- en stakingswaarschuwingen.", nw:"{c}: nieuwe officiële wijziging"},
  es:{s7:"{c}: faltan {n} días", s1:"{c}: sale mañana", sb:"Revise visado, documentos y avisos de meteorología y huelgas.", nw:"{c}: nuevo cambio oficial"},
  it:{s7:"{c}: mancano {n} giorni", s1:"{c}: parti domani", sb:"Controlla visto, documenti, allerte meteo e scioperi.", nw:"{c}: nuova modifica ufficiale"},
  ru:{s7:"{c}: осталось дней: {n}", s1:"{c}: отъезд завтра", sb:"Проверьте визу, документы, предупреждения о погоде и забастовках.", nw:"{c}: новое официальное изменение"},
  ar:{s7:"{c}: باقٍ {n} يوم", s1:"{c}: تسافر غدًا", sb:"راجع التأشيرة والوثائق وتحذيرات الطقس والإضرابات.", nw:"{c}: تغيير رسمي جديد"},
  zh:{s7:"{c}：还有 {n} 天出发", s1:"{c}：明天出发", sb:"请查看签证、证件、天气和罢工提醒。", nw:"{c}：新的官方变更"},
  ja:{s7:"{c}：出発まであと {n} 日", s1:"{c}：明日出発", sb:"ビザ、書類、天気とストライキの情報を確認してください。", nw:"{c}：新しい公式の変更"}
};
const fill = (s, o) => Object.entries(o).reduce((a, [k, v]) => a.split("{" + k + "}").join(v), s);
const todayStr = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const daysTo = s => Math.round((new Date(s + "T12:00:00") - new Date(todayStr() + "T12:00:00")) / 864e5);

async function check(){
  const consent = (await kvGet("consent")) || {};
  if (!consent.bildirim || self.Notification && Notification.permission !== "granted") return;
  const trips = (await kvGet("trips")) || [];
  if (!trips.length) return;
  const L = (await kvGet("lang")) || "en", T = NT[L] || NT.en;
  let names; try { names = new Intl.DisplayNames([L], {type: "region"}); } catch(e) { names = null; }
  const cn = c => { if (c === "KKTC") return L === "tr" ? "KKTC" : "TRNC"; try { return (names && names.of(c)) || c; } catch(e) { return c; } };
  let feed = null;
  try { const r = await fetch("/uyarilar.json", {cache: "no-cache"}); if (r.ok){ feed = await r.json(); (await caches.open(SURUM)).put("/uyarilar.json", new Response(JSON.stringify(feed), {headers: {"content-type": "application/json"}})); } } catch(e) {}
  if (!feed){ const c = await caches.match("/uyarilar.json"); if (c) feed = await c.json(); }
  const seen = (await kvGet("seen")) || {};
  const out = [];
  for (const t of trips){
    const end = t.bit || t.bas; if (!t.bas || daysTo(end) < 0) continue;
    const cs = (t.kim === "yab" ? ["TR"] : [t.ulke]).concat(t.via || []);
    const dest = cn(t.kim === "yab" ? "TR" : t.ulke);
    const left = daysTo(t.bas);
    for (const n of [1, 7]){
      const k = t.id + ":g" + n;
      if (left >= 0 && left <= n && !seen[k]){
        seen[t.id + ":g7"] = 1; seen[t.id + ":g1"] = left <= 1 ? 1 : seen[t.id + ":g1"]; seen[k] = 1;
        out.push({title: left <= 1 ? fill(T.s1, {c: dest}) : fill(T.s7, {c: dest, n: left}), body: T.sb, tag: k});
        break;
      }
    }
    for (const it of (feed && feed.kayitlar) || []){
      const k = t.id + ":" + it.id;
      if (seen[k]) continue;
      const match = (it.ulke || []).some(u => u === "*" || cs.includes(u)) && (!it.kitle || it.kitle === "hepsi" || it.kitle === t.kim) && (!it.ulasim || it.ulasim.includes(t.ulasim)) && (!it.bitis || it.bitis >= t.bas);
      if (!match) continue;
      seen[k] = 1;
      if ((it.eklendi || it.tarih || "") < (t.olusturma || "")) continue;
      const c = (it.ulke || []).find(u => u !== "*" && cs.includes(u)) || (t.kim === "yab" ? "TR" : t.ulke);
      const b = it.baslik || {};
      out.push({title: fill(T.nw, {c: cn(c)}), body: b[L] || b.en || b.tr || "", tag: k});
    }
  }
  await kvSet("seen", seen);
  for (const o of out.slice(0, 4)) await self.registration.showNotification(o.title, {body: o.body, tag: o.tag, icon: "/marka/icon-192.png", badge: "/marka/bildirim-rozet-96.png", data: {url: "/#seyahatim"}});
}

self.addEventListener("message", e => { if (e.data && e.data.vt === "check") e.waitUntil(check()); });
self.addEventListener("periodicsync", e => { if (e.tag === "vt-kontrol") e.waitUntil(check()); });
// Push: ileride sunucudan gelecek bildirimler için. Gövde {title, body, url} ya da boş (boşsa cihazda kontrol yapılır).
self.addEventListener("push", e => {
  let d = null; try { d = e.data && e.data.json(); } catch(x) {}
  e.waitUntil(d && d.title ? self.registration.showNotification(d.title, {body: d.body || "", icon: "/marka/icon-192.png", badge: "/marka/bildirim-rozet-96.png", data: {url: d.url || "/#seyahatim"}}) : check());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/#seyahatim";
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(cs => {
    for (const c of cs) if (new URL(c.url).origin === location.origin && "focus" in c){ c.navigate(url).catch(() => null); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
