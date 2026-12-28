// Geniş ekran hizalama testi (Tuna 25.12.2026: ana sayfada açılan arama kutusu sola kaymıştı, denetimler görmemişti).
// Neden kaçmıştı: kutu ancak "Yalnız bir ülkeye ya da şehre bakmak istiyorum"a basınca açılıyor, öbür testler yalnız ilk açılışa ve taşmaya bakıyordu.
// Bu test her sayfada kapalı bölümleri (aria-expanded düğmeleri, details) açar ve 1024/1366/1920 px'te şunları arar:
//  1) ortalı kardeşler arasında bir yana yapışık kutu   2) aynı satırda alt kenarı tutmayan form kutuları
//  3) tek satır yazısı olan, ekran boyunca uzayan düğme  4) sayfa kenarından içeride başlayan bölüm
//  5) yanındaki yazıyla aynı hizada olmayan bayrak       6) yatay taşma, sayfa içinde ikinci büyük kaydırma alanı
//  7) zemini sayfanınkinden farklı modül (açık ve koyu tema)  8) zeminiyle aynı renkte, görünmeyen düğme simgesi  9) kenar çizgisine yapışan yazı (Arapçada sağ)
// Yerel: python3 -m http.server 8765 & node kaynak/test/hiza-test.js   Canlı: BASE=https://verotrip.com …   DILLER=tr SAYFALAR=ulke-de,esim
const {chromium} = require("playwright");
const BASE = (process.env.BASE || "http://localhost:8765").replace(/\/$/, ""), DILLER = (process.env.DILLER || "tr,de,ar").split(","), EN = [1024, 1366, 1920];
// Yoldayız (road-trip) kendi testlerinde (yol-*-test.js)
const SAYFALAR = (process.env.SAYFALAR || ".,ulkeler,sehirler,rehberler,fiyat,pasaport,uyarilar,hazirlik,ulke-de,ulke-gr,ulke-jp,ulke-it/roma,ulke-gr/dedeagac,vize-giris,vize-giris/france,seyahatim,sihirbaz,sihirbaz-de,dogrulayici,basvuru,konsolosluk,tavsiye,saglik,kontrol,esim,hava,havalimani,pratik,etkinlik,dil,etias-eta,passport-validity,ne-degisti,visa-free-map,open-visa-data,travel-map,visa-free-together,schengen-90-180,schengen-visa-refusal-rates,digital-arrival-cards,europe-vignettes,city-pass-calculator,daily-country,trip-budget,world-events,guides,guides/rome-with-kids,hakkimizda,airport-to-city,travel-tools,kunye").split(",");

const ac = () => { const d = [document, ...[...document.querySelectorAll("iframe")].map(f => { try { return f.contentDocument; } catch (e) { return null; } }).filter(Boolean)];
  for (const x of d) { x.querySelectorAll("details:not([open])").forEach(e => { if (!e.closest(".top,.foot")) e.open = true; });
    x.querySelectorAll("button[aria-expanded=false][aria-controls]").forEach(b => { if (b.getClientRects().length && !b.closest(".top,.foot,[role=combobox]")) b.click(); }); } };

// 7 ve 8: iki temada da bakılır
const renkBak = () => { const out = new Set(), bg = d => d.defaultView.getComputedStyle(d.body).backgroundColor;
  document.querySelectorAll("iframe").forEach(i => { try { if (i.contentDocument && i.contentDocument.body && i.getClientRects().length && i.contentDocument.documentElement.classList.contains("vtm") && bg(i.contentDocument) !== bg(document)) out.add(`modülün zemini sayfadan farklı: ${bg(i.contentDocument)} / ${bg(document)}`); } catch (e) {} });
  document.querySelectorAll(".top a svg,.top button svg,#view a svg,#view button svg").forEach(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); if (!e.getClientRects().length || r.width < 8 || r.width > 40 || s.stroke === "none" || s.visibility === "hidden") return;
    for (let k = e; k; k = k.parentElement) { const z = getComputedStyle(k); if (z.backgroundImage !== "none") return; if (z.backgroundColor === "rgba(0, 0, 0, 0)") continue; if (z.backgroundColor === s.stroke) { const a = e.closest("a,button"); out.add(`simge zeminiyle aynı renkte, görünmüyor: "${(a.getAttribute("aria-label") || a.textContent).trim().slice(0, 40)}"`); } return; } });
  return [...out]; };

