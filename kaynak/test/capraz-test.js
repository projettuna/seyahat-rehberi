// VeroTrip çapraz kontrol: PASAPORT × SAYFA değişmezleri (Tuna 5.12.2026: "hataları ben tesadüfen bulmayayım, otomatik bulunsun").
// Siteyi farklı pasaportlarla bir ziyaretçi gibi gezer ve her sayfada aynı kuralları sınar. Yeni ülke/şehir eklendikçe kendiliğinden kapsar.
// Kullanım: depo kökünde `python3 -m http.server 8765` açıkken `node kaynak/test/capraz-test.js`
//   BASE=https://verotrip.com (canlı site)  GORUNTU=klasör (ana sayfa ekran görüntüleri)
//   PASAPORT=GR,DE  DILLER=tr,en  HIZLI=1 (az sayfa)  ULKELER=XK,CY (yalnız bu ülkeler)  TOHUM=1 (sabit örneklem)  ISCI=4 (paralel sekme)
//   CAPRAZ_PARCA=i/n: turların (pasaport × dil × ekran) i. parçası; örneklem aynı kalır, parçalar birlikte tam turu verir. Tek seferlik denetimler 1. parçada.
// Çıktı: capraz-sonuc.md / capraz-sonuc.json; capraz-bilinen.json'da olmayan ihlal varsa çıkış kodu 1.
//
// KURALLAR (kod → anlam):
//  K1 kart-rozet     Pasaport seçiliyken her ülke kartında/satırında görünür bir durum rozeti vardır (veri yoksa "henüz doğrulanmadı").
//                     Ana sayfada geniş ekranda gizli duran 7. ve sonraki kartlar sayılmaz (25.12); telefonda hepsi görünür ve sınanır.
//  K2 kendi-ulke     Seçili pasaportun ülkesi listede rozetsiz çıkmaz; "kendi ülkeniz" diye işaretlidir.
//  K3 turkiye-hedef  Yabancı pasaportta Türkiye de öne çıkan hedefler arasındadır.
//  K4 rozet-tutarli  Ana sayfa kartındaki durum, ülke sayfasındaki durumla aynıdır.
//  K7 net-cevap        Yabancı pasaportla Türkiye'ye giriş sayfasının üstünde bu pasaport için net vize cevabı; aramada Türkiye ilk sonuç.
//  K6 ic-sayfa-kahraman Künye/gizlilik/çerez/koşullar sayfalarında ana sayfa kahramanı ve uygulama görünümü çizilmez, başlık menünün altında kalmaz.
//  K5 turkiye-rehber Yabancı pasaportta Türkiye kartı/satırı Türkiye rehberine (/ulke-tr/) gider, eski vize sayfasına değil; Türkiye rehberinde
//                   "Türk vatandaşları/Türk pasaportuyla" geçmez ve vize bölümünde pasaportun durumu vardır; Türkiye'ye giriş (vize-giris)
//                   sayfasında "Türk vatandaşları" sekmesi görünmez (Tuna 6.12: Norveç pasaportuyla Türkiye'ye tıklayınca eski sayfa açılıyordu).
//  U1 ulke-baslik    Ülke/şehir sayfasının başlığı, bayrağı ve kapak fotoğrafı o ülkeye aittir.
//  U2 ulke-vize      Ülke sayfasında vize bölümü: durum rozeti ya da "doğrulanmadı" + resmî bağlantı; kendi ülkende "kendi ülkeniz".
//  U3 pasaport-adi   Sayfada seçili pasaporttan başka bir pasaportun adı "… pasaportuyla" diye geçmez; pasaport çipi doğru bayrağı gösterir.
//  T1 turkiye-ozel   Yabancı pasaportta Türkiye'ye özel içerik (Türk vatandaşı, HGS, sıla yolu, Kapıkule…) görünmez.
//  G1 bos-metin      "undefined", "null", "NaN", "[object Object]", doldurulmamış {x}, tek başına "…" ve boş başlık/bağlantı/düğme yok.
//  G2 kirik          Kırık iç bağlantı, eksik görsel, HTTP 4xx/5xx, JS hatası yok.
//  G3 foto           Ana sayfanın başlık zemini dünya haritasıdır (yılbaşı günlerinde yılbaşı sahnesi); ülke fotoğrafı taşımaz, hele başka
//                    ülkenin fotoğrafı ASLA çıkmaz; zemin boş da kalmaz. Yolculuk kartının fotoğrafı kartların anlattığı hedef ülkeye aittir (formdan hedef
//                    seçilerek de denenir). Şehir seçilince fotoğraf o şehrindir ya da hiç yoktur. Pasaport listesindeki TÜM ülkelerle, eski bir "hedef" kaydı varken de denenir.
//  B1 bos-icerik    Hiçbir sayfanın içerik alanı boş/beyaz açılmaz (doğrudan adresle açılan eski sayfalar dahil; Alman ve Türk pasaportu, her dil).
//  B2 bayat-kabuk    Modül dosyası bulunamazsa (yayından sonra eski sayfa açık kalınca) boş alan değil, yenileme mesajı görünür.
//  M1 mobil-tasma   Telefonda (390 ve 360 px) sayfa yana taşmaz; menü/sekme şeritleri yana kaymaz.
//  M2 mobil-kesik   Telefonda metin ve düğme kesilmez.
//  M3 mobil-dokunma Telefonda dokunma hedefleri 28 px'ten küçük değildir (uyarı: PR'ı düşürmez).
//  M4 mobil-bosluk  Telefonda ekranı kaplayan boş blok (320 px'ten uzun boşluk) yoktur.
//  M7 menu-titresim Ülke sayfasında yüzen bölüm menüsü kaydırırken yapış/bırak döngüsüne girmez (Tuna 7.12 videosu: sayfa titriyordu).
//  M8 secici-okunur Pasaport seçicinin açılır listesinde ülke adı zeminle aynı renkte olmaz (Tuna 7.12: Windows Chrome'da beyaz üstüne beyaz).
//  D2 dil-sizinti (kelime yalnız Latin harflerinden kurulur: Çince/Japonca bitişik yazıda "乘地铁用BakıKart" istisnayı kaçırmasın, 24.12.2026) Türkçe dışındaki dillerde ülke/şehir sayfasında Türkçe metin (ğ, ı, İ içeren kelime) görünmez; özel adlar (Türkiye, İstanbul, Azerice adlar) hariç.
//  M6 mobil-bolunme Telefonda rozet, etiket, başlık ve düğmelerde bir kelime satır sonunda ortasından ya da tiresinden bölünmez (Tuna 6.12 "e-/kayıt").
//  M5 mobil-dipdibe Telefonda zemini ya da çerçevesi olan iki kutu (kart, hap, düğme) arasında en az 6 px boşluk vardır (Tuna 5.12 "çok dip dibe").
//  S1 veri-tutarli   veri/pasaport ile veri/rotalar aynı rota için aynı durumu söyler (tarayıcısız, tüm pasaportlar).
//  S2 one-cikan      Öne çıkan her ülkenin 11 dilde sayfası, fotoğrafı ve bayrağı vardır.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const BASE=(process.env.BASE||'http://localhost:8765').replace(/\/$/,'');
const ROOT=process.env.ROOT||process.cwd();
const TOHUM=process.env.TOHUM?+process.env.TOHUM:Math.floor(Date.now()/864e5);
const HIZLI=!!process.env.HIZLI;
// ULKELER=XK,CY: PR'da yalnız değişen ülkeler (ülke + şehir sayfaları, o ülkelerin PDF'leri); tam tur gece (test.yml)
const ULKELER=process.env.ULKELER?process.env.ULKELER.toLowerCase().split(',').filter(x=>/^[a-z]{2}$/.test(x)):null;
const ISCI=+process.env.ISCI||4;
const [CI,CN]=(process.env.CAPRAZ_PARCA||'1/1').split('/').map(Number);
if(!(CN>=1&&CI>=1&&CI<=CN)){console.error('CAPRAZ_PARCA geçersiz: '+process.env.CAPRAZ_PARCA);process.exit(1)}
const oku=f=>JSON.parse(fs.readFileSync(path.join(ROOT,f),'utf8'));
const var_=f=>fs.existsSync(path.join(ROOT,f));

