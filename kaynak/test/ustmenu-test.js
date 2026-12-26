// VeroTrip üst menü testi (Tuna 22.12.2026: logo yazısı "Ülkeler" düğmesinin altına giriyor, arama yazısı kesik çıkıyordu).
// duzen-test bunu kaçırdı: pasaport seçilmeden gezer ve metin çakışmasını ancak dörtte biri örtülünce sayar.
// 11 dil × pasaport (yok, TR, uzun adlı BA ve VC) × 12 genişlik × ana sayfa, ülkeler (seçili sekme), ülke sayfası.
// Bakılan: menü öğeleri üst üste binmez, çubuğun dışına çıkmaz, yazılar iki satıra bölünmez ve kesilmez.
// Telefonda uzun slogan iki satır olabilir.
// Uzun pasaport adı "…" ile kısalabilir (tam ad seçim kutusunda durur); en az 44 px'i görünmeli.
// Kullanım: depo kökünde `python3 -m http.server 8765` açıkken `node kaynak/test/ustmenu-test.js`
const {chromium}=require('playwright');
const BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,'');
const LANGS=(process.env.DILLER||'tr,en,de,fr,nl,es,it,ru,ar,zh,ja').split(',');
const PAS=['','TR','BA','VC'];
const EN=[360,390,768,820,1023,1024,1180,1280,1366,1440,1512,1890];
const SAYFA=['/','/ulkeler/','/ulke-it/'];

function bak(){
  const out=[],wrap=document.querySelector('.top .wrap');if(!wrap)return ['üst menü yok'];
  const gor=e=>{if(!e)return false;const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>1&&r.height>1;};
  const ad=e=>(e.id?'#'+e.id:'.'+e.classList[0])+' "'+(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,24)+'"';
  const kesisme=(a,b)=>[Math.min(a.right,b.right)-Math.max(a.left,b.left),Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)];
  // Kapalı telefon menüsü görünmez; masaüstünde her bağlantı ayrı öğe
  const nav=document.querySelector('.top .hnav'),acik=innerWidth>=1024;
  const oge=[...wrap.children].filter(e=>e!==nav&&gor(e));if(acik&&gor(nav))oge.push(...[...nav.querySelectorAll(':scope>a')].filter(gor));
  const kutu=oge.map(e=>{const r=e.getBoundingClientRect();const k={left:r.left,right:r.right,top:r.top,bottom:r.bottom};
    // Öğenin kutusundan taşan yazı da sayılır (hata tam olarak buydu)
    const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentElement;if(!n.textContent.trim()||p.closest('select,.vh,.hres')||!gor(p))continue;
      if(getComputedStyle(p).overflowX!=='visible')continue;const g=document.createRange();g.selectNodeContents(n);for(const b of g.getClientRects()){k.left=Math.min(k.left,b.left);k.right=Math.max(k.right,b.right);}}
    return {e,k};});
  for(let i=0;i<kutu.length;i++)for(let j=i+1;j<kutu.length;j++){const [x,y]=kesisme(kutu[i].k,kutu[j].k);if(x>1&&y>1)out.push(`üst üste (${Math.round(x)} px): ${ad(kutu[i].e)} ↔ ${ad(kutu[j].e)}`);}
  const c=wrap.getBoundingClientRect();
  for(const {e,k} of kutu)if(k.left<c.left-1||k.right>c.right+1||k.left<-1||k.right>innerWidth+1)out.push(`çubuğun dışında: ${ad(e)}`);
  for(const {e} of kutu)for(const t of [e,...e.querySelectorAll('*')]){
    if(!gor(t)||t.closest('select,.vh,.hres,svg')||![...t.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
    if(t.classList.contains('pcn')){if(t.scrollWidth>t.clientWidth+1&&t.clientWidth<44)out.push(`pasaport adı okunmuyor (${t.clientWidth} px): ${ad(t)}`);continue;}
    if(getComputedStyle(t).overflowX!=='visible'&&t.scrollWidth>t.clientWidth+1)out.push(`kesik yazı: ${ad(t)} ${t.scrollWidth}>${t.clientWidth} px`);
    const g=document.createRange();g.selectNodeContents(t);const satir=new Set([...g.getClientRects()].filter(b=>b.width>2).map(b=>Math.round(b.top/8)));
    if(t.tagName!=='A'&&satir.size>1&&t.id!=='brand'&&!(t.id==='bsl'&&satir.size<3))out.push(`iki satıra bölünen yazı: ${ad(t)}`);}
  const cv=document.createElement('canvas').getContext('2d');
  const sigar=(el,yazi,ne)=>{const s=getComputedStyle(el);cv.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;const yer=el.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),w=cv.measureText(yazi).width;if(w>yer+1)out.push(`kesik ${ne}: "${yazi}" ${Math.round(w)}>${Math.round(yer)} px`);};
  const hq=document.querySelector('.top #hq');if(gor(hq))sigar(hq,hq.placeholder,'arama yazısı');
  const sl=document.querySelector('.top #sitelang');if(gor(sl)&&sl.selectedOptions[0])sigar(sl,sl.selectedOptions[0].text,'dil adı');
  return [...new Set(out)];
}

