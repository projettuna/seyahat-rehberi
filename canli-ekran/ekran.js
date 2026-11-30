const {chromium}=require('playwright');const fs=require('fs');for(const f of fs.readdirSync('canli-ekran'))if(f.endsWith('.png'))fs.unlinkSync('canli-ekran/'+f);
const CASES={tr:{from:'TR',to:'PE'},en:{},de:{from:'DE',to:'EE'},ar:{from:'SA',to:'JO'},ja:{from:'JP',to:'VN'}};
(async()=>{const b=await chromium.launch();const rap=[];
for(const [l,rota] of Object.entries(CASES))for(const w of [360,768,1440]){
 const c=await b.newContext({viewport:{width:w,height:w<700?780:900},locale:l==='en'?'en':l,timezoneId:l==='en'?'UTC':'Europe/Istanbul'});const p=await c.newPage();const err=[];
 p.on('pageerror',e=>err.push(e.message));
 await p.addInitScript(r=>{try{localStorage.setItem('vt-cerez','0');if(r.from)localStorage.setItem('vt-rota',JSON.stringify(r))}catch(e){}},rota);
 await p.goto(`https://verotrip.com/${l}/?t=${Date.now()}`,{waitUntil:'networkidle'});await p.waitForTimeout(2000);
 await p.screenshot({path:`canli-ekran/${l}-${w}.png`});
 const mm=await p.$('#mmore');let drop=null;
 if(mm&&await mm.isVisible()){await mm.click();await p.waitForTimeout(400);await p.screenshot({path:`canli-ekran/${l}-${w}-menu.png`});
  drop=await p.evaluate(()=>{const d=document.getElementById('mdrop');if(!d)return 'YOK';const r=d.getBoundingClientRect();return {n:d.querySelectorAll('a').length,w:Math.round(r.width),h:Math.round(r.height),small:!!d.querySelector('small'),dialog:!!document.querySelector('dialog[open]')}});}
 const i=await p.evaluate(()=>{const e=document.getElementById('hbg');return {bg:e&&e.style.backgroundImage,cap:(document.getElementById('hcap')||{}).innerText,sw:document.documentElement.scrollWidth,iw:innerWidth,menu:[...document.querySelectorAll('#menu a')].filter(a=>a.offsetParent).map(a=>a.innerText.trim())}});
 rap.push({l,w,rota,...i,drop,err});await c.close();}
// Türkiye ülke sayfası
for(const w of [360,1440]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.addInitScript(()=>{try{localStorage.setItem('vt-cerez','0')}catch(e){}});
 await p.goto('https://verotrip.com/tr/ulke-tr/',{waitUntil:'networkidle'});await p.waitForTimeout(1500);await p.screenshot({path:`canli-ekran/tr-ulke-tr-${w}.png`});
 rap.push({sayfa:'tr/ulke-tr',w,img:await p.evaluate(()=>[...document.images].map(i=>i.currentSrc).filter(s=>s.includes('/foto/')))});await c.close();}
fs.writeFileSync('canli-ekran/rapor.json',JSON.stringify(rap,null,1));await b.close()})();
