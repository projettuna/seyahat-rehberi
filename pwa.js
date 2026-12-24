/* VeroTrip PWA yardımcısı: service worker kaydı, "ana ekrana ekle", bildirim izni, periyodik kontrol.
   Rehber sayfasında ve statik sayfalarda yüklenir; Seyahatim modülü window.parent.VTPWA üzerinden kullanır. */
(function(){
  if (window.VTPWA) return;
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  var evt = null;
  function fire(){ try { window.dispatchEvent(new Event("vtpwa")); } catch(e) {} }

  // ---- Mobil uygulama (Capacitor, Android/iOS): service worker yerine yerel bildirim eklentisi ----
  var C = window.Capacitor;
  if (C && C.isNativePlatform && C.isNativePlatform()){
    var LN = C.Plugins.LocalNotifications, APP = C.Plugins.App, BASE = "https://verotrip.com", perm = "default";
    var map = function(p){ return p === "granted" ? "granted" : p === "denied" ? "denied" : "default"; };
    var idbOpen = function(){ return new Promise(function(res, rej){ var r = indexedDB.open("verotrip", 1); r.onupgradeneeded = function(){ r.result.createObjectStore("kv"); }; r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ rej(r.error); }; }); };
    var kvGet = function(k){ return idbOpen().then(function(db){ return new Promise(function(res){ var q = db.transaction("kv").objectStore("kv").get(k); q.onsuccess = function(){ res(q.result); }; q.onerror = function(){ res(undefined); }; }); }); };
    var kvSet = function(k, v){ return idbOpen().then(function(db){ return new Promise(function(res){ var t = db.transaction("kv", "readwrite"); t.objectStore("kv").put(v, k); t.oncomplete = res; t.onerror = res; }); }); };
    var hash = function(s){ var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) % 2000000000; };
    var motor = new Promise(function(res){ if (window.VTMotor) return res(window.VTMotor); var sc = document.createElement("script"); sc.src = "/uyari-motoru.js"; sc.onload = function(){ res(window.VTMotor); }; sc.onerror = function(){ res(null); }; document.head.appendChild(sc); });
    // Yola çıkmadan 7 ve 1 gün önce saat 09:00 için ileri tarihli bildirim kurar (uygulama kapalıyken de gelir).
    var planla = function(M){
      return Promise.all([kvGet("trips"), kvGet("consent"), kvGet("lang"), kvGet("seen")]).then(function(v){
        var trips = v[0] || [], consent = v[1] || {}, L = v[2] || "en", seen = v[3] || {}, T = M.NT[L] || M.NT.en;
        var names; try { names = new Intl.DisplayNames([L], {type: "region"}); } catch(e) {}
        return LN.getPending().then(function(p){
          var eski = (p.notifications || []).filter(function(n){ return n.extra && n.extra.vt === "g"; }).map(function(n){ return {id: n.id}; });
          return eski.length ? LN.cancel({notifications: eski}) : null;
        }).then(function(){
          if (!consent.bildirim || perm !== "granted") return;
          var list = [], now = Date.now();
          trips.forEach(function(t){
            if (!t.bas) return;
            var c = t.kim === "yab" ? "TR" : t.ulke, dest = (names && names.of(c)) || c;
            if (t.varis){
              var hv = new Date(t.bas + "T" + t.varis + ":00"); hv.setMinutes(hv.getMinutes() - 180);
              if (hv.getTime() > now){ seen[t.id + ":hv"] = 1; list.push({id: hash(t.id + ":hv"), title: T.hv.split("{c}").join(dest), body: T.hb.split("{t}").join(t.varis), schedule: {at: hv, allowWhileIdle: true}, extra: {vt: "g", url: "/#seyahatim"}}); }
            }
            [7, 1].forEach(function(n){
              var at = new Date(t.bas + "T09:00:00"); at.setDate(at.getDate() - n);
              if (at.getTime() <= now) return;
              seen[t.id + ":g" + n] = 1;
              list.push({id: hash(t.id + ":g" + n), title: n === 1 ? T.s1.split("{c}").join(dest) : T.s7.split("{c}").join(dest).split("{n}").join(n), body: T.sb, schedule: {at: at, allowWhileIdle: true}, extra: {vt: "g", url: "/#seyahatim"}});
            });
          });
          return kvSet("seen", seen).then(function(){ return list.length ? LN.schedule({notifications: list}) : null; });
        });
      });
    };
    var calis = false;
    var kontrol = function(){
      if (calis) return; calis = true;
      motor.then(function(M){
        if (!M) return;
        return M.check({kvGet: kvGet, kvSet: kvSet, granted: function(){ return perm === "granted"; },
          feed: function(){ return fetch(BASE + "/uyarilar.json", {cache: "no-cache"}).then(function(r){ return r.json(); }).catch(function(){ return fetch("/uyarilar.json").then(function(r){ return r.json(); }).catch(function(){ return null; }); }); }
        }).then(function(out){
          var n = (out || []).slice(0, 4).map(function(o){ return {id: hash(o.tag), title: o.title, body: o.body, extra: {url: "/#seyahatim"}}; });
          return n.length && perm === "granted" ? LN.schedule({notifications: n}) : null;
        }).then(function(){ return planla(M); });
      }).catch(function(){}).then(function(){ calis = false; });
    };
    window.VTPWA = {
      native: true, base: BASE,
      state: function(){ return {notif: perm, standalone: true, installable: false, ios: false}; },
      install: function(){ return Promise.resolve(false); },
      askNotify: function(){ return LN.requestPermissions().then(function(p){ perm = map(p.display); fire(); return perm; }); },
      periodic: function(){ return Promise.resolve(); },
      check: function(){ setTimeout(kontrol, 300); }
    };
    LN.checkPermissions().then(function(p){ perm = map(p.display); fire(); kontrol(); }).catch(function(){});
    LN.addListener("localNotificationActionPerformed", function(a){ var u = a && a.notification && a.notification.extra && a.notification.extra.url; if (u) location.hash = u.replace(/^\/?/, "").replace(/^#?/, "#"); });
    if (APP) APP.addListener("appStateChange", function(s){ if (s.isActive) kontrol(); });
    // Ana ekran kısayolları (Android shortcuts.xml, iOS Quick Actions) https://verotrip.com/#<anahtar> açar; kullanıcının dilindeki sayfaya gidilir.
    var KIS = {seyahatim: 1, dogrulayici: 1, ulkeler: 1};
    var git = function(u){
      var m = /^https:\/\/verotrip\.com\/?#([a-z]+)$/.exec(u || ""); if (!m || !KIS[m[1]]) return;
      var l = "tr"; try { l = localStorage.getItem("site-lang") || (document.documentElement.lang || "tr").slice(0, 2); } catch(e) {}
      if (!/^[a-z]{2}$/.test(l)) l = "tr";
      var hedef = "/" + l + "/" + m[1] + "/"; if (location.pathname !== hedef) location.href = hedef;
    };
    if (APP){ APP.addListener("appUrlOpen", function(d){ git(d && d.url); }); if (APP.getLaunchUrl) APP.getLaunchUrl().then(function(d){ var k = "vt-kisayol"; try { if (d && d.url && sessionStorage.getItem(k) !== d.url){ sessionStorage.setItem(k, d.url); git(d.url); } } catch(e) {} }).catch(function(){}); }
    // Paylaşım: Android WebView'da navigator.share yok; rota kartı (resim) ve bağlantılar sistem paylaşım sayfasıyla paylaşılır.
    var SH = C.Plugins.Share, FS = C.Plugins.Filesystem;
    if (SH){
      navigator.canShare = function(d){ return !!d && (!d.files || !!FS); };
      navigator.share = function(d){
        d = d || {}; var f = (d.files || [])[0];
        var dosya = f && FS ? new Promise(function(res, rej){ var r = new FileReader(); r.onload = function(){ res(String(r.result).split(",")[1]); }; r.onerror = rej; r.readAsDataURL(f); })
          .then(function(b64){ return FS.writeFile({path: String(f.name || "verotrip.png").replace(/[^a-z0-9._-]/gi, "-"), data: b64, directory: "CACHE"}); }).then(function(w){ return [w.uri]; }) : Promise.resolve(null);
        return dosya.then(function(files){ var o = {title: d.title, text: d.text, url: d.url, dialogTitle: d.title}; if (files) o.files = files; return SH.share(o); });
      };
    }
    // İnternetsiz kullanım (uygulama): service worker yalnız önbellek için kaydedilir (bildirimler yukarıdaki yerel eklentiyle).
    // Günde bir kez bu dilin ana sayfası, Seyahatim ve kontrol listesi, kullandıkları dosyalar ve modül sayfaları önbelleğe alınır;
    // bağlantı yokken bu sayfalar ve cihazdaki seyahatler açılır.
    if ("serviceWorker" in navigator){
      var onbellek = function(){
        var l = (document.documentElement.lang || "tr").slice(0, 2), gun = new Date().toISOString().slice(0, 10), k = "vt-cevrimdisi";
        try { if (localStorage.getItem(k) === l + ":" + gun) return; } catch(e) {}
        var sayfalar = ["/" + l + "/", "/" + l + "/seyahatim/", "/" + l + "/kontrol/"], urls = sayfalar.slice(), ara = /(?:src|href)="(\/[^"#?]+\.(?:js|css|html|json|woff2|svg|png|webp))"/g, mod = /\/app\/m\/(?:seyahatim|kontrol)\.[0-9a-f]+\.html/g;
        var al = function(u){ return fetch(u).then(function(r){ return r.ok ? r.text() : ""; }).catch(function(){ return ""; }); };
        Promise.all(sayfalar.map(al)).then(function(hs){
          var js = [];
          hs.forEach(function(h){ var m; ara.lastIndex = 0; while ((m = ara.exec(h))){ if (urls.indexOf(m[1]) < 0) urls.push(m[1]); if (/^\/app\/(?:d\/)?vt\.[0-9a-f]+(?:\.[a-z]{2})?\.js$/.test(m[1]) && js.indexOf(m[1]) < 0) js.push(m[1]); } });
          return Promise.all(js.map(al)).then(function(ts){ ts.forEach(function(t){ (t.match(mod) || []).forEach(function(u){ if (urls.indexOf(u) < 0) urls.push(u); }); }); });
        }).then(function(){
          return navigator.serviceWorker.ready.then(function(r){ if (r.active){ r.active.postMessage({vt: "onbellek", urls: urls.map(function(u){ return location.origin + u; })}); try { localStorage.setItem(k, l + ":" + gun); } catch(e) {} } });
        }).catch(function(){});
      };
      var kaydet = function(){ navigator.serviceWorker.register("/sw.js", {scope: "/"}).then(function(){ setTimeout(onbellek, 4000); }).catch(function(){}); };
      if (document.readyState === "complete") kaydet(); else window.addEventListener("load", kaydet);
    }
    return;
  }
  window.addEventListener("beforeinstallprompt", function(e){ e.preventDefault(); evt = e; fire(); });
  window.addEventListener("appinstalled", function(){ evt = null; fire(); });
  var api = {
    state: function(){
      var n = ("Notification" in window && "serviceWorker" in navigator) ? Notification.permission : "unsupported";
      return {notif: n, standalone: standalone, installable: !!evt, ios: ios};
    },
    install: function(){
      if (!evt) return Promise.resolve(false);
      evt.prompt();
      return evt.userChoice.then(function(r){ evt = null; fire(); return r.outcome === "accepted"; });
    },
    askNotify: function(){
      if (!("Notification" in window)) return Promise.resolve("unsupported");
      return Promise.resolve(Notification.requestPermission()).then(function(p){ if (p === "granted") api.periodic(); fire(); return p; });
    },
    periodic: function(){
      if (!("serviceWorker" in navigator)) return Promise.resolve();
      return navigator.serviceWorker.ready.then(function(r){
        if (!("periodicSync" in r) || !navigator.permissions) return;
        return navigator.permissions.query({name: "periodic-background-sync"}).then(function(s){
          if (s.state === "granted") return r.periodicSync.register("vt-kontrol", {minInterval: 12 * 3600 * 1000});
        });
      }).catch(function(){});
    },
    onbellek: function(){
      navigator.serviceWorker.ready.then(function(r){
        var urls = [location.href.split("#")[0]];
        try { performance.getEntriesByType("resource").forEach(function(e){ if (e.name.indexOf(location.origin) === 0) urls.push(e.name); }); } catch(e) {}
        try { document.querySelectorAll("iframe[src]").forEach(function(f){ urls.push(f.src); }); } catch(e) {}
        if (r.active) r.active.postMessage({vt: "onbellek", urls: urls});
      }).catch(function(){});
    },
    check: function(){
      if (!("serviceWorker" in navigator)) return;
      navigator.serviceWorker.ready.then(function(r){ if (r.active) r.active.postMessage({vt: "check"}); }).catch(function(){});
    }
  };
  window.VTPWA = api;
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")){
    var reg = function(){ navigator.serviceWorker.register("/sw.js", {scope: "/"}).then(function(){ fire(); api.periodic(); api.check(); api.onbellek(); }).catch(function(){}); };
    if (document.readyState === "complete") reg(); else window.addEventListener("load", reg);
  }
})();