// Tarih ve saat kutuları (Tuna 23.12.2026, iPhone: Gidiş ve Dönüş kutuları iç içe girdi). iPhone, appearance:none verilmeyen
// kutuya kendi en az genişliğini ve content-box ölçüsünü zorlar; Chromium'da görülmediği için burada taklit edilir.
function tarihBak(){
  const out=[],de=document.documentElement;document.querySelectorAll('details').forEach(d=>d.open=true);
  const gor=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';};
  const k=[...document.querySelectorAll('input[type=date],input[type=time]')].filter(gor);
  for(const e of k)if(getComputedStyle(e).appearance!=='none'){e.style.setProperty('box-sizing','content-box','important');e.style.setProperty('min-width',e.type==='date'?'145px':'95px','important');}
  const ad=e=>e.id?'#'+e.id:'.'+e.className;
  for(const e of k){const r=e.getBoundingClientRect();
    if(r.right>de.clientWidth+1||r.left<-1)out.push('tarih kutusu ekrandan taşıyor: '+ad(e));
    let u=e.parentElement;while(getComputedStyle(u).display==='inline')u=u.parentElement;const c=u.getBoundingClientRect();
    if(r.right>c.right+1||r.left<c.left-1)out.push('tarih kutusu yerinden taşıyor: '+ad(e));
    if(r.height<40)out.push(`tarih kutusu alçak (${Math.round(r.height)} px): ${ad(e)}`);
    for(const f of k)if(f!==e){const q=f.getBoundingClientRect();if(Math.min(r.right,q.right)-Math.max(r.left,q.left)>1&&Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)>1)out.push('tarih kutuları üst üste: '+[ad(e),ad(f)].sort().join(' ↔ '));}}
  return {n:k.length,out:[...new Set(out)]};
}

