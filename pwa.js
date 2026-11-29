/* VeroTrip PWA yardımcısı: service worker kaydı, "ana ekrana ekle", bildirim izni, periyodik kontrol.
   Rehber sayfasında ve statik sayfalarda yüklenir; Seyahatim modülü window.parent.VTPWA üzerinden kullanır. */
(function(){
  if (window.VTPWA) return;
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  var evt = null;
  function fire(){ try { window.dispatchEvent(new Event("vtpwa")); } catch(e) {} }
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
    check: function(){
      if (!("serviceWorker" in navigator)) return;
      navigator.serviceWorker.ready.then(function(r){ if (r.active) r.active.postMessage({vt: "check"}); }).catch(function(){});
    }
  };
  window.VTPWA = api;
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")){
    var reg = function(){ navigator.serviceWorker.register("/sw.js", {scope: "/"}).then(function(){ fire(); api.periodic(); api.check(); }).catch(function(){}); };
    if (document.readyState === "complete") reg(); else window.addEventListener("load", reg);
  }
})();
