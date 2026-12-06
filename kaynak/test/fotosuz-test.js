// Fotoğrafsız kart sayacı (Tuna 6.12: "hala fotoğraf olmayan yerler var"). Tarayıcısız; depo kökünde: node kaynak/test/fotosuz-test.js
// Ülke rehberlerindeki kartları (gezilecek yer, yemek, nerede yenir, nerede kalınır, şehir) sayar; fotoğrafı olmayanları raporlar.
// Sınır kaynak/test/fotosuz-sinir.json: bir ülkenin fotoğrafsız kart sayısı sınırın üstüne çıkarsa ya da toplam artarsa çıkış kodu 1.
// Sınırda olmayan yeni ülkede kartların en çok %25'i fotoğrafsız olabilir. Fotoğraf eklenip sayı düşünce: GUNCELLE=1 ile sınır düşürülür (artırılmaz).
// Fotoğrafsız kart sitede boşluk bırakmaz: vt.css'teki marka çizimi (ph-yer / ph-yemek / ph-konak) görünür; bu test yalnız sayının artmamasını korur.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'veri/ulke-rehber'), SF = path.join(__dirname, 'fotosuz-sinir.json');
const fotoVar = x => !!(x && x.foto && /^[a-z]{2}-[a-z0-9-]+$/.test(x.foto.d || '') && fs.existsSync(path.join(R, 'foto/yer', x.foto.d + '-480.webp')));
const sonuc = {}, eksikDosya = [];
for (const f of fs.readdirSync(D).filter(f => /^[A-Z]{2}\.json$/.test(f)).sort()) {
  const iso = f.slice(0, 2), d = JSON.parse(fs.readFileSync(path.join(D, f), 'utf8')), z = d.zengin;
  if (!z) continue;
  const gruplar = {gez: (d.gezilecek || []).filter(x => x && x.kaynak), yeme: z.yeme_icme || [], yer: z.yeme_yer || [], kal: z.kalinacak || [], sehir: (z.bolgeler || []).filter(x => x.sayfa)};
  const r = {kart: 0, fotosuz: 0, liste: []};
  for (const [g, xs] of Object.entries(gruplar)) for (const x of xs) {
    r.kart++;
    if (x.foto && x.foto.d && !fotoVar(x)) eksikDosya.push(iso + ':' + x.id + ' (' + x.foto.d + ')');
    if (!fotoVar(x)) { r.fotosuz++; r.liste.push(g + ':' + x.id); }
  }
  sonuc[iso] = r;
}
const sinir = fs.existsSync(SF) ? JSON.parse(fs.readFileSync(SF, 'utf8')) : {ulkeler: {}, toplam: Infinity};
const hata = [];
let toplam = 0, kart = 0;
for (const [iso, r] of Object.entries(sonuc)) {
  toplam += r.fotosuz; kart += r.kart;
  const s = sinir.ulkeler[iso];
  if (s !== undefined && r.fotosuz > s) hata.push(iso + ': fotoğrafsız kart ' + s + ' → ' + r.fotosuz + ' (arttı): ' + r.liste.join(', '));
  if (s === undefined && r.fotosuz > Math.floor(r.kart * 0.25)) hata.push(iso + ' (yeni ülke): ' + r.kart + ' kartın ' + r.fotosuz + ' tanesi fotoğrafsız (en çok %25): ' + r.liste.join(', '));
}
if (toplam > sinir.toplam) hata.push('toplam fotoğrafsız kart ' + sinir.toplam + ' → ' + toplam + ' (arttı)');
for (const e of eksikDosya) hata.push('foto alanı var ama dosyası yok: ' + e);
let md = '## Fotoğrafsız kartlar\n\n' + kart + ' kartın ' + toplam + ' tanesi fotoğrafsız (sınır ' + sinir.toplam + '). Fotoğrafsız kartta marka çizimi görünür, boşluk kalmaz.\n\n';
md += '| Ülke | Kart | Fotoğrafsız |\n|---|---|---|\n' + Object.entries(sonuc).filter(([, r]) => r.fotosuz).map(([i, r]) => '| ' + i + ' | ' + r.kart + ' | ' + r.fotosuz + ' |').join('\n') + '\n\n';
md += hata.length ? '**' + hata.length + ' sorun**\n\n' + hata.map(h => '- ' + h).join('\n') + '\n' : 'Sayı artmadı.\n';
fs.writeFileSync(path.join(R, 'fotosuz-sonuc.md'), md);
if (process.env.GUNCELLE) {
  const yeni = {_not: 'kaynak/test/fotosuz-test.js sınırı; yalnız düşürülür (GUNCELLE=1). Elle artırmayın: fotoğraf ekleyin.', toplam: Math.min(toplam, sinir.toplam), ulkeler: {}};
  for (const [iso, r] of Object.entries(sonuc)) yeni.ulkeler[iso] = sinir.ulkeler[iso] === undefined ? r.fotosuz : Math.min(r.fotosuz, sinir.ulkeler[iso]);
  fs.writeFileSync(SF, JSON.stringify(yeni, null, 1) + '\n');
}
console.log(md.split('\n').filter(l => !l.startsWith('|')).join('\n').trim());
process.exit(hata.length && !process.env.GUNCELLE ? 1 : 0);
