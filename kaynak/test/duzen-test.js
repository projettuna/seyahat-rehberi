// VeroTrip görsel düzen testi (Test ve Nöbet; bulgular Tasarım'a).
// 11 dil × 360/768/1024/1280/1440 px: metin kesilmesi (…/line-clamp), kırpılan taşma, üst üste binen metinler,
// sayfanın yatayda taşması, çok küçük logo. Kullanım: depo kökünde `python3 -m http.server 8765` açıkken
//   node kaynak/test/duzen-test.js     (HIZLI=1 → tr, es, ar, de)
// Çıktı: duzen-sonuc.md, duzen-sonuc.json; hata varsa çıkış kodu 1.
const {chromium}=require('playwright');
const fs=require('fs');
const BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,'');
const ALL=['tr','en','de','fr','nl','es','it','ru','ar','zh','ja'];
const PARCA=/^\d+\/\d+$/.test(process.env.PARCA||'')?process.env.PARCA.split('/').map(Number):null; // PR'da paralel parça (test.yml)
const LANGS=process.env.HIZLI?['tr','es','ar','de']:PARCA?ALL.filter((_,k)=>k%PARCA[1]===PARCA[0]-1):ALL;
const WIDTHS=[360,768,1024,1280,1440];
const BILINEN=(()=>{try{return JSON.parse(fs.readFileSync(require('path').join(__dirname,'bilinen-sorunlar.json'),'utf8')).sorunlar||[]}catch(e){return[]}})();
const PAGES=(process.env.SAYFALAR||'/,/ulkeler/,/fiyat/,/ulke-de/,/sihirbaz/,/seyahatim/').split(',');

