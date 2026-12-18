// Pinterest pin üreteci: 1000x1500, iki dilli (EN büyük, TR küçük). Metin = sitedeki <title> (verbatim).
const {chromium}=require('playwright');const fs=require('fs');
const R='/tmp/r/',O=process.argv[2]||'/tmp/pin/out/';
const P=JSON.parse(fs.readFileSync('/tmp/pins.json','utf8'));const K=JSON.parse(fs.readFileSync(R+'foto/yer/kaynak.json','utf8'));
const logo=fs.readFileSync(R+'marka/verotrip-isaret.svg','utf8');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const split=t=>{t=t.replace(/\s*\(\d{4}\)\s*$/,'');const i=t.indexOf(':');return i<0?[t,'']:[t.slice(0,i).trim(),t.slice(i+1).trim()]};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});const meta=[];
for(const x of P){const L=K[x.iso.toUpperCase()][x.c];const img='data:image/webp;base64,'+fs.readFileSync(`${R}foto/yer/${x.iso}-${x.c}-800.webp`).toString('base64');
 const [eh,es]=split(x.et),[th,ts]=split(x.tt);const city=eh.replace(/ Travel Guide$/,''),sehir=th.replace(/ Gezi Rehberi$/,'');
 const kredi=`Photo: ${L.sahip}, ${L.lisans}, Wikimedia Commons`;
 for(const v of ['a','b']){
  const h1=v=='a'?eh:`${city}: free PDF travel guide`, h2=v=='a'?es:'Print it or save it to your phone', t1=v=='a'?th:`${sehir}: ücretsiz PDF gezi rehberi`, t2=v=='a'?ts:'Yazdır ya da telefonuna kaydet';
  await p.setContent(`<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600&display=block" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;font-family:"IBM Plex Sans";background:${v=='a'?'#14365f':'#faf8f4'};color:${v=='a'?'#fff':'#0e1b2c'};display:flex;flex-direction:column}
.f{height:820px;background:url(${img}) center/cover;position:relative}.f small{position:absolute;right:14px;bottom:10px;font-size:17px;color:#fff;background:rgba(0,0,0,.45);padding:3px 8px;border-radius:6px}
.t{flex:1;padding:56px 64px 48px;display:flex;flex-direction:column}.u{font:600 30px "IBM Plex Sans";color:${v=='a'?'#55d2a3':'#12a072'}}
h1{font:800 76px/1.05 Manrope;letter-spacing:-.02em;margin-top:18px}h2{font:500 38px/1.3 "IBM Plex Sans";margin-top:20px;opacity:.85}
.tr{margin-top:34px;font:600 34px/1.25 Manrope;opacity:.62}.tr span{display:block;font:500 28px "IBM Plex Sans";margin-top:6px}
.a{margin-top:auto;display:flex;align-items:center;gap:16px;font:800 36px Manrope}.a svg{width:56px;height:56px}.a i{font:500 24px "IBM Plex Sans";margin-left:auto;opacity:.7;font-style:normal}
</style></head><body><div class="f"><small>${esc(kredi)}</small></div><div class="t"><div class="u">${v=='a'?'Every fact is sourced · Her bilgi kaynaklı':'Free download · Ücretsiz indir'}</div><h1>${esc(h1)}</h1><h2>${esc(h2)}</h2><div class="tr">${esc(t1)}<span>${esc(t2)}</span></div><div class="a">${logo}verotrip.com<i>Visa · Transport · Stay</i></div></div></body></html>`,{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready);const f=`${x.iso}-${x.c}-${v}.jpg`;await p.screenshot({path:O+f,type:'jpeg',quality:88});
  meta.push({f,iso:x.iso,c:x.c,v,h1,h2,t1,t2,ed:x.ed,td:x.td,kredi,lurl:L.sayfa,lic:L.lisans});}}
fs.writeFileSync(O+'meta.json',JSON.stringify(meta,null,1));await b.close();})();
