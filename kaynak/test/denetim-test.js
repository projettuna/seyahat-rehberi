// Denetim kapısı (22.12.2026): ziyaretçi denetiminin P0 bulguları bir daha yayına çıkamasın. Her PR'da ve gece turunda koşar, örneklem YOKTUR.
// D-A turkiye     Türk olmayan pasaportta (DE, IN) hiçbir sayfada Türkiye'ye özel içerik görünmez: tr/ altındaki her ortak sayfa, menüde olmayan eski
//                 adresler (yakinda, firmalar, topluluk, tavsiye, uyarilar, hava, sihirbaz, sihirbaz-xx, dogrulayici, guven) dahil.
// D-B pasaportsuz Pasaport seçilmemişken ülke sayfasında ve ana sayfada "Türkiye'den başvuru" bağlantısı/düğmesi çıkmaz (11 dil).
// D-C bos-kutu    Çerçevesi ya da zemini görünen ama içi boş kutu yoktur; "hidden" yazan öğe gerçekten gizlidir.
// D-D gitmeyin    ABD tavsiyesi 4 (Gitmeyin) olan her ülkede uyarı ilk bölümden önce ve sayfanın başındadır.
// D-E ortak-hedef Ortak bağlantısı ortağın ana sayfasına değil o ülkeye/şehre gider. Bilinen istisnalar: denetim-istisna.json (gerekçeli).
// D-F turkiye-izi Site Türkiye merkezli görünmez (Tuna 24.12.2026): genel sayfaların içeriğinde hiçbir pasaportta (TÜRK PASAPORTU DAHİL, pasaportsuz da) ve hiçbir
//                 dilde Türkiye'nin adı bile geçmez. Eskiden bütün kurallar yalnız yabancı pasaportla koşuyordu; Türk pasaportuyla görünen eSIM/BTK satırları bu yüzden bulunmamıştı.
// Kullanım: depo kökünde sunucu açıkken `BASE=http://localhost:8765 node kaynak/test/denetim-test.js`; KURAL=A,C yalnız o kurallar, ISCI=4.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const {bul,TR_BASVURU}=require('./turkiye-isaret.js');
const BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,''),ROOT=path.join(__dirname,'../..'),ISCI=+process.env.ISCI||4;
const KURAL=(process.env.KURAL||'A,B,C,D,E,F').split(',');
const oku=f=>JSON.parse(fs.readFileSync(path.join(ROOT,f),'utf8')),var_=f=>fs.existsSync(path.join(ROOT,f));
const DILLER=['tr','en','de','fr','es','it','nl','ru','ar','zh','ja'].filter(l=>var_(l+'/index.html'));
const ISTISNA=oku('kaynak/test/denetim-istisna.json').ortakAnaSayfa;
const ORT=oku('kaynak/rehber/ortaklar.json').ortaklar.filter(o=>o.aktif);
const dizin=L=>fs.readdirSync(path.join(ROOT,L)).filter(d=>var_(L+'/'+d+'/index.html'));
// Konusu Türkiye olan ya da hukuki sayfalar (veri sorumlusunun adresi) A kuralının dışında; ülke sayfaları capraz-test.js T1'de.
const MUAF=/^(vize-giris|konsolosluk-turkiyede|ulke-.*|kunye|gizlilik|kosullar|cerez)$/;
const hata=new Map(),ekle=(k,yer,ne)=>{const a=k+' | '+yer+' | '+ne;hata.set(a,1)};

