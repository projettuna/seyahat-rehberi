// Arayüz dili testi (Duet denetimi 23.12.2026, bölüm 2 ve 3), 11 dil:
// 1) Kaynak: ülke adı edatla ya da artikelle birleştirilmez ("un passeport de {c}" → "de Inde" oluyordu); Japonca ve Çincede ad ile ek arasında boşluk olmaz.
// 2) Ülke sayfası: vize verisi inerken "yükleniyor" yazar, "bilgi yok" ancak veri gelip boş çıkınca görünür.
// 3) Kapak künyesinde yer, sahip ve lisans ayrı yön kutusunda (bdi); Arapçada sıra bozulmaz.
// 4) Priz açıklaması (ör. "evrensel adaptör getir") üstteki kutuda sayfanın dilinde.
// 5) Yabancı dildeki kaynağın yanında dil kodu (.kdil), sayfanın kendi dili yazılmaz.
// 6) Acil numarası olmayan ülkede (SS) kutu bunu söyleyen cümleyi gösterir; "1 pasaportes" gibi tekil/çoğul hatası olmaz (RW).
// 7) Arapçada hikâyenin ilk harfi süs harfi yapılmaz (harf kelimesinden kopuyordu); öbür dillerde süs harfi durur.
// Kullanım: depo kökünde `python3 -m http.server 8765` açıkken `node kaynak/test/arayuz-dil-test.js`
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const KOK=path.join(__dirname,'../..'),BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,'');
const LANGS=['tr','en','de','fr','nl','es','it','ru','ar','zh','ja'],bulgu=[];
const oku=f=>JSON.parse(fs.readFileSync(path.join(KOK,f),'utf8')),UI=oku('kaynak/rehber/ulke-ui.json');
const adi=(l,i)=>new Intl.DisplayNames([l],{type:'region'}).of(i),doldur=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
for(const L of LANGS){const k=UI[L].withPass;
  if(/\b(of|von|de|van|di|à|с) \{c\}/i.test(k))bulgu.push(`${L}: "${k}" ülke adını edatla birleştiriyor`);
  if(/^(ja|zh)$/.test(L)&&/ \{c\}|\{c\} /.test(k))bulgu.push(`${L}: "${k}" içinde fazla boşluk`);}
(async()=>{const b=await chromium.launch();
  const bak=async L=>{const c=await b.newContext({viewport:{width:390,height:900}});
    await c.addInitScript(()=>{localStorage.setItem('vt-rota',JSON.stringify({from:'IN',to:'',sel:1}));localStorage.setItem('vt-cerez','0');});
    const s=await c.newPage();s.on('pageerror',e=>bulgu.push(`${L}: betik hatası ${e.message}`));
    let ac;const kapi=new Promise(r=>ac=r);
    await s.route(/\/veri\/(pasaport|rotalar)\//,async r=>{await kapi;r.continue().catch(()=>{});});
    await s.goto(`${BASE}/${L}/ulke-tr/`);
    await s.waitForSelector('#ppvz',{state:'attached'});
    const vize=()=>s.evaluate(()=>document.querySelector('#ppvz').textContent);
    const yok=doldur(UI[L].ppNoData,{p:adi(L,'IN'),c:adi(L,'TR')}).slice(0,60),once=await vize();
    if(once.includes(yok))bulgu.push(`${L}: veri inerken "bilgi yok" yazıyor`);
    if(!once.trim())bulgu.push(`${L}: veri inerken vize bölümü boş`);
    ac();await s.waitForSelector('#ppvz .st',{state:'attached'}).catch(()=>bulgu.push(`${L}: veri gelince vize durumu çizilmedi`));
    await s.waitForSelector('.ilk60',{state:'attached'}).catch(()=>bulgu.push(`${L}: "ilk 60 saniye" kutusu yok`));
    const o=await s.evaluate(()=>({k:document.querySelectorAll('.cph figcaption bdi').length,p:!!document.querySelector('.ilk60 .prz')&&!!document.querySelector('.ilk60 .prz').closest('li').querySelector('i'),i60:(document.querySelector('.ilk60')||{}).textContent||'',d:[...document.querySelectorAll('.kdil')].map(x=>x.textContent)}));
    if(o.k!==3)bulgu.push(`${L}: kapak künyesinde ${o.k} yön kutusu var, 3 olmalı`);
    if(!o.p)bulgu.push(`${L}: priz açıklaması üstteki kutuda yok`);
    if(L==='ja'&&!o.i60.includes('トルコリラ（TRY）'))bulgu.push('ja: para birimi "トルコリラ（TRY）" değil');
    if(!o.d.length)bulgu.push(`${L}: yabancı dildeki kaynakların yanında dil yok`);
    if(o.d.includes(L.toUpperCase()))bulgu.push(`${L}: sayfanın kendi dili de yazılmış`);
    const kutu=async iso=>{await s.goto(`${BASE}/${L}/ulke-${iso}/`);await s.waitForSelector('.ilk60',{state:'attached'});await s.waitForFunction(()=>document.querySelectorAll('.zimg, .srcs, .src2').length>3);return s.evaluate(()=>({i:document.querySelector('.ilk60').textContent,b:document.body.textContent}));};
    const kart=oku('veri/ulke-rehber/SS.json').pratik.kart.find(x=>x.k==='acil').v,acil=kart[L]||oku(`veri/ulke-rehber/ceviri/${L}/SS.json`)[kart.en];
    if(!(await kutu('ss')).i.includes(acil))bulgu.push(`${L}: acil numarası olmayan ülkede "${acil}" kutuda yok`);
    await s.goto(`${BASE}/${L}/ulke-tr/`);const sus=await s.waitForSelector('.zhik .zhtx p',{state:'attached'}).then(p=>p.evaluate(e=>getComputedStyle(e,'::first-letter').float)).catch(()=>null);
    if(sus!==(L==='ar'?'none':'left'))bulgu.push(`${L}: hikâyenin süs harfi beklenen gibi değil (${sus})`);
    const cogul=((await kutu('rw')).b.match(/(?<![\d.,])1 (pasaportes|passports|Pässe|passeports|paspoorten|passaporti)\b/)||[])[0];
    if(cogul)bulgu.push(`${L}: "${cogul}" tekil olmalı`);
    await c.close();};
  const q=[...LANGS];await Promise.all([0,1,2].map(async()=>{for(let L;(L=q.shift());)await bak(L).catch(e=>bulgu.push(`${L}: ${e.message.split('\n')[0]}`));}));
  await b.close();
  console.log(bulgu.length?`Arayüz dili testi: ${bulgu.length} hata\n- `+bulgu.join('\n- '):`Arayüz dili testi temiz: ${LANGS.length} dil`);
  process.exit(bulgu.length?1:0);})();
