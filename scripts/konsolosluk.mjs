// Dışişleri Bakanlığı'nın iki resmi listesini çeker ve veri/ altına yazar:
//  1) Türkiye'deki yabancı temsilcilikler (cd.mfa.gov.tr Diplomatik Portal)
//  2) Yurt dışındaki Türk temsilcilikleri (www.mfa.gov.tr/yurtdisi-teskilati.tr.mfa)
// Metinler sayfadaki haliyle alınır; sadece boşluklar sadeleştirilir.
import * as cheerio from 'cheerio';
import fs from 'node:fs';

const UA = {headers: {'User-Agent': 'Mozilla/5.0 (seyahat-rehberi veri guncelleme)'}};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clean = s => (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
async function get(url) {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url, UA); if (r.ok) return await r.text(); console.error('HTTP', r.status, url); }
    catch (e) { console.error('ERR', url, e.message); }
    await sleep(2000 * (i + 1));
  }
  throw new Error('Alınamadı: ' + url);
}
const today = new Date().toISOString().slice(0, 10);

// ---------- 1) Türkiye'deki yabancı temsilcilikler ----------
const BASE = 'https://cd.mfa.gov.tr/mission/';
const L = cheerio.load(await get(BASE + 'mission-list?clickedId=13'));
const items = L('li.dp-item').map((_, el) => ({ad: clean(L(el).find('.dp-name').text()), yol: L(el).attr('data-griddercontent')})).get();
console.log('ülke sayısı', items.length);

function parseAddress(D, a) {
  const o = {gorev: '', adres: '', tel: [], faks: [], eposta: [], web: [], saatler: ''};
  const role = D(a).find('i').first().clone(); role.find('strong').remove(); o.gorev = clean(role.text());
  const html = D(a).html().replace(/<br\s*\/?>/gi, '\n');
  const X = cheerio.load('<div id="x">' + html + '</div>');
  X('abbr').each((_, ab) => { const t = X(ab).attr('title') || ''; X(ab).replaceWith('[[' + t + ']]'); });
  X('a[href^="mailto:"]').each((_, m) => { X(m).replaceWith(clean(X(m).text())); });
  const lines = X('#x').text().split('\n').map(clean).filter(Boolean);
  let mode = '';
  for (const ln of lines) {
    const m = ln.match(/^\[\[([^\]]*)\]\]\s*:?\s*(.*)$/);
    if (m) {
      const k = m[1].toLowerCase(), v = clean(m[2]);
      mode = '';
      if (!v) continue;
      if (k.startsWith('telephone') || k.startsWith('phone')) o.tel.push(v);
      else if (k.startsWith('fax')) o.faks.push(v);
      else if (k.startsWith('email') || k.startsWith('e-mail')) o.eposta.push(v);
      else if (k.startsWith('web')) o.web.push(v);
      else (o.diger ||= []).push(m[1] + ': ' + v);
      continue;
    }
    if (/^Chancery:?$/i.test(ln)) { mode = 'adres'; continue; }
    if (/^Office Hours:?$/i.test(ln)) { mode = 'saat'; continue; }
    if (mode === 'adres') o.adres = clean(o.adres + ' ' + ln);
    else if (mode === 'saat') o.saatler = clean(o.saatler + ' ' + ln);
  }
  for (const k of ['tel', 'faks', 'eposta', 'web']) o[k] = [...new Set(o[k])];
  return o;
}

const yabanci = [];
for (const it of items) {
  const D = cheerio.load(await get(BASE + it.yol));
  const ulke = clean(D('.dp-mission-detail > .dp-name').first().text()) || it.ad;
  const tem = [];
  for (const [pane, tur] of [['#embassy', 'buyukelcilik'], ['#generalconsulates', 'baskonsolosluk'], ['#consulates', 'konsolosluk'], ['#honoraryconsulates', 'fahri_konsolosluk']]) {
    D(pane).find('address').each((_, a) => {
      const panel = D(a).closest('.panel');
      const sehir = panel.length ? clean(panel.find('.panel-title').first().text()) : (tur === 'buyukelcilik' ? 'Ankara' : '');
      tem.push({tur, sehir, ...parseAddress(D, a)});
    });
  }
  yabanci.push({liste_adi: it.ad, ulke, kaynak: BASE + it.yol, temsilcilikler: tem});
  await sleep(400);
}
fs.mkdirSync('veri', {recursive: true});
fs.writeFileSync('veri/turkiyedeki-yabanci-temsilcilikler.json', JSON.stringify({
  kaynak: BASE + 'mission-list?clickedId=13', kaynak_adi: 'T.C. Dışişleri Bakanlığı Diplomatik Portal, Diplomatic Missions',
  cekim_tarihi: today, ulke_sayisi: yabanci.length, ulkeler: yabanci}, null, 1));
console.log('yabancı temsilcilik', yabanci.reduce((s, u) => s + u.temsilcilikler.length, 0));

// ---------- 2) Yurt dışındaki Türk temsilcilikleri ----------
const YD = 'https://www.mfa.gov.tr/yurtdisi-teskilati.tr.mfa';
const Y = cheerio.load(await get(YD));
const turk = [];
Y('.panel').each((_, p) => {
  const ulke = clean(Y(p).find('.panel-heading, .panel-title').first().text());
  const links = Y(p).find('.panel-body a').filter((_, a) => /mfa\.gov\.tr/.test(Y(a).attr('href') || ''))
    .map((_, a) => ({ad: clean(Y(a).text()), url: Y(a).attr('href').replace(/^http:/, 'https:')})).get();
  if (ulke && links.length) turk.push({ulke, temsilcilikler: links});
});
fs.writeFileSync('veri/yurtdisindaki-turk-temsilcilikleri.json', JSON.stringify({
  kaynak: YD, kaynak_adi: 'T.C. Dışişleri Bakanlığı, Yurtdışı Teşkilatı', cekim_tarihi: today,
  ulke_sayisi: turk.length, ulkeler: turk}, null, 1));
console.log('türk temsilcilik', turk.reduce((s, u) => s + u.temsilcilikler.length, 0));
