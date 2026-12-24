// Yılbaşı sahnesi (Tuna 24.12.2026). vt.js bunu yalnız yılbaşı günlerinde (başlangıç vt.js'te, bitiş 2 Ocak) ve ana sayfada, sayfa açıldıktan sonra yükler.
// Gündüz sahnesi geceye döner; yeni yıl, ilk girdiği yerden başlayıp durak durak dünyayı dolaşır. Yıl hesaplanır, her yıl kendiliğinden çalışır.
// Deneme: /en/?yilbasi=2026-12-31T14:59:30Z (o andan başlar). Üretici ve kurallar: kaynak/araclar/yilbasi/uret.js
(function(){
  if (window.vtYilbasi) return;
  const D = __DURAK__, T = (x => x[L] || x.en)(__METIN__), SAHNE = "__SAHNE__", VERO = "__VERO__";
  const st = document.createElement("style"); st.textContent = `__CSS__`; document.head.appendChild(st);
  const q = /[?&]yilbasi=([^&]+)/.exec(location.search), q0 = q ? Date.parse(decodeURIComponent(q[1])) : NaN, fark = isNaN(q0) ? 0 : q0 - Date.now();
  const simdi = () => Date.now() + fark, DK = 60000, SA = 3600000;
  const Y = (d => d.getMonth()===11 ? d.getFullYear()+1 : d.getFullYear())(new Date(simdi())), T0 = Date.UTC(Y, 0, 1);
  const an = d => T0 - d[2]*SA, SON = T0 + 12*SA; // SON: tarih çizgisinin öbür yanı da yeni yılda
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  let dur = false; try { dur = sessionStorage.getItem("vt-yb-dur")==="1"; } catch(e) {}
  const sakin = () => dur || mq.matches;
  const yz = (s, o) => esc(s).replace(/\{(\w)\}/g, (_, k) => o[k]);
  const ad = d => d[3] ? d[3][L] || d[3].en : cName(d[0]);
  const url = d => "/"+L+"/ulke-"+d[0].toLowerCase()+"/"+(d[1] && (L==="tr" || L==="en") ? d[1]+"/" : "");
  const dil = L==="ar" ? "ar-u-nu-latn" : L==="en" ? "en-GB" : L;
  const saat = d => new Intl.DateTimeFormat(dil, {timeZone:"UTC", hour:"2-digit", minute:"2-digit", hourCycle:"h23"}).format(simdi() + d[2]*SA);
  const iki = n => String(n).padStart(2, "0");
  const kalan = ms => { const s = Math.max(0, Math.ceil(ms/1000)), g = Math.floor(s/86400), h = Math.floor(s%86400/3600), m = Math.floor(s%3600/60);
    return (g ? esc(new Intl.NumberFormat(dil, {style:"unit", unit:"day", unitDisplay:"long"}).format(g))+" " : "")+'<bdi dir="ltr">'+iki(h)+":"+iki(m)+(mq.matches ? "" : ":"+iki(s%60))+'</bdi>'; };
  const UCAK = '<svg viewBox="0 0 64 40" aria-hidden="true"><path d="M4 21 60 4 42 36 29 26z" fill="#fff"/><path d="M60 4 29 26l-3 11 7-8z" fill="#cfe4f7"/><path d="M4 21 60 4 29 26" fill="none"/></svg>';
  let hero = null, kok = null, cv = null, cx = null, no = -9, dk = -1, n0 = 0, coskuSon = 0;

  // Sıradaki durak: henüz yeni yıla girmemiş ilk yer (hepsi girdiyse D.length)
  const sira = () => { const t = simdi(), i = D.findIndex(d=>an(d) > t); return i<0 ? D.length : i; };
  function yazi(){
    const t = simdi(), i = sira(), once = D[i-1], yeni = once && t - an(once) < 10*DK || i===D.length && t < SON;
    const u = t >= SON ? T.mutlu : i===0 ? T.yolaCik : T.yolda;
    const b = t >= SON ? yz(T.bitti, {y:Y}) : yeni ? yz(T.kutla, {c:'<b>'+esc(ad(once))+'</b>'}) : yz(i===0 ? T.ilk : T.sonraki, {c:'<b>'+esc(ad(D[i]))+'</b>'});
    const a = kok.querySelector(".yb-u"), h = kok.querySelector(".yb-h"), s = kok.querySelector(".yb-s"), uu = yz(u, {y:Y});
    if (a.innerHTML!==uu) a.innerHTML = uu;
    if (h.innerHTML!==b) h.innerHTML = b;
    const k = i<D.length ? (yeni ? yz(T.sonraki, {c:esc(ad(D[i]))})+" · " : "")+kalan(an(D[i]) - t) : T.nereye && t>=SON ? esc(T.nereye) : "";
    if (s.innerHTML!==k) s.innerHTML = k;
    s.classList.toggle("kc", !!yeni || i===D.length);
  }
  // Yol: ekrana sığan kadar durak; sıradaki durak ortada kalır.
  function yol(){
    const t = simdi(), i = sira(), w = kok.clientWidth, n = Math.min(D.length, w<480 ? 4 : w<760 ? 6 : 9), bas = Math.max(0, Math.min(D.length-n, i-Math.floor(n/2)));
    const o = i>0 ? an(D[i-1]) : an(D[0])-8*86400000, f = i<D.length ? Math.max(0, Math.min(1, (t-o)/(an(D[i])-o))) : 1;
    const p = i===D.length ? 1 : i===0 ? (.06+.3*f)/n : (i-bas-.5+f)/n, egri = x => 4*(x-.5)*(x-.5);
    kok.querySelector(".yb-d").innerHTML = D.slice(bas, bas+n).map((d, k)=>'<li class="'+(bas+k<i ? "ok" : bas+k===i ? "sir" : "")+'" style="--e:'+egri((k+.5)/n).toFixed(3)+'"><a href="'+esc(url(d))+'"><i></i><span>'+esc(ad(d))+'</span><time dir="ltr">'+esc(saat(d))+'</time></a></li>').join("");
    const y = kok.querySelector(".yb-y"); y.style.setProperty("--p", (p*100).toFixed(2)+"%");  kok.querySelector(".yb-r").style.setProperty("--g", (p*100).toFixed(2)+"%"); y.style.setProperty("--e", egri(p).toFixed(3)); y.style.setProperty("--a", ((p-.5)*16).toFixed(1)+"deg"); y.classList.toggle("son", i===D.length); y.classList.toggle("bas", i===0);
  }
  function tik(){
    if (!kok || !kok.isConnected) return;
    const i = sira(), m = Math.floor(simdi()/DK);
    if (no!==-9 && i>no) cosku();
    if (i!==no || m!==dk){ no = i; dk = m; yol(); }
    yazi();
  }

  // Havai fişek: tek tuval, yalnız görünürken çalışır; formda yazılırken ve "durdur"da yeni fişek atılmaz.
  const RENK = ["#ffd166","#ff9b6b","#7fe3de","#ffffff","#9fd0ff"];
  let P = [], raf = 0, son = 0, sonraki = 0, gorunur = false, W = 0, H = 0, alan = [];
  function olc(){
    if (!hero || !cv) return; const r = hero.getBoundingClientRect(), k = Math.min(devicePixelRatio||1, 1.5);
    W = r.width; H = r.height; cv.width = Math.round(W*k); cv.height = Math.round(H*k); cx.setTransform(k, 0, 0, k, 0, 0);
    const g = document.createRange(); g.selectNodeContents(hero.querySelector("h1")); const b = g.getBoundingClientRect(), y = kok.getBoundingClientRect(), f = hero.querySelector(".gdf"), fy = (f ? f.getBoundingClientRect().top : b.bottom) - r.top, yan = (W-Math.max(b.width, 640))/2; hero.style.setProperty("--k", Math.round(W/2-yan+24)+"px");
    alan = [[W*(W<700 ? .16 : .14), W*(W<700 ? .7 : .82), y.bottom-r.top+(W<700 ? -4 : 18), y.bottom-r.top+46, W<700 ? 54 : 88]];
    if (yan>190){ const u = b.top-r.top-10; alan.push([70, yan-105, u, fy-80, 78], [W-yan+105, W-70, u, fy-80, 78]); }
  }
  function patlat(o){
    const a = alan[o===undefined ? Math.floor(Math.random()*alan.length) : o%alan.length]; if (!a) return;
    const x = a[0]+Math.random()*(a[1]-a[0]), y = a[2]+Math.random()*Math.max(1, a[3]-a[2]), c = RENK[Math.floor(Math.random()*RENK.length)], c2 = Math.random()<.4 ? "#ffffff" : c, n = W<700 ? 48 : 72, om = 1.7+Math.random()*.6, boy = .7+Math.random()*.4;
    // hız, sürtünmeyle toplam yol = yarıçap olacak şekilde (e^-2.6t)
    for (let i=0;i<n;i++){ const g = i/n*Math.PI*2, h = a[4]*boy*2.6*[1,.55,.82,.3][i%4]*(.9+Math.random()*.2); P.push({x, y, vx:Math.cos(g)*h, vy:Math.sin(g)*h, t:0, om:om*(.8+Math.random()*.2), c:i%2 ? c : c2}); }
  }
  // Yalnız ekranda görünen gökyüzüne atılır; kaydırılmış sayfada boşa gitmez.
  function at(){ const u = hero.getBoundingClientRect().top, g = alan.map((a, i)=>i).filter(i=>u+alan[i][3]>70 && u+alan[i][2]<innerHeight); if (g.length) patlat(g[n0++%g.length]); }
  function ciz(dt){
    cx.clearRect(0, 0, W, H); cx.lineCap = "round"; const s = Math.exp(-2.6*dt);
    P = P.filter(p=>(p.t += dt) < p.om);
    for (const p of P){ p.x += p.vx*dt; p.y += p.vy*dt; p.vx *= s; p.vy = p.vy*s + 26*dt; const k = 1-p.t/p.om;
      cx.globalAlpha = Math.min(1, k*1.5); cx.strokeStyle = p.c; cx.lineWidth = 1.1+1.9*k; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x-p.vx*.16-.1, p.y-p.vy*.16); cx.stroke(); }
    cx.globalAlpha = 1;
  }
  const yaziyor = () => { const a = document.activeElement; return !!a && hero.contains(a) && /^(INPUT|SELECT)$/.test(a.tagName); };
  function kare(z){
    raf = 0; if (!gorunur || sakin() || document.hidden || !hero.isConnected) return;
    const dt = Math.min(.05, (z-son)/1000 || 0); son = z;
    if (z>=sonraki && !yaziyor()){ at(); if (z<coskuSon) at(); sonraki = z + (z<coskuSon ? 380 : 650+Math.random()*750); }
    ciz(dt); raf = requestAnimationFrame(kare);
  }
  const basla = () => { if (!raf && gorunur && !sakin()) { son = performance.now(); raf = requestAnimationFrame(kare); } };
  // Hareket istemeyen ziyaretçiye tek duran görüntü
  function duran(){ if (raf) cancelAnimationFrame(raf); raf = 0; P = []; alan.forEach((_, i)=>patlat(i)); patlat(0); for (let i=0;i<16;i++) ciz(.03); }
  function cosku(){ coskuSon = performance.now() + 9000; sonraki = 0; basla(); }
  function durum(){ hero.classList.toggle("yb-dur", sakin()); const b = kok.querySelector(".yb-b"); b.hidden = mq.matches; b.querySelector("span").textContent = dur ? T.oynat : T.durdur; b.dataset.d = dur ? 1 : 0; if (sakin()) duran(); else { P = []; basla(); } }

  const io = "IntersectionObserver" in window && new IntersectionObserver(es=>es.forEach(e=>{ gorunur = e.isIntersecting; basla(); }));
  function kur(ilk){
    const h = document.querySelector("#view > section.hero.hq"); if (!h || h.querySelector(".yb")) return;
    hero = h; no = -9; dk = -1;
    h.insertAdjacentHTML("afterbegin", '<div class="yb-gece" aria-hidden="true"><div class="yb-yildiz"></div><div class="yb-sahne"></div><div class="yb-ay"></div><canvas></canvas><div class="yb-vero"></div></div>');
    h.insertAdjacentHTML("beforeend", '<section class="yb" aria-label="'+yz(T.yolda, {y:Y})+'"><p class="yb-u"></p><p class="yb-h"></p><p class="yb-s" role="timer"></p><div class="yb-r"><svg class="yb-c" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100Q50-100 100 100"/></svg><svg class="yb-c yb-c2" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100Q50-100 100 100"/></svg><div class="yb-y" aria-hidden="true"><span>'+Y+'</span>'+UCAK+'</div><ol class="yb-d"></ol></div><p class="yb-l"><a href="/'+L+'/travel-map/">'+esc(T.harita)+'</a><button type="button" class="yb-b"><i aria-hidden="true"></i><span></span></button></p></section>');
    kok = h.querySelector(".yb"); cv = h.querySelector("canvas"); cx = cv.getContext("2d");
    kok.querySelector(".yb-b").addEventListener("click", ()=>{ dur = !dur; try { sessionStorage.setItem("vt-yb-dur", dur ? "1" : "0"); } catch(e) {} durum(); });
    h.classList.add("yb-on"); if (ilk && !mq.matches){ h.classList.add("yb-gir"); setTimeout(()=>h.classList.remove("yb-gir"), 2200); }
    const m = document.querySelector('meta[name="theme-color"][media*="light"]'); if (m) m.content = getComputedStyle(h).getPropertyValue("--hero-top").trim();
    dispatchEvent(new Event("scroll")); // üst şeridin rengi (vt.js --vt-ust) gece rengini alsın
    tik(); olc(); durum(); if (io){ io.disconnect(); io.observe(h); } else { gorunur = true; basla(); }
  }
  let ot = 0; addEventListener("resize", ()=>{ clearTimeout(ot); ot = setTimeout(()=>{ if (!hero || !hero.isConnected) return; dk = -1; tik(); olc(); if (sakin()) duran(); }, 150); }, {passive:true});
  document.addEventListener("visibilitychange", ()=>{ if (!document.hidden){ tik(); basla(); } });
  if (mq.addEventListener) mq.addEventListener("change", ()=>{ if (hero && hero.isConnected) durum(); });
  // Form satır ekleyince sahne uzar: tuval yeniden ölçülür
  const ro = "ResizeObserver" in window && new ResizeObserver(()=>{ if (hero && hero.isConnected && cv && Math.abs(hero.offsetHeight-H)>2){ olc(); if (sakin()) duran(); } });
  new MutationObserver(()=>{ kur(false); if (ro && hero){ ro.disconnect(); ro.observe(hero); } }).observe(document.getElementById("view"), {childList:true});
  setInterval(tik, 1000);
  window.vtYilbasi = {duraklar:D, yil:Y};
  // Görseller hazır olmadan gece açılmaz; yarım sahne görünmez.
  Promise.all([SAHNE, VERO].map(u=>new Promise(r=>{ const i = new Image(); i.onload = i.onerror = r; i.src = u; }))).then(()=>{ kur(true); if (ro && hero) ro.observe(hero); });
})();