// Yalnız bir dilde bulunan, konusu başlığında yazan arama açılış sayfasının kendi başlığı serbesttir ("Türk vatandaşları için Yunan adaları…").
const serbest=(yol,s)=>{if(var_('tr'+yol.slice(3)+'index.html')&&var_('en'+yol.slice(3)+'index.html'))return false;
  const m=fs.readFileSync(path.join(ROOT,yol,'index.html'),'utf8').match(/<article class="seo">[\s\S]{0,800}?<h1[^>]*>([^<]+)<\/h1>/);return!!m&&m[1].replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").trim()===s};

// ---- İş listesi: [pasaport ya da null, adres, kurallar, genişlik] ----
const isler=[],isle=(P,yol,k,w)=>{if((k=k.filter(x=>KURAL.includes(x))).length)isler.push([P,yol,k,w||1280])};
for(const L of ['tr','en','de'])for(const d of dizin(L))if(!MUAF.test(d))isle('DE','/'+L+'/'+d+'/',['A','C']);
for(const d of dizin('tr'))if(!MUAF.test(d)&&!/^(sihirbaz|basvuru)-/.test(d))isle('IN','/tr/'+d+'/',['A','C','E'],390);
for(const L of ['tr','en'])for(const d of fs.existsSync(path.join(ROOT,L,'guides'))?dizin(L+'/guides'):[])isle('IN','/'+L+'/guides/'+d+'/',['A','C','E']);
for(const L of DILLER)for(const y of ['','ulke-fr/','ulke-de/','ulke-gr/','ulke-us/'])if(var_(L+'/'+y+'index.html'))isle(null,'/'+L+'/'+y,['B','C']);
const REHBER=fs.readdirSync(path.join(ROOT,'veri/ulke-rehber')).filter(f=>/^[A-Z]{2}\.json$/.test(f)).map(f=>f.slice(0,2)).filter(i=>var_('tr/ulke-'+i.toLowerCase()+'/index.html'));
REHBER.forEach((i,k)=>{const s=i.toLowerCase();
  // Bölgesel Booking kutuları pasaporta bağlı: DE (DACH), BR ve ortaksız IN sırayla; TR her ülkede. Boş kutu her birinde aranır.
  isle(['DE','IN','BR'][k%3],'/tr/ulke-'+s+'/',['C','E']);isle('TR','/tr/ulke-'+s+'/',['C','E'],390);
  const c=dizin('tr/ulke-'+s)[0];if(c)isle(['DE','IN','BR'][k%3],'/tr/ulke-'+s+'/'+c+'/',['C','E']);});
const TV=(()=>{const j=oku('kaynak/rehber/ulkeler-ozet.json').ulkeler;return Object.keys(j).filter(i=>j[i].tv&&j[i].tv[0]===4&&var_('tr/ulke-'+i.toLowerCase()+'/index.html'))})();
TV.forEach((i,k)=>{const s='ulke-'+i.toLowerCase()+'/';isle('DE','/tr/'+s,['C','D'],390);const L=DILLER[1+k%(DILLER.length-1)];if(var_(L+'/'+s+'index.html'))isle(null,'/'+L+'/'+s,['D'])});

// D-F: hedef ülke Fransa seçiliyken genel sayfalar. Türk pasaportu her dilde; pasaportsuz ve ABD tr/en'de.
const IZ_SAYFA=['','esim/','pratik/','dil/','hava/','hava-grev/','saglik/','hazirlik/','ucus/','uyarilar/','travel-tools/','travel-map/','hakkimizda/'];
for(const L of DILLER)for(const y of IZ_SAYFA)if(var_(L+'/'+y+'index.html'))for(const P of L==='tr'||L==='en'?['TR','US',null]:['TR'])isle(P,'/'+L+'/'+y,['F']);
// Ülke adı 11 dilde; yalnız ülkenin adından ibaret satır (ülke kartı, seçici, pasaport çipi) ve "Pasaport: Türkiye → …" satırı serbesttir. Türkçe sayfadaki lira çevrimi kaynağını (TCMB) yazar.
// Türkmenistan ile Turks ve Caicos başka ülkelerdir (ülke listesinde adları geçer).
const IZ=/T[üu]rk(?!m[eé]n|s-? (?:and|&|und|en|ve|e) )|Turqu(?!es-et-Ca[iï]ques)|Turch(?!ese)|Турц|турец|تركي|土耳其|トルコ|(?<![\p{L}])(?:BTK|MGM|HGS|KVKK)(?![\p{L}])|[İI]stanbul|Estambul|Стамбул|إسطنبول|伊斯坦布尔|イスタンブール/u;
const IZ_SERBEST=/^(?:Türkiye|Turkey|Türkei|Turquie|Turkije|Turquía|Turchia|Турция|تركيا|土耳其|トルコ|[İI]stanbul|Estambul|Стамбул|إسطنبول|伊斯坦布尔|イスタンブール)$|[→←]/u;
const IZ_METIN=()=>{const k=[...document.querySelectorAll('select,.ppchip,#sitelang')],e=k.map(x=>x.style.display);k.forEach(x=>x.style.display='none');document.querySelectorAll('details').forEach(d=>d.open=true);
  const t=[document.querySelector('main'),document.querySelector('footer')].filter(Boolean).map(x=>x.innerText).join('\n')||document.body.innerText;k.forEach((x,i)=>x.style.display=e[i]);
  return t+'\n'+[...document.querySelectorAll('meta[name=description],meta[property="og:description"],title')].map(m=>m.content||m.textContent).join('\n')};

// DENETIM_PARCA=i/n: işlerin i. parçası (PR'da paralel); parçalar birlikte tam listeyi verir.
const [CI,CN]=(process.env.DENETIM_PARCA||'1/1').split('/').map(Number);
if(!(CN>=1&&CI>=1&&CI<=CN)){console.error('DENETIM_PARCA geçersiz');process.exit(1)}
isler.splice(0,isler.length,...isler.filter((_,i)=>i%CN===CI-1));

// ---- Sayfa içi ölçümler (her çerçevede) ----
const METIN=()=>{const s=[...document.querySelectorAll('select')],e=s.map(x=>x.style.display);s.forEach(x=>x.style.display='none');const t=document.body.innerText||'';s.forEach((x,i)=>x.style.display=e[i]);return t};
const BOS=()=>{const o=[],gor=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return e.checkVisibility()&&s.visibility!=='hidden'&&+s.opacity>.05&&r.width>0&&r.height>0};
  const ad=e=>'<'+e.tagName.toLowerCase()+(e.id?' id="'+e.id+'"':'')+(typeof e.className==='string'&&e.className?' class="'+e.className+'"':'')+'>';
  const MEDYA='img,svg,canvas,video,iframe,input,select,textarea,button,hr,progress,meter,picture,object';
  for(const e of document.querySelectorAll('body *')){if(e.closest('svg,select'))continue;const r=e.getBoundingClientRect();
    if(e.hidden&&gor(e)){o.push('"hidden" yazıyor ama görünüyor ('+Math.round(r.height)+' px): '+ad(e));continue}
    if(r.width<40||r.height<20||!gor(e)||e.matches(MEDYA)||e.querySelector(MEDYA)||(e.innerText||'').trim())continue;
    if(e.getAttribute('aria-hidden')==='true'||e.closest('[aria-hidden="true"]')||e.getAttribute('role')==='img'||e.getAttribute('aria-label'))continue;
    const s=getComputedStyle(e),z=s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='transparent',c=parseFloat(s.borderTopWidth)>0&&parseFloat(s.borderBottomWidth)>0,g=s.boxShadow!=='none';
    if(s.backgroundImage!=='none')continue;const b=getComputedStyle(e,'::before').content,a=getComputedStyle(e,'::after').content;if([a,b].some(x=>x!=='none'&&x!=='normal'&&x!=='""'))continue;
    if(z||c||g)o.push('içi boş kutu ('+Math.round(r.width)+'×'+Math.round(r.height)+' px): '+ad(e))}
  return[...new Set(o)].slice(0,5)};