(async()=>{
  const t0=Date.now(),b=await chromium.launch(),bulgu=new Map();let n=0;
  // iOS 16.4 öncesi Safari geriye bakan düzenli ifadeyi tanımaz ve bütün betiği durdurur
  const fs=require('fs');for(const k of ['app','app/m'])for(const d of fs.readdirSync(k))if(/\.(js|html)$/.test(d)&&/\(\?<[=!]/.test(fs.readFileSync(`${k}/${d}`,'utf8')))bulgu.set('eski iPhone betiği okuyamaz: (?<= ya da (?<!',[`${k}/${d}`]);
  const is=[];for(const L of LANGS)for(const P of PAS)for(const s of SAYFA)is.push([L,P,s]);
  const isci=async()=>{for(let j;j=is.shift();){const [L,P,s]=j;
    const ctx=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block',colorScheme:P==='TR'?'dark':'light'});
    await ctx.addInitScript(p=>{try{localStorage.setItem('vt-cerez','0');if(p)localStorage.setItem('vt-rota',JSON.stringify({from:p,to:'',sel:1}))}catch(e){}},P);
    const p=await ctx.newPage();const u=`/${L}${s}`;
    const r=await p.goto(BASE+u,{waitUntil:'load',timeout:30000}).catch(()=>null);
    if(!r||r.status()>=400){bulgu.set('sayfa açılmadı',[u]);await ctx.close();continue;}
    await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
    for(const w of EN){await p.setViewportSize({width:w,height:800});
      for(const ara of w>=768?[0,1]:[0]){ // büyüteçle açılan arama kutusu da ölçülür
        if(ara){const v=await p.evaluate(()=>{const d=document.querySelector('.top .hsbtn');if(!d||getComputedStyle(d).display==='none')return 0;document.body.classList.add('hsopen');return 1;});if(!v)continue;}
        await p.waitForTimeout(60);n++;
        for(const x of await p.evaluate(bak)){if(!bulgu.has(x))bulgu.set(x,[]);bulgu.get(x).push(`${u} ${P||'pasaportsuz'} @${w}${ara?' arama açık':''}`);}
        if(ara)await p.evaluate(()=>document.body.classList.remove('hsopen'));}}
    await ctx.close();}};
  await Promise.all([1,2,3,4].map(isci));
  // Araç sayfası: çerçeve ilk ekranda başlar (23.12.2026: başlık ekranı doldurup aracı aşağı itmişti)
  for(const [w,h] of [[390,800],[1512,800]]){const p=await b.newPage({viewport:{width:w,height:h}});
    await p.addInitScript(()=>{try{localStorage.setItem('vt-cerez','0')}catch(e){}});
    for(const s of ['vize','seyahatim','havalimani','etias-eta']){const u=`/${LANGS[0]}/${s}/`;n++;
      await p.goto(BASE+u,{waitUntil:'load',timeout:30000}).catch(()=>null);
      const c=await p.waitForSelector('main iframe, body iframe',{timeout:10000}).catch(()=>null),k=c&&await c.boundingBox();
      const x=!k?'araç çerçevesi yok':k.y>h*.75?'araç ilk ekranda görünmüyor':'';
      if(x){if(!bulgu.has(x))bulgu.set(x,[]);bulgu.get(x).push(`${u} @${w}${k?` (${Math.round(k.y)} px)`:''}`);}}
    await p.close();}
  // Tarih kutusu olan sayfalar, telefonda
  for(const L of ['tr','ar'].filter(l=>LANGS.includes(l)))for(const w of [360,390,430]){
    const ctx=await b.newContext({viewport:{width:w,height:800},serviceWorkers:'block'});
    await ctx.addInitScript(()=>{try{localStorage.setItem('vt-cerez','0');localStorage.setItem('vt-rota',JSON.stringify({from:'TR',to:'',sel:1}))}catch(e){}});
    const p=await ctx.newPage();
    for(const s of ['/','/ulke-it/','/passport-validity/','/seyahatim/','/havalimani/',...(L==='tr'?['/ulke-it/roma/','/schengen-90-180/','/trip-budget/','/world-events/']:[])]){const u=`/${L}${s}`;n++;
      await p.goto(BASE+u,{waitUntil:'load',timeout:30000}).catch(()=>null);
      if(s==='/seyahatim/'){const f=await p.waitForSelector('main iframe, body iframe',{timeout:10000}).then(x=>x.contentFrame()).catch(()=>null);if(f)await f.click('#addb',{timeout:8000}).catch(()=>{});}
      if(s==='/')await p.evaluate(()=>{const g=document.getElementById('gdpl');if(g&&g.hidden)document.getElementById('gdpb').click();}).catch(()=>null);
      let say=0,x=[];for(let i=0;i<20&&!say;i++){await p.waitForTimeout(250);for(const f of p.frames()){const r=await f.evaluate(tarihBak).catch(()=>null);if(r){say+=r.n;x.push(...r.out);}}}
      if(!say)x.push('beklenen tarih kutusu görünmedi');
      for(const y of x){if(!bulgu.has(y))bulgu.set(y,[]);bulgu.get(y).push(`${u} @${w}`);}}
    await ctx.close();}
  await b.close();
  const l=[...bulgu].sort((a,b)=>b[1].length-a[1].length);
  console.log(`# Üst menü testi\n\n${n} görünüm · ${Math.round((Date.now()-t0)/1000)} sn · ${l.length?`**${l.length} sorun**`:'**temiz**'}\n`);
  for(const [x,y] of l.slice(0,60))console.log(`- ${x}\n  ${y.length} görünüm, ör. ${y.slice(0,3).join(', ')}`);
  process.exit(l.length?1:0);
})();
