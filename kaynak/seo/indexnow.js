// IndexNow (22.12.2026): her yayından sonra yalnız içeriği değişen, eklenen ya da dizinden çıkan sayfaları Bing, Yandex, Naver,
// Seznam ve Yep'e bildirir (indexnow.org; tek istek hepsine ulaşır). Google IndexNow kullanmaz, o site haritasını okur.
// Anahtar kök dizindeki <ANAHTAR>.txt dosyasıdır; gizli değildir, alan adının bizde olduğunu gösterir. Silinirse bildirimler 403 alır.
//   node kaynak/seo/indexnow.js hazirla <kök> <liste.json>  : dizin.js'ten SONRA. Her sayfanın metin özetini <kök>/sayfa-ozet.json'a yazar,
//                                                      canlıdaki önceki sayfa-ozet.json ile karşılaştırır, farkı listeye yazar (ilk sefer: hepsi).
//   node kaynak/seo/indexnow.js gonder <liste.json>    : yayın canlıya çıktıktan sonra.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const HOST = 'verotrip.com', SITE = 'https://' + HOST, ANAHTAR = 'fed522e6b736af820b393b64b6baa3b8', OZET = 'sayfa-ozet.json';
const [is, a, b] = process.argv.slice(2);

const ozet = h => {
  const al = re => (h.match(re) || [, ''])[1];
  const govde = (h.match(/<body[\s\S]*?(?=<footer|<div class="foot">|<\/body>)/) || [''])[0]
    .replace(/<(script|style|svg|nav)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return crypto.createHash('sha256').update(al(/<title>([^<]*)/) + '|' + al(/<meta name="description" content="([^"]*)/) + '|' + govde).digest('hex').slice(0, 10);
};

async function hazirla(kok, cikti) {
  const yeni = {};
  for (const [, p] of fs.readFileSync(path.join(kok, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/verotrip\.com(\/[^<]*)<\/loc>/g)) {
    const f = path.join(kok, p.slice(1), 'index.html');
    if (fs.existsSync(f)) yeni[p] = ozet(fs.readFileSync(f, 'utf8'));
  }
  // 404 = ilk sefer (hepsi gönderilir). Başka bir hata ise önceki durum bilinmiyor demektir: hiçbir şey gönderme.
  let eski = {}, bilinmiyor = '';
  try { const r = await fetch(SITE + '/' + OZET, {cache: 'no-store', signal: AbortSignal.timeout(20000)}); if (r.ok) eski = await r.json(); else if (r.status !== 404) bilinmiyor = 'HTTP ' + r.status; }
  catch (e) { bilinmiyor = e.message; }
  const liste = bilinmiyor ? [] : [...Object.keys(yeni).filter(p => yeni[p] !== eski[p]), ...Object.keys(eski).filter(p => !(p in yeni))];
  fs.writeFileSync(path.join(kok, OZET), JSON.stringify(yeni));
  fs.writeFileSync(cikti, JSON.stringify(liste));
  console.log(bilinmiyor ? 'IndexNow: canlıdaki özet okunamadı (' + bilinmiyor + '), bu yayında bildirim yok'
    : 'IndexNow: ' + Object.keys(yeni).length + ' sayfa, ' + liste.length + ' değişen/yeni/çıkan adres bildirilecek');
}

async function gonder(dosya) {
  const liste = JSON.parse(fs.readFileSync(dosya, 'utf8'));
  if (!liste.length) return console.log('IndexNow: bildirilecek adres yok');
  for (let i = 0; i < liste.length; i += 10000) {
    const r = await fetch('https://api.indexnow.org/indexnow', {method: 'POST', headers: {'Content-Type': 'application/json; charset=utf-8'}, signal: AbortSignal.timeout(60000),
      body: JSON.stringify({host: HOST, key: ANAHTAR, keyLocation: SITE + '/' + ANAHTAR + '.txt', urlList: liste.slice(i, i + 10000).map(p => SITE + p)})});
    console.log('IndexNow: ' + Math.min(liste.length, i + 10000) + ' adres, HTTP ' + r.status + (r.status === 200 || r.status === 202 ? ' (alındı)' : ' ' + (await r.text()).slice(0, 300)));
    if (r.status !== 200 && r.status !== 202) process.exitCode = 1;
  }
}

if (is === 'hazirla' && a && b) hazirla(a, b);
else if (is === 'gonder' && a) gonder(a);
else { console.error('kullanım: indexnow.js hazirla <kök> <liste.json> | gonder <liste.json>'); process.exit(2); }
