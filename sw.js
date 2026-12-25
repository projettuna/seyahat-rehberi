/* VeroTrip service worker: çevrimdışı çalışma, seyahat uyarıları için cihazda bildirim, ileride push.
   Seyahatler ve izinler IndexedDB "verotrip"/"kv" deposunda (Seyahatim modülü yazar); hiçbiri sunucuya gitmez.
   SURUM yayında otomatik yazılır (.github/workflows/yayin.yml; biçim: tarih + commit kısa SHA); elle değiştirmeyin. */
const SURUM = "__SURUM__";
const CORE = ["/", "/uyari-motoru.js", "/site.webmanifest", "/pwa.js", "/marka/icon-192.png", "/marka/icon-512.png", "/marka/bildirim-rozet-96.png", "/veri/seyahatim.json", "/uyarilar.json"];
const FONT = "vt-font";
const YOL = "vt-yol"; // Yoldayız (/road-trip/): kullanıcının yola çıkmadan kaydettiği sayfa ve veriler; yeni sürümde silinmez

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SURUM).then(c => Promise.all(CORE.map(u => c.add(new Request(u, {cache: "reload"})).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SURUM && k !== FONT && k !== YOL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r; }).catch(() => hit || caches.match(req).then(r => r || Response.error()));
    return hit || net;
  }));
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin === location.origin){
    if (u.pathname.startsWith("/pdf/")) return; // önceden üretilmiş PDF: her zaman ağdan, önbelleğe alınmaz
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

// Uyarı eşleştirme motoru Seyahatim'in web ve mobil uygulama sürümlerinde ortak: /uyari-motoru.js
importScripts("/uyari-motoru.js");
async function check(){
  const out = await self.VTMotor.check({
    kvGet, kvSet,
    feed: async () => {
      try { const r = await fetch("/uyarilar.json", {cache: "no-cache"}); if (r.ok){ const f = await r.json(); (await caches.open(SURUM)).put("/uyarilar.json", new Response(JSON.stringify(f), {headers: {"content-type": "application/json"}})); return f; } } catch(e) {}
      const c = await caches.match("/uyarilar.json"); return c ? c.json() : null;
    },
    granted: () => !self.Notification || Notification.permission === "granted"
  });
  for (const o of out.slice(0, 4)) await self.registration.showNotification(o.title, {body: o.body, tag: o.tag, icon: "/marka/icon-192.png", badge: "/marka/bildirim-rozet-96.png", data: {url: "/#seyahatim"}});
}

self.addEventListener("message", e => {
  if (!e.data) return;
  if (e.data.vt === "check") e.waitUntil(check());
  // İlk ziyarette sayfa service worker kurulmadan yüklenir; sayfa ve kullandığı dosyalar burada önbelleğe alınır ki çevrimdışı açılsın.
  if (e.data.vt === "onbellek" && Array.isArray(e.data.urls)) e.waitUntil(caches.open(SURUM).then(c => Promise.all(e.data.urls.slice(0, 150).filter(u => { try { return new URL(u).origin === location.origin; } catch(x) { return false; } }).map(u => c.match(u).then(h => h || c.add(u).catch(() => null))))));
});
self.addEventListener("periodicsync", e => { if (e.tag === "vt-kontrol") e.waitUntil(check()); });
// Push: ileride sunucudan gelecek bildirimler için. Gövde {title, body, url} ya da boş (boşsa cihazda kontrol yapılır).
self.addEventListener("push", e => {
  let d = null; try { d = e.data && e.data.json(); } catch(x) {}
  e.waitUntil(d && d.title ? self.registration.showNotification(d.title, {body: d.body || "", icon: "/marka/icon-192.png", badge: "/marka/bildirim-rozet-96.png", data: {url: d.url || "/#seyahatim"}}) : check());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  // Siber Güvenlik: bildirimden yalnızca kendi sitemize gidilir (push gövdesinde dış adres gelse bile).
  let url = "/#seyahatim";
  try { const x = new URL((e.notification.data && e.notification.data.url) || url, location.origin); if (x.origin === location.origin) url = x.href; } catch(x) {}
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(cs => {
    for (const c of cs) if (new URL(c.url).origin === location.origin && "focus" in c){ c.navigate(url).catch(() => null); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
