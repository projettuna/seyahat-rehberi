// Pinterest pin üreteci, yalnız İngilizce (Tuna 24.12.2026). node uret.js <pins.json> <eski pin klasörü> <çıktı klasörü>
// Fotoğraf ve künyesi hazır pinin üst bölümünden alınır, metin bölümü yeniden yazılır. Pin: {dosya, tip:"rehber"|"pdf"|"ipucu", foto (px), ust, h1, h2, alt}
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,,pj,IN,OUT]=process.argv,P=JSON.parse(fs.readFileSync(pj,'utf8'));
const logo=fs.readFileSync(path.join(__dirname,'verotrip-isaret.svg'),'utf8');
const esc=s=>(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
const metin=JSON.stringify(P.map(x=>[x.ust,x.h1,x.h2,x.alt]));
if(/[ğışĞİŞ]/.test(metin.replace(/Beşiktaş|Kadıköy/g,''))) throw new Error('Pinde Türkçe metin var: içerik yalnız İngilizce olur');
(async()=>{fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch();let k=0,bad=0;
await Promise.all(Array.from({length:3},async()=>{const p=await b.newPage({viewport:{width:1000,height:1500}});
while(k<P.length){const x=P[k++],acik=x.tip=='pdf';
 const img='data:image/jpeg;base64,'+fs.readFileSync(path.join(IN,x.dosya)).toString('base64');
 await p.setContent(`<!doctype html><html lang="en"><head><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600&display=block" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;font-family:"IBM Plex Sans";background:${acik?'#faf8f4':'#14365f'};color:${acik?'#0e1b2c':'#fff'};display:flex;flex-direction:column}
.f{height:${x.foto}px;background:url(${img}) top/1000px 1500px no-repeat}
.t{flex:1;padding:56px 64px 48px;display:flex;flex-direction:column}.u{font:600 32px "IBM Plex Sans";color:${acik?'#12a072':'#55d2a3'}}
h1{font:800 84px/1.05 Manrope;letter-spacing:-.02em;margin-top:18px;text-wrap:balance}h2{font:500 40px/1.3 "IBM Plex Sans";margin-top:24px;opacity:.88}
.a{margin-top:auto;display:flex;align-items:center;gap:16px;font:800 36px Manrope}.a svg{width:56px;height:56px}.a i{font:500 24px "IBM Plex Sans";margin-left:auto;opacity:.7;font-style:normal}
</style></head><body><div class="f"></div><div class="t"><div class="u">${esc(x.ust)}</div><h1>${esc(x.h1)}</h1><h2>${esc(x.h2)}</h2><div class="a">${logo}verotrip.com<i>${esc(x.alt)}</i></div></div></body></html>`,{waitUntil:'networkidle'});
 await p.evaluate(()=>document.fonts.ready);
 if(await p.evaluate(()=>{const t=document.querySelector('.t');return t.scrollHeight>t.clientHeight||[...t.children].some(e=>e.scrollWidth>e.clientWidth+1)})){bad++;console.log('TAŞMA',x.dosya)}
 await p.screenshot({path:path.join(OUT,x.dosya),type:'jpeg',quality:90});}}));
await b.close();console.log(P.length,'pin,',bad,'taşma')})();
