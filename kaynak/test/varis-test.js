// Dijital varış kartı testi (24.12.2026): giriş formu isteyen hiçbir ülkenin sayfasında form eksik kalmasın.
// 1) Kayıt (tarayıcısız): varis-karti.json'daki her ülkenin rehber dosyasında aynı form, adres, ücret, tarih ve 11 dilde metin var; araç sayfasında da aynı metin yazıyor;
//    listede olmayan ülkede kayıt yok; "Kurallar ve gelenekler" aynı formu ikinci kez anlatmıyor.
// 2) Tarayıcı: her ülke sayfasında "Giriş ve vize" kutusu ve tarih seçince çıkan özet formu, metnini ve resmî adresini gösterir; form sayfada başka yerde bağlanmaz, sayfa yana taşmaz.
// 3) Muafiyet: muaf pasaport, muaf vize durumu ve (yazılmadıkça) ülkenin kendi pasaportu formu görmez; süresi geçen not görünmez.
// Kırmızıysa: python3 kaynak/araclar/varis_karti.py .   Kullanım: sunucu açıkken `node kaynak/test/varis-test.js`; TAM=1 her ülke × 11 dil.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const KOK=path.join(__dirname,'../..'),BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,'');
const D11=['tr','en','de','fr','nl','es','it','ru','ar','zh','ja'],oku=f=>fs.readFileSync(path.join(KOK,f),'utf8'),var_=f=>fs.existsSync(path.join(KOK,f));
const S=JSON.parse(oku('kaynak/araclar/varis-karti.json')),K=S.k,hata=[],h=(yer,ne)=>hata.push(yer+' | '+ne);
const ham=x=>x.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>');

// 1) Kayıt
const FORM=/arrival card|arrival form|traveller declaration|travell?er pre-registration|immigration (and customs )?(card|form)|health declaration|e-?ticket|\b(eTravel|EASE|LDIF|TWAC|IMUGA)\b/i;
const V={},ulkeler=[];
for(const f of fs.readdirSync(path.join(KOK,'veri/ulke-rehber')).filter(f=>/^[A-Z]{2}\.json$/.test(f))){
  const c=f.slice(0,2),d=JSON.parse(oku('veri/ulke-rehber/'+f)),x=K.find(x=>x[0]===c),v=d.varis;
  if(!x){if(v)h(c,'listede olmayan ülkede form kaydı var');continue;}
  if(!v){h(c,'rehber dosyasında form kaydı yok');continue;}
  const o=x[9]||{};V[c]=v;ulkeler.push(c);
  for(const [ad,a,b] of [['ad',v.ad,x[1]],['adres',v.url,x[2]],['durum',v.durum,x[3]],['ücret',v.ucret||'?',x[4]],['tr metni',v.metin.tr,x[7]],['en metni',v.metin.en,x[8]],['tarih',v.kontrol,S.kontrol],...['y','m','md','kn'].map(k=>[k,JSON.stringify(v[k]),JSON.stringify(o[k])]),['süreli not',v.gec&&v.gec.son+v.gec.metin.en,o.gec&&o.gec.son+o.gec.en]])
    if(a!==b)h(c,ad+' kaynaktan farklı: '+a+' ≠ '+b);
  for(const l of D11){const m=v.metin[l];if(!m||(l!=='en'&&m===v.metin.en))h(c,l+' metni eksik');
    if(v.gec&&(!v.gec.metin[l]||(l!=='en'&&v.gec.metin[l]===v.gec.metin.en)))h(c,l+' süreli not eksik');}
  if(!v.url.startsWith('https://')||v.kaynak.some(k=>!k.startsWith('https://')))h(c,'adres https değil');
  for(const r of (d.zengin||{}).kurallar||[])if(FORM.test(r.metin.en))h(c,'form kurallarda ikinci kez anlatılıyor: '+r.metin.en.slice(0,90));
}
for(const x of K)if(!V[x[0]]&&var_(`tr/ulke-${x[0].toLowerCase()}/index.html`))h(x[0],'ülke sayfası var ama rehber kaydı yok');
for(const l of D11){const s=ham(oku(l+'/digital-arrival-cards/index.html'));for(const c of ulkeler)if(!s.includes(V[c].metin[l]))h(l+' araç sayfası',c+' metni güncel değil');}

