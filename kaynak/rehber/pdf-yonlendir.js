// Eski cep rehberi adresleri (22.12.2026): PDF'ler GitHub sürüm dosyalarına taşındı; /pdf/<dil>/<ad>.pdf adresleri Google'da ve ziyaretçilerde durduğu için kırılmaz.
// Yayın adımı her eski adres için pdf/<dil>/<ad>.pdf/index.html yazar: dosya yüklüyse (veri/ulke-rehber/pdf.json) ona yönlendirir, henüz yüklenmediyse (yeni ülkenin ilk dakikaları) rehber sayfasına bağlanır.
//   node kaynak/rehber/pdf-yonlendir.js     (pdf-yukle.js dizin'den sonra)
'use strict';
const fs = require('fs'), {execFileSync} = require('child_process');
const liste = o => execFileSync('node', ['kaynak/rehber/pdf-uret.js'], {env: {...process.env, ...o}, encoding: 'utf8'}).split('\n').filter(Boolean);
const pdfHazir = require('./pdf-hazir.js').hazir, PDX = JSON.parse(fs.readFileSync('veri/ulke-rehber/pdf.json', 'utf8')), YER = 'https://github.com/projettuna/seyahat-rehberi/releases/download/cep-';
let n = 0, bekleyen = 0;
for (const l of ['tr', 'en']) {
  const eski = liste({LISTE: '1', OUT: 'pdf', DIL: l}), yeni = liste({LISTE: '2', DIL: l, SURUMLU: '1'}); // iki liste aynı sırada
  if (eski.length !== yeni.length) throw new Error('liste uzunluğu farklı: ' + l);
  eski.forEach((e, k) => {
    const [iso, ad] = yeni[k].split(' '), kok = ad.replace('VeroTrip-', '').replace(new RegExp(`(-tc)?-${l}\\.pdf$`), ''), i = iso.toLowerCase();
    if (!(e === `pdf/${l}/${kok}.pdf` || e === `pdf/${l}/${kok}-tr.pdf`)) throw new Error('adlar uyuşmuyor: ' + e + ' / ' + ad);
    const hazir = pdfHazir(PDX, l, iso, kok === i ? '' : kok.slice(i.length + 1)), sayfa = `/${l}/ulke-${i}/${kok === i ? '' : kok.slice(i.length + 1) + '/'}`, u = hazir ? YER + l + '/' + ad : sayfa, yazi = hazir ? (l === 'tr' ? 'Rehberi indir (PDF)' : 'Download the guide (PDF)') : (l === 'tr' ? 'PDF hazırlanıyor. Rehber sayfasını aç' : 'The PDF is being prepared. Open the guide page');
    fs.mkdirSync(e, {recursive: true}); n++; if (!hazir) bekleyen++;
    fs.writeFileSync(e + '/index.html', `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>VeroTrip PDF</title>${hazir ? `<meta http-equiv="refresh" content="0;url=${u}">` : ''}</head><body style="font:18px system-ui;padding:2em"><a href="${u}">${yazi}</a>${hazir ? `<p><a href="${sayfa}">verotrip.com${sayfa}</a></p>` : ''}</body></html>\n`);
  });
}
console.log('Eski PDF adresi: ' + n + ' yönlendirme, dosyası henüz yüklenmemiş ' + bekleyen);
