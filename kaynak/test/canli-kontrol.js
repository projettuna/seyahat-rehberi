// VeroTrip canlı kontrol (Test ve Nöbet): yayından sonra verotrip.com'u gerçek tarayıcıyla açar,
// istenen sayfa × dil × genişlik için ekran görüntüsü ve rapor.json üretir.
// Ortam: BASE (varsayılan https://verotrip.com), SAYFALAR ("/,/kara-yolu/"), DILSIZ_YOLLAR ("/gom/"; dil öneki olmayan), DILLER ("tr,en,de,ar"), GENISLIKLER ("390,1440"), CIKTI ("canli").
// Her görünümde: HTTP durumu, JS hatası, kırık görsel, yatay taşma (sayfa + modül), kesilen metin (…), logo boyu.
// Sorun varsa çıkış kodu 1 (Actions kırmızı); görüntüler ve rapor her durumda artifact olarak yüklenir.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const liste=(v,d)=>(v||d).split(',').map(s=>s.trim()).filter(Boolean);
const BASE=(process.env.BASE||'https://verotrip.com').replace(/\/$/,'');
const SAYFALAR=liste(process.env.SAYFALAR,'/,/ulkeler/,/rehberler/').map(s=>('/'+s.replace(/^\/+/,'')).replace(/([^/])$/,'$1/'));
// Dil öneki olmayan yollar (ör. /gom/): dil başına değil bir kez açılır, lang denetimi yapılmaz
// Sorgu dizgesi olabilir (ör. /gom/?p=TR&h=JP&l=tr); o zaman sona / eklenmez
const DILSIZ=liste(process.env.DILSIZ_YOLLAR,' ').map(s=>'/'+s.replace(/^\/+/,'')).map(s=>s.includes('?')?s:s.replace(/([^/])$/,'$1/'));
const DILLER=liste(process.env.DILLER,'tr,en,de,ar').filter(l=>/^[a-z]{2}$/.test(l));
const GEN=liste(process.env.GENISLIKLER,'390,1440').map(Number).filter(n=>n>=280&&n<=2560);
const OUT=process.env.CIKTI||'canli';
fs.mkdirSync(OUT,{recursive:true});

function olc(){
  const r={tasma:[],kesik:[],kirikGorsel:[],logo:null};
  const tara=(doc,yer)=>{const e=doc.documentElement;if(e.scrollWidth>e.clientWidth+1)r.tasma.push(`${yer}${e.scrollWidth}>${e.clientWidth}px`);
    for(const x of doc.querySelectorAll('body *')){if(!x.firstChild||x.offsetParent===null)continue;const s=getComputedStyle(x);
      if(s.textOverflow==='ellipsis'&&x.scrollWidth>x.clientWidth+1)r.kesik.push(`${yer}${x.tagName.toLowerCase()}${x.className&&typeof x.className=='string'?'.'+x.className.split(' ')[0]:''} "${(x.innerText||'').trim().slice(0,40)}"`);}
    for(const i of doc.querySelectorAll('img'))if(i.complete&&i.naturalWidth===0&&i.getAttribute('src'))r.kirikGorsel.push(i.currentSrc||i.src);};
  tara(document,'');document.querySelectorAll('iframe').forEach(f=>{try{f.contentDocument&&tara(f.contentDocument,'modül: ')}catch(e){}});
  const l=document.querySelector('.brand .mark, .brand svg, .brand img');if(l)r.logo=Math.round(l.getBoundingClientRect().height);
  const h=[...document.querySelectorAll('[style*="background-image"]')].find(e=>e.getBoundingClientRect().top<600&&e.getBoundingClientRect().width>300);
  r.girisFoto=h?(h.style.backgroundImage.match(/url\("?([^")]+)/)||[])[1]||'':'';
  if(!r.girisFoto){const i=[...document.querySelectorAll('img')].find(e=>e.naturalWidth>300&&e.getBoundingClientRect().top<700);if(i)r.girisFoto=i.currentSrc||i.src;}
  r.baslik=document.title;r.lang=document.documentElement.lang;r.dir=document.documentElement.dir||'ltr';
  return r;
}

