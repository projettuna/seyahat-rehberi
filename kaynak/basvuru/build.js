// Resmi başvuru adresleri modülü: basvuru/ulkeler.json + doğrulayıcı alan adları + konsolosluk + vize verisini birleştirip template.html'e gömer → basvuru/basvuru-adresleri.html
const fs = require('fs');
const R = '/mnt/project-files/';
const J = f => JSON.parse(fs.readFileSync(R + f, 'utf8'));
const U = J('basvuru/ulkeler.json'), D = J('dogrulayici/resmi-alan-adlari.json'), K = J('konsolosluk/turkiyedeki-yabanci-temsilcilikler.json'), V = J('vize/turk-vatandaslari.json');
const alan = Object.fromEntries(D.kayitlar.map(k => [k.alan, k]));
const out = {son_kontrol: U.son_kontrol, kaynaklar: {vize: V.kaynak, konsolosluk: K.kaynak}, ulkeler: U.ulkeler.map(u => {
  const miss = u.alanlar.filter(a => !alan[a]); if (miss.length) throw new Error(u.ad + ': alan yok ' + miss);
  const k = K.ulkeler.find(x => x.iso === u.iso), v = V.ulkeler.find(x => x.iso === u.iso);
  if (!k || !v) throw new Error(u.ad + ': temsilcilik/vize eksik');
  return {...u, alanlar: u.alanlar.map(a => ({alan: a, kurum: alan[a].kurum, tur: alan[a].tur, durum: alan[a].durum, not: alan[a].not || '', kaynak: alan[a].kaynaklar[0]})),
    temsilcilikler: k.temsilcilikler, vize_metin: v.resmi_metin, vize_durum: v.durum};
})};
const s = JSON.stringify(out).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const t = fs.readFileSync(__dirname + '/template.html', 'utf8').replace('__DATA__', () => s);
fs.writeFileSync(R + 'basvuru/basvuru-adresleri.html', t);
console.log('ok', out.ulkeler.length, (fs.statSync(R + 'basvuru/basvuru-adresleri.html').size / 1024).toFixed(1) + ' KB');
