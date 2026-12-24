// Yılbaşı sahnesi (Tuna 24.12.2026). vt.js bunu yalnız yılbaşı günlerinde (başlangıç vt.js'te, bitiş 2 Ocak) ve ana sayfada, sayfa açıldıktan sonra yükler.
// Gündüz sahnesi geceye döner; yeni yıl, ilk girdiği yerden başlayıp durak durak dünyayı dolaşır. Yıl hesaplanır, her yıl kendiliğinden çalışır.
// Deneme: /en/?yilbasi=2026-12-31T14:59:30Z (o andan başlar). Üretici ve kurallar: kaynak/araclar/yilbasi/uret.js
(function(){
  if (window.vtYilbasi) return;
  const D = [["KI","kiritimati",14,null],["NZ","auckland",13,{"en":"Auckland","ru":"Окленд","ar":"أوكلاند","zh":"奥克兰","ja":"オークランド"}],["FJ","",12,null],["AU","sidney",11,{"en":"Sydney","tr":"Sidney","es":"Sídney","ru":"Сидней","ar":"سيدني","zh":"悉尼","ja":"シドニー"}],["JP","tokyo",9,{"en":"Tokyo","de":"Tokio","nl":"Tokio","es":"Tokio","ru":"Токио","ar":"طوكيو","zh":"东京","ja":"東京"}],["SG","singapur",8,null],["TH","bangkok",7,{"en":"Bangkok","ru":"Бангкок","ar":"بانكوك","zh":"曼谷","ja":"バンコク"}],["IN","delhi",5.5,{"en":"Delhi","ru":"Дели","ar":"دلهي","zh":"德里","ja":"デリー"}],["AE","dubai",4,{"en":"Dubai","fr":"Dubaï","es":"Dubái","ru":"Дубай","ar":"دبي","zh":"迪拜","ja":"ドバイ"}],["KE","nairobi",3,{"en":"Nairobi","ru":"Найроби","ar":"نيروبي","zh":"内罗毕","ja":"ナイロビ"}],["EG","kahire",2,{"en":"Cairo","tr":"Kahire","de":"Kairo","fr":"Le Caire","nl":"Caïro","es":"El Cairo","it":"Il Cairo","ru":"Каир","ar":"القاهرة","zh":"开罗","ja":"カイロ"}],["FR","paris",1,{"en":"Paris","nl":"Parijs","es":"París","it":"Parigi","ru":"Париж","ar":"باريس","zh":"巴黎","ja":"パリ"}],["GB","londra",0,{"en":"London","tr":"Londra","fr":"Londres","nl":"Londen","es":"Londres","it":"Londra","ru":"Лондон","ar":"لندن","zh":"伦敦","ja":"ロンドン"}],["CV","",-1,null],["BR","rio-de-janeiro",-3,{"en":"Rio de Janeiro","es":"Río de Janeiro","ru":"Рио-де-Жанейро","ar":"ريو دي جانيرو","zh":"里约热内卢","ja":"リオデ​ジャネイロ"}],["US","new-york",-5,{"en":"New York","es":"Nueva York","ru":"Нью-Йорк","ar":"نيويورك","zh":"纽约","ja":"ニュー​ヨーク"}],["MX","meksiko",-6,{"en":"Mexico City","tr":"Meksiko","de":"Mexiko-Stadt","fr":"Mexico","nl":"Mexico-Stad","es":"Ciudad de México","it":"Città del Messico","ru":"Мехико","ar":"مكسيكو سيتي","zh":"墨西哥城","ja":"メキシコ​シティ"}],["US","los-angeles",-8,{"en":"Los Angeles","es":"Los Ángeles","ru":"Лос-Анджелес","ar":"لوس أنجلوس","zh":"洛杉矶","ja":"ロサン​ゼルス"}],["US","honolulu",-10,{"en":"Honolulu","ru":"Гонолулу","ar":"هونولولو","zh":"檀香山","ja":"ホノルル"}]], T = (x => x[L] || x.en)({"tr":{"yolaCik":"{y} dünya turuna hazırlanıyor","yolda":"{y} dünyayı dolaşıyor","ilk":"İlk durak: {c}","sonraki":"Sıradaki durak: {c}","kutla":"Mutlu yıllar, {c}!","mutlu":"Mutlu yıllar!","bitti":"Artık bütün dünya {y} yılında","nereye":"İlk nereye gidiyorsunuz?","durdur":"Animasyonu durdur","oynat":"Animasyonu başlat"},"en":{"yolaCik":"{y} is getting ready to travel around the world","yolda":"{y} is travelling around the world","ilk":"First stop: {c}","sonraki":"Next stop: {c}","kutla":"Happy New Year, {c}!","mutlu":"Happy New Year!","bitti":"The whole world is in {y} now","nereye":"Where are you going first?","durdur":"Pause animation","oynat":"Play animation"},"de":{"yolaCik":"{y} macht sich bereit für die Reise um die Welt","yolda":"{y} reist um die Welt","ilk":"Erster Halt: {c}","sonraki":"Nächster Halt: {c}","kutla":"Frohes neues Jahr, {c}!","mutlu":"Frohes neues Jahr!","bitti":"Auf der ganzen Welt ist jetzt {y}","nereye":"Wohin reisen Sie zuerst?","durdur":"Animation anhalten","oynat":"Animation abspielen"},"fr":{"yolaCik":"{y} se prépare à faire le tour du monde","yolda":"{y} fait le tour du monde","ilk":"Première étape : {c}","sonraki":"Prochaine étape : {c}","kutla":"Bonne année, {c} !","mutlu":"Bonne année !","bitti":"Le monde entier est en {y}","nereye":"Où partez-vous en premier ?","durdur":"Arrêter l’animation","oynat":"Lancer l’animation"},"nl":{"yolaCik":"{y} maakt zich klaar voor de reis om de wereld","yolda":"{y} reist de wereld rond","ilk":"Eerste stop: {c}","sonraki":"Volgende stop: {c}","kutla":"Gelukkig nieuwjaar, {c}!","mutlu":"Gelukkig nieuwjaar!","bitti":"Het is nu overal ter wereld {y}","nereye":"Waar gaat u als eerste heen?","durdur":"Animatie pauzeren","oynat":"Animatie afspelen"},"es":{"yolaCik":"{y} se prepara para dar la vuelta al mundo","yolda":"{y} está dando la vuelta al mundo","ilk":"Primera parada: {c}","sonraki":"Próxima parada: {c}","kutla":"¡Feliz Año Nuevo, {c}!","mutlu":"¡Feliz Año Nuevo!","bitti":"Todo el mundo está ya en {y}","nereye":"¿Adónde irá primero?","durdur":"Pausar animación","oynat":"Reproducir animación"},"it":{"yolaCik":"Il {y} si prepara al giro del mondo","yolda":"Il {y} sta facendo il giro del mondo","ilk":"Prima tappa: {c}","sonraki":"Prossima tappa: {c}","kutla":"Buon anno, {c}!","mutlu":"Buon anno!","bitti":"Ora tutto il mondo è nel {y}","nereye":"Dove andrete per primo?","durdur":"Ferma l’animazione","oynat":"Avvia l’animazione"},"ru":{"yolaCik":"{y} год готовится к путешествию вокруг света","yolda":"{y} год путешествует вокруг света","ilk":"Первая остановка: {c}","sonraki":"Следующая остановка: {c}","kutla":"С Новым годом, {c}!","mutlu":"С Новым годом!","bitti":"Теперь {y} год наступил во всём мире","nereye":"Куда поедете сначала?","durdur":"Остановить анимацию","oynat":"Включить анимацию"},"ar":{"yolaCik":"عام {y} يستعد لرحلة حول العالم","yolda":"عام {y} يجوب العالم","ilk":"المحطة الأولى: {c}","sonraki":"المحطة التالية: {c}","kutla":"{c}: سنة جديدة سعيدة!","mutlu":"سنة جديدة سعيدة!","bitti":"العالم كله الآن في عام {y}","nereye":"إلى أين ستسافر أولاً؟","durdur":"إيقاف الحركة","oynat":"تشغيل الحركة"},"zh":{"yolaCik":"{y}年正准备环游世界","yolda":"{y}年正在环游世界","ilk":"第一站：{c}","sonraki":"下一站：{c}","kutla":"{c}，新年快乐！","mutlu":"新年快乐！","bitti":"全世界都已进入{y}年","nereye":"您最想先去哪里？","durdur":"暂停动画","oynat":"播放动画"},"ja":{"yolaCik":"{y}年が世界一周の準備中","yolda":"{y}年が世界を一周中","ilk":"最初の到着地：{c}","sonraki":"次の到着地：{c}","kutla":"{c}、新年おめでとう！","mutlu":"新年おめでとうございます！","bitti":"世界中が{y}年になりました","nereye":"最初にどこへ行きますか？","durdur":"アニメーションを停止","oynat":"アニメーションを再生"}}), SAHNE = "/app/yilbasi-sahne.2f97c84665.svg", VERO = "/app/yilbasi-vero.6b2362685b.svg";
  const st = document.createElement("style"); st.textContent = `.hero.hq.yb-on{--hero-top:#0b1b36;--hero-mid:#132f5c;--hero-end:#33508c;--head:#fff;--lede:#d5e6f2}.hero.hq.yb-on h1 em{color:#ffb27a!important}.hero.hq.yb-on.gdhero{padding-bottom:clamp(225px,25vw,360px)!important}.hero.hq.yb-on::before,.hero.hq.yb-on::after{opacity:0}.hero.yb-on>.yb-gece{position:absolute;inset:0;max-width:none;margin:0;z-index:0;overflow:hidden;pointer-events:none;--z:clamp(225px,25vw,360px);background:linear-gradient(180deg,#0b1b36 0%,#132f5c calc(100% - var(--z)*1.35),#33508c calc(100% - var(--z)*.85),#80699a calc(100% - var(--z)*.58),#e09a7c calc(100% - var(--z)*.36))}.yb-yildiz::before.yb-yildiz::before{inset:0 0 auto;height:300px;-webkit-mask-image:linear-gradient(90deg,#000 calc(50% - var(--k,360px) - 40px),transparent calc(50% - var(--k,360px)),transparent calc(50% + var(--k,360px)),#000 calc(50% + var(--k,360px) + 40px));mask-image:linear-gradient(90deg,#000 calc(50% - var(--k,360px) - 40px),transparent calc(50% - var(--k,360px)),transparent calc(50% + var(--k,360px)),#000 calc(50% + var(--k,360px) + 40px))}.yb-yildiz::after{inset:auto 0 calc(var(--z)*.72);height:calc(var(--z)*.28 + 44px);background-size:131px 97px,197px 121px,71px 83px}.yb-ay{position:absolute;right:max(5vw,calc(50% - 660px));bottom:clamp(190px,21vw,300px);width:clamp(44px,5vw,70px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 66% 62%,rgba(190,170,120,.35) 0 9%,transparent 10%),radial-gradient(circle at 34% 40%,rgba(190,170,120,.3) 0 13%,transparent 14%),radial-gradient(circle at 60% 26%,rgba(190,170,120,.28) 0 7%,transparent 8%),#fff1cd;box-shadow:0 0 0 10px rgba(255,241,205,.07),0 0 50px 12px rgba(255,241,205,.28)}.yb-sahne{position:absolute;inset:auto 0 0;height:clamp(225px,25vw,360px);background:url(/app/yilbasi-sahne.2f97c84665.svg) center bottom/auto 100% no-repeat}.yb-gece canvas{position:absolute;inset:0;width:100%;height:100%}.yb-vero{position:absolute;left:max(12px,calc(50% - 640px));bottom:16px;width:clamp(116px,16vw,230px);aspect-ratio:252/340;background:url(/app/yilbasi-vero.6b2362685b.svg) center bottom/contain no-repeat}.yb-dur .yb-sahne{background-image:url(/app/yilbasi-sahne.2f97c84665.svg#dur)}.yb-dur .yb-vero{background-image:url(/app/yilbasi-vero.6b2362685b.svg#dur)}.hero>.yb{position:relative;z-index:2;max-width:1120px;margin:26px auto 0;padding:0 0 56px;color:#fff;text-align:center}.yb p{margin:0}.yb-u{font:600 15px/1.4 var(--f-body);color:#ffd9a8}.yb-h{font:800 clamp(1.35rem,2.6vw,1.95rem)/1.25 var(--f-display);letter-spacing:-.01em;margin-top:2px!important;text-wrap:balance}.yb-h b{font-weight:inherit;color:#ffd166}.yb-s{font:700 clamp(1.15rem,2vw,1.45rem)/1.35 var(--f-display);font-variant-numeric:tabular-nums;min-height:1.35em}.yb-s.kc{font:600 16px/1.6 var(--f-body);font-variant-numeric:tabular-nums}.yb-r{--h:26px;position:relative;margin-top:44px}.yb-c{position:absolute;inset:0 0 auto;width:100%;height:var(--h);overflow:visible;top:7px}.yb-c path{fill:none;stroke:rgba(255,255,255,.5);stroke-width:2;stroke-dasharray:2 7;stroke-linecap:round;vector-effect:non-scaling-stroke}.yb-c2{clip-path:inset(-10px calc(100% - var(--g,0%)) -10px 0)}.yb-c2 path{stroke:#ffd166;stroke-width:3;stroke-dasharray:none}[dir=rtl] .yb-c{transform:scaleX(-1)}.yb-d{position:relative;display:flex;margin:0;padding:0;list-style:none}.yb-d li{flex:1 1 0;min-width:0;margin:0;padding-top:calc(var(--h)*var(--e))}.yb-d a{display:block;padding:0 3px 6px;color:#fff;text-decoration:none;border-radius:12px}.yb-d a:hover span{text-decoration:underline;text-underline-offset:3px}.yb :is(a,button):focus-visible{outline:3px solid #ffd166;outline-offset:2px}.yb-d i{display:block;width:16px;height:16px;margin:0 auto 6px;border-radius:50%;box-sizing:border-box;background:#14324a;border:3px solid #d5e6f2}.yb-d .ok i{background:#ffd166;border-color:#ffd166;box-shadow:0 0 12px rgba(255,209,102,.8)}.yb-d .sir i{border-color:#ffd166;animation:ybn 2s ease-in-out infinite}.yb-d span{display:block;font:700 14px/1.25 var(--f-body);overflow-wrap:anywhere;word-break:keep-all;text-wrap:balance}.yb-d time{display:block;font:500 14px/1.4 var(--f-body);color:#d5e6f2;font-variant-numeric:tabular-nums}.yb-y{position:absolute;z-index:1;top:calc(var(--h)*var(--e) - 34px);inset-inline-start:var(--p);width:0;height:34px;pointer-events:none}.yb-y svg{position:absolute;inset-inline-start:-6px;top:0;width:46px;height:30px;stroke:#14324a;stroke-width:3;stroke-linejoin:round;transform:rotate(var(--a))}.yb-y span{position:absolute;inset-inline-end:10px;top:9px;padding:1px 8px;border-radius:6px;background:#b8430f;color:#fff;font:800 14px/1.35 var(--f-display)}[dir=rtl] .yb-y svg{transform:scaleX(-1) rotate(var(--a))}.yb-y.bas span{display:none}.yb-y.son span{top:-4px}.yb-y.son{inset-inline-start:calc(100% - 44px)}.yb-l{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 22px;margin-top:8px!important}.yb-l :is(a,button){display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0;border:0;background:none;color:#fff;font:700 15px/1.3 var(--f-body);cursor:pointer;text-decoration:underline;text-underline-offset:4px}.yb-l button{font-weight:500;color:#d5e6f2;text-decoration:none}.yb-l button[hidden]{display:none}.yb-b i{width:10px;height:12px;box-sizing:border-box;border:solid currentColor;border-width:0 3px}.yb-b[data-d="1"] i{border-color:transparent transparent transparent currentColor;border-width:6px 0 6px 10px}.yb-dur .yb-d i{animation:none}.yb-gir>.yb-gece{animation:ybg 1.8s ease both}.yb-gir>.yb{animation:ybg .9s .9s ease both}.yb-gir :is(h1,h1 em,.lede,.hello,.hello button,.gdlk button,.gdlk a){transition:color 1.2s ease}@keyframes ybg{from{opacity:0}}@keyframes ybn{0%,100%{box-shadow:0 0 0 0 rgba(255,209,102,.7)}50%{box-shadow:0 0 0 8px rgba(255,209,102,0)}}@media (max-width:719px){.yb-vero{width:104px;left:10px;bottom:10px}.hero>.yb{margin-top:18px;padding-bottom:64px}}@media print{.yb,.yb-gece{display:none!important}}`; document.head.appendChild(st);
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
    h.insertAdjacentHTML("beforeend", '<section class="yb" aria-label="'+yz(T.yolda, {y:Y})+'"><p class="yb-u"></p><p class="yb-h"></p><p class="yb-s" role="timer"></p><div class="yb-r"><svg class="yb-c" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100Q50-100 100 100"/></svg><svg class="yb-c yb-c2" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100Q50-100 100 100"/></svg><div class="yb-y" aria-hidden="true"><span>'+Y+'</span>'+UCAK+'</div><ol class="yb-d"></ol></div><p class="yb-l"><button type="button" class="yb-b"><i aria-hidden="true"></i><span></span></button></p></section>');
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
