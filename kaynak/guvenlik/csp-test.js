// CSP'yi meta yerine başlık olarak enjekte eder (aynı kurallar), tüm bölümleri gezer, ihlalleri toplar.
const {chromium}=require('playwright');
const CSP=process.argv[2];
const base='http://localhost:8765';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();
await ctx.route('**/*',async r=>{const u=r.request().url(); if(!u.startsWith(base)) return r.continue();
  const res=await r.fetch(); const h={...res.headers()}; if((h['content-type']||'').includes('html')) h['content-security-policy']=CSP; r.fulfill({response:res,headers:h});});
const v=new Set(); const errs=new Set();
const p=await ctx.newPage();
p.on('console',m=>{const t=m.text(); if(/Content Security Policy|Refused/i.test(t)) v.add(t.slice(0,220));});
p.on('pageerror',e=>errs.add(String(e).slice(0,200)));
const langs=process.argv[3]?process.argv[3].split(','):['tr'];
for(const L of langs){
 await p.goto(base+'/'+L+'/');await p.waitForTimeout(1500);
 const hs=await p.$$eval('a[href^="#"],a[href^="/'+L+'/"]',as=>[...new Set(as.map(a=>a.getAttribute('href')))]);
 for(const h of hs.slice(0,80)){ try{ if(h.startsWith('#')) await p.evaluate(x=>location.hash=x,h); else await p.goto(base+h); await p.waitForTimeout(700);}catch(e){} }
 // çerez kabul -> GA yüklensin
 try{ await p.goto(base+'/'+L+'/'); await p.click('[data-cz="1"]',{timeout:2000}); await p.waitForTimeout(2000);}catch(e){}
}
// ülke sayfası örneği
for(const u of ['/tr/vize/yunanistan/','/en/vize-giris/germany/','/404.html','/']){try{await p.goto(base+u);await p.waitForTimeout(1200);}catch(e){}}
console.log('VIOLATIONS',v.size);for(const x of v)console.log(' -',x);
console.log('PAGEERRORS',errs.size);for(const x of errs)console.log(' -',x);
await b.close();})();
