// Tarihli vize kuralı testi (24.12.2026): gezi kutusu, seyahat tarihindeki kuralı söylemeli.
// Hata şuydu: Kuveyt pasaportu, Arnavutluk, Şubat 2027 için "vizesiz, 31 günlük sınıra sığıyor" yazıyordu; 1 Ocak 2027'den beri vize gerekiyor, "31" de "31.12.2026" tarihinden okunmuştu.
// Başlangıcı ileride ya da bitişi olan BÜTÜN kayıtlar denenir; gezi değişimden önce, tam değişimin üstünde ve sonra başlar. Beklenen sonuç veriden hesaplanır:
//   önce: bugünkü kural, uyarı yok | üstünde: bugünkü kural + bitiş uyarısı | sonra: sıradaki kural; o da yoksa "kesin değil" uyarısı, sınır cümlesi yok.
// Ayrıca "her 180 günde 90 gün" kuralında sınır 90 okunur (180 değil) ve hiçbir kayıtta sınır, verideki süreden farklı yazılmaz.
// Kullanım: sunucu açıkken `node kaynak/test/tarihli-vize-test.js`; TAM=1 her kayıt × 11 dil.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const KOK=path.join(__dirname,'../..'),BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,'');
const D11=['tr','en','de','fr','nl','es','it','ru','ar','zh','ja'],oku=f=>JSON.parse(fs.readFileSync(path.join(KOK,f),'utf8'));
const U=oku('veri/gezi-ozet.json'),hata=[],h=(yer,ne)=>hata.push(yer+' | '+ne);
const BUGUN=new Date().toISOString().slice(0,10),ek=(g,n)=>new Date(Date.parse(g+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
const sayi=v=>!v?0:typeof v==='object'?+v.gun||0:/yıl/.test(v)?parseInt(v,10)*365:parseInt(v,10)||0;
const SINIRSIZ=['vize','evize','kosullu_evize','serbest','serbest_dolasim'];
const is=[];let kayit=0;
const PAS=fs.readdirSync(path.join(KOK,'veri/pasaport')).filter(f=>/^[A-Z]{2}\.json$/.test(f)).map(f=>f.slice(0,2)).sort();
// ülke sayfası açılabilen hedefler
const var_=c=>fs.existsSync(path.join(KOK,`en/ulke-${c.toLowerCase()}/index.html`));
for(const p of PAS){const H=oku(`veri/pasaport/${p}.json`).hedefler||{};
  for(const c in H){let v=H[c];const s=v.sonra;
    if(s&&s.gecerli_baslangic<=BUGUN)v={...v,gecerli_bitis:null,sonra:null,...s};
    const ge=v.gecerli_bitis,gb=v.gecerli_baslangic;if(!var_(c)||(ge&&ge<BUGUN)||!(ge||(gb&&gb>BUGUN)))continue;
    kayit++;const dene=(ad,b,e,bek)=>{if(b>BUGUN)is.push({p,c,ad,b,e,...bek});};
    if(gb&&gb>BUGUN)dene('başlangıçtan önce',ek(gb,-6),ek(gb,-3),{yok:1});
    if(ge){dene('bitişten önce',ek(ge,-4),ge,{v});dene('bitişin üstünde',ek(ge,-1),ek(ge,3),{v,uyari:1,not:v.sonra?v.not:null});
      dene('bitişten sonra',ek(ge,1),ek(ge,5),v.sonra?{v:v.sonra,yeni:1,not:v.not}:{yok:1});}}}
// "180 günde 90 gün" kuralı: dönem değil gün sınır sayılır. Türk pasaportunun dönemli bütün kayıtları (Dışişleri metninden) ve öteki pasaportlardan örnekler; gezi sınırı aşar.
const orn=[['US','FR'],['GB','DE'],['JP','ES'],['BR','IT'],['AU','GR']],TRH=oku('veri/pasaport/TR.json').hedefler;
for(const c in TRH)if(TRH[c].sure&&TRH[c].sure.donem)orn.push(['TR',c]);
orn.forEach(([p,c],i)=>{const v=(oku(`veri/pasaport/${p}.json`).hedefler||{})[c],g=v&&sayi(v.sure);
  if(g&&var_(c)&&!SINIRSIZ.includes(v.durum)&&!v.gecerli_bitis)for(const l of p==='TR'?['tr',D11[1+i%10]]:[D11[i%11]])is.push({p,c,l,ad:'sınırı aşan gezi',b:ek(BUGUN,40),e:ek(BUGUN,49+g),v});});
(async()=>{
  const b=await chromium.launch(),atla=new Set(),IS=[];let n=0;
  is.forEach((x,i)=>(x.l?[x.l]:process.env.TAM||x.yeni?D11:[D11[i%11]]).forEach(l=>IS.push({...x,l})));
  // Sayfa kesme işaretini ve boşluğu dile göre düzeltir (Fransızca ’ ve dar boşluk): karşılaştırma ikisini de sadeleştirir
  const duz=t=>t.replace(/[’‘]/g,"'").replace(/[\s\u00a0\u202f]+/g,' ').replace(/[\u2060\u2063\u200b]/g,'');
  const kac=(t,s)=>{const [a]=duz(t).split(/\{[a-z]\}/).map(q=>q.trim()).filter(Boolean).sort((q,w)=>w.length-q.length);return s.includes(a);};
  const isci=async()=>{const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),s=await ctx.newPage();let yer='';
    s.on('pageerror',e=>h(yer,'betik hatası: '+e.message.slice(0,120)));
    await s.route(u=>!u.href.startsWith(BASE)||/\.(webp|jpe?g|png|woff2?|mp4)(\?|$)/.test(u.pathname),r=>r.abort());
    await s.goto(BASE+'/en/',{waitUntil:'load'});
    // "Gitmeyin" uyarısı olan ülkede (tv 4) gezi kutusu bilerek yok
    const kutusuz=await s.evaluate(()=>Object.keys(ULKE.ulkeler).filter(c=>(ULKE.ulkeler[c].tv||[])[0]===4));
    for(let x;x=IS.shift();){const {p,c,l,v}=x,u=U[l];yer=`/${l}/ulke-${c.toLowerCase()}/ ${p} ${x.b}–${x.e} (${x.ad})`;if(kutusuz.includes(c)){atla.add(c);continue;}n++;
      await s.evaluate(([p,b,e])=>{localStorage.setItem('vt-cerez','0');localStorage.setItem('vt-rota',JSON.stringify({from:p,to:'',sel:1}));localStorage.setItem('vt-tarih',JSON.stringify({b,e}))},[p,x.b,x.e]);
      // Sayfa açılmazsa bir kez daha denenir (24.12: 5144 denemenin birinde yerel sunucu 30 sn yanıt vermedi); ikinci kez de açılmazsa hata, ardından vize satırı ayrıca sayılmaz.
      const ac=()=>s.goto(BASE+`/${l}/ulke-${c.toLowerCase()}/`,{waitUntil:'domcontentloaded',timeout:30000}).then(()=>1,()=>0);
      if(!await ac()&&!await ac()){h(yer,'sayfa açılmadı (iki deneme)');continue;}
      if(!await s.waitForSelector('.gzo .gzl .st',{state:'attached',timeout:20000}).then(()=>1,()=>0)){h(yer,'gezi kutusunda vize satırı yok');continue;}
      const r=await s.evaluate(()=>{const li=document.querySelector('.gzo .gzl .st').closest('li');return {t:li.textContent,st:li.querySelector('.st').className,uy:[...li.querySelectorAll('.gzu')].map(e=>e.textContent).join(' '),bag:li.querySelectorAll('a[target=_blank]').length,tas:document.documentElement.scrollWidth-document.documentElement.clientWidth}});
      r.t=duz(r.t);r.uy=duz(r.uy);const sigar=kac(u.uy,r.t),asar=kac(u.uz,r.t),gun=v?sayi(v.sure):0,sure=(Date.parse(x.e)-Date.parse(x.b))/864e5+1;
      if(x.yok){if(!r.uy.includes(duz(u.yk)))h(yer,'"kural kesin değil" uyarısı yok');if(sigar||asar)h(yer,'kesin olmayan kural için gün sınırı yazıyor');if(!r.bag)h(yer,'resmî kaynak yok');}
      else{if(r.t.includes(duz(u.yk)))h(yer,'kural belli, "kesin değil" yazıyor');
        // rozet, veri durumuyla aynı olmalı
        if(v.durum==='vizesiz'&&r.st!==ST.vizesiz)h(yer,'"vizesiz" yerine başka rozet: '+r.st);if(v.durum==='vize'&&r.st!==ST.vize)h(yer,'"vize gerekli" yerine başka rozet: '+r.st);
        const sinir=gun&&!SINIRSIZ.includes(v.durum);
        if(!sinir&&(sigar||asar))h(yer,'veride gün sınırı yok, sayfa sınır yazıyor: '+r.t.slice(0,140));
        if(sinir){if(sure<=gun?!sigar||asar:sigar||!asar)h(yer,`${gun} günlük sınır yanlış değerlendirilmiş`);if(!new RegExp('(^|\\D)'+gun+'(\\D|$)').test(r.t))h(yer,`sınır ${gun} gün yazmıyor`);}
        if(kac(u.vs,r.uy)!==!!x.uyari)h(yer,x.uyari?'kuralın bittiği uyarısı yok':'gereksiz bitiş uyarısı');
        if(x.not&&!r.t.includes(duz(x.not[l])))h(yer,'değişikliği anlatan not yok');if(x.yeni&&!r.bag)h(yer,'resmî kaynak yok');}
      if(r.tas>1)h(yer,'sayfa yana taşıyor '+r.tas+' px');}
    await ctx.close();};
  // rozet sınıfları sayfanın kendi eşlemesinden okunur
  const kod=fs.readdirSync(path.join(KOK,'app')).filter(f=>/^vt\..*js$/.test(f)).map(f=>fs.readFileSync(path.join(KOK,'app',f),'utf8')).find(k=>/ST_CLS\s*=\s*\{/.test(k))||'';
  const cls=(new Function('return '+/ST_CLS\s*=\s*(\{[^}]*\})/.exec(kod)[1]))(),ST={vizesiz:'st '+cls.vizesiz,vize:'st '+cls.vize};
  await Promise.all([...Array(+process.env.ISCI||4)].map(isci));
  // Bağlantı kopması (31.12 ve 2.01.2027 gece testleri): her veri dosyasının ilk isteği kopunca satır yine gelmeli; dosya hiç inmiyorsa kutu bunu söylemeli.
  for(const kalici of [false,true]){const ctx=await b.newContext({serviceWorkers:'block'}),s=await ctx.newPage(),g=new Set(),yer='/en/ulke-jp/ GB ('+(kalici?'veri hiç inmiyor':'ilk istek kopuyor')+')';
    await s.route(u=>!u.href.startsWith(BASE)||/\.(webp|jpe?g|png|woff2?|mp4)(\?|$)/.test(u.pathname),r=>r.abort());
    await s.route(/\/(gezi-ozet\.json|pasaport\/GB\.json)(\?|$)/,r=>kalici||!g.has(r.request().url())?(g.add(r.request().url()),r.abort('connectionreset')):r.continue());
    await s.goto(BASE+'/en/');await s.evaluate(([b,e])=>{localStorage.setItem('vt-cerez','0');localStorage.setItem('vt-rota',JSON.stringify({from:'GB',to:'',sel:1}));localStorage.setItem('vt-tarih',JSON.stringify({b,e}))},[ek(BUGUN,40),ek(BUGUN,44)]);
    await s.goto(BASE+'/en/ulke-jp/',{waitUntil:'domcontentloaded'});
    if(!await s.waitForSelector(kalici?'.gzo .gzu':'.gzo .gzl .st',{state:'attached',timeout:20000}).then(()=>1,()=>0))h(yer,kalici?'kutu boş, yükleme hatası yazmıyor':'gezi kutusunda vize satırı yok');
    await ctx.close();}
  await b.close();
  hata.forEach(x=>console.log('✗ '+x));
  console.log(`tarihli-vize-test: ${kayit} tarihli kayıt, ${n} deneme${atla.size?' (gezi kutusu olmayan: '+[...atla].sort().join(' ')+')':''}, ${hata.length?hata.length+' hata':'temiz'}`);process.exit(hata.length||!kayit&&BUGUN<'2028-08-14'?1:0);
})();
