// VeroTrip statik site üretici (SEO). Rehberin tek dosyalık artifact çıktısını alır, verotrip.com için
// her bilgiye kendi adresini veren statik sayfalar üretir: /<dil>/, /<dil>/<rota>/, ülke sayfaları,
// hreflang, canonical, og, schema.org, sitemap.xml, robots.txt, 404.html, çerez onayı + GA4.
//
// Kullanım (depo kökünde):  node kaynak/rehber/build.js && node kaynak/seo/uret.js
//   1. argüman: artifact çıktısı (varsayılan /mnt/project-files/rehber/seyahat-rehberi.html)
//   2. argüman: çıktı klasörü = depo kökü (varsayılan: çalışılan klasör)
// Veri: /mnt/project-files/{vize,basvuru}/..., metinler: bu klasördeki metinler.json, cerez.json
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const P = '/mnt/project-files/';
const SRC = process.argv[2] || P + 'rehber/seyahat-rehberi.html';
const OUT = path.resolve(process.argv[3] || process.cwd());
const SITE = 'https://verotrip.com';
const GA_ID = 'G-PTVZFXXRLL';
const LANGS = ['tr','en','de','fr','nl','es','it','ru','ar','zh','ja'];
const RTL = new Set(['ar']);
const M = JSON.parse(fs.readFileSync(__dirname + '/metinler.json', 'utf8'));
const CZ = JSON.parse(fs.readFileSync(__dirname + '/cerez.json', 'utf8'));
// Hukuk departmanı metinleri (gizlilik/KVKK aydınlatma, kullanım koşulları, çerez aktarım paragrafı); kaynak hukuk/kaynak/yap.py
const HK = JSON.parse(fs.readFileSync(P + 'hukuk/metinler.json', 'utf8'));
const hk = l => HK[l] || HK.en;
const TRV = JSON.parse(fs.readFileSync(P + 'vize/turk-vatandaslari.json', 'utf8'));
const GIR = JSON.parse(fs.readFileSync(P + 'vize/turkiyeye-giris.json', 'utf8'));
const BAS = JSON.parse(fs.readFileSync(P + 'basvuru/ulkeler.json', 'utf8'));

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Arapça satırda "2011/833/EU" ters dizilir; metin aynı kalır, yalnız yönü yalıtılır (23.12.2026).
const yon = (l, h) => RTL.has(l) ? h.replace(/\d+\/\d+\/EU/g, '<bdi dir="ltr">$&</bdi>') : h;
const hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const fill = (t, o) => t.replace(/\{(\w)\}/g, (m, k) => o[k] ?? m);
const trDate = d => d.split('-').reverse().join('.');
const slug = s => s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const write = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, data); };

// ---------- 1. Artifact çıktısını parçala ----------
const html = fs.readFileSync(SRC, 'utf8');
const mStart = html.indexOf('const MODULES = ');
const sOpen = html.lastIndexOf('<script>', mStart), sClose = html.indexOf('</script>', mStart);
let code = html.slice(sOpen + 8, sClose);
const lit = (name, end) => { const a = code.indexOf('const ' + name + ' = ') + ('const ' + name + ' = ').length; const b = code.indexOf(end, a); return [a, b, code.slice(a, b)]; };
const ev = (src, ctx) => vm.runInNewContext('(' + src + ')', Object.assign({}, ctx));
const [ma, mb, mlit] = lit('MODULES', ';\nconst DEF_SUB');
const MODULES = ev(mlit);
const CEVIRI = ev(lit('CEVIRI', ';\n')[2]);
const YAPI = ev(lit('YAPI', ';\n')[2]);
const DEF_SUB = ev(lit('DEF_SUB', ';\n')[2]);
const MODLANG = ev(lit('MODLANG', ';\nlet L')[2], {ALL: LANGS, LANGS});
const SECTIONS = ev(lit('SECTIONS', ';\n\n')[2]);

// Eski çıktıları temizle (yalnızca üreticinin sahip olduğu yollar).
for (const d of [...LANGS, 'app']) fs.rmSync(path.join(OUT, d), {recursive: true, force: true});

// Modüller ayrı dosyalara: ilk açılışta yüklenir, tarayıcı önbelleğinde kalır.
const meta = {};
for (const [id, m] of Object.entries(MODULES)) {
  const f = 'app/m/' + id + '.' + hash(m.html) + '.html';
  write(f, m.html);
  meta[id] = {ad: m.ad, bolum: m.bolum, src: '/' + f};
}
code = code.slice(0, ma) + JSON.stringify(meta) + code.slice(mb);
// Ortak dosyaların adı depoda sabittir; özetli adı yayın adımı verir (kaynak/yayin/ad-hash.js, 22.12.2026).
const jsFile = 'app/vt.kaynak.js';
write(jsFile, code);

// Baş (head) ve gövde ayrımı; stiller tek CSS dosyasına.
let rest = html.slice(0, sOpen) + '<script src="/' + jsFile + '"></script>' + html.slice(sClose + 9);
const bodyAt = rest.search(/\n<(a|div|header|main|nav)\b/);
let head = rest.slice(0, bodyAt), body = rest.slice(bodyAt + 1);
let css = ''; head = head.replace(/<style>([\s\S]*?)<\/style>\n?/g, (m, c) => { css += c + '\n'; return ''; });
const cssFile = 'app/vt.kaynak.css';
write(cssFile, css);
head = head
  .replace(/<title>[\s\S]*?<\/title>\n?/, '')
  .replace(/<meta (name="description"|property="og:(title|description|url|image:alt)"|name="twitter:card")[^>]*>\n?/g, '')
  .replace(/<link rel="canonical"[^>]*>\n?/, '')
  .replace(/<meta name="claude:[^>]*>\n?/g, '')
  .replace(/<meta (charset|name="viewport")[^>]*>\n?/g, '')
  .replace(/(href|src)="(?!https?:|data:|\/|#)([^"]+)"/g, '$1="/$2"')
  + '<link rel="stylesheet" href="/' + cssFile + '">\n';
body = body.replace(/(href|src)="(?!https?:|data:|\/|#|mailto:)([^"]+\.(png|svg|webmanifest|js|json))"/g, '$1="/$2"');
// Büyük satır içi betikler (ör. arama dizini) her sayfaya gömülmesin: önbelleklenen ayrı dosyaya taşınır (sıra korunur).
const extScripts = t => t.replace(/<script>([\s\S]*?)<\/script>/g, (m, c) => { if (c.length < 8000) return m; const f = 'app/x.kaynak.js'; if (fs.existsSync(path.join(OUT, f)) && fs.readFileSync(path.join(OUT, f), 'utf8') !== c) throw new Error('ikinci büyük satır içi betik: x.kaynak.js adı tek dosya içindir'); write(f, c); return '<script src="/' + f + '"></script>'; });
head = extScripts(head); body = extScripts(body);
if (!/\/pwa\.js/.test(body) && fs.existsSync(path.join(OUT, 'pwa.js'))) { const i = /<\/body>\s*$/.test(body) ? body.lastIndexOf('</body>') : -1; const tag = '<script src="/pwa.js" defer></script>\n'; body = i < 0 ? body + tag : body.slice(0, i) + tag + body.slice(i); }

// ---------- 2. Rehber yapısı (kabuktaki mantığın aynısı) ----------
const INV = {}; SECTIONS.forEach(s => s.ozellik.forEach(f => { INV[f.k] = Object.assign({orig: s.id}, f); }));
const tL = (l, o) => o ? (o[l] ?? o.en ?? o.tr) : '';
const fAd = (f, l) => l === 'tr' ? f.ad : ((CEVIRI[l].f || {})[f.k] || CEVIRI.en.f[f.k] || [f.ad])[0];
const fD = (f, l) => l === 'tr' ? f.d : ((CEVIRI[l].f || {})[f.k] || CEVIRI.en.f[f.k] || [0, f.d])[1];
const modLangs = (id, sub) => { const m = MODLANG[id] || {'*': ['tr']}; return m[sub || DEF_SUB[id]] || m['*'] || ['tr']; };
const yil = TRV.son_kontrol.slice(0, 4);