// ---- Kaynak veriler (hepsi depodan; elle liste tutulmaz) ----
const YAPI=oku('kaynak/rehber/yapi.json'),UI=oku('kaynak/rehber/ulke-ui.json'),OZET=oku('kaynak/rehber/ulkeler-ozet.json').ulkeler;
const POP=(YAPI.populer||[]).filter(i=>OZET[i]);
const RIX=oku('veri/rotalar/index.json');
const PAS=fs.readdirSync(path.join(ROOT,'veri/pasaport')).filter(f=>/^[A-Z]{2}\.json$/.test(f)).map(f=>f.slice(0,2));
const SEHIR=(()=>{try{return oku('veri/ulke-rehber/sehirler.json')}catch(e){return null}})();
const SABIT=['TR','DE','GR','US','GB','JP','AE','IN'];
const rast=(arr,n,t)=>{const o=[];for(let i=0;i<n&&arr.length;i++)o.push(arr[(TOHUM*7+i*31+t)%arr.length]);return[...new Set(o)]};
const PASAPORT=process.env.PASAPORT?process.env.PASAPORT.split(','):[...new Set([...SABIT,...rast(PAS.filter(p=>OZET[p]&&!SABIT.includes(p)),HIZLI?1:3,3)])];
const DILLER=(process.env.DILLER||'tr,en,de').split(',');
const ADB={};
const ad=(iso,L)=>{if(ADB[L]&&ADB[L][iso])return ADB[L][iso];try{const n=new Intl.DisplayNames([L],{type:'region'}).of(iso);if(n&&n!==iso)return n}catch(e){}const o=OZET[iso]||{};return(L==='tr'?o.ad:(o.adl&&o.adl[L])||o.en)||iso};
// Rusçada ё ile е aynı harf sayılır (Intl "Соединенные", site "Соединённые" yazar; 24.12.2026 gece turunda 212 yanlış U1/U3)
const yo=s=>String(s).replace(/ё/g,'е').replace(/Ё/g,'Е');
const fmt=(t,o)=>String(t||'').replace(/\{(\w)\}/g,(m,k)=>o[k]??m);

