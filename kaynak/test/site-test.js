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
const LANGS=process.env.HIZLI?['tr','ar']:ALL;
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
  return [...sec(ad.filter(x=>x.startsWith('ulke-')).map(x=>`/${L}/${x}/`),3),...sec(ad.filter(x=>x.startsWith('basvuru-')).map(x=>`/${L}/${x}/`),1),...sec(ad.filter(x=>x.startsWith('sihirbaz-')).map(x=>`/${L}/${x}/`),1),...sec(alt('vize'),2),...sec(alt('vize-giris'),2),...sec(alt('kara-yolu'),1)];
}

async function yeniSayfa(ctx,hatalar){
  const p=await ctx.newPage();p._cur='';
  p.on('pageerror',e=>hatalar.push([p._cur,'JS hatası',String(e).slice(0,200)]));
  p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|favicon|google-analytics|googletagmanager/.test(m.text()))hatalar.push([p._cur,'konsol',m.text().slice(0,200)])});
  p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(BASE)&&!/\/(olmayan|yok-boyle)/.test(r.url()))hatalar.push([p._cur,'HTTP '+r.status(),r.url().replace(BASE,'')])});
  return p;
}
async function modul(p){const h=await p.$('iframe');return h?await h.contentFrame():null;}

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
          const txt=(document.querySelector('#view')?.innerText||'')+(document.querySelector('iframe')?.contentDocument?.body?.innerText||'');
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
    for(const x of s.matchAll(HOST)){const h=(x[1]||x[2]||x[3]).split(':')[0].toLowerCase();if(!/[^\x00-\x7F]/.test(h)||IDN_IZINLI.includes(h))continue;if(!bul.has(h))bul.set(h,new Set());bul.get(h).add(f.replace(ROOT,''));}}}};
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
      await p.goto(BASE+`/${L}/`);await p.fill('#q',q);await bekle(500);
      const n=await p.evaluate(()=>{const f=document.querySelector('form.search');return [...f.parentElement.querySelectorAll('a[href]')].filter(a=>a.offsetParent).length});
      if(n<3)return `"${q}" için ${n} sonuç`;
      const before=p.url();await p.press('#q','Enter');await bekle(800);
      const t=await p.evaluate(()=>document.body.innerText);if(!t.includes(q))return `Enter sonrası sayfada "${q}" yok (${p.url()})`;
    });
  }
  // Tema
  await dene('Tema','Tasarım','Tema düğmesi koyu/açık arasında geçiyor ve tercih yenilemede korunuyor',async()=>{
    await p.goto(BASE+'/tr/');const t0=await p.evaluate(()=>document.documentElement.dataset.theme||'');
    await p.click('#themebtn');await bekle(200);const t1=await p.evaluate(()=>document.documentElement.dataset.theme||'');
    if(t0===t1)return `Tema değişmedi (${t0})`;
    const bg1=await p.evaluate(()=>getComputedStyle(document.body).backgroundColor);
    await p.reload();await bekle(300);const t2=await p.evaluate(()=>document.documentElement.dataset.theme||'');
    if(t2!==t1)return `Yenileyince tema geri döndü (${t1} → ${t2})`;
    await p.click('#themebtn');await bekle(200);const bg2=await p.evaluate(()=>getComputedStyle(document.body).backgroundColor);
    if(bg1===bg2)return `Arka plan rengi değişmedi (${bg1})`;
  });
  // Dil seçici
  await dene('Dil seçici','Tasarım','Dil seçici aynı sayfanın diğer diline gidiyor (tr → en, ar sağdan sola)',async()=>{
    await p.goto(BASE+'/tr/esim/');await p.selectOption('#sitelang','en');await p.waitForURL(/\/en\//,{timeout:5000});
    if(!/\/en\/esim\/?/.test(p.url()))return `tr/esim → ${p.url()} (aynı sayfa değil)`;
    await p.selectOption('#sitelang','ar');await p.waitForURL(/\/ar\//,{timeout:5000});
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
  // Yönlendirmeler
  await dene('Yönlendirme','SEO','Kök adres bir dil sayfasına gidiyor, eski #bölüm bağlantıları çalışıyor, olmayan sayfa 404 gösteriyor',async()=>{
    await p.goto(BASE+'/');await bekle(800);const t=await p.evaluate(()=>document.body.innerText.length);if(t<50&&!/\/[a-z]{2}\//.test(p.url()))return 'Kök adres boş';
    await p.goto(BASE+'/tr/#vize');await bekle(900);const u=p.url();const v=await p.evaluate(()=>document.body.innerText);
    if(!/vize/i.test(u)&&!/vize/i.test(v.slice(0,800)))return `/tr/#vize → ${u} (vize bölümüne gitmedi)`;
    const r=await p.goto(BASE+'/yok-boyle-bir-sayfa/');if(BASE.startsWith('https')&&r.status()!==404)return `Olmayan sayfa HTTP ${r.status()} döndü`;
  });
  // Hata bildir formu
  await dene('Hata bildir','İçerik','"Hata mı gördünüz?" formu açılıyor ve e-posta taslağı hazırlıyor',async()=>{
    await p.goto(BASE+'/tr/esim/');await p.click('#repbtn');await bekle(300);
    if(!await p.evaluate(()=>document.querySelector('#repdlg')?.open))return 'Form penceresi açılmadı';
    const alan=await p.$$('#repform textarea, #repform input:not([type=hidden])');if(!alan.length)return 'Formda alan yok';
    await p.fill('#repform textarea','Test: otomatik işlev testi');
    const mail=await p.evaluate(()=>new Promise(res=>{let u='';const o=window.open;window.open=x=>{u=String(x);return null};const desc=Object.getOwnPropertyDescriptor(Location.prototype,'href');
      document.addEventListener('click',e=>{const a=e.target.closest('a[href^="mailto:"]');if(a){u=a.href;e.preventDefault();}},true);
      const f=document.querySelector('#repform');f.addEventListener('submit',e=>{setTimeout(()=>res(u||document.querySelector('#repform a[href^="mailto:"],#repdlg a[href^="mailto:"]')?.href||'gonderildi'),300)},{once:true});
      const s=f.querySelector('[type=submit],button:not([type=button])');s?s.click():f.requestSubmit();setTimeout(()=>res(u||'yanıt yok'),1500);}));
    if(mail==='yanıt yok')return 'Gönder düğmesi bir şey yapmadı';
    if(mail.startsWith('mailto:')&&!/verotrip\.com/.test(mail))return `E-posta adresi beklenmedik: ${mail.slice(0,80)}`;
  });
  // Doğrulayıcı
  await dene('Bu site resmi mi?','İçerik','Resmi adres "resmi listede", taklit adres uyarı, bilinmeyen adres "bilgi yok" diyor',async()=>{
    await p.goto(BASE+'/tr/dogrulayici/');const f=await modul(p);if(!f)return 'Modül yüklenmedi';
    const sor=async q=>{await f.fill('#q',q);await f.click('#go');await bekle(300);return f.evaluate(()=>document.body.innerText)};
    const a=await sor('https://idata.com.tr/tr');if(!/RESMİ LİSTEDE(?! YOK)/.test(a))return 'idata.com.tr resmi görünmedi';
    const b2=await sor('ldata.com.tr');if(!/RESMİ LİSTEDE YOK/.test(b2)||!/benze/i.test(b2))return 'ldata.com.tr taklit uyarısı vermedi';
    const c=await sor('vfsglobal.com.randevu-al.net');if(/RESMİ LİSTEDE(?! YOK)/.test(c.split('Kontrol edilen')[1]?.slice(0,200)||''))return 'vfsglobal.com.randevu-al.net resmi göründü (tehlikeli)';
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
    await f.click('#addb');await f.selectOption('#fdest',{label:'Almanya'}).catch(()=>f.selectOption('#fdest',{index:3}));
    const y=new Date().getFullYear()+1;await f.fill('#fbas',`${y}-01-10`);await f.fill('#fbit',`${y}-01-20`);await f.click('form button[type=submit]');await bekle(500);
    let t=await f.evaluate(()=>document.body.innerText);if(!/gün kaldı/.test(t))return 'Seyahat kartı çıkmadı';
    if(!/Vize/.test(t)||!/seyahat uyarıları/i.test(t))return 'Kartta vize ya da uyarı bölümü yok';
    await p.reload();await bekle(500);f=await modul(p);t=await f.evaluate(()=>document.body.innerText);if(!/gün kaldı/.test(t))return 'Yenileyince seyahat kayboldu';
    await f.click('#wipe');await bekle(200);await f.click('#dY');await bekle(500);
    const t2=await f.evaluate(()=>document.body.innerText);if(/gün kaldı/.test(t2))return '"Tüm verilerimi sil" seyahati silmedi';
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
  // Yolda uyarı gönder
  await dene('Yol uyarısı formu','İçerik','Zorunlu alanlar boşken gönderilmiyor, doluyken e-posta taslağı hazırlanıyor',async()=>{
    await p.goto(BASE+'/tr/yol-uyari/');const f=await modul(p);
    const once=(await f.evaluate(()=>document.body.innerText)).length;await f.click('#send');await bekle(300);
    const bosT=await f.evaluate(()=>document.body.innerText);if(bosT.length<=once&&!(await f.evaluate(()=>!document.querySelector('#form').checkValidity())))return 'Boş form uyarı vermedi';
    await f.fill('#yer','Kapıkule');await f.selectOption('#tur',{index:0});await f.fill('#aciklama','Otomatik test: bekleme 2 saat.');await f.fill('#kaynak','https://www.ticaret.gov.tr/');
    const zorunlu=await f.$$eval('#form [required]',es=>es.filter(e=>!e.checkValidity()).map(e=>e.id||e.name));
    for(const id of zorunlu){const el=await f.$('#'+id);const tp=await el.evaluate(e=>e.type);if(tp==='checkbox')await el.check();else if(tp!=='select-one')await el.fill('Test');}
    const mail=await f.evaluate(()=>new Promise(res=>{let u='';document.addEventListener('click',e=>{const a=e.target.closest('a[href^="mailto:"]');if(a){u=a.href;e.preventDefault();}},true);
      const o=window.open;window.open=x=>{u=String(x);return null};
      document.querySelector('#form').addEventListener('submit',()=>setTimeout(()=>res(u||document.querySelector('a[href^="mailto:"]')?.href||'gonderildi'),300),{once:true});
      document.querySelector('#send').click();setTimeout(()=>res(u||'yanıt yok'),1500);}));
    if(mail==='yanıt yok')return 'Gönder düğmesi bir şey yapmadı';
  });
  // İçerik dolu mu: eSIM, vinyet, künye
  await dene('eSIM','Ticaret','eSIM karşılaştırması tabloyla yükleniyor',async()=>{await p.goto(BASE+'/tr/esim/');const f=await modul(p);const n=await f.$$eval('tr,li,.card',e=>e.length);if(n<5)return `Yalnızca ${n} satır`;});
  await dene('Vinyet','İçerik','Kara yolu ülke sayfasında (Avusturya) vinyet fiyatları ve kaynak var',async()=>{await p.goto(BASE+'/tr/kara-yolu/avusturya/');await bekle(400);const t=await p.evaluate(()=>document.body.innerText+(document.querySelector('iframe')?.contentDocument?.body?.innerText||''));if(!/€/.test(t)||!/asfinag/i.test(t))return 'Fiyat ya da ASFINAG kaynağı yok';});
  await dene('Künye','Hukuk','Künye sayfasında iletişim adresi var',async()=>{await p.goto(BASE+'/tr/kunye/');const t=await p.innerText('body');if(!/@verotrip\.com/.test(t))return 'İletişim e-postası yok';});
  // Ortaklık bağlantıları (DiscoverCars): her dilde görünür, ortaklık kodu ve rel=sponsored taşıyor, hedef kodu koruyor
  for(const L of LANGS){
    await dene('Ortaklık','Ticaret',`DiscoverCars bağlantısı (${L}): Fiyat karşılaştır ve Yol sayfalarında a_aid=verotrip ile`,async()=>{
      const kotu=[];
      for(const r of ['fiyat','yol']){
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

(async()=>{
  const t0=Date.now();const b=await chromium.launch();
  icBaglantilar();alanAdlari();
  await ozellikler(b);
  await tarama(b);
  await b.close();
  const hata=sonuc.filter(s=>!s.ok);
  const sure=Math.round((Date.now()-t0)/1000);
  let md=`# VeroTrip işlev testi\n\n${new Date().toISOString().slice(0,16).replace('T',' ')} UTC · ${BASE} · ${LANGS.length} dil · ${sure} sn\n\n**${sonuc.length-hata.length}/${sonuc.length} test geçti.**\n\n`;
  if(hata.length){md+='## Başarısız\n\n';for(const h of hata)md+=`- **${h.alan}** (sorumlu: ${h.sahip}): ${h.ad}\n${h.ayrinti?'  ```\n  '+h.ayrinti.replace(/\n/g,'\n  ')+'\n  ```\n':''}`;}
  if(uyar.length)md+=`\n## Bilinen sorunlar (uyarı, PR'ı düşürmez): ${uyar.length}\n\n`+[...new Set(uyar)].slice(0,30).map(x=>'- '+x).join('\n')+'\n';
  const bitti=BILINEN.filter(b=>!goruldu.has(b.anahtar)&&!b.yalniz_duzen);
  if(bitti.length)md+=`\n## Artık görülmeyen bilinen sorunlar (bilinen-sorunlar.json'dan silin)\n\n`+bitti.map(b=>'- '+b.anahtar).join('\n')+'\n';
  md+='\n## Tüm testler\n\n'+sonuc.map(s=>`- ${s.ok?'✅':'❌'} ${s.alan}: ${s.ad}`).join('\n')+'\n';
  fs.writeFileSync('test-sonuc.md',md);fs.writeFileSync('test-sonuc.json',JSON.stringify({tarih:new Date().toISOString(),base:BASE,sonuc},null,1));
  console.log(md.split('## Tüm')[0]);process.exit(hata.length?1:0);
})();
