// Cep rehberi PDF'lerini GitHub sürüm dosyalarında tutar (22.12.2026): 11 dilin PDF'i Pages'in 1 GB paket sınırına sığmıyor, sürüm dosyaları ücretsiz ve sınırın dışında.
// Her dilin bir sürümü var: etiket cep-<dil>, dosya VeroTrip-<iso>[-<şehir>][-tc]-<dil>.pdf (vt.js pdfUrl aynı adı kurar). ozet.json: {ozet: {dosya: içerik özeti}, kalan: n}.
//   node kaynak/rehber/pdf-yukle.js plan                 → iş akışı matrisi için JSON dil listesi
//   node kaynak/rehber/pdf-yukle.js eski <dil> <dosya>   sürümde gerçekten duran dosyaların özetleri, en eski yüklenen önce (pdf-uret.js ESKI)
//   node kaynak/rehber/pdf-yukle.js hak                  yüklemeye yetecek istek hakkı yoksa yenilenmesini bekler
//   node kaynak/rehber/pdf-yukle.js yukle <dil> <klasör> klasördeki PDF'leri yükler; aynı adlı dosya ancak yenisi yüklendikten sonra silinir, bağlantı boşta kalmaz
//   node kaynak/rehber/pdf-yukle.js dizin [dosya]        yayın adımı: hangi ülke ve şehrin dosyası hangi dilde yüklü → veri/ulke-rehber/pdf.json (biçimi pdf-hazir.js'te); düğme yalnız bunlara bağlanır
//   node kaynak/rehber/pdf-yukle.js yenile               canlı listede olmayan yeni dosya varsa "evet" (iş akışı Yayin'i yeniden başlatır), yoksa ve dosya kaldıysa "devam <diller>" (iş akışı kendini sürdürür)
//   node kaynak/rehber/pdf-yukle.js saatlik              koşu yokken işi kalan ya da eksik dosyası olan dil varsa "devam <diller>"
'use strict';
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process'), {sehir, hazir, dizin} = require('./pdf-hazir.js');
const DIL = ['tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja'], REPO = process.env.GITHUB_REPOSITORY || 'projettuna/seyahat-rehberi';
const bekle = ms => new Promise(r => setTimeout(r, ms));
class Sinir extends Error {}
// GitHub istek sınırı depodaki bütün iş akışlarına ortaktır (23.12: yüklemeler sınırı bitirdi, site yayını düştü). Yükleme bu payı bırakıp durur, kalanı sonraki koşu sürdürür.
const PAY = 400; let hak = Infinity;
const hakAz = async () => { const {remaining, limit} = (await api('https://api.github.com/rate_limit')).resources.core; if (remaining < limit * .3) { console.error(`İstek hakkı az (${remaining}/${limit}), saatlik koşu sürdürür`); return true; } return false; };
// GitHub isteği; saatlik/dakikalık sınıra takılırsa kısa süre bekleyip yeniden dener, uzun sürecekse Sinir atar (kalan dosyalar sonraki koşuya kalır).
const api = async (yol, o = {}) => {
  for (let k = 0; ; k++) {
    let y; try { y = await fetch(yol.startsWith('https') ? yol : 'https://api.github.com/repos/' + REPO + yol, {...o, headers: {authorization: 'Bearer ' + process.env.GH_TOKEN, accept: 'application/vnd.github+json', 'user-agent': 'pdf-yukle', ...(o.headers || {})}}); }
    catch (e) { if (k < 4) { await bekle(3000 * (k + 1)); continue; } throw e; }
    if (y.headers.get('x-ratelimit-resource') === 'core') hak = +y.headers.get('x-ratelimit-remaining');
    if (y.ok) return y.status === 204 ? null : y.json();
    if (y.status === 404 && o.yok) return null;
    const m = await y.text();
    if (y.status === 429 || (y.status === 403 && /rate limit|abuse/i.test(m))) { const sn = +y.headers.get('retry-after') || 60; if (k < 3 && sn <= 120 && y.headers.get('x-ratelimit-remaining') !== '0') { await bekle(sn * 1000); continue; } throw new Sinir('GitHub istek sınırı: ' + m.slice(0, 160)); }
    if (y.status >= 500 && k < 4) { await bekle(4000 * (k + 1)); continue; }
    throw new Error(y.status + ' ' + yol + ': ' + m.slice(0, 200));
  }
};
const surum = l => api('/releases/tags/cep-' + l, {yok: true});
const dosyalar = async s => { const a = []; for (let i = 1; ; i++) { const x = await api(`/releases/${s.id}/assets?per_page=100&page=${i}`); a.push(...x); if (x.length < 100) return a.filter(d => d.state === 'uploaded'); } };
const ozetOku = async a => { const d = a.find(x => x.name === 'ozet.json'); return d ? api(d.url, {headers: {accept: 'application/octet-stream'}}) : {ozet: {}, kalan: 0}; };
const beklenen = l => execFileSync('node', ['kaynak/rehber/pdf-uret.js'], {env: {...process.env, LISTE: '2', DIL: l, SURUMLU: '1'}, encoding: 'utf8'}).split('\n').filter(Boolean).map(x => x.split(' '));
const koy = async (s, ad, veri, tur, eski) => {
  const gec = eski ? 'gecici-' + ad : ad, u = `https://uploads.github.com/repos/${REPO}/releases/${s.id}/assets?name=${encodeURIComponent(gec)}`;
  const y = await api(u, {method: 'POST', body: veri, headers: {'content-type': tur}});
  if (eski) { await api('/releases/assets/' + eski.id, {method: 'DELETE', yok: true}); await api('/releases/assets/' + y.id, {method: 'PATCH', body: JSON.stringify({name: ad})}); }
  return y.id;
};
// Yüklü dosyalar API'den değil ozet.json'un kendisinden okunur: indirme istek sınırına girmez, yayın sınır dolduğunda da çalışır.
// ozet.json yenilenirken kısa süre bulunmayabilir, yeniden denenir. Okunamayan dilde canlıdaki liste geçerli kalır.
const canliListe = () => fetch('https://verotrip.com/veri/ulke-rehber/pdf.json', {cache: 'no-store'}).then(r => r.ok ? r.json() : {}).catch(() => ({}));
const tamamlar = async () => { const o = {}, eksik = {}; let y;
  for (const l of DIL) { let z; for (let k = 0; k < 4 && !z; k++) { if (k) await bekle(5000 * k); z = await fetch(`https://github.com/${REPO}/releases/download/cep-${l}/ozet.json`).then(r => r.ok ? r.json() : null).catch(() => null); }
    if (!z) { console.error('::warning::' + l + ': ozet.json okunamadı, canlıdaki liste kullanılıyor'); y = y || await canliListe(); o[l] = y[l] || []; if ((y.eksik || {})[l]) eksik[l] = y.eksik[l]; continue; }
    const d = dizin(beklenen(l), new Set(Object.keys(z.ozet)), l); o[l] = d.tam; if (Object.keys(d.eksik).length) eksik[l] = d.eksik; }
  return {...o, eksik}; };