const bak = () => { const out = new Set();
  const tara = (doc, yer) => { const win = doc.defaultView, gs = e => win.getComputedStyle(e), CW = doc.documentElement.clientWidth, kutu = e => e.getBoundingClientRect();
    const ad = e => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (e.classList[0] ? "." + e.classList[0] : "") + ` "${(e.innerText || e.placeholder || "").trim().replace(/\s+/g, " ").slice(0, 40)}"`;
    const ek = (m, e) => out.add(yer + m + ": " + ad(e));
    const gorunur = e => { if (!e.getClientRects().length) return false; const s = gs(e), r = kutu(e); return s.visibility !== "hidden" && !/absolute|fixed/.test(s.position) && r.width > 4 && r.height > 4 && !e.matches(".vh,.skip,.sr-only"); };
    const zeminli = e => { const s = gs(e); return s.backgroundColor !== "rgba(0, 0, 0, 0)" || s.backgroundImage !== "none" || parseFloat(s.borderLeftWidth) > 0 && parseFloat(s.borderRightWidth) > 0 || /^(IMG|INPUT|SELECT|BUTTON|IFRAME|CANVAS|TABLE)$/i.test(e.tagName); };
    // öğenin gözle görülen yatay sınırı: zemini varsa kendisi, yoksa içindekiler
    const sinir = e => { if (e.tagName === "svg" || zeminli(e)) { const r = kutu(e); return [r.left, r.right]; } return icerik(e); };
    const icerik = e => { let a = 1e9, b = -1e9;
      for (const n of e.childNodes) { if (n.nodeType === 3 && n.textContent.trim()) { const r = doc.createRange(); r.selectNodeContents(n); for (const k of r.getClientRects()) if (k.width > 2) { a = Math.min(a, k.left); b = Math.max(b, k.right); } } else if (n.nodeType === 1 && gorunur(n)) { const [x, y] = sinir(n); a = Math.min(a, x); b = Math.max(b, y); } } return [a, b]; };
    for (const k of doc.querySelectorAll("body *")) { if (k.closest("svg,table,.top,.foot,.yb-gece,.leaflet-container") || !k.getClientRects().length) continue; const s = gs(k), r = kutu(k);
      // 1
      if (k.children.length > 2 && r.width >= 500) { const A = r.left + parseFloat(s.paddingLeft), B = r.right - parseFloat(s.paddingRight), c = [...k.children].filter(gorunur).map(e => { const q = kutu(e), [a, b] = sinir(e); return {e, a, b, t:q.top, h:q.bottom}; }).filter(x => x.b > x.a);
        const tek = c.filter(x => x.b - x.a < B - A - 60 && !c.some(y => y !== x && Math.min(x.h, y.h) - Math.max(x.t, y.t) > 4)), fark = x => (x.a - A) - (B - x.b);
        const orta = tek.filter(x => Math.abs(fark(x)) <= 4), yan = tek.filter(x => Math.min(x.a - A, B - x.b) < 24 && Math.abs(fark(x)) > 60); if (orta.length >= 2 && yan.length && yan.length < orta.length) yan.forEach(x => ek("ortalı kardeşler arasında yana kaymış", x.e)); }
      // 3
      if (/^(A|BUTTON|SUMMARY)$/.test(k.tagName) && r.width > 600 && r.height < 70 && k.closest("#view,.seo") && parseFloat(s.borderTopLeftRadius) >= 20 && zeminli(k)) { const t = doc.createRange(); t.selectNodeContents(k.querySelector("span") || k); if (t.getBoundingClientRect().width < r.width * .5) ek("ekran boyunca uzamış düğme", k); }
      // 5
      if (k.matches("img.flag") && k.nextElementSibling && gorunur(k.nextElementSibling) && k.parentElement.children.length <= 3 && r.height < 40) { const q = kutu(k.nextElementSibling), l = parseFloat(gs(k.nextElementSibling).lineHeight) || 24; if (q.left < r.right + 40 && q.right > r.left - 40 && q.height < l * 1.6 && q.top < r.bottom && q.bottom > r.top && Math.abs((q.top + q.bottom - r.top - r.bottom) / 2) > 5
        // adın altında vize etiketi varsa bayrak ikisinin ortasında durur
        && (() => { const y = [...k.parentElement.children].filter(c => c !== k && gorunur(c)).map(kutu), u = Math.min(...y.map(c => c.top)), a = Math.max(...y.map(c => c.bottom)); return y.length < 2 || Math.abs((u + a - r.top - r.bottom) / 2) > 5; })()) ek("bayrak yazıyla aynı hizada değil", k.closest("ul,ol,section,.arac-kutu") || k.parentElement); }
      // 9
      for (const [y, p] of [["Left", 0], ["Right", 1]]) if (parseFloat(s["border" + y + "Width"]) >= 3 && parseFloat(s["border" + (p ? "Left" : "Right") + "Width"]) < 3 && r.height > 14 && r.width > 80) { const [a, b] = icerik(k), d = p ? r.right - parseFloat(s.borderRightWidth) - b : a - r.left - parseFloat(s.borderLeftWidth); if (b > a && d < 5) ek("yazı kenar çizgisine yapışık", k.closest("ul,ol,section") || k); }
      // 6
      if (/auto|scroll/.test(s.overflowY) && k.scrollHeight > k.clientHeight + 4 && r.height > innerHeight * .6 && r.width > CW * .5 && s.position !== "fixed" && k !== doc.body) ek("sayfa içinde ikinci kaydırma çubuğu", k); }
    if (doc.documentElement.scrollWidth > CW + 1) out.add(`${yer}yatay taşma: ${doc.documentElement.scrollWidth} > ${CW}`);
    // 2
    const f = [...doc.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]),select")].filter(e => gorunur(e) && +gs(e).opacity > 0 && !e.closest(".top,.foot,.gdf")); // .gdf: kutu çerçevesi etikettedir, alanlar eşit yükseklikte ızgaradadır
    f.forEach((e, i) => { const a = kutu(e); for (const g of f.slice(i + 1)) { const b = kutu(g); if (e.parentElement.closest("form,.satir,.arac-kutu,.calc,section") !== g.parentElement.closest("form,.satir,.arac-kutu,.calc,section")) continue;
      const x = Math.max(a.left, b.left) - Math.min(a.right, b.right); if (x >= 0 && x < 60 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 8 && (Math.abs(a.bottom - b.bottom) > 2 || Math.abs(a.top - b.top) > 2)) ek(`yan yana form kutuları tutmuyor (üst ${Math.round(b.top - a.top)}, alt ${Math.round(b.bottom - a.bottom)} px)`, g); } }); };
  tara(document, ""); document.querySelectorAll("iframe").forEach(i => { try { if (i.contentDocument && i.getClientRects().length) { tara(i.contentDocument, "modül: "); if (i.contentDocument.documentElement.scrollHeight > i.clientHeight + 8 && i.clientHeight > 200 && i.scrolling !== "no") out.add(`modülün kendi kaydırma çubuğu var: ${i.contentDocument.documentElement.scrollHeight} > ${i.clientHeight}`); } } catch (e) {} });
  // 4
  const v = document.getElementById("view"); if (v) { const V = v.getBoundingClientRect(), rtl = document.dir === "rtl" || document.documentElement.dir === "rtl"; for (const e of v.children) { const q = e.getBoundingClientRect(), s = getComputedStyle(e); if (q.width < 300 || q.height < 20 || /absolute|fixed/.test(s.position)) continue; const ic = rtl ? V.right - q.right : q.left - V.left; if (ic > 16) out.add(`bölüm sayfa kenarından ${Math.round(ic)} px içeride: ${e.tagName.toLowerCase()}.${e.className} "${e.innerText.trim().replace(/\s+/g, " ").slice(0, 40)}"`); } }
  return [...out]; };

