// node uret.js <senaryo.json> <cikti.mp4> [t1,t2,...]  (saniyeler verilirse yalnız o kareler <cikti> klasörüne yazılır)
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const fs=require('fs'),os=require('os'),path=require('path');
const [,,sj,out,only]=process.argv,K=__dirname,D=fs.readFileSync(sj,'utf8');
if(/[ğışĞİŞ]/.test(D)) throw new Error('Senaryoda Türkçe metin var: içerik yalnız İngilizce olur');
const F=JSON.parse(fs.readFileSync(path.join(K,'foto/kaynak.json'),'utf8')),C={};
for(const s of JSON.parse(D)) if(s.img){const u=F[s.img];C[s.img]=`${u.yer} · ${u.sahip}, ${u.lisans}, Wikimedia Commons`}
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'reel-'));fs.cpSync(path.join(K,'foto'),dir+'/foto',{recursive:true});
fs.writeFileSync(dir+'/r.html',fs.readFileSync(path.join(K,'motor-v6.html'),'utf8').replace('__DATA__',()=>D).replace('__CRED__',()=>JSON.stringify(C)));
(async()=>{const b=await chromium.launch(),fps=30,ts=only?only.split(',').map(Number):null;
const ac=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+dir+'/r.html',{waitUntil:'networkidle'});
 await p.evaluate(async C=>{await document.fonts.ready;await Promise.all(Object.keys(C).map(k=>{const i=new Image();i.src='foto/'+k+'.jpg';window['_'+k]=i;return i.decode()}))},C);return p};
const p0=await ac(),n=Math.round(await p0.evaluate(()=>window.T)*fps),hedef=ts?out:dir;if(ts)fs.mkdirSync(out,{recursive:true});
const list=ts?ts.map((t,i)=>[t,i]):Array.from({length:n},(_,i)=>[i/fps,i]);let k=0;
await Promise.all([p0,await ac()].map(async p=>{while(k<list.length){const [t,i]=list[k++];await p.evaluate(t=>render(t),t);await p.screenshot({path:`${hedef}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}}));
await b.close();if(!ts)execFileSync('ffmpeg',['-y','-framerate',''+fps,'-i',dir+'/%04d.jpg','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',out],{stdio:'ignore'});fs.rmSync(dir,{recursive:true,force:true})})();
