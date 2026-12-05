// Kullanım: node hm.js <taban-url> <çıktı-klasörü>
const {chromium}=require('playwright');const O=process.argv[3],U=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto(U+'/tr/ulke-it/');await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelector('.vt-cz')?.remove());
const el=await p.$('#c-planla');for(const mm of await p.$$('#c-planla .plmap')){await mm.scrollIntoViewIfNeeded();await p.waitForTimeout(2500);}await p.evaluate(()=>{const t=document.querySelector('.top');if(t)t.style.position='static';window.scrollTo(0,0)});await p.waitForTimeout(1500);
await p.evaluate(()=>{const m=document.querySelector('#c-planla .plpin');m&&m.click();});await p.waitForTimeout(800);
await el.screenshot({path:O+'/roma-harita.png'});
const info=await p.evaluate(()=>({maps:document.querySelectorAll('#c-planla .plmap.lf').length,tiles:document.querySelectorAll('#c-planla .leaflet-tile-loaded').length,pins:document.querySelectorAll('#c-planla .plpin').length,pop:(document.querySelector('.leaflet-popup-content')||{}).innerHTML||''}));
const m=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});await m.goto(U+'/tr/ulke-it/');await m.waitForTimeout(1200);await m.evaluate(()=>document.querySelector('.vt-cz')?.remove());
const e2=await m.$('#c-planla .plr');await e2.scrollIntoViewIfNeeded();await m.waitForTimeout(5000);await e2.screenshot({path:O+'/roma-harita-telefon.png'});
await p.evaluate(()=>{window.print=()=>{window.__pr=1};document.getElementById('cpdf').click();});
await p.waitForFunction(()=>window.__pr,null,{timeout:15000});info.pgmaps=await p.evaluate(()=>document.querySelectorAll('.pg .plmap.lf').length);info.pgtiles=await p.evaluate(()=>document.querySelectorAll('.pg .leaflet-tile-loaded').length);
await p.emulateMedia({media:'print'});await p.waitForTimeout(800);await p.pdf({path:O+'/rehber.pdf',preferCSSPageSize:true,printBackground:true});
info.errs=errs;console.log(JSON.stringify(info));await b.close();})();
// tetik 2
