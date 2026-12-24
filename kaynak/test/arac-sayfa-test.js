// Araç sayfaları testi (Duet denetimi 23.12.2026: pasaport geçerlilik tablosu sayfa yüklenince kayboluyor, "İletişim ve künye" bulunulan sayfaya gidiyordu).
// 1) Bütün sayfalar (tarayıcısız): alttaki gizlilik, koşullar ve künye bağlantıları kendi dilinin yasal sayfasına gider.
// 2) Araç sayfaları (<article class="seo arac">) ve Hakkımızda, 11 dil × 390 ve 1280 px: içerik ortak stil dosyasıyla gizlenmez (sınıf adı
//    çakışması), sayfa yana taşmaz, betik hatası olmaz, Japonca ve Çincede cümle sonunda Latin nokta kalmaz.
// 3) Pasaport geçerlilik tablosu: arama kutusu süzer, silince bütün satırlar geri gelir.
// 4) Vizesiz harita ve birlikte vizesiz: vize satırındaki not ülke listesinde görünür.
// 5) Havalimanından merkeze: bir havalimanı seçilince yalnız onun kartı ve soruları görünür, başka havalimanının şehri ya da kaynağı geçmez (Tuna 24.12.2026).
// 6) Dil öneki olmayan kısa adres (verotrip.com/trip-budget, videolarda yazıyor): İngilizce ve Türkçesi olan her araç sayfasında var; tarayıcının
//    dilinde, tanınmayan dilde İngilizce açılır, sorgu ve # korunur.
// Kullanım: depo kökünde `python3 -m http.server 8765` açıkken `node kaynak/test/arac-sayfa-test.js`
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const KOK=path.join(__dirname,'../..'),BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,'');
const LANGS=(process.env.DILLER||'tr,en,de,fr,nl,es,it,ru,ar,zh,ja').split(',');
const EN=[390,1280],YASAL=['gizlilik','kosullar','kunye'];
const bulgu=new Map(),ekle=(x,yer)=>{if(!bulgu.has(x))bulgu.set(x,[]);bulgu.get(x).push(yer);};

// 1) Statik tarama
const arac=[];let sayfa=0,altbilgi=0;
const gez=(d,L)=>{for(const x of fs.readdirSync(path.join(KOK,d),{withFileTypes:true})){
  if(x.isDirectory()){gez(d+'/'+x.name,L);continue;}
  if(x.name!=='index.html')continue;
  const h=fs.readFileSync(path.join(KOK,d,x.name),'utf8'),u='/'+d+'/';sayfa++;
  if(h.includes('<article class="seo arac"')||d===L+'/hakkimizda')arac.push([L,u]);
  const alt=h.match(/<div class="wrap vt-cz-link">([\s\S]*?)<\/div>/);if(!alt)continue;altbilgi++;
  const giden=[...alt[1].matchAll(/href="([^"]*)"/g)].map(m=>m[1]);
  YASAL.forEach((y,i)=>{if(giden[i]!==`/${L}/${y}/`)ekle(`alttaki ${y} bağlantısı yanlış yere gidiyor`,`${u} → ${giden[i]||'yok'}`);});}};
for(const L of LANGS)gez(L,L);
if(!altbilgi)ekle('alttaki yasal bağlantılar hiçbir sayfada bulunamadı','-');
for(const L of LANGS)if(!arac.some(([l,u])=>l===L&&u===`/${L}/passport-validity/`))ekle('pasaport geçerlilik sayfası yok',L);