// Önceki koşudan işi kalan ya da sürümünde dosyası eksik diller. Üretilemeyen birkaç bozuk dosya (en çok 5) koşuyu sonsuza kadar sürdürmesin diye sayılmaz.
const bekleyenDiller = async () => { const k = []; let yeni = false;
  for (const x of DIL.filter(dolu)) { const s = await surum(x), a = s ? await dosyalar(s) : [], v = new Set(a.map(d => d.name));
    if (!((await ozetOku(a)).kalan > 0) && beklenen(x).filter(([, d]) => !v.has(d)).length <= 5) continue;
    k.push(x); if (a.some(d => /\.pdf$/.test(d.name) && Date.now() - Date.parse(d.created_at) < 36e5)) yeni = true; }
  return {k, yeni}; };
const kosular = async (durum, olay) => (await api('/actions/workflows/pdf-dil.yml/runs?per_page=30')).workflow_runs.some(r => String(r.id) !== process.env.GITHUB_RUN_ID && durum.includes(r.status) && (!olay || olay.includes(r.event)));
const dolu = l => beklenen(l).length > 0;

(async () => {
  const [, , is, l, yer] = process.argv;
  if (is === 'plan') {
    const d = (process.env.DILLER ? process.env.DILLER.split(',') : DIL).filter(x => DIL.includes(x) && dolu(x));
    console.log(JSON.stringify(d));
  } else if (is === 'eski') {
    const s = await surum(l), a = s ? await dosyalar(s) : [], o = (await ozetOku(a)).ozet, e = {};
    a.filter(d => o[d.name]).sort((x, y) => x.created_at < y.created_at ? -1 : 1).forEach(d => e[d.name] = o[d.name]); fs.writeFileSync(yer, JSON.stringify(e)); console.log(l + ': sürümde ' + Object.keys(e).length + ' güncel kayıtlı PDF');
  } else if (is === 'hak') {
    // 200 PDF ~650 istek ister. Hak yoksa üretime başlamadan yenilenmesi beklenir (23.12: hak bitince üretilen yüzlerce PDF yüklenemeden atıldı, saatlik koşu da saatlerce gelmedi).
    for (let k = 0; k < 4; k++) { const {remaining, limit, reset} = (await api('https://api.github.com/rate_limit')).resources.core; if (remaining > PAY + 300) { console.log(`İstek hakkı ${remaining}/${limit}`); return; }
      const dk = Math.min(62, Math.max(1, Math.ceil((reset * 1000 - Date.now()) / 6e4) + 1)); console.log(`İstek hakkı ${remaining}/${limit}, ${dk} dk bekleniyor`); await bekle(dk * 6e4); }
  } else if (is === 'yukle') {
    const s = await surum(l) || await api('/releases', {method: 'POST', body: JSON.stringify({tag_name: 'cep-' + l, target_commitish: 'main', name: 'Cep rehberleri (' + l + ')', body: 'VeroTrip cep rehberi PDF dosyaları. Otomatik yüklenir; elle silmeyin, verotrip.com indirme düğmeleri bu dosyalara bağlıdır.', make_latest: 'false'})});
    const a = await dosyalar(s), v = new Map(a.map(d => [d.name, d])), y = JSON.parse(fs.readFileSync(path.join(yer, 'ozet.json'), 'utf8')), son = (await ozetOku(a)).ozet;
    // Önceki koşu yarıda kesildiyse: aslı silinmiş geçici dosyaya asıl adı verilir, aslı duran silinir.
    for (const d of a.filter(d => d.name.startsWith('gecici-'))) { const ad = d.name.slice(7); if (v.has(ad)) await api('/releases/assets/' + d.id, {method: 'DELETE', yok: true}); else { await api('/releases/assets/' + d.id, {method: 'PATCH', body: JSON.stringify({name: ad})}); v.set(ad, d); } }
    let n = 0, dur = '', is2 = Object.keys(y.ozet); const kaydet = async () => v.set('ozet.json', {id: await koy(s, 'ozet.json', JSON.stringify({ozet: son, kalan: y.kalan + is2.length - n}), 'application/json', v.get('ozet.json'))});
    try { for (const ad of is2) { if (n % 25 === 0) await kaydet(); // sınıra takılınca özet de yazılamaz: ilerleme arada kaydedilir
       if (hak < PAY) throw new Sinir('istek payı korunuyor, kalan hak ' + hak);
       delete son[ad]; await koy(s, ad, fs.readFileSync(path.join(yer, ad)), 'application/pdf', v.get(ad)); son[ad] = y.ozet[ad]; n++; } }
    catch (e) { if (!(e instanceof Sinir)) { dur = e.message; process.exitCode = 1; } else dur = e.message; }
    if (n || y.kalan || !v.has('ozet.json')) try { await kaydet(); } catch (e) { console.log('::warning::özet kaydedilemedi: ' + e.message); }
    console.log(`${l}: ${n} PDF yüklendi, sonraki koşuya kalan ${y.kalan + is2.length - n}` + (dur ? ' (' + dur + ')' : ''));
  } else if (is === 'dizin') {
    const o = await tamamlar(); fs.writeFileSync(l || 'veri/ulke-rehber/pdf.json', JSON.stringify(o) + '\n'); console.log('Cep rehberi hazır ülke: ' + DIL.map(x => x + ' ' + o[x].length + (o.eksik[x] ? ' (+' + Object.keys(o.eksik[x]).length + ' eksikli)' : '')).join(', '));
  } else if (is === 'yenile') {
    // Önce ziyaretçi: canlıdaki listede olmayan yeni dosya varsa site yeniden yayınlanır; yayın bitince tam koşu kalan işi zaten sürdürür (23.12: 77 şehir 8 dilde yüklüyken kalan yenilemeleri bekledi).
    const o = await tamamlar(), y = await canliListe();
    if (DIL.some(x => beklenen(x).some(([i, d]) => { const c = sehir(i, d, x); return hazir(o, x, i, c) && !hazir(y, x, i, c); }))) { console.log('evet'); return; }
    // Kalan ya da eksik dosya varsa iş akışı o dillerle kendini yeniden başlatır. Son bir saatte hiç PDF yüklenmediyse (istek sınırı, bozuk dosya) durur; o zaman saatlik koşu dener.
    // Sırada koşu varsa yenisi başlatılmaz: GitHub grupta tek bekleyen tutar, yeni koşu yayın sonrası tam koşuyu iptal ettirir (23.12: 9 dilin PDF'leri bu yüzden üretilmedi).
    const {k, yeni} = await bekleyenDiller();
    if (k.length) { const b = await kosular(['pending', 'queued', 'waiting', 'requested']); if (b) console.error('Sırada koşu var, o sürdürür'); console.log(yeni && !b ? 'devam ' + k.join(',') : 'hayir'); return; }
    console.log('hayir');
  } else if (is === 'saatlik') {
    if (await kosular(['pending', 'queued', 'waiting', 'requested', 'in_progress'], ['workflow_run', 'workflow_dispatch'])) { console.log('hayir'); return; }
    if (await hakAz()) { console.log('hayir'); return; }
    const {k} = await bekleyenDiller(); console.log(k.length ? 'devam ' + k.join(',') : 'hayir');
  } else { console.error('Kullanım için dosyanın başına bakın'); process.exit(2); }
})().catch(e => { console.error('::error::' + e.message); process.exit(1); });
