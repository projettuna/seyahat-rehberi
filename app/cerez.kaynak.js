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

  // Bant dili sayfa dilini izler (kök sayfa ve dil değiştirme): metinler üretimde cerez.json dosyasından gömülür.
  var CZ = {"tr":{"baslik":"Çerezler","metin":"Siteyi nasıl kullandığınızı anlamak için, izin verirseniz Google Analytics çerezlerini kullanırız. Reklam çerezi yoktur; izin vermezseniz site aynı şekilde çalışır.","detay":"Ayrıntılar","kabul":"Kabul et","reddet":"Reddet","ayarlar":"Çerez tercihleri"},"en":{"baslik":"Cookies","metin":"With your permission we use Google Analytics cookies to understand how the site is used. No advertising cookies; the site works the same if you decline.","detay":"Details","kabul":"Accept","reddet":"Decline","ayarlar":"Cookie preferences"},"de":{"baslik":"Cookies","metin":"Mit Ihrer Einwilligung nutzen wir Google-Analytics-Cookies, um die Nutzung der Website zu verstehen. Keine Werbe-Cookies; ohne Einwilligung funktioniert die Website genauso.","detay":"Details","kabul":"Akzeptieren","reddet":"Ablehnen","ayarlar":"Cookie-Einstellungen"},"fr":{"baslik":"Cookies","metin":"Avec votre accord, nous utilisons les cookies Google Analytics pour comprendre l'usage du site. Aucun cookie publicitaire ; le site fonctionne de la même façon si vous refusez.","detay":"Détails","kabul":"Accepter","reddet":"Refuser","ayarlar":"Préférences cookies"},"nl":{"baslik":"Cookies","metin":"Met uw toestemming gebruiken we Google Analytics-cookies om te begrijpen hoe de site wordt gebruikt. Geen advertentiecookies; zonder toestemming werkt de site hetzelfde.","detay":"Details","kabul":"Accepteren","reddet":"Weigeren","ayarlar":"Cookievoorkeuren"},"es":{"baslik":"Cookies","metin":"Con su permiso usamos cookies de Google Analytics para entender cómo se usa el sitio. Sin cookies publicitarias; si las rechaza, el sitio funciona igual.","detay":"Detalles","kabul":"Aceptar","reddet":"Rechazar","ayarlar":"Preferencias de cookies"},"it":{"baslik":"Cookie","metin":"Con il vostro consenso usiamo i cookie di Google Analytics per capire come viene usato il sito. Nessun cookie pubblicitario; se rifiutate il sito funziona allo stesso modo.","detay":"Dettagli","kabul":"Accetta","reddet":"Rifiuta","ayarlar":"Preferenze cookie"},"ru":{"baslik":"Файлы cookie","metin":"С вашего согласия мы используем cookie Google Analytics, чтобы понимать, как используется сайт. Рекламных cookie нет; без согласия сайт работает так же.","detay":"Подробнее","kabul":"Принять","reddet":"Отклонить","ayarlar":"Настройки cookie"},"ar":{"baslik":"ملفات تعريف الارتباط","metin":"بموافقتك نستخدم ملفات تعريف الارتباط من Google Analytics لفهم كيفية استخدام الموقع. لا توجد ملفات إعلانية، ويعمل الموقع بالشكل نفسه إذا رفضت.","detay":"التفاصيل","kabul":"قبول","reddet":"رفض","ayarlar":"تفضيلات ملفات الارتباط"},"zh":{"baslik":"Cookie","metin":"经您同意，我们使用 Google Analytics Cookie 了解网站的使用情况。没有广告 Cookie；拒绝后网站照常使用。","detay":"详情","kabul":"接受","reddet":"拒绝","ayarlar":"Cookie 设置"},"ja":{"baslik":"Cookie","metin":"同意いただいた場合のみ、サイトの利用状況を把握するため Google Analytics の Cookie を使用します。広告用 Cookie はなく、拒否してもサイトは同じように使えます。","detay":"詳細","kabul":"同意する","reddet":"拒否する","ayarlar":"Cookie 設定"}};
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
  if (v === "1") ga(); else if (v !== "0") open();
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-cz],.vt-cz-ac"); if (!b) return;
    if (b.classList.contains("vt-cz-ac")) { open(); return; }
    if (b.getAttribute("data-cz") === "1") { set("1"); ga(); } else { set("0"); wipe(); }
    close();
  });
})();
