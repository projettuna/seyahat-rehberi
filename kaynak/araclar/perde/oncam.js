// Ana sayfadaki perdenin yol penceresi ve "Arabayla" ön cam görünümü (27.12.2026, Tuna: birleşik tasarım "uygula").
// vt.js bunu yalnız ana sayfada, sayfa açıldıktan sonra yükler. Üretici: kaynak/araclar/perde/uret.js
// Durum vt.js'teki PV nesnesinden gelir (hedef, vize, gezilecek, acil, fotoğraf); sınır bilgisi veri/yol/v-<dil>.json'dan, ortak adları ULKE.ort'tan okunur.
(function(){
  if (window.vtPerde) return;
  const M = (x => x[L] || x.en)(__METIN__);
  const st = document.createElement("style"); st.textContent = `__CSS__`; document.head.appendChild(st);
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const N = 7, GAP = 90, D = 17;
  let g, W = 0, H = 0, VB = 0, HZ = 0, F = 0, CH = 0, DPR = 1, p = 0, look = 0, flash = 0, AIM = 0;
  __CIZIM__
  const stopZ = i => i*GAP + D;
  let cam = 0, hits = [];
  function draw(t, small){
    const i0 = Math.min(N-1, Math.floor(p)), m = p - i0;
    cam = camFor(p);
    const col = k => mix(SKY[i0][k], SKY[i0+1][k], m);
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    const gr = g.createLinearGradient(0, 0, 0, HZ); gr.addColorStop(0, col(0)); gr.addColorStop(1, col(1)); g.fillStyle = gr; g.fillRect(0, 0, W, HZ+1);
    const wide = W >= 800; let off = 0;
    for (let i = 1; i <= N; i++){ const w = Math.max(0, 1 - Math.abs(p-i)); if (w > 0 && OX[i]){ const sx = OX[i]*F/D, want = AIM || (wide ? W*.64 : W*.56); off += w*w*(3-2*w)*(want - (W/2+sx)); } }
    if (small) off = AIM - W/2 - OX[1]*F/(stopZ(1)-cam);
    const cx = W/2 + off + look;
    C(cx+W*.22, HZ-HZ*.22, wide ? 30 : 18, "#ffd39a");
    const mh = (a, sc, amp, c) => { const pts = [[-20, HZ+1]]; for (let x = -20; x <= W+40; x += 24){ const u = (x - off*.2 - look*.4 + cam*sc)/a; pts.push([x, HZ - amp*(.55 + .3*Math.sin(u) + .2*Math.sin(u*2.7+1))]); } pts.push([W+40, HZ+1]); P(pts, c); };
    const alp = Math.max(.35, 1 - Math.abs(p-4)/2.5);
    mh(70, .2, (wide ? 150 : 90)*alp, col(3)); mh(43, .5, (wide ? 60 : 36), mix(SKY[i0][2], SKY[i0+1][3], .5));
    g.fillStyle = col(2); g.fillRect(0, HZ, W, H-HZ);
    const PX = (x, z) => cx + x*F/z, PY = (y, z) => HZ + (CH-y)*F/z;
    const quad = (x1, x2, z1, z2, c) => P([[PX(x1,z1),PY(0,z1)],[PX(x2,z1),PY(0,z1)],[PX(x2,z2),PY(0,z2)],[PX(x1,z2),PY(0,z2)]], c);
    const near = CH*F/(H-HZ+40), far = 600;
    quad(-6.4, 6.4, near, far, "#59607a"); quad(-5.9, 5.9, near, far, "#1e2433");
    quad(-5.3, -5.05, near, far, "#e9e2d2"); quad(5.05, 5.3, near, far, "#ffb84d");
    for (let z = 12-(cam%12); z < 220; z += 12){ const a = Math.max(near, z), b = z+5; if (b > a) quad(-.14, .14, a, b, "#f3ecdd"); }
    const list = [];
    for (let z = 14-(cam%14); z < 260; z += 14){ const n = Math.round((cam+z)/14);
      [-1, 1].forEach(s=>{ list.push({z, f:()=>{ R(-.1,-1,.2,1,"#8b93ab"); R(-.1,-1,.2,.25, s<0 ? "#fff" : "#ffb84d"); }, x:s*7});
        const x = s*(13 + (n*7%5)*2.2 + (s>0 ? 3 : 0));
        list.push({z:z+5, x, f:()=>{ const h = 4 + (n*11%3); P([[0,-h-2],[.7,-h*.6],[.45,-.3],[-.45,-.3],[-.7,-h*.6]], "#16302c"); }}); }); }
    for (let i = 1; i <= N; i++){ const dz = stopZ(i) - cam; if (dz > 5 && dz < 330) list.push({z:dz, x:OX[i], id:i, f:()=>OBJ[i](t, dz)}); }
    list.sort((a, b)=>b.z - a.z);
    if (!small) hits = [];
    for (const o of list){ const s = F/o.z; let sx = PX(o.x, o.z), k = s;
      if (o.id && !wide && !small && o.z < D*2){ const fit = Math.min(1, (W*.94)/(HALF[o.id]*2*s)); k = s*fit;
        const hw = HALF[o.id]*k, c = Math.max(hw+4, Math.min(W-hw-4, sx)), w = Math.max(0, Math.min(1, (D*2-o.z)/D)); sx += (c-sx)*w; }
      g.save(); g.translate(sx, PY(0, o.z)); g.scale(k, k); g.globalAlpha = o.z > 200 ? (330-o.z)/130 : o.z < 8 ? Math.max(0, (o.z-5)/3) : 1; o.f(); g.restore();
      if (!small && o.id && o.z < 120) hits.push({id:o.id, x:sx, y:PY(0, o.z), w:HALF[o.id]*k, h:10*k}); }
    if (!small){ g.fillStyle = "#0d1424"; g.beginPath(); g.moveTo(0, VB+4); g.quadraticCurveTo(W/2, VB-30, W, VB+4); g.lineTo(W, H); g.lineTo(0, H); g.fill(); }
  }

  /* ---- ana sayfadaki küçük pencere ---- */
  let miniT = 0, miniOn = true, gozlenen = null, io = null;
  function drawMini(t){
    const mini = document.getElementById("pvm"); if (!mini) return false;
    if (mini !== gozlenen){ gozlenen = mini; miniOn = true; miniT = -1e9; if (io) io.disconnect(); if ("IntersectionObserver" in window){ io = new IntersectionObserver(e=>miniOn = e[e.length-1].isIntersecting); io.observe(mini); } }
    if (!miniOn || t - miniT < (RM ? 600 : 50)) return true;
    miniT = t;
    const w = mini.clientWidth, h = mini.clientHeight; if (!w) return true;
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    if (mini.width !== Math.round(w*dpr) || mini.height !== Math.round(h*dpr)){ mini.width = Math.round(w*dpr); mini.height = Math.round(h*dpr); }
    g = mini.getContext("2d"); W = w; H = h; DPR = dpr; VB = h; HZ = h*.5; F = Math.min(w*.95, h*1.5); CH = Math.max(3, Math.min(7, (h-HZ)*D/F*.8));
    AIM = w*(document.dir === "rtl" ? .25 : .75); look = 0;
    p = .8 + (RM ? 0 : Math.sin(t/2600)*.035); draw(t, true); AIM = 0;
    return true;
  }

  /* ---- ön cam ---- */
  let car = null, cv, drive, stg, dash, screenEl, sign, gas, tp = 0, lookT = 0, cur = -1, cp = 0, clook = 0, open = false, dirty = true, holding = false, anim = 0, geri = null, sinir = null, ulke = "AT", raf = 0, lastT = 0, imzaSon = "";
  const $ = s => car.querySelector(s);
  const ok = d => '<svg class="pv-yon" viewBox="0 0 12 20" aria-hidden="true" width="12" height="20"><path d="'+(d ? "M2 2l8 8-8 8" : "M10 2 2 10l8 8")+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  function kur(){
    car = document.createElement("div"); car.id = "pvc"; car.hidden = true; car.setAttribute("role", "dialog"); car.setAttribute("aria-modal", "true"); car.setAttribute("aria-label", M.duraklar);
    car.innerHTML = '<section id="pvd"><div id="pvs"><canvas id="pvv" aria-hidden="true"></canvas><div class="pv-top"><button type="button" class="pv-back">'+ok(0)+esc(M.geri)+'</button></div><div id="pvt" aria-hidden="true"></div>'+
      '<div id="pvk"><div class="pvki"><div id="pve" aria-live="polite"></div><div class="pv-ctrl"><button type="button" class="pv-nav" data-yon="-1" aria-label="'+esc(M.onceki)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" id="pvg">'+esc(M.gaz)+'<small>'+esc(M.gazAlt)+'</small></button><button type="button" class="pv-nav" data-yon="1" aria-label="'+esc(M.sonraki)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>'+
      '<nav class="pv-stops" aria-label="'+esc(M.duraklar)+'">'+[0,1,2,3,4,5,6,7].map(i=>'<button type="button" data-go="'+i+'">'+esc(M["k"+i])+'</button>').join("")+'</nav></div></div></div></section>';
    document.body.appendChild(car);
    cv = $("#pvv"); drive = $("#pvd"); stg = $("#pvs"); dash = $("#pvk"); screenEl = $("#pve"); sign = $("#pvt"); gas = $("#pvg");
    $(".pv-back").addEventListener("click", ()=>kapat(true));
    car.addEventListener("wheel", stopAnim, {passive:true});
    car.addEventListener("keydown", e=>{ if (e.key === "Escape") kapat(true); });
    car.addEventListener("click", e=>{
      const go = e.target.closest("[data-go]"); if (go) goTo(+go.dataset.go);
      const y = e.target.closest("[data-yon]"); if (y){ const d = +y.dataset.yon; goTo(d < 0 ? Math.ceil(scrollP()-.05)-1 : Math.floor(scrollP()+.05)+1); }
      const c = e.target.closest("[data-c]"); if (c){ ulke = c.dataset.c; cur = -1; dirty = true; setTimeout(()=>{ const b = screenEl.querySelector('[data-c="'+ulke+'"]'); if (b) b.focus({preventScroll:true}); }, 120); }
    });
    let cd = null;
    cv.addEventListener("pointerdown", e=>{ stopAnim(); cd = {x:e.clientX, y:e.clientY, ly:e.clientY, m:e.pointerType === "mouse", moved:0}; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", e=>{ if (!cd) return; const dx = e.clientX - cd.x; cd.moved = Math.max(cd.moved, Math.abs(dx), Math.abs(e.clientY-cd.y)); lookT = Math.max(-W*.45, Math.min(W*.45, dx)); if (cd.m){ car.scrollTop += (cd.ly-e.clientY)*3; cd.ly = e.clientY; } });
    const end = e => { if (!cd) return; if (e.type === "pointerup" && cd.moved < 8){ const h = hits.filter(h=>Math.abs(e.clientX-h.x) < Math.max(28, h.w) && e.clientY < h.y+10 && e.clientY > h.y - Math.max(44, h.h)).pop(); if (h) goTo(h.id); } cd = null; lookT = 0; };
    cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    let downAt = 0;
    const gasOn = () => { stopAnim(); if (holding) return; holding = true; downAt = performance.now(); gas.classList.add("on"); };
    const gasOff = tap => { if (!holding) return; holding = false; gas.classList.remove("on"); if (tap && performance.now()-downAt < 250) goTo(Math.floor(scrollP()+.05)+1); };
    gas.addEventListener("pointerdown", e=>{ gas.setPointerCapture(e.pointerId); gasOn(); });
    gas.addEventListener("pointerup", ()=>gasOff(true)); gas.addEventListener("pointercancel", ()=>gasOff(false)); gas.addEventListener("lostpointercapture", ()=>gasOff(false));
    gas.addEventListener("keydown", e=>{ if (e.key === " " || e.key === "Enter"){ e.preventDefault(); if (!e.repeat) gasOn(); } });
    gas.addEventListener("keyup", e=>{ if (e.key === " " || e.key === "Enter"){ e.preventDefault(); gasOff(true); } });
    gas.addEventListener("contextmenu", e=>e.preventDefault());
    addEventListener("resize", ()=>{ if (open){ const i = cp; size(); car.scrollTop = yFor(i); } });
  }
  const range = () => drive.offsetHeight - stg.offsetHeight;
  const scrollP = () => Math.max(0, Math.min(N, car.scrollTop/range()*N));
  const yFor = i => range()*i/N;
  const stopAnim = () => cancelAnimationFrame(anim);
  function goTo(i, now){
    i = Math.max(0, Math.min(N, i)); stopAnim();
    if (RM || now){ car.scrollTop = yFor(i); return; }
    const a = car.scrollTop, b = yFor(i), t0 = performance.now(), dur = Math.min(1800, 450 + Math.abs(b-a)/range()*N*280);
    const step = t => { const k = Math.max(0, Math.min(1, (t-t0)/dur)), e = k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2; car.scrollTop = a + (b-a)*e; if (k < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  }
  function size(){ const w = stg.clientWidth, h = stg.clientHeight, dpr = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr); dirty = true; }
  function setGlobals(){
    g = cv.getContext("2d"); W = stg.clientWidth; H = stg.clientHeight; DPR = cv.width/W; VB = H - dash.offsetHeight;
    const wide = W >= 800; HZ = Math.min(wide ? VB*.56 : VB*.6, VB-100);
    F = wide ? Math.min(W*.6, VB*1.2) : Math.min(W*1.32, VB*1.1);
    CH = Math.max(3, Math.min(7, (VB-HZ-18)*D/F));
  }
  // Hedef ve fotoğraf PV'den; değişince tabela ve ekran yenilenir.
  function durumAl(){
    const k = [PV.iso, PV.ft, PV.acil, PV.durum].join("|"); if (k === imzaSon) return; imzaSon = k;
    M.ulke = cName(ulke).toLocaleUpperCase(L);
    CITY = fmt(M.rehber, {c:(PV.ad || "").toLocaleUpperCase(L)});
    IMG = new Image(); IMG.onload = ()=>dirty = true; if (PV.foto) IMG.src = PV.foto;
    cur = -1; dirty = true;
  }
  const IC = {
    bolt:'<path d="M26 3 9 27h12l-3 18 19-26H24z" fill="#b9f267"/>',
    map:'<path d="M24 3C15 3 9 10 9 18c0 11 15 27 15 27s15-16 15-27C39 10 33 3 24 3zm0 9a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" fill="#b9f267"/>',
    sos:'<path d="M24 4 46 43H2zM21 18v13h6V18zm0 16v5h6v-5z" fill="#b9f267" fill-rule="evenodd"/>',
    gate:'<path d="M5 14h7v30H5zM12 17h33v8H12z" fill="#b9f267"/>',
    city:'<path d="M3 44V22h11v22zm14 0V6h14v38zm17 0V17h11v27z" fill="#ffb84d"/>',
    bed:'<path d="M4 9h5v20h35v-6c0-4-3-7-7-7H24v13H9v-2H4v17h5v-7h30v7h5V29H4z" fill="#ffb84d"/><circle cx="16" cy="22" r="5" fill="#ffb84d"/>',
    pass:'<rect x="9" y="3" width="30" height="42" rx="4" fill="none" stroke="#ffb84d" stroke-width="4"/><circle cx="24" cy="20" r="8" fill="none" stroke="#ffb84d" stroke-width="3"/><path d="M16 36h16" stroke="#ffb84d" stroke-width="4"/>'
  };
  const B = (label, attr, cls="pv-act") => '<button type="button" class="'+cls+'" '+attr+'>'+label+'</button>';
  const A = (href, t, cls="pv-act") => '<a class="'+cls+'" href="'+esc(href)+'">'+t+'</a>';
  const yolAc = () => A("/"+L+"/road-trip/", esc(M.yolAc), "pv-act alt");
  const ayrac = () => L === "zh" || L === "ja" ? "、" : L === "ar" ? "، " : ", ";
  function sinirMetni(){
    const u = sinir && (sinir.u || {})[ulke]; if (!u) return "";
    const h = (u.hz || {}).a || [], n = (u.hz || {}).n, uc = u.uc || {}, k = uc.k || [];
    const hiz = h[0] && h[1] && h[3] ? fmt(M.hiz, {a:h[0], b:h[1], c:h[3]}) : n || "";
    return '<p><b>'+esc(cName(ulke))+'</b> · '+esc(uc.t || "")+'</p>'+(hiz ? '<p>'+esc(hiz)+'</p>' : '')+
      (k[1] ? '<p class="s">'+esc(M.kaynak)+': <a class="pv-kl" href="'+esc(k[1])+'" target="_blank" rel="noopener">'+esc(k[0])+'</a>'+(k[2] ? ' · '+esc(dmy(k[2])) : '')+'</p>' : '');
  }
  const ortaklar = () => [...new Set((ULKE.ort || []).filter(a=>a.aktif && ["konaklama","tur","arac","transfer","ulasim","sigorta"].includes(a.kategori)).map(a=>a.ad))].join(ayrac());
  function stop(i){
    const durum = PV.durum || "", sign = s => s && [s, M["t"+i], M["a"+i]];
    return [
      ()=>({html:'<h2>'+esc(M.s0h)+'</h2><p>'+esc(M.s0p)+'</p><div class="pv-row">'+B(esc(M.s0b), 'data-go="1"', "pv-act go2")+yolAc()+'</div><p class="s">'+esc(M.s0s)+'</p>'}),
      ()=>({sign:sign("bolt"), html:'<h2>'+esc(M.s1h)+'</h2><p>'+esc(fmt(M.s1p, {u:["DE","NL","FI","LT","LU","FR","LV"].map(cName).join(ayrac())}))+'</p><div class="pv-row">'+A("/"+L+"/road-trip/", esc(M.s1b), "pv-act go2")+'</div><p class="s">'+esc(M.s1s)+'</p>'}),
      ()=>({sign:sign("map"), html:'<h2>'+esc(M.s2h)+'</h2><p>'+esc(M.s2p)+'</p><div class="pv-row">'+yolAc()+'</div><p class="s">'+esc(M.s2s)+'</p>'}),
      ()=>({sign:sign("sos"), html:'<h2>'+esc(M.s3h)+'</h2><p>'+esc(M.s3p)+'</p><div class="pv-row">'+yolAc()+'</div>'}),
      ()=>({sign:sign("gate"), html:'<h2>'+esc(M.s4h)+'</h2>'+sinirMetni()+'<div class="pv-row">'+["DE","AT","SI","HR"].map(k=>B(k, 'data-c="'+k+'" aria-pressed="'+(k === ulke)+'" aria-label="'+esc(cName(k))+'"', "pv-act alt")).join("")+yolAc()+'</div><p class="s">'+esc(M.s4s)+'</p>'}),
      ()=>({sign:sign("city"), html:'<h2>'+esc(PV.ad || "")+(PV.ornek ? ' ('+esc(M.ornek)+')' : '')+'</h2>'+(durum ? '<p>'+esc(durum)+(PV.acil ? ' · '+esc(yl("acil"))+' <bdi dir="ltr">'+esc(PV.acil)+'</bdi>' : '')+'</p>' : '')+'<p>'+esc(PV.gez || "")+'</p><div class="pv-row">'+A(PV.url, esc(M.s5b), "pv-act go2")+'</div>'+(PV.ft ? '<p class="s">'+esc(M.s5f)+': '+esc(PV.ft)+'</p>' : '')}),
      ()=>({sign:sign("bed"), html:'<h2><span class="pv-ad">'+esc(M.reklam)+'</span> '+esc(M.s6h)+'</h2><p>'+esc(ortaklar())+'.</p><div class="pv-row">'+A(PV.url, esc(M.s6b))+'</div>'}),
      ()=>({sign:sign("pass"), html:'<h2>'+esc(M.s7h)+'</h2><div class="pv-row">'+["schengen-90-180","europe-vignettes","trip-budget"].map(k=>{ const a = ARAC3.find(a=>a[0] === k); return a ? A("/"+L+"/"+k+"/", esc(a[2][L] || a[2].en), "pv-act alt") : ""; }).join("")+A("/"+L+"/travel-tools/", esc(M.tumu), "pv-act alt")+'</div>'})
    ][i]();
  }
  function ui(){
    const near = Math.round(cp), dist = Math.abs(cp-near);
    let s = null;
    if (near !== cur){ cur = near; s = stop(near); screenEl.innerHTML = noFb(s.html); screenEl.scrollTop = 0;
      car.querySelectorAll(".pv-stops button").forEach((b, i)=>b.setAttribute("aria-current", i === near));
      const bar = $(".pv-stops"), b = bar.children[near]; bar.scrollBy(b.getBoundingClientRect().left + b.offsetWidth/2 - bar.getBoundingClientRect().left - bar.clientWidth/2, 0);
      sign.dataset.var = s.sign ? 1 : "";
      if (s.sign){ sign.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true">'+IC[s.sign[0]]+'</svg><div><b>'+esc(s.sign[1])+'</b><span>'+esc(s.sign[2])+'</span></div>'; sign.className = near > 4 ? "a" : ""; } }
    const so = sign.dataset.var ? Math.max(0, 1 - Math.max(0, dist-.18)*3.4) : 0, sc = near > cp ? 1-dist*1.3 : 1+dist*.5;
    sign.style.opacity = so; sign.style.transform = "translate(-50%,"+(near > cp ? dist*150 : -dist*90)+"px) scale("+Math.max(.3, sc)+")";
  }
  const arka = () => [...document.body.children].filter(x=>x !== car && x.tagName !== "SCRIPT");
  function ac(i){
    if (!car) kur();
    if (open){ goTo(i); return; }
    open = true; geri = document.activeElement; durumAl();
    if (!sinir) fetch("/veri/yol/v-"+L+".json").then(r=>{ if (!r.ok) throw 0; return r.json(); }).then(j=>{ sinir = j; cur = -1; dirty = true; }).catch(()=>{});
    const r = (document.getElementById("pvst") || document.body).getBoundingClientRect();
    car.hidden = false; document.body.style.overflow = "hidden"; arka().forEach(x=>x.inert = true);
    size(); car.scrollTop = yFor(i); cp = scrollP(); cur = -1; dirty = true;
    history.pushState(Object.assign({}, history.state, {pv:1}), "");
    if (!RM){
      car.style.clipPath = "inset("+Math.max(0, r.top)+"px "+Math.max(0, innerWidth-r.right)+"px "+Math.max(0, innerHeight-r.bottom)+"px "+Math.max(0, r.left)+"px round 24px)";
      car.offsetWidth; car.classList.add("ani"); car.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
      setTimeout(()=>{ car.classList.remove("ani"); car.style.clipPath = ""; }, 650);
    }
    $(".pv-back").focus({preventScroll:true});
    lastT = performance.now();
  }
  function kapat(gecmis){
    if (!open) return; open = false; stopAnim(); holding = false; car.hidden = true; document.body.style.overflow = ""; arka().forEach(x=>x.inert = false);
    if (geri && geri.isConnected) geri.focus({preventScroll:true});
    if (gecmis && history.state && history.state.pv) history.back();
  }
  addEventListener("popstate", ()=>kapat(false));
  addEventListener("hashchange", ()=>kapat(false));

  function loop(t){
    const dt = Math.max(0, Math.min(50, t-lastT)); lastT = t;
    if (open){
      durumAl();
      if (holding) car.scrollTop += Math.max(2, Math.round(range()/N*dt/1300));
      tp = scrollP();
      const np = RM ? tp : cp + (tp-cp)*Math.min(1, dt/90);
      const moved = Math.abs(np-cp) > .00005 || Math.abs(clook-lookT) > .3;
      cp = Math.abs(tp-np) < .0005 ? tp : np; clook += (lookT-clook)*.12;
      if (moved || dirty || cur < 0){ ui(); setGlobals(); p = cp; look = clook; draw(t); dirty = false; }
    } else { durumAl(); if (!drawMini(t)){ raf = 0; return; } }
    raf = requestAnimationFrame(loop);
  }
  const basla = () => { if (!raf) raf = requestAnimationFrame(loop); };
  window.vtPerde = {ac:i=>{ ac(i); basla(); }, basla};
  basla();
})();