// ---- Bulgular ----
const bulgu=new Map();// anahtar → {kural, yer, ne, pas:Set, ornek}
const ekle=(kural,L,yer,ne,P,nereden)=>{const yerN=String(yer).replace(/^\/[a-z]{2}\//,'/'+L+'/');const k=[kural,yerN,String(ne).slice(0,140)].join(' | ');const b=bulgu.get(k)||{kural,dil:L,yer:yerN,ne:String(ne).slice(0,300),pas:new Set()};b.pas.add(P||'-');if(nereden&&!b.nereden)b.nereden=nereden;bulgu.set(k,b)};
const BILINEN=(()=>{try{return oku('kaynak/test/capraz-bilinen.json').sorunlar||[]}catch(e){return[]}})();

// ---- S: tarayıcısız veri denetimleri ----
function statik(){
  // S1: pasaport dosyası ile rota dosyası aynı şeyi söylemeli
  const rota={};const rget=f=>rota[f]||(rota[f]=oku('veri/rotalar/'+f+'.json'));
  for(const p of PAS){const j=oku('veri/pasaport/'+p+'.json');
    for(const [t,h] of Object.entries(j.hedefler||{})){ if(t===p){ekle('S1 veri-tutarli','-','veri/pasaport/'+p+'.json','kendi ülkesi hedef olarak yazılmış: '+t,p);continue}
      if(!h||!h.durum){ekle('S1 veri-tutarli','-','veri/pasaport/'+p+'.json',t+' için durum boş',p);continue}
      const fn=RIX.hedefler[t];if(!fn)continue;const r=(rget(fn).pasaportlar||{})[p];
      if(r&&r.durum&&r.durum!==h.durum)ekle('S1 veri-tutarli','-','veri/pasaport/'+p+'.json ↔ veri/rotalar/'+fn+'.json',p+'→'+t+': pasaport dosyası "'+h.durum+'", rota dosyası "'+r.durum+'"',p);
      if(!UI.tr.st[h.durum])ekle('S1 veri-tutarli','-','veri/pasaport/'+p+'.json',t+' durumu tanımsız etiket: '+h.durum,p);}}
  // S2: öne çıkan ülkelerin sayfa/foto/bayrak varlığı (+ Türkiye hedef kartı)
  for(const i of [...POP,'TR']){const s=i.toLowerCase();
    if(i!=='TR')for(const L of Object.keys(UI))if(!var_(L+'/ulke-'+s+'/index.html'))ekle('S2 one-cikan',L,'/'+L+'/ulke-'+s+'/','öne çıkan ülkenin sayfası yok','-');
    if(!var_('foto/'+s+'-480.webp'))ekle('S2 one-cikan','-','/foto/'+s+'-480.webp','öne çıkan ülkenin fotoğrafı yok','-');
    if(!var_('bayrak/'+s+'.svg'))ekle('S2 one-cikan','-','/bayrak/'+s+'.svg','bayrak yok','-');}
  // Şehir sayfaları: sehirler.json'daki her şehrin tr/en sayfası
  if(SEHIR)for(const s of sehirListe())for(const L of ['tr','en'])if(!var_(L+'/ulke-'+s.iso.toLowerCase()+'/'+s.id+'/index.html'))ekle('S2 one-cikan',L,'/'+L+'/ulke-'+s.iso.toLowerCase()+'/'+s.id+'/','şehir listesinde var, sayfası yok','-');
}
function sehirListe(){const o=[];const yuru=(x,iso)=>{if(Array.isArray(x))x.forEach(y=>yuru(y,iso));else if(x&&typeof x==='object'){const i=x.iso||x.ulke||iso;if((x.id||x.slug)&&i&&/^[A-Za-z]{2}$/.test(i)&&var_('tr/ulke-'+i.toLowerCase()+'/'+(x.id||x.slug)))o.push({iso:i.toUpperCase(),id:x.id||x.slug});for(const[k,v] of Object.entries(x))yuru(v,/^[A-Z]{2}$/.test(k)?k:i)}};yuru(SEHIR,null);
  if(!o.length)for(const d of fs.readdirSync(path.join(ROOT,'tr')).filter(x=>x.startsWith('ulke-')))for(const s of fs.readdirSync(path.join(ROOT,'tr',d),{withFileTypes:true}))if(s.isDirectory())o.push({iso:d.slice(5).toUpperCase(),id:s.name});
  const g=new Set();return o.filter(s=>!g.has(s.iso+s.id)&&g.add(s.iso+s.id));}

// ---- Tarayıcı içi ölçüm (her çerçevede çalışır) ----
const OLC=()=>{
  const gorunur=e=>{if(!e.isConnected)return false;if(e.checkVisibility&&!e.checkVisibility())return false;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
  const kok=document.body.cloneNode(true);kok.querySelectorAll('script,style,select,noscript,template,[hidden],.vh,.pcover,.ponly,.pguide').forEach(e=>e.remove());
  // innerText klon üzerinde düzen bilgisi olmadan çalışmaz; görünür metni asıl belgeden al, seçenek listelerini ayıkla
  const sel=[...document.querySelectorAll('select')];const eski=sel.map(s=>s.style.display);sel.forEach(s=>s.style.display='none');
  const metin=document.body.innerText||'';sel.forEach((s,k)=>s.style.display=eski[k]);
  const bos=[];
  document.querySelectorAll('h1,h2,h3,a,button,.st,.dest b,dt,dd,summary').forEach(e=>{if(!gorunur(e))return;const t=(e.innerText||'').trim();
    if(t==='…'||t==='...'){bos.push('tek başına "…": <'+e.tagName.toLowerCase()+' class="'+(e.className||'')+'">');return}
    if(t)return;if(e.matches('a,button')&&(e.querySelector('img,svg,input')||e.getAttribute('aria-label')||e.title))return;
    if(e.matches('dd')&&e.querySelector('a,img'))return;
    bos.push('boş <'+e.tagName.toLowerCase()+(e.id?' id="'+e.id+'"':'')+' class="'+(typeof e.className==='string'?e.className:'')+'">'+(e.getAttribute('href')?' → '+e.getAttribute('href'):''))});
  const kart=[...document.querySelectorAll('.dests a.dest, #clist li a')].filter(a=>!a.matches('.dest')||gorunur(a)).map(a=>{const p=a.querySelector('[data-dp]');return{href:a.getAttribute('href')||'',ad:((a.querySelector('b,span:not(.st):not(.vh):not(.dimg)')||{}).innerText||'').trim(),liste:!!a.closest('#clist'),iso:p?p.dataset.dp:'',rozet:p&&gorunur(p)?[...p.childNodes].filter(n=>!(n.classList&&n.classList.contains('vh'))).map(n=>n.textContent).join('').trim():null,sinif:p?p.className:'',yon:p?((p.querySelector('.vh')||{}).textContent||''):''}});
  const link=[...new Set([...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>h&&h[0]==='/'&&h[1]!=='/').map(h=>h.split('#')[0].split('?')[0]))];
  const gorsel=[...new Set([...document.querySelectorAll('img[src]')].map(i=>i.getAttribute('src')).filter(s=>s&&s[0]==='/'))];
  const kirikGorsel=[...document.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0&&i.getAttribute('src')&&gorunur(i)).map(i=>i.getAttribute('src'));
  const q=s=>document.querySelector(s);
  const vz=q('#c-vize');
  return{metin,bos,kart,link,gorsel,kirikGorsel,
    h1:[...document.querySelectorAll('h1')].filter(gorunur).map(e=>e.innerText.trim()),
    cip:(q('#ppchip img.flag')||{getAttribute:()=>''}).getAttribute('src')||'',
    ppbar:((q('.ppbar b')||{}).innerText||'').trim(),
    hero:(q('.chero img:not(.flag), .cph img, .shero img:not(.flag)')||{getAttribute:()=>''}).getAttribute('src')||'',
    bayrak:(q('.ctop img.flag')||{getAttribute:()=>''}).getAttribute('src')||'',
    yon:[...document.querySelectorAll('.vh,.kl,.ppdir,[title]')].map(e=>(e.textContent||'')+' '+(e.title||'')).join(' ¦ '),
    vize:vz?{rozet:(((vz.querySelector('#ppvz')?vz.querySelector('#ppvz .st'):vz.querySelector('.st'))||{}).innerText||'').trim(),metin:(vz.innerText||'').trim().slice(0,400),dis:[...vz.querySelectorAll('a[href^="http"]')].length}:null,
    bekleyen:document.querySelectorAll('.dwait').length,cerceve:document.querySelectorAll('iframe').length};
};

// ---- Telefon ölçümü (her çerçevede; boşluk yalnız ana belgede) ----
const OLCM=ana=>{
  const gor=e=>{if(!e.isConnected||(e.checkVisibility&&!e.checkVisibility()))return false;const s=getComputedStyle(e);if(s.visibility==='hidden')return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
  const tn=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+' "'+((e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,28))+'"';
  const de=document.documentElement,W=de.clientWidth,o={tasma:[],kayan:[],kesik:[],kucuk:[],bosluk:[],dip:[],bol:[]};
  const kayar=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(s.overflowX))return true}return false};
  if(de.scrollWidth>W+1){const su=[...document.querySelectorAll('body *')].filter(e=>gor(e)&&e.getBoundingClientRect().right>W+1&&!kayar(e)).slice(0,2).map(tn);o.tasma.push('sayfa '+de.scrollWidth+' px > ekran '+W+' px'+(su.length?' ('+su.join('; ')+')':''))}
  for(const e of document.querySelectorAll('nav,[role="tablist"],.jump,.chips,.tabs,#tabs,.modhead,.backbar')){if(!gor(e))continue;const s=getComputedStyle(e);if(/auto|scroll/.test(s.overflowX)&&e.scrollWidth>e.clientWidth+8)o.kayan.push(tn(e).slice(0,40)+' '+e.scrollWidth+' px içerik, '+e.clientWidth+' px alan')}
  for(const e of document.querySelectorAll('a,button,.st,h1,h2,h3,b,summary,label,.tile span,dt,dd')){if(!gor(e)||e.closest('.vh,.skip'))continue;const s=getComputedStyle(e);
    if((s.textOverflow==='ellipsis'||/hidden|clip/.test(s.overflowX))&&e.scrollWidth>e.clientWidth+1&&(e.innerText||'').trim()&&!e.querySelector('img'))o.kesik.push(tn(e))}
  for(const e of document.querySelectorAll('a,button,select,input:not([type="hidden"]),summary,[role="button"]')){if(!gor(e)||e.closest('.vh,.skip,.pcover,.pguide'))continue;const s=getComputedStyle(e);
    if(s.display==='inline'&&e.tagName==='A')continue; // metin içi bağlantı
    if(e.tagName==='INPUT'&&/checkbox|radio/.test(e.type)&&(e.closest('label')||(e.id&&document.querySelector('label[for="'+e.id+'"]'))))continue;
    const r=e.getBoundingClientRect();if(r.height<28||r.width<28)o.kucuk.push(tn(e)+' '+Math.round(r.width)+'×'+Math.round(r.height))}
  // K4 (24.12.2026): #ppvz varsa pasaportun rozeti yalnız oradan okunur (yoksa, ör. TR'de, .kvz'deki ilk rozet); eskiden '.st' yedeği #ppvz rozetsizken öteki pasaportlar tablosunun ilk rozetini alıyordu (TW yanlış alarmı).
  // M6: kelime satır sonunda bölünmüş mü? Her kelimenin aralığı (Range) iki ayrı satıra düşüyorsa bölünmüştür.
  for(const e of document.querySelectorAll('.st,.badge,.pill,.tag,.pg-tag,.zt,h1,h2,h3,h4,button,.btn,summary,dt')){if(!gor(e)||e.closest('.vh,.skip,.pg'))continue;
    const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode()){if(n.parentElement.closest('.vh'))continue;const t=n.textContent;const re=/[^\s・、，,。：；～〜（）「」\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g;  /* Çince/Japonca/Korece harf ve tam genişlikli ayırıcı (：～ vb.) arasında satır kırılması normal */let m;
      while((m=re.exec(t))){if(m[0].length<3)continue;const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const rs=[...r.getClientRects()].filter(x=>x.width>0);
        if(rs.length>1&&Math.abs(rs[rs.length-1].top-rs[0].top)>rs[0].height*.6){o.bol.push(tn(e).slice(0,50)+' → "'+m[0]+'"');break}}}}
  if(ana){const m=document.querySelector('main');if(m){const k=[];
    for(const e of m.querySelectorAll('*')){if(!gor(e))continue;const ic=e.matches('img,svg,input,select,button,iframe,canvas,video,hr')||[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())||(getComputedStyle(e).backgroundImage||'none')!=='none';if(!ic)continue;const r=e.getBoundingClientRect();if(r.right<=0||r.left>=W)continue;k.push([r.top+scrollY,r.bottom+scrollY,e])}
    k.sort((a,b)=>a[0]-b[0]);let alt=k.length?k[0][1]:0,son=k.length?k[0][2]:null;
    for(const [u,a,e] of k){if(u-alt>320)o.bosluk.push(Math.round(u-alt)+' px boşluk: '+tn(son).slice(0,50)+' ile '+tn(e).slice(0,50)+' arasında');if(a>alt){alt=a;son=e}}}}
  {const kutuMu=e=>{const s=getComputedStyle(e);if(/fixed|absolute|sticky/.test(s.position))return false;return (s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='transparent')||parseFloat(s.borderTopWidth)>0||parseFloat(s.borderBottomWidth)>0};
    const kk=[...document.querySelectorAll('main *')].filter(e=>{if(!gor(e)||e.closest('table'))return false;const r=e.getBoundingClientRect();return r.height>18&&r.width>40&&kutuMu(e)});
    for(const A of kk){const a=A.getBoundingClientRect();for(const B of kk){if(A===B||A.contains(B)||B.contains(A))continue;const b=B.getBoundingClientRect();const g=b.top-a.bottom,x=Math.min(a.right,b.right)-Math.max(a.left,b.left);
      if(g>-0.5&&g<6&&x>20)o.dip.push(Math.round(g)+' px: '+tn(A).slice(0,40)+' → '+tn(B).slice(0,40))}}}
  return o;
};
// Türkiye'ye özel içerik işaretleri: ortak liste turkiye-isaret.js
const {bul:trBul}=require('./turkiye-isaret.js');
const TR_SAYFA=/\/(vize-giris|konsolosluk-turkiyede|ulke-tr|kunye|gizlilik|kosullar|cerez)(\/|$)/; // konusu Türkiye olan ya da hukuki sayfalar
const BOZUK=/(?<![\p{L}\d_.])(undefined|NaN|\[object Object\])(?![\p{L}\d_])|(?<![\p{L}\d_."'])null(?![\p{L}\d_"'])|\{[a-z]\}/u;

// Her dilde aynı adla bulunan sayfalar ortak modül/bölüm sayfasıdır. Yalnız bir dilde bulunan adres, konusu başlığında yazan arama açılış sayfasıdır
// (ör. "Türk vatandaşları için Yunan adalarında kapıda vize"): kendi başlığı Türkiye'ye özel içerik sayılmaz, sayfanın geri kalanı sayılır.
const ORTAK_SAYFA=new Set(fs.readdirSync(path.join(ROOT,'tr')).filter(d=>['en','de'].every(l=>var_(l+'/'+d+'/index.html'))));
const seoBaslik=yol=>{try{const h=fs.readFileSync(path.join(ROOT,yol,'index.html'),'utf8');const m=h.match(/<article class="seo">[\s\S]{0,800}?<h1[^>]*>([^<]+)<\/h1>/);return m?m[1].replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").trim():''}catch(e){return''}};
async function sayfa(p,P,L,yol,tur,durum,nereden,mob){
  const hata=[];const h1=e=>hata.push('JS hatası: '+String(e).slice(0,160));const h2=r=>{if(r.status()>=400&&r.url().startsWith(BASE))hata.push('HTTP '+r.status()+' '+r.url().replace(BASE,''))};
  p.on('pageerror',h1);p.on('response',h2);
  let r=null;try{r=await p.goto(BASE+yol,{waitUntil:'load',timeout:30000})}catch(e){hata.push('açılmadı: '+String(e).slice(0,100))}
  if(r&&r.status()!==200)hata.push('HTTP '+r.status()+' '+yol);
  try{await p.waitForFunction(()=>{const m=document.querySelector('main');return m&&m.innerText.trim().length>20&&!document.querySelector('.dwait')},null,{timeout:6000})}catch(e){}
  await p.waitForTimeout(tur==='modul'||tur==='dogrudan'?700:350);
  const olc=[];for(const f of p.frames()){try{olc.push(await f.evaluate(OLC))}catch(e){}}
  p.off('pageerror',h1);p.off('response',h2);
  const o=olc[0];if(!o){ekle('G2 kirik',L,yol,'sayfa ölçülemedi',P);return null}
  // B1: içerik alanı boş kalamaz (modül çerçevesi boş/beyaz, ana bölüm metinsiz, "yüklenemedi" mesajı)
  // Uzunluk: Çince/Japonca/Korece karakter 2 sayılır (yoğun yazım; zh'de 45 karakterlik "yalnız Türkiye için" notu yanlış alarm veriyordu, 11.12).
  const bo=await p.evaluate(()=>{const m=document.querySelector('main');const fr=[...document.querySelectorAll('iframe.frame')].filter(e=>e.checkVisibility&&e.checkVisibility());
    const sb=document.body.classList.contains('statik')&&document.querySelector('#seoblok');const U=s=>{s=(s||'').trim();const c=s.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g);return s.length+(c?c.length:0)};return{mt:sb?U(sb.innerText):m?U(m.innerText):0,ft:fr.map(f=>{try{return U(f.contentDocument.body.innerText)}catch(e){return -1}}),fail:!!document.querySelector('.modfail')}}).catch(()=>null);
  if(bo){if(bo.fail)ekle('B1 bos-icerik',L,yol,'modül yüklenemedi mesajı görünüyor',P);for(const n of bo.ft)if(n<40)ekle('B1 bos-icerik',L,yol,'modül alanı boş ('+n+' karakter metin)',P);if(!bo.ft.length&&!bo.fail&&bo.mt<60)ekle('B1 bos-icerik',L,yol,'içerik alanı boş ('+bo.mt+' karakter metin)',P)}
  // GORUNTU=<klasör>: ana sayfanın ekran görüntüsü (canlı doğrulama, capraz-canli.yml)
  if(process.env.GORUNTU&&tur==='ana'){fs.mkdirSync(process.env.GORUNTU,{recursive:true});await p.waitForTimeout(1200);await p.screenshot({path:path.join(process.env.GORUNTU,P+'-'+L+(mob?'-'+mob:'')+'.png')}).catch(()=>{})}
  if(mob){let ilk=true;for(const f of p.frames()){let m=null;try{m=await f.evaluate(OLCM,ilk)}catch(e){}const yer=ilk?'':'modül içinde: ';ilk=false;if(!m)continue;
    for(const x of m.tasma)ekle('M1 mobil-tasma',L,yol,mob+' px: '+yer+x,P);
    for(const x of [...new Set(m.kayan)].slice(0,3))ekle('M1 mobil-tasma',L,yol,mob+' px: '+yer+'yana kayan şerit: '+x,P);
    for(const x of [...new Set(m.kesik)].slice(0,4))ekle('M2 mobil-kesik',L,yol,mob+' px: '+yer+'kesilen metin: '+x,P);
    for(const x of [...new Set(m.kucuk)].slice(0,4))ekle('M3 mobil-dokunma',L,yol,mob+' px: '+yer+'küçük dokunma hedefi: '+x,P);
    for(const x of m.bosluk.slice(0,3))ekle('M4 mobil-bosluk',L,yol,mob+' px: '+x,P);
    for(const x of [...new Set(m.dip)].slice(0,3))ekle('M5 mobil-dipdibe',L,yol,mob+' px: '+yer+'dip dibe kutular '+x,P);
    for(const x of [...new Set(m.bol)].slice(0,4))ekle('M6 mobil-bolunme',L,yol,mob+' px: '+yer+'bölünen kelime: '+x,P);}}
  for(const x of new Set(hata))ekle('G2 kirik',L,yol,x,P);
  const pn=ad(P,L),yabanci=P!=='TR';
  for(const c of olc){
    const m=c.metin.match(BOZUK);if(m){const k=c.metin.indexOf(m[0]);ekle('G1 bos-metin',L,yol,'"'+m[0]+'" → …'+c.metin.slice(Math.max(0,k-50),k+50).replace(/\s+/g,' ')+'…',P)}
    for(const b of [...new Set(c.bos)].slice(0,6))ekle('G1 bos-metin',L,yol,b,P);
    for(const l of c.link){if(ULKELER&&/^\/pdf\/.*\.pdf$/.test(l)&&!ULKELER.some(i=>new RegExp('/'+i+'[-.]').test(l)))continue;const f=l.endsWith('/')?l+'index.html':l;if(!var_(decodeURIComponent(f))&&!var_(decodeURIComponent(l)+'/index.html'))ekle('G2 kirik',L,yol,'kırık iç bağlantı: '+l,P)}
    for(const g of c.gorsel)if(!var_(decodeURIComponent(g.split('?')[0])))ekle('G2 kirik',L,yol,'eksik görsel: '+g,P);
    for(const g of c.kirikGorsel)ekle('G2 kirik',L,yol,'yüklenmeyen görsel: '+g,P);
    if(yabanci&&!TR_SAYFA.test(yol)){const T=tur==='dogrudan'?'T2 turkiye-ozel-dogrudan':'T1 turkiye-ozel';const ozelBaslik=tur==='dogrudan'&&!ORTAK_SAYFA.has(yol.split('/')[2])?seoBaslik(yol):'';const t=c.metin.split('\n').filter(s=>!(ozelBaslik&&s.trim()===ozelBaslik));for(const s of t){const m=trBul(s,yol);if(m){ekle(T,L,yol,'"'+m[0].trim()+'" → '+s.trim().slice(0,150),P,nereden);break}}}
    // U3: başka pasaportun adı "… pasaportuyla" kalıbında geçmesin
    const kalip=(UI[L]||UI.en).withPass;
    for(const i of new Set([...SABIT,...POP]))if(i!==P){const s=fmt(kalip,{c:ad(i,L)});if(yo(ad(i,L))!==yo(pn)&&yo(c.yon+' '+c.metin).includes(yo(s))){ekle('U3 pasaport-adi',L,yol,'seçili pasaport '+pn+' iken sayfada "'+s+'" yazıyor',P);break}}
  }
  if(o.cip&&!o.cip.includes('/'+P.toLowerCase()+'.svg'))ekle('U3 pasaport-adi',L,yol,'pasaport çipi yanlış bayrak: '+o.cip,P);
  if(!o.cip&&tur!=='modul')ekle('U3 pasaport-adi',L,yol,'üst çubukta pasaport çipi yok',P);
  // Kartlar
  if(o.bekleyen)ekle('K1 kart-rozet',L,yol,o.bekleyen+' rozet "…" olarak kaldı (yüklenmedi)',P);
  const rozetsiz=o.kart.filter(k=>k.rozet===null||k.rozet===''),kendi=o.kart.filter(k=>k.iso===P||k.href.endsWith('/ulke-'+P.toLowerCase()+'/'));
  for(const liste of [false,true]){const rz=rozetsiz.filter(k=>k.liste===liste&&!kendi.includes(k));if(rz.length)ekle('K1 kart-rozet',L,yol,(liste?'A–Z listesinde ':'öne çıkan kartlarda ')+rz.length+' ülke rozetsiz: '+rz.slice(0,6).map(k=>k.ad).join(', ')+(rz.length>6?' …':''),P)}
  for(const k of kendi){if(k.rozet===null||k.rozet==='')ekle('K2 kendi-ulke',L,yol,'kendi ülken ('+k.ad+') '+(k.liste?'listede':'öne çıkanlarda')+' rozetsiz duruyor',P);else if(!/\bown\b/.test(k.sinif))ekle('K2 kendi-ulke',L,yol,'kendi ülken ('+k.ad+') başka bir ülke gibi "'+k.rozet+'" rozetiyle gösteriliyor',P)}
  for(const k of o.kart)if(k.yon&&!yo(k.yon).includes(yo(pn)))ekle('U3 pasaport-adi',L,yol,'kart yön metni seçili pasaportu ('+pn+') söylemiyor: '+k.yon,P);
  if(tur==='ana'){
    try{const sc=await p.evaluate(()=>{const o=document.querySelector('#ppsel option:nth-child(3)')||document.querySelector('select option');if(!o)return null;const cs=getComputedStyle(o);return [cs.color,cs.backgroundColor]});
      if(sc&&sc[0]===sc[1])ekle('M8 secici-okunur',L,yol,'pasaport seçici seçenekleri okunmuyor: yazı ve zemin '+sc[0],P)}catch(e){}
    const one=o.kart.filter(k=>!k.liste);
    if(!one.length)ekle('K1 kart-rozet',L,yol,'ana sayfada öne çıkan ülke kartı yok',P);
    if(yabanci&&!one.some(k=>k.iso==='TR'))ekle('K3 turkiye-hedef',L,yol,'yabancı pasaportta Türkiye öne çıkan hedefler arasında yok',P);
    for(const k of one)if(k.rozet)durum[k.iso]=k.rozet;
    if(yabanci)for(const k of one.filter(k=>k.iso==='TR'))if(!/\/ulke-tr\/$/.test(k.href))ekle('K5 turkiye-rehber',L,yol,'öne çıkan Türkiye kartı Türkiye rehberine değil +k.href+ adresine gidiyor',P);
    for(const x of zeminKusur(await p.evaluate(ZEMIN)))ekle('G3 foto',L,yol,x,P);
  }
  if(tur==='liste'&&yabanci){const t=o.kart.filter(k=>k.liste&&k.iso==='TR');if(!t.length)ekle('K5 turkiye-rehber',L,yol,'Ülkeler listesinde Türkiye yok',P);for(const k of t)if(!/\/ulke-tr\/$/.test(k.href))ekle('K5 turkiye-rehber',L,yol,'listede Türkiye satırı Türkiye rehberine değil "'+k.href+'" adresine gidiyor',P)}
  if(yabanci&&/\/ulke-tr\//.test(yol)){const m=o.metin.match(/Türk vatandaş[\p{L}]*|Türk pasaportuyla|Turkish citizens|Turkish passport holders/u);if(m)ekle('K5 turkiye-rehber',L,yol,'Türkiye rehberinde yabancı pasaportla "'+m[0]+'" geçiyor',P);if(tur==='ulke'&&o.vize&&!o.vize.rozet)ekle('K5 turkiye-rehber',L,yol,'Türkiye rehberinde '+pn+' pasaportu için vize durumu yok',P)}
  if(tur==='ulke'||tur==='sehir'){
    if(L!=='tr'&&!/\/ulke-tr\//.test(yol)){const tk=await p.evaluate(()=>{const o=new Set(),ok=/^(Türkiye|Türkiye'[\p{L}]*|İstanbul|İzmir|Kadıköy|BakıKart|Bayramı|Bakı|Şəki|İçərişəhər|İstiklal|Topkapı|Kapalıçarşı|Nevşehir|Göreme|Konyaaltı|Kaleiçi|Ağa|Sarnıcı|Beyoğlu|Eminönü|Üsküdar|Kızılay|Dedeağaç|Akifoğlu|Yaxşı|Paşazadə)$/u;const w=document.createTreeWalker(document.body,4);for(let n=w.nextNode();n;n=w.nextNode()){const e=n.parentElement;if(!e||!e.offsetParent||e.closest('select,.vh'))continue;for(const k of n.textContent.match(/[\p{Script=Latin}'’]*[ğışİ][\p{Script=Latin}'’]*/gu)||[])if(!ok.test(k.replace(/[’']$/,'')))o.add(k)}return [...o].slice(0,6)});
      if(tk.length)ekle('D2 dil-sizinti',L,yol,'Türkçe kelime: '+tk.join(', '),P)}
    if(tur==='ulke'&&L===DILLER[0]&&P===PASAPORT[0]){try{await p.evaluate(()=>{window.__tt=0;new MutationObserver(m=>m.forEach(x=>{if(x.target.classList&&x.target.classList.contains('cjump'))__tt++})).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']})});
      for(let i=0;i<120;i++){await p.mouse.wheel(0,15);await p.waitForTimeout(12)}await p.waitForTimeout(400);const tt=await p.evaluate(()=>window.__tt);await p.evaluate(()=>scrollTo(0,0));
      if(tt>6)ekle('M7 menu-titresim',L,yol,(mob||'masaüstü')+': yüzen bölüm menüsü 1.800 px kaydırmada '+tt+' kez yapıştı/bıraktı (döngü, sayfa titrer)',P)}catch(e){}}
    const iso=yol.match(/\/ulke-([a-z]{2})\//)[1],un=ad(iso.toUpperCase(),L);
    if(tur==='ulke'){
      if(!o.h1.map(yo).includes(yo(un)))ekle('U1 ulke-baslik',L,yol,'başlık "'+o.h1.join(' / ')+'", beklenen "'+un+'"',P);
      if(o.bayrak&&!o.bayrak.includes('/'+iso+'.svg'))ekle('U1 ulke-baslik',L,yol,'bayrak yanlış: '+o.bayrak,P);
      if(o.ppbar&&yo(o.ppbar)!==yo(pn))ekle('U3 pasaport-adi',L,yol,'"Pasaportum" çubuğu "'+o.ppbar+'" diyor, seçili '+pn,P);
      const v=o.vize;
      if(!v)ekle('U2 ulke-vize',L,yol,'vize bölümü yok',P);
      else if(iso.toUpperCase()===P){if(v.rozet&&!/\bown\b/.test(v.rozet))0;}
      else{ if(!v.rozet&&!v.metin.replace(/\s+/g,'').length)ekle('U2 ulke-vize',L,yol,'vize bölümü boş',P);
        if(!v.rozet&&!v.dis&&(PGOV.includes(P)||RIX.hedefler[iso.toUpperCase()]))ekle('U2 ulke-vize',L,yol,'durum yok, resmî kaynak bilindiği hâlde bağlantı da yok: "'+v.metin.replace(/\s+/g,' ').slice(0,110)+'"',P);
        const ana=durum[iso.toUpperCase()],dog=(UI[L]||UI.en).st.dogrulanmadi;
        if(ana&&v.rozet&&ana!==v.rozet&&ana!==dog)ekle('K4 rozet-tutarli',L,yol,'ana sayfa kartı "'+ana+'", ülke sayfası "'+v.rozet+'"',P);
        if(ana&&!v.rozet&&dog&&ana!==dog)ekle('K4 rozet-tutarli',L,yol,'ana sayfa kartı "'+ana+'", ülke sayfasında durum yok',P);
        if(ana&&ana===dog&&v.rozet)ekle('K4 rozet-tutarli',L,yol,'ana sayfa "doğrulanmadı" diyor, ülke sayfası "'+v.rozet+'"',P);}
    }
    if(o.hero&&!new RegExp('/foto/(yer/)?'+iso+'[-/.]').test(o.hero)&&!/\/foto\/yer\//.test(o.hero))ekle('U1 ulke-baslik',L,yol,'kapak fotoğrafı başka ülkeden: '+o.hero,P);
    if(tur==='sehir'&&!o.h1.length)ekle('U1 ulke-baslik',L,yol,'şehir sayfasında başlık yok',P);
  }
  return o;
}

// Bir pasaport × dil için gezilecek sayfalar (ziyaretçi turu): sabit sayfalar + öne çıkan ülkeler + şehirler + menüden ulaşılan modüller
function plan(P,L,k){
  const s=P.toLowerCase(),tam=!HIZLI&&(L==='tr'||L==='en'),sehir=sehirListe().filter(x=>var_(L+'/ulke-'+x.iso.toLowerCase()+'/'+x.id+'/index.html'));
  const ulke=[...new Set([var_(L+'/ulke-'+s+'/index.html')?P:null,P!=='TR'&&var_(L+'/ulke-tr/index.html')?'TR':null,...(tam&&SABIT.slice(0,3).includes(P)?POP:rast(POP,tam?4:2,k)),...rast(Object.keys(OZET).filter(i=>var_(L+'/ulke-'+i.toLowerCase()+'/index.html')),tam?2:1,k+5)].filter(Boolean))];
  const y=[['/'+L+'/','ana'],['/'+L+'/ulkeler/','liste']];
  if(ULKELER){for(const i of ULKELER)if(var_(L+'/ulke-'+i+'/index.html'))y.push(['/'+L+'/ulke-'+i+'/','ulke']);for(const x of rast(sehir.filter(x=>ULKELER.includes(x.iso.toLowerCase())),3,k+2))y.push(['/'+L+'/ulke-'+x.iso.toLowerCase()+'/'+x.id+'/','sehir']);for(const m of ['sehirler','rehberler'])if(var_(L+'/'+m+'/index.html'))y.push(['/'+L+'/'+m+'/','hub']);return y}
  for(const i of ulke)y.push(['/'+L+'/ulke-'+i.toLowerCase()+'/','ulke']);
  for(const x of rast(sehir,tam?3:1,k+2))y.push(['/'+L+'/ulke-'+x.iso.toLowerCase()+'/'+x.id+'/','sehir']);
  for(const m of ['sehirler','rehberler','araclar','pasaport'])if(var_(L+'/'+m+'/index.html'))y.push(['/'+L+'/'+m+'/','hub']);
  return y;
}
const PGOV=((fs.readFileSync(path.join(ROOT,'kaynak/rehber/shell.html'),'utf8').match(/const PGOV = \{([^}]*)\}/)||[])[1]||'').match(/[A-Z]{2}(?=:)/g)||[];
const MODUL_HARIC=/^(ulke-|basvuru-|sihirbaz-|vize$|vize-giris$|index\.html$)/;
async function is(b,P,L,k,mob){
  const ctx=await b.newContext(mob?{viewport:{width:mob,height:800},isMobile:true,hasTouch:true,deviceScaleFactor:1,colorScheme:mob===360?'dark':'light',locale:L,serviceWorkers:'block'}:{viewport:{width:1280,height:900},locale:L,serviceWorkers:'block'});
  await ctx.addInitScript(P=>{try{localStorage.setItem('vt-rota',JSON.stringify({from:P,to:'',sel:1}));localStorage.setItem('vt-cerez','0')}catch(e){}},P);
  const p=await ctx.newPage(),durum={},gezildi=new Set(),bag=new Map();let n=0;
  // Ülke adları sitenin kullandığı kaynaktan (tarayıcının Intl verisi) alınır; Node'un ICU'su farklı ad verebilir
  if(!ADB[L])ADB[L]=await p.evaluate(([is,L])=>{const o={};try{const d=new Intl.DisplayNames([L],{type:'region'});for(const i of is){const n=d.of(i);if(n&&n!==i)o[i]=n}}catch(e){}return o},[[...new Set([...Object.keys(OZET),...PAS,'TR'])],L]);
  for(const [yol,tur] of plan(P,L,k)){if(gezildi.has(yol))continue;gezildi.add(yol);const o=await sayfa(p,P,L,yol,tur,durum,null,mob);n++;
    if(o)o.link.forEach(l=>bag.has(l)||bag.set(l,yol));}
  // K5: Türkiye'ye giriş sayfasında "Türk vatandaşları" sekmesi ve Türk pasaportu açıklaması görünmez (yabancı pasaport, masaüstü).
  if(P!=='TR'&&!mob&&var_(L+'/vize-giris/index.html')){try{await p.goto(BASE+'/'+L+'/vize-giris/',{waitUntil:'load',timeout:30000});await p.waitForTimeout(1500);
    for(const f of p.frames()){const g=await f.evaluate(()=>{const n=document.querySelector('header nav a[data-tab="turk"]');return n?n.checkVisibility():null}).catch(()=>null);if(g)ekle('K5 turkiye-rehber',L,'/'+L+'/vize-giris/','"Türk vatandaşları" sekmesi yabancı pasaportla görünüyor',P)}}catch(e){}}
  // K7 net-cevap (6.12, Tuna "gerekiyor mu gerekmiyor mu?"): yabancı pasaportla Türkiye'ye giriş sayfasının en üstünde bu pasaport için vize durumu görünür; aramada Türkiye'nin adının başı yazılınca ilk sonuç Türkiye ülke rehberidir.
  if(P!=='TR'&&!mob&&var_(L+'/vize-giris/index.html')){try{await p.goto(BASE+'/'+L+'/vize-giris/',{waitUntil:'load',timeout:30000});await p.waitForTimeout(1500);
    const r=await p.evaluate(()=>{const b=document.querySelector('.vzcevap');return {kutu:!!b&&b.checkVisibility(),st:!!(b&&b.querySelector('#ppvz .st')),ust:b?Math.round(b.getBoundingClientRect().top+scrollY):9999}});
    if(!r.kutu)ekle('K7 net-cevap',L,'/'+L+'/vize-giris/','seçili pasaport için Türkiye vize cevabı kutusu yok',P);else if(r.ust>700)ekle('K7 net-cevap',L,'/'+L+'/vize-giris/','vize cevabı sayfanın üstünde değil',P);
    const ad=(ADB[L]||{}).TR;if(ad&&var_(L+'/index.html')){await p.goto(BASE+'/'+L+'/',{waitUntil:'load',timeout:30000});await p.waitForTimeout(800);
      const q=ad.slice(0,Math.min(4,ad.length));await p.click('#gdul').catch(()=>{});await p.fill('#q',q).catch(()=>{});await p.waitForTimeout(700);
      const h=await p.evaluate(()=>{const a=document.querySelector('#results a[href]');return a?a.getAttribute('href'):''});
      if(!/ulke-tr\b/.test(h))ekle('K7 net-cevap',L,'/'+L+'/','aramada "'+q+'" yazınca ilk sonuç Türkiye değil ('+(h||'sonuç yok')+')',P)}}catch(e){}}
  // K6 ic-sayfa-kahraman (6.12, Tuna): künye, gizlilik, çerez, koşullar sayfalarında ana sayfa kahramanı ve uygulama görünümü çizilmez; metin üst menünün altında kalmaz.
  if(!HIZLI||mob){for(const d of ['kunye','gizlilik','cerez','kosullar']){const yol='/'+L+'/'+d+'/';if(!var_(L+'/'+d+'/index.html'))continue;try{await p.goto(BASE+yol,{waitUntil:'load',timeout:30000});await p.waitForTimeout(1200);
    const r=await p.evaluate(()=>{const v=e=>!!e&&e.checkVisibility();const h=document.querySelector('.hero.hq'),sh=document.getElementById('shell'),sb=document.querySelector('#seoblok h1'),t=document.querySelector('.top .wrap');return {hero:v(h),shell:v(sh)&&sh.offsetHeight>40,h1:v(sb),ust:sb&&t?sb.getBoundingClientRect().top-t.getBoundingClientRect().bottom:0}});
    if(r.hero||r.shell)ekle('K6 ic-sayfa-kahraman',L,yol,'iç sayfada ana sayfa görünümü çiziliyor',P);if(!r.h1)ekle('K6 ic-sayfa-kahraman',L,yol,'sayfa başlığı görünmüyor',P);else if(r.ust<0)ekle('K6 ic-sayfa-kahraman',L,yol,'başlık üst menünün altında kalıyor',P)}catch(e){}}}
  // Ziyaretçinin bu pasaportla tıklayarak ulaşabildiği modül sayfaları (2 adım derinlik): katı kurallar (T1).
  const uygun=l=>l.startsWith('/'+L+'/')&&!gezildi.has(l)&&!MODUL_HARIC.test(l.slice(L.length+2).replace(/\/$/,''))&&l.split('/').length===4&&var_(l+'index.html');
  const genis=!HIZLI&&L!=='de'&&['DE','GR','TR'].includes(P)&&!mob;
  for(let adim=0;adim<2;adim++){const sira=[...bag.keys()].filter(uygun);const sec=genis?sira:rast(sira,HIZLI?2:4,k+adim);
    for(const yol of sec){if(gezildi.has(yol))continue;gezildi.add(yol);const o=await sayfa(p,P,L,yol,'modul',durum,bag.get(yol),mob);n++;if(o)o.link.forEach(l=>bag.has(l)||bag.set(l,yol))}}
  // Menüde görünmeyen ama adresi bilinince (arama motorundan) açılan sayfalar: Alman pasaportuyla gezilir, Türkiye'ye özel içerik UYARI (T2) olarak listelenir.
  if(!HIZLI&&!mob&&(P==='DE'||P==='TR')){const kalan=fs.readdirSync(path.join(ROOT,L)).filter(d=>!MODUL_HARIC.test(d)&&var_(L+'/'+d+'/index.html')).map(d=>'/'+L+'/'+d+'/').filter(l=>!gezildi.has(l));
    for(const yol of kalan){gezildi.add(yol);await sayfa(p,P,L,yol,'dogrudan',durum,null,mob);n++}}
  await ctx.close();return n;
}

// Ana sayfa başlık bölümünde çizilen her zemin ve görsel (kendisi, altındakiler, ::before/::after).
// Perde (.pvst) zemin değil, içerik: hedef ülkenin fotoğrafını gösterir; fotoğrafın ülkeye uyduğunu YOL denetler.
const ZEMIN=()=>{const h=document.querySelector('.hero');if(!h)return null;const bg=[h,...h.querySelectorAll('*')].filter(e=>!e.closest('.pvst')).flatMap(e=>{const s=getComputedStyle(e);if(s.display==='none')return [];
    return [s.backgroundImage,getComputedStyle(e,'::before').backgroundImage,getComputedStyle(e,'::after').backgroundImage,e.tagName==='IMG'?e.getAttribute('src')||'':''].filter(x=>x&&x!=='none')}).join(' ');
  return {yilbasi:h.classList.contains('yb-on'),bg}};
const zeminKusur=z=>{if(!z)return ['ana sayfada başlık bölümü yok'];const f=z.bg.match(/\/foto\/[^")\s]+/);
  return f?['başlık zemininde ülke fotoğrafı: '+f[0]]:!z.yilbasi&&!/harita|gradient/.test(z.bg)?['başlık zemini boş (dünya haritası çıkmadı)']:[]};

// Yolculuk kartları: fotoğraf, kartların bağlandığı ülkeye ait olmalı. beklenen: formdan seçilen hedef (yoksa yalnız tutarlılık).
const YOL=()=>({foto:(((document.querySelector('.ylfoto img')||{getAttribute:()=>''}).getAttribute('src')||'').match(/\/foto\/((?:yer\/)?[a-z0-9-]+?)-\d+\.webp/)||[])[1]||'',
  ulke:[...new Set([...document.querySelectorAll('.yldur a.yldv')].map(a=>(a.getAttribute('href').match(/\/ulke-([a-z]{2})\//)||[])[1]))]});
async function yolKusur(p,beklenen,sehir){
  try{await p.waitForFunction(b=>{const a=document.querySelector('.yldur a.yldv');return a&&(!b||a.getAttribute('href').includes('/ulke-'+b+'/'))},beklenen||'',{timeout:8000})}catch(e){}
  const y=await p.evaluate(YOL);
  if(y.ulke.length!==1)return [(beklenen?'hedef '+beklenen.toUpperCase()+' seçildi, ':'')+'yolculuk kartları çizilmedi ya da farklı ülkelere bağlanıyor: '+(y.ulke.join(', ')||'kart yok')];
  if(beklenen&&y.ulke[0]!==beklenen)return ['hedef '+beklenen.toUpperCase()+' seçildi, kartlar '+y.ulke[0].toUpperCase()+' anlatıyor'];
  if(sehir)return y.foto===''||y.foto==='yer/'+sehir?[]:['şehir seçildi ('+sehir+'), yolculuk fotoğrafı başka yerin: '+y.foto];
  if(y.foto!==(var_('foto/'+y.ulke[0]+'-800.webp')?y.ulke[0]:''))return ['yolculuk fotoğrafı ('+(y.foto||'yok')+') anlatılan ülkeye ('+y.ulke[0]+') ait değil'];
  return [];}
async function hedefTuru(b){
  const ctx=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block'}),p=await ctx.newPage();let n=0;
  await p.addInitScript(()=>localStorage.setItem('vt-cerez','0'));
  for(const [hedef,yazi,sehir] of [['jp','Japonya'],['gr','Yunanistan'],['th','Tayland'],['gr','Dedeağaç','gr-dedeagac'],['gr','Selanik','gr-selanik']]){
    await p.goto(BASE+'/tr/',{waitUntil:'load'});n++;
    try{await p.locator('#ylq').pressSequentially(yazi,{delay:30});await p.locator('#yll [role=option]').first().click({timeout:8000})}catch(e){ekle('G3 foto','tr','/tr/','yolculuk formunda hedef seçilemedi: '+yazi,'TR');continue}
    for(const x of await yolKusur(p,hedef,sehir))ekle('G3 foto','tr','/tr/',x,'TR');}
  await ctx.close();return n;
}

// G3, tüm pasaportlar: ana sayfa arka planı. Tarayıcıda önceden başka bir ülke "hedef" olarak kayıtlıyken (ülke sayfası gezilmiş gibi) açılır.
async function fotoTuru(b,liste){
  const ctx=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block'}),p=await ctx.newPage();let n=0;
  await p.goto(BASE+'/tr/',{waitUntil:'load'});
  for(const P of liste){const eski=P==='GR'?'IT':'GR';
    await p.evaluate(([P,eski])=>{localStorage.setItem('vt-rota',JSON.stringify({from:P,to:eski,sel:1}));localStorage.setItem('vt-cerez','0')},[P,eski]);
    await p.goto(BASE+'/tr/',{waitUntil:'load'});n++;
    try{await p.waitForSelector('.hero.ylhero',{timeout:6000})}catch(e){}
    for(const x of [...zeminKusur(await p.evaluate(ZEMIN)),...await yolKusur(p)])ekle('G3 foto','tr','/tr/',x,P);}
  await ctx.close();return n;
}

(async()=>{
  const t0=Date.now();if(CI===1)statik();
  const b=await chromium.launch();const kuyruk=[];let k=0;
  for(const P of PASAPORT)for(const L of DILLER)kuyruk.push([P,L,k++]);
  // Telefon turu: 390 px açık tema (Alman pasaportu) ve 360 px koyu tema (Türk pasaportu), her dilde
  if(process.env.MOBIL!=='0')for(const L of DILLER)for(const [P,w] of [['DE',390],['TR',360]])if(PASAPORT.includes(P))kuyruk.push([P,L,k++,w]);
  if(CN>1)kuyruk.splice(0,kuyruk.length,...kuyruk.filter((_,i)=>i%CN===CI-1));
  let toplam=0;
  const tumP=[...new Set(['TR',...Object.keys(OZET)])].filter(i=>var_('bayrak/'+i.toLowerCase()+'.svg')),fk=HIZLI?rast(tumP,12,1):tumP,parca=Array.from({length:ISCI},(_,i)=>fk.filter((_,j)=>j%ISCI===i));
  // B2: modül dosyaları 404 dönerse sayfa boş kalmamalı
  if(CI===1){const ctx=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block'});await ctx.route('**/app/m/**',r=>r.fulfill({status:404,body:'yok'}));const p=await ctx.newPage();
   const yol='/tr/'+(['kontrol','esim','tavsiye'].find(d=>var_('tr/'+d+'/index.html'))||'kontrol')+'/';
   try{await p.goto(BASE+yol,{waitUntil:'load'});await p.waitForSelector('.modfail',{timeout:8000});const t=((await p.textContent('.modfail'))||'').trim();if(t.length<10)ekle('B2 bayat-kabuk','tr',yol,'modül dosyası yokken mesaj boş','DE')}
   catch(e){ekle('B2 bayat-kabuk','tr',yol,'modül dosyası bulunamayınca içerik alanı boş kalıyor (yenileme mesajı yok)','DE')}
   toplam++;await ctx.close()}
  if(CI===1&&(!process.env.PASAPORT||process.env.FOTO))toplam+=(await Promise.all(parca.map(l=>fotoTuru(b,l)))).reduce((a,c)=>a+c,0)+await hedefTuru(b);
  await Promise.all(Array.from({length:ISCI},async()=>{while(kuyruk.length){const [P,L,k,mob]=kuyruk.shift();try{toplam+=await is(b,P,L,k,mob)}catch(e){ekle('G2 kirik',L,'(tur)','tur yarıda kaldı: '+String(e).slice(0,160),P)}}}));
  await b.close();
  const hepsi=[...bulgu.values()].map(x=>({...x,pas:[...x.pas].sort()})).sort((a,c)=>a.kural.localeCompare(c.kural)||a.yer.localeCompare(c.yer));
  const metin=x=>x.kural+' | '+x.yer+' | '+x.ne;
  const uyari=x=>x.kural.startsWith('M3');
  const yeni=hepsi.filter(x=>!uyari(x)&&!BILINEN.some(s=>s.desen?new RegExp(s.desen).test(metin(x)):metin(x).includes(s.anahtar))),eski=hepsi.filter(x=>!yeni.includes(x));
  const grup={};for(const x of yeni)(grup[x.kural]=grup[x.kural]||[]).push(x);
  let md='## Çapraz kontrol (pasaport × sayfa)\n\nPasaportlar: '+PASAPORT.join(', ')+' · Diller: '+DILLER.join(', ')+(CN>1?' · parça '+CI+'/'+CN:'')+' · '+toplam+' sayfa · '+Math.round((Date.now()-t0)/1000)+' sn\n\n';
  md+=yeni.length?'**'+yeni.length+' ihlal**'+(eski.length?' (+'+eski.length+' bilinen)':'')+'\n\n':'Tüm kurallar geçti.'+(eski.length?' ('+eski.length+' bilinen sorun uyarı olarak duruyor.)':'')+'\n\n';
  for(const [kural,l] of Object.entries(grup)){md+='### '+kural+' ('+l.length+')\n\n';for(const x of l.slice(0,60))md+='- `'+x.yer+'` '+x.ne.replace(/\|/g,'¦')+(x.nereden?' (buraya `'+x.nereden+'` sayfasından gelinir)':'')+' _(pasaport: '+(x.pas.length>6?x.pas.slice(0,6).join(', ')+' +'+(x.pas.length-6):x.pas.join(', '))+')_\n';if(l.length>60)md+='- … +'+(l.length-60)+' benzer\n';md+='\n'}
  if(eski.length){md+='### Uyarılar (PR\'ı düşürmez: bilinen sorunlar ve yalnız doğrudan adresle açılan Türkiye\'ye özel sayfalar)\n\n';for(const x of eski.slice(0,80))md+='- `'+x.yer+'` '+x.kural+': '+x.ne+'\n'}
  fs.writeFileSync('capraz-sonuc.md',md);fs.writeFileSync('capraz-sonuc.json',JSON.stringify({pasaport:PASAPORT,diller:DILLER,sayfa:toplam,yeni,eski},null,1));
  console.log(md.slice(0,6000));console.log('capraz:',yeni.length,'ihlal,',toplam,'sayfa,',Math.round((Date.now()-t0)/1000),'sn');
  process.exit(yeni.length?1:0);
})();
