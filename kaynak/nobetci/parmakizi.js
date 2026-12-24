// Nöbetçi parmak izi (Test ve Nöbet departmanı).
// kaynaklar.json'daki her resmi sayfayı gerçek tarayıcıyla açar, görünen metni sadeleştirir, SHA-256 alır
// ve bir önceki çalıştırmayla karşılaştırır. Değişen sayfalar için kısa bir metin farkı yazar.
// Kullanım: node parmakizi.js <kaynaklar.json> <durum-klasörü>
//   durum-klasörü/parmakizi.json : {id: {hash, tarih, durum, uzunluk}}
//   durum-klasörü/metin/<id>.txt  : son okunan sade metin
//   durum-klasörü/rapor.json      : {tarih, degisen:[{id,url,fark}], okunamayan:[{id,url,neden}], ayni:n}
// "Okunamayan" (WAF, 403, boş sayfa) asla "değişti" sayılmaz; o kayıtlar yerleşik tarayıcıyla okunur.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const [,,LISTE,DURUM]=process.argv;
const liste=JSON.parse(fs.readFileSync(LISTE,'utf8')).kayitlar;
fs.mkdirSync(path.join(DURUM,'metin'),{recursive:true});
const pf=path.join(DURUM,'parmakizi.json');
const eski=fs.existsSync(pf)?JSON.parse(fs.readFileSync(pf,'utf8')):{};
const ENGEL=/access denied|request rejected|attention required|just a moment|captcha|cloudflare|forbidden|bot detection|incapsula|the requested url was rejected|erişim engellendi/i;