// Sayfada (ve modül iframe'lerinde) düzen sorunlarını bulur
function denetle(){
  const out=[];
  const ad=e=>{const t=(e.innerText||e.textContent||'').trim().replace(/\s+/g,' ').slice(0,40);return `${e.tagName.toLowerCase()}${e.id?'#'+e.id:''}${e.classList[0]?'.'+e.classList[0]:''} "${t}"`;};
  const gizli=e=>{if(e.closest&&e.closest('details:not([open])')&&!e.closest('summary'))return true;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const s=getComputedStyle(x);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return true;if(x.classList.contains('vh')||x.classList.contains('skip')||x.classList.contains('sr-only'))return true;}return false;};
  const tara=(doc,yer)=>{
    const win=doc.defaultView;
    // 1) Kesilen metin: ellipsis ya da line-clamp ile kesilmiş, ya da overflow:hidden içinde kırpılmış metin
    for(const e of doc.querySelectorAll('body *')){
      if(!e.firstChild||e.offsetParent===null&&getComputedStyle(e).position!=='fixed')continue;
      const s=win.getComputedStyle(e);
      const metinli=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
      if(!metinli||['INPUT','SELECT','TEXTAREA','OPTION'].includes(e.tagName))continue;
      if(gizli(e))continue;
      const yatay=e.scrollWidth>e.clientWidth+1,dikey=e.scrollHeight>e.clientHeight+2;
      if(s.textOverflow==='ellipsis'&&yatay)out.push(`${yer}kesilmiş metin (…): ${ad(e)} ${e.scrollWidth}>${e.clientWidth}px`);
      else if(s.webkitLineClamp&&s.webkitLineClamp!=='none'&&dikey)out.push(`${yer}kesilmiş metin (satır sınırı): ${ad(e)}`);
      else if((s.overflowX==='hidden'||s.overflow==='hidden'||s.overflowX==='clip')&&yatay&&e.clientWidth>0)out.push(`${yer}kırpılan metin: ${ad(e)} ${e.scrollWidth}>${e.clientWidth}px`);
    }
    // 2) Üst üste binen metinler: farklı öğelerin metin kutuları kesişiyor
    // Taşmayı gizleyen atalar (overflow:hidden, line-clamp) metnin görünen kısmını sınırlar
    const kirpma=e=>{let c={left:-1e9,top:-1e9,right:1e9,bottom:1e9};for(let x=e;x&&x!==doc.body;x=x.parentElement){const s=win.getComputedStyle(x);if(s.overflowX!=='visible'||s.overflowY!=='visible'){const r=x.getBoundingClientRect();c={left:Math.max(c.left,r.left),top:Math.max(c.top,r.top),right:Math.min(c.right,r.right),bottom:Math.min(c.bottom,r.bottom)};}}return c;};
    const kes=(b,c)=>{const l=Math.max(b.left,c.left),t=Math.max(b.top,c.top),r=Math.min(b.right,c.right),bt=Math.min(b.bottom,c.bottom);return r-l>0&&bt-t>0?{left:l,top:t,right:r,bottom:bt,width:r-l,height:bt-t}:null;};
    const sabitK=new Map();const sabit=e=>{if(sabitK.has(e))return sabitK.get(e);let v=null;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const p=win.getComputedStyle(x).position;if(p==='fixed'||p==='sticky'){v=x;break;}}sabitK.set(e,v);return v;};
    const kutu=[];const w=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);let n;
    while(n=w.nextNode()){const e=n.parentElement;if(!e||!n.textContent.trim()||gizli(e))continue;if(e.closest('script,style,noscript,select,option,svg'))continue;
      const r=doc.createRange();r.selectNodeContents(n);const kirp=kirpma(e);for(const b0 of r.getClientRects()){const b=kes(b0,kirp);if(!b||b.width<3||b.height<3)continue;kutu.push({e,b});}}
    kutu.sort((a,b)=>a.b.top-b.b.top);
    const goruldu=new Set();
    for(let i=0;i<kutu.length;i++){const A=kutu[i];for(let j=i+1;j<kutu.length&&kutu[j].b.top<A.b.bottom;j++){const B=kutu[j];
      if(A.e===B.e||A.e.contains(B.e)||B.e.contains(A.e))continue;
      if(sabit(A.e)!==sabit(B.e))continue;// sabit üst/alt çubuk altından kayan içerik normal
      const x=Math.min(A.b.right,B.b.right)-Math.max(A.b.left,B.b.left),y=Math.min(A.b.bottom,B.b.bottom)-Math.max(A.b.top,B.b.top);
      if(x<=2||y<=2)continue;
      const kucuk=Math.min(A.b.width*A.b.height,B.b.width*B.b.height);if(x*y<0.25*kucuk)continue;
      const k=[ad(A.e),ad(B.e)].sort().join('|');if(goruldu.has(k))continue;goruldu.add(k);
      out.push(`${yer}üst üste binen metin: ${[ad(A.e),ad(B.e)].sort().join(' ↔ ')}`);}}
    // 3) Yatay taşma
    if(doc.documentElement.scrollWidth>doc.documentElement.clientWidth+1)out.push(`${yer}sayfa yatayda taşıyor: ${doc.documentElement.scrollWidth}>${doc.documentElement.clientWidth}px`);
    // 4) Telefonda yatay kayan menü olmaz (Tuna 5.12: bölüm menüsü tek bakışta görünmeli)
    if(innerWidth<=480)for(const e of doc.querySelectorAll('nav,.jump,.cjump,[role=tablist]')){if(e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1)out.push(`${yer}telefonda yatay kayan menü: ${ad(e)} ${e.scrollWidth}>${e.clientWidth}px`);}
    // 5) Telefonda dip dibe kutular (Tuna 5.12 "çok dip dibe"): zemini ya da çerçevesi olan iki kutu arasında en az 6 px boşluk
    if(innerWidth<=480){const kutuMu=e=>{const s=win.getComputedStyle(e);if(s.position==='fixed'||s.position==='absolute'||s.position==='sticky')return false;const bg=s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='transparent';return bg||parseFloat(s.borderTopWidth)>0||parseFloat(s.borderBottomWidth)>0;};
      const kk=[...doc.querySelectorAll('#view *, main *')].filter(e=>{if(gizli(e)||e.closest('table'))return false;const r=e.getBoundingClientRect();return r.height>18&&r.width>40&&kutuMu(e);});
      const dip=new Set();
      for(const A of kk){const a=A.getBoundingClientRect();for(const B of kk){if(A===B||A.contains(B)||B.contains(A))continue;const b=B.getBoundingClientRect();const g=b.top-a.bottom,x=Math.min(a.right,b.right)-Math.max(a.left,b.left);
        if(g>-0.5&&g<6&&x>20){const k=ad(A)+' → '+ad(B);if(!dip.has(k)){dip.add(k);out.push(`${yer}telefonda dip dibe kutular (${g.toFixed(0)} px): ${k}`);}}}}}
  };
  tara(document,'');
  document.querySelectorAll('iframe').forEach(f=>{try{f.contentDocument&&tara(f.contentDocument,'modül: ')}catch(e){}});
  // 4) Logo: masaüstünde en az 28 px yüksek, mobilde en az 24 px
  const logo=document.querySelector('.brand .mark, .brand svg, .brand img');
  if(logo){const h=logo.getBoundingClientRect().height,lim=innerWidth>=1024?28:24;if(h<lim)out.push(`logo çok küçük: ${Math.round(h)}px (en az ${lim}px)`);}
  return out;
}

