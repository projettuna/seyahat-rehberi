// Ortak yerleşim testi (Tuna 5.12.2026: "onaylanan her ticari anlaşma sitede ilgili yerlere eklensin").
// ortaklar.json'daki her AKTİF ortak, ilgili ülke ve şehir sayfasının beklenen bölümünde "sponsored" bağlantı olarak bulunmalı.
// Kategori → şehir bölümü: konaklama→kalinacak, tur→gezi, transfer/arac→havalimani, ulasim→ulasim. Bölüm yoksa atlanır.
// Ülke sayfası: ülkesi uyan her aktif ortak sayfada en az bir kez. Kullanım: BASE=http://localhost:8765 node kaynak/test/ortak-test.js
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BASE=process.env.BASE||'http://localhost:8765';
const ORT=JSON.parse(fs.readFileSync(path.join(__dirname,'../rehber/ortaklar.json'),'utf8')).ortaklar.filter(o=>o.aktif&&!(o.yer||{}).pasaport&&!o.yalnizYabanci); // pasaporta bağlı kutular (bölgesel Booking, SafetyWing) pasaport seçilmeden çıkmaz
const ULKELER=(process.env.ULKELER||'IT,GR,FR,ES,DE,JP,US,EG').split(',');
const BOL={konaklama:'kalinacak',tur:'gezi',transfer:'havalimani',arac:'havalimani',ulasim:'ulasim'};
const host=u=>new URL(u).hostname.replace(/^www\./,'');
// Tur ortakları konum tablosuna göre (kaynak/rehber/tur-konum.json, 22.12.2026): tabloda "yok" denen şehirde bağlantı OLMAMALI (Dedeağaç'ta Mısır İskenderiyesi'nin turları çıkıyordu).
const KONUM=JSON.parse(fs.readFileSync(path.join(__dirname,'../rehber/tur-konum.json'),'utf8')).sehir;
const turYok=(o,k)=>{const t=KONUM[k];return !!t&&(o.id==='getyourguide'?!t.g:o.id==='viator'&&(t.v===false||(!t.v&&!t.g)))};
const uyar=(o,iso)=>{const u=(o.yer||{}).ulke;return !u||!u.length||u.includes('*')||u.includes(iso)};
(async()=>{const b=await chromium.launch();const p=await b.newPage();const hata=[];let n=0;
  const oku=async u=>{await p.goto(BASE+u,{waitUntil:'networkidle'});await p.waitForTimeout(800);
    return p.$$eval('section.cblock',ss=>Object.fromEntries(ss.map(s=>[s.id.replace(/^c-/,''),[...s.querySelectorAll('a[rel~=sponsored]')].map(a=>a.hostname.replace(/^www\./,''))])));};
  for(const iso of ULKELER){
    const R=JSON.parse(fs.readFileSync(path.join(__dirname,`../../veri/ulke-rehber/${iso}.json`),'utf8'));
    const ulke=await oku(`/tr/ulke-${iso.toLowerCase()}/`);n++;const hepsi=new Set(Object.values(ulke).flat());
    for(const o of ORT)if(uyar(o,iso)&&!hepsi.has(host(o.url)))hata.push(`/tr/ulke-${iso.toLowerCase()}/: ${o.id} yok`);
    for(const c of (R.zengin.bolgeler||[]).filter(x=>x.sayfa)){
      const u=`/tr/ulke-${iso.toLowerCase()}/${c.id}/`;const s=await oku(u);n++;
      for(const o of ORT){const bl=BOL[o.kategori];if(!bl||!uyar(o,iso)||!s[bl])continue;
        // bolge.tursuz: GetYourGuide/Viator bu şehirde tur satmıyor, arama başka şehirleri gösteriyor (Dedeağaç, 22.12.2026). Orada bağlantı OLMAMALI.
        if(c.tursuz&&['getyourguide','viator'].includes(o.id)){if(s[bl].includes(host(o.url)))hata.push(`${u} #${bl}: ${o.id} var ama şehir tursuz`);continue;}
        if(turYok(o,iso+':'+c.id)){if(s[bl].includes(host(o.url)))hata.push(`${u} #${bl}: ${o.id} var ama bu şehirde satışı yok`);continue;}
        if(!s[bl].includes(host(o.url)))hata.push(`${u} #${bl}: ${o.id} yok`);}
    }
  }
  await b.close();
  console.log(hata.length?hata.join('\n'):'');console.log(`ortak: ${hata.length} eksik, ${n} sayfa, ${ORT.length} aktif ortak`);process.exit(hata.length?1:0);
})();