(async () => { const b = await chromium.launch(), bulgu = new Map(), DOLU = [".", "ulkeler", "pasaport", "ulke-de", "ulke-it/roma", "seyahatim", "sihirbaz", "travel-map"], is = DILLER.flatMap(l => [...SAYFALAR.map(s => [l, s]), ...SAYFALAR.filter(s => DOLU.includes(s)).map(s => [l, s, 1])]); let n = 0; // 1: pasaportu ve kayıtlı gezisi olan ziyaretçi
  const G = {y:[{p:"TR"}], d:[{i:"DE", b:"2027-03-01", e:"2027-03-08"}]}, R = {from:"TR", to:"", sel:1, tur:""};
  await Promise.all([1, 2, 3, 4].map(async () => { const c = await b.newContext({viewport:{width:EN[0], height:900}, serviceWorkers:"block", reducedMotion:"reduce"}); await c.addInitScript(() => { try { localStorage.setItem("vt-cerez", "0"); } catch (e) {} });
    const p = await c.newPage(); await p.route(/googletagmanager|google-analytics|tile/, r => r.abort());
    for (let x; x = is.shift();) { const u = `/${x[0]}/${x[1] === "." ? "" : x[1] + "/"}`, yaz = (m, y) => { if (!bulgu.has(m)) bulgu.set(m, []); bulgu.get(m).push(y); };
      try { await p.setViewportSize({width:EN[0], height:900}); if (x[2]) { await p.goto(BASE + "/marka/", {waitUntil:"commit"}).catch(() => {}); await p.evaluate(([g, r]) => { localStorage.setItem("vt-gezi", JSON.stringify(g)); localStorage.setItem("vt-rota", JSON.stringify(r)); }, [G, R]); } const r = await p.goto(BASE + u, {waitUntil:"load", timeout:30000}); if (r.status() >= 400) { if (x[0] === "tr") yaz(`sayfa açılmadı (${r.status()})`, u); continue; }
        await p.waitForTimeout(600); await p.evaluate(ac); await p.waitForTimeout(250); if (x[1] === "." && !await p.isVisible("#gdtek .search")) yaz("ana sayfadaki arama kutusu açılmadı", u); n++;
        for (const w of EN) { await p.setViewportSize({width:w, height:900}); await p.waitForTimeout(150); for (const m of await p.evaluate(bak)) yaz(m, u + (x[2] ? " (gezili)" : "") + " @" + w);
          for (const t of ["light", "dark"]) { await p.emulateMedia({colorScheme:t}); await p.waitForTimeout(t === "dark" ? 350 : 0); for (const m of await p.evaluate(renkBak)) yaz(m, `${u} @${w} ${t}`); } await p.emulateMedia({colorScheme:"light"}); } if (x[2]) await p.evaluate(() => { localStorage.removeItem("vt-gezi"); localStorage.removeItem("vt-rota"); }); }
      catch (e) { yaz("hata: " + String(e.message).split("\n")[0], u); } } }));
  await b.close();
  for (const [m, y] of bulgu) console.log(`✗ ${m}\n    ${y.length} görünüm: ${y.slice(0, 4).join(", ")}`);
  console.log(`Geniş ekran hizası: ${n} sayfa × ${EN.join("/")} px, ${bulgu.size} bulgu`); process.exit(bulgu.size || !n ? 1 : 0); })();