const BAG=()=>[...document.querySelectorAll('a[href],button')].filter(e=>e.checkVisibility()).map(e=>({h:e.getAttribute('href')||'',t:(e.innerText||'').trim().slice(0,120)}));
const UYARI=()=>{const u=document.querySelector('.tvust'),h=document.querySelector('section.cblock, #c-vize');if(!u||!u.checkVisibility())return null;const y=e=>Math.round(e.getBoundingClientRect().top+scrollY);return{y:y(u),b:h?y(h):1e6}};
const ORTAK=()=>[...document.querySelectorAll('a[rel~=sponsored]')].map(a=>a.href);

// Bağlantının son hedefi ortağın ana sayfası mı? CJ/impact sarmalayıcılarında url=/u= içindeki hedefe bakılır; kısa bağlantıda ortaklar.json'daki genel adres ana sayfa sayılır.
function anaSayfa(href){let u;try{u=new URL(href)}catch(e){return null}
  const genel=ORT.find(o=>{try{const g=new URL(o.url);return g.hostname===u.hostname&&g.pathname===u.pathname&&!u.searchParams.get('u')&&(u.searchParams.get('url')||'')===(g.searchParams.get('url')||'')&&(u.searchParams.get('si')||'')===(g.searchParams.get('si')||'')}catch(e){return false}});
  const ic=u.searchParams.get('url')||u.searchParams.get('u')||u.searchParams.get('ued');let son=u;if(ic)try{son=new URL(ic)}catch(e){}
  const kok=/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/?)?(?:index\.html)?$/i.test(son.pathname)&&!/(^|&)(ss|q|query|destination)=/.test(son.search.slice(1));
  return genel?{id:genel.id,son}:kok&&(ic||!/sjv\.io|pxf\.io/.test(u.hostname))?{id:(ORT.find(o=>o.url.includes(son.hostname.replace(/^www\./,'')))||{id:son.hostname}).id,son}:null}

