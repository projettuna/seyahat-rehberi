// Ürün ve Site: ülke rehberlerindeki (veri/ulke-rehber/*.json) her kaynak adresini nöbetçi listesine çevirir.
// Kullanım: node rehber-kaynaklar.js <ana-liste.json> <cikti.json> [tarih YYYY-MM-DD]
// Ana listeye (kaynaklar.json) yalnız BUGÜN sırası gelen rehber kaynaklarını ekler; böylece 500+ adres
// tek günde değil, sıklığına göre dağıtılarak okunur (token harcamaz, yalnız GitHub Actions).
//   gunluk  : ülkenin resmî kaynak listesi (giriş/uyarı), kurallar
//   haftalik: havalimanı, ulaşım, fiyat, para, bütçe  (22.12.2026'dan beri her gün)
//   aylik   : diğerleri (gezilecek yer, hikâye, yeme içme...)  (adresin özetine göre ayın bir günü, 1-28)
// Reklam/ortak bağlantıları (otel_url, Expedia, Viator, Omio) taranmaz.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const [,,ANA,CIKTI,TARIH]=process.argv;
const bugun=TARIH?new Date(TARIH+'T12:00:00Z'):new Date();
const D=path.join(__dirname,'../../veri/ulke-rehber');
const GUNLUK=/^(kaynaklar|vize|giris|uyari|guvenlik|kurallar|saglik)/,HAFTALIK=/^(havalimanlari|ulasim|fiyat|para|butce|planlayici_ulasim|ulasim_ici|ucus)/;
const REKLAM=/expedia|viator|sjv\.io|omio|kiwitaxi|discovercars|tiqets|affiliate/i;
const kay=new Map();// url -> {siklik, konu}
const sira={gunluk:0,haftalik:1,aylik:2};
function gez(o,ust,iso){
  if(Array.isArray(o)){o.forEach(x=>gez(x,ust,iso));return;}
  if(!o||typeof o!=='object')return;
  for(const [k,v] of Object.entries(o)){
    if((k==='url'||k==='ucus_url')&&typeof v==='string'&&/^https?:\/\//.test(v)&&!REKLAM.test(v)){
      const sk=GUNLUK.test(ust)?'gunluk':HAFTALIK.test(ust)?'haftalik':'aylik';
      const u=v.split('#')[0],e=kay.get(u);
      if(!e||sira[sk]<sira[e.siklik])kay.set(u,{siklik:sk,konu:iso+' '+ust,iso});
    }else if(k!=='otel_url')gez(v,ust||k,iso);
  }
}
for(const f of fs.readdirSync(D).filter(f=>/^[A-Z]{2}\.json$/.test(f))){
  const j=JSON.parse(fs.readFileSync(path.join(D,f),'utf8'));
  for(const [k,v] of Object.entries(j)){
    if(k==='zengin'||k==='pratik'){for(const [k2,v2] of Object.entries(v||{}))gez(v2,k2,f.slice(0,2));}
    else gez(v,k,f.slice(0,2));
  }
}
const gun=bugun.getUTCDay(),ay=bugun.getUTCDate();
const ek=[];const say={gunluk:0,haftalik:0,aylik:0};
for(const [url,e] of kay){
  say[e.siklik]++;
  const h=parseInt(crypto.createHash('sha1').update(url).digest('hex').slice(0,8),16);
  // 22.12.2026 (Tuna: güncellik her gün): haftalık sınıf (havalimanı, ulaşım, fiyat) da her gün okunur; +~160 sayfa, +3 dk
  const sirada=e.siklik==='gunluk'||e.siklik==='haftalik'||(e.siklik==='aylik'&&(h%28)+1===ay);
  if(sirada)ek.push({id:'r-'+e.iso+'-'+(h>>>0).toString(36),modul:'rehber',konu:e.konu,url,siklik:e.siklik});
}
const ana=JSON.parse(fs.readFileSync(ANA,'utf8'));
ana.kayitlar=(ana.kayitlar||[]).concat(ek);
fs.writeFileSync(CIKTI,JSON.stringify(ana,null,1));
console.log(`rehber kaynakları: toplam ${kay.size} (günlük ${say.gunluk}, haftalık ${say.haftalik}, aylık ${say.aylik}); bugün okunacak ${ek.length}`);
