// Kullanım: node uret.js [gonderi-id]  → ../cikti/<id>/gonderi-N.png (1080x1350, TR+EN iki dilli), hikaye-N.png (1080x1920, yalnızca TR), reels.mp4, aciklama.txt (TR + EN)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const G=JSON.parse(fs.readFileSync(path.join(__dirname,'gonderiler.json'),'utf8'));
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({deviceScaleFactor:1});
  await p.goto('file://'+path.join(__dirname,'sablon.html')); await p.evaluate(()=>document.fonts.ready);
  for(const id of (process.argv[2]?[process.argv[2]]:Object.keys(G))){
    const g=G[id]; g.dil='tr'; const out=path.join(__dirname,'..','cikti',id); fs.mkdirSync(out,{recursive:true});
    const isler=[[g,'post','gonderi'],[g,'story','hikaye']];
    for(const [gg,boy,ad] of isler){
      await p.setViewportSize({width:1080,height:boy==='story'?1920:1350});
      for(let i=0;i<gg.kareler.length;i++){
        await p.evaluate(([g,i,boy])=>window.ciz(g,i,boy),[gg,i,boy]); await p.evaluate(()=>document.fonts.ready);
        await p.screenshot({path:path.join(out,`${ad}-${i+1}.png`)});
      }
    }
    // reels: dikey karelerden 4 sn/kare, 0,5 sn geçiş (TR: hikaye-N, EN: reels-en-kare-N)
    for(const [gg,on,son] of [[g,'hikaye','reels.mp4']]){
    const n=gg.kareler.length, d=4, t=0.5, args=['-y'];
    for(let i=1;i<=n;i++) args.push('-loop','1','-t',String(d),'-i',path.join(out,`${on}-${i}.png`));
    let f='',last='[0:v]';
    for(let i=1;i<n;i++){const o=i===n-1?'[v]':`[x${i}]`; f+=`${last}[${i}:v]xfade=transition=fade:duration=${t}:offset=${i*(d-t)}${o};`; last=o;}
    args.push('-filter_complex',f.replace(/;$/,'')||'[0:v]null[v]','-map','[v]','-r','30','-pix_fmt','yuv420p','-c:v','libx264','-movflags','+faststart',path.join(out,son));
    execFileSync('ffmpeg',args,{stdio:'ignore'});
    }
    if(g.en&&g.aciklama){
      const par=t=>t.split(/\n\s*\n/)[0].trim(), tags=t=>(t.match(/#[^\s#]+/g)||[]);
      const etiket=[...new Set([...tags(g.aciklama),...tags(g.en.aciklama)])].slice(0,8).join(' ');
      const kay=g.kaynak_kisa?`\nKaynak: ${g.kaynak_kisa.tr} · Source: ${g.kaynak_kisa.en}`:'';
      fs.writeFileSync(path.join(out,'aciklama.txt'),`${par(g.aciklama)}\n\n${par(g.en.aciklama)}\n\nverotrip.com${kay}\n\n${etiket}`);
    }
    console.log(id, fs.readdirSync(out).join(' '));
  }
  await b.close();
})();