(async()=>{
  const b=await chromium.launch();const sonuc=[];let sorun=0;
  // Yayın bitmeden koşmamak için: BEKLENEN_SW (boşsa depodaki sw.js) canlıda görünene kadar 30 sn'de bir, en fazla BEKLE_SN (600) bekle
  const swOku=async()=>{try{const r=await fetch(BASE+'/sw.js?t='+Date.now(),{cache:'no-store'});const t=await r.text();return((t.match(/SURUM\s*=\s*"([^"]+)"/)||[])[1])||(t.match(/vt-[0-9a-z-]+/)||[''])[0];}catch(e){return'okunamadı: '+String(e.message||e).split('\n')[0].slice(0,80);}};
  // Beklenen sürüm: BEKLENEN_SW; boşsa depodaki sw.js. sw.js'de __SURUM__ varsa (yayin.yml yazar) canlıda vt-<tarih>-<GITHUB_SHA ilk 7> beklenir.
  let beklenen=process.env.BEKLENEN_SW||'';const sha7=(process.env.YAYIN_SHA||process.env.GITHUB_SHA||'').slice(0,7);
  if(!beklenen){try{const t=fs.readFileSync(path.join(__dirname,'..','..','sw.js'),'utf8');beklenen=/"__SURUM__"/.test(t)?(sha7?'*-'+sha7:''):((t.match(/SURUM\s*=\s*"([^"]+)"/)||[])[1]||'');}catch(e){}}
  // Yayından sonra otomatik koşuda (workflow_run) bu arada daha yeni bir yayın canlıya çıkmış olabilir:
  // canlı sürümün commit'i beklenen commit'i içeriyorsa (git ata kontrolü) yayın canlıya ulaşmış sayılır.
  const icerir=sw=>{const m=String(sw).match(/-([0-9a-f]{7})$/);if(!m||!sha7)return false;try{require('child_process').execSync(`git merge-base --is-ancestor ${sha7} ${m[1]}`,{stdio:'ignore'});return true;}catch(e){return false;}};
  const uyar=sw=>beklenen.startsWith('*-')?(sw.endsWith(beklenen.slice(1))||icerir(sw)):sw===beklenen;
  let sw=await swOku();const t0=Date.now(),sinir=(+process.env.BEKLE_SN||600)*1000;
  while(beklenen&&!uyar(sw)&&Date.now()-t0<sinir){console.log(`canlı sw ${sw}, beklenen ${beklenen}; 30 sn sonra yeniden`);await new Promise(r=>setTimeout(r,30000));sw=await swOku();}
  const swUyumsuz=!!beklenen&&!uyar(sw);if(swUyumsuz)console.log(`UYARI: ${Math.round((Date.now()-t0)/1000)} sn sonra canlı sw hâlâ ${sw}, beklenen ${beklenen}`);
  // security.txt (.well-known gizli klasör; Actions yayınında kaybolmamalı)
  let guvenlikTxt=0;try{guvenlikTxt=(await fetch(BASE+'/.well-known/security.txt',{cache:'no-store'})).status;}catch(e){}
  if(guvenlikTxt!==200){sorun++;console.log('SORUN: /.well-known/security.txt HTTP '+guvenlikTxt);}
  // Cep rehberi PDF'leri (22.12.2026): her dilde düğmelerin bağlandığı sürüm dosyalarından ikisi (ilk ve son) ve eski /pdf/ adresi açılmalı
  const pdf=[];try{const oku=async y=>(await fetch(BASE+'/veri/ulke-rehber/'+y,{cache:'no-store'})).json(),x=await oku('pdf.json'),{sehir,hazir}=require('../rehber/pdf-hazir.js');
    // Depo canlıdan yeni olabilir: canlıda henüz olmayan şehrin dosyası beklenmez
    const canli=new Set((await oku('sehirler.json')).sehirler.map(s=>s.iso+':'+s.id));
    for(const l of Object.keys(x).filter(k=>k!=='eksik')){const d=require('child_process').execFileSync('node',['kaynak/rehber/pdf-uret.js'],{cwd:path.join(__dirname,'..','..'),env:{...process.env,LISTE:'2',DIL:l,SURUMLU:'1'},encoding:'utf8'}).split('\n').filter(Boolean).map(s=>s.split(' ')).filter(([i,d])=>{const c=sehir(i,d,l);return hazir(x,l,i,c)&&(!c||canli.has(i+':'+c));});
      if(d.length)for(const k of new Set([d[0][1],d[d.length-1][1]]))pdf.push('https://github.com/projettuna/seyahat-rehberi/releases/download/cep-'+l+'/'+k);}
    if(!pdf.length){sorun++;console.log('SORUN: canlıda hazır cep rehberi yok (pdf.json boş)');}
    for(const u of [...pdf,BASE+'/pdf/en/gr-atina.pdf']){let s=0;for(let k=0;k<2&&s!==200&&s!==206;k++){if(k)await new Promise(r=>setTimeout(r,10000));s=await fetch(u,{headers:{range:'bytes=0-9'}}).then(r=>r.status,()=>0);}if(s!==200&&s!==206){sorun++;console.log('SORUN: cep rehberi '+u+' HTTP '+s);}}
    console.log('Cep rehberi: '+pdf.length+' dosya denendi');}catch(e){sorun++;console.log('SORUN: cep rehberi denetimi: '+e.message.slice(0,150));}
  // Google'ın gördüğü ham HTML (22.12.2026, dizin.js ön çizimi): betik çalışmadan içerik ve sayfanın dilinde kabuk olmalı
  const HAM=[['/',400],['/en/ulke-at/',2500],['/en/ulke-at/viyana/',2500],['/en/sihirbaz-at/',500],['/en/esim/',900],['/de/tavsiye/',400],['/ar/saglik/',600],['/ja/pasaport/',400],['/en/hakkimizda/',1500],['/en/guides/rome-with-kids/',1500]];const ham=[];
  for(const [u,enAz] of HAM){let h='';try{h=await(await fetch(BASE+u,{cache:'no-store'})).text();}catch(e){}
    const g=h.replace(/^[\s\S]*?<body/,'<body').replace(/<div class="foot">[\s\S]*$/,'').replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,'');
    const s=[];if(g.length<enAz)s.push(`ham HTML'de ${g.length} harf (en az ${enAz})`);if(!/^\/tr\//.test(u)&&h.includes('İçeriğe geç'))s.push('kabuk Türkçe');if(/<meta name="robots"[^>]*noindex/.test(h))s.push('noindex');
    ham.push({u,harf:g.length,s});if(s.length){sorun+=s.length;console.log('SORUN: '+u+' '+s.join(' · '));}}
  for(const w of GEN){
    const mob=w<768;const ctx=await b.newContext({viewport:{width:w,height:mob?844:900},isMobile:mob,hasTouch:mob,serviceWorkers:'block'});
    await ctx.addInitScript(()=>{try{localStorage.setItem('vt-cerez','0')}catch(e){}});
    const p=await ctx.newPage();let hata=[];p.on('pageerror',e=>hata.push(e.message.split('\n')[0].slice(0,150)));
    const hedefler=[...DILLER.flatMap(L=>SAYFALAR.map(s=>({L,u:`/${L}${s}`}))),...DILSIZ.map(u=>({L:null,u}))];
    for(const {L,u} of hedefler){
      hata=[];const ad=`${(L||'kok')+u.replace(/[^A-Za-z0-9-]/g,'_')}${w}`.replace(/_+/g,'_');
      // Geçici 5xx ya da açılamama (CDN/yayın anı): 10 sn sonra bir kez yeniden dene; ikincisi de kötüyse sorun sayılır, ilk deneme uyarı olarak rapora yazılır
      let durum=0,ilk=null;
      for(let deneme=0;deneme<2;deneme++){let hataMetni='';durum=0;
        try{const r=await p.goto(BASE+u,{waitUntil:'load',timeout:45000});durum=r?r.status():0;}catch(e){hataMetni='açılmadı: '+e.message.split('\n')[0].slice(0,100);}
        if(durum>0&&durum<500&&!hataMetni)break;
        if(deneme===0){ilk=hataMetni||`HTTP ${durum}`;hata=[];await p.waitForTimeout(10000);}else if(hataMetni)hata.push(hataMetni);}
      await p.waitForTimeout(800);
      // Tembel yüklenen görselleri tetikle: sayfayı (ve modül iframe'lerini) aşağı kaydır, sonra tüm img'lerin yüklenmesini bekle (en fazla 10 sn)
      await p.evaluate(async()=>{const docs=[document,...[...document.querySelectorAll('iframe')].map(f=>{try{return f.contentDocument}catch(e){return null}}).filter(Boolean)];
        for(const d of docs)for(const i of d.querySelectorAll('img[loading=lazy]'))i.loading='eager';
        const h=document.documentElement.scrollHeight;for(let y=0;y<h;y+=innerHeight*0.8){scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}scrollTo(0,0);
        const t0=Date.now();while(Date.now()-t0<10000){if(docs.every(d=>[...d.querySelectorAll('img')].every(i=>!i.getAttribute('src')||i.complete)))break;await new Promise(r=>setTimeout(r,200));}}).catch(()=>{});
      await p.waitForTimeout(300);
      let m={};try{m=await p.evaluate(olc);}catch(e){hata.push('ölçüm: '+e.message.split('\n')[0].slice(0,100));}
      await p.screenshot({path:path.join(OUT,ad+'.png')}).catch(()=>{});
      const sorunlar=[];if(durum>=400||durum===0)sorunlar.push(`HTTP ${durum}`);
      if(hata.length)sorunlar.push(...hata.map(h=>'JS: '+h));
      (m.tasma||[]).forEach(x=>sorunlar.push('yatay taşma: '+x));(m.kesik||[]).forEach(x=>sorunlar.push('kesilen metin: '+x));for(const x of (m.kirikGorsel||[])){// yüklenmemiş görünen görseli tarayıcıda bir kez yeniden yükle: açılıp çözülürse geçici (uyarı), yoksa kırık
        let ok=false;try{ok=await p.evaluate(u=>new Promise(res=>{const i=new Image();const t=setTimeout(()=>res(false),15000);i.onload=()=>{clearTimeout(t);res(i.naturalWidth>0)};i.onerror=()=>{clearTimeout(t);res(false)};i.src=u+(u.includes('?')?'&':'?')+'yeniden='+Date.now();}),x);}catch(e){}
        if(ok)(m.geciciGorsel=m.geciciGorsel||[]).push(x);else sorunlar.push('kırık görsel: '+x.replace(BASE,'').slice(0,100));}
      if(m.logo!=null&&m.logo<(w>=1024?28:24))sorunlar.push(`logo küçük: ${m.logo}px`);
      if(L&&m.lang&&m.lang!==L)sorunlar.push(`lang="${m.lang}" (beklenen ${L})`);
      if(ilk)m.yenidenDenendi=ilk;sorun+=sorunlar.length;sonuc.push({sayfa:u,genislik:w,durum,goruntu:ad+'.png',sorunlar,...m});
    }
    await ctx.close();
  }
  await b.close();
  if(swUyumsuz)sorun++;
  const rapor={tarih:new Date().toISOString(),base:BASE,sw,guvenlikTxt,beklenenSw:beklenen,swUyumsuz,sayfalar:SAYFALAR,dilsizYollar:DILSIZ,diller:DILLER,genislikler:GEN,gorunum:sonuc.length,sorun,sonuc};
  fs.writeFileSync(path.join(OUT,'rapor.json'),JSON.stringify(rapor,null,1));
  let md=`# Canlı kontrol\n\n${rapor.tarih.slice(0,16).replace('T',' ')} UTC · ${BASE} · sw ${sw}${beklenen?` (beklenen ${beklenen})`:''} · ${sonuc.length} görünüm\n\n`+(guvenlikTxt!==200?`**/.well-known/security.txt HTTP ${guvenlikTxt}**\n\n`:'')+(swUyumsuz?`**Yayın canlıya ulaşmadı: canlı sw ${sw}, beklenen ${beklenen}.**\n\n`:'');
  const kotu=sonuc.filter(x=>x.sorunlar.length);
  md+=kotu.length?`**${sorun} sorun, ${kotu.length} görünümde.**\n\n`+kotu.map(x=>`- ${x.sayfa} @${x.genislik}px: ${x.sorunlar.slice(0,5).join(' · ')}`).join('\n')+'\n':'**Sorun yok.**\n';
  md+=`\nHam HTML (betiksiz, Google'a giden): ${ham.map(x=>x.u+' '+x.harf+' harf'+(x.s.length?' SORUN: '+x.s.join(', '):'')).join(' · ')}\n`;
  const gecici=sonuc.flatMap(x=>(x.geciciGorsel||[]).map(g=>`${x.sayfa} @${x.genislik}px: ${g.replace(BASE,'')}`));
  const yeniden=sonuc.filter(x=>x.yenidenDenendi&&!x.sorunlar.length).map(x=>`${x.sayfa} @${x.genislik}px: ilk denemede ${x.yenidenDenendi}`);
  if(yeniden.length)md+=`\n## Yeniden denenip açılanlar (uyarı): ${yeniden.length}\n\n`+yeniden.map(g=>`- ${g}`).join('\n')+'\n';
  if(gecici.length)md+=`\n## Geçici görseller (uyarı): ${gecici.length}\n\nTarayıcıda ilk denemede yüklenmedi, ikinci denemede açıldı. Tekrarlıyorsa Tasarım/BT'ye bildirin.\n\n`+gecici.slice(0,40).map(g=>`- ${g}`).join('\n')+'\n';
  md+=`\n| Sayfa | px | HTTP | logo | giriş fotoğrafı |\n|---|---|---|---|---|\n`+sonuc.map(x=>`| ${x.sayfa} | ${x.genislik} | ${x.durum} | ${x.logo??''} | ${(x.girisFoto||'').split('/').pop()} |`).join('\n')+'\n';
  fs.writeFileSync(path.join(OUT,'rapor.md'),md);console.log(md);process.exit(sorun?1:0);
})();