// SAAT_SAKLA=1 ("Kaynak oku" iş akışı): açılış saatleri maskelenmez, PDF/XML gibi dosyaların ve kapalı açılır bölümlerin metni de çıkarılır.
// Nöbetçinin günlük turunda kapalıdır; orada amaç yalnız değişikliği yakalamak.
const SAKLA=process.env.SAAT_SAKLA==='1';
function ikili(buf){
  if(SAKLA){
    let t='';
    if(buf.subarray(0,5).toString('latin1')==='%PDF-'){
      try{t=require('child_process').execFileSync('pdftotext',['-layout','-','-'],{input:buf,maxBuffer:64*1024*1024,timeout:60000,stdio:['pipe','pipe','ignore']}).toString('utf8');}catch(e){t='';}
    }else if(/^\s*(<\?xml|[{\[])/.test(buf.subarray(0,200).toString('utf8').replace(/^\uFEFF/,'')))t=buf.toString('utf8');
    t=sade(t);if(t.length>=200)return t.slice(0,2000000);
  }
  return 'ikili dosya sha256:'+crypto.createHash('sha256').update(buf).digest('hex')+' boyut:'+buf.length;
}
// Sayfa metnini sadeleştir: boşluklar, tarih/saat damgaları, sayaçlar gibi her gün değişen gürültüyü at
function sade(t){
  return t.split('\n').map(s=>s.replace(/\s+/g,' ').trim()).filter(s=>s.length>1)
    .filter(s=>!/^(©|copyright)/i.test(s))
    .filter(s=>!/^<(pubDate|lastBuildDate|dc:date|updated|published)>/i.test(s))// RSS/Atom tarih damgaları (içerik değişince başlık/açıklama satırı da değişir)
    .map(s=>SAKLA?s:s.replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g,'#saat#'))
    .join('\n');
}
function fark(a,b){// satır bazlı basit fark: çıkan (-) ve gelen (+) satırlar, en fazla 40
  const A=new Set(a.split('\n')),B=new Set(b.split('\n'));
  const cik=a.split('\n').filter(s=>!B.has(s)),gel=b.split('\n').filter(s=>!A.has(s));
  return [...cik.slice(0,20).map(s=>'- '+s.slice(0,300)),...gel.slice(0,20).map(s=>'+ '+s.slice(0,300))].join('\n')+(cik.length+gel.length>40?`\n… toplam ${cik.length} satır çıktı, ${gel.length} satır geldi`:'');
}
(async()=>{
  const b=await chromium.launch();
  const ctx=await b.newContext({locale:'tr-TR',userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 VeroTrip-Nobetci'});
  const rapor={tarih:new Date().toISOString(),degisen:[],okunamayan:[],yeni:[],ayni:0};
  const yeniDurum={...eski};
  // Paralel okuma (12.12.2026: günde ~1000 kaynak, sıralı okuma 90 dk sınırını aşıyordu).
  // Aynı sunucuya aynı anda tek istek: kaynaklar sunucuya göre gruplanır, her işçi bir grubu sırayla okur.
  const PARALEL=Number(process.env.PARALEL||6),BITIS=Date.now()+Number(process.env.BUTCE_DK||80)*60000;
  const gruplar=new Map();
  for(const k of liste){if(!k.url||!/^https?:/.test(k.url))continue;let h;try{h=new URL(k.url).host}catch(e){h=k.url}(gruplar.get(h)||gruplar.set(h,[]).get(h)).push(k);}
  const sira=[...gruplar.values()].sort((a,b)=>b.length-a.length);
  rapor.atlanan=0;
  // Bir sayfa askıda kalırsa (evaluate/body hiç dönmezse) işçi beklemez: kaynak başına en çok SINIR_SN (2 dk)
  const SINIR=Number(process.env.SINIR_SN||120)*1000;
  const sinirli=k=>{let t;return Promise.race([oku(k),new Promise(r=>{t=setTimeout(()=>{if(!yeniDurum[k.id]||yeniDurum[k.id].son_okuma!==rapor.tarih){rapor.okunamayan.push({id:k.id,url:k.url,neden:'süre sınırında bitmedi (askıda)'});yeniDurum[k.id]={...(eski[k.id]||{}),durum:'okunamadi',son_deneme:rapor.tarih,neden:'süre sınırında bitmedi (askıda)'};}r();},SINIR)})]).finally(()=>clearTimeout(t));};
  // Bekçi: bütçeden 3 dk sonra ne olursa olsun okunanları yaz ve çık (iş 100 dk'da öldürülürse hiçbir şey kaydedilmiyordu)
  setTimeout(()=>{console.log('bekçi: süre doldu, okunanlar yazılıyor');yaz();process.exit(0);},BITIS-Date.now()+180000).unref();
  const isci=async()=>{for(let g;(g=sira.shift());)for(const k of g){if(Date.now()>BITIS){rapor.atlanan++;continue;}await sinirli(k);}};
  await Promise.all(Array.from({length:PARALEL},isci));
  yaz();
  await Promise.race([b.close(),new Promise(r=>setTimeout(r,10000))]);
  process.exit(0);
  async function oku(k){
    const p=await ctx.newPage();let metin='',neden='';
    try{
      // Yavaş sayfaya bir kez daha, yalnız ilk yanıtı bekleyerek şans verilir
      const r=await p.goto(k.url,{waitUntil:'domcontentloaded',timeout:45000}).catch(e=>{if(!/Timeout/.test(String(e)))throw e;return p.goto(k.url,{waitUntil:'commit',timeout:30000}).then(async r=>{await p.waitForTimeout(8000);return r;});});
      await p.waitForLoadState('networkidle',{timeout:15000}).catch(()=>{});
      const st=r?r.status():0;
      const ct=(r&&r.headers()['content-type'])||'';
      if((SAKLA?/pdf|spreadsheet|octet-stream|zip|xml|json/:/pdf|spreadsheet|octet-stream|zip/).test(ct)&&!/xhtml/.test(ct)){const buf=await r.body();metin=ikili(buf);}
      else{
        const al=tum=>p.evaluate(({sec,ac,tum})=>{const root=tum?document.body:(sec&&document.querySelector(sec))||document.querySelector('main,[role=main],#content,article')||document.body;
          // Denetimde sayfadaki kapalı açılır bölümler (akordeon, sekme) de okunur; içerik zaten sayfanın içindedir
          root.querySelectorAll('script,style,noscript,nav,footer,header,iframe'+(ac?'':',[aria-hidden=true]')).forEach(e=>e.remove());
          if(ac)root.querySelectorAll('*').forEach(e=>{const c=getComputedStyle(e);if(c.display==='none')e.style.setProperty('display','block','important');if(c.visibility==='hidden')e.style.setProperty('visibility','visible','important');if(c.overflow==='hidden'&&e.offsetHeight<2&&e.scrollHeight>10)e.style.setProperty('height','auto','important');});
          return root.innerText||''},{sec:k.secici||null,ac:SAKLA,tum});
        metin=sade(await al(false));
        // İçeriği geç gelen ya da ana bölümü boş işaretlenmiş sayfa: biraz bekleyip bütün gövde okunur
        if(st<400&&metin.length<200){await p.waitForTimeout(6000);metin=sade(await al(true));}
        if(st>=400)neden=`HTTP ${st}`;
        else if(metin.length<200)neden=`çok kısa metin (${metin.length} karakter)`;
        else if(ENGEL.test(metin.slice(0,1500))&&metin.length<5000)neden='engel/bot sayfası';
      }
    }catch(e){
      neden=String(e).split('\n')[0].slice(0,120);
      if(/Download is starting/.test(neden)){// PDF/XLSX gibi indirilen dosya: gövdeyi doğrudan al
        try{const r=await ctx.request.get(k.url,{timeout:45000});if(r.ok()){const buf=await r.body();metin=ikili(buf);neden='';}else neden=`HTTP ${r.status()}`;}catch(e2){neden=String(e2).split('\n')[0].slice(0,120);}
      }
    }
    await p.close();
    if(neden){rapor.okunamayan.push({id:k.id,url:k.url,neden});yeniDurum[k.id]={...(eski[k.id]||{}),durum:'okunamadi',son_deneme:rapor.tarih,neden};return;}
    const h=crypto.createHash('sha256').update(metin).digest('hex');
    const mf=path.join(DURUM,'metin',k.id+'.txt');
    const once=eski[k.id];
    if(!once||!once.hash){rapor.yeni.push({id:k.id,url:k.url});}
    else if(once.hash!==h){const onceki=fs.existsSync(mf)?fs.readFileSync(mf,'utf8'):'';rapor.degisen.push({id:k.id,url:k.url,modul:k.modul,konu:k.konu,son_bilinen:k.son_bilinen,fark:fark(onceki,metin)});}
    else rapor.ayni++;
    fs.writeFileSync(mf,metin);
    yeniDurum[k.id]={hash:h,tarih:(once&&once.hash===h)?once.tarih:rapor.tarih,son_okuma:rapor.tarih,durum:'okundu',uzunluk:metin.length};
  }
  function yaz(){
  fs.writeFileSync(pf,JSON.stringify(yeniDurum,null,1));
  fs.writeFileSync(path.join(DURUM,'rapor.json'),JSON.stringify(rapor,null,1));
  console.log(`değişen ${rapor.degisen.length}, okunamayan ${rapor.okunamayan.length}, yeni ${rapor.yeni.length}, aynı ${rapor.ayni}, süre bitince atlanan ${rapor.atlanan}`);
  for(const d of rapor.degisen)console.log('DEĞİŞTİ',d.id,d.url);
  for(const d of rapor.okunamayan)console.log('OKUNAMADI',d.id,d.neden);
  }
})();
