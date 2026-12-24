/* Çerez onayı (KVKK/GDPR): Google Analytics yalnızca "Kabul et" seçilirse yüklenir. Seçim localStorage "vt-cerez"de (1/0).
   Reklam çerezi yok. Ayarlar düğmesiyle seçim her an değiştirilebilir. */
(function(){
  var ID = "__GA__", K = "vt-cerez", box = document.getElementById("vt-cz");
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

  // Bant dili sayfa dilini izler (kök sayfa ve dil değiştirme): metinler üretimde cerez.json dosyasından gömülür.
  var CZ = __CZ__;
  function loc(){
    var l = (document.documentElement.lang || "en").slice(0,2), z = CZ[l] || CZ.en; if (!box || !z) return;
    var p = box.querySelector("p"), bs = box.querySelectorAll("[data-cz]");
    if (p) { p.innerHTML = ""; var b = document.createElement("b"); b.textContent = z.baslik; p.appendChild(b); p.appendChild(document.createTextNode(" " + z.metin + " "));
      var a = document.createElement("a"); a.href = "/" + (CZ[l] ? l : "en") + "/cerez/"; a.textContent = z.detay; p.appendChild(a); }
    bs.forEach(function(x){ x.textContent = x.getAttribute("data-cz") === "1" ? z.kabul : z.reddet; });
    document.querySelectorAll(".vt-cz-link .vt-cz-ac").forEach(function(x){ x.textContent = z.ayarlar; });
    box.setAttribute("aria-label", z.baslik); box.dir = l === "ar" ? "rtl" : "ltr";
  }
  try { new MutationObserver(loc).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]}); } catch(e){}
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", loc); else setTimeout(loc, 0);
  var v = get();
  if (v === "1") ga(); else if (v !== "0") { loc(); open(); }
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-cz],.vt-cz-ac"); if (!b) return;
    if (b.classList.contains("vt-cz-ac")) { open(); return; }
    if (b.getAttribute("data-cz") === "1") { set("1"); ga(); } else { set("0"); wipe(); }
    close();
  });
})();
