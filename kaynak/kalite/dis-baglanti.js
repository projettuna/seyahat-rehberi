// Kalite: sitedeki dış bağlantıların taraması (haftalık, elle de başlatılır).
// Kullanım: node kaynak/kalite/dis-baglanti.js [kök=.]   Çıktı: dis-baglanti.json + dis-baglanti.md
// Sayfalar 11 dilde aynı bağlantıları taşıdığı için yalnız tr/ + app/m + veri/ + kaynak/**/*.json taranır.
// Sınıflar: kirik (404/410, alan adı yok, bağlantı reddi), engel (401/403/429/451: bot engeli olabilir, elle bakılır),
// sunucu (5xx), zaman (zaman aşımı), ok (2xx/3xx).
const fs = require('fs'), path = require('path');
const KOK = path.resolve(process.argv[2] || '.');
const KAPSAM = ['tr', 'app/m', 'veri', 'kaynak', 'gom'];
const ATLA = /(^|\/)(node_modules|\.git|foto|font|bayrak)(\/|$)/;
const URL_RE = /https?:\/\/[^\s"'<>\]\\`{}|^]+/g;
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
  for (let u of s.match(URL_RE) || []) {
    u = u.replace(/&amp;/g, '&').replace(/&quot;?.*$/, '').replace(/[\u3000-\u30ff\uff00-\uffef].*$/, '').replace(/[.,;:!?]+$/, '');
    while (u.endsWith(')') && (u.split('(').length < u.split(')').length)) u = u.slice(0, -1).replace(/[.,;:!?]+$/, '');
    if (YOKSAY.some(r => r.test(u))) continue;
    if (!kaynak.has(u)) kaynak.set(u, new Set());
    kaynak.get(u).add(path.relative(KOK, f));
  }
}
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36 VeroTrip-link-check';
async function dene(u) {
  for (const method of ['HEAD', 'GET']) {
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 20000);
    try {
      const r = await fetch(u, { method, redirect: 'follow', signal: ac.signal, headers: { 'user-agent': UA, 'accept': '*/*' } });
      clearTimeout(t);
      if (method === 'HEAD' && [403, 404, 405, 429, 501].includes(r.status)) continue; // HEAD'i sevmeyen sunucular
      return { durum: r.status, son: r.url };
    } catch (e) {
      clearTimeout(t);
      if (method === 'HEAD') continue;
      return { durum: 0, hata: e.name === 'AbortError' ? 'zaman' : (e.cause && e.cause.code) || e.message };
    }
  }
  return { durum: 0, hata: 'bilinmiyor' };
}
// Tarayıcıda elle doğrulandı (15.12.2026): sunucu 404/DNS hatası veriyor ama ziyaretçi sayfayı görüyor.
// kotor.travel tek sayfalık uygulama (doğrudan adreste 404 durum kodu, içerik geliyor); cd.mfa.gov.tr yalnız Türkiye'den çözülüyor.
const ELLE_OK = [/^https:\/\/kotor\.travel\/visitors-info$/, /^https:\/\/cd\.mfa\.gov\.tr\//];
const sinif0 = r => r.durum >= 200 && r.durum < 400 ? 'ok' : [404, 410].includes(r.durum) ? 'kirik'
  : [401, 403, 429, 451].includes(r.durum) ? 'engel' : r.durum >= 500 ? 'sunucu'
  : r.hata === 'zaman' ? 'zaman' : /UNABLE_TO_VERIFY_LEAF_SIGNATURE/.test(r.hata || '') ? 'sertifika' // ara sertifika eksik: Node açmaz, tarayıcılar çoğunlukla açar
  : /ENOTFOUND|ECONNREFUSED|EAI_AGAIN|CERT|ERR_TLS|UNABLE_TO_VERIFY/.test(r.hata || '') ? 'kirik' : 'zaman';
const sinif = (r, u) => { const k = sinif0(r); return k === 'kirik' && ELLE_OK.some(x => x.test(u)) ? 'elle-ok' : k; };

// Parçalı tarama (15.12.2026): PARCALAR=n PARCA=k ile yalnız k. parçadaki alan adları taranır
// (aynı alan adı hep aynı parçada kalır, alan başına sınır korunur). Kırık/sunucu/zaman satırları
// günlüğe de yazılır; yapıt indirilemese de sonuç Actions günlüğünden okunur.
const PARCALAR = +process.env.PARCALAR || 1, PARCA = +process.env.PARCA || 0;
const parcaOf = u => { let h = ''; try { h = new URL(u).host; } catch {} let x = 0; for (const c of h) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x % PARCALAR; };
(async () => {
  const urls = [...kaynak.keys()].sort().filter(u => parcaOf(u) === PARCA); const sonuc = []; let i = 0;
  // Aynı alan adına aynı anda en çok 2 istek; toplam 8 eşzamanlı.
  const alanda = new Map();
  async function isci() {
    while (i < urls.length) {
      const u = urls[i++]; let h; try { h = new URL(u).host; } catch { sonuc.push({ url: u, durum: 0, hata: 'gecersiz', sinif: 'kirik' }); continue; }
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
  const satir = r => `| ${r.sinif} | ${r.durum || r.hata} | ${r.url} | ${(r.dosya || []).join(', ')} |`;
  const md = [`# Dış bağlantı taraması (${new Date().toISOString().slice(0, 16)}Z)`, '',
    `Toplam ${sonuc.length} farklı URL. ` + Object.entries(say).map(([k, v]) => `${k}: ${v}`).join(', '), '',
    'kirik = sahibine 48 saat; engel/zaman/sunucu/sertifika = Kalite tarayıcıyla elle bakar; elle-ok = tarayıcıda doğrulandı.', '',
    '| sınıf | durum | URL | dosya |', '|---|---|---|---|', ...sonuc.filter(r => r.sinif !== 'ok').map(satir)].join('\n');
  fs.writeFileSync('dis-baglanti.md', md);
  console.log(md.split('\n').slice(0, 4).join('\n'));
  for (const r of sonuc) if (['kirik', 'sunucu', 'zaman', 'sertifika'].includes(r.sinif)) console.log('SONUC ' + satir(r));
})();
