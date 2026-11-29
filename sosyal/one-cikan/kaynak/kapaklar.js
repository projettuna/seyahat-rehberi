// Öne çıkan hikaye kapakları: node kapaklar.js → ../<ad>.png (1080x1920, simge ortadaki daire içinde)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const S='fill="none" stroke="#0b5cad" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"';
const MARK=`<svg viewBox="0 0 64 64" width="560" height="560"><defs><clipPath id="u0"><circle cx="32" cy="32" r="30"/></clipPath></defs><g clip-path="url(#u0)"><rect width="64" height="64" fill="#cfe4f7"/><circle cx="22" cy="23" r="7.5" fill="#e0773a"/><rect y="36" width="64" height="28" fill="#0b5cad"/><path d="M0 46 q8 -4 16 0 t16 0 t16 0 t16 0" fill="none" stroke="#5fa3e0" stroke-width="2"/></g><path d="M18 35 L28.5 45 L47 20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ikon=(ic)=>`<svg viewBox="0 0 200 200" width="440" height="440">${ic}</svg>`;
const K={
 // pasaport: kapak + küre
 vize: ikon(`<rect x="45" y="25" width="110" height="150" rx="12" ${S}/><circle cx="100" cy="88" r="30" ${S}/><path d="M70 88h60M100 58c-14 16-14 44 0 60M100 58c14 16 14 44 0 60" ${S} stroke-width="5"/><path d="M75 145h50" ${S}/>`),
 // yol: perspektif yol + şerit
 yol: ikon(`<path d="M75 25 L35 175 M125 25 L165 175" ${S}/><path d="M100 35v20M100 80v25M100 130v30" ${S} stroke-width="8"/><circle cx="160" cy="45" r="14" fill="#e0773a"/>`),
 // gümrük: bavul
 gumruk: ikon(`<rect x="35" y="65" width="130" height="100" rx="14" ${S}/><path d="M78 65V45a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v20M70 65v100M130 65v100" ${S}/>`),
 // sahte site: tarayıcı penceresi + onay tiki
 'sahte-site': ikon(`<rect x="25" y="40" width="150" height="120" rx="12" ${S}/><path d="M25 70h150" ${S}/><circle cx="45" cy="55" r="4" fill="#0b5cad"/><circle cx="60" cy="55" r="4" fill="#0b5cad"/><path d="M72 115l20 20 38-45" fill="none" stroke="#e0773a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`),
 hakkimizda: MARK
};
(async()=>{
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 const out=path.join(__dirname,'..');
 for(const [ad,svg] of Object.entries(K)){
  const bg=ad==='hakkimizda'?'#faf8f4':'#cfe4f7';
  await p.setContent(`<html><body style="margin:0;width:1080px;height:1920px;background:${bg};display:flex;align-items:center;justify-content:center">${svg}</body></html>`);
  await p.screenshot({path:path.join(out,`kapak-${ad}.png`)});
 }
 await b.close();
})();