// 2) ve 3) Tarayıcı
const BUGUN=new Date().toISOString().slice(0,10),gun=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
(async()=>{
  const b=await chromium.launch(),is=[];
  ulkeler.forEach((c,i)=>{const p=c!=='FR'&&!(V[c].m||[]).includes('FR')?['FR','DE','TR'][i%3]:'FR';
    (process.env.TAM?D11:['tr',D11[1+i%10]]).forEach((l,j)=>is.push([c,l,V[c].md?'DE':p,(i+j)%2?390:1280,1]));
    is.push([c,'en',c,390,V[c].y?1:0]);for(const m of V[c].m||[])is.push([c,'en',m,1280,0]);});
  for(const c of ulkeler)for(const d of V[c].md||[]){const r=JSON.parse(oku('veri/rotalar/'+JSON.parse(oku('veri/rotalar/index.json')).hedefler[c]+'.json')).pasaportlar,p=Object.keys(r).find(k=>r[k].durum===d);
    if(!p)h(c,d+' durumunda pasaport yok');else is.push([c,'tr',p,390,0]);}
  is.push(['TH','en','',390,1]);
  let n=0;const isci=async()=>{for(let j;j=is.shift();){const [c,l,p,w,gorunur]=j,yer=`/${l}/ulke-${c.toLowerCase()}/ ${p||'pasaportsuz'} @${w}`,v=V[c];n++;
    const ctx=await b.newContext({viewport:{width:w,height:844},serviceWorkers:'block'});
    await ctx.addInitScript(([p,b,e])=>{try{localStorage.setItem('vt-cerez','0');if(p)localStorage.setItem('vt-rota',JSON.stringify({from:p,to:'',sel:1}));localStorage.setItem('vt-tarih',JSON.stringify({b,e}))}catch(x){}},[p,gun(3),gun(9)]);
    const s=await ctx.newPage();s.on('pageerror',e=>h(yer,'betik hatası: '+e.message.slice(0,120)));
    await s.route(u=>!u.href.startsWith(BASE),r=>r.abort());
    await s.goto(BASE+`/${l}/ulke-${c.toLowerCase()}/`,{waitUntil:'domcontentloaded',timeout:30000}).catch(()=>h(yer,'sayfa açılmadı'));
    // Rehber verisi inince sayfa yeniden çizilir: form beklenen sayfada önce kutunun gelmesi beklenir
    if(gorunur)await s.waitForSelector('#varis:not([hidden])',{state:'attached',timeout:15000}).catch(()=>{});
    await s.waitForSelector('.gzo .gzl',{state:'attached',timeout:15000}).catch(()=>h(yer,'tarih özeti çizilmedi'));
    if(gorunur)await s.waitForFunction(u=>document.querySelector('.gzo a[href="'+u+'"]'),v.url,{timeout:8000}).catch(()=>{});else await s.waitForTimeout(600);
    if(p&&p!==c&&p!=='TR')await s.waitForFunction(()=>{const e=document.getElementById('ppvz');return !e||!e.querySelector('[role=status]')},null,{timeout:8000}).catch(()=>{});
    if(v.md)await s.waitForTimeout(400);
    const r=await s.evaluate(u=>{const e=document.getElementById('varis'),z=document.querySelector('.gzo'),bag=[...document.querySelectorAll('main a[href],#view a[href],body a[href]')].filter((x,i,a)=>a.indexOf(x)===i&&x.getAttribute('href')===u&&!x.closest('.pg,#varis,.gzo'));
      return {kutu:e&&!e.hidden&&e.closest('#c-vize')?e.textContent:'',ozet:z?z.textContent:'',kutuBag:!!(e&&e.querySelector('a[href="'+u+'"]')),ozetBag:!!(z&&z.querySelector('a[href="'+u+'"]')),fazla:bag.length,tas:document.documentElement.scrollWidth-document.documentElement.clientWidth,ppvz:(document.getElementById('ppvz')||{}).textContent||''}},v.url);
    if(gorunur){for(const [ad,t,a] of [['Giriş ve vize kutusunda',r.kutu,r.kutuBag],['tarih özetinde',r.ozet,r.ozetBag]]){
        if(!t.includes(v.ad)||!t.includes(v.metin[l]))h(yer,ad+' form yok ya da metni farklı');if(!a)h(yer,ad+' resmî adres yok');
        if(v.gec&&t.includes(v.gec.metin[l])!==(BUGUN<=v.gec.son))h(yer,ad+' süreli not yanlış');}
      if(v.kn&&r.ppvz.includes(v.kn))h(yer,'vize notu formu ikinci kez anlatıyor');}
    else if(r.kutu||r.ozetBag)h(yer,'muaf pasaporta form gösteriliyor');
    if(r.fazla)h(yer,'form sayfada ikinci kez bağlanıyor');if(r.tas>1)h(yer,'sayfa yana taşıyor '+r.tas+' px');
    await ctx.close();}};
  await Promise.all([...Array(+process.env.ISCI||4)].map(isci));await b.close();
  hata.forEach(x=>console.log('✗ '+x));
  console.log(`varis-test: ${ulkeler.length} ülke, ${n} sayfa, ${hata.length?hata.length+' hata':'temiz'}`);process.exit(hata.length?1:0);
})();