const pages = []; // {path, lang, key, title, desc, h1, lede, extra, group, crumbs, ld}
const alt = {};   // group -> {lang: path}
const add = p => { pages.push(p); (alt[p.group] = alt[p.group] || {})[p.lang] = p.path; };
const evd = l => M.ev[l] || M.ev.en;
const ui = l => M.ui[l] || M.ui.en;
const sfx = t => t.length > 52 ? t : t + ' | VeroTrip';

// Ana sayfalar ve bölümler
for (const l of LANGS) {
  add({path: '/' + l + '/', lang: l, key: 'ana', group: 'ana', title: evd(l)[0], desc: evd(l)[1], crumbs: []});
  for (const b of YAPI.bolumler) {
    const bt = fill((M.bolum && M.bolum[b.id] && M.bolum[b.id][l]) || tL(l, b.ad), {y: yil});
    add({path: '/' + l + '/' + b.id + '/', lang: l, key: b.id, group: 'b:' + b.id, title: sfx(bt), desc: tL(l, b.kisa), noindex: !!b.gizli,
      crumbs: [[ui(l).ana, '/' + l + '/']]});
  }
}
// Modül rotaları (yalnızca hazır olan dillerde; diğer dillerde kopya içerik olmasın)
const routes = {};
for (const f of Object.values(INV)) {
  if (f.s !== 'live' || !f.mod || !MODULES[f.mod]) continue;
  const key = f.mod + (f.hash && f.hash !== DEF_SUB[f.mod] ? '-' + f.hash : '');
  const exact = (f.hash || DEF_SUB[f.mod] || '') === (key === f.mod ? (DEF_SUB[f.mod] || '') : f.hash);
  if (!routes[key] || (exact && !routes[key].exact && routes[key].f.k !== key)) routes[key] = {f, exact, sub: f.hash || DEF_SUB[f.mod] || ''};
  if (f.k === key) routes[key] = {f, exact: true, sub: f.hash || DEF_SUB[f.mod] || ''};
}
const secOf = f => { for (const b of YAPI.bolumler) if (b.gruplar.some(g => g.ozellik.includes(f.k))) return b; return YAPI.bolumler.find(b => b.id === f.orig || (b.eski || []).includes(f.orig)); };
for (const [key, r] of Object.entries(routes)) {
  const b = secOf(r.f);
  for (const l of modLangs(r.f.mod, r.sub)) {
    const o = (M.rota[key] || {})[l];
    const t = o ? fill(o[0], {y: yil}) : fAd(r.f, l);
    const d = o ? fill(o[1], {y: yil, d: trDate(TRV.son_kontrol)}) : fD(r.f, l);
    add({path: '/' + l + '/' + key + '/', lang: l, key, group: 'r:' + key, title: sfx(t), h1: t.replace(/ \(\d{4}\)$/, ''), desc: d, lede: fD(r.f, l),
      crumbs: [[ui(l).ana, '/' + l + '/']].concat(b ? [[tL(l, b.ad), '/' + l + '/' + b.id + '/']] : [])});
  }
}