(async()=>{
  const t0=Date.now();const b=await chromium.launch();
  const bulgu=new Map();// sorun → [yerler]
  let sayi=0;
  for(const wd of WIDTHS){
    const ctx=await b.newContext({viewport:{width:wd,height:wd<768?800:900},isMobile:wd<768,hasTouch:wd<768,serviceWorkers:'block'});
    await ctx.addInitScript(()=>{try{localStorage.setItem('vt-cerez','0')}catch(e){}});
    const p=await ctx.newPage();
    for(const L of LANGS)for(const s of PAGES){
      const u=`/${L}${s}`;
      const r=await p.goto(BASE+u,{waitUntil:'load',timeout:30000}).catch(()=>null);if(!r||r.status()>=400)continue;
      await p.waitForTimeout(400);sayi++;
      for(const x of await p.evaluate(denetle)){if(!bulgu.has(x))bulgu.set(x,[]);bulgu.get(x).push(`${u} @${wd}`);}
    }
    await ctx.close();
  }
  await b.close();
  const hepsi=[...bulgu].sort((a,b)=>b[1].length-a[1].length);
  const bil=hepsi.filter(([x])=>BILINEN.some(b=>x.includes(b.anahtar)));
  const liste=hepsi.filter(([x])=>!BILINEN.some(b=>x.includes(b.anahtar)));
  const sure=Math.round((Date.now()-t0)/1000);
  let md=`# VeroTrip görsel düzen testi\n\n${new Date().toISOString().slice(0,16).replace('T',' ')} UTC · ${LANGS.length} dil × ${WIDTHS.join('/')} px · ${sayi} görünüm · ${sure} sn · sorumlu: Tasarım\n\n`;
  md+=liste.length?`**${liste.length} düzen sorunu bulundu.**\n\n`+liste.slice(0,80).map(([s,y])=>`- ${s}\n  ${y.length} görünümde, ör. ${y.slice(0,4).join(', ')}`).join('\n')+(liste.length>80?`\n- … ve ${liste.length-80} sorun daha`:'')+'\n':'**Düzen sorunu yok.**\n';
  if(bil.length)md+=`\n## Bilinen sorunlar (uyarı, PR'ı düşürmez): ${bil.length}\n\n`+bil.slice(0,30).map(([x,y])=>`- ${x} (${y.length} görünüm)`).join('\n')+'\n';
  fs.writeFileSync('duzen-sonuc.md',md);fs.writeFileSync('duzen-sonuc.json',JSON.stringify(liste.map(([s,y])=>({sorun:s,yerler:y})),null,1));
  console.log(md);process.exit(liste.length?1:0);
})();
