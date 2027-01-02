// VeroTrip işlev testi (Test ve Nöbet departmanı).
// Siteyi yerel sunucudan (ya da BASE ile canlıdan) gezer: 11 dil, mobil + masaüstü, açık + koyu tema.
// Kullanım: depo kökünde `python3 -m http.server 8765` açıkken `node kaynak/test/site-test.js`
//   BASE=https://verotrip.com node kaynak/test/site-test.js   (canlı site)
//   HIZLI=1 → yalnızca tr ve ar (geliştirme sırasında)
// Çıktı: test-sonuc.md (rapor) ve test-sonuc.json; hata varsa çıkış kodu 1.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,'');
const ROOT=process.env.ROOT||process.cwd();
const ALL=['tr','en','de','fr','nl','es','it','ru','ar','zh','ja'];
// PARCA (PR testinde paralel parçalar, test.yml): "ozellik" → yalnız statik denetimler + özellik testleri (11 dil);
//   "i/n" → yalnız vize tutarlılığı + tarama, dillerin i. parçası (tr vize karşılaştırması için her parçada okunur). Boş → hepsi.
const PARCA=process.env.PARCA||'';
const [PI,PN]=/^\d+\/\d+$/.test(PARCA)?PARCA.split('/').map(Number):[0,0];
const LANGS=process.env.HIZLI?['tr','ar']:PN?ALL.filter((_,k)=>k%PN===PI-1):ALL;
const VP={mobil:{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1},masaustu:{viewport:{width:1280,height:800}}};
const sonuc=[];// {alan, sahip, ad, ok, ayrinti}
const kaydet=(alan,sahip,ad,ok,ayrinti='')=>{sonuc.push({alan,sahip,ad,ok,ayrinti:String(ayrinti).slice(0,2500)});if(!ok)console.log('HATA',alan,'|',ad,'|',ayrinti);};
// Bilinen sorunlar: sahibine iletilmiş, düzeltilmesi beklenen bulgular. Uyarı olarak raporlanır, PR'ı düşürmez.
// Yeni bir sorun (listede olmayan) testi kırmızı yapar. Düzelen sorun listeden silinmeli (rapor "artık görülmüyor" der).
const BILINEN=(()=>{try{return JSON.parse(fs.readFileSync(path.join(__dirname,'bilinen-sorunlar.json'),'utf8')).sorunlar||[]}catch(e){return[]}})();
const bilinenMi=t=>BILINEN.some(b=>String(t).includes(b.anahtar));
const goruldu=new Set();const uyar=[];
const ayikla=(arr,metin)=>arr.filter(x=>{const t=metin(x);const b=BILINEN.find(b=>t.includes(b.anahtar));if(b){goruldu.add(b.anahtar);uyar.push(t.slice(0,160));return false;}return true;});
const bekle=ms=>new Promise(r=>setTimeout(r,ms));

// Bir dildeki ana rotalar: üretilmiş klasörlerden (ülke, vize, başvuru, sihirbaz alt sayfaları hariç)
function rotalar(L){
  const d=path.join(ROOT,L);if(!fs.existsSync(d))return[];
  return fs.readdirSync(d,{withFileTypes:true}).filter(e=>e.isDirectory()&&!/^(ulke-|basvuru-|sihirbaz-)/.test(e.name)&&!['vize','vize-giris'].includes(e.name)).map(e=>`/${L}/${e.name}/`);
}
// Örneklem: her dilde birkaç ülke/vize/başvuru/sihirbaz sayfası. Günlük koşuda her gün farklı;
// PR'da TOHUM sabit (test.yml), böylece aynı commit her zaman aynı sayfaları dener.
function orneklem(L){
  const d=path.join(ROOT,L);if(!fs.existsSync(d))return[];
  const gun=process.env.TOHUM?+process.env.TOHUM:Math.floor(Date.now()/864e5);
  const sec=(arr,n)=>{if(!arr.length)return[];const o=[];for(let i=0;i<n;i++)o.push(arr[(gun*7+i*31+L.length)%arr.length]);return[...new Set(o)];};
  const ad=fs.readdirSync(d);
  const alt=k=>fs.existsSync(path.join(d,k))?fs.readdirSync(path.join(d,k)).filter(x=>fs.statSync(path.join(d,k,x)).isDirectory()).map(x=>`/${L}/${k}/${x}/`):[];
  return [...sec(ad.filter(x=>x.startsWith('ulke-')).map(x=>`/${L}/${x}/`),3),...sec(ad.filter(x=>x.startsWith('basvuru-')).map(x=>`/${L}/${x}/`),1),...sec(ad.filter(x=>x.startsWith('sihirbaz-')).map(x=>`/${L}/${x}/`),1),...sec(alt('vize'),2),...sec(alt('vize-giris'),2)];
}

async function yeniSayfa(ctx,hatalar){
  const p=await ctx.newPage();p._cur='';
  p.on('pageerror',e=>hatalar.push([p._cur,'JS hatası',String(e).slice(0,200)]));
  p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|favicon|google-analytics|googletagmanager/.test(m.text()))hatalar.push([p._cur,'konsol',m.text().slice(0,200)])});
  p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(BASE)&&!/\/(olmayan|yok-boyle)/.test(r.url()))hatalar.push([p._cur,'HTTP '+r.status(),r.url().replace(BASE,'')])});
  return p;
}
// #370'ten beri iframe HTML'de hazır geliyor: içi yüklenmeden dönme, yoksa boş belge okunur.
async function modul(p){const h=await p.$('iframe');const f=h?await h.contentFrame():null;if(f){await f.waitForURL(u=>u.href!=='about:blank',{timeout:10000}).catch(()=>{});await f.waitForLoadState('load',{timeout:10000}).catch(()=>{});}return f;}

