const {chromium}=require('playwright');const fs=require('fs');
const P=JSON.parse(fs.readFileSync('/tmp/p4/pins.json','utf8'));const logo=fs.readFileSync('/tmp/r/marka/verotrip-isaret.svg','utf8');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const x of P){const img='data:image/webp;base64,'+fs.readFileSync(`/tmp/p4/img/${x.iso}-${x.c}.webp`).toString('base64');
await p.setContent(`<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600&display=block" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;font-family:"IBM Plex Sans";background:#14365f;color:#fff;display:flex;flex-direction:column}
.f{height:760px;background:url(${img}) center/cover;position:relative}.f small{position:absolute;right:14px;bottom:10px;font-size:17px;color:#fff;background:rgba(0,0,0,.45);padding:3px 8px;border-radius:6px}
.t{flex:1;padding:52px 64px 48px;display:flex;flex-direction:column}.u{font:600 30px "IBM Plex Sans";color:#55d2a3}
h1{font:800 70px/1.06 Manrope;letter-spacing:-.02em;margin-top:16px}h2{font:500 34px/1.3 "IBM Plex Sans";margin-top:18px;opacity:.85}
.tr{margin-top:26px;font:600 34px/1.25 Manrope;opacity:.62}
.a{margin-top:auto;display:flex;align-items:center;gap:16px;font:800 36px Manrope}.a svg{width:56px;height:56px}.a i{font:500 24px "IBM Plex Sans";margin-left:auto;opacity:.7;font-style:normal}
</style></head><body><div class="f"><small>${esc(x.kredi)}</small></div><div class="t"><div class="u">${esc(x.up)}</div><h1>${esc(x.h1)}</h1><h2>${esc(x.h2)}</h2><div class="tr">${esc(x.t1)}</div><div class="a">${logo}verotrip.com<i>From official sources</i></div></div></body></html>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);
const ov=await p.evaluate(()=>{const t=document.querySelector('.t');return t.scrollHeight>t.clientHeight});if(ov)console.log('OVERFLOW',x.id);
await p.screenshot({path:`/tmp/p4/out/${x.id}.jpg`,type:'jpeg',quality:88});}
await b.close();})();