// Türk vatandaşları: ülke ülke vize (yalnızca Türkçe)
const trName = u => { try { return /^[A-Z]{2}$/.test(u.iso) ? new Intl.DisplayNames(['tr'], {type: 'region'}).of(u.iso) : u.ulke; } catch (e) { return u.ulke; } };
const TL = {vizesiz: 'Vizesiz', on_izin: 'Vizesiz, önceden e-kayıt', kapida: 'Kapıda vize', evize: 'e-Vize', vize: 'Vize gerekli', ozel: 'Özel durum'};
const basIso = new Set(BAS.ulkeler.map(u => u.iso));
const ULKE_ISO = new Set(fs.existsSync(P + 'rehber/kaynak/ulkeler-ozet.json') ? Object.keys(JSON.parse(fs.readFileSync(P + 'rehber/kaynak/ulkeler-ozet.json', 'utf8')).ulkeler).filter(k => /^[A-Z]{2}$/.test(k)) : []);
const PTF = P + 'vize/pasaport-turleri.json';
const PT = fs.existsSync(PTF) ? (d => ({d, m: Object.fromEntries(d.ulkeler.map(x => [x.iso, x]))}))(JSON.parse(fs.readFileSync(PTF, 'utf8'))) : null;
const turkList = [];
for (const u of TRV.ulkeler) {
  const ad = u.iso === 'CY' ? 'Güney Kıbrıs (GKRY)' : u.iso === 'KKTC' ? 'KKTC' : trName(u);
  const sl = slug(ad);
  turkList.push({ad, sl, u});
}
const usedTr = new Set();
for (const t of turkList) {
  if (usedTr.has(t.sl)) t.sl += '-' + t.u.iso.toLowerCase(); usedTr.add(t.sl);
  const u = t.u, c = t.ad, S = M.turk;
  const durum = TRV.durum_anlami[u.durum] || TL[u.durum];
  const title = fill(S.t, {c, y: yil});
  const desc = c + ': ' + durum + (u.sure_metin ? ' (' + u.sure_metin + ')' : '') + '. Dışişleri Bakanlığı\'nın resmi metni, son kontrol ' + trDate(TRV.son_kontrol) + '.';
  let extra = '<p class="seo-durum"><b>' + esc(S.durum) + ':</b> ' + esc(TL[u.durum] || u.durum) + ' — ' + esc(durum) + '</p>';
  if (u.sure_metin) extra += '<p><b>' + esc(S.sure) + ':</b> ' + esc(u.sure_metin) + '</p>';
  extra += '<blockquote lang="tr">' + esc(u.resmi_metin) + '</blockquote>';
  extra += '<p class="seo-kaynak">' + esc(ui('tr').kaynak) + ': <a href="' + esc(TRV.kaynak) + '" rel="noopener">' + esc(TRV.kaynak_adi) + '</a> · ' + esc(ui('tr').kontrol) + ' ' + trDate(TRV.son_kontrol) + '</p>';
  if (basIso.has(u.iso)) extra += '<p><a href="/tr/basvuru-' + u.iso.toLowerCase() + '/">' + esc(fill(S.basvuru, {c})) + '</a></p>';
  if (ULKE_ISO.has(u.iso)) extra += '<p><a href="/tr/ulke-' + u.iso.toLowerCase() + '/">' + esc(fill(S.ulke, {c})) + '</a></p>';
  if (u.iso === 'GR' && M.ada) extra += '<p><a href="' + M.ada.tr.p + '">' + esc(fill(M.ada.tr.t, {y: yil})) + '</a></p>';
  if (PT && PT.m[u.iso]) {
    const tt = PT.m[u.iso].turler || {}, ks = Object.keys(PT.d.turler).filter(k => tt[k]);
    if (ks.some(k => k !== 'umuma' && tt[k].durum !== 'bilgi_yok')) {
      extra += '<div class="tablewrap"><table><caption>Pasaport türüne göre</caption><tbody>' + ks.map(k => {
        const r = tt[k], kay = r.kaynak && PT.d.kaynaklar[r.kaynak];
        return '<tr><th scope="row">' + esc(PT.d.turler[k].ad) + ' (' + esc(PT.d.turler[k].renk) + ')</th><td>' + esc(r.durum === 'bilgi_yok' ? 'Resmi bilgi yok' : (TL[r.durum] || r.durum)) + (r.not ? '<br><small>' + esc(r.not) + '</small>' : '') + (kay ? ' <a href="' + esc(kay.url) + '" rel="noopener"><small>kaynak</small></a>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div><p><a href="/tr/vize-yesil/">Yeşil (hususi) pasaportla vizesiz gidilen ülkeler</a></p>';
    }
  }
  extra += '<p class="seo-not">' + esc(TRV.genel_not) + '</p>';
  add({path: '/tr/vize/' + t.sl + '/', lang: 'tr', key: 'vize', group: 'tv:' + u.iso, title: sfx(title), h1: fill(S.t, {c, y: yil}).replace(/ \(\d{4}\)$/, ''), desc, extra,
    crumbs: [[ui('tr').ana, '/tr/'], [S.liste, '/tr/vize/']], dateModified: TRV.son_kontrol, basedOn: TRV.kaynak, country: true});
}
// /tr/vize/ sayfasına tüm ülke bağlantıları
const vizePage = pages.find(p => p.path === '/tr/vize/');
if (vizePage) vizePage.extra = '<details class="seo-ulkeler"><summary>' + esc(M.turk.liste) + ' (' + turkList.length + ')</summary><ul>' +
  turkList.slice().sort((a, b) => a.ad.localeCompare(b.ad, 'tr')).map(t => '<li><a href="/tr/vize/' + t.sl + '/">' + esc(t.ad) + '</a> · ' + esc(TL[t.u.durum] || '') + '</li>').join('') + '</ul></details>';
// Başvuru adresleri: ülke sayfaları (Türkçe)
for (const u of BAS.ulkeler) {
  const key = 'basvuru-' + u.iso.toLowerCase();
  const c = u.ad;
  add({path: '/tr/' + key + '/', lang: 'tr', key, group: 'r:' + key, title: sfx(fill(M.turk.basvuru, {c})), h1: fill(M.turk.basvuru, {c}),
    desc: (u.nereye || '').slice(0, 155), lede: u.nereye || '', crumbs: [[ui('tr').ana, '/tr/'], [fill(M.rota.basvuru.tr[0], {y: yil}).split(':')[0], '/tr/basvuru/']],
    extra: u.resmi ? '<p class="seo-kaynak">' + esc(ui('tr').kaynak) + ': <a href="' + esc(u.resmi.url) + '" rel="noopener">' + esc(u.resmi.ad) + '</a> · ' + esc(ui('tr').kontrol) + ' ' + trDate(BAS.son_kontrol) + '</p>' : ''});
}

// Türkiye'ye giriş: ülke ülke (vize modülünün hazır olduğu tüm dillerde)
const VUI = (() => { const t = fs.readFileSync(P + 'vize/kaynak/template.html', 'utf8'); const a = t.indexOf('const UI = {'), b = t.indexOf('const GORDER'); return vm.runInNewContext(t.slice(a, b).replace('const UI =', 'UI =') + ';UI', {}); })();
const girLangs = modLangs('vize', 'giris');
const enName = u => { try { return new Intl.DisplayNames(['en'], {type: 'region'}).of(u.iso); } catch (e) { return u.ulke_en; } };
const usedG = new Set();
const girList = GIR.ulkeler.map(u => { let sl = slug(u.iso === 'KKTC' ? 'northern cyprus' : enName(u) || u.ulke_en); if (usedG.has(sl)) sl += '-' + u.iso.toLowerCase(); usedG.add(sl); return {u, sl}; });
for (const l of girLangs) {
  // İngilizcede "the" alan ülke adları: "Do citizens of the United Kingdom need…" (24.12.2026)
  const EN_THE = ["Bahamas", "Central African Republic", "Comoros", "Dominican Republic", "Gambia", "Maldives", "Marshall Islands", "Netherlands", "Northern Mariana Islands", "Palestinian Territories", "Philippines", "Seychelles", "Solomon Islands", "Turkish Republic of Northern Cyprus", "United Arab Emirates", "United Kingdom", "United States"];
  const G = M.giris[l] || M.giris.en, U = VUI[l] || VUI.en;
  let dn; try { dn = new Intl.DisplayNames([l], {type: 'region'}); } catch (e) { dn = null; }
  const name = u => { if (u.iso === 'KKTC') return l === 'tr' ? 'KKTC' : u.ulke_en; try { return (dn && dn.of(u.iso)) || u.ulke_en; } catch (e) { return u.ulke_en; } };
  const items = [];
  for (const {u, sl} of girList) {
    const c = name(u), st = (U.S || {})[u.durum] || u.durum, du = u.sure && U.dur ? U.dur(u.sure) : '';
    const title = fill(G.t, {c: l === 'en' && EN_THE.includes(c) ? 'the ' + c : c, y: yil});
    const desc = c + ': ' + st + (du ? ' · ' + du : '') + (l === 'ja' || l === 'zh' ? '。' : '. ') + (U.official || '') + ' · ' + (U.checked || ui(l).kontrol) + ' ' + trDate(GIR.son_kontrol);
    let extra = '<p class="seo-durum"><b>' + esc(st) + '</b>' + (du ? ' · ' + esc(du) : '') + '</p>';
    extra += '<div class="seo-resmi"><div>' + esc(U.official || '') + '</div><blockquote lang="en" dir="ltr">' + esc(u.resmi_metin_en) + '</blockquote></div>';
    if (U.warn) extra += '<p class="seo-uyari">' + U.warn.replace(/<(?!\/?b>)[^>]*>/g, '') + '</p>';
    extra += '<p class="seo-kaynak">' + esc(U.src || ui(l).kaynak) + ': <a href="' + esc(GIR.kaynak) + '" rel="noopener">' + esc(GIR.kaynak_adi) + '</a> · ' + esc(U.checked || ui(l).kontrol) + ' ' + trDate(GIR.son_kontrol) + '</p>';
    add({path: '/' + l + '/vize-giris/' + sl + '/', lang: l, key: 'vize-giris', group: 'gv:' + u.iso, title: sfx(title), h1: title.replace(/ [（(]\d{4}.*[)）]$/, ''), desc, extra,
      crumbs: [[ui(l).ana, '/' + l + '/'], [G.liste, '/' + l + '/vize-giris/']], dateModified: GIR.son_kontrol, basedOn: GIR.kaynak, country: true});
    items.push([c, sl, st]);
  }
  const lp = pages.find(p => p.path === '/' + l + '/vize-giris/');
  if (lp) lp.extra = '<details class="seo-ulkeler"><summary>' + esc(G.liste) + ' (' + items.length + ')</summary><ul>' +
    items.sort((a, b) => a[0].localeCompare(b[0], l)).map(([c, sl, st]) => '<li><a href="/' + l + '/vize-giris/' + sl + '/">' + esc(c) + '</a> · ' + esc(st) + '</li>').join('') + '</ul></details>';
}

// SSS → FAQPage (11.12): yalnız sayfada görünen, kaynaklı ve o dilde yazılmış soru-cevaplar (tr/en; diğer diller İngilizce yedeği gösterdiği için eklenmez).
const sssOf = (iso, l) => { if (l !== 'tr' && l !== 'en') return null; try {
  const z = (JSON.parse(fs.readFileSync(path.join(OUT, 'veri', 'ulke-rehber', iso + '.json'), 'utf8')).zengin || {});
  const q = (z.sss || []).filter(x => x && x.kaynak && x.kaynak.url && x.soru && x.soru[l] && x.cevap && x.cevap[l]).map(x => [x.soru[l], x.cevap[l]]);
  return q.length ? q : null; } catch (e) { return null; } };
// Rehberi (gezilecek yerleri) olmayan ülkenin başlığı "Seyahat Rehberi" demez, içeriğini söyler: vize şartları ve resmî uyarılar (denetim 22.12.2026, P0-7).
// Depodaki sayfaları eşitleyen betik: rehber-baslik.py; denetim-test.js D-F kuralı sınar.
const rehberVar = iso => { try { const r = JSON.parse(fs.readFileSync(path.join(OUT, 'veri', 'ulke-rehber', iso + '.json'), 'utf8')); return !!((r.zengin || {}).gezilecek || r.gezilecek || []).length; } catch (e) { return false; } };
// Ülke sayfaları (/<dil>/ulke-<iso>/): içerik kabuktaki viewCountry() ile çizilir; burada yalnızca başlık, açıklama, hreflang.
const ULKEF = P + 'rehber/kaynak/ulkeler-ozet.json';
const ULK = fs.existsSync(ULKEF) ? JSON.parse(fs.readFileSync(ULKEF, 'utf8')) : null;
if (ULK && /viewCountry/.test(code)) for (const [iso, o] of Object.entries(ULK.ulkeler)) {
  if (!/^[A-Z]{2}$/.test(iso)) continue;
  for (const l of LANGS) {
    let c; try { c = l === 'tr' ? (o.ad || new Intl.DisplayNames(['tr'], {type: 'region'}).of(iso)) : new Intl.DisplayNames([l], {type: 'region'}).of(iso); } catch (e) { c = o.en || o.ad; }
    const t = M.ulke[l] || M.ulke.en;
    add({path: '/' + l + '/ulke-' + iso.toLowerCase() + '/', lang: l, key: 'ulke-' + iso.toLowerCase(), group: 'u:' + iso, title: sfx(fill(rehberVar(iso) ? t[0] : t[3] || t[0], {c, y: yil})), desc: fill((t[2] && !fs.existsSync(path.join(OUT, 'veri', 'ulke-rehber', iso + '.json'))) ? t[2] : t[1], {c}),
      crumbs: [[ui(l).ana, '/' + l + '/']], noBlock: true, dateModified: ULK.son_kontrol, faq: sssOf(iso, l),
      hero: fs.existsSync(path.join(OUT, 'foto', iso.toLowerCase() + '-800.webp')) ? '/foto/' + iso.toLowerCase() : null});
  }
}
// Kara yolu: ülke başına otoyol ücreti / vinyet sayfaları (Türkçe), veri sila-yolu modülündeki const C.
const SYF = P + 'sila-yolu/sila-yolu.html';
// Yeni biçim (29.11.2026 22:19): sila-yolu/kaynak/veri.json (C) + metin/tr.json (c). Yoksa eski const C.
// Dil başına kara yolu verisi: veri.json (C) + metin/<dil>.json (c). TR yoksa null.
const yolDil = l => { const vf = P + 'sila-yolu/kaynak/veri.json', tf = P + 'sila-yolu/kaynak/metin/' + l + '.json'; if (!fs.existsSync(vf) || !fs.existsSync(tf) || !M.yol) return null;
  try { const V = JSON.parse(fs.readFileSync(vf, 'utf8')).C, T = JSON.parse(fs.readFileSync(tf, 'utf8')).c, R = {};
    for (const [id, v] of Object.entries(V)) { const t = T[id]; if (!t || !t.tip) continue;
      R[id] = {ad: t.ad, ekipman: t.ekipman, hiz: v.hiz ? Object.assign({}, v.hiz, t.otoyolNot ? {otoyolNot: t.otoyolNot} : {}) : null, hizKaynak: v.hizUrl ? [v.hizUrl, t.kaynak || 'AB Your Europe'] : null,
        ucret: {tip: t.tip, acik: t.acik, resmi: v.resmi, resmiAd: v.resmiAd, fiyat: (v.fiyat || []).map((x, i) => [(t.fiyat || [])[i] || '', x])}}; }
    return Object.keys(R).length ? R : null; } catch (x) { console.error('kara yolu verisi okunamadı (' + l + '):', x.message); return null; } };
const YOLC_YENI = yolDil('tr');
const YOLC = (() => { if (!fs.existsSync(SYF) || !M.yol) return null; const s = fs.readFileSync(SYF, 'utf8'); const e = s.indexOf('const EU'), a = s.indexOf('const C = {'); if (e < 0 || a < 0) return null;
  let d = 0, i = a + 10; for (; i < s.length; i++) { if (s[i] === '{') d++; else if (s[i] === '}' && !--d) break; }
  try { return vm.runInNewContext(s.slice(e, s.indexOf('\n', e)) + ';C=' + s.slice(a + 10, i + 1), {}); } catch (x) { return null; } })();
const YAK = (() => { if (!fs.existsSync(SYF)) return null; const s = fs.readFileSync(SYF, 'utf8'); const g = re => (s.match(re) || [])[1];
  try { return {t: g(/const YAKIT_TARIH = "([^"]+)"/), y: vm.runInNewContext('(' + g(/const YAKIT = (\{[^\n]*\});/) + ')', {}), u: g(/const WOB = "([^"]+)"/) || 'https://energy.ec.europa.eu/data-and-analysis/weekly-oil-bulletin_en'}; } catch (x) { return null; } })();
const YOLK = '2026-11-29';
const YOLV = YOLC_YENI || YOLC;
// TR sayfaları değişmeden kalır; diğer diller metin/<dil>.json + metinler.json yol_i18n ile, adres İngilizce ülke adından (/en/kara-yolu/austria/).
const YOLEN = YOLC_YENI ? yolDil('en') : null;
// Kaynak verideki ondalık virgül (9,60 € / 1,570) sayfa diline göre biçimlenir; TR olduğu gibi kalır.
const yolSayi = (l, v) => l === 'tr' ? String(v) : String(v).replace(/\d+(?:\.\d{3})*,\d+/g, m => { const d = m.split(',')[1].length; return new Intl.NumberFormat(l, {minimumFractionDigits: d, maximumFractionDigits: d}).format(parseFloat(m.replace(/\./g, '').replace(',', '.'))); });
for (const l of (YOLV ? LANGS : [])) {
  if (!modLangs('kara-yolu').includes(l)) continue;
  const tr = l === 'tr', V = tr ? YOLV : (YOLC_YENI && YOLEN && M.yol_i18n && M.yol_i18n[l] ? yolDil(l) : null); if (!V) continue;
  const Y = tr ? M.yol : M.yol_i18n[l], U = ui(l), dt = trDate(YOLK), items = [];
  for (const [id, o] of Object.entries(V)) {
    if (!o.ucret || id === 'tr') continue;
    const base = YOLV[id]; if (!base || !base.ucret) continue;
    const c = o.ad, sl = tr ? slug(c) : slug(YOLEN[id] ? YOLEN[id].ad : base.ad), u = o.ucret, vin = /vinyet|matrica|rovinieta/i.test(base.ucret.tip);
    const t = fill(vin ? Y.t : Y.t2, {c, y: yil});
    let extra = '<p class="seo-durum"><b>' + esc(u.tip) + '</b></p>';
    if (u.fiyat && u.fiyat.length) extra += '<div class="tablewrap"><table><caption>' + esc(Y.fiyat) + '</caption><tbody>' + u.fiyat.map(r => '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(yolSayi(l, r[1])) + '</td></tr>').join('') + '</tbody></table></div>';
    if (u.acik) extra += '<p>' + esc(u.acik) + '</p>';
    if (u.resmi) extra += '<p class="seo-kaynak">' + esc(U.kaynak) + ': <a href="' + esc(u.resmi) + '" rel="noopener">' + esc(u.resmiAd || u.resmi) + '</a> · ' + esc(U.kontrol) + ' ' + dt + '</p>';
    if (o.hiz) extra += '<p><b>' + esc(Y.hiz) + ':</b> ' + esc(Y.sehir) + ' ' + esc(o.hiz.sehir) + ' · ' + esc(Y.disi) + ' ' + esc(o.hiz.disi) + ' · ' + esc(Y.otoyol) + ' ' + esc(o.hiz.otoyol) + (o.hiz.otoyolNot ? ' (' + esc(o.hiz.otoyolNot) + ')' : '') + '</p>' +
      (o.hizKaynak ? '<p class="seo-kaynak">' + esc(U.kaynak) + ': <a href="' + esc(o.hizKaynak[0]) + '" rel="noopener">' + esc(o.hizKaynak[1]) + '</a></p>' : '');
    if (YAK && YAK.y && YAK.y[id]) extra += tr
      ? '<p><b>Yakıt (ülke ortalaması, €/L):</b> Benzin 95: ' + esc(YAK.y[id][0]) + ' · Dizel: ' + esc(YAK.y[id][1]) + '. <a href="' + esc(YAK.u) + '" rel="noopener">AB Haftalık Petrol Bülteni</a>, ' + esc(YAK.t) + ' fiyatları. İstasyona göre değişir.</p>'
      : '<p><b>' + esc(Y.yakit) + ':</b> ' + esc(Y.benzin) + ': ' + esc(yolSayi(l, YAK.y[id][0])) + ' · ' + esc(Y.dizel) + ': ' + esc(yolSayi(l, YAK.y[id][1])) + '. <a href="' + esc(YAK.u) + '" rel="noopener">' + esc(Y.bulten) + '</a>, ' + esc(YAK.t) + ' ' + esc(Y.yakitnot) + '</p>';
    if (o.ekipman) extra += '<p><b>' + esc(Y.ekipman) + ':</b> ' + esc(o.ekipman) + '</p>';
    if (ULKE_ISO.has(id.toUpperCase())) extra += '<p><a href="/' + l + '/ulke-' + id + '/">' + esc(fill(Y.ulke, {c})) + '</a></p>';
    add({path: '/' + l + '/kara-yolu/' + sl + '/', lang: l, key: 'kara-yolu', group: 'ky:' + id, title: sfx(t), h1: t.replace(/\s*[(（]\d{4}[)）]/, ''), desc: fill(Y.d, {c, u: u.tip, k: dt}).slice(0, 160), extra,
      crumbs: [[U.ana, '/' + l + '/'], [Y.liste, '/' + l + '/kara-yolu/']], dateModified: YOLK, basedOn: u.resmi, country: true});
    items.push([c, sl, u.tip]);
  }
  const kp = pages.find(p => p.path === '/' + l + '/kara-yolu/');
  if (kp) kp.extra = (kp.extra || '') + '<details class="seo-ulkeler" open><summary>' + esc(Y.liste) + ' (' + items.length + ')</summary><ul>' +
    items.sort((a, b) => a[0].localeCompare(b[0], l)).map(([c, sl, t]) => '<li><a href="/' + l + '/kara-yolu/' + sl + '/">' + esc(c) + '</a> · ' + esc(t) + '</li>').join('') + '</ul></details>';
}
// Yunan adalarına kapıda vize (TR/EN/DE): veri Seyahatim uyarılarından (resmi mfa.gr kaynağı).
const ADAF = P + 'seyahatim/kok/uyarilar.json';
const findAda = o => { if (o && typeof o === 'object') { if (typeof o.kaynak === 'string' && /lana-zochiou/.test(o.kaynak) && o.metin) return o; for (const v of Object.values(o)) { const r = findAda(v); if (r) return r; } } return null; };
const ADA = fs.existsSync(ADAF) && M.ada ? findAda(JSON.parse(fs.readFileSync(ADAF, 'utf8'))) : null;
if (ADA) for (const [l, a] of Object.entries(M.ada)) {
  const own = modLangs('vize').includes(l) && a.p.startsWith('/' + l + '/vize/');
  const gr = l === 'tr' ? turkList.find(t => t.u.iso === 'GR') : null;
  let extra = '<p class="seo-durum"><b>' + esc(ADA.metin[l] || ADA.metin.en) + '</b></p>' + a.n.map(x => '<p>' + esc(x) + '</p>').join('');
  extra += '<p class="seo-kaynak">' + esc(ui(l).kaynak) + ': <a href="' + esc(ADA.kaynak) + '" rel="noopener">' + esc(((M.ada[l] || {}).kaynak_adi ? M.ada[l].kaynak_adi + (ADA.kaynak_adi.match(/, [\d.]+$/) || [''])[0] : ADA.kaynak_adi)) + '</a> · ' + esc(ui(l).kontrol) + ' ' + trDate(TRV.son_kontrol) + '</p>';
  extra += '<p><a href="' + (l === 'tr' ? '/tr/basvuru-gr/' : '/' + l + '/sihirbaz-gr/') + '">' + esc(a.v) + '</a>' + (gr ? ' · <a href="/tr/vize/' + gr.sl + '/">' + esc(gr.ad) + '</a>' : '') + '</p>';
  extra += '<p>' + Object.entries(M.ada).filter(([k]) => k !== l && (l === 'tr' || k !== 'tr')).map(([k, x]) => '<a href="' + x.p + '" lang="' + k + '" hreflang="' + k + '">' + ({tr: 'Türkçe', en: 'English', de: 'Deutsch'})[k] + '</a>').join(' · ') + '</p>';  // en/de sayfalarına başka yerden bağlantı yok (Türk pasaportu konusu), birbirine bağlanır; metin yalnız dil adı, en/de sayfasında Türkçe bağlantı yok (denetim-test D-A)
  add({path: a.p, lang: l, key: 'vize', group: 'ada', title: sfx(fill(a.t, {y: yil})), h1: fill(a.t, {y: yil}).replace(/ \(\d{4}\)/, ''), desc: a.d, extra,
    crumbs: [[ui(l).ana, '/' + l + '/']], dateModified: TRV.son_kontrol, basedOn: ADA.kaynak, country: own, noRoute: !own, top: !own});
}
// Vize başvuru sihirbazı (/<dil>/sihirbaz/ ve /<dil>/sihirbaz-<iso>/): içerik kabuktaki viewWizard() ile çizilir.
const SHZF = P + 'sihirbaz/kurallar.json';
const SHZD = fs.existsSync(SHZF) && /viewWizard/.test(code) ? JSON.parse(fs.readFileSync(SHZF, 'utf8')) : null;
if (SHZD && M.sihirbaz) for (const l of LANGS.filter(x => (SHZD.diller || ['tr', 'en']).includes(x))) {
  const t = M.sihirbaz[l] || M.sihirbaz.en, kap = (SHZD.kapsam || {})[l] || (SHZD.kapsam || {}).en || '';
  const kay = Object.values(SHZD.kaynaklar || {}).filter(k => Array.isArray(k) && /^https:/.test(k[1]));
  const src = kay.length ? '<p class="seo-kaynak">' + esc(ui(l).kaynak) + ': ' + kay.map(k => '<a href="' + esc(k[1]) + '" rel="noopener">' + esc(l === 'tr' ? k[0] : k[2] || k[0]) + '</a>').join(' · ') + ' · ' + esc(ui(l).kontrol) + ' ' + trDate(SHZD.son_kontrol) + '</p>' : '';
  let dn; try { dn = new Intl.DisplayNames([l], {type: 'region'}); } catch (e) { dn = null; }
  const ul = Object.keys(SHZD.sonuclar).map(iso => [iso, l === 'tr' ? SHZD.sonuclar[iso].ad : ((dn && dn.of(iso)) || SHZD.sonuclar[iso].ad)]).sort((a, b) => a[1].localeCompare(b[1], l));
  add({path: '/' + l + '/sihirbaz/', lang: l, key: 'sihirbaz', group: 'sz', title: sfx(fill(t[0], {y: yil})), h1: fill(t[0], {y: yil}).replace(/ ?[（(]\d{4}[)）]$/, ''), desc: t[1], lede: kap,
    extra: '<ul>' + ul.map(([iso, c]) => '<li><a href="/' + l + '/sihirbaz-' + iso.toLowerCase() + '/">' + esc(fill(t[2], {c, y: yil}).replace(/ ?[（(]\d{4}[)）]$/, '')) + '</a></li>').join('') + '</ul>' + src,
    crumbs: [[ui(l).ana, '/' + l + '/']], dateModified: SHZD.son_kontrol});
  for (const [iso, c] of ul) {
    const r = SHZD.sonuclar[iso];
    let extra = '';
    if (l === 'tr' && r.nereye) extra += '<p>' + esc(r.nereye) + '</p>';
    if (r.resmi) extra += '<p class="seo-kaynak">' + esc(ui(l).kaynak) + ': <a href="' + esc(r.resmi.url) + '" rel="noopener">' + esc(l === 'tr' ? r.resmi.ad : new URL(r.resmi.url).hostname.replace(/^www\./, '')) + '</a> · ' + esc(ui(l).kontrol) + ' ' + trDate(SHZD.son_kontrol) + '</p>';
    if (ULKE_ISO.has(iso)) extra += '<p><a href="/' + l + '/ulke-' + iso.toLowerCase() + '/">' + esc(fill((M.ulke[l] || M.ulke.en)[rehberVar(iso) ? 0 : 3], {c, y: yil}).replace(/ ?[（(]\d{4}[)）]$/, '')) + '</a></p>';
    add({path: '/' + l + '/sihirbaz-' + iso.toLowerCase() + '/', lang: l, key: 'sihirbaz-' + iso.toLowerCase(), group: 'sz:' + iso, title: sfx(fill(t[2], {c, y: yil})), h1: fill(t[2], {c, y: yil}).replace(/ ?[（(]\d{4}[)）]$/, ''), desc: fill(t[3], {c}), extra,
      crumbs: [[ui(l).ana, '/' + l + '/'], [fill(t[0], {y: yil}).replace(/ ?[（(]\d{4}[)）]$/, ''), '/' + l + '/sihirbaz/']], dateModified: SHZD.son_kontrol, basedOn: r.resmi && r.resmi.url});
  }
}
// Çerez sayfaları (her dilde)
for (const l of LANGS) {
  const z = CZ[l] || CZ.en;
  add({path: '/' + l + '/cerez/', lang: l, key: 'ana', group: 'cerez', title: sfx(z.sayfa_baslik), h1: z.sayfa_baslik, desc: z.sayfa[0], lede: '',
    extra: z.sayfa.map((p, i) => '<p>' + esc(i === 1 ? hk(l).cerez_aktarim : p) + '</p>').join('') + '<p><a href="/' + l + '/gizlilik/">' + esc(hk(l).nav.gizlilik) + '</a> · <a href="/' + l + '/kosullar/">' + esc(hk(l).nav.kosullar) + '</a></p><p><b>' + esc(z.sorumlu) + ':</b> Tuna Coşkun (VeroTrip, verotrip.com) · <a href="mailto:hello@verotrip.com">hello@verotrip.com</a></p><p><button type="button" class="vt-cz-ac">' + esc(z.ayarlar) + '</button></p>', crumbs: [[ui(l).ana, '/' + l + '/']], noRoute: true, top: true});
}

// Gizlilik ve kullanım koşulları sayfaları (her dilde; Hukuk departmanı)
for (const l of LANGS) {
  const h = hk(l);
  for (const k of ['gizlilik', 'kosullar']) {
    const t = h[k];
    const extra = '<p class="seo-kaynak">' + esc(h.guncel) + ': ' + trDate((HK.guncelleme_sayfa||{})[k]||HK.guncelleme) + (h.ceviri_notu ? ' · ' + esc(h.ceviri_notu) : '') + '</p>' +
      t.bolumler.map(([b, ps]) => '<h2>' + esc(b) + '</h2>' + ps.map(x => '<p>' + yon(l, esc(x)).replace(/hello@verotrip\.com/g, '<a href="mailto:hello@verotrip.com">hello@verotrip.com</a>') + '</p>').join('')).join('') +
      '<p><a href="/' + l + '/' + (k === 'gizlilik' ? 'kosullar' : 'gizlilik') + '/">' + esc(h.nav[k === 'gizlilik' ? 'kosullar' : 'gizlilik']) + '</a> · <a href="/' + l + '/cerez/">' + esc(h.nav.cerez) + '</a> · <a href="/' + l + '/kunye/">' + esc(h.nav.kunye) + '</a></p>' +
      (k === 'gizlilik' ? '<p><button type="button" class="vt-cz-ac">' + esc((CZ[l] || CZ.en).ayarlar) + '</button></p>' : '');
    add({path: '/' + l + '/' + k + '/', lang: l, key: 'ana', group: k, title: sfx(t.baslik), h1: t.baslik, desc: t.desc, lede: '', extra,
      crumbs: [[ui(l).ana, '/' + l + '/']], noRoute: true, top: true, dateModified: (HK.guncelleme_sayfa||{})[k]||HK.guncelleme});
  }
}

// Künye / iletişim sayfası (5651 md. 3; Yönetmelik md. 5). Yalnızca ad, adres, telefon, e-posta, yer sağlayıcı.
for (const l of LANGS) {
  const h = hk(l), K = h.kunye, V = HK.kunye_veri;
  const row = (a, b) => '<p><b>' + esc(a) + ':</b> ' + b + '</p>';
  const extra = row(K.ad, esc(V.ad) + ' (VeroTrip, verotrip.com)') + row(K.adres, esc(V.adres)) +
    row(K.tel, '<a href="tel:' + esc(V.tel_href) + '">' + esc(V.tel) + '</a>') + row(K.eposta, '<a href="mailto:' + esc(V.eposta) + '">' + esc(V.eposta) + '</a>') +
    row(K.yer, esc(V.yer)) + '<p>' + esc(K.not) + '</p>' +
    '<p><a href="/' + l + '/gizlilik/">' + esc(h.nav.gizlilik) + '</a> · <a href="/' + l + '/kosullar/">' + esc(h.nav.kosullar) + '</a></p>';
  add({path: '/' + l + '/kunye/', lang: l, key: 'ana', group: 'kunye', title: sfx(K.baslik), h1: K.baslik, desc: K.desc, lede: '', extra,
    crumbs: [[ui(l).ana, '/' + l + '/']], noRoute: true, top: true, dateModified: HK.guncelleme});
}

// ---------- 3. Sayfa yazımı ----------
const hreflang = p => {
  const a = alt[p.group] || {}; const ls = Object.keys(a); if (ls.length < 2 && p.group !== 'ana') return ls.map(l => '<link rel="alternate" hreflang="' + l + '" href="' + SITE + a[l] + '">').join('\n');
  const xd = p.group === 'ana' ? '/' : (a.en || a.tr);
  return ls.map(l => '<link rel="alternate" hreflang="' + l + '" href="' + SITE + a[l] + '">').join('\n') + '\n<link rel="alternate" hreflang="x-default" href="' + SITE + xd + '">';
};
const OGL = {tr:'tr_TR', en:'en_US', de:'de_DE', fr:'fr_FR', nl:'nl_NL', es:'es_ES', it:'it_IT', ru:'ru_RU', ar:'ar_AR', zh:'zh_CN', ja:'ja_JP'};
const ld = p => {
  const g = [];
  const crumbs = (p.crumbs || []).concat([[p.h1 || p.title.replace(/ \| VeroTrip$/, ''), p.path]]);
  if (crumbs.length > 1) g.push({'@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({'@type': 'ListItem', position: i + 1, name: c[0], item: SITE + c[1]}))});
  const wp = {'@type': 'WebPage', '@id': SITE + p.path, url: SITE + p.path, name: p.title, description: p.desc, inLanguage: p.lang, isPartOf: {'@id': SITE + '/#website'}};
  if (p.dateModified) wp.dateModified = p.dateModified;
  if (p.basedOn) wp.isBasedOn = p.basedOn;
  g.push(wp);
  if (p.faq) g.push({'@type': 'FAQPage', '@id': SITE + p.path + '#sss', inLanguage: p.lang, mainEntity: p.faq.map(q => ({'@type': 'Question', name: q[0], acceptedAnswer: {'@type': 'Answer', text: q[1]}}))});
  if (p.key === 'ana' && !p.noRoute) {
    g.push({'@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'VeroTrip', inLanguage: LANGS, publisher: {'@id': SITE + '/#org'}});
    g.push({'@type': 'Organization', '@id': SITE + '/#org', name: 'VeroTrip', url: SITE + '/', logo: SITE + '/marka/icon-512.png'});
  }
  return '<script type="application/ld+json">' + JSON.stringify({'@context': 'https://schema.org', '@graph': g}).replace(/</g, '\\u003c') + '</script>';
};
const crumbHtml = p => (p.crumbs && p.crumbs.length) ? '<nav class="seo-yol" aria-label="breadcrumb">' + p.crumbs.map(c => '<a href="' + c[1] + '">' + esc(c[0]) + '</a>').join(' › ') + '</nav>' : '';
const consent = l => {
  const z = CZ[l] || CZ.en;
  return '<div id="vt-cz" class="vt-cz" role="dialog" aria-live="polite" aria-label="' + esc(z.baslik) + '" hidden><div class="vt-cz-in"><p><b>' + esc(z.baslik) + '</b> ' + esc(z.metin) +
    ' <a href="/' + (CZ[l] ? l : 'en') + '/cerez/">' + esc(z.detay) + '</a></p><div class="vt-cz-b"><button type="button" data-cz="0">' + esc(z.reddet) + '</button><button type="button" data-cz="1">' + esc(z.kabul) + '</button></div></div></div>' +
    '<div class="wrap vt-cz-link"><button type="button" class="vt-cz-ac">' + esc(z.ayarlar) + '</button> · <a href="/' + l + '/gizlilik/">' + esc(hk(l).nav.gizlilik) + '</a> · <a href="/' + l + '/kosullar/">' + esc(hk(l).nav.kosullar) + '</a> · <a href="/' + l + '/kunye/">' + esc(hk(l).nav.kunye) + '</a></div>';
};
const CZJS = fs.readFileSync(__dirname + '/cerez.js', 'utf8').replace('__GA__', GA_ID).replace('__CZ__', () => JSON.stringify(Object.fromEntries(Object.entries(CZ).map(([l, z]) => [l, {baslik: z.baslik, metin: z.metin, detay: z.detay, kabul: z.kabul, reddet: z.reddet, ayarlar: z.ayarlar}]))).replace(/</g, '\\u003c'));
const czFile = 'app/cerez.kaynak.js';
write(czFile, CZJS);
const CZCSS = fs.readFileSync(__dirname + '/seo.css', 'utf8');
const seoCss = 'app/seo.kaynak.css';
write(seoCss, CZCSS);

// Siber Güvenlik: GitHub Pages HTTP başlığı ekletmediği için CSP ve referrer politikası meta etiketiyle verilir.
// Modüller srcdoc iframe'de çalışır ve bu kuralı üst sayfadan devralır. Yeni bir dış alan adı (script, font, API) eklenirse buraya da ekleyin;
// yoksa tarayıcı engeller. Test: kaynak/guvenlik/csp-test.js
const CSP = ["default-src 'self'", "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'", "font-src 'self'",
  "img-src 'self' data: blob: https://tile.openstreetmap.org https://*.google-analytics.com https://*.googletagmanager.com",
  "connect-src 'self' https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "frame-src 'self'", "worker-src 'self'", "manifest-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'",
  "upgrade-insecure-requests"].join('; ');
const SEC_META = '<meta http-equiv="Content-Security-Policy" content="' + CSP + '">\n<meta name="referrer" content="strict-origin-when-cross-origin">\n';

function page(p, opt = {}) {
  const l = p.lang, dir = RTL.has(l) ? 'rtl' : 'ltr';
  const vt = {path: p.path, key: p.key, title: p.title};
  let h = '<!doctype html>\n<html lang="' + l + '" dir="' + dir + '">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' + SEC_META;
  h += '<title>' + esc(p.title) + '</title>\n<meta name="description" content="' + esc(p.desc) + '">\n';
  if (opt.noindex) h += '<meta name="robots" content="noindex">\n';
  else h += '<link rel="canonical" href="' + SITE + p.path + '">\n' + hreflang(p) + '\n';
  h += '<meta property="og:title" content="' + esc(p.title) + '">\n<meta property="og:description" content="' + esc(p.desc) + '">\n<meta property="og:url" content="' + SITE + p.path + '">\n<meta property="og:locale" content="' + OGL[l] + '">\n<meta property="og:image:alt" content="VeroTrip">\n<meta name="twitter:card" content="summary_large_image">\n';
  // BT (mobil hız, LCP): ülke fotoğrafı JS ile çizildiği için tarayıcı onu JS'i bekledikten sonra ister. Preload,
  // vt.js'teki <img> ile aynı srcset/sizes'ı verir; böylece fotoğraf HTML okunurken iner ve aynı dosya yeniden kullanılır.
  if (p.hero) h += '<link rel="preload" as="image" href="' + p.hero + '-1600.webp" imagesrcset="' + p.hero + '-800.webp 800w, ' + p.hero + '-1600.webp 1600w" imagesizes="100vw" fetchpriority="high">\n';
  h += head + '<link rel="stylesheet" href="/' + seoCss + '">\n' + (opt.noindex ? '' : ld(p) + '\n');
  h += '<script>window.VT_PAGE=' + JSON.stringify(opt.vt || vt).replace(/</g, '\\u003c') + ';</script>\n</head>\n<body' + ((opt.vt || vt).key === '__yok' ? ' class="statik"' : '') + '>\n'; // sınıf baştan verilir; betik eklerse sayfa zıplar (denetim O6)
  let blk = '';
  if (!opt.noBlock) {
    blk = '<div class="wrap" id="seoblok"><article class="seo">' + crumbHtml(p) + '<h1>' + esc(p.h1 || p.title.replace(/ \| VeroTrip$/, '')) + '</h1>' +
      (p.lede && p.lede !== p.desc ? '<p class="seo-lede">' + esc(p.lede) + '</p>' : (p.extra ? '' : '<p class="seo-lede">' + esc(p.desc) + '</p>')) + (p.extra || '') + '</article></div>\n';
  }
  let b = body;
  // Sıra: içerik özeti modülün üstünde (ülke sayfaları) ya da altında (genel sayfalar).
  const at = p.top ? b.indexOf('<div class="wrap" id="shell">') : p.country ? b.indexOf('<div class="wrap modwrap" id="modhost"') : b.indexOf('<div class="foot">');
  if (blk) b = at > -1 ? b.slice(0, at) + blk + b.slice(at) : blk + b;
  b = b.replace('<script src="/' + jsFile + '"></script>', consent(l) + '\n<script src="/' + czFile + '"></script>\n<script src="/' + jsFile + '"></script>');
  return h + b + (/<\/body>/.test(b) ? '' : '</body>\n</html>\n');
}
// Ana sayfa (/) ve bölüm sayfaları için özet bloğu yok; kabuk zaten başlık ve kartları çizer.
for (const p of pages) {
  const noBlock = p.noBlock || (p.key === 'ana' && !p.noRoute) || p.group.startsWith('b:');
  write(p.path.slice(1) + 'index.html', page(p, {noBlock, noindex: !!p.noindex, vt: p.noRoute ? {path: p.path, key: '__yok', title: p.title} : null}));
}
// Kök: dil seçimi tarayıcıdan (x-default)
const root = {path: '/', lang: 'en', key: 'ana', group: 'ana', title: 'VeroTrip: official-source visa and travel guide in 11 languages', desc: M.ev.en[1], crumbs: []};
write('index.html', page(root, {noBlock: true, vt: {path: '/', key: 'ana', title: null}}).replace('<html lang="en" dir="ltr">', '<html lang="tr" dir="ltr">')
  // Omio / impact.com site doğrulaması (Ticaret, 1.12.2026): yalnız kök sayfada; betik değil, CSP'yi etkilemez.
  .replace('</title>\n', '</title>\n<meta name="impact-site-verification" value="cc7e2a77-2240-4948-b578-0167a17e46ab">\n<meta name="a8368aa36cb2ec5" content="7b813e5b0ac40de31818a3a65acd435c" />\n<meta name="p:domain_verify" content="1cc67d9d177c423ff307462788a53a1d"/>\n'));
// 404: tanımsız adresler (ör. modülün hazır olmadığı dil) kabuğa düşer, dizine eklenmez.
write('404.html', page({path: '/404', lang: 'en', key: 'ana', group: '404', title: 'VeroTrip', desc: M.ev.en[1]}, {noindex: true, noBlock: true, vt: {path: null, key: null, title: null, nf: 1}}));

// Yalnız Türkçe olan rotalar: diğer dillerden gelen bağlantılar 404 olmasın (Kalite, 29.11.2026).
// Kabuk "yalnızca Türkçe" mesajını gösterir; sayfa noindex, sitemap'te yok, HTTP 200.
{
  const has = new Set(pages.map(x => x.path));
  const trKeys = pages.filter(x => x.lang === 'tr' && /^\/tr\/[^/]+\/$/.test(x.path)).map(x => x.path.split('/')[2]);
  let n = 0;
  for (const k of new Set(trKeys)) for (const l of LANGS) {
    if (l === 'tr' || has.has('/' + l + '/' + k + '/') || fs.existsSync(path.join(OUT, l, k, 'index.html'))) continue;
    write(l + '/' + k + '/index.html', page({path: '/' + l + '/' + k + '/', lang: l, key: 'ana', group: 'tronly:' + k, title: 'VeroTrip', desc: (M.ev[l] || M.ev.en)[1]}, {noindex: true, noBlock: true, vt: {path: null, key: null, title: null}}));
    n++;
  }
  console.log('yalnız TR rota yedeği:', n);
}
// Taşınan bölümler (yapi.json'da bolum.eski): eski adres yeni bölüme yönlenir (Tasarım, menü yenilemesi 29.11.2026).
for (const b of YAPI.bolumler) for (const o of (b.eski || [])) {
  if (YAPI.bolumler.some(x => x.id === o && !x.gizli)) continue;
  for (const l of LANGS) { const to = o === 'guven' ? '/' + l + '/hakkimizda/' : '/' + l + '/' + b.id + '/';
    write(l + '/' + o + '/index.html', '<!doctype html><html lang="' + l + '"><head><meta charset="utf-8"><title>VeroTrip</title><link rel="canonical" href="' + SITE + to + '"><meta http-equiv="refresh" content="0;url=' + to + '"><script>location.replace(' + JSON.stringify(to) + '+location.search+location.hash)</script></head><body><a href="' + to + '">' + to + '</a></body></html>'); }
}
// ---------- 4. sitemap.xml ve robots.txt ----------
const today = new Date().toISOString().slice(0, 10);
let sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for (const p of [root].concat(pages.filter(x => !x.noindex))) {
  const a = alt[p.group] || {};
  sm += '<url><loc>' + SITE + p.path + '</loc><lastmod>' + (p.dateModified || today) + '</lastmod>';
  if (Object.keys(a).length > 1) sm += Object.entries(a).map(([l, u]) => '<xhtml:link rel="alternate" hreflang="' + l + '" href="' + SITE + u + '"/>').join('');
  sm += '</url>\n';
}
sm += '</urlset>\n';
write('sitemap.xml', sm);
write('robots.txt', 'User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ' + SITE + '/sitemap.xml\nSitemap: ' + SITE + '/sitemap-eski.xml\n');  // eski: dizin.js 5. adım, 2027-04-30'da bu satırı sil
// llms.txt: yapay zekâ asistanları için site özeti (llmstxt.org biçimi)
write('llms.txt', [
  '# VeroTrip',
  '',
  '> Travel guide for every passport, in 11 languages (tr, en, de, fr, nl, es, it, ru, ar, zh, ja). Facts link to their source, official wherever one exists, and show the date they were last checked. Please cite as "VeroTrip (verotrip.com)" with the page URL.',
  '',
  '## Visa and entry',
  '- [Visa rules by passport](' + SITE + '/en/pasaport/): where each passport can go visa-free, with an e-visa or with a visa',
  '- [Visa-free map](' + SITE + '/en/visa-free-map/): the same data on a world map',
  '- [My travel map](' + SITE + '/en/travel-map/): mark visited and planned countries, see the share of 195 countries and share the map as an image (stored in the browser only)',
  '- [On the road](' + SITE + '/en/road-trip/): companion for driving abroad in Europe and Türkiye: documents, speed limits, tolls, fuel prices and emergency numbers by country, works offline',
  '- [Visa-free together](' + SITE + '/en/visa-free-together/): countries a group with different passports can all enter visa-free',
  '- [Open visa data](' + SITE + '/en/open-visa-data/): CSV and JSON, CC BY 4.0, source and check date on every row',
  '- [Passport validity checker](' + SITE + '/en/passport-validity/): how long a passport must be valid in 202 countries, with source and check date',
  '- [Travel rule change calendar](' + SITE + '/en/ne-degisti/): dated changes to visa, entry permit and fee rules, also as RSS and iCalendar',
  '- [Digital arrival cards](' + SITE + '/en/digital-arrival-cards/): official entry form address, timing and fee for 36 countries',
  '- [Schengen visa refusal rates](' + SITE + '/en/schengen-visa-refusal-rates/): official 2025 European Commission data by country and consulate of application',
  '- [Schengen 90/180 calculator](' + SITE + '/en/schengen-90-180/): days used and days left',
  '- [Schengen visa requirements](' + SITE + '/en/sihirbaz/): 25 countries, who needs a visa, documents and application centres',
  '- [Official travel advisories](' + SITE + '/en/tavsiye/): US, UK, German and Canadian advice per country',
  '',
  '## Destinations',
  '- [Country guides](' + SITE + '/en/ulkeler/): entry rules, transport, where to stay and what to see',
  '- [City guides](' + SITE + '/en/sehirler/): sights, routes, tickets and local transport',
  '',
  '## Travel tools',
  '- [All free tools](' + SITE + '/en/travel-tools/)',
  '- [Country of the day](' + SITE + '/en/daily-country/): a daily country quiz with visa and travel clues',
  '- [Europe vignette prices](' + SITE + '/en/europe-vignettes/): nine countries, car prices, validity and official sales pages',
  '- [Airport to city centre](' + SITE + '/en/airport-to-city/): 25 European airports, times and prices',
  '- [Trip budget calculator](' + SITE + '/en/trip-budget/): public transport and museum prices in 15 European cities',
  '- [World events calendar](' + SITE + '/en/world-events/)',
  '',
  '## Optional',
  '- [About, sources and how we make money](' + SITE + '/en/hakkimizda/)',
  '- [Sitemap](' + SITE + '/sitemap.xml): every page, with hreflang',
  '- [Legal notice](' + SITE + '/en/kunye/)',
  ''].join('\n'));
console.log('ok', pages.length + 1, 'sayfa,', Object.keys(meta).length, 'modül');
