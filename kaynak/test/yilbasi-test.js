// Yılbaşı sahnesi (kaynak/araclar/yilbasi): takvim, sayaç, 11 dil, taşma, hareketi azalt, durdurma, form, kayma.
// Kullanım: BASE=http://localhost:8765 node kaynak/test/yilbasi-test.js
'use strict';
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const BASE = process.env.BASE || 'http://localhost:8765', KOK = path.join(__dirname, '../..');
const DIL = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'], hata = []; let n = 0;
const ok = (k, m) => { n++; if (!k) hata.push(m); };
const vt = fs.readdirSync(path.join(KOK, 'app')).filter(f => /^vt\.[0-9a-z]+\.js$/.test(f))[0], ad = (fs.readFileSync(path.join(KOK, 'app', vt), 'utf8').match(/\/app\/yilbasi\.[0-9a-f]{10}\.js/) || [])[0];
ok(ad && fs.existsSync(path.join(KOK, ad)), 'vt.js var olmayan yılbaşı dosyasına bağlı: ' + ad);
(async () => {
  const b = await chromium.launch();
  const ac = async (u, o = {}, saat) => { const c = await b.newContext({viewport: {width: 1280, height: 900}, timezoneId: 'Europe/Berlin', ...o}), p = await c.newPage(); p.js = [];
    p.on('pageerror', e => p.js.push(e.message)); await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({type: 'layout-shift', buffered: true}); });
    if (saat) await p.clock.setFixedTime(new Date(saat));
    await p.goto(BASE + u, {waitUntil: 'load'}); return p; };
  const sahne = p => p.waitForSelector('.hero.yb-on .yb-d li', {timeout: 15000}).then(() => true, () => false), met = (p, s) => p.$eval(s, x => x.innerText.trim());
  const isler = [];
  // 1) Takvim: ziyaretçinin gününe göre açılır, kapanır; kapalıyken dosya da istenmez
  for (const [t, v] of [['2026-12-23T22:50:00Z', 0], ['2026-12-23T23:10:00Z', 1], ['2026-12-27T12:00:00Z', 1], ['2027-12-27T22:50:00Z', 0], ['2027-12-27T23:10:00Z', 1], ['2027-01-02T22:50:00Z', 1], ['2027-01-02T23:10:00Z', 0], ['2026-07-01T10:00:00Z', 0]]) isler.push(async () => {
    const p = await ac('/en/', {}, t); let d = await (v ? sahne(p) : p.waitForTimeout(1800).then(async () => !!(await p.$('.yb')) || (await p.evaluate(() => performance.getEntriesByType('resource').some(r => /yilbasi/.test(r.name))))));
    ok(d === !!v, t + ': sahne ' + (v ? 'açılmadı' : 'açık kaldı ya da dosyası indi')); await p.context().close(); });
  // 2) Durum metni ve sayaç
  for (const [t, h, s] of [['2026-12-24T20:40:00Z', 'First stop: Kiribati', /^6 days 13:(20:00|19:\d\d)$/], ['2026-12-31T09:58:00Z', 'First stop: Kiribati', /^00:0[12]:\d\d$/], ['2026-12-31T10:05:00Z', 'Happy New Year, Kiribati!', /^Next stop: Auckland · 00:5\d:\d\d$/], ['2026-12-31T17:20:00Z', 'Next stop: Delhi', /^01:(10:00|09:\d\d)$/], ['2026-12-31T23:20:00Z', 'Next stop: London', /^00:(40:00|39:\d\d)$/], ['2027-01-01T11:00:00Z', 'Happy New Year, Honolulu!', /^$/], ['2027-01-01T12:01:00Z', 'The whole world is in 2027 now', /first\?$/], ['2027-12-29T10:00:00Z', 'First stop: Kiribati', /^2 days 0?0:00:00$|^1 day 23:59:\d\d$/]]) isler.push(async () => {
    const p = await ac('/en/?yilbasi=' + t); await sahne(p); const a = await met(p, '.yb-h'), k = await met(p, '.yb-s'); ok(a === h, t + ': "' + a + '" ≠ "' + h + '"'); ok(s.test(k), t + ': sayaç "' + k + '"'); await p.context().close(); });
  // 3) 11 dil × 3 genişlik: metin dolu, yana taşma yok, durak adları kesilmez ve üst üste binmez, bağlantılar açılır
  for (const l of DIL) isler.push(async () => { for (const w of [320, 390, 1280]) for (const t of ['2026-12-24T20:40:00Z', '2026-12-29T10:00:00Z', '2027-01-01T05:03:00Z', '2027-01-01T12:01:00Z']) {
    const p = await ac('/' + l + '/?yilbasi=' + t, {viewport: {width: w, height: 900}}), y = l + ' ' + w + ' ' + t; if (!await sahne(p)) { ok(false, y + ': sahne yok'); await p.context().close(); continue; }
    const r = await p.evaluate(() => { const k = document.querySelector('.yb'), W = document.documentElement.clientWidth, kutu = [...k.querySelectorAll('.yb-d span,.yb-d time,.yb-h,.yb-s,.yb-u,.yb-l a,.yb-l button,.yb-y span,.yb-y svg')].filter(x => x.offsetParent !== null || x.tagName === 'svg').map(x => { const g = document.createRange(); g.selectNodeContents(x); const q = x.tagName === 'svg' ? x.getBoundingClientRect() : g.getBoundingClientRect(); return [x.className.baseVal === undefined ? x.className + x.tagName : 'ucak', q.left, q.right]; });
      const li = [...k.querySelectorAll('.yb-d span')].map(x => { const g = document.createRange(); g.selectNodeContents(x); return g.getBoundingClientRect(); }).sort((a, c) => a.left - c.left);
      return {tasma: document.documentElement.scrollWidth - W, dis: kutu.filter(q => q[2] - q[1] > 0 && (q[1] < 0 || q[2] > W)), bin: li.some((q, i) => i && q.left < li[i - 1].right + 2), m: k.innerText, a: [...k.querySelectorAll('.yb-d a,.yb-l a')].map(x => x.getAttribute('href')), kucuk: [...k.querySelectorAll('a,button')].filter(x => x.offsetParent && x.getBoundingClientRect().height < 44).length}; });
    ok(r.tasma <= 0, y + ': yana taşma ' + r.tasma); ok(!r.dis.length, y + ': ekran dışı ' + JSON.stringify(r.dis)); ok(!r.bin, y + ': durak adları bitişik'); ok(!/\{|undefined|NaN/.test(r.m), y + ': eksik metin ' + r.m); ok(!r.kucuk, y + ': 44 px altında dokunma alanı');
    for (const u of r.a) ok(fs.existsSync(path.join(KOK, u, 'index.html')), y + ': ölü bağlantı ' + u);
    ok(!p.js.length, y + ': JS hatası ' + p.js[0]); await p.context().close(); } });
  // 4) Canlı geçiş: sayaç sıfırlanınca durak değişir, açık sayfada kutlama başlar
  isler.push(async () => { const p = await ac('/en/?yilbasi=2026-12-31T14:59:55Z'); await sahne(p); const a = await met(p, '.yb-h'); await p.waitForFunction(() => /Happy New Year, Tokyo/.test(document.querySelector('.yb-h').innerText), null, {timeout: 12000}).catch(() => 0);
    ok(a === 'Next stop: Tokyo' && await met(p, '.yb-h') === 'Happy New Year, Tokyo!', 'geçiş: ' + a + ' → ' + await met(p, '.yb-h')); await p.context().close(); });
  // 5) Hareketi azalt ve durdur: tuval değişmez; durdur düğmesi klavyeyle çalışır, sayfa yenilenince hatırlanır
  const tuval = p => p.$eval('.yb-gece canvas', c => c.toDataURL().length + c.toDataURL().slice(-4000)), durgun = async p => { const a = await tuval(p); await p.waitForTimeout(900); return a === await tuval(p); };
  isler.push(async () => { const p = await ac('/en/?yilbasi=2026-12-31T14:00:00Z', {reducedMotion: 'reduce'}); await sahne(p); await p.waitForTimeout(300); ok(await durgun(p), 'hareketi azalt: tuval oynuyor'); ok(await p.$eval('.yb-b', x => x.hidden), 'hareketi azalt: durdur düğmesi gereksiz'); ok(/^\d\d:\d\d$/.test(await met(p, '.yb-s')), 'hareketi azalt: sayaç saniye sayıyor'); await p.context().close(); });
  isler.push(async () => { const p = await ac('/en/?yilbasi=2026-12-31T14:00:00Z'); await sahne(p); await p.$eval('.yb', x => x.scrollIntoView({block: 'center'}));   // sahne artık perdenin altında; fişek yalnız görünürken oynar
    await p.waitForTimeout(1500); ok(!await durgun(p), 'havai fişek oynamıyor'); await p.focus('.yb-b'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); ok(await durgun(p) && await met(p, '.yb-b') === 'Play animation', 'durdur çalışmıyor');
    await p.reload(); await sahne(p); await p.$eval('.yb', x => x.scrollIntoView({block: 'center'})); await p.waitForTimeout(300); ok(await durgun(p), 'durdurma yenilemede unutuldu'); await p.click('.yb-b'); await p.waitForTimeout(1200); ok(!await durgun(p), 'yeniden başlamıyor'); await p.context().close(); });
  // 6) Form sahnenin üstünde ve çalışır; ülkeye gidip dönünce sahne yine kurulur; koyu temada da aynı
  for (const cs of ['light', 'dark']) isler.push(async () => { const p = await ac('/en/?yilbasi=2026-12-31T14:00:00Z', {viewport: {width: 390, height: 844}, colorScheme: cs}); await sahne(p); await p.waitForTimeout(2300);
    await p.evaluate(() => { const s = document.getElementById('gdpl'); if (s && s.hidden) document.getElementById('gdpb').click(); }); for (const s of ['.ylp', '#ylq', '.ylgo', '.gdp', '.gds', '.gdgo', '[data-gdek=d]', '#gdul']) ok(await p.$eval(s, x => { x.scrollIntoView({block: 'center'}); const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return x === e || x.contains(e) || e.closest('label') === x.closest('label') && !!x.closest('label'); }), cs + ': üstü kapalı ' + s);
    await p.click('.gds'); await p.keyboard.type('Par', {delay: 40}); await p.waitForSelector('.gdl li', {timeout: 5000}).catch(() => 0); ok(await p.$('.gdl li'), cs + ': formda öneri açılmadı');
    await p.evaluate(() => { location.hash = '#ulkeler'; }); await p.waitForTimeout(1200); await p.goBack(); ok(await sahne(p), cs + ': geri dönünce sahne yok'); ok((await p.$$('.yb')).length <= 1, cs + ': sahne iki kez'); ok(!p.js.length, cs + ': ' + p.js[0]); await p.context().close(); });
  // 7) Kayma (CLS)
  for (const v of [{width: 390, height: 844}, {width: 1280, height: 800}, {width: 1920, height: 1080}]) isler.push(async () => { const p = await ac('/en/?yilbasi=2026-12-31T14:00:00Z', {viewport: v}); await sahne(p); await p.waitForTimeout(1200); const c = await p.evaluate(() => window.__cls); if (process.env.OLC) console.log(v.width, 'CLS', c.toFixed(4)); ok(c < .1, v.width + ': kayma ' + c.toFixed(3)); await p.context().close(); });
  // 8) Sahne açıkken de kapalıyken de, açık ve koyu temada ilk ekrandaki yazılar okunur (25.12: beyaz Yoldayız düğmesi yılbaşı gecesinde görünüyor, öbür günler kayboluyordu)
  for (const cs of ['light', 'dark']) for (const [ad, t] of [['sahne', '2026-12-31T14:00:00Z'], ['sahnesiz', '2027-01-05T12:00:00Z']]) for (const w of [390, 1280]) isler.push(async () => {
    const p = await ac('/en/?yilbasi=' + t, {viewport: {width: w, height: 900}, colorScheme: cs, reducedMotion: 'reduce'}); if (ad === 'sahne') await sahne(p); await p.waitForTimeout(1500);
    for (const s of ['#gdul', '.gdhero .lede']) { const e = await p.$(s); if (!e) { ok(false, s + ' yok'); continue; }
      await e.evaluate(x => x.scrollIntoView({block: 'center'}));   // alttaki çerez bandı ölçülen yazıyı örtmesin
      const renk = await e.evaluate(x => { const r = getComputedStyle(x).color; x.style.setProperty('transition', 'none', 'important'); x.style.setProperty('color', 'transparent', 'important'); return r; }), g = (await e.screenshot()).toString('base64');
      const k = await p.evaluate(async ([g, renk]) => { const im = await createImageBitmap(new Blob([Uint8Array.from(atob(g), c => c.charCodeAt(0))])), c = new OffscreenCanvas(im.width, im.height).getContext('2d', {willReadFrequently: true}); c.drawImage(im, 0, 0);
        const L = r => { const f = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(r[0]) + .7152 * f(r[1]) + .0722 * f(r[2]); }, y = L(renk.match(/[\d.]+/g).map(Number)), d = c.getImageData(im.width * .1, im.height * .25, im.width * .8, im.height * .5).data, o = [];
        for (let i = 0; i < d.length; i += 4) { const z = L([d[i], d[i + 1], d[i + 2]]); o.push((Math.max(y, z) + .05) / (Math.min(y, z) + .05)); } o.sort((a, b) => a - b); return o[Math.floor(o.length * .02)]; }, [g, renk]);
      if (process.env.OLC) console.log(cs, ad, w, s, k.toFixed(1)); ok(k >= 4.5, [cs, ad, w, s].join(' ') + ': yazı okunmuyor, karşıtlık ' + k.toFixed(1)); }
    await p.context().close(); });
  await Promise.all([0, 1, 2, 3].map(async () => { while (isler.length) { const f = isler.shift(); try { await f(); } catch (e) { hata.push('test düştü: ' + e.message.split('\n')[0]); } } }));
  await b.close(); console.log(hata.join('\n')); console.log('yılbaşı: ' + hata.length + ' hata, ' + n + ' kontrol'); process.exit(hata.length ? 1 : 0);
})();
