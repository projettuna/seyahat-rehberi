// Konsolosluk modülünü üretir: konsolosluk/*.json verisini template.html'e gömer → konsolosluk/konsolosluklar.html
const fs = require('fs');
const P = '/mnt/project-files/konsolosluk/';
const min = f => JSON.stringify(JSON.parse(fs.readFileSync(P + f, 'utf8'))).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
// Diplomatik Portal saatlerindeki Türkçe parçalar (Elif'in basvuru/kaynak/build.js haritası; yalnız birebir eşleşme)
const SAAT = {
  'P.tesi - Cuma : 09:00-12:00 / 14:00-17:00': 'Monday-Friday: 09:00-12:00 / 14:00-17:00',
  'Pazartesi - Perşembe : 09:00 - 17:00 Cuma : 09:00 - 13:30': 'Monday-Thursday: 09:00 - 17:00, Friday: 09:00 - 13:30',
  'MONDAY-FRİDAY:09.00-13.00/14.00-18.00 (Konsolosluk Bölümü Adres: Sancak Mahallesi, 512. Sokak, No:17, 06550 Yıldız, Çankaya Tel: +90 (312) 442 16 58 Email: consul_tr@mfa.gov.ua Office Hours: MONDAY-FRİDAY:09.00-13.00/14.00-18.00)': 'Monday-Friday: 09.00-13.00 / 14.00-18.00 (Consular section address: Sancak Mahallesi, 512. Sokak, No:17, 06550 Yıldız, Çankaya. Tel: +90 (312) 442 16 58. Email: consul_tr@mfa.gov.ua. Office hours: Monday-Friday: 09.00-13.00 / 14.00-18.00)',
  'Pazartesi - Cuma : 08.00 - 16.00': 'Monday-Friday: 08.00 - 16.00',
  'Monday-Friday: 08.00 – 16.00 Vize bölümü: Monday-Friday: 10.00 – 12.00': 'Monday-Friday: 08.00 – 16.00. Visa section: Monday-Friday: 10.00 – 12.00',
  'The Embassy is open to the public Monday to Thursday: 9:00 – 12:00 and visa section is open Monday to Thursday: 11:30 – 12:30. Our office hours are Monday to Thursday: 8:00 - 16:45 and Friday: 8:00 – 14:30. -16:45 ve Cuma: 8:00-14:30.': 'The Embassy is open to the public Monday to Thursday: 9:00 – 12:00 and visa section is open Monday to Thursday: 11:30 – 12:30. Our office hours are Monday to Thursday: 8:00 - 16:45 and Friday: 8:00 – 14:30.',
};
const saatli = s => s.replace(/"h":"((?:[^"\\]|\\.)*)"/g, (m, h) => { const v = SAAT[JSON.parse('"'+h+'"')]; return v ? '"h":' + JSON.stringify(v) : m; });
let t = fs.readFileSync(__dirname + '/template.html', 'utf8');
t = t.replace('__YD__', () => min('yurtdisindaki-turk-temsilcilikleri.json')).replace('__TY__', () => saatli(min('turkiyedeki-yabanci-temsilcilikler.json')));
fs.writeFileSync(P + 'konsolosluklar.html', t);
console.log('ok', (fs.statSync(P + 'konsolosluklar.html').size / 1024).toFixed(1) + ' KB');