// 1) Tarama: her sayfa açılıyor mu, JS hatası, kırık istek, yatay taşma, dil/yön, boş içerik
const TRK=/(?<![\p{L}])(için|ile|bir|değil|olan|gibi|daha|göster|karşılaştır|fiyatları|kaynak|ülke|bilgi|seyahat|başvuru|yolculuk|sayfa|resmi|resmî|nasıl|nerede|hakkında|tarihi|kontrol|arama|uyarı|ayrıntı)(?![\p{L}])/gu;
const bos=new Set(),ceviri=new Map();
async function tarama(b){
  const kombinasyon=[['mobil','light'],['masaustu','dark']];
  for(const [cihaz,tema] of kombinasyon){
    const ctx=await b.newContext({...VP[cihaz],colorScheme:tema,serviceWorkers:'block'});
    const hatalar=[];const p=await yeniSayfa(ctx,hatalar);let sayi=0;
    for(const L of LANGS){
      for(const r of [`/${L}/`,...rotalar(L),...orneklem(L)]){
        p._cur=`${r} (${cihaz}, ${tema})`;sayi++;
        try{const res=await p.goto(BASE+r,{waitUntil:'load',timeout:30000});if(!res||res.status()>=400){hatalar.push([p._cur,'açılmadı',res&&res.status()]);continue;}await bekle(350);}
        catch(e){hatalar.push([p._cur,'açılmadı',String(e).slice(0,120)]);continue;}
        const d=await p.evaluate(()=>{const o=[];const chk=(doc,n)=>{const w=doc.documentElement.clientWidth;if(doc.documentElement.scrollWidth>w+1)o.push(`${n} yatay taşma ${doc.documentElement.scrollWidth}>${w}px`)};chk(document,'sayfa');
          document.querySelectorAll('iframe').forEach((f,i)=>{try{f.contentDocument&&chk(f.contentDocument,'modül')}catch(e){}});
          const txt=(document.querySelector('#view')?.innerText||'')+(document.body.classList.contains('statik')?(document.querySelector('#seoblok')?.innerText||''):'')+(document.querySelector('iframe')?.contentDocument?.body?.innerText||'');
          if(txt.trim().length<80&&!document.querySelector('main')?.innerText)o.push('içerik boş');
          // Görünen metin satırları (sayfa + modül): çeviri ve boş alan denetimi için
          const vis=[];const al=doc=>{const w=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const e=n.parentElement;if(!e||!e.offsetParent&&e.tagName!=='BODY')continue;if(e.closest('script,style,noscript,select,[translate=no],.vt-cz,code'))continue;const t=n.textContent.trim();if(t)vis.push(t);}};
          al(document);document.querySelectorAll('iframe').forEach(f=>{try{f.contentDocument&&al(f.contentDocument)}catch(e){}});
          return {o,lang:document.documentElement.lang,dir:document.documentElement.dir,vis};});
        d.o.forEach(x=>hatalar.push([p._cur,'görünüm',x]));
        // Boş/yarım alan: şablon artığı ya da tanımsız değer görünüyor mu
        for(const t of d.vis){if(/\bundefined\b|\bNaN\b|\[object Object\]|\{\{|\}\}|__[A-Z_]{3,}__|^null$/.test(t))bos.add(`${r}: "${t.slice(0,80)}"`);}
        // Çevrilmemiş metin: Türkçe dışındaki dillerde Türkçe cümle (en az iki Türkçe işaret sözcüğü)
        if(L!=='tr')for(const t of d.vis){const m=(t.toLocaleLowerCase('tr').match(TRK)||[]);if(new Set(m).size>=2){const k=t.slice(0,90);if(!ceviri.has(k))ceviri.set(k,new Set());ceviri.get(k).add(L+':'+r);}}
        if(r!=='/404.html'){if(d.lang.slice(0,2)!==L)hatalar.push([p._cur,'dil etiketi',`html lang=${d.lang}`]);if((L==='ar')!==(d.dir==='rtl'))hatalar.push([p._cur,'yön',`dir=${d.dir}`]);}
      }
    }
    hatalar.splice(0,hatalar.length,...ayikla(hatalar,h=>h.join(' · ')));
    kaydet('Tarama','Tasarım',`${sayi} sayfa açıldı (${cihaz}, ${tema==='light'?'açık':'koyu'} tema)`,hatalar.length===0,hatalar.slice(0,25).map(h=>h.join(' · ')).join('\n'));
    if(hatalar.length>25)kaydet('Tarama','Tasarım',`… ve ${hatalar.length-25} hata daha`,false);
    await ctx.close();
  }
  const bosY=ayikla([...bos],x=>x);bos.clear();bosY.forEach(x=>bos.add(x));
  kaydet('Yarım iş','Kalite',`Boş ya da şablon artığı alan (undefined, NaN, {{…}})`,bos.size===0,[...bos].slice(0,25).join('\n'));
  const cv=ayikla([...ceviri].sort((a,b)=>b[1].size-a[1].size),([t])=>t);
  fs.writeFileSync('ceviri-sonuc.json',JSON.stringify(cv.map(([t,y])=>({metin:t,sayfalar:[...y]})),null,1));// tam liste
  kaydet('Çeviri','İçerik',`Türkçe dışındaki dillerde çevrilmemiş Türkçe metin`,cv.length===0,cv.slice(0,25).map(([t,y])=>`"${t}" → ${y.size} sayfa (ör. ${[...y].slice(0,3).join(', ')})`).join('\n'));
}