(async()=>{const t0=Date.now(),b=await chromium.launch();let n=0;
  await Promise.all(Array.from({length:ISCI},async()=>{while(isler.length){const [P,yol,k,w]=isler.shift(),yer=yol+' (pasaport: '+(P||'seçilmemiş')+(w<500?', telefon':'')+')';
    const c=await b.newContext({viewport:{width:w,height:w<500?800:900},isMobile:w<500,hasTouch:w<500,serviceWorkers:'block'});
    await c.addInitScript(([P,to])=>{try{if(P)localStorage.setItem('vt-rota',JSON.stringify({from:P,to,sel:1}));localStorage.setItem('vt-cerez','0')}catch(e){}},[P,k.includes('F')?'FR':'']);
    const p=await c.newPage();await p.route(u=>!String(u).startsWith(BASE)&&!/^(data|blob|about):/.test(String(u)),r=>r.abort());
    try{await p.goto(BASE+yol,{waitUntil:'load',timeout:30000});
      await p.waitForFunction(()=>{const m=document.querySelector('main');return m&&m.innerText.trim().length>20&&!document.querySelector('.dwait')},null,{timeout:6000}).catch(()=>{});
      await p.waitForTimeout(k.includes('A')||k.includes('F')?700:350);n++;
      for(const f of p.frames()){const F=fn=>f.evaluate(fn).catch(()=>null);
        // Örtülü modül (Türkiye'ye özel içerik, "Yine de göster" perdesi) çerçevesi görünmüyorsa atlanır
        if(f!==p.mainFrame()){const el=await f.frameElement().catch(()=>null);if(!el||!await el.evaluate(e=>e.checkVisibility()).catch(()=>false))continue}
        if(k.includes('A'))for(const s of ((await F(METIN))||'').split('\n')){const m=bul(s,yol);if(m&&!serbest(yol,s.trim())){ekle('D-A turkiye',yer,'"'+m[0].trim()+'" → '+s.trim().slice(0,150));break}}
        if(k.includes('F'))for(const s of new Set(((await F(IZ_METIN))||'').split('\n').map(x=>x.trim())))if(IZ.test(s)&&!IZ_SERBEST.test(s))ekle('D-F turkiye-izi',yer,s.slice(0,170));
        if(k.includes('B'))for(const x of (await F(BAG))||[])if(/\/(sihirbaz|konsolosluk-turkiyede)(-[a-z]{2})?\/|#sihirbaz/.test(x.h)||TR_BASVURU.test(x.t))ekle('D-B pasaportsuz',yer,'"'+x.t+'" → '+x.h);
        if(k.includes('C'))for(const x of (await F(BOS))||[])ekle('D-C bos-kutu',yer,x);}
      if(k.includes('D')){const u=await p.evaluate(UYARI);if(!u)ekle('D-D gitmeyin',yer,'4 · Gitmeyin uyarısı sayfanın başında yok');else if(u.y>u.b||u.y>1000)ekle('D-D gitmeyin',yer,'uyarı '+u.y+'. pikselde, ilk bölüm '+u.b+'. pikselde: uyarı önce gelmeli')}
      if(k.includes('E')){const iso=(yol.match(/ulke-([a-z]{2})/)||['',''])[1].toUpperCase(),sayfa=yol.split('/')[2];for(const h of new Set(await p.evaluate(ORTAK))){const a=anaSayfa(h);if(a&&!ISTISNA.some(i=>i.ortak===a.id&&(i.ulke==='*'||(i.ulke||[]).includes(iso)||(i.sayfa||[]).includes(sayfa))))ekle('D-E ortak-hedef',yer,a.id+' düğmesi ana sayfaya gidiyor: '+h.slice(0,170))}}
    }catch(e){ekle('D-0 acilmadi',yer,String(e).slice(0,140))}
    await c.close()}}));
  await b.close();
  const l=[...hata.keys()].sort(),grup={};for(const x of l)(grup[x.split(' | ')[0]]=grup[x.split(' | ')[0]]||[]).push(x);
  console.log('## Denetim kapısı\n\n'+(l.length?'**'+l.length+' ihlal**':'Tüm kurallar geçti.')+' ('+n+' sayfa, '+Math.round((Date.now()-t0)/1000)+' sn)\n');
  for(const [g,x] of Object.entries(grup)){console.log('### '+g+' ('+x.length+')\n');for(const s of x.slice(0,+process.env.SATIR||40))console.log('- '+s.split(' | ').slice(1).join(': '));if(x.length>40)console.log('- … +'+(x.length-40));console.log('')}
  process.exit(l.length?1:0);
})();
