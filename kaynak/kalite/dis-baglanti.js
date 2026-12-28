// Kalite: sitedeki dış bağlantıların taraması (haftalık, elle de başlatılır).
// Kullanım: node kaynak/kalite/dis-baglanti.js [kök=.]   Çıktı: dis-baglanti.json + dis-baglanti.md
// Sayfalar 11 dilde aynı bağlantıları taşıdığı için yalnız tr/ + app/m + veri/ + kaynak/**/*.json taranır.
// Sınıflar: kirik (404/410, alan adı yok, bağlantı reddi), engel (400/401/403/406/429/451: bot engeli olabilir, elle bakılır),
// yumusak404 (200 ama "bulunamadı" sayfası), yon-ana / yon-alan (ana sayfaya / başka alana yönlendi), sunucu (5xx), zaman (zaman aşımı), ok (2xx/3xx).
const fs = require('fs'), path = require('path');
const KOK = path.resolve(process.argv[2] || '.');
const KAPSAM = ['tr', 'app/m', 'veri', 'kaynak', 'gom'];
const ATLA = /(^|\/)(node_modules|\.git|foto|font|bayrak)(\/|$)|^kaynak\/test(\/|$)/; // kaynak/test: testlerin uydurma adresleri (25.12.2026)
// Kesme işareti adresin içinde olabilir (Commons: "File:Anse_Source_d'Argent.jpg"); adres tek tırnakla başlamışsa ilk tek tırnakta biter (25.12.2026)
const URL_RE = /https?:\/\/[^\s"<>\]\\`{}|^]+/g;
const YOKSAY = [/\*/, /^https:\/\/www\.googletagmanager\.com$/, // CSP'deki joker/yalnız alan adı girdileri bağlantı değil
  /^https?:\/\/(www\.)?verotrip\.(com|com\.tr|site|online)/, /^https?:\/\/(localhost|127\.0\.0\.1)/,
  /fonts\.(googleapis|gstatic)\.com/, /^https?:\/\/schema\.org/, /^https?:\/\/www\.w3\.org/, /\$/, /example\.(com|org)/];

function dosyalar(d, out = []) {
  if (!fs.existsSync(d)) return out;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name), r = path.relative(KOK, p);
    if (ATLA.test(r)) continue;
    if (e.isDirectory()) dosyalar(p, out);
    else if (/\.(html|json|js)$/.test(e.name)) out.push(p);
  }
  return out;
}
const kaynak = new Map(); // url -> Set(dosya)
for (const k of KAPSAM) for (const f of dosyalar(path.join(KOK, k))) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(URL_RE)) {
    let u = m[0], sonra = s.slice(m.index + u.length, m.index + u.length + 6);
    if (s[m.index - 1] === "'" && u.includes("'")) { const k = u.indexOf("'"); sonra = u.slice(k) + sonra; u = u.slice(0, k); }
    if (/^['"`]\s*\+|^\$\{/.test(sonra)) continue; // "https://…/repos/" + ad: adresin yalnız başı, bağlantı değil
    u = u.replace(/'+$/, '');
    if (/^https?:\/\/[^\/]*\.(example|invalid|test)(\/|$)/.test(u)) continue; // ayrılmış alan adları (RFC 2606)
    u = u.replace(/&amp;/g, '&').replace(/&quot;?.*$/, '').replace(/[\u3000-\u30ff\uff00-\uffef].*$/, '').replace(/[.,;:!?]+$/, '');
    while (u.endsWith(')') && (u.split('(').length < u.split(')').length)) u = u.slice(0, -1).replace(/[.,;:!?]+$/, '');
    if (YOKSAY.some(r => r.test(u))) continue;
    if (!kaynak.has(u)) kaynak.set(u, new Set());
    kaynak.get(u).add(path.relative(KOK, f));
  }
}
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36 VeroTrip-link-check';
// 22.12.2026: doğrudan GET. 200 dönen ama aslında "sayfa bulunamadı" gösteren (yumuşak 404) ve ana sayfaya ya da
// başka siteye yönlendirilen adresler de yakalanır; yalnız durum koduna bakmak bunları "ok" sayıyordu.
const YUMUSAK = /<title[^>]*>[^<]*(\b404\b|not found|page introuvable|nicht gefunden|no encontrad|non trovata|niet gevonden|sayfa bulunamad|nem található|nenalezen|nie znalezion|stranica nije|не найден)/i;
const yolu = u => { try { return new URL(u).pathname.replace(/\/(index\.\w+)?$/, ''); } catch { return ''; } };
// Bot kontrol sayfasına düşen adres kırık değildir; ziyaretçi asıl sayfayı görür.
const BOT = /perfdrive\.com|validate\.|captcha/i;
const alani = u => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return ''; } };
function yon(u, son) { // '' | 'ana' (derin adres ana sayfaya düştü) | 'alan' (başka alan adına gitti)
  if (!son || son === u || BOT.test(son)) return '';
  if (yolu(u).length > 3 && /^(\/[a-z]{2}([-_][a-z]{2})?)?$/i.test(yolu(son))) return 'ana';
  return alani(u) !== alani(son) ? 'alan' : '';
}
async function dene(u) {
  let sonHata = 'bilinmiyor';
  for (let k = 0; k < 2; k++) {
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 20000);
    try {
      const r = await fetch(u, { redirect: 'follow', signal: ac.signal, headers: { 'user-agent': UA, 'accept': '*/*' } });
      const o = { durum: r.status, son: r.url, yon: r.ok ? yon(u, r.url) : '' };
      if (r.ok && /html/.test(r.headers.get('content-type') || '')) { if (YUMUSAK.test((await r.text()).slice(0, 200000))) o.yumusak = true; }
      else ac.abort();
      clearTimeout(t); return o;
    } catch (e) { clearTimeout(t); sonHata = e.name === 'AbortError' ? 'zaman' : (e.cause && e.cause.code) || e.message; }
  }
  // GET düştüyse HEAD: bazı sunucular (ör. *.mfa.gov.tr) veri merkezine gövde vermiyor ama adresin yaşadığını söylüyor.
  try {
    const r = await fetch(u, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': UA, 'accept': '*/*' } });
    if (r.ok) return { durum: r.status, son: r.url, yon: yon(u, r.url) };
  } catch { /* GET hatası bildirilir */ }
  const o = { durum: 0, hata: sonHata };
  if (/CERT|TLS|UNABLE_TO_VERIFY|SELF_SIGNED/.test(sonHata)) o.tls = await tlsBak(u);
  return o;
}
// Sertifika hatasında zincir okunur (25.12.2026, 257 mfa.gov.tr adresi CERT_HAS_EXPIRED): yaprak sertifika mı dolmuş, yoksa sunucu
// süresi dolmuş bir ara sertifika mı gönderiyor? İkincisinde tarayıcılar çoğunlukla başka zincir kurup sayfayı açar.
const tlsOnbellek = new Map();
function tlsBak(u) {
  let h; try { h = new URL(u).hostname; } catch { return Promise.resolve(null); }
  if (!tlsOnbellek.has(h)) tlsOnbellek.set(h, new Promise(son => {
    const sk = require('tls').connect({ host: h, port: 443, servername: h, rejectUnauthorized: false, timeout: 15000 }, () => {
      const l = [], o = { yd: false, ad: false }; let c = sk.getPeerCertificate(true); const sim = Date.now();
      for (let k = 0; c && c.subject && k < 5; k++) { const bit = Date.parse(c.valid_to), dol = bit < sim; if (dol) o[k ? 'ad' : 'yd'] = true;
        l.push(`${k ? 'ara' : 'yaprak'} ${c.subject.CN || c.subject.O || '?'} ← ${c.issuer.CN || c.issuer.O || '?'} bitiş ${new Date(bit).toISOString().slice(0, 10)}${dol ? ' (DOLMUŞ)' : ''}`);
        if (c.issuerCertificate === c) break; c = c.issuerCertificate; }
      o.m = `${sk.authorizationError || 'hata yok'}: ${l.join('; ')}`; son(o); sk.destroy();
    });
    sk.on('error', e => son({ m: 'tls bağlantısı yok: ' + (e.code || e.message) })); sk.on('timeout', () => { sk.destroy(); son({ m: 'tls zaman aşımı' }); });
  }));
  return tlsOnbellek.get(h);
}
// Tarayıcıda elle doğrulandı (15.12.2026): sunucu 404/DNS hatası veriyor ama ziyaretçi sayfayı görüyor.
// kotor.travel tek sayfalık uygulama (doğrudan adreste 404 durum kodu, içerik geliyor); cd.mfa.gov.tr yalnız Türkiye'den çözülüyor.
const ELLE_OK = [/^https:\/\/kotor\.travel\/visitors-info$/, /^https:\/\/cd\.mfa\.gov\.tr\//];
const sinif0 = r => r.durum >= 200 && r.durum < 400 ? (r.yumusak ? 'yumusak404' : r.yon ? 'yon-' + r.yon : 'ok') : [404, 410].includes(r.durum) ? 'kirik'
  : [400, 401, 403, 406, 429, 451].includes(r.durum) ? 'engel' : r.durum >= 500 ? 'sunucu'
  : r.hata === 'zaman' ? 'zaman' : /UNABLE_TO_VERIFY_LEAF_SIGNATURE/.test(r.hata || '') ? 'sertifika' // ara sertifika eksik: Node açmaz, tarayıcılar çoğunlukla açar
  : /CERT_HAS_EXPIRED/.test(r.hata || '') && r.tls && r.tls.ad && !r.tls.yd ? 'sertifika' // yaprak geçerli, sunucu yalnız eski bir ara sertifika gönderiyor
  : /ENOTFOUND|ECONNREFUSED|EAI_AGAIN|CERT|ERR_TLS|UNABLE_TO_VERIFY/.test(r.hata || '') ? 'kirik' : 'zaman';
const sinif = (r, u) => { const k = sinif0(r); return k === 'kirik' && ELLE_OK.some(x => x.test(u)) ? 'elle-ok' : k; };

// Wikimedia Commons dosya sayfaları (fotoğraf künyeleri, ~1.500 adres) tek tek açılınca 429 veriyor; Commons API'sine 50'lik gruplarla sorulur.
const COMMONS = /^https:\/\/commons\.wikimedia\.org\/wiki\/(File:[^?#]+)$/;
async function commons(urls) { // → Map(url → sonuç)
  const out = new Map(), ad = u => { try { return decodeURIComponent(u.match(COMMONS)[1]).replace(/_/g, ' '); } catch { return ''; } };
  for (let k = 0; k < urls.length; k += 50) {
    const grup = urls.slice(k, k + 50); let q = null;
    for (let d = 0; d < 4 && !q; d++) {
      if (k || d) await new Promise(r => setTimeout(r, d ? 15000 * d : 1500));
      try {
        const r = await fetch('https://commons.wikimedia.org/w/api.php', { method: 'POST', signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'VeroTrip-link-check/1.0' },
          body: new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', titles: grup.map(ad).join('|') }) });
        if (r.ok) q = (await r.json()).query || null;
      } catch { /* yeniden denenir */ }
    }
    const duz = new Map(((q && q.normalized) || []).map(n => [n.from, n.to])), yok = new Map(((q && q.pages) || []).map(p => [p.title, !!(p.missing || p.invalid)]));
    for (const u of grup) { const y = yok.get(duz.get(ad(u)) || ad(u)); out.set(u, y === undefined ? { durum: 0, hata: 'zaman' } : { durum: y ? 404 : 200, son: u, yon: '' }); }
  }
  return out;
}

// Parçalı tarama (15.12.2026): PARCALAR=n PARCA=k ile yalnız k. parçadaki alan adları taranır
// (aynı alan adı hep aynı parçada kalır, alan başına sınır korunur). Kırık/sunucu/zaman satırları
// günlüğe de yazılır; yapıt indirilemese de sonuç Actions günlüğünden okunur.
const PARCALAR = +process.env.PARCALAR || 1, PARCA = +process.env.PARCA || 0;
const parcaOf = u => { let h = ''; try { h = new URL(u).host; } catch {} let x = 0; for (const c of h) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x % PARCALAR; };
(async () => {
  const SUZ = process.env.SUZ ? new RegExp(process.env.SUZ) : null; // elle başlatırken yalnız bir grup adres
  const urls = [...kaynak.keys()].sort().filter(u => parcaOf(u) === PARCA && (!SUZ || SUZ.test(u))); const sonuc = []; let i = 0;
  const cm = await commons(urls.filter(u => COMMONS.test(u)));
  // Aynı alan adına aynı anda en çok 2 istek; toplam 8 eşzamanlı.
  const alanda = new Map();
  async function isci() {
    while (i < urls.length) {
      const u = urls[i++]; let h;
      if (cm.has(u)) { const r = cm.get(u); sonuc.push({ url: u, ...r, sinif: sinif(r, u), dosya: [...kaynak.get(u)].slice(0, 5) }); continue; }
      try { h = new URL(u).host; } catch { sonuc.push({ url: u, durum: 0, hata: 'gecersiz', sinif: 'kirik' }); continue; }
      while ((alanda.get(h) || 0) >= 2) await new Promise(r => setTimeout(r, 200));
      alanda.set(h, (alanda.get(h) || 0) + 1);
      const r = await dene(u); alanda.set(h, alanda.get(h) - 1);
      sonuc.push({ url: u, ...r, sinif: sinif(r, u), dosya: [...kaynak.get(u)].slice(0, 5) });
    }
  }
  await Promise.all(Array.from({ length: 8 }, isci));
  sonuc.sort((a, b) => a.sinif.localeCompare(b.sinif) || a.url.localeCompare(b.url));
  const say = {}; for (const r of sonuc) say[r.sinif] = (say[r.sinif] || 0) + 1;
  fs.writeFileSync('dis-baglanti.json', JSON.stringify({ tarih: new Date().toISOString(), toplam: sonuc.length, say, sonuc }, null, 1));
  const satir = r => `| ${r.sinif} | ${r.durum || r.hata}${r.tls ? ' — ' + r.tls.m : ''} | ${r.url}${r.yon ? ' → ' + r.son : ''} | ${(r.dosya || []).join(', ')} |`;
  const md = [`# Dış bağlantı taraması (${new Date().toISOString().slice(0, 16)}Z)`, '',
    `Toplam ${sonuc.length} farklı URL. ` + Object.entries(say).map(([k, v]) => `${k}: ${v}`).join(', '), '',
    'kirik = sahibine 48 saat; yumusak404/yon-*/engel/zaman/sunucu/sertifika = Kalite tarayıcıyla elle bakar; elle-ok = tarayıcıda doğrulandı.', '',
    '| sınıf | durum | URL | dosya |', '|---|---|---|---|', ...sonuc.filter(r => r.sinif !== 'ok').map(satir)].join('\n');
  fs.writeFileSync('dis-baglanti.md', md);
  console.log(md.split('\n').slice(0, 4).join('\n'));
  for (const r of sonuc) if (r.sinif !== 'ok') console.log('SONUC ' + satir(r));
})();