// 2) İç bağlantılar: tüm üretilmiş HTML'lerdeki /… bağlantıları dosya olarak var mı (ağsız, hızlı)
// 2b) Alan adı denetimi: bağlantı ve veri içindeki alan adlarında ASCII dışı harf (ı, İ, ş…) yazım hatasıdır
// (ör. veriden gelen "www.mfa.nı"). Gerçek IDN alan adları IDN_IZINLI listesine yazılır.
const IDN_IZINLI=[];
function alanAdlari(){
  const HOST=/(?:https?:)?\/\/([^\s"'<>\/\\`)\],?#]+)|(?:^|["'\s(>])(www\.[^\s"'<>\/\\`)\],?#]+)|"((?:[\p{L}\d-]+\.)+[\p{L}]{2,})(?:\/[^"]*)?"/gu;
  const bul=new Map();
  const gez=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory()){if(!['kaynak','node_modules','.git','uygulama','sosyal','foto'].includes(e.name))gez(f);}else if(/\.(html|js|json)$/.test(e.name)){const s=fs.readFileSync(f,'utf8');
    // yol durakları (OpenStreetMap) işletme adlarını olduğu gibi taşır ("J.Böhm", "Karosář.cz"); adres içermezler, orada yalnız // ile başlayan bağlantıya bakılır
    const durak=/[\/\\]veri[\/\\]yol[\/\\]durak[\/\\]/.test(f);for(const x of s.matchAll(HOST)){if(durak&&!x[1])continue;const h=(x[1]||x[2]||x[3]).split(':')[0].toLowerCase();if(!/[^\x00-\x7F]/.test(h)||IDN_IZINLI.includes(h))continue;if(!bul.has(h))bul.set(h,new Set());bul.get(h).add(f.replace(ROOT,''));}}}};
  gez(ROOT);
  const liste=ayikla([...bul].map(([h,f])=>`${h} (${[...f].slice(0,3).join(', ')})`),x=>x);
  kaydet('Bağlantılar','Veri Güncelleme',`Alan adlarında ASCII dışı harf (yazım hatası; gerçek IDN ise IDN_IZINLI'ye ekleyin)`,liste.length===0,liste.slice(0,30).join('\n'));
}

function icBaglantilar(){
  const yok=new Map();let dosya=0,bag=0;
  const gez=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory()){if(!['kaynak','node_modules','.git','uygulama','sosyal','foto'].includes(e.name))gez(f);}else if(e.name.endsWith('.html')){dosya++;const s=fs.readFileSync(f,'utf8');
    for(const m of s.matchAll(/(?:href|src)="(\/[^"#?]*)/g)){let u=m[1];if(u.startsWith('//')||u.includes('${'))continue;bag++;let t=path.join(ROOT,decodeURIComponent(u));
      if(!(fs.existsSync(t)&&(fs.statSync(t).isFile()||fs.existsSync(path.join(t,'index.html'))))){if(!yok.has(u))yok.set(u,f.replace(ROOT,''));}}}}};
  gez(ROOT);
  kaydet('Bağlantılar','SEO',`İç bağlantılar: ${dosya} sayfada ${bag} bağlantı`,yok.size===0,[...yok].slice(0,30).map(([u,f])=>`${u} (ilk görüldüğü: ${f})`).join('\n'));
}

// 3) Özellik testleri
// 2c) SURUM yer tutucusu: sürümü yayin.yml yazar; sw.js'e elle sürüm yazılırsa PR'lar çakışır (Kalite'nin eski "SURUM artmadı" kontrolünün yerine)
function surumKapisi(){
  let t='';try{t=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8');}catch(e){}
  kaydet('Yayın','Yayın',`sw.js'de SURUM yer tutucusu "__SURUM__" duruyor (sürümü yayin.yml yazar, elle yazılmaz)`,/const SURUM = "__SURUM__";/.test(t),(t.match(/const SURUM = [^;]*;/)||['sw.js okunamadı'])[0]);
}

async function ozellikler(b){
  const ctx=await b.newContext({...VP.mobil,serviceWorkers:'block',geolocation:{latitude:41.67,longitude:26.56},permissions:['geolocation']});
  const hatalar=[];const p=await yeniSayfa(ctx,hatalar);
  const dene=async(alan,sahip,ad,fn)=>{p._cur=ad;try{const r=await fn();kaydet(alan,sahip,ad,r===true||r===undefined,r===true||r===undefined?'':r);}catch(e){kaydet(alan,sahip,ad,false,String(e).split('\n')[0].slice(0,300));}};

  // Çerez bandı
  await dene('Çerez bandı','Hukuk','Bant ilk girişte çıkıyor, Reddet kapatıyor, yenileyince kapalı kalıyor, tercih düğmesi yeniden açıyor',async()=>{
    await p.goto(BASE+'/tr/');await bekle(300);
    if(!await p.isVisible('#vt-cz'))return 'Bant görünmedi';
    await p.click('#vt-cz [data-cz="0"]');await bekle(200);if(await p.isVisible('#vt-cz'))return 'Reddet sonrası bant kapanmadı';
    await p.reload();await bekle(300);if(await p.isVisible('#vt-cz'))return 'Yenileyince bant yeniden çıktı (tercih saklanmadı)';
    await p.click('.vt-cz-ac');await bekle(200);if(!await p.isVisible('#vt-cz'))return '"Çerez tercihleri" bandı açmadı';
    await p.click('#vt-cz [data-cz="0"]');
  });
  // Arama, her dilde
  for(const L of LANGS){
    await dene('Arama','İçerik',`Arama (${L}): "Yunanistan" sonuç veriyor ve ilk sonuç açılıyor`,async()=>{
      const q=new Intl.DisplayNames([L],{type:'region'}).of('GR');
      await p.goto(BASE+`/${L}/`);await p.click('#gdul');await p.fill('#q',q);await bekle(500);
      const n=await p.evaluate(()=>{const f=document.querySelector('form.search');return [...f.parentElement.querySelectorAll('a[href]')].filter(a=>a.offsetParent).length});
      if(n<1)return `"${q}" için ${n} sonuç`; // Tasarım v2 (6.12): arama yalnız ülke ve şehir bulur; tek sonuç doğru
      const before=p.url();await p.press('#q','Enter');await bekle(800);
      const t=await p.evaluate(()=>document.body.innerText);if(!t.includes(q))return `Enter sonrası sayfada "${q}" yok (${p.url()})`;
    });
  }
  // Görünüm (27.12.2026 birleşik tasarım): site tek görünümde, gece; tema düğmesi yok (tema ve dil düğmeleri telefonda menü panelinde).
  const ac=async()=>{if(await p.isVisible('#hburger')&&!(await p.evaluate(()=>document.body.classList.contains('navopen')))){await p.click('#hburger');await bekle(200);}};
  await dene('Tema','Tasarım','Site açık sistem temasında da gece görünümünde, modül de aynı zeminde, tema düğmesi gizli',async()=>{
    await p.emulateMedia({colorScheme:'light'});await p.goto(BASE+'/tr/esim/');await bekle(600);await ac();
    if(await p.isVisible('#themebtn'))return 'Tema düğmesi görünüyor';
    const r=await p.evaluate(()=>{const f=document.querySelector('iframe'),d=f&&f.contentDocument;return [getComputedStyle(document.body).backgroundColor,d&&d.body?getComputedStyle(d.body).backgroundColor:'modül yok']});
    if(r[0]!=='rgb(10, 16, 28)'||r[1]!==r[0])return `Zemin: sayfa ${r[0]}, modül ${r[1]}`;
  });
  // Dil seçici
  await dene('Dil seçici','Tasarım','Dil seçici aynı sayfanın diğer diline gidiyor (tr → en, ar sağdan sola)',async()=>{
    await p.goto(BASE+'/tr/esim/');await ac();await p.selectOption('#sitelang','en');await p.waitForURL(/\/en\//,{timeout:5000});
    if(!/\/en\/esim\/?/.test(p.url()))return `tr/esim → ${p.url()} (aynı sayfa değil)`;
    await ac();await p.selectOption('#sitelang','ar');await p.waitForURL(/\/ar\//,{timeout:5000});
    if(await p.evaluate(()=>document.documentElement.dir)!=='rtl')return 'Arapça sayfada dir=rtl yok';
  });
  // Menü
  await dene('Menü','Tasarım','Menüdeki ve alt bilgideki her bağlantı açılıyor',async()=>{
    await p.goto(BASE+'/tr/');
    const hs=await p.$$eval('#menu a[href],#footnav a[href],.vt-cz-link a[href]',as=>[...new Set(as.map(a=>a.href))]);
    if(hs.length<5)return `Menüde ${hs.length} bağlantı var`;
    const kotu=[];for(const h of hs){if(!h.startsWith(BASE))continue;const r=await p.request.get(h.split('#')[0]);if(r.status()>=400)kotu.push(`${h.replace(BASE,'')} → ${r.status()}`);}
    return kotu.length?kotu.join('\n'):true;
  });
  await dene('Menü','Tasarım','Alt bilgi 11 dilde dört başlıklı sütun, bağlantılar tekrarsız, telefonda taşma yok',async()=>{
    const kotu=[];const vp=p.viewportSize();
    for(const l of ALL){
      await p.goto(BASE+'/'+l+'/');
      for(const w of [390,1280]){
        await p.setViewportSize({width:w,height:844});
        const x=await p.evaluate(()=>{const f=document.querySelector('.foot'),g=[...f.querySelectorAll('.fgr')],h=[...f.querySelectorAll('#footnav a')].map(a=>a.getAttribute('href'));
          return {g:g.length,ad:g.map(e=>e.querySelector('p').textContent.trim()),bos:g.filter(e=>!e.querySelector('li a')).length,n:h.length,tek:new Set(h).size,sos:f.querySelectorAll('.fsos a').length,tasan:[...f.querySelectorAll('a,p')].filter(e=>e.getBoundingClientRect().right>innerWidth+1||e.getBoundingClientRect().left<-1).length};});
        if(x.g!==4||x.bos||new Set(x.ad).size!==4||x.ad.includes('')||x.n<20||x.tek!==x.n||!x.sos||x.tasan)kotu.push(`${l} ${w}px ${JSON.stringify(x)}`);
      }
    }
    await p.setViewportSize(vp);
    return kotu.length?kotu.join('\n'):true;
  });
  await dene('Menü','Tasarım','Telefon menüsü kapalı başlıklarla tek ekrana sığıyor ve her özellik içinde (başlığa, sonra ada dokununca açılıyor); menünün ilk satırı ana iş (Gezimi kontrol et); ana sayfanın ilk ekranında tek iş, altında iki bölüm',async()=>{
    const kotu=[];const vp=p.viewportSize();await p.setViewportSize({width:390,height:844});
    for(const l of ALL){
      await p.goto(BASE+'/'+l+'/');
      // 26.12 (Tuna, "A: Yolculuk"): ilk ekranda ülke + pasaport formu, "Gezimi planla" ve "Sitede ara"; altında yolculuk ve ülkeler; Yoldayız, cep rehberleri ve araçlar kart olarak durur
      const al=await p.evaluate(()=>{const g=e=>e&&e.offsetHeight>=44&&getComputedStyle(e).visibility!=='hidden',yol=[...document.querySelectorAll('#hyol .hkart a')].filter(g).map(a=>a.pathname.split('/')[2]),b=document.querySelector('.ylgo').getBoundingClientRect();
        return {dugme:Math.round(b.bottom+scrollY),ek:[...document.querySelectorAll('.gdhero :is(a,button)')].filter(e=>e.offsetHeight&&!e.closest('.ylf,#gdpl,#gdtek,.yb,.pvst,.pvsw,.pvsv,.pvans,.pvkn')).map(e=>e.id).join(),bant:document.querySelectorAll('#view>.bandev').length,yok:['road-trip','rehberler','travel-tools'].filter(k=>!yol.includes(k)),sehir:document.querySelectorAll('#hcity a').length,h1:document.querySelectorAll('#view h1').length};});
      if(al.dugme>720||al.ek!=='gdpb,gdul'||al.bant!==3||al.yok.length||al.sehir<9||al.h1!==1)kotu.push(`${l}: ana sayfa ${JSON.stringify(al)}`);
      await p.click('#hburger');
      const mn=await p.evaluate(()=>{const e=document.getElementById('menu');return {boy:e.scrollHeight,ilk:e.querySelector('a').dataset.s};});
      if(mn.boy>846||mn.ilk!=='gezi')kotu.push(`${l}: kapalı menü ${mn.boy} px, ilk satır ${mn.ilk}`);
      for(let i=0;i<await p.locator('#mtum details').count();i++){const d=p.locator('#mtum details').nth(i);await d.locator('summary').click();if(!await d.locator('a').first().isVisible())kotu.push(`${l}: menüde ${i+1}. başlık açılmıyor`);}
      await p.evaluate(()=>document.querySelectorAll('#mtum details').forEach(d=>{d.removeAttribute('name');d.open=true}));
      const x=await p.evaluate(()=>{const m=new Set([...document.querySelectorAll('#menu a')].filter(a=>a.offsetWidth).map(a=>a.pathname.split('/')[2]));
        const yok=ARAC3.map(a=>a[0]).filter(k=>!m.has(k));
        for(const f of Object.values(INV)){if(!isLive(f)||(trOnly(f)&&RS.from!=='TR'))continue;const k=(featLink(f)||'').replace(/^#/,'');if(!m.has(k)&&!(LOC[f.k]&&m.has(LOC[f.k].s.id)))yok.push(k);}
        const e=document.getElementById('menu');return {yok,tasan:e.scrollWidth>e.clientWidth+1};});
      if(x.yok.length||x.tasan)kotu.push(`${l}: menüden ulaşılamıyor ${x.yok.join(', ')}${x.tasan?' · menü taşıyor':''}`);
    }
    await p.setViewportSize(vp);
    return kotu.length?kotu.join('\n'):true;
  });
  // Yönlendirmeler
  await dene('Yönlendirme','SEO','Kök adres bir dil sayfasına gidiyor, eski #bölüm bağlantıları çalışıyor, olmayan sayfa 404 gösteriyor',async()=>{
    await p.goto(BASE+'/');await bekle(800);const t=await p.evaluate(()=>document.body.innerText.length);if(t<50&&!/\/[a-z]{2}\//.test(p.url()))return 'Kök adres boş';
    await p.goto(BASE+'/tr/#vize');await bekle(900);const u=p.url();const v=await p.evaluate(()=>document.body.innerText);
    if(!/vize/i.test(u)&&!/vize/i.test(v.slice(0,800)))return `/tr/#vize → ${u} (vize bölümüne gitmedi)`;
    const r=await p.goto(BASE+'/yok-boyle-bir-sayfa/');if(BASE.startsWith('https')&&r.status()!==404)return `Olmayan sayfa HTTP ${r.status()} döndü`;
  });
  // Hata bildir formu
  // Hata bildir (Tuna 5.12): site içinden Web3Forms'a gider. Testte servis taklit edilir, gerçek e-posta gönderilmez.
  await dene('Hata bildir','İçerik','"Hata mı gördünüz?" formu açılıyor, site içinden gönderiyor (sayfa, pasaport, dil ekli), teşekkür gösteriyor',async()=>{
    let giden=null;await p.route('https://api.web3forms.com/**',r=>{giden=r.request().postData()||'';r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"success":true}'});});
    try{
      await p.goto(BASE+'/tr/esim/');await p.waitForSelector('iframe',{state:'attached',timeout:10000}).catch(()=>{});await modul(p);
      // Düğme modülün altında: modül verisini alıp uzadıkça düğme aşağı kayar, basış ile bırakış ayrı yere düşerse tarayıcı tıklama üretmez. Sayfa boyu 600 ms sabit kalınca tıkla.
      await p.waitForFunction(()=>{const h=document.documentElement.scrollHeight,t=performance.now();if(window.__boy!==h){window.__boy=h;window.__boyT=t}return t-window.__boyT>600},null,{timeout:15000,polling:50});
      await p.evaluate(()=>{window.__iz=[];for(const k of ['pointerdown','pointerup','click'])addEventListener(k,e=>window.__iz.push(k+':'+(e.target.closest?.('[id]')?.id||e.target.tagName)),true)});
      await p.click('#repbtn');
      if(!await p.waitForFunction(()=>document.querySelector('#repdlg')?.open,null,{timeout:3000}).then(()=>true,()=>false))return 'Form penceresi açılmadı (olaylar: '+(await p.evaluate(()=>window.__iz.join(', ')))+')';
      if(!await p.$('#repmail'))return 'İsteğe bağlı e-posta alanı yok';
      await p.fill('#repform textarea','Test: otomatik işlev testi');await p.click('#repsend');await bekle(800);
      if(!giden)return 'Gönder düğmesi bildirimi göndermedi';
      for(const k of ['access_key','sayfa','pasaport','dil','ne_yanlis'])if(!giden.includes(k))return `Gönderilen bildirimde ${k} yok`;
      const t=await p.evaluate(()=>document.querySelector('#repdlg')?.innerText||'');if(!/Teşekkürler/.test(t))return 'Teşekkür mesajı çıkmadı: '+t.slice(0,80);
    }finally{await p.unroute('https://api.web3forms.com/**');}
  });
  // Doğrulayıcı
  await dene('Bu site resmi mi?','İçerik','Resmi adres "resmi listede", taklit adres uyarı, bilinmeyen adres "bilgi yok" diyor',async()=>{
    await p.goto(BASE+'/tr/dogrulayici/');const f=await modul(p);if(!f)return 'Modül yüklenmedi';
    const sor=async q=>{await f.fill('#q',q);await f.click('#go');await bekle(300);return f.evaluate(()=>document.body.innerText)};
    const a=await sor('https://idata.com.tr/tr');if(!/RESM[İÎ] LİSTEDE(?! YOK)/.test(a))return 'idata.com.tr resmi görünmedi';
    const b2=await sor('ldata.com.tr');if(!/RESM[İÎ] LİSTEDE YOK/.test(b2)||!/benze/i.test(b2))return 'ldata.com.tr taklit uyarısı vermedi';
    const c=await sor('vfsglobal.com.randevu-al.net');if(/RESM[İÎ] LİSTEDE(?! YOK)/.test(c.split('Kontrol edilen')[1]?.slice(0,200)||''))return 'vfsglobal.com.randevu-al.net resmi göründü (tehlikeli)';
  });
  // Vize sihirbazı
  await dene('Vize sihirbazı','İçerik','Sihirbaz ilk seçeneklerle sonuca kadar gidiyor ve başvuru yerini gösteriyor',async()=>{
    await p.goto(BASE+'/tr/sihirbaz/');await bekle(300);let adim=0;
    while(adim<12){const o=await p.$$('.wzopt');if(!o.length)break;await o[0].click();await bekle(250);adim++;}
    const t=await p.innerText('#view');if(!/Size özel sonuç/.test(t))return `${adim} adımdan sonra sonuç çıkmadı`;
    if(!/Başvuru nereye/.test(t))return 'Sonuçta başvuru yeri yok';
  });
  // Seyahatim
  await dene('Seyahatim','Mobil','Seyahat ekleniyor, yenilemede kalıyor, vize ve uyarılar görünüyor, silinebiliyor',async()=>{
    await p.goto(BASE+'/tr/seyahatim/');let f=await modul(p);if(!f)return 'Modül yüklenmedi';
    await f.click('#addb');await f.selectOption('#fvat',{value:'TR'}).catch(()=>{});/* P0 (#115): vatandaşlık dilden tahmin edilmez, test seçer */await f.selectOption('#fdest',{label:'Almanya'}).catch(()=>f.selectOption('#fdest',{index:3}));
    const y=new Date().getFullYear()+1;await f.fill('#fbas',`${y}-01-10`);await f.fill('#fbit',`${y}-01-20`);await f.click('form button[type=submit]');await bekle(500);
    let t=await f.evaluate(()=>document.body.innerText);if(!/gün kaldı/.test(t))return 'Seyahat kartı çıkmadı';
    if(!/Vize/.test(t)||!/seyahat uyarıları/i.test(t))return 'Kartta vize ya da uyarı bölümü yok';
    await p.reload();await bekle(500);f=await modul(p);t=await f.evaluate(()=>document.body.innerText);if(!/gün kaldı/.test(t))return 'Yenileyince seyahat kayboldu';
    await f.click('#wipe');await bekle(200);await f.click('#dY');await bekle(500);
    const t2=await f.evaluate(()=>document.body.innerText);if(/gün kaldı/.test(t2))return '"Tüm verilerimi sil" seyahati silmedi';
  });
  await dene('Seyahatim','Mobil','Veri geç gelirken "Seyahat ekle" çalışıyor, yazılan tarih ve ülke silinmiyor',async()=>{
    const gec=async r=>{await new Promise(z=>setTimeout(z,1500));await r.continue().catch(()=>{});};
    try{
      await p.route('**/veri/seyahatim.json*',gec);await p.goto(BASE+'/tr/seyahatim/');let f=await modul(p);await f.click('#addb');
      if(!await f.waitForSelector('#fvat',{timeout:8000}).catch(()=>null))return 'Veri gelmeden basılınca form açılmadı';
      await p.unroute('**/veri/seyahatim.json*',gec);
      await p.route('**/uyarilar.json*',gec);await p.goto(BASE+'/tr/seyahatim/');f=await modul(p);await f.click('#addb');
      await f.selectOption('#fvat','TR');await f.selectOption('#fdest','DE');await f.fill('#fbas',`${new Date().getFullYear()+1}-01-10`);await bekle(2500);
      const v=await f.evaluate(()=>[document.querySelector('#fdest')?.value,document.querySelector('#fbas')?.value]);if(v[0]!=='DE'||!v[1])return 'Uyarılar sonradan gelince form boşaldı: '+v;
    }finally{await p.unroute('**/veri/seyahatim.json*',gec).catch(()=>{});await p.unroute('**/uyarilar.json*',gec).catch(()=>{});}
  });
  await dene('Seyahatim','Mobil','Konum: izin metni gösteriliyor, onaydan sonra bulunduğu ülke bulunuyor (Edirne → Türkiye)',async()=>{
    await p.goto(BASE+'/tr/seyahatim/');const f=await modul(p);await f.click('#locB');await bekle(300);
    const t=await f.evaluate(()=>document.body.innerText);if(!/izin veriyorum/i.test(t))return 'İzin metni çıkmadı';
    await f.getByText('Okudum, izin veriyorum').click();await bekle(1500);
    const t2=await f.evaluate(()=>document.body.innerText);if(!/bulunduğunuz ülke[^\n]*Türkiye/.test(t2))return 'Konumdan ülke bulunmadı';
  });
  // Havalimanı
  await dene('Havalimanı','İçerik','IST, dış hat, 14:30 kalkış → en geç varış 11:30',async()=>{
    await p.goto(BASE+'/tr/havalimani/');const f=await modul(p);await f.click('button.chip');await f.fill('#dep','14:30');await f.selectOption('#typ',{index:0});await bekle(300);
    const t=await f.evaluate(()=>document.body.innerText);if(!/En geç varış: 11:30/.test(t))return 'Hesap beklenen sonucu vermedi: '+(t.match(/En geç varış[^\n]*/)||['yok'])[0];
  });
  // Yolda uyarı formu ve kara yolu vinyet sayfası 5.12'de kaldırıldı (Tuna: sıla yolu/sınır kapısı sayfaları iptal); testleri de kalktı.
  // İçerik dolu mu: eSIM, vinyet, künye
  await dene('eSIM','Ticaret','eSIM karşılaştırması tabloyla yükleniyor',async()=>{await p.goto(BASE+'/tr/esim/');const f=await modul(p);const n=await f.$$eval('tr,li,.card',e=>e.length);if(n<5)return `Yalnızca ${n} satır`;});
  await dene('Künye','Hukuk','Künye sayfasında iletişim adresi var',async()=>{await p.goto(BASE+'/tr/kunye/');const t=await p.innerText('body');if(!/@verotrip\.com/.test(t))return 'İletişim e-postası yok';});
  // Ortaklık bağlantıları (DiscoverCars): her dilde görünür, ortaklık kodu ve rel=sponsored taşıyor, hedef kodu koruyor
  for(const L of LANGS){
    await dene('Ortaklık','Ticaret',`DiscoverCars bağlantısı (${L}): Fiyat karşılaştır sayfasında a_aid=verotrip ile`,async()=>{
      const kotu=[];
      for(const r of ['fiyat']){
        const res=await p.goto(BASE+`/${L}/${r}/`);if(!res||res.status()>=400){kotu.push(`/${L}/${r}/ açılmadı`);continue;}await bekle(300);
        const a=await p.evaluate(()=>{let o=[...document.querySelectorAll('a[href*="discovercars"]')];document.querySelectorAll('iframe').forEach(f=>{try{o=o.concat([...f.contentDocument.querySelectorAll('a[href*="discovercars"]')])}catch(e){}});return o.map(x=>({h:x.href,rel:x.rel,vis:x.offsetParent!==null}))});
        if(!a.length)kotu.push(`/${L}/${r}/: bağlantı yok`);
        for(const x of a){if(new URL(x.h).searchParams.get('a_aid')!=='verotrip')kotu.push(`/${L}/${r}/: kod yok ${x.h}`);if(!/sponsored/.test(x.rel))kotu.push(`/${L}/${r}/: rel=sponsored yok`);}
        if(a.length&&!a.some(x=>x.vis))kotu.push(`/${L}/${r}/: bağlantı görünmüyor`);
      }
      return kotu.length?kotu.join('\n'):true;
    });
  }
  await dene('Ortaklık','Ticaret','DiscoverCars hedefi açılıyor ve yönlendirmede ortaklık kodu kaybolmuyor',async()=>{
    let r;try{r=await p.request.get('https://www.discovercars.com/?a_aid=verotrip',{timeout:20000,maxRedirects:10});}catch(e){console.log('uyarı: discovercars erişilemedi',String(e).slice(0,80));return true;}
    if(r.status()===403||r.status()===429){console.log('uyarı: discovercars bot engeli',r.status());return true;}
    if(r.status()>=400)return `HTTP ${r.status()}`;
    if(!/a_aid=verotrip/.test(r.url()))return `Yönlendirme sonrası kod kayboldu: ${r.url()}`;
  });
  // PWA
  await dene('PWA','Mobil','Manifest geçerli, ikonlar ve service worker dosyası erişilebilir',async()=>{
    const m=await (await p.request.get(BASE+'/site.webmanifest')).json();if(!m.name||!m.icons?.length||!m.start_url)return 'Manifest eksik alan';
    for(const i of m.icons){const r=await p.request.get(new URL(i.src,BASE+'/').href);if(r.status()!==200)return `İkon yok: ${i.src}`;}
    const s=await p.request.get(BASE+'/sw.js');if(s.status()!==200)return 'sw.js yok';
  });
  if(hatalar.length)kaydet('Özellik testleri','Tasarım','Testler sırasında JS hatası',false,hatalar.slice(0,15).map(h=>h.join(' · ')).join('\n'));
  await ctx.close();
}

// 3) Vize tutarlılığı: her dilde, örneklenen ülke sayfalarında vize etiketi (Türk pasaportu, umuma), resmî alıntı metnindeki durum
//    ve TR sayfasındaki sonuç aynı olmalı. Ters yönden (o ülke vatandaşının Türkiye'ye girişi) gelen metin burada yakalanır.
//    Etiketlerde Türkçe sızıntısı (ğ/ı/ş ya da TR sözlüğündeki etiketin aynısı) da hata.
const SERBEST=/exempt|visa[- ]free(?! of charge)|without (a )?visa|no visa (is )?required|do not (need|require) (a )?visa|vizesiz|vizeden muaf|muaftır|visumfrei|ohne visum|befreit|exempt[ée]s? de visa|sans visa|dispens|exentos? de visado|sin visado|esent[ie] dal visto|senza visto|vrijgesteld|zonder visum|visumvrij|безвиз|без виз|освобожд|免签|免簽|ビザ免除|ビザ不要|معف[ىي]+ من التأشيرة|بدون تأشيرة/i;
const GEREKLI=/visa (is )?required|required to (obtain|have) a visa|must (obtain|apply for|have) a visa|need a visa|require (a )?visa|subject to (a )?visa|vizeye tabi|vize alma(ları|sı) gerek|vize gerekli|visumpflicht|benötigen ein visum|visa (est )?obligatoire|soumis à (un )?visa|soumis au visa|necesitan (un )?visado|sujetos? a visado|visto obbligatorio|soggett[io] (al|a) visto|visumplicht|нужна виза|требуется виза|需要签证|需要簽證|ビザが必要|تأشيرة مطلوبة|يحتاجون (إلى )?تأشيرة|e-?visa|e-?vize|electronic visa|visa on arrival|kapıda vize/i;
const kategori=k=>!k?null:['vizesiz','on_izin','serbest_dolasim'].includes(k)?'serbest':['vize','evize','kosullu_evize','kapida'].includes(k)?'gerekli':null;
// Havalimanı transit vizesi muafiyeti (gemi mürettebatı vb.) ülkeye giriş kuralı değildir: o cümle sınıflandırmaya girmez (2.01.2027, /fr/ulke-nl/ "exemptés du visa de transit" serbest okunuyordu).
const TRANSIT_MUAF=/visa de transit|transit visa|transitvisum|visado de tránsito|visto di transito|transitvisum|транзитн\S* виз|تأشيرة (ال)?عبور|过境签证|通過ビザ/i;
const metinKategori=t=>{const m=t.split(/(?<=\.\s|。)/).filter(c=>!(TRANSIT_MUAF.test(c)&&SERBEST.test(c))).join('');const a=SERBEST.test(m),g=GEREKLI.test(m);return a&&!g?'serbest':g&&!a?'gerekli':null;};
function vizeUlkeleri(){
  const d=path.join(ROOT,'tr');if(!fs.existsSync(d))return[];
  const hepsi=fs.readdirSync(d).filter(x=>/^ulke-[a-z]{2}$/.test(x)).map(x=>x.slice(5)).sort();
  const gun=process.env.TOHUM?+process.env.TOHUM:Math.floor(Date.now()/864e5);
  const n=+process.env.VIZE_ULKE||8,o=new Set(hepsi.includes('de')?['de']:[]);
  for(let i=0;o.size<Math.min(n,hepsi.length)&&i<n*4;i++)o.add(hepsi[(gun*13+i*37)%hepsi.length]);
  return [...o];
}
async function vizeTutarlilik(b){
  const ctx=await b.newContext({...VP.masaustu,serviceWorkers:'block'});
  await ctx.addInitScript(()=>{try{localStorage.setItem('vt-cerez','0');localStorage.setItem('vt-rota',JSON.stringify({from:'TR',sel:1}))}catch(e){}});
  const hatalar=[];const p=await yeniSayfa(ctx,hatalar);
  const oku=()=>p.evaluate(()=>{
    let S={},TR={},U={};try{S=uu('st')||{};TR=(ULKEUI.tr||{});U=ULKEUI[L]||{};}catch(e){}
    const kod=el=>{if(!el)return null;const t=el.textContent.trim().replace(/\u2011/g,'-');  // rozetlerde bölünmez tire (U+2011)
    return Object.keys(S).find(k=>S[k]===t)||('?'+t);};
    const umuma=document.querySelector('.ppt .pplist li .st');let kpi=document.querySelector('.chero a.kpi[href="#vize"] .st, .chero a.kpi[href$="/vize/"] .st, .kpis a.kpi[href$="/vize/"] .st, .kpis .kpi.kvz .st');  // ülke şablonu (1.12): KPI'lar Giriş ve vize bölümünde
    // Dışişleri listesi yerine doğrulanmış rota verisi gösterilen ülkelerde (vt[3]: RW, KN) üst kartın yerinde #ppvz kutusu durur; eTA'lı kutuda belge adı yazar.
    let kpiKod=null;if(!kpi){kpi=document.querySelector('#ppvz .st');const [on,son]=String(U.onIzinB||'').split('{b}').map(x=>x.replace(/-/g,'\u2011').trim()),m=kpi&&kpi.textContent.trim();if(son!==undefined&&m&&m!==String((S||{}).on_izin||'').replace(/-/g,'\u2011')&&m.startsWith(on)&&m.endsWith(son))kpiKod='on_izin';}
    const alinti=document.querySelector('blockquote.quote');const metin=alinti?(alinti.firstChild&&alinti.firstChild.nodeType===3?alinti.firstChild.textContent:alinti.innerText).trim():'';
    // Türkçe sızıntısı: TR sözlüğündeki etiketler (bu dilde farklıysa) ve Türkçeye özgü harfler
    const trDeg=new Set();for(const [k,v] of Object.entries(TR)){if(typeof v==='string'&&v!==U[k])trDeg.add(v.trim());}
    for(const [k,v] of Object.entries(TR.st||{}))if(v!==(U.st||{})[k])trDeg.add(v.trim());
    const etiket=[...document.querySelectorAll('.chero .kl,.chero .st,.kpis .kl,.kpis .st,.chero .eyebrow,.ppt h3,.ppt .muted,.ppt .pn,.ppt .st,section.cblock>h2,.where h3,.wiz b')].map(e=>e.textContent.trim()).filter(Boolean);
    const sizinti=L==='tr'?[]:etiket.filter(t=>/[ğıİş]/.test(t.replace(/Türkiye/g,''))||trDeg.has(t));
    return {umuma:kod(umuma),kpi:kpiKod||kod(kpi),metin,sizinti:[...new Set(sizinti)]};});
  const kotu=[];let sayi=0;
  for(const iso of vizeUlkeleri()){
    const s={};
    for(const L of ['tr',...LANGS.filter(x=>x!=='tr')]){
      const r=`/${L}/ulke-${iso}/`;p._cur=r;sayi++;
      try{const res=await p.goto(BASE+r,{waitUntil:'load',timeout:30000});if(!res||res.status()>=400){kotu.push(`${r}: açılmadı`);continue;}await p.waitForSelector('.chero',{timeout:8000}).catch(()=>{});await bekle(250);if(await p.$('#ppvz'))await p.waitForSelector('#ppvz .st',{timeout:8000}).catch(()=>{});}
      catch(e){kotu.push(`${r}: açılmadı`);continue;}
      let d;try{d=await oku();}catch(e){kotu.push(`${r}: okunamadı ${String(e).split('\n')[0].slice(0,80)}`);continue;}
      s[L]=d;const tr=s.tr||{};
      if(d.umuma&&d.umuma[0]==='?')kotu.push(`${r}: vize etiketi tanınmadı "${d.umuma.slice(1)}"`);
      if(d.umuma&&!d.kpi)kotu.push(`${r}: Türk pasaportu seçili ama üst kartta vize etiketi yok`);
      if(d.kpi&&d.umuma&&d.kpi!==d.umuma)kotu.push(`${r}: üst kart (${d.kpi}) ile pasaport listesi (${d.umuma}) farklı`);
      if(L!=='tr'&&tr.umuma!==undefined&&d.umuma!==tr.umuma)kotu.push(`${r}: vize etiketi ${d.umuma}, TR sayfasında ${tr.umuma}`);
      const mk=metinKategori(d.metin),ek=kategori(d.umuma);
      if(mk&&ek&&mk!==ek)kotu.push(`${r}: etiket ${d.umuma} (${ek}) ama metin ${mk}: "${d.metin.slice(0,90)}"`);
      const trk=kategori(tr.umuma);if(L!=='tr'&&mk&&trk&&mk!==trk&&!(ek&&mk!==ek))kotu.push(`${r}: metin ${mk}, TR sayfası ${tr.umuma}: "${d.metin.slice(0,90)}"`);
      for(const t of d.sizinti)kotu.push(`${r}: etikette Türkçe "${t.slice(0,60)}"`);
    }
  }
  const yeni=ayikla(kotu,x=>'Vize tutarlılığı '+x);
  kaydet('Vize tutarlılığı','SEO',`Vize etiketi, resmî metin ve TR sayfası aynı sonucu veriyor; etiketlerde Türkçe yok (${sayi} sayfa)`,yeni.length===0,yeni.slice(0,30).join('\n'));
  if(hatalar.length)console.log('vize tutarlılığı uyarı:',hatalar.slice(0,5).map(h=>h.join(' · ')).join(' | '));
  await ctx.close();
}

(async()=>{
  const t0=Date.now();const b=await chromium.launch();
  if(!PN){icBaglantilar();alanAdlari();surumKapisi();await ozellikler(b);}
  if(PARCA!=='ozellik'){await vizeTutarlilik(b);await tarama(b);}
  await b.close();
  const hata=sonuc.filter(s=>!s.ok);
  const sure=Math.round((Date.now()-t0)/1000);
  let md=`# VeroTrip işlev testi\n\n${new Date().toISOString().slice(0,16).replace('T',' ')} UTC · ${BASE} · ${PARCA?'parça '+PARCA+' · ':''}${PARCA==='ozellik'?11:LANGS.length} dil · ${sure} sn\n\n**${sonuc.length-hata.length}/${sonuc.length} test geçti.**\n\n`;
  if(hata.length){md+='## Başarısız\n\n';for(const h of hata)md+=`- **${h.alan}** (sorumlu: ${h.sahip}): ${h.ad}\n${h.ayrinti?'  ```\n  '+h.ayrinti.replace(/\n/g,'\n  ')+'\n  ```\n':''}`;}
  if(uyar.length)md+=`\n## Bilinen sorunlar (uyarı, PR'ı düşürmez): ${uyar.length}\n\n`+[...new Set(uyar)].slice(0,30).map(x=>'- '+x).join('\n')+'\n';
  const bitti=PARCA?[]:BILINEN.filter(b=>!goruldu.has(b.anahtar)&&!b.yalniz_duzen);
  if(bitti.length)md+=`\n## Artık görülmeyen bilinen sorunlar (bilinen-sorunlar.json'dan silin)\n\n`+bitti.map(b=>'- '+b.anahtar).join('\n')+'\n';
  md+='\n## Tüm testler\n\n'+sonuc.map(s=>`- ${s.ok?'✅':'❌'} ${s.alan}: ${s.ad}`).join('\n')+'\n';
  fs.writeFileSync('test-sonuc.md',md);fs.writeFileSync('test-sonuc.json',JSON.stringify({tarih:new Date().toISOString(),base:BASE,sonuc},null,1));
  console.log(md.split('## Tüm')[0]);process.exit(hata.length?1:0);
})();