// 2) Tarayıcıda: ortak stil dosyasındaki (app/*.css) bir kuralın gizlediği araç içeriği
function bak(){
  const out=[],kok=document.querySelector('#seoblok article');if(!kok)return ['araç içeriği yok'];
  if(!kok.offsetHeight)return ['araç içeriği görünmüyor'];
  const kural=[];const topla=l=>{for(const r of l){if(r.selectorText&&(r.style.display==='none'||r.style.visibility==='hidden'))kural.push(r.selectorText);else if(r.cssRules&&(!r.media||matchMedia(r.media.mediaText).matches))topla(r.cssRules);}};
  for(const s of document.styleSheets)if(s.href&&s.href.startsWith(location.origin+'/app/'))topla(s.cssRules);
  for(const e of kok.querySelectorAll('*')){if(e.closest('[hidden]')||e.matches('style,script,template'))continue;
    const s=getComputedStyle(e);if(s.display!=='none'&&s.visibility!=='hidden')continue;
    const k=kural.find(x=>{try{return e.matches(x)}catch(_){return false}});
    if(k)out.push(`ortak stil "${k}" içeriği gizliyor: ${e.tagName.toLowerCase()}${e.className?'.'+String(e.className.baseVal??e.className).split(' ')[0]:''}`);}
  if(document.documentElement.scrollWidth>document.documentElement.clientWidth+1)out.push(`sayfa yana taşıyor: ${document.documentElement.scrollWidth}>${document.documentElement.clientWidth} px`);
  const kn=document.querySelector('.vt-cz-link a:last-of-type'),dil=location.pathname.split('/')[1];
  if(!kn||kn.getAttribute('href')!==`/${dil}/kunye/`)out.push('yüklenen sayfada künye bağlantısı yanlış');
  if(!document.getElementById('foot').textContent.trim())out.push('altbilgi boş');
  if(dil==='ja'||dil==='zh'){const m=document.body.innerText.match(/.{0,12}[\u3040-\u30ff\u4e00-\u9fff）」]\.(?=\s|$).{0,8}/m);if(m)out.push(`Latin nokta: "${m[0]}"`);}
  return [...new Set(out)];
}
(async()=>{
  const t0=Date.now(),b=await chromium.launch();let n=0;
  const is=arac.flatMap(([L,u])=>EN.map(w=>[L,u,w]));
  const isci=async()=>{for(let j;j=is.shift();){const [L,u,w]=j,yer=`${u} @${w}`;
    const ctx=await b.newContext({viewport:{width:w,height:844},serviceWorkers:'block'});
    await ctx.addInitScript(()=>{try{localStorage.setItem('vt-cerez','0')}catch(e){}});
    const p=await ctx.newPage();p.on('pageerror',e=>ekle('betik hatası: '+e.message.slice(0,120),yer));n++;
    const r=await p.goto(BASE+u,{waitUntil:'load',timeout:30000}).catch(()=>null);
    if(!r||r.status()>=400){ekle('sayfa açılmadı',yer);await ctx.close();continue;}
    await p.waitForTimeout(400);
    for(const x of await p.evaluate(bak))ekle(x,yer);
    // 3) Tablo ve arama kutusu
    if(u.endsWith('/passport-validity/')){
      const gor=()=>p.evaluate(()=>[...document.querySelectorAll('#seoblok table tbody tr')].filter(t=>t.offsetHeight>0).map(t=>t.cells[0].innerText.trim()));
      const hep=await gor();if(hep.length<190)ekle('pasaport tablosu görünmüyor ya da eksik',`${yer} (${hep.length} satır)`);
      const ad=await p.evaluate(()=>new Intl.DisplayNames([document.documentElement.lang],{type:'region'}).of('JP'));
      await p.fill('#pg-ara',ad);const s=await gor();
      if(!s.includes(ad)||s.length>5)ekle('pasaport tablosunda arama süzmüyor',`${yer} "${ad}" → ${s.length} satır`);
      await p.fill('#pg-ara','');if((await gor()).length!==hep.length)ekle('arama silinince tablo geri gelmiyor',yer);}
    // 4) Vizesiz harita ve birlikte vizesiz: vize satırındaki not (ön kayıt, ödeme, form) listede görünür (ör. Seyşeller seyahat izni)
    const nl={'visa-free-map':['?p=DE','#vh-liste','.vh-not'],'visa-free-together':['?g=DE,IN','#vb-son','.vb-not']}[u.split('/')[2]];
    if(nl){await p.goto(BASE+u+nl[0],{waitUntil:'load',timeout:30000});
      await p.waitForSelector(nl[1]+' '+nl[2],{state:'attached',timeout:8000}).catch(()=>{});
      const k=await p.evaluate(([,q,s])=>{document.querySelectorAll(q+' details').forEach(d=>d.open=true);const a=[...document.querySelectorAll(q+' '+s)].filter(x=>x.offsetHeight>0).map(x=>x.innerText);return [a.length,a.some(x=>x.includes('seychelles.govtas.com')),document.documentElement.scrollWidth>document.documentElement.clientWidth+1];},nl);
      if(k[0]<20||!k[1])ekle('vizesiz ülke listesinde vize notları yok',`${yer} (${k[0]} not)`);
      if(k[2])ekle('vizesiz ülke listesi yana taşıyor',yer);}
    // 5) Havalimanı seçimi: açılır listeden ve #kod adresinden
    if(u.endsWith('/airport-to-city/')){
      const HV=JSON.parse(fs.readFileSync(path.join(KOK,'veri/araclar/havalimani-ulasim.json'),'utf8')).havalimani;
      const gor=()=>p.evaluate(()=>{const g=q=>[...document.querySelectorAll(q)].filter(x=>x.offsetHeight>0),s=g('.hv-sss');s.forEach(x=>x.querySelectorAll('details').forEach(d=>d.open=true));
        return {kart:g('.hv').map(x=>x.id),sss:s.map(x=>x.dataset.hv),soru:s.reduce((n,x)=>n+x.querySelectorAll('details').length,0),metin:g('.hv,.hv-sss').map(x=>x.innerText).join('\n'),
          kaynak:s.flatMap(x=>[...x.querySelectorAll('a')].map(y=>y.getAttribute('href'))),tasma:document.documentElement.scrollWidth>document.documentElement.clientWidth+1};});
      const ad=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('#hv-sec option')].map(o=>[o.value,o.textContent])));
      const g0=await gor();if(g0.kart.length!==HV.length||g0.sss.join()!=='')ekle('havalimanı sayfası: genel görünüm bozuk',yer);
      for(const h of HV){const k=h.kod.toLowerCase();await p.selectOption('#hv-sec',k);const g=await gor(),y=`${yer} ${h.kod}`;
        if(g.kart.join()!==k||g.sss.join()!==k||g.soru!==h.sss.length)ekle('havalimanı seçilince başka havalimanının kartı ya da sorusu görünüyor',`${y} (${g.kart} | ${g.sss} | ${g.soru})`);
        if(g.kaynak.some(x=>!h.kaynak.includes(x)))ekle('havalimanı sorusunda başka havalimanının kaynağı var',y);
        for(const o of HV)if(o.kod!==h.kod&&(g.metin.includes(`(${o.kod})`)||(o.sehir.en!==h.sehir.en&&g.metin.includes(o.sehir[L]||o.sehir.en))))ekle('havalimanı seçiliyken başka havalimanının şehri geçiyor',`${y} → ${ad[o.kod.toLowerCase()]}`);
        if(g.tasma)ekle('havalimanı seçilince sayfa yana taşıyor',y);}
      await p.selectOption('#hv-sec','');if((await gor()).sss.join()!=='')ekle('havalimanı sayfası: genel görünüme dönülmüyor',yer);
      await p.goto(BASE+u+'?a#ist',{waitUntil:'load',timeout:30000});if((await gor()).sss.join()!=='ist')ekle('#ist adresi İstanbul sorularını açmıyor',yer);}
    await ctx.close();}};
  await Promise.all([1,2,3,4].map(isci));
  // 6) Kısa adresler
  const kisa=arac.filter(([L,u])=>L==='en'&&u.split('/').length===4&&!u.endsWith('/hakkimizda/')).map(([,u])=>u.split('/')[2]);
  for(const [dil,L] of [['tr-TR','tr'],['de-DE','de'],['sv-SE','en']]){const ctx=await b.newContext({locale:dil,serviceWorkers:'block'}),p=await ctx.newPage();
    for(const a of kisa){if(!fs.existsSync(path.join(KOK,a,'index.html'))){if(L==='en')ekle('kısa adresi yok (kaynak/araclar/kok-yonlendirme.py)','/'+a);continue;}
      const h=fs.existsSync(path.join(KOK,L,a,'index.html'))?L:'en';
      await p.goto(`${BASE}/${a}/?q=1#x`,{waitUntil:'commit'}).catch(()=>{});
      await p.waitForURL(u=>u.pathname===`/${h}/${a}/`&&u.search==='?q=1'&&u.hash==='#x',{timeout:15000,waitUntil:'commit'}).catch(()=>ekle('kısa adres yanlış yere gidiyor',`/${a} (${dil}) → ${p.url()}`));}
    await ctx.close();}
  await b.close();
  const l=[...bulgu].sort((x,y)=>y[1].length-x[1].length);
  console.log(`# Araç sayfaları testi\n\n${sayfa} sayfanın bağlantısı, ${arac.length} araç sayfası, ${n} görünüm · ${Math.round((Date.now()-t0)/1000)} sn · ${l.length?`**${l.length} sorun**`:'**temiz**'}\n`);
  for(const [x,y] of l.slice(0,60))console.log(`- ${x}\n  ${y.length} yer, ör. ${y.slice(0,4).join(', ')}`);
  process.exit(l.length?1:0);
})();
