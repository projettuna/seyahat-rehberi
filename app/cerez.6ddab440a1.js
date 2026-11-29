/* Çerez onayı (KVKK/GDPR): Google Analytics yalnızca "Kabul et" seçilirse yüklenir. Seçim localStorage "vt-cerez"de (1/0).
   Reklam çerezi yok. Ayarlar düğmesiyle seçim her an değiştirilebilir. */
(function(){
  var ID = "G-PTVZFXXRLL", K = "vt-cerez", box = document.getElementById("vt-cz");
  function get(){ try { return localStorage.getItem(K); } catch(e){ return null; } }
  function set(v){ try { localStorage.setItem(K, v); } catch(e){} }
  function ga(){
    if (window.__vtga) return; window.__vtga = 1;
    window.dataLayer = window.dataLayer || []; window.gtag = function(){ dataLayer.push(arguments); };
    gtag("consent", "default", {analytics_storage:"granted", ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied"});
    gtag("js", new Date()); gtag("config", ID);
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID; document.head.appendChild(s);
  }
  function wipe(){
    document.cookie.split(";").forEach(function(c){ var n = c.split("=")[0].trim(); if (/^_ga/.test(n)) ["", "; domain=.verotrip.com", "; domain=verotrip.com"].forEach(function(d){ document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d; }); });
    if (window.gtag) gtag("consent", "update", {analytics_storage:"denied"});
  }
  function open(){ if (box){ box.hidden = false; document.body.classList.add("vt-cz-acik"); } }
  function close(){ if (box){ box.hidden = true; document.body.classList.remove("vt-cz-acik"); } }
  var v = get();
  if (v === "1") ga(); else if (v !== "0") open();
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-cz],.vt-cz-ac"); if (!b) return;
    if (b.classList.contains("vt-cz-ac")) { open(); return; }
    if (b.getAttribute("data-cz") === "1") { set("1"); ga(); } else { set("0"); wipe(); }
    close();
  });
})();
