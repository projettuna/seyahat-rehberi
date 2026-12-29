/* Yoldayız sayfası (kaynak/araclar/yol.py gömer). Seçimler yalnız bu cihazda: localStorage vt-yol. Sunucuya giden iki şey grup.js'tedir (arkadaş grubu, sınır ölçümü).
   A: yol ağı (veri/yol/ag.json, sonuna veri/yol/ada.json: adalar, Monako, feribotlar), H: ülke sınırları (veri/yol/harita.json), P: ilçe ve kasabalar (veri/yol/yer.json, kutuya dokununca yüklenir), V: ülke bilgileri (veri/yol/v-<dil>.json),
   Y: yakıt fiyatları (veri/araclar/yol-yakit.json, yayında kendiliğinden yenilenir). */
(function(){
"use strict";
const VR=__L__==="ar"?"، ":["ja","zh"].includes(__L__)?"、":", ";// sayılan şeylerin arası
const SRV=__SRV__,UYR=SRV&&__UYR__,SOK=SRV&&__SOK__,TRF=SRV&&__TRF__,NAS=SRV&&__NAS__,KRT=SRV&&__KRT__,ROTA=SRV&&__ROTA__,SURE=SRV&&__SURE__,U=__UI__,L=__L__,LG=__LG__,KK=__KK__,DI=__DI__,C=__SOZ__,SCH="AT BE BG HR CZ DK EE FI FR DE GR HU IS IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE CH MC SM VA".split(" ");
let A,H,V,Y,P=null,R=null;
const $=i=>document.getElementById(i),yd=$("yd");document.body.appendChild(yd);
const e=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// {g|Tag|Tage}: sayı 1 ise ilk, değilse ikinci sözcük
// ABD pasaportlu yolcu mil, galon ve mpg kullanır: metindeki "{k} km"nin yanına mil yazılır
const MILKM=1.609344,GAL=3.785411784,mill=()=>S.pas==="US";
const milK=k=>{const o=nf(1.5,1).charAt(1),n=+String(k).replace(/[\u0660-\u0669]/g,c=>c.charCodeAt(0)-1632).replace(/\u066b/g,o).replace(new RegExp("[^0-9"+(o==="."?".":",")+"]","g"),"").replace(",",".");return n>0?nf(n/MILKM,n<16?1:0):""};
const d=(s,o)=>(o&&"k" in o&&mill()&&milK(o.k)?s.replace(/\{k\}[\s\u00a0]?(?:km|км|كم|公里|キロ)/,m=>m+"\u00a0("+milK(o.k)+"\u00a0"+U.br_mi+")"):s).replace(/\{(\w+)\|([^|{}]*)\|([^|{}]*)\}/g,(m,k,a,b)=>k in o?String(o[k])==="1"?a:b:m).replace(/\{(\w+)\}/g,(m,k)=>k in o?o[k]:m);
const nf=(n,b)=>new Intl.NumberFormat(LG,{minimumFractionDigits:b||0,maximumFractionDigits:b||0}).format(n);
const TRP=(n,k,b)=>nf(n,k)+"\u00a0"+({EUR:"€",TRY:"TL",GBP:"£"}[b]||b);
const para=(n,b)=>{b=b==="€"?"EUR":b;const k=Math.abs(n-Math.round(n))<.005&&b!=="EUR"?0:2;if(L==="tr")return TRP(n,k,b);try{return new Intl.NumberFormat(LG,{style:"currency",currency:b,minimumFractionDigits:k,maximumFractionDigits:k}).format(n)}catch(x){return nf(n,2)+" "+b}};
const gun=t=>{try{return new Intl.DateTimeFormat(LG,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(t+"T00:00:00Z"))}catch(x){return t}};
const nrm=s=>/^[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/.test(s)?String(s).toLowerCase():/* 98 bin yer adının çoğu düz harf: kısa yol listeyi iki kat hızlı kurar */String(s).toLocaleLowerCase(LG).normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0640]/g,"").replace(/ı/g,"i").replace(/ß/g,"ss").replace(/ø/g,"o").replace(/đ/g,"d").replace(/ł/g,"l").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[.,'’()&-]/g," ").replace(/\s+/g," ").trim();
let dn;try{dn=new Intl.DisplayNames([L],{type:"region"})}catch(x){}let dp;try{dp=new Intl.DisplayNames([L],{type:"currency"})}catch(x){}
const ad=c=>{if(c==="KKTC")return KK;try{return dn?dn.of(c).replace(/^Соедин.нные/,"Соединённые"):c}catch(x){return c}};
const bh=s=>s.charAt(0).toLocaleUpperCase(LG)+s.slice(1);
const oku=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(x){return null}};
const yerelGun=()=>{const t=new Date();return new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
let S={a:"",b:"",as:"",bs:"",aq:"",bq:"",ah:"",bh:"",an:"",bn:"",kac:[],pas:"",pl:"",eh:"",otur:0,arac:"a",yak:0,tarih:yerelGun(),tuk:7,tukM:5,km:0,i:0,t:"o",ok:{},okk:"",yf:{}};
{const x=oku("vt-yol");if(x&&typeof x==="object")for(const k in S)if(k in x&&typeof x[k]===typeof S[k])S[k]=x[k];if(!Array.isArray(S.kac))S.kac=[];if(!S.tarih||S.tarih<yerelGun())S.tarih=yerelGun()}
const yilSon=()=>{const t=yerelGun();return(+t.slice(0,4)+1)+t.slice(4)};
const tarihOk=t=>/^\d{4}-\d\d-\d\d$/.test(t||"")&&t>=yerelGun()&&t<=yilSon();
if(!tarihOk(S.tarih))S.tarih=yerelGun();
let acil=0,yer=null,yerHata="",kayitYok=0,hazir=0;
// sürüş ekranında "Konumumdan yol çiz" ile başlangıç bulunulan nokta olur; bu nokta cihaza yazılmaz, davet bağlantısına da girmez: ikisinde de girilen başlangıç kalır
let suAsil=null;const suKler=new Set(),sAsil=()=>suAsil&&S.a===suAsil.yeni?Object.assign({},S,suAsil.eski):S;
// bulunulan nokta kaydın hiçbir alanında kalmaz (yol kimliği okk dahil): yazmadan önce girilen başlangıçla değiştirilir
const sMetin=()=>{const t=JSON.stringify(sAsil()),j=x=>JSON.stringify(x).slice(1,-1);return[...suKler].reduce((m,k)=>m.split(j(k)).join(j(suAsil?suAsil.eski.a:S.a)),t)};
const sakla=()=>{try{localStorage.setItem("vt-yol",sMetin())}catch(x){kayitYok=1}};
const moto=()=>S.arac==="m",tuk=()=>moto()?S.tukM:S.tuk,plaka=()=>S.pl||S.pas,ehl=()=>S.eh||S.pas;
const bay=(c,k)=>c==="KKTC"||!c?"":`<img class="${k||"y-by"}" src="/bayrak/${c.toLowerCase()}.svg" alt="">`;
const u=c=>ATL&&c==="PT"?ptAda():V.u[c]||{};
// Azor ve Madeira: anakaradaki paralı otoyol, elektronik geçiş ve Lizbon'un araç yasağı burada geçerli değil
let ATL="";const ATLK={a:["azoresgetaways.com","https://azoresgetaways.com/en-eu/destinations/azores/sao-miguel/driving-sao-miguel","2026-12-25"],m:["RAC","https://www.rac.co.uk/drive/travel/driving-in-europe/driving-in-madeira-tips-and-advice","2026-12-25"]};
const atl=n=>{if(bNo)return"";const x=A.d[2*n],y=A.d[2*n+1];return y>3200&&y<4000?x<-2400?"a":x<-1600&&x>-1750?"m":"":""};
function ptAda(){const p=Object.assign({},V.u.PT);p.uc={tip:"yok",t:U.at_uc,k:ATLK[ATL]};delete p.bo;delete p.gc;p.tz=(p.tz||[]).filter(t=>t.i!=="elektronik-otoyol");return p}
// belge kaydı kime göre: el (ehliyet), pl (plaka), kp (yeşil kart gereken plaka); AB = AB ülkesi
const AB="AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" ");
const uyar=(q,c)=>!(q.ed&&AB.indexOf(ehl())>=0)&&(!q.el||ehl()&&(q.el.indexOf(ehl())>=0||q.el.indexOf("AB")>=0&&AB.indexOf(ehl())>=0))&&(!q.pl||plaka()&&(q.pl.indexOf(plaka())>=0||q.pl.indexOf("AB")>=0&&AB.indexOf(plaka())>=0))&&(!q.kp||plaka()&&q.kp.indexOf(plaka())>=0);
const belge=(c,k)=>{const o=(u(c).bl&&u(c).bl[k]||[]).filter(q=>uyar(q,c)).map(q=>[q.t,q.k]),p=plaka();
 if(k==="sig"&&p){const s=V.gr.s,x=V.gr.k;if(s.indexOf(c)>=0&&s.indexOf(p)>=0)o.unshift([d(U.b_ser,{p:ad(p)}),V.gr.ky]);else if((x.indexOf(p)>=0||x.indexOf(c)>=0)&&x.concat(s).indexOf(c)>=0&&x.concat(s).indexOf(p)>=0)o.unshift([d(U.b_kart,{p:ad(p),u:ad(c)}),V.gr.ky])}
 if(k==="ehl"&&ehl()&&AB.indexOf(ehl())>=0&&AB.indexOf(c)>=0)o.unshift([V.gr.eh,V.gr.ek]);return o};
const sch=c=>SCH.indexOf(c)>=0;
/* ---- şehir arama ---- */
let SH=[];
// Bölgeler: Avrupa (veri/yol) ve Kuzey Amerika (veri/yol/na) ayrı ağlardır, aralarında yol yoktur. A, H, YAN, DY, DOSYA ve YERD seçilen yerin bölgesine göredir; Kuzey Amerika dosyaları yalnız gerekince iner
const BL=[{kok:"/veri/yol/",sh:[]},{kok:"/veri/yol/na/",sh:[]}];let bNo=0,DOSYA,YERD;
const bolgeNo=k=>/^(US|CA|MX)[@|]/.test(k)?1:0;
const jAl=x=>fetch(x).then(r=>{if(!r.ok)throw 0;return r.json()});
const dosyaL=i=>{const k=BL[i].kok;return[k+"ag.json",k+"harita.json","/veri/yol/v-"+L+".json","/veri/araclar/yol-yakit.json"].concat(i?[k+"sehir.json",k+"gecit.json"]:[k+"ada.json",k+"gecit.json"])};
function bolgeSec(i){const b=BL[i];if(i!==bNo){krSon=null;DK=null;DKm=null;DKh=0}bNo=i;if(b.A){A=b.A;H=b.H}YAN=b.kok+"yan/";DY=b.kok+"durak/";DOSYA=dosyaL(i);YERD=b.kok+"yer.json"}
function bolgeYukle(i){const b=BL[i];if(b.A)return Promise.resolve();return b.soz||(b.soz=Promise.all([jAl(b.kok+"ag.json"),jAl(b.kok+"harita.json"),sehirNaYukle(),jAl(b.kok+"gecit.json").catch(()=>null)]).then(r=>{const n0=r[0].e.length;b.A=gecitEkle(agHazir(r[0]),r[3]);b.A.n0=n0;b.H=r[1]}).catch(x=>{b.soz=null;throw x}))}
// Kuzey Amerika şehirleri (veri/yol/na/sehir.json, yol.py yazar): ağ inmeden de aranır; düğüm ağ inince bulunur
// Kuzey Amerika'da aynı adlı şehirler (Portland, Springfield…) eyaletiyle ayrılır: ilki eski anahtarını (ÜLKE|ad) korur, sonrakiler ÜLKE|ad|eyalet olur
const EYKIS={};"AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,CT Connecticut,DE Delaware,DC District of Columbia,FL Florida,GA Georgia,HI Hawaii,ID Idaho,IL Illinois,IN Indiana,IA Iowa,KS Kansas,KY Kentucky,LA Louisiana,ME Maine,MD Maryland,MA Massachusetts,MI Michigan,MN Minnesota,MS Mississippi,MO Missouri,MT Montana,NE Nebraska,NV Nevada,NH New Hampshire,NJ New Jersey,NM New Mexico,NY New York,NC North Carolina,ND North Dakota,OH Ohio,OK Oklahoma,OR Oregon,PA Pennsylvania,RI Rhode Island,SC South Carolina,SD South Dakota,TN Tennessee,TX Texas,UT Utah,VT Vermont,VA Virginia,WA Washington,WV West Virginia,WI Wisconsin,WY Wyoming,AB Alberta,BC British Columbia,MB Manitoba,NB New Brunswick,NL Newfoundland and Labrador,NS Nova Scotia,NT Northwest Territories,NU Nunavut,ON Ontario,PE Prince Edward Island,QC Quebec,SK Saskatchewan,YT Yukon".split(",").forEach(x=>{EYKIS[x.slice(3)]=x.slice(0,2).toLowerCase()});
const TAKMA={"US|New York":["NYC","Nevyork","Nev York"],"MX|Mexico City":["CDMX"],"ES|Tenerife":["Santa Cruz de Tenerife"],"ES|La Palma":["Santa Cruz de La Palma"]};
function sehirNa(j){const B=BL[1],var_={};if(B.sh.length)return;B.sh=j.s.map((s,i)=>{const c=j.u[s[0]],il=s[6]||"",ei=il,kok=c+"|"+s[5],an=var_[kok]?kok+"|"+il:kok,ek=TAKMA[an]||[];var_[kok]=1;const na=[s[5]].concat(s[4],ek).map(nrm);return{k:1e5+i,u:c,get n(){const X=B.A;if(!X)return-1;const y=X.yr&&X.yr["-9999,"+i];return y?y[0]:X.s[i][1]},ad:s[4][DI]||s[5],en:s[5],uz:s[3],xy:[s[1]/100,s[2]/100],il:na.indexOf(nrm(il))>=0?"":il,ei:ei,/* adı eyaletiyle aynı olan şehir (New York): "New York, NY" yine eyaletiyle bulunur */sa:" "+na.join(" "),ua:" "+nrm([il,EYKIS[il]||"",ad(c)].join(" ")),na:na,anahtar:an}});SH=SH.concat(B.sh)}
let naSoz=null;const sehirNaYukle=()=>BL[1].sh.length?Promise.resolve():naSoz||(naSoz=jAl(BL[1].kok+"sehir.json").then(sehirNa).catch(x=>{naSoz=null;throw x}));
// yerin ağdaki düğümü: bölge dosyası (karoYukle) sonradan inerse yeniden bulunur
const dugum=f=>{let n,k=-1,a;return()=>{if(a!==A||k!==(A.kn||0)){a=A;k=A.kn||0;n=f()}return n}};
const adlar=s=>[s[4]].concat(s[3]).reduce((l,x)=>l.concat(x,/\(/.test(x)?[x.replace(/ \(.*/,""),x.replace(/.*\(|\).*/g,"")]:[]),[]);
function sehirler(){SH=A.s.map((s,k)=>({k:k,u:A.u[s[0]],get n(){const y=BL[0].A.yr&&BL[0].A.yr["-9999,"+k];return y?y[0]:s[1]},ad:s[3][DI]||s[4],en:s[4],uz:s[2],sa:" "+nrm([s[4]].concat(s[3]).join(" ")),ua:" "+nrm(ad(A.u[s[0]])),na:[s[4]].concat(s[3]).map(nrm)}));
 // ada.json'daki adalar, Monako ve Kıbrıs şehirleri: yola ancak seçilince bağlanır
 (A.as||[]).forEach((s,i)=>{const c=A.u[s[0]],g=dugum(()=>bagla(BL[0].A,s[1],s[2],c)),al=adlar(s).concat(TAKMA[c+"|"+s[4]]||[]);SH.push({k:A.s.length+i,u:c,get n(){return g()},ad:s[3][DI]||s[4],en:s[4],uz:1,sa:" "+nrm(al.join(" ")),ua:" "+nrm(ad(c)),na:al.map(nrm),anahtar:c+"|"+s[4]})});BL[0].sh=SH.slice();SH=SH.concat(BL[1].sh)}
// listedeki ilçe ya da kasabanın anahtarı kendini taşır: ÜLKE@x,y,ad,bölge[,vx,vy]; böylece kayıtlı yol liste yüklenmeden açılır
const yBel={},bolge=(u,b)=>{if(!b)return"";if(bolgeNo(u+"|"))return b;/* eyalet adı şehir adına çevrilmez (México eyaleti ≠ Mexico City) */const q=nrm(b),s=SH.find(x=>x.u===u&&x.na.indexOf(q)>=0);return s?s.ad.replace(/ \(.*/,""):b};
function sBul(k){if(String(k).indexOf("@")<0)return SH.find(x=>x.anahtar===k);if(k in yBel)return yBel[k]||undefined;const m=String(k).match(/^(KKTC|[A-Z]{2})@(-?\d{1,5}(?:\.\d)?),(-?\d{1,5}(?:\.\d)?),([^,<>]{1,80}),([^,<>]{0,60})(?:,(-?\d{1,5}),(-?\d{1,5}))?$/),B=m&&BL[bolgeNo(k)],bag=X=>bagla(X,+m[2],+m[3],m[1],m[6]?[+m[6],+m[7]]:null),yol=X=>{const q=X.u.indexOf(m[1])>0?yakinYol(X,+(m[6]||m[2]),+(m[7]||m[3]),m[1]):null;return q&&q.km<=(m[6]?3:110)};
 if(!m||B.A&&!yol(B.A)){yBel[k]=0;return}
 // Kuzey Amerika ağı henüz inmediyse yer yine seçilir (yoksa "Paris, Texas" listede çıkmaz, Fransa'ya gidilirdi): düğüm ağ inince bağlanır
 let n,a,kn;const s={k:1e6,u:m[1],get n(){const X=B.A;if(!X)return-1;if(a!==X||kn!==(X.kn||0)){a=X;kn=X.kn||0;n=bag(X)}return n},ad:m[4],en:m[4],il:bolge(m[1],m[5]),uz:1,anahtar:k};if(B.A)yBel[k]=s;return s}
/* ---- kasaba ve köy yolları: bir derecelik kareler (veri/yol/yan). Yalnız seçilen iki yerin çevresi, yer yakınsa arası, uzaksa ana.json (ana ağda olmayan otoyol ve ana yollar) iner; inmezse yol yalnız ana ağdan hesaplanır ---- */
let YAN="/veri/yol/yan/";const krH={};let krSon=null;
const krYer=k=>{const m=String(k).match(/@(-?[\d.]+),(-?[\d.]+)/);if(m)return[m[1]/100,m[2]/100];const q=SH.find(x=>x.anahtar===k);if(q&&q.xy)return q.xy;const i=SH.findIndex(x=>x.anahtar===k),E=BL[0].A||A,s=i<0?null:E.s[i];if(s)return[E.d[2*s[1]]/100,E.d[2*s[1]+1]/100];const y=i<0?null:E.as[i-E.s.length];return y?[y[1]/100,y[2]/100]:null};
function karoDosya(){if(!A.kr)return[];const a=krYer(S.a),b=krYer(S.b),s={},ek=(x,y)=>[-.25,.25].forEach(v=>[-.35,.35].forEach(w=>{const k=Math.floor(y+v)+"_"+Math.floor(x+w);if(A.kr.l.indexOf(" "+k+" ")>=0)s[YAN+k+".json"]=1}));if(!a||!b)return[];const u=Math.hypot((a[0]-b[0])*Math.cos(a[1]*Math.PI/180),a[1]-b[1])*111.2,n=u<150?Math.ceil(u/20):1;if(u>90&&!bNo)s[YAN+"ana.json"]=1;/* Kuzey Amerika ağında ana.json yok: ana yolların tamamı ağdadır */for(let i=0;i<=n;i++)ek(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);return Object.keys(s)}
// dosyalar hep aynı sırayla eklenir: iki karede de duran yolun hangisinden okunacağı (durak dosyası) geliş sırasına bağlı kalmaz
const krKat=(A,l)=>l.filter(z=>z[1].g===A.kr.g).sort((x,y)=>x[0]<y[0]?-1:1).map(z=>{karoEkle(A,z[1]);return z[0]});
function karoYukle(){const l=karoDosya().filter(x=>krH[x]!==2);if(!l.length)return null;let gec=0;const tum=krSon=Promise.all(l.map(x=>dkAl(x).then(j=>j.g===A.kr.g?j:vAl(x,{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.json()})).then(j=>[x,j]).catch(()=>0))).then(q=>{krKat(A,q.filter(z=>z&&krH[z[0]]!==2)).forEach(x=>{krH[x]=2});if(gec)krTaze()});return Promise.race([tum,new Promise(t=>setTimeout(()=>{gec=1;t()},8000))])}
// 8 saniyeyi geçen bölge dosyası inince açık yol gerçek yollardan yeniden çizilir (yolculuk ortasında ülke sırası değişiyorsa dokunulmaz)
function krTaze(){if(!R)return;const y=rotaKur();if(!y||y.a.ad!==R.a.ad||y.b.ad!==R.b.ad||dkAn(y)===dkAn(R)||S.i&&y.ulke.map(x=>x.i).join()!==R.ulke.map(x=>x.i).join())return;R=y;if(S.i>=R.ulke.length)S.i=0;durakYukle();clYukle();if(yd.open&&!acil)ciz()}
const AV=L==="ar"?"، ":", ";
const tamAd=s=>[s.ad,s.il&&nrm(s.il)!==nrm(s.ad)?s.il:"",ad(s.u)].filter(Boolean).join(AV);
function oner(q){q=nrm(q);if(!q)return[];const w=q.split(" "),ds=SH.filter(s=>(s.sa+s.ua).indexOf(" "+q)>=0||w.every(k=>(s.sa+s.ua).indexOf(" "+k)>=0)),n=ds.filter(s=>w.some(k=>s.sa.indexOf(" "+k)>=0));
 return(n.length?n:ds).sort((x,y)=>(y.na.indexOf(q)>=0)-(x.na.indexOf(q)>=0)||nrm(y.ad).startsWith(q)-nrm(x.ad).startsWith(q)||x.k-y.k).slice(0,6)}
/* ---- ilçe, kasaba ve açık adres: yazılanın içinden yer adı bulunur, kalanı sokak sayılır. Hepsi cihazda; hiçbir adres servisine sorulmaz ---- */
let yerSoz=null;const yerBekle=[];
// liste inmezse (internet yok, kayıt eski) yalnız ağdaki şehirlerle çalışır, kutuya yeniden dokununca bir daha denenir
function yerYukle(){if(yerSoz)return yerSoz;const al=x=>jAl(x).catch(()=>{setTimeout(()=>{yerSoz=null},3000);return{u:{},i:[]}});return yerSoz=Promise.all([al(BL[0].kok+"yer.json"),al(BL[1].kok+"yer.json"),sehirNaYukle().catch(()=>0)]).then(async q=>{const l=[];for(const v of q.slice(0,2))for(const u in v.u){await new Promise(t=>setTimeout(t,0));/* telefonda yazarken takılmasın */v.u[u].forEach(z=>{/* "Arrasate / Mondragón": tamamı da parçaları da aranır; İsviçre'de ilk parça belediyedir, kendi satırı var */const y=z[0].split("/"),ek=y.length>1?y.slice(u==="CH"?1:0):[];l.push({u:u,z:z,il:v.i[z[3]],ara:nrm(y.join(" ")),b:z[4]});ek.forEach(a=>l.push({u:u,z:z,il:v.i[z[3]],ara:nrm(a),b:z[4]}));if(z[5])[].concat(z[5]).forEach(a=>l.push({u:u,z:z,il:v.i[z[3]],ara:nrm(a),b:z[4]}))})}SH.forEach(s=>s.na.concat([].concat((q[0].s||{})[s.anahtar]||(q[1].s||{})[s.anahtar]||"").map(nrm)).filter((n,i)=>n&&s.na.indexOf(n)===(i<s.na.length?i:-1)).forEach(n=>l.push({u:s.u,s:s,il:s.il||"",ara:n,b:12})));
 l.sort((a,b)=>a.ara<b.ara?-1:a.ara>b.ara?1:0);if(!P||l.length>P.length)P=l;yerBekle.forEach(f=>f())})}
const yerIlk=q=>{let a=0,b=P.length;while(a<b){const m=(a+b)>>1;if(P[m].ara<q)a=m+1;else b=m}return a};
const SOKAK=/^(cad|cadde|caddesi|cd|sok|sokak|sokagi|sk|bulvari|bulvar|blv|mah|mahallesi|mh|asfalti|yolu|street|st|road|rd|avenue|ave|lane|ln|drive|square|str|strasse|\S+strasse|\S+str|platz|allee|weg|rue|boulevard|bd|chemin|via|viale|piazza|corso|calle|avenida|avda|plaza|paseo|rua|praca|ulica|ul|ulitsa|utca|ut|strada|bulevardul|odos|leoforos|straat|laan|gatan|vej|gade|gate|οδος|λεωφορος|улица|ул|бул)$/,ONC=/^(rue|via|viale|corso|piazza|calle|avenida|avda|plaza|paseo|rua|praca|strada|bulevardul|ulica|ul|ulitsa|avenue|boulevard|bd|odos|οδος|улица|ул|бул|de|di|du|des|del|della|da|do|la)$/;
const yerAnah=p=>p.s?p.s.anahtar:p.u+"@"+[p.z[1],p.z[2],p.z[0],p.il].concat(p.z.length>6?[p.z[6],p.z[7]]:[]).join(",");
function yerAra(ham){if(!P)return[];ham=ham.trim();const w=[];ham.replace(/[^\s,،;/]+/g,(t,i)=>{const n=nrm(t);if(n)w.push({n:n,i:i,s:i+t.length});return t});if(!w.length||w.length>24)return[];
 const o={},disi=(t,i,j)=>[w.slice(0,i),w.slice(j)].some(l=>(" "+l.map(x=>x.n).join(" ")+" ").indexOf(" "+t+" ")>=0);
 const ekle=(p,i,j,tam)=>{const no=w.some((x,k)=>/\d/.test(x.n)&&(k<i||k>=j)),kis=bolgeNo(p.u+"|")&&EYKIS[p.il||p.s&&p.s.ei]||"",kisVar=kis&&j<w.length&&w[w.length-1].n===kis,kal=w.length-(j-i)-(kisVar?1:0),sk=j<w.length&&!(kisVar&&j===w.length-1)&&SOKAK.test(w[j].n)||i>0&&ONC.test(w[i-1].n)&&kal>0,ek=[p.il,p.s?"":ad(p.u)].map(nrm).filter(Boolean);let c=(tam?30:0)+p.b*2+(j-i)*6+i*.5,bol=0;if(sk)c-=70;
  if(p.il&&nrm(p.il)!==p.ara&&nrm(p.il).length>2&&disi(nrm(p.il),i,j)){c+=60;bol=1}if(disi(nrm(ad(p.u)),i,j)||j<w.length&&w[w.length-1].n===p.u.toLowerCase())c+=25;
  if(kisVar){c+=60;bol=1}
  // sokak: yer, bölge ve ülke adı çıkınca kalan
  let at=w.map((x,k)=>k>=i&&k<j||kisVar&&k===w.length-1);ek.concat(bol?nrm(p.il):[],nrm(ad(p.u))).forEach(q=>{const m=q.split(" ");for(let k=w.length-m.length;k>=0;k--)if(k>=j&&m.every((t,y)=>w[k+y].n===t)){m.forEach((t,y)=>at[k+y]=true);break}});
  let so="",sn=-1;w.forEach((x,k)=>{if(at[k])return;const ara=sn<0?"":sn===k-1?ham.slice(w[k-1].s,x.i):", ";so+=ara+ham.slice(x.i,x.s);sn=k});so=so.replace(/\s+/g," ").replace(/^[\s,;/-]+|[\s,;/-]+$/g,"").slice(0,120);
  if(so&&!no&&!sk&&!w.some((x,k)=>!at[k]&&SOKAK.test(x.n)))c-=20;
  const a=yerAnah(p);if(!o[a]||o[a].c<c)o[a]={c:c,a:a,p:p,so:so,tam:tam}};
 for(let i=0;i<w.length;i++)for(let j=i+1;j<=Math.min(w.length,i+8);j++){if(j===i+1&&w.length>1&&(SOKAK.test(w[i].n)||ONC.test(w[i].n)))continue;const q=w.slice(i,j).map(x=>x.n).join(" ");let k=yerIlk(q),bas=k;for(;k<P.length&&P[k].ara===q;k++)ekle(P[k],i,j,1);
  if(/^st /.test(q))["sankt","saint","sint"].forEach(t=>{const z=t+q.slice(2);for(let y=yerIlk(z);y<P.length&&P[y].ara===z;y++)ekle(P[y],i,j,1)});
  if(j===w.length&&q.length>1&&(k===bas||i===0)){const l=[];for(let y=k,t=0;y<P.length&&t<4000&&P[y].ara.startsWith(q);y++,t++)l.push(P[y]);l.sort((x,y)=>y.b-x.b).slice(0,6).forEach(p=>ekle(p,i,j,0))}}
 // eşit puanda büyük şehir, o da eşitse bulunulan bölge önce (London İngiltere, London Ontario'nun önünde)
 const by=x=>x.p.s&&x.p.s.uz||0,bl=x=>+(bolgeNo(x.a)!==bNo);return Object.values(o).sort((x,y)=>y.c-x.c||by(y)-by(x)||bl(x)-bl(y)||(x.a<y.a?-1:1)).filter((x,k)=>k<14||x.tam&&!x.so)}
// öneriler: tek sözcükte önce büyük şehirler, sonra ilçe ve kasabalar; açık adreste en iyi eşleşen yer
function oneriler(v){v=v.replace(/(^|[\s,])mt\.?(?=\s)/i,"$1Mount");const h=oner(v).map(s=>({s:s,so:""})),q=nrm(v.replace(/[،;/]/g," ")),yh=yerAra(v),tm=x=>q.indexOf(" ")>0&&x.p.ara===q&&!x.so,tv=yh.filter(tm),y=tv.concat(yh.filter(x=>!tm(x)&&!(tv.length&&x.so))),coz=x=>{const s=x.p.s||sBul(x.a);return s?{s:s,so:x.so}:null},g={},top=[],k=l=>l.forEach(x=>{if(x&&!g[x.s.anahtar]&&top.length<6){g[x.s.anahtar]=1;top.push(x)}});
 k(h.filter(x=>x.s.na.indexOf(q)>=0));
 // iki sözcüklü ad yazılırken ("Las Veg", "Nova Gor") ilk sözcük köy, kalanı sokak sanılmasın: yazılanın tamamıyla başlayan adlar önce gelir, önce büyük şehirler
 let bas=0;const son=q.slice(q.lastIndexOf(" ")+1);
 const il=x=>{const i=x.p.il||x.p.s&&x.p.s.ei||"",n=nrm(i);return!x.so&&x.tam&&n&&(" "+q+" ").indexOf(" "+(EYKIS[i]&&son===EYKIS[i]?son:n)+" ")>0&&x.p.ara!==q};
 // eyalet kısaltmasıyla tam yazılmış ad ("San Jose, CA") yarım yazılmış sayılmaz
 if(q.indexOf(" ")>0&&!SOKAK.test(son)&&!y.some(il)){k(y.filter(tm).map(coz));const sh=SH.filter(s=>s.na.some(n=>n.startsWith(q))).sort((a,b)=>a.k%1e5-b.k%1e5/* iki bölgede de liste nüfus sırasındadır */),yr=y.filter(x=>!x.so&&x.p.ara.startsWith(q)).sort((a,b)=>b.p.b-a.p.b);bas=sh.length+yr.length;k(sh.map(s=>({s:s,so:""})));for(const x of yr){if(top.length>=6)break;k([coz(x)])}}
 // eyaletiyle tam bulunan yer varsa ("Paris Texas") eyalet adını sokak sayan öneriler gösterilmez
 const yk=bas||y.some(il)?y.filter(x=>!x.so):y;
 for(const x of yk){if(top.length>=6)break;if(x.so||x.c>90||tm(x)||x.p.ara===q&&x.p.b>(q.length>2?1:3))k([coz(x)])}if(!yk.some(x=>x.c>40&&(x.so||x.c>90)))k(h);for(const x of yk){if(top.length>=6)break;k([coz(x)])}
 // yazılan adı taşıyan yerlerin hepsi listede (kaydırılır): aynı adlı yirmi Springfield'in hiçbiri erişilmez kalmasın
 for(const x of y.filter(x=>x.tam&&!x.so&&x.p.ara===q)){const z=coz(x);if(z&&!g[z.s.anahtar]){g[z.s.anahtar]=1;top.push(z)}}return top}
// tek kutu: yerler ve (açıksa) sokaklar aynı listede çıkar. Yazıda yer adından başka sözcük varsa sokaklar üstte durur
const PIN=`<svg class="ym-by ym-pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`;
function kutu(id,al){const g=$(id),l=$(id+"-l");let sec=-1,o=[],sk=[],ara=0,no=0,z=0,ipu=0;
 const kapa=()=>{clearTimeout(z);no++;ara=0;sk=[];l.hidden=true;g.setAttribute("aria-expanded","false");g.removeAttribute("aria-activedescendant");sec=-1};
 const ciz=()=>{let y=oneriler(g.value);const kal=y.length&&y[0].so||!y.length;if(sk.length)y=y.slice(0,kal?2:3);const s=sk.map(x=>({sk:x}));o=kal?s.concat(y):y.concat(s);if(SOK&&!skIzin&&nrm(g.value).length>2)o.push({ac:1});
  l.innerHTML=o.map((x,i)=>`<li role="option" id="${id}-${i}" data-n="${i}" aria-selected="${i===sec}">`+(x.ac?`${PIN}<span class="ym-ac">${e(U.s_ac3)}</span></li>`:x.sk?`${PIN}<span><b>${e(x.sk.b)}</b> ${e([x.sk.a,x.sk.u].filter(Boolean).join(AV))}</span></li>`:`${bay(x.s.u,"ym-by")}<span>${x.so?`<b>${e(x.so)}</b> `:""}${e(x.s.ad)}</span> <small>${e([x.s.il&&nrm(x.s.il)!==nrm(x.s.ad)?x.s.il:"",ad(x.s.u)].filter(Boolean).join(AV))}</small></li>`)).join("");
  if(ara&&!sk.length)l.innerHTML+=`<li class="ym-yok" role="presentation">${e(U.s_ara)}</li>`;else if(!y.length&&!sk.length&&P&&nrm(g.value).length>1)l.innerHTML=`<li class="ym-yok" role="presentation">${e(U.syok)}</li>`+l.innerHTML;
  if(sk.length)l.innerHTML+=(ipu&&kal?`<li class="ym-yok ym-ip" role="presentation">${e(U.s_ipucu)}</li>`:"")+`<li class="ym-yok ym-kr" role="presentation" dir="ltr">©TomTom, ©OpenStreetMap</li>`;
  l.hidden=!l.innerHTML;g.setAttribute("aria-expanded",String(!l.hidden));if(sec>=0&&sec<o.length)g.setAttribute("aria-activedescendant",id+"-"+sec);else g.removeAttribute("aria-activedescendant")};
 const tut=x=>{if(x.ac){kapa();skGor=g;skKutu();$("ym-sk").scrollIntoView({block:"nearest"});$("ym-skac").focus();return}if(x.sk){const y=x.sk;kapa();skTut(al,y,g);return}
  const s=x.s;skBek[al]=null;skUnut(al);skSec[al]=null;S[al+"s"]=x.so;S[al]=s.anahtar;g._yaz();g.removeAttribute("aria-invalid");kapa();S.kac=[];sakla();durum("")};
 const sor=()=>{clearTimeout(z);const b=++no;if(!skUygun(g.value.trim())){sk=[];ara=0;return}ara=1;z=setTimeout(()=>yerYukle().then(()=>skAra(g.value)).then(r=>{if(b!==no||document.activeElement!==g)return;ara=0;sk=r.o;ipu=!r.y.s;sec=-1;ciz()},()=>{if(b!==no)return;ara=0;sk=[];ciz()}),350)};
 g.addEventListener("input",()=>{if(skNoYaz(al,g)){kapa();return}S[al]="";skBek[al]=null;skSec[al]=null;sec=-1;yerYukle();sor();ciz()});yerBekle.push(()=>{if(document.activeElement===g&&!S[al]&&!skBek[al]&&g.value.trim())ciz()});
 g.addEventListener("focus",()=>{if(S[al])g.select();yerYukle()});
 g.addEventListener("keydown",x=>{if(x.isComposing)return;if((x.key==="ArrowDown"||x.key==="ArrowUp")&&o.length&&!l.hidden){x.preventDefault();sec=(sec<0&&x.key==="ArrowUp"?o.length-1:(sec+(x.key==="ArrowDown"?1:-1)+o.length)%o.length);[].forEach.call(l.querySelectorAll("[data-n]"),(c,i)=>c.setAttribute("aria-selected",String(i===sec)));g.setAttribute("aria-activedescendant",id+"-"+sec);const c=$(id+"-"+sec);if(c)c.scrollIntoView({block:"nearest"})}
  else if(x.key==="Tab"){if(!l.hidden&&!x.shiftKey&&(o.length&&sec>=0||o.length===1&&!o[0].ac)&&!o[Math.max(0,sec)].ac)tut(o[Math.max(0,sec)])}else if(x.key==="Enter"){if(!P&&g.value.trim()&&!S[al]&&sec<0&&!o.some(y=>!y.ac))x.preventDefault();else if(!l.hidden&&o.length){x.preventDefault();tut(o[Math.max(0,sec)])}}else if(x.key==="Escape"&&!l.hidden){x.preventDefault();kapa()}});
 l.addEventListener("pointerdown",x=>{const b=x.target.closest("[data-n]");x.preventDefault();if(b)tut(o[+b.dataset.n])});
 g.addEventListener("blur",()=>{if(!S[al]&&!skBek[al]&&g.value.trim()){const q=nrm(g.value.split(/[,،]/)[0]),tum=nrm(g.value.replace(/[،;/,]/g," ")),kal=tum.slice(q.length).split(" ").filter(Boolean),ek=s=>" "+nrm([s.il||"",EYKIS[s.il]||"",ad(s.u)].join(" "))+" ",t=SH.filter(s=>nrm(s.ad)===q&&kal.every(k=>ek(s).indexOf(" "+k+" ")>=0));
  if(!t.length)t.push(...SH.filter(s=>s.il&&[s.il,EYKIS[s.il]].some(e=>e&&nrm(s.ad+" "+e)===tum)));if(t.length)tut({s:t[0],so:""});else{const y=P&&oneriler(g.value)[0];if(y&&!y.so&&(kal.length?y.s.il||nrm(y.s.ad)===q:nrm(y.s.ad)===q||q.indexOf(" ")>0&&nrm(y.s.ad)===q+" city"||[y.s.il,EYKIS[y.s.il]].some(e=>e&&nrm(y.s.ad+" "+e)===tum)))tut(y)}}kapa()});
 g._yaz=()=>{const s=sBul(S[al]),x=skSecili(al);g.value=!s?"":x?skYaz(x):(S[al+"s"]?S[al+"s"]+AV:"")+tamAd(s);$("ym-son").hidden=!S.a&&!S.b;skKutu()}}
const durum=m=>{$("ym-durum").textContent=m};
__SOKAK__
/* ---- rota ---- */
// Kıbrıs'ın iki yakası arasındaki kapılar ağda yok: Pire üzerinden dolaşan yol gösterilmez
const kibris=(a,b)=>a&&b&&(a.u==="KKTC"&&b.u==="CY"||a.u==="CY"&&b.u==="KKTC"),yolYok=()=>{const a=sBul(S.a),b=sBul(S.b);return kibris(a,b)?U.y_kk:a&&b&&atl(a.n)!==atl(b.n)?U.y_at:U.ryok};
// secYol: seçime göre yol. v: "" en hızlı, "kisa" en kısa, "alt" başka yol, "k:ÜLKE,boylam,enlem" o sınır kapısından; seçilen kapıdan yol yoksa null (yalnız == true ile) ya da en hızlı yol
function yolHam(a,b){let r=yolKis(A,skN("a",a),skN("b",b),S.kac);if(!r||!r.ulke.length)r=yolKis(A,a.n,b.n,S.kac);return r&&r.ulke.length?r:null}
function secYol(a,b,v,sikı){const k=v.startsWith("k:")&&v.slice(2).split(",");let r=null;
 try{if(k){A.kp={c:k[0],x:+k[1],y:+k[2]};r=yolHam(a,b);if(r&&r.w>=KAPIDISI/2)r=null}
  else if(v==="kisa"){A.kisa=2;r=yolHam(a,b)}
  else if(v==="alt"){const h=yolHam(a,b);if(h){A.ceza={};h.kenar.forEach(q=>{const e=A.e[q[0]];A.ceza[e[6]?e[6][0]:q[0]]=1});r=yolHam(a,b)}}}
 finally{A.kp=null;A.kisa=0;A.ceza=null}
 return r||(sikı&&v?null:yolHam(a,b))}
function rotaKur(){const no=bolgeNo(S.a);if(bolgeNo(S.b)!==no)return null;if(no!==bNo){if(!BL[no].A)return null;bolgeSec(no)}const a=sBul(S.a),b=sBul(S.b);if(!a||!b||a===b||kibris(a,b)||a.n<0||b.n<0)return null;A.gun=S.tarih;const r=secYol(a,b,S.sec&&S.sec.b===S.b?S.sec.v:"");if(!r)return null;r.a=a;r.b=b;ATL=atl(a.n);
 // sınırdaki şehirde yolun ilk ya da son birkaç km'si komşuda görünebilir (harita kaba): şehrin kendi ülkesine yazılır
 const ekle=(p,q)=>p.concat(q[0][2]?q:q.slice(1)),kat=(i,j,c)=>{const x=r.ulke[i],y=r.ulke[j];if(!x||!y||x.i===c||y.i!==c||x.km>25)return;y.km+=x.km;y.yol=i<j?ekle(x.yol,y.yol):ekle(y.yol,x.yol);r.ulke.splice(i,1);r.sinir.splice(Math.min(i,j),1)};kat(0,1,a.u);kat(r.ulke.length-1,r.ulke.length-2,b.u);
 // yol şehrin ülkesine hiç girmiyorsa (Belfast–Dundalk, Basel) o ülke şehirden sınıra kadar olan kısa parçayla eklenir: vizesi, vinyeti ve kuralları kaybolmasın
 const uc=(s,bas)=>{const x=r.ulke[bas?0:r.ulke.length-1];if(x.i===s.u)return;const p=(bas?x.yol[0]:x.yol[x.yol.length-1]).slice(0,2),km=Math.max(1,Math.min(5,s.uz)),y={i:s.u,km:km,yol:[p,p]};r.km+=km;if(bas){r.ulke.unshift(y);r.sinir.unshift(p)}else{r.ulke.push(y);r.sinir.push(p)}};uc(a,1);uc(b,0);r.feribot.forEach(f=>{if(!f.from)f.from=a.u;if(!f.to)f.to=b.u});
 r.kapi=r.ulke.slice(1).map((x,i)=>{const q=r.sinir[i],c=[r.ulke[i].i,x.i];let en=null,m=bNo?.03:.35;(V.kapi||[]).forEach(k=>{if(k.u.indexOf(c[0])<0||k.u.indexOf(c[1])<0)return;const z=Math.hypot((k.x-q[0])*Math.cos(q[1]*Math.PI/180),k.y-q[1]);if(z<m){m=z;en=k}});return en});
 r.blok=0;r.ulke.forEach((x,i)=>{if(sch(x.i)&&(!i||!sch(r.ulke[i-1].i)))r.blok++});return r}
// ABD ve Kanada: rota çizgisinin geçtiği eyaletler (sırayla) ve o eyaletlerin kuralları; dosyalar yalnız gerekince iner
const EYK="hiz alkol sigorta cocuk telefon malzeme sag kis".split(" ");
let EYS=null,EYM=null,eyBek=null;
function eyYukle(){if(eyBek)return;eyBek=Promise.all(["/veri/yol/eyalet-sinir.json","/veri/yol/e-"+L+".json"].map(x=>fetch(x).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(r=>{EYS=r[0];EYM=r[1];ciz()}).catch(()=>{setTimeout(()=>{eyBek=null},3000)})}
const icinde=(x,y,h)=>{let v=false;for(let i=0,j=h.length-1;i<h.length;j=i++){const a=h[i],b=h[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])v=!v}return v};
function eyaletler(x){if(x.i!=="US"&&x.i!=="CA")return[];if(!EYS){eyYukle();return[]}const o=[],k=Object.keys(EYS).filter(c=>c.startsWith(x.i+"-"));let son=null;const bak=(px,py)=>{if(son&&EYS[son].h.some(h=>icinde(px,py,h)))return;son=k.find(c=>EYS[c].h.some(h=>icinde(px,py,h)))||null;if(son&&o.indexOf(son)<0)o.push(son)};
 x.yol.forEach((p,j)=>{const q=x.yol[j-1];if(q&&!p[2]){const n=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/.05);for(let t=1;t<n;t++)bak(q[0]+(p[0]-q[0])*t/n,q[1]+(p[1]-q[1])*t/n)}bak(p[0],p[1])});return o}
// kaydı olmayan ya da ikinci kez doğrulanamayan konu: "kaydımız yok" ve resmî bağlantı
const yokBag=k=>`<span class="y-yok">${e(U.ey_yok)}</span>${k?` <a href="${e(k[1])}" target="_blank" rel="noopener">${e(k[0])}</a>`:""}`;
function eyKutu(x){const l=eyaletler(x);if(!l.length)return"";return`<h3>${e(U.ey_bas)}</h3><p class="y-lead">${e(U.ey_not)}</p><div class="y-srl">${l.map(c=>{const q=EYM[c]||{},n=EYK.filter(k=>q[k]).length;const yk_=EYK.filter(k=>!q[k]),bag=tek(yk_.map(k=>(q.y||{})[k]||q._).filter(Boolean));return sr(e(EYS[c].ad),"",EYK.filter(k=>q[k]).map(k=>`<div class="y-t"><b class="ic">${e(U["ey_"+k])}</b><p${q[k][2]?` lang="en" dir="ltr"`:""}>${e(q[k][0])}</p><em><a href="${e(q[k][1][1])}" target="_blank" rel="noopener">${e(q[k][1][0])}</a></em></div>`).join("")+(yk_.length?`<div class="y-t y-eyok"><b class="ic">${e(yk_.map(k=>U["ey_"+k]).join(VR))}</b><p>${yokBag(bag[0])}${bag.slice(1).map(k=>` <a href="${e(k[1])}" target="_blank" rel="noopener">${e(k[0])}</a>`).join("")}</p></div>`:""))}).join("")}</div>`}
const kapUc=i=>{const k=R.kapi[i-1];return k?(k.uc||[]).filter(q=>gec(q)&&(!q.bas0||q.bas0===R.ulke[i-1].i)):[]};
const olcek=()=>S.km>0&&R.km?S.km/R.km:1,uk=i=>R.ulke[i].km*olcek(),lt=i=>uk(i)*tuk()/100;
const feri=()=>R.feribot;
/* ---- vize ---- */
function vz(p,c){const t=(V.p[p]||"").split(" ").find(x=>x.replace(/[a-z].*$/,"")===c);if(!t)return null;const m=t.match(/^[A-Z]+([a-z])(.*)$/),q=m[2].split("/");return{d:m[1],g:q[0]?+q[0]:0,p:q[1]?+q[1]:0}}
const sure=z=>z.g?z.p===365?d(U.vz_365,{g:z.g}):z.p?d(U.vz_gd,{g:z.g,d:z.p}):d(U.vz_g,{g:z.g}):"";
const ub=c=>c==="KKTC"||V.gv[c]?"":`<a href="/${L}/ulke-${c.toLowerCase()}/">${e(d(U.upage,{u:ad(c)}))}</a>`;
// ülke rehberi olmayan yer (V.gv): giriş notu ve resmî sayfa; Faroe Schengen'de değildir ama Schengen oturum kartı geçer
function vizeG(c){const g=V.gv[c],p=S.pas,z=g&&p&&p!==c?vz(p,c):null,v=g&&g.ot&&z&&z.d!=="s"&&z.d!=="v"&&S.otur?["ok",d(U.v_muU,{u:ad(c)}),e(g.ot)]:vizeU(c);if(!g||!v||p===c)return v;
 return[v[0],v[1],[v[2],g.t&&(!z||z.d!=="s")?e(g.t):"",z&&z.d==="x"&&g.x&&v[0]!=="ok"?e(g.x):"",z&&z.d==="o"&&g.o?e(g.o):"",`<a href="${e(g.k[1])}" target="_blank" rel="noopener">${e(g.k[0])}</a>`].filter(Boolean).join(" ")]}
// vize verisinden ayrı tutulan giriş kuralı (kara_metin.py): yalnız uçakla istenen ya da geçen izin ve e-vizeler
function vizeK(c){const v=vizeG(c),k=V.kg&&V.kg[c],p=S.pas;if(!v||!k||!p||p===c)return v;const z=vz(p,c);if(!z||k.d.indexOf(z.d)<0||k.pas&&k.pas.indexOf(p)<0||k.on&&!R.ulke.some((x,i)=>i&&x.i===c&&k.on.indexOf(R.ulke[i-1].i)>=0))return v;
 return[k.r||v[0],k.b?d(k.b,{u:ad(c)}):v[1],[k.b?"":v[2],e(k.t),z.d!=="x"&&k.e?e(k.e):"",k.px&&k.px[p]?e(k.px[p]):"",k.k.map(a=>`<a href="${e(a[1])}" target="_blank" rel="noopener">${e(a[0])}</a>`).join(" ")].filter(Boolean).join(" ")]}
// karadan girişte vize durumundan bağımsız ekler: form (kara_metin h) ve komşu ülkenin oturum kartı muafiyeti (gc)
function vize(c){const v=vizeK(c),k=V.kg&&V.kg[c],p=S.pas;if(!v||!k||!p||p===c||!(k.h||k.gc))return v;const gir=R.ulke.map((x,i)=>i&&x.i===c?R.ulke[i-1].i:"").filter(Boolean),z=vz(p,c),bag=l=>l.map(a=>`<a href="${e(a[1])}" target="_blank" rel="noopener">${e(a[0])}</a>`).join(" "),ek=[];
 if(k.gc&&k.gon.some(u=>gir.indexOf(u)>=0)&&!(z&&(z.d==="s"||z.d==="v")))ek.push(e(k.gc),bag(k.gk));if(k.h&&gir.length)ek.push(e(k.h),bag(k.hk));return ek.length?[v[0],v[1],[v[2]].concat(ek).filter(Boolean).join(" ")]:v}
// [renk, başlık, metin(HTML)]
function vizeU(c){const p=S.pas;if(!p)return null;if(p===c)return["ok",U.v_ken,""];const z=vz(p,c),n=ad(c);
 if(sch(c)){if(z&&z.d==="s")return["ok",U.v_ser,U.v_ser2];if(sch(p))return["ok",U.v_ser,U.v_ser2];if(S.otur)return["ok",U.v_otur,U.v_otur2];
  if(z&&z.d==="v")return["ok",U.v_mu,[sure(z),U.v_sch90].filter(Boolean).join(" ")];
  if(z&&z.d==="x")return["w",R.blok>1?U.v_cok:U.v_schv,R.blok>1?d(U.v_cok2,{n:R.blok}):U.v_schv2];
  return["w",U.v_yok,ub(c)]}
 if(!z)return["w",d(U.v_yokU,{u:n}),ub(c)];
 if(z.d==="s"||z.d==="v")return["ok",d(U.v_muU,{u:n}),sure(z)];
 const ist=(c==="RS"&&(S.otur||(vz(p,"DE")||{}).d==="x"));
 if(z.d==="x"&&ist)return["ok",d(U.v_rs,{u:n}),U.v_rs2];
 const nt=V.vn[c]?`<details><summary>${e(U.v_ist)}</summary><p>${e(V.vn[c])}</p></details>`:"";
 const t={x:U.v_xU,e:U.v_eU,k:U.v_kU,o:U.v_oU,c:U.v_cU,z:U.v_zU}[z.d]||U.v_yokU;
 return["w",d(t,{u:n}),(sure(z)?sure(z)+" ":"")+ub(c)+(z.d==="x"?nt:"")]}
const kt=x=>x?`<div class="y-box ${x[0]}"><b>${e(x[1])}</b>${x[2]?`<p>${x[2]}</p>`:""}</div>`:"";
const kay=k=>k?`<li><a href="${e(k[1])}" target="_blank" rel="noopener">${e(k[0])}</a>${k[2]?", "+gun(k[2]):""}</li>`:"";
const tek=a=>{const g={};return a.filter(k=>k&&!g[k[1]]&&(g[k[1]]=1))};
const kaynaklar=(a,ek)=>`<details class="y-kay"><summary>${e(U.kay)}</summary><ul>${tek(a).map(kay).join("")}${ek||""}</ul></details>`;
const gec=x=>!((x.bas&&S.tarih<x.bas)||(x.bit&&S.tarih>x.bit));
const tekU=()=>R.ulke.map(x=>x.i).filter((c,i,a)=>a.indexOf(c)===i);
/* ---- hazırlık listesi: [kimlik, renk, başlık, metin(HTML)] ---- */
function kosul(x){return(!x.pas||x.pas.indexOf(S.pas)>=0)&&(!x.pasD||S.pas&&x.pasD.indexOf(S.pas)<0)&&(!x.pl||x.pl.indexOf(plaka())>=0)&&(!x.plD||plaka()&&x.plD.indexOf(plaka())<0)&&(!x.cik||R.ulke.slice(0,-1).some(q=>q.i===x.cik))&&(!x.gir||R.ulke.slice(1).some(q=>q.i===x.gir))&&(!x.var||R.ulke.some(q=>q.i===x.var))&&gec({bas:x.t0,bit:x.t1})}
function vinyetler(){return R.ulke.map((x,i)=>i).filter(i=>{const v=u(R.ulke[i].i).vin;return v&&!(v.dis&&plaka()===R.ulke[i].i)&&!(moto()&&v.mx)})}
const mzt=q=>moto()?q.tm:q.t;
const mlz=()=>{const m={},l=[],yok=[];R.ulke.forEach(x=>{const q=u(x.i).mz;if(!q){yok.push(x.i);return}(moto()?q.m||[]:q.a).forEach(k=>{if(!m[k]){m[k]=[];l.push(k)}m[k].push(x.i)});if(moto()&&!q.m)yok.push(x.i)});return{m:m,l:l,yok:yok}};
function liste(){const l=[],g={};let kk=[];
 if(S.pas){R.ulke.forEach(x=>{const c=x.i,s=sch(c)?"SCH":c;if(g[s])return;g[s]=1;if(c===S.pas)return;const v=vize(c);l.push(["v-"+s,v[0],(sch(c)?"Schengen: ":"")+v[1],v[2]])});
  if(R.blok&&!sch(S.pas)&&!S.otur&&(vz(S.pas,"DE")||vz(S.pas,"FR")||{}).d!=="s"){l.push(["sure","",U.p_sure,U.p_sure2])}}
 V.ek.filter(kosul).forEach(x=>{l.push([x.id,"",x.b,x.t]);kk.push(x.k)});
 [["ruh",U.b_ruh,U.b_ruh2],["sig",bNo?U.b_sigN:U.b_sig,bNo?"":U.b_sig2],["ehl",U.b_ehl,U.b_ehl2],["vek",U.b_vek,U.b_vek2],["dig",U.b_dig,""]].forEach(q=>{const yok=[],m=[],gr={};R.ulke.forEach(x=>{const c=x.i;if(gr[c])return;gr[c]=1;if((q[0]==="ehl"?ehl():plaka())===c)return;const y=belge(c,q[0]);if(!y.length){yok.push(c);return}y.forEach(z=>kk.push(z[1]));m.push(`<span class="y-ul"><b>${bay(c,"y-mb")}${e(ad(c))}</b> ${y.map(z=>e(z[0])).join(" ")}</span>`)});
  if(q[0]==="dig"&&!m.length)return;const km_=q[0]==="sig"&&plaka()?d(U.b_plk,{u:ad(plaka())}):q[0]==="ehl"&&ehl()?d(U.b_eht,{u:ad(ehl())}):"";l.push([q[0],"",q[1],e(q[2])+(km_?` <span class="y-ul">${e(km_)} ${e(U.b_deg)}</span>`:"")+(m.length?`<details><summary>${e(U.b_ulke)}</summary>${m.join("")}${yok.length&&q[2]?`<span class="y-ul">${e(U.yokU)} ${e(yok.map(ad).join(VR))}</span>`:""}</details>`:`<span class="y-ul">${e(U.yokK)}</span>`)])});
 const vi=vinyetler();if(vi.length)l.push(["vinyet","",U.vin,e(U.vin2)+" "+vi.map(i=>`<a href="${e(u(R.ulke[i].i).vin.al)}" target="_blank" rel="noopener">${e(ad(R.ulke[i].i))}</a>`).join(VR)+(moto()&&vi.some(i=>vin(i)===null)?" "+e(U.vinm):"")]);
 const z=mlz();l.push(["malz","",U.mz,(z.l.length?e(bh(z.l.map(k=>U.mzl[k]||k).join(VR)))+". "+e(U.mz2)+`<details><summary>${e(U.b_ulke)}</summary>${tekU().map(c=>{const q=u(c).mz,k=q&&(moto()?q.m:q.a);return k?`<span class="y-ul"><b>${bay(c,"y-mb")}${e(ad(c))}</b> ${e(k.length?bh(k.map(x=>U.mzl[x]||x).join(VR)):U.y_bag0)}. ${mzt(q)?e(mzt(q)):""}</span>`:""}).join("")}</details>`:"")+(z.yok.length?` <span class="y-ul">${e(U.yokU)} ${e(z.yok.map(ad).join(VR))}</span>`:"")]);
 return{l:l,k:kk.concat(R.ulke.map(x=>u(x.i).mzk),vi.map(i=>u(R.ulke[i].i).vin).map(v=>moto()&&v.mk||v.k))}}
const oz=x=>{let h=5381;for(const c of x[2]+x[3])h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)},okMi=x=>S.ok[x[0]]===oz(x);
const yolKim=()=>[S.a,S.b,S.kac,S.sec&&S.sec.v,S.arac,S.tarih,S.pas,S.pl,S.eh,S.otur].join("|");
/* ---- masraf ---- */
// vinyet: undefined = gerekmez, null = fiyatını bilmiyoruz
function vin(i){const c=R.ulke[i].i,v=u(c).vin;if(!v||v.dis&&plaka()===c||moto()&&v.mx)return undefined;const yeni=v.y0&&S.tarih>=v.y0,l=moto()?(yeni&&v.my?v.my:!v.mbit||S.tarih<=v.mbit?v.m:null):yeni?v.y:v.u;if(!l)return null;const o=l.slice().sort((x,y)=>x[1]-y[1]);return{f:o[0][1],g:o[0][0],b:v.b}}
// yakıt kaydı: {f: litre fiyatı, b: para birimi, t: fiyatın günü, k: kaynak}; süresi geçmiş tavan fiyat gösterilmez
const kAd=a=>V.kn&&V.kn[a]||a;
const yk=c=>{const y=Y.ulkeler[c],f=y&&y[S.yak?"dizel":"benzin95"];if(!f||y.gecerli_bitis&&y.gecerli_bitis<yerelGun())return null;const k=y.kaynak||Y.kaynak;return{f:f,b:(y.birim||Y.birim).split("/")[0],t:y.tarih||Y.tarih,v:!!y.tavan,k:[kAd(k.ad)+(k.lisans?" ("+k.lisans.ad+")":""),k.url,y.tarih||Y.tarih]}};
// kur: 1 avro kaç birim eder (yol-yakit.json "kur"); bilinmeyen para birimi çevrilmez
const kur=b=>{b=b==="€"?"EUR":b;return b==="EUR"?1:Y.kur&&Y.kur.r[b]||0},pb=c=>u(c).pr||"EUR",kf=c=>S.yf[c+S.yak]>0?S.yf[c+S.yak]:0;
const yo=c=>yk(c)||(kf(c)?{f:kf(c),b:pb(c)}:null),ye=c=>{const y=yo(c);return y&&kur(y.b)?y.f/kur(y.b):0};
const lt3=(n,b)=>{if(L==="tr")return TRP(n,b==="EUR"||b==="GBP"?3:2,b);try{return new Intl.NumberFormat(LG,{style:"currency",currency:b,minimumFractionDigits:b==="EUR"||b==="GBP"?3:2,maximumFractionDigits:b==="EUR"||b==="GBP"?3:2}).format(n)}catch(x){return nf(n,3)+" "+b}};
// yolun gerçekten geçtiği ücretli kesimler: kaydın bütün noktaları yolun yakınında olmalı; aynı gruptan yalnız ilki sayılır
function yakin(yol,p,m){const k=Math.cos(p[1]*Math.PI/180);for(let j=1;j<yol.length;j++){const a=yol[j-1],b=yol[j];if(b[2])continue;const x=(b[0]-a[0])*k,y=b[1]-a[1],q=(p[0]-a[0])*k,z=p[1]-a[1],t=Math.max(0,Math.min(1,(q*x+z*y)/(x*x+y*y||1)));if(Math.hypot(q-t*x,z-t*y)<m)return true}return false}
function gecisler(i){const x=R.ulke[i],g={},o=[];let tam=0;(u(x.i).gc||[]).forEach(q=>{if(!q.p||q.g&&g[q.g])return;if(!q.p.every(p=>yakin(x.yol,p,q.r||.09)))return;if(q.g)g[q.g]=1;o.push(q);if(q.tam&&gec(q))tam+=q.tam});return{l:o,tam:tam>=x.km}}
function masraf(){const ob={},yok=[],s=[];
 R.ulke.forEach((x,i)=>{const c=x.i,y=yo(c),l=lt(i),r={c:c,l:l,y:y,ek:[],ob:{}},top=(n,b)=>{b=b==="€"?"EUR":b;ob[b]=(ob[b]||0)+n;r.ob[b]=(r.ob[b]||0)+n};if(y)top(l*y.f,y.b);else yok.push(d(U.m_yakU,{u:ad(c)}));
  const v=vin(i);if(v){top(v.f,v.b);r.ek.push([d(U.m_vin,{g:nf(v.g)}),para(v.f,v.b)])}else if(v===null)yok.push(d(U.m_vinU,{u:ad(c)}));
  const gc=q=>{const n=moto()?q.m:q.a;if(n!=null){if(n){top(n,q.b);r.ek.push([q.ad,para(n,q.b)])}}else yok.push(q.ad)};
  if(c==="XK"&&["XK","AL","MK"].indexOf(plaka())<0)yok.push(d(U.m_sin,{u:ad(c)}));
  if(i&&R.kapi[i-1]&&R.kapi[i-1].uc){const k=kapUc(i);if(k.length)k.forEach(gc);else yok.push(d(U.m_kopu,{u:R.kapi[i-1].ad}))}
  // süresi geçen kaydın yenisi yoksa ücreti bilmiyoruz demektir
  const g=gecisler(i),su=g.l.filter(q=>!q.se),et=g.l.filter(gec);su.filter(gec).forEach(gc);su.filter(q=>q.bit&&S.tarih>q.bit&&!et.some(z=>z.p[0][0]===q.p[0][0]&&z.p.length===q.p.length)).forEach(q=>yok.push(q.ad));
  if(!u(c).uc||u(c).uc.b&&!(g.tam&&su.some(gec)))yok.push(d(U.m_gisU,{u:ad(c)}));s.push(r)});
 feri().forEach(f=>yok.push(f.tren?U.m_tun:U.m_fer));return{s:s,ob:ob,yok:yok.filter((x,i)=>yok.indexOf(x)===i)}}
// {EUR:…, HUF:…} → tek yazı: tek para birimiyse kendisi, birden çoksa avro karşılığı; çevrilemeyen ayrı yazılır
function topla(ob){const k=Object.keys(ob).filter(b=>ob[b]);if(!k.length)return null;if(k.length===1)return{t:para(ob[k[0]],k[0]),c:0};let t=0;const ay=[];k.forEach(b=>{const r=kur(b);if(r)t+=ob[b]/r;else ay.push(para(ob[b],b))});if(ay.length===k.length)return{t:ay.join(" + "),c:0};return{t:d(U.m_yakl,{p:[para(t,"EUR")].concat(ay).join(" + ")}),c:1}}
let HT={};
function mh(){if(Object.keys(HT).length)return[`<div class="y-box w"><p>${e(U.sayi2)}</p></div>`,""];const m=masraf(),t=topla(m.ob),k=Object.keys(m.ob).filter(b=>m.ob[b]),cv=k.concat([].concat(...m.s.map(r=>Object.keys(r.ob)))).some(b=>b!=="EUR"&&kur(b))&&(t&&t.c||m.s.some(r=>Object.keys(r.ob).length>1));
 return[`${t?`${m.yok.length?`<p class="y-kis">${e(U.m_kis)}</p>`:""}<p class="y-big${m.yok.length?" az":""}">${e(bh(t.t))}</p>${t.c?`<p class="y-lead">${e(k.map(b=>para(m.ob[b],b)).join(" + "))}</p>`:""}<p class="y-lead">${e(m.yok.length?d(U.m_bil,{n:nf(m.yok.length)}):U.m_tam)}${cv&&Y.kur?" "+e(d(U.m_kur,{t:gun(Y.kur.tarih)})):""}</p>`:`<div class="y-box"><b>${e(U.m_hic)}</b></div>`}`,`${m.s.map(r=>{const z=topla(r.ob);return`<div class="y-t"><span class="n">${z?e(z.t):`<span class="y-yok">${e(U.yok)}</span>`}</span><b>${e(ad(r.c))}</b><em>${e(d(mill()?S.yak?U.m_ldG:U.m_lbG:S.yak?U.m_ld:U.m_lb,{l:nf(mill()?r.l/GAL:r.l,r.l<9.95?1:0)}))}: ${e(r.y?para(r.l*r.y.f,r.y.b):U.yok)}</em>${ATL&&r.c==="PT"?`<em>${e(U.at_yak)}</em>`:""}${r.ek.map(q=>`<em>${e(q[0])}: ${e(q[1])}</em>`).join("")}</div>`}).join("")}
 ${m.yok.length?`<div class="y-box"><b>${e(U.m_eks)}</b><p>${e(bh(m.yok.join(VR)))}.</p></div>`:""}`]}
function depo(a,b){const x=ye(a),y=ye(b),p=yo(a),q=yo(b);if(p&&q&&(!x||!y))return d(U.d_para,{a:ad(a),x:para3(p),b:ad(b),y:para3(q)});if(!x||!y)return d(U.d_yok,{u:[a,b].filter(c=>!yo(c)).map(ad).join(VR)});const f=(y-x)*(mill()?15*GAL:50);return Math.abs(f)<1?U.d_es:d(mill()?f<0?U.d_sonG:U.d_onceG:f<0?U.d_son:U.d_once,{p:para(Math.abs(f),"EUR"),u:ad(b)})}
/* ---- harita ---- */
let HZ={};
const hAn=()=>[S.a,S.b,S.kac,S.sec&&S.sec.v].join("|");
function harita(i,leg){const K=R.ulke.map(x=>x.yol).concat(feri().map(f=>f.yol)),pts=[].concat.apply([],K);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});
 const k=Math.cos((y0+y1)/2*Math.PI/180),W=368;let w=Math.max((x1-x0)*k,.6),h=Math.max(y1-y0,.4),pay=Math.max(w,h)*.13;w+=2*pay;h+=2*pay;let q=h/w;if(q<.5){h=w*.5}else if(q>1.15){w=h/1.15}
 const s=W/w,cx=(x0+x1)/2,cy=(y0+y1)/2,Hh=Math.round(h*s),P=p=>[((p[0]-cx)*k*s+W/2),((cy-p[1])*s+Hh/2)],f1=n=>n.toFixed(1);
 const an=R.a.k+"|"+R.b.k+"|"+S.kac+"|"+R.km;if(HZ.an!==an){HZ={an:an,u:{}};const bx=[cx-w/2/k,cx+w/2/k,cy-h/2,cy+h/2];Object.keys(H).forEach(c=>{let o="";H[c].forEach(r=>{let x=r[0],y=r[1],a=1e9,b=-1e9,g=1e9,z=-1e9;const n=[[x,y]];for(let j=2;j<r.length;j+=2){x+=r[j];y+=r[j+1];n.push([x,y])}n.forEach(p=>{a=Math.min(a,p[0]);b=Math.max(b,p[0]);g=Math.min(g,p[1]);z=Math.max(z,p[1])});if(b/100<bx[0]||a/100>bx[1]||z/100<bx[2]||g/100>bx[3])return;let l=null;n.forEach((p,j)=>{const m=P([p[0]/100,p[1]/100]).map(v=>Math.max(-200,Math.min(700,v)));if(l&&j<n.length-1&&Math.hypot(m[0]-l[0],m[1]-l[1])<1)return;o+=(l?"L":"M")+f1(m[0])+" "+f1(m[1]);l=m});o+="Z"});if(o)HZ.u[c]=o})}
 const yl=r=>{let o="",l=null;r.forEach((p,j)=>{const m=P(p);if(l&&!p[2]&&j<r.length-1&&!r[j+1][2]&&Math.hypot(m[0]-l[0],m[1]-l[1])<1.2)return;o+=(l&&!p[2]?"L":"M")+f1(m[0])+" "+f1(m[1]);l=m});return o},ak=R.ulke[i].i;
 const da=(p,r,c)=>{p=P(p);return`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`};
 const ilk=R.ulke[0].yol[0],sn=R.ulke[R.ulke.length-1].yol.slice(-1)[0],et=(p,t)=>{p=P(p);const s=p[0]>W/2;if(t.length*6.3>(s?p[0]:W-p[0])-12)t=t.replace(/ \(.*/,"");return`<text x="${f1(p[0]+(s?-10:10))}" y="${f1(p[1]<26?p[1]+20:p[1]-10)}" text-anchor="${s?"end":"start"}">${e(t)}</text>`};
 const ark=SRV&&S.t==="g"?konlu():[]; // yoldan uzaktaki arkadaş da ilk bakışta haritada kalsın
 return hKutu(`<svg class="y-map" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${e(d(U.hrt,{a:R.a.ad,b:R.b.ad,u:R.ulke.map(x=>ad(x.i)).join(VR)}))}">${Object.keys(HZ.u).map(c=>`<path d="${HZ.u[c]}" class="${c===ak?"ak":""}"/>`).join("")}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${feri().map(f=>`<path d="${yl(f.yol)}" stroke="#0b5cad" stroke-width="3" stroke-dasharray="2 7"/>`).join("")}${R.ulke.map((x,j)=>`<path d="${yl(x.yol)}" stroke="${j<=i?"#e0773a":"#0b5cad"}" stroke-width="${j===i?6:3.5}"/>`).join("")}</g>${R.sinir.map((p,j)=>da(p,sch(R.ulke[j].i)&&sch(R.ulke[j+1].i)?3.5:5,sch(R.ulke[j].i)&&sch(R.ulke[j+1].i)?"#55565e":"#b3261e")).join("")}${da(ilk,6,"#0b5cad")}${da(sn,6,"#0b5cad")}${yer&&yer.p?da(yer.p,7,"#0b7550"):""}<g class="y-et">${et(ilk,R.a.ad)}${et(sn,R.b.ad)}</g>${SRV?haritaEk(P,W,Hh):""}</svg>`,{an:S.t+(leg?i:"")+hAn()+ark.map(x=>x.u),sinir:leg?R.ulke[i].yol:pts.concat(ark.map(x=>x.p)),sb:R.sinir,yer:yer&&DS.hk?yer.p:null,ki:ark})}
__GRUP__
__UYARI__
__CALISMA__
__HARITA__
/* ---- açık adres ve kapıya kadar yol tarifi: Google Haritalar bağlantısı; adres yalnız kişi bağlantıya dokununca gider ---- */
let de_;try{de_=new Intl.DisplayNames(["en"],{type:"region"})}catch(x){}
const adr=(s,so)=>[so,s.en,s.il,s.u==="KKTC"?"Northern Cyprus":de_?de_.of(s.u):s.u].filter(Boolean).join(", ");
const adrY=(s,so)=>e([so,tamAd(s)].filter(Boolean).join(AV));
const gmap=()=>`<a class="y-btn y-yt" target="_blank" rel="noopener noreferrer" href="${e("https://www.google.com/maps/dir/?api=1&travelmode=driving&origin="+encodeURIComponent(skAdr("a",R.a))+"&destination="+encodeURIComponent(skAdr("b",R.b)))}">${e(U.gm)}</a><p class="y-lead y-kuc">${e(U.gm2)}</p>`;
/* ---- feribotlar: hangi iki yer arası, denizde kaç km. İskelenin adı en yakın yerleşimden gelir (liste inince) ---- */
const gemi=()=>feri().filter(f=>!f.tren);
function iskele(p){let m=12,o="";const k=Math.cos(p[1]*Math.PI/180);if(Math.abs(p[1])>90)return o;const l=(A.l||[]).find(q=>Math.hypot((q[0]/100-p[0])*k,q[1]/100-p[1])*111.2<4);if(l)return Array.isArray(l[2])?l[2][DI]:l[2];const bak=(x,y,b,t)=>{const h=Math.hypot((x-p[0])*k,y-p[1])*111.2;if(h<12&&h-b<m){m=h-b;o=t()}};
 (P||[]).forEach(x=>{if(x.z)bak(x.z[1]/100,x.z[2]/100,x.b*.5,()=>x.z[0])});BL[bNo].sh.forEach(s=>{const q=!s.xy&&A.as&&s.k>=A.s.length?A.as[s.k-A.s.length]:null,z=s.xy?[s.xy[0]*100,s.xy[1]*100]:q?[q[1],q[2]]:[A.d[2*A.s[s.k][1]],A.d[2*A.s[s.k][1]+1]];bak(z[0]/100,z[1]/100,6,()=>s.ad.replace(/ \(.*/,""))});return o}
// kısa yolda 10 km'ye yuvarlamak yanıltır (Napoli–Capri: karada 2 km)
const yuv=k=>nf(k<30?Math.max(1,Math.round(k)):Math.round(k/10)*10);
const denK=k=>k<.95?nf(Math.max(.1,k),1):nf(k<9.95?Math.max(1,Math.round(k)):k<100?Math.round(k):Math.round(k/10)*10);
function ferIc(){const l=gemi();if(R.fi!==P){R.fi=P;l.forEach(f=>{f.a=iskele(f.yol[0]);f.b=iskele(f.yol[f.yol.length-1])})}
 return`<b>${e(U.s_fer)}</b><ul class="y-fer">${l.map(f=>`<li>${e(f.a&&f.b&&f.a!==f.b?d(U.f_km,{a:f.a,b:f.b,k:denK(f.km)}):d(U.f_km0,{k:denK(f.km)}))}${f.bel?`. <strong>${e(U.f_bel)}</strong>`:""}${f.mev?`. <strong>${e(U.f_mev+(+S.tarih.slice(5,7)<6||+S.tarih.slice(5,7)>9?" "+U.f_mevd:""))}</strong>`:""}${f.sz?`. <strong>${e(d(f.sz[1]?U.f_sz:U.f_sz0,{a:gun(f.sz[0]),b:gun(f.sz[1]||f.sz[0])})+(sezonDisi(f.sz,S.tarih)?" "+U.f_mevd:""))}</strong>`:""}${f.bk&&S.tarih>=f.bk[0]&&S.tarih<=f.bk[1]?`. <strong>${e(d(U.f_bk,{t:gun(f.bk[0])}))}</strong>`:""}</li>`).join("")}</ul>${l.length>1?`<p>${e(d(U.f_cok,{n:nf(l.length)}))}</p>`:""}<p>${e(U.f_not)}${l.some(f=>f.from===f.to&&f.ek)?" "+e(U.f_ada):""}</p>`}
const ferK=()=>{if(!gemi().length)return"";if(!P)yerYukle();return`<div class="y-box" id="y-fer">${ferIc()}</div>`};
yerBekle.push(()=>{const n=$("y-fer");if(n&&R&&gemi().length)n.innerHTML=ferIc()});
// kışın kapanan dağ geçitleri: dolaşılanlar, yolda kalanlar, kaynakları
function gecK(){const g=R.gec||[],o=R.dol||[],na=bNo===1,say=p=>(A.gu||[]).indexOf(A.gp.indexOf(p))>=0,ay=m=>new Intl.DateTimeFormat(LG,{month:"long",timeZone:"UTC"}).format(new Date(Date.UTC(2026,m-1,15))),sat=(p,t)=>say(p)?`<li>${e(d(U.kk_uy,{g:p[0]}))} <a href="${e(A.gk[p[8]][1])}" target="_blank" rel="noopener">${e(U.kk_say)}</a></li>`:`<li>${e(d(t,{g:p[0],y:p[4]}))}${p[6]&&p[1]<3?" "+e(d(U.gc_ay,{a:ay(p[2]),b:ay(p[5])})):""}${p[8]<0?" "+e(U.gc_kay0):""}</li>`;if(!g.length&&!o.length)return"";
 const l=o.map(i=>[A.gp[i],2,1]).concat(g.map(z=>[A.gp[z[0]],z[1]]).sort((a,b)=>b[1]-a[1]));
 return`<div class="y-box${g.length?" w":""}" id="y-gec"><b>${e(na?U.kk_bas:U.gc_bas)}</b><ul class="y-fer">${l.map(([p,n,k])=>sat(p,p[1]===3?(k?U.gc_dol3:U.gc_uz):k?U.gc_dol:p[1]===2?(na?U.kk_kab:U.gc_kab):n===2?U.gc_kal:U.gc_bel)).join("")}</ul><p>${e(na?U.kk_not:U.gc_not)}</p>${l.some(z=>z[0][8]>=0&&!say(z[0]))?kaynaklar(l.filter(z=>z[0][8]>=0&&!say(z[0])).map(z=>A.gk[z[0][8]].concat(A.gt))):""}</div>`}
/* ---- ekranlar ---- */
// satır: solda ad, sağda kısa değer; uzun açıklama satıra dokununca açılır
const sr=(b,v,a)=>a?`<details class="y-sr"><summary><span>${b}</span><b>${v||""}</b></summary><div>${a}</div></details>`:`<div class="y-sr"><span>${b}</span><b>${v}</b></div>`;
const IK={h:'<path d="M9 4h6v3H9zM7 5.5H5V21h14V5.5h-2M8.5 13l2.2 2.2L15.5 11"/>',y:'<path d="M8 3 4 21M16 3l4 18M12 4v3M12 10.500v3M12 17v3"/>',r:'<path d="M12 21s-7-6-7-11.500a7 7 0 0 1 14 0C19 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',m:'<path d="M17 7.500A6.500 6.500 0 1 0 17 16.500M4 10.500h9M4 13.500h8"/>',g:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.300.8 3.500 2.700 3.500 5.500"/>'};
const git1=(t,b,a,w)=>`<button type="button" data-t="${t}"${w?' class="w"':""}><i aria-hidden="true"><svg viewBox="0 0 24 24">${IK[t]}</svg></i><span><b>${e(b)}</b><small>${e(a)}</small></span></button>`;
const mOz=()=>{const m=masraf(),t=topla(m.ob);return t?(m.yok.length?U.m_kis+(L==="zh"||L==="ja"?"：":": "):"")+(m.yok.length?t.t:bh(t.t)):U.m_hic};
/* ---- rota seçenekleri: yola çıkmadan önce en hızlı, en kısa, başka yol ve yol üstündeki sınır kapıları; km ve trafiksiz süre kendi yol ağımızdan, cihazda ---- */
let SEC=null;
const secKim=()=>[S.a,S.b,S.kac,S.tarih].join("|"),secKapilar=()=>(V.kapi||[]).map(k=>({u:k.u,x:k.x,y:k.y,ad:k.ad})).concat(typeof KPI==="undefined"?[]:Object.keys(KPI).map(k=>({u:[KPI[k][0],KPI[k][1]],x:KPI[k][2],y:KPI[k][3],ad:KPI[k][4]}))).filter((k,i,l)=>l.findIndex(q=>Math.abs(q.x-k.x)<.06&&Math.abs(q.y-k.y)<.06)===i);
const secUz=(p,k)=>Math.hypot((p[0]-k.x)*Math.cos(k.y*Math.PI/180),p[1]-k.y)*111.2;
function secHesap(){const a=sBul(S.a),b=sBul(S.b);if(!a||!b)return[];A.gun=S.tarih;const hizli=secYol(a,b,"");if(!hizli)return[];
 const kp=secKapilar(),gecilen=y=>y.sinir.map((p,i)=>{let en=null,m=8;kp.forEach(k=>{if(k.u.indexOf(y.ulke[i].i)<0||!y.ulke[i+1]||k.u.indexOf(y.ulke[i+1].i)<0)return;const z=secUz(p,k);if(z<m){m=z;en=k}});return en&&{ad:en.ad,p:p}}).filter(Boolean);
 const aday=[["",hizli]];
 // ilk kapılı sınır: o ülkeden çıkılan her kapı ayrı seçenek
 for(let i=0;i<hizli.sinir.length;i++){const c=hizli.ulke[i].i,l=kp.filter(k=>k.u.indexOf(c)>=0);if(l.length<2)continue;
  l.sort((x,y)=>secUz(hizli.sinir[i],x)-secUz(hizli.sinir[i],y)).slice(0,6).forEach(k=>{const v="k:"+c+","+k.x+","+k.y,y=secYol(a,b,v,true);if(y)aday.push([v,y])});break}
 ["kisa","alt"].forEach(v=>aday.push([v,secYol(a,b,v)]));
 const o=[];aday.forEach(([v,y])=>{if(!y||y.km>hizli.km*2.2+60)return;const g=gecilen(y),es=o.find(q=>Math.abs(q.km-y.km)<=Math.max(2,q.km*.015)&&q.kapi.join()===g.map(k=>k.ad).join());if(es)return;
  // "başka yol" ancak gerçekten başka bir yolsa, "en kısa" ancak daha kısaysa
  if(v==="kisa"&&y.km>hizli.km*.98||v==="alt"&&y.km>hizli.km*1.6)return;o.push({v:v,km:y.km,dk:yolSaat(A,y),kapi:g.map(k=>k.ad),y:secNokta(y,g,v)})});
 return o}
// TomTom'a süre sorarken yalnız kalkış, varış ve seçeneği ayıran birkaç nokta gider: kapılı sınırdan geçilen yerler, kapı yoksa (en hızlı dışındaki seçeneklerde) yolun ortası. [enlem, boylam]
const secNokta=(y,g,v)=>{const p=[];y.ulke.forEach(x=>x.yol.forEach(q=>p.push(q)));const a=g.length?g.slice(0,3).map(k=>k.p):v?[p[Math.floor(p.length/2)]]:[];return[p[0]].concat(a,[p[p.length-1]]).map(q=>[+q[1].toFixed(5),+q[0].toFixed(5)])};
/* yola çıkmadan önce şu anki trafikle süre: yalnız ziyaretçi açarsa sorulur; sonuç saklanmaz. Yanıt bizim yolumuzdan %15'ten fazla farklı uzunluktaysa başka bir yolun süresidir, gösterilmez */
const sureIzin=()=>{try{return localStorage.getItem("vt-yol-sure")==="1"}catch(x){return false}};
async function sureSor(){const s=SEC;if(!SURE||!s||!s.istendi||s.sor||!sureIzin()||s.l.length<1)return;s.sor=1;for(const q of s.l){if(SEC!==s||!sureIzin())break;if(q.t||q.yok)continue;
  const c=new AbortController(),z=setTimeout(()=>c.abort(),15000);try{const r=await fetch(SRV+"/v1/sure",{method:"POST",headers:{"content-type":"text/plain"},body:JSON.stringify({o:q.y[0],v:q.y[q.y.length-1],a:q.y.slice(1,-1)}),signal:c.signal,credentials:"omit",referrerPolicy:"no-referrer"});if(!r.ok)throw 0;const j=await r.json();if(!(j.sn>0)||Math.abs(j.km-q.km)>q.km*.15)throw 0;q.t={sn:j.sn,gec:j.gec}}catch(x){q.yok=1}clearTimeout(z);if(SEC===s&&yd.open&&!acil&&S.t==="o")secYaz()}
 s.sor=0;if(SEC===s&&yd.open&&!acil&&S.t==="o")secYaz()}
// yalnız seçenek kutusu yenilenir: sayfanın geri kalanı ve harita yerinde kalır
function secYaz(){const n=yd.querySelector(".y-secim");if(!n)return;const f=n.contains(document.activeElement)&&document.activeElement.dataset,k=f&&(f.sec!==undefined?`[data-sec="${f.sec}"]`:f.a?`[data-a="${f.a}"]`:"");n.outerHTML=secKutu();if(k){const e_=yd.querySelector(".y-secim "+k);if(e_)e_.focus({preventScroll:true})}}
const secTrf=q=>q.t?`<em>${e(d(U.sr_sure,{t:secSure(Math.round(q.t.sn/60))}))}${q.t.gec>=60?" · "+e(d(U.sr_gec,{d:secSure(Math.round(q.t.gec/60))})):""}</em>`:"";
function secTrfKutu(){if(!SURE||!SEC.l.length)return"";if(!sureIzin()||!SEC.istendi)return`<div class="y-sure"><p class="y-kuc">${e(U.sr_ac)}</p><details><summary>${e(U.s_kos)}</summary><ul>${U.kosul.map(m=>`<li>${e(m)}</li>`).join("")}</ul><p><a href="/${L}/gizlilik/">${e(U.s_giz)}</a></p></details><button type="button" class="y-btn" data-a="sure">${e(U.sr_btn)}</button></div>`;
 return`<p class="y-kuc" role="status">${SEC.l.every(q=>q.yok)?e(U.sr_yok):SEC.l.some(q=>!q.t&&!q.yok)?e(U.sr_bek):""}</p><p class="y-kuc" dir="ltr">${TTKR}</p><button type="button" class="y-btn" data-a="sure-kap">${e(U.sr_kap)}</button>`}
const secSure=m=>m<60?birim(m,"minute"):birim(Math.floor(m/60),"hour")+(m%60?" "+birim(m%60,"minute"):"");
function secKutu(){const acik=SEC&&SEC.k===secKim(),sv=S.sec&&S.sec.b===S.b?S.sec.v:"";
 if(!acik){secIste();return`<div class="y-secim"><div class="y-secs"><p role="status">${e(U.rs_hesap)}</p></div></div>`}
 const su=sBul(S.a).u,ad_=q=>q.v===""?U.rs_hizli:q.v==="kisa"?U.rs_kisa:q.v==="alt"?U.rs_alt:"";
 const acB=SEC.istendi||SEC.bilgi;
 // tek sıra, yana kayan seçenekler: sayfanın altındaki bölümler ilk ekranda kalsın (29.12.2026)
 return`<div class="y-secim"><div class="y-secs" role="group" aria-label="${e(U.rs_bas)}">${SURE&&SEC.l.length?`<button type="button" class="y-sbil" data-a="bilgi" aria-expanded="${!!acB}">${e(U.sr_btn)} ${acB?"▴":"▾"}</button>`:""}${SEC.l.length<2?`<p>${e(U.rs_yok)}</p>`:""}${SEC.l.map(q=>`<button type="button" data-sec="${e(q.v)}" aria-pressed="${q.v===sv}"><span><b>${e([ad_(q),q.kapi.join(", ")].filter(Boolean).join(VR))}</b><small>${e(suKm(q.km,su)+(q.t?"":VR+d(U.rs_sure,{t:secSure(q.dk)})))}</small>${secTrf(q)}</span></button>`).join("")}</div>${acB?secTrfKutu()+`<p class="y-kuc">${e(U.rs_not)}</p>`:""}<p class="y-kuc" id="y-secm" role="status"></p></div>`}
// seçenekler yol çizilince kendiliğinden hesaplanır (29.12.2026: düğmenin arkasında görülmüyordu); TomTom’a yalnız "Trafikli süreyi göster" ile sorulur
let secBek="";
function secIste(){const k=secKim();if(secBek===k)return;secBek=k;setTimeout(()=>{secBek="";if(secKim()!==k||!R)return;if(SU){setTimeout(secIste,3000);return}/* sürerken hesaplanmaz: telefonu bir iki saniye tutar */let l=[];try{l=secHesap()}catch(x){}SEC={k:k,l:l};secYaz()},400)}
const E={
o(){const q=liste().l,n=q.filter(okMi).length,v=R.ulke.slice(1,-1).map(x=>x.i).filter((c,i,a)=>a.indexOf(c)===i&&c!==R.a.u&&c!==R.b.u);
 const ic=R.a.u===R.b.u?v.map(c=>{const z=vize(c);return`<div class="y-box${z&&z[0]==="w"?" w":""} y-ic"><b>${e(d(U.ic_bas,{u:ad(c)}))}</b>${z&&z[0]==="w"?`<p><strong>${e(z[1])}</strong></p>`:""}<p>${e(d(U.ic_2,{u:ad(c)}))}</p>${S.kac.indexOf(c)<0?`<button type="button" class="y-btn" data-kac="${c}" aria-pressed="false">${e(d(U.ic_btn,{u:ad(c)}))}</button>`:""}</div>`}).join(""):"";
 return harita(S.i)+`<div class="y-p">${secKutu()}${ic}<p class="y-oz">${e(d(U.ozet,{k:yuv(R.km*olcek()),n:nf(R.ulke.length)}))}${feri().some(f=>f.tren)?" "+e(U.tunv):""}${gemi().length?" "+e(U.ferv):""}</p>${gecK()}${ferK()}
 <div class="y-seritler">${R.ulke.map((x,i)=>`<button type="button" data-i="${i}">${bay(x.i,"y-mb")}${e(ad(x.i))}</button>`).join("")}</div>
 <div id="y-clo">${clOzet()}</div>${TRF&&(!bNo||NAS)?trKutu():""}
 <nav id="y-tb">${SRV?git1("g",U.g_bas,gSat(),gBekle()):""}${git1("h",U.t_h,S.pas?d(U.hz,{n:nf(n),m:nf(q.length)}):U.passec)}${git1("y",U.o_y,U.o_y2)}${git1("r",U.t_r,DTUR.map(k=>U["r_"+k]).join(VR))}${git1("m",U.t_m,mOz())}</nav>
 <button type="button" class="y-btn go su-ac" data-su="ac">${e(U.su_basla)}</button><p class="y-lead y-kuc">${e(U.su_alt)}</p>
 <dl class="y-adr"><dt>${e(U.nrd)}</dt><dd>${skAdrY("a",R.a)}</dd>${skNot("a",R.a)}<dt>${e(U.nry)}</dt><dd>${skAdrY("b",R.b)}</dd>${skNot("b",R.b)}</dl>${skKredi()}${gmap()}
 ${v.length||S.kac.length?`<details${S.kac.length?" open":""}><summary>${e(U.kac)}</summary><div class="y-cip">${S.kac.map(c=>`<button type="button" data-kac="${c}" aria-pressed="true">${e(ad(c))} ×</button>`).join("")}${v.map(c=>`<button type="button" data-kac="${c}" aria-pressed="false">${e(ad(c))}</button>`).join("")}</div><p class="y-lead" id="y-kacm" role="status"></p></details>`:""}
 <div class="y-box ${hazir===2?"ok":""}" id="y-net">${netKutu()}</div></div>`},
h(){const q=liste(),n=q.l.filter(okMi).length,duz=t=>t.replace(/<details><summary>.*?<\/summary>/g,'<div class="y-ulk">').replace(/<\/details>/g,"</div>");
 return`<div class="y-p"><h2>${e(U.h_bas)}</h2>
 <h3>${S.pas?e(d(U.hz,{n:nf(n),m:nf(q.l.length)})):e(U.yan)}</h3>${S.pas?"":`<p class="y-lead">${e(U.passec)}</p>`}
 ${q.l.map(x=>`<div class="y-c ${x[1]==="w"?"w":""}"><input type="checkbox" id="ok-${x[0]}" aria-label="${e(x[2])}" data-ok="${x[0]}" data-oz="${oz(x)}" ${okMi(x)?"checked":""}>${x[3]?`<details${x[1]==="w"?" open":""}><summary><b>${e(x[2])}</b></summary><div class="em">${duz(x[3])}</div></details>`:`<div><label for="ok-${x[0]}"><b>${e(x[2])}</b></label></div>`}</div>`).join("")}
 <button type="button" class="y-btn go" data-t="y">${e(U.cik)}</button>${kaynaklar(q.k.concat([V.kv]))}</div>`},
y(){const i=S.i,x=R.ulke[i],c=x.i,q=u(c),h=q.hz,m=moto(),z=h&&(m?h.m:h.a),v=vin(i),bn=(a,b)=>a?`<div><i${(a+"").length>3?' class="uz"':""}>${a}</i>${e(b)}</div>`:"";
 const yk0=`<span class="y-yok">${e(U.yok)}</span>`,al=q.vin?` <a href="${e(q.vin.al)}" target="_blank" rel="noopener">${e(U.resmi)}</a>`:"",mx=m&&q.vin&&q.vin.mx,
  ik=q.ik||{},ikY=k=>k.map(yokBag).join("<br>"),
  uc=ik.uc?["",ikY([ik.uc])]:mx?[e(U.y_vinm),q.uc&&q.uc.m?e(q.uc.m):""]:q.vin?[e(v?d(U.y_vin,{g:nf(v.g),p:para(v.f,v.b)}):U.y_vin0),(q.vin.n?e(q.vin.n):"")+al+(q.uc&&q.uc.t?`<p>${e(q.uc.t)}</p>`:"")]:q.uc?[e({yok:U.y_ucyok,gise:U.y_gis,karma:U.y_gis,vinyet:U.y_vin0}[q.uc.tip]||""),e(m&&q.uc.m?q.uc.m:q.uc.t)]:[`<span class="y-yok">${e(U.ey_yok)}</span>`,""];
 const kp=i?R.kapi[i-1]:null,kpu=kp?kapUc(i).map(k=>{const n=m?k.m:k.a;return sr(e(U.y_gec),n!=null?e(n?para(n,k.b):U.y_ucyok):yk0,e(k.t||k.ad))}).join(""):"";
 const mz=q.mz&&(m?q.mz.m:q.mz.a),tz=(q.tz||[]).filter(t=>gec(t)&&(!/^moto/.test(t.i)||m)&&!(t.i==="odenmemis-ceza"&&S.pas===c)),gl=gecisler(i).l.filter(gec);
 const gcs=[0,1].map(se=>{const l=gl.filter(k=>!k.se===!se),tut=k=>m?k.m:k.a,yz=k=>tut(k)==null?yk0:e(tut(k)?para(tut(k),k.b):U.y_ucyok);if(!l.length)return"";const top=l.length>1&&!se&&l.every(k=>tut(k)!=null&&k.b===l[0].b)?e(para(l.reduce((t,k)=>t+tut(k),0),l[0].b)):l.length===1?yz(l[0]):"";return sr(e(se?U.y_gecS:U.y_gec),top,l.length===1?e(l[0].ad):l.map(k=>`<p>${e(k.ad)}: ${yz(k)}</p>`).join(""))}).join("");
 return`<div class="y-p"><div class="y-adim">${R.ulke.map((k,j)=>`<button type="button" data-i="${j}" ${j===i?'aria-current="step"':""} aria-label="${e(ad(k.i))}">${bay(k.i,"y-by")}${k.i}</button>`).join("")}</div>
 ${kNot()}<h2>${e(i?d(U.y_yeni,{u:ad(c)}):ad(c))}</h2>
 ${z?`<div class="y-hiz">${bn(z[0],U.hs)}${bn(z[1],U.hd)}${bn(z[2],U.he)}${z[3]||h.tav?`<div class="${z[3]?"":"tav"}"><i>${z[3]||h.tav}</i>${e(z[3]?U.ho:U.hot)}</div>`:""}</div><p class="y-lead y-ort">${e(h.mil?U.mph:U.kmh)}</p>`:!m&&eyaletler(x).length?`<div class="y-box" id="y-eyhiz"><b>${e(U.eyh_bas)}</b>${eyaletler(x).map(k=>{const q=EYM[k]||{};return`<p><strong>${e(EYS[k].ad)}:</strong> ${q.hiz?`<span${q.hiz[2]?` lang="en" dir="ltr"`:""}>${e(q.hiz[0])}</span>`:yokBag((q.y||{}).hiz||q._)}</p>`}).join("")}<p>${e(U.tabela)}</p></div>`:`<div class="y-box"><b>${e(m?U.hyokm:U.hyok)}</b><p>${e(U.tabela)}</p>${!z&&h&&h.n?`<p>${e(h.n)}</p>`:""}</div>`}
 <div class="y-srl">${z&&h.n?sr(e(U.y_hizn),"",e(h.n)):""}${sr(e(U.y_uc),uc[0],uc[1])}${kpu}${gcs}${(q.ac||[]).length>1?sr(e(U.acil),"",q.ac.map(a=>`<p><a href="tel:${e(a[0])}" dir="ltr">${e(a[0])}</a> ${e(a[1])}</p>`).join("")).replace('class="y-sr"','class="y-sr" open'):sr(e(U.acil),(q.ac||[]).map(a=>`<a href="tel:${e(a[0])}">${e(a[0])}</a>`).join(VR)||yk0)}${sr(e(U.y_para),e(paraAd(q.pr)))}${yk(c)?sr(e(U.y_yak),e((S.yak?U.diz:U.ben)+" "+para3(yk(c))),e(d(yk(c).v?U.y_yakv:U.y_yakt,{t:gun(yk(c).t)}))+(ATL&&c==="PT"?`<p>${e(U.at_yak)}</p>`:"")):sr(e(U.y_yak),yk0)}${mz?mz.length||mzt(q.mz)?sr(e(U.y_bag),mz.length?"":e(U.y_bag0),(mz.length?`<p><b>${e(bh(mz.map(k=>U.mzl[k]||k).join(VR)))}</b></p>`:"")+(mzt(q.mz)?`<p>${e(mzt(q.mz))}</p>`:"")):sr(e(U.y_bag),e(U.y_bag0)):sr(e(U.y_bag),yk0)}${q.al?sr(e(U.y_alk),q.al.g!=null?e(alk(q.al)):"",q.al.t?e(q.al.t):""):ik.al?sr(e(U.y_alk),"",ikY([ik.al])):""}${q.ks?sr(e(U.y_kis),"",e(q.ks.t)):ik.ks?sr(e(U.y_kis),"",ikY([ik.ks])):""}${ik.yy?sr(e(U.y_yard),"",ikY([ik.yy])):""}${ik.tz?sr(e(U.ey_diger),"",ikY(ik.tz)):""}${q.yy?sr(e(U.y_yard),"",q.yy.map(y=>`<p><a href="tel:${e(y[0].replace(/\s/g,""))}" dir="ltr">${e(y[0])}</a> ${e(y[1])}</p>`).join("")):""}${tz.length?sr(e(U.y_ceza),nf(tz.length),tz.map(t=>`<div class="y-t"><b class="ic">${t.s?e(t.s)+": ":""}${e(t.t)}</b>${t.c?`<em class="cz">${e(d(U.ceza,{c:t.c}))}</em>`:""}${t.al?`<em><a href="${e(t.al)}" target="_blank" rel="noopener">${e(U.resmi)}</a></em>`:""}</div>`).join("")):""}</div>
 ${eyKutu(x)}
 <div class="y-hy">${harita(i,1)}</div>${UYR?uyKutu():""}
 <div id="y-cl">${clIc(i)}</div>
 ${q.bo?`<div class="y-box w"><b>${e(U.y_bolge)}</b><p>${e(q.bo.t)}</p></div>`:""}
 ${i<R.ulke.length-1?sinir(i):`<div class="y-box ok"><b>${e(U.y_son)}</b><p>${e(d(U.y_son2,{b:R.b.ad,k:nf(Math.round(uk(i)/5)*5)}))}</p>${S.bs?`<p>${skAdrY("b",R.b)}</p>`:""}</div>`}
 <button type="button" class="y-btn" data-a="nere">${e(U.y_konum)}</button><p class="y-lead y-kuc" id="y-nere" role="status">${e(U.gps)}</p>
 ${kaynaklar([h&&h.k,q.vin&&(m&&q.vin.mk||q.vin.k),q.uc&&q.uc.k,q.ak,q.mzk,q.al&&q.al.k,q.ks&&q.ks.k,q.bo&&q.bo.k,yk(c)?yk(c).k:null].concat(tz.map(t=>t.k),gl.map(k=>k.k),kp?[kp.k].concat((kp.uc||[]).map(k=>k.k)):[]),`<li>${e(U.nek)}</li>`)}</div>`},
m(){HT={};const f=tekU(),g=f.filter(ye).sort((a,b)=>ye(a)-ye(b)),ot=f.filter(c=>yo(c)&&!ye(c)),n=f.filter(c=>!yk(c)),hk=`<small class="y-ht" role="alert"></small>`,fz=c=>{const y=yo(c);return e(para3(y))+(y.b==="EUR"||!ye(c)?"":`<small>${e(d(U.m_yakl,{p:lt3(ye(c),"EUR")}))}</small>`)};
 const z=mh();return`<div class="y-p"><h2>${e(U.m_bas)}</h2><div id="y-mh" aria-live="polite">${z[0]}</div>
 <span class="y-f" id="y-yl">${e(U.y_yak)}</span><div class="y-seg" role="group" aria-labelledby="y-yl">${[U.ben,U.diz].map((x,k)=>`<button type="button" data-yak="${k}" aria-pressed="${S.yak===k}">${e(x)}</button>`).join("")}</div>
 <div class="y-iki"><label class="y-f">${e(mill()?U.m_mpg:U.m_tuk)}<input type="text" id="y-tuk" inputmode="decimal" autocomplete="off" value="${nf(mill()?mpg(tuk()):tuk(),1)}">${hk}</label><label class="y-f">${e(mill()?U.m_mi:U.m_km)}<input type="text" id="y-km" inputmode="numeric" autocomplete="off" value="${nf(Math.round(R.km*olcek()/(mill()?MILKM:1)))}">${hk}</label></div><p class="y-lead y-kuc">${e(U.m_km2)}</p>
 ${n.length?n.map(c=>`<label class="y-f">${e(d(mill()?U.m_fyG:U.m_fy,{u:ad(c),b:paraAd(pb(c))}))}<input type="text" data-fy="${c}" inputmode="decimal" autocomplete="off" placeholder="${e(U.m_fyp)}" value="${kf(c)?nf(kf(c)*(mill()?GAL:1),2):""}">${hk}</label>`).join(""):""}
 <div id="y-mk">${z[1]}</div>
 ${g.length>1?`<h3>${e(U.d_bas)}</h3><div class="y-ust">${g.map((c,k)=>`<div class="y-yk">${bay(c,"y-by")}<span>${e(ad(c))}</span><b class="${k?"":"u"}">${fz(c)}</b></div>`).join("")}${ot.map(c=>`<div class="y-yk">${bay(c,"y-by")}<span>${e(ad(c))}</span><b>${fz(c)}</b></div>`).join("")}${n.filter(c=>!yo(c)).map(c=>`<div class="y-yk">${bay(c,"y-by")}<span>${e(ad(c))}</span><span class="y-yok">${e(U.yok)}</span></div>`).join("")}</div>`:""}
 <details><summary>${e(U.m_nasil)}</summary><ul><li>${e(U.m_n1)}</li><li>${e(d(bNo?U.m_n2n:U.m_n2,{t:gun(bNo&&f.map(c=>yk(c)&&yk(c).t).filter(Boolean).sort()[0]||Y.tarih)}))}</li>${vinyetler().length?`<li>${e(U.m_n3)}</li>`:""}<li>${e(U.m_n4)}</li></ul></details>${kaynaklar(f.map(c=>yk(c)&&yk(c).k).concat(vinyetler().map(i=>u(R.ulke[i].i).vin).map(v=>moto()&&v.mk||v.k),R.ulke.map((x,i)=>gecisler(i).l.map(q=>q.k)).flat(),R.kapi.map((x,i)=>x?kapUc(i+1).map(q=>q.k):[]).flat(),Y.kur?[[kAd(Y.kur.kaynak.ad),Y.kur.kaynak.url,Y.kur.tarih]]:[]),`<li>${e(U.nek)}</li>`)}</div>`},
g(){return gEkran()},
a(){const c=R.ulke[S.i].i,a=u(c).ac||[];return`<div class="y-p"><h2>${e(d(U.a_bas,{u:ad(c)}))}</h2>${a.map((n,k)=>k?`<div class="y-t"><a class="n" href="tel:${e(n[0])}">${e(n[0])}</a>${e(n[1])}</div>`:`<a class="y-no" href="tel:${e(n[0])}">${e(n[0])}</a><p>${e(n[1])}</p>`).join("")||`<p class="y-yok">${e(U.yok)}</p>`}
 ${(C.u[c]||[]).length?`<h3>${e(U.a_soz)}</h3>${C.u[c].map(k=>`<p class="y-soz" lang="${k}" dir="ltr">${e(C.d[k])}</p>`).join("")}<p class="y-lead">${e(U.a_soz2)}</p>`:""}
 <h3>${e(U.a_ner)}</h3><div id="y-yer" aria-live="polite">${yer&&yer.t?`<p class="y-soz" dir="ltr">${yer.t}</p>`:yerHata?`<p>${e(yerHata)}</p>`:""}</div><button type="button" class="y-btn" data-a="yer">${e(U.a_koor)}</button><p class="y-lead y-kuc">${e(U.gps)}</p>
 ${u(c).yy?`<h3>${e(U.y_yard)}</h3>${u(c).yy.map(y=>`<div class="y-t"><a class="n" dir="ltr" href="tel:${e(y[0].replace(/\s/g,""))}">${e(y[0])}</a>${e(y[1])}</div>`).join("")}`:""}
 <button type="button" class="y-btn sil" data-r="kal">${e(U.r_kal)}</button><button type="button" class="y-btn" data-a="kapa">${e(U.kapat)}</button><p class="y-lead y-kuc">${e(U.a_yan)}</p>${kaynaklar([u(c).ak])}</div>`}};
const alk=a=>{const n=m=>a.b==="g/l"?d(U.gl,{n:nf(m,Math.abs(m*10-Math.round(m*10))>.01?2:1)}):nf(m,1)+" "+a.b,g=moto()&&a.m!=null?a.m:a.g;return(g===0?U.alk0:n(g))+(a.y!=null&&a.y!==g?", "+d(U.alky,{n:a.y===0?U.alk0:n(a.y)}):"")};
const paraAd=k=>{if(!k)return"";let n=k;try{n=dp?dp.of(k):k}catch(x){}return n+" ("+k+")"};
const para3=y=>mill()?lt3(y.f*GAL,y.b)+"/gal":lt3(y.f,y.b)+"/L";
function sinir(i){const a=R.ulke[i].i,b=R.ulke[i+1].i,ic=sch(a)&&sch(b),k=R.kapi[i],f=feri().find(x=>x.from===a&&x.to===b)||feri().find(x=>x.from===a&&x.to!==a);let g="";
 if(k)g+=sr(e(k.ad),"",k.t?e(k.t):"");
 if(f)g+=`<div class="y-t"><b>${e(f.tren?U.s_tun:U.s_fer)}</b><em>${e(U.s_fer2)}</em></div>`;
 if(ic)g+=sr(e(U.s_ic),"",e(U.s_ic2));
 else{g+=S.pas?kt(vize(b)):`<div class="y-box w"><b>${e(U.s_pas)}</b><p>${e(U.s_pas2)}</p></div>`;g+=sr(e(U.s_el),"",e(bNo?U.s_el2n:U.s_el2)+(S.otur?" "+e(U.s_el3):""));
  const z=S.pas&&vz(S.pas,"DE")||{};if(sch(b)&&S.pas&&!sch(S.pas)&&!S.otur&&z.d!=="s")g+=sr(e(U.s_ees),"",e(U.s_ees2))}
 const bk=SRV&&!ic?bekleme(i):"",sirada=bk&&G.sira&&G.sira.y===b&&bk.indexOf('data-g="gec"')>0;return`<h3>${e(d(U.s_bas,{u:ad(b)}))}</h3>${TRF&&(!bNo||NAS)?trKapiK(i):""}${bk}${g}<div class="y-t"><b>${e(U.d_kisa)}</b><em>${e(depo(a,b))}</em></div>${sirada?"":`<button type="button" class="y-btn go" data-i="${i+1}">${e(d(U.s_gec,{u:ad(b)}))}</button>`}`}
__DURAK__
__TRAFIK__
__SURUS__
// kayıtlı yol internetsiz açılınca ağ baştan kurulur: o yolun durak dosyaları aynı biçimde kurulan ağdan bulunur (bu ekrandaki ağda önceki aramaların bölgeleri ve sokak da vardır)
function netYol(){const kd=karoDosya(),ag=DOSYA[0],ek=[bNo?"":DOSYA[4],DOSYA[5]];return Promise.all([ag].concat(ek,kd).map(x=>x?dkAl(x).catch(()=>null):null)).then(q=>{const g=q[0];if(!g||!g.kr||g.kr.g!==A.kr.g)return[];const es=A,B=BL[bNo],n0=g.e.length;try{A=B.A=gecitEkle(agHazir(adaEkle(g,q[1])),q[2]);A.n0=n0;A.gun=S.tarih;krKat(A,kd.map((x,i)=>[x,q[i+3]]).filter(z=>z[1]));A.kn="k"+Date.now();B.A=A;const a=sBul(S.a),b=sBul(S.b),y=a&&b&&yolKis(A,a.n,b.n,S.kac);return y&&y.ulke.length?durakDosya(y):[]}finally{A=B.A=es}}).catch(()=>[])}
/* ---- internetsiz kayıt: sayfa, betikleri, yazı tipleri ve veriler ayrı bir önbellekte (sw.js "vt-yol" adını silmez) ---- */
const netKutu=()=>hazir===2?`<b>${e(U.n_ok)}</b><p>${e(U.n_ok2)}</p><details><summary>${e(U.n_iph)}</summary><p>${e(U.n_iph2)}</p></details>`:hazir===1?`<b>${e(U.n_bek)}</b>`:`<b>${e(U.n_yok)}</b><p>${e(U.n_yok2)}</p><button type="button" class="y-btn" data-a="kaydet">${e(U.n_btn)}</button>`;
function netYaz(){const n=$("y-net");if(n){n.innerHTML=netKutu();n.className="y-box"+(hazir===2?" ok":"")}}
function kaydet(){if(!("caches"in window)||!("serviceWorker"in navigator)){hazir=0;netYaz();return Promise.resolve()}if(hazir===1)return Promise.resolve();hazir=1;netYaz();
 // bölge dosyaları inmeden liste çıkarılmaz: internetsiz açılışta yol onlarla hesaplanır, durak dosyaları o yolunkiler olmalı
 return Promise.resolve(krSon).then(netYol).then(ny=>{const s={},kim=yolKim(),r=rotaKur()||R,DD=durakDosya(r).concat(karoDosya(),ny),DN=durakYan(DD);[location.pathname].concat(DOSYA,YERD,DD,DN,clDosya(r),Object.keys(V.u).map(c=>"/bayrak/"+c.toLowerCase()+".svg"),r.ulke.some(x=>x.i==="US"||x.i==="CA")?["/veri/yol/eyalet-sinir.json","/veri/yol/e-"+L+".json"]:[]).forEach(x=>s[x]=1);
 document.querySelectorAll("script[src],link[rel=stylesheet],link[rel=icon],link[rel=manifest]").forEach(x=>{const h=x.src||x.href;if(h.indexOf(location.origin)===0)s[h.slice(location.origin.length)]=1});
 try{performance.getEntriesByType("resource").forEach(x=>{if(x.name.indexOf(location.origin+"/")===0&&!/\/(uyarilar\.json|pdf\/|sw\.js)|\.json\.gz$/.test(x.name))s[x.name.slice(location.origin.length)]=1})}catch(x){}
 const zor=[location.pathname].concat(DOSYA,DD);if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>0);
 return navigator.serviceWorker.register("/sw.js",{scope:"/"}).then(()=>navigator.serviceWorker.ready).then(()=>caches.open("vt-yol")).then(k=>Promise.all(Object.keys(s).map(x=>vAl(x,{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return k.put(x,r)}).catch(()=>k.match(x).then(m=>{if(!m&&zor.indexOf(x)>=0)throw 1})))))
  .then(()=>caches.open("vt-yol")).then(k=>k.keys().then(l=>Promise.all(l.map(q=>{const y=new URL(q.url).pathname;return/^\/veri\/yol\/(na\/)?(durak|yan)\//.test(y)&&DD.indexOf(y)<0&&DN.indexOf(y)<0||y.indexOf(CY)===0&&!s[y]?k.delete(q):0}))))
  .then(()=>{if(yolKim()!==kim){hazir=0;return kaydet()}hazir=2;try{localStorage.setItem("vt-yol-net",yerelGun())}catch(x){}netYaz()})}).catch(()=>{hazir=0;netYaz()})}
function netBak(){if(!("caches"in window))return Promise.resolve();return caches.open("vt-yol").then(k=>Promise.all([location.pathname].concat(DOSYA,S.git?durakDosya(rotaKur()).concat(karoDosya()):[]).map(x=>k.match(x)))).then(r=>{hazir=r.every(Boolean)?2:0}).catch(()=>{hazir=0})}
/* ---- çerçeve ---- */
function ciz(){if(!R)return;S.i=Math.min(S.i,R.ulke.length-1);$("y-bas").textContent=R.a.ad+" – "+R.b.ad;$("y-alt").textContent=[S.pas?d(U.pasp,{u:ad(S.pas)}):"",moto()?U.mot:U.oto].filter(Boolean).join(VR);
 $("y-m").innerHTML=E[acil===2?"k":acil?"a":S.t]()+(kayitYok?`<p class="y-p y-lead">${e(U.kyok)}</p>`:"");$("y-acil").hidden=!!acil;
 const g=$("y-geri"),ev=!acil&&S.t==="o";g.dataset.a=ev?"cik":acil?"kapa":"ozet";g.setAttribute("aria-label",ev?U.geri:acil?U.kapat:U.o_geri);g.textContent=ev||acil?"×":"‹";g.classList.toggle("ge",!ev&&!acil);sakla();hKur();const tr=yd.querySelector(".yr-tur"),ts=tr&&tr.querySelector("[aria-pressed=true]");if(ts)tr.scrollLeft+=ts.getBoundingClientRect().left+ts.offsetWidth/2-tr.getBoundingClientRect().left-tr.offsetWidth/2}
function okYenile(){const k=yolKim();if(S.okk!==k){S.ok={};S.okk=k}}
const ust=()=>{$("y-kay").scrollTop=0};
const ozet=()=>{S.t="o";acil=0;kMsj=null;ciz();ust()};
// oto: sayfa açılırken. O anda yalnız listeden daha önce seçilmiş sokak yeniden sorulur; yalnız yazılmış sokak ziyaretçi bir şey yapınca gider
function ac(oto){R=rotaKur();if(!R)return false;if(oto!==1||S.ah||S.bh)skTaze();durakYukle();clYukle();if(S.i>=R.ulke.length)S.i=0;acil=0;okYenile();ciz();if(!yd.open){yd.showModal();if(SRV)setTimeout(()=>grupTur(1),0);if(!acikMi())try{history.pushState({vtYol:1},"")}catch(x){}}ust();devam();return true}
// kayıtlı yol yeniden açılınca sokak bellekte yoktur: ekran merkezden hesapla açılır, adres bulununca bir kez düzeltilir (ülke sırası değişiyorsa ilk ekrana dönmeden dokunulmaz)
function skTaze(){if(!skIzin)return;const k=yolKim();skGeri().then(skAdres).then(c=>{if(!c||!R||yolKim()!==k)return;const y=rotaKur();if(!y||S.i&&y.ulke.map(x=>x.i).join()!==R.ulke.map(x=>x.i).join())return;R=y;if(S.i>=R.ulke.length)S.i=0;durakYukle();clYukle();if(yd.open&&!acil)ciz()})}
const acikMi=()=>!!(history.state&&history.state.vtYol);
// "close" olayı geç gelir: imleç hemen taşınır, o arada kutuya dokunanın imleci sonradan alınmaz
let kpOdak=0;const gitOdak=()=>$("ym-git").focus({preventScroll:true});
function kapat(){if(yd.open){hTam=0;kpOdak=1;yd.close();gitOdak()}}
// geri tuşu ekranı kapatır, yenileyince aynı yerde açılır (adrese # eklenmez: site bilmediği #adresleri yönlendirir)
yd.addEventListener("close",()=>{if(acikMi())history.back();devam();if(!kpOdak)gitOdak();kpOdak=0});
window.addEventListener("popstate",()=>{if(!acikMi()){if(yd.open&&(SU||hTam||acil||S.t!=="o")){history.pushState({vtYol:1},"");if(SU)suKapa();else if(hTam)hKucult();else if(acil){acil=0;ciz();ust()}else ozet()}else kapat()}else if(!yd.open&&A)ac()});
function devam(){const a=sBul(S.a),b=sBul(S.b),k=$("ym-devam");k.hidden=!(a&&b&&S.git);if(a&&b)k.querySelector("button").textContent=d(U.devam,{a:a.ad,b:b.ad})}
function nerede(){const y=$("y-nere");if(!navigator.geolocation){y.textContent=U.kvyok;return}y.textContent=U.ariyor;navigator.geolocation.getCurrentPosition(p=>{const q=[p.coords.longitude,p.coords.latitude],z=ulkeBul(q),su=R.ulke[S.i].i;let c=z.c;if(c&&c!==su&&z.y.indexOf(su)>=0){z.y=z.y.filter(k=>k!==su).concat(c);c=su}else if(c&&!R.ulke.some(k=>k.i===c)){const k=z.y.find(k=>R.ulke.some(x=>x.i===k));if(k){z.y=z.y.filter(x=>x!==k).concat(c);c=k}}const yz=z.y.length?d(U.nersin,{u:ad(c),v:ad(z.y[z.y.length-1])}):"";yer={p:q,t:p.coords.latitude.toFixed(5)+", "+p.coords.longitude.toFixed(5)};const i=R.ulke.findIndex((x,j)=>x.i===c&&j>=S.i),j=i<0?R.ulke.findIndex(x=>x.i===c):i;if(j>=0){S.i=j;ciz();ust();$("y-nere").textContent=yz||d(U.neroku,{u:ad(c)})}else{ciz();$("y-nere").textContent=c?yz||d(U.nerdis,{u:ad(c)}):U.neryok}},()=>{$("y-nere").textContent=U.kvhata},{enableHighAccuracy:true,timeout:15000})}
// konumun ülkesi ve sınıra yakınlığı: {c: ülke, y: 3 km içindeki başka ülkeler}. Sınır çizgisi yaklaşık olduğu için kıyıda ve sınırda en yakın ülkeye bakılır
function ulkeBul(q){const px=q[0]*100,py=q[1]*100,kc=Math.cos(q[1]*Math.PI/180),m={};let ic=null;
 Object.keys(H).forEach(c=>{let en=1e9;H[c].forEach(r=>{let x=r[0],y=r[1],i=false;for(let j=2;j<r.length;j+=2){const a=x+r[j],b=y+r[j+1];if((b>py)!==(y>py)&&px<(x-a)*(py-b)/(y-b)+a)i=!i;const dx=(a-x)*kc,dy=b-y,ux=(px-x)*kc,uy=py-y,t=Math.max(0,Math.min(1,(ux*dx+uy*dy)/(dx*dx+dy*dy||1)));en=Math.min(en,Math.hypot(ux-t*dx,uy-t*dy));x=a;y=b}if(i)ic=ic&&m[ic]<en?ic:c});m[c]=en*1.112});
 const s=Object.keys(m).filter(c=>c!==ic).sort((a,b)=>m[a]-m[b]);if(!ic&&s.length&&m[s[0]]<=15)ic=s.shift();return{c:ic,y:ic?s.filter(c=>m[c]<=3):[]}}
yd.addEventListener("click",x=>{const b=x.target.closest("button");if(!b)return;const q=b.dataset;let t=0;
 if(q.g){gTik(q);return}if(UYR&&q.u){uyTik(q);return}if(q.t){S.t=q.t;acil=0;t=1;kMsj=null;if(SRV&&q.t==="g")grupTur(1)}else if(q.i){kMsj=null;S.i=+q.i;S.t="y";t=1}else if(q.yak){S.yak=+q.yak}
 else if(q.kac){const c=q.kac,o=S.kac.slice();S.kac=o.indexOf(c)>=0?o.filter(k=>k!==c):o.concat(c);const r=rotaKur();if(!r){S.kac=o;$("y-kacm").textContent=d(U.kacyok,{u:ad(c)});return}const es=R.km;R=r;S.i=0;S.km=0;okYenile();durakYukle();clYukle();kaydet();ciz();const y=$("y-kacm");if(y)y.textContent=d(U.kacok,{k:yuv(R.km),n:nf(R.ulke.length),f:new Intl.NumberFormat(LG,{signDisplay:"exceptZero"}).format(Math.round((R.km-es)/10)*10)});return}
 else if(q.a==="sec"){b.disabled=true;b.textContent=U.rs_hesap;setTimeout(()=>{SEC={k:secKim(),l:secHesap()};ciz();sureSor()},30);return}
 else if(q.a==="bilgi"){SEC.bilgi=!(SEC.bilgi||SEC.istendi);if(!SEC.bilgi)SEC.istendi=0;secYaz();return}
 else if(q.a==="sure"||q.a==="sure-kap"){try{if(q.a==="sure")localStorage.setItem("vt-yol-sure","1");else localStorage.removeItem("vt-yol-sure")}catch(z){}SEC.l.forEach(x=>{x.t=null;x.yok=0});SEC.sor=0;SEC.istendi=q.a==="sure";SEC.bilgi=1;secYaz();sureSor();return}
 else if(q.sec!==undefined){const o=S.sec;S.sec={b:S.b,v:q.sec};const r=rotaKur();if(!r){S.sec=o;return}R=r;S.i=0;S.km=0;okYenile();durakYukle();clYukle();kaydet();ciz();const y=yd.querySelector(`[data-sec="${q.sec}"]`);if(y)y.focus({preventScroll:true});return}
 else if(q.a==="acil"){acil=1;t=1}else if(q.a==="kapa"){acil=0;t=1}else if(q.su){suAc(q.su==="ac");return}else if(q.a==="cik"){kapat();return}else if(q.a==="ozet"){const t=S.t;ozet();const k=yd.querySelector(`#y-tb [data-t="${t}"]`);if(k)k.focus({preventScroll:true});return}else if(q.a==="kaydet"){kaydet();return}else if(q.a==="nere"){nerede();return}
 else if(q.a==="yer"){if(!navigator.geolocation){yerHata=U.kvyok;ciz();return}b.textContent=U.ariyor;navigator.geolocation.getCurrentPosition(p=>{yer={p:[p.coords.longitude,p.coords.latitude],t:p.coords.latitude.toFixed(5)+", "+p.coords.longitude.toFixed(5)};yerHata="";if(acil)ciz()},()=>{yerHata=U.kvhata;if(acil)ciz()},{enableHighAccuracy:true,timeout:15000});return}
 else return;ciz();if(t)ust();if(q.yak)yd.querySelector(`[data-yak="${q.yak}"]`).focus({preventScroll:true})});
yd.addEventListener("change",x=>{const t=x.target;if(t.dataset.ok){if(t.checked)S.ok[t.dataset.ok]=t.dataset.oz;else delete S.ok[t.dataset.ok];sakla();const l=liste().l,h=yd.querySelector("h3");if(S.pas&&h)h.textContent=d(U.hz,{n:nf(l.filter(okMi).length),m:nf(l.length)})}});
const say=(v,bin)=>{if(/^\s*[-−–]/.test(v))return NaN;v=String(v).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[^\d.,٫٬'’\s\u00a0\u202f]+/g,"").trim();if(bin&&/^\d{1,3}([.,٬'’\s\u00a0\u202f]\d{3})+$/.test(v))return+v.replace(/\D/g,"");v=v.replace(/[\s\u00a0\u202f]/g,"").replace(/[,٫]/g,".");return/^\d+(\.\d*)?$/.test(v)?parseFloat(v):NaN};
// geçersiz yazılırsa kutuya girmeden önceki sayı korunur
const mpg=x=>235.214583/x;
const alKy=(t,v)=>{const c=t.dataset.fy;const m=mill();if(t.id==="y-tuk"){if(v===undefined)return m?mpg(tuk()):tuk();S[moto()?"tukM":"tuk"]=m?mpg(v):v}else if(t.id==="y-km"){if(v===undefined)return m?S.km/MILKM:S.km;S.km=m?v*MILKM:v}else if(c){if(v===undefined)return m?kf(c)*GAL:kf(c);if(v)S.yf[c+S.yak]=m?v/GAL:v;else delete S.yf[c+S.yak]}};
yd.addEventListener("focusin",x=>{const t=x.target;if(t.tagName==="INPUT"&&t.type==="text"&&t._on===undefined)t._on=alKy(t)});
yd.addEventListener("input",x=>{const t=x.target,c=t.dataset.fy,z=t.value.trim()==="",v=say(t.value,t.id==="y-km");let a,b;const m=mill();if(t.id==="y-tuk"){a=m?6:1;b=m?235:40}else if(t.id==="y-km"){a=1;b=m?12500:20000}else if(c){const k=kur(pb(c))||0,g=m?GAL:1;a=k?+(k*.3*g).toPrecision(1):.1;b=k?+(k*5*g).toPrecision(1):1e5}else return;
 const ok=v>=a&&v<=b||z&&t.id!=="y-tuk",h=t.parentNode.querySelector(".y-ht"),k=t.id||c;t.setAttribute("aria-invalid",String(!ok));if(h){const m=ok?"":d(U.sayi,{a:nf(a,a<1?1:0),b:nf(b)});if(h.textContent!==m)h.textContent=m}
 if(!ok){HT[k]=1;if(t._on!==undefined)alKy(t,t._on)}else{delete HT[k];alKy(t,z?0:v)}
 {const z=mh();$("y-mh").innerHTML=z[0];$("y-mk").innerHTML=z[1]}sakla()});
/* ---- form ---- */
const secOp=(ilk,sec)=>`<option value="">${e(ilk)}</option>`+PL.map(c=>`<option value="${c}"${c===sec?" selected":""}>${e(ad(c))}</option>`).join("");
let PL=[];
function form(){PL=V.pl.slice().sort((a,b)=>ad(a).localeCompare(ad(b),L));$("ym-pas").innerHTML=secOp(U.sec,S.pas);$("ym-pl").innerHTML=secOp(U.ayni,S.pl);$("ym-eh").innerHTML=secOp(U.ayni,S.eh);$("ym-otur").checked=!!S.otur;$("ym-tar").value=S.tarih;$("ym-tar").min=yerelGun();$("ym-tar").max=yilSon();arac();$("ym-a")._yaz();$("ym-b")._yaz();oturG();devam()}
const arac=()=>document.querySelectorAll("#ym [data-arac]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.arac===S.arac)));
const oturG=()=>{const z=S.pas&&vz(S.pas,"DE");$("ym-ok").hidden=!S.pas||sch(S.pas)||!!(z&&z.d==="s")};
skBasla();kutu("ym-a","a");kutu("ym-b","b");
document.querySelectorAll("#ym [data-arac]").forEach(b=>b.onclick=()=>{S.arac=b.dataset.arac;arac();sakla()});
$("ym-ters").onclick=()=>{if(suAsil&&S.a===suAsil.yeni)Object.assign(S,suAsil.eski);const x=S.a;S.a=S.b;S.b=x;const y=S.as;S.as=S.bs;S.bs=y;const z=skSec.a;skSec.a=skSec.b;skSec.b=z;["q","h","n"].forEach(k=>{const v=S["a"+k];S["a"+k]=S["b"+k];S["b"+k]=v});S.kac=[];$("ym-a")._yaz();$("ym-b")._yaz();sakla();devam()};
// "Konumum": başlangıç bulunulan yer olur. Konum cihazda kalır: yol ağından cihazda hesaplanır, kayda girilen başlangıç yazılır (suAsil)
$("ym-konum").onclick=function(){const n=$("ym-kh"),dg=this,yaz=m=>{n.textContent=m};if(!A||!H)return;if(!navigator.geolocation){yaz(U.su_hata);return}dg.disabled=true;yaz(U.su_bekle);
 const son=m=>{dg.disabled=false;yaz(m||"")};
 suEnIyiKonum(q=>{if(q.coords.accuracy>500){son(d(U.su_kaba,{d:suKm(q.coords.accuracy/1000,"")}));return}const p=[q.coords.longitude,q.coords.latitude],c=ulkeBul(p).c,an=c&&c+"@"+(p[0]*100).toFixed(1)+","+(p[1]*100).toFixed(1)+","+U.su_konumum+",";if(!an){son(U.su_cizilemedi);return}
  const sur=()=>{const as_=sAsil(),ilk={a:as_.a,as:as_.as,aq:as_.aq,ah:as_.ah,an:as_.an,kac:as_.kac};const eski={a:S.a,as:S.as,aq:S.aq,ah:S.ah,an:S.an,kac:S.kac},ek=skSec.a,onc=suAsil;skBek.a=null;skUnut("a");suAsil={yeni:an,eski:ilk};suKler.add(an);Object.assign(S,{a:an,as:"",aq:"",ah:"",an:"",kac:[]});skSec.a=null;
   Promise.resolve(karoYukle()).then(()=>{if(S.a!==an){son();return}if(!sBul(an)){Object.assign(S,eski);skSec.a=ek;suAsil=onc;$("ym-a")._yaz();son(U.su_cizilemedi);return}$("ym-a")._yaz();$("ym-a").removeAttribute("aria-invalid");sakla();durum("");son()},()=>{Object.assign(S,eski);skSec.a=ek;suAsil=onc;son(U.hata)})};
  const no=bolgeNo(an);if(no&&!BL[no].A)bolgeYukle(no).then(()=>{bolgeSec(no);sur()},()=>son(U.hata));else{if(no!==bNo)bolgeSec(no);sur()}},()=>son(U.su_hata))};
$("ym-pas").onchange=function(){S.pas=this.value;if(sch(S.pas))S.otur=0;oturG();sakla();document.dispatchEvent(new CustomEvent("vt-pasaport-sec",{detail:S.pas}))};$("ym-pl").onchange=function(){S.pl=this.value;sakla()};$("ym-eh").onchange=function(){S.eh=this.value;sakla()};$("ym-otur").onchange=function(){S.otur=this.checked?1:0;sakla()};
const tarihBak=()=>{const t=$("ym-tar"),ok=tarihOk(t.value);t.setAttribute("aria-invalid",String(!ok));$("ym-tarh").textContent=ok?"":U.tarh;return ok};
// yıl yazılırken ara değerler (0002) gelir: uyarı yalnız alandan çıkınca ya da gönderince
$("ym-tar").onchange=function(){if(tarihOk(this.value)){S.tarih=this.value;sakla();tarihBak()}};$("ym-tar").addEventListener("blur",tarihBak);
document.addEventListener("vt-pasaport",x=>{if(x.detail&&V&&V.pl.indexOf(x.detail)>=0){S.pas=x.detail;form();sakla()}});
$("ym").addEventListener("submit",x=>{x.preventDefault();if(!A)return;const bk=["a","b"].map(k=>skBek[k]&&skBek[k].p).filter(Boolean);if(bk.length){$("ym-git").disabled=true;$("ym-yuk").textContent=U.s_ara;$("ym-yuk").hidden=false;Promise.race([Promise.all(bk),new Promise(t=>setTimeout(t,8000))]).then(()=>{$("ym-git").disabled=false;$("ym-yuk").hidden=true;skBek.a=skBek.b=null;if(sBul(S.a)&&sBul(S.b))$("ym").requestSubmit()});return}for(const k of["a","b"])if(!sBul(S[k])){$("ym-"+k).setAttribute("aria-invalid","true");durum(U.sehsec);$("ym-"+k).focus();return}if(S.a===S.b){durum(U.aynis);return}
 {const no=bolgeNo(S.a);if(bolgeNo(S.b)!==no){durum(U.ryok);return}if(!BL[no].A){$("ym-git").disabled=true;$("ym-yuk").textContent=U.s_ara;$("ym-yuk").hidden=false;bolgeYukle(no).then(()=>{$("ym-git").disabled=false;$("ym-yuk").hidden=true;$("ym").requestSubmit()},()=>{$("ym-git").disabled=false;$("ym-yuk").hidden=true;durum(U.hata)});return}if(no!==bNo)bolgeSec(no)}if(!tarihBak()){$("ym-tar").focus();return}S.tarih=$("ym-tar").value;
 const git=()=>{S.i=0;S.t="o";S.km=0;S.git=1;if(!rotaKur()){S.kac=[];if(!rotaKur()){durum(yolYok());return}}durum("");if(SRV&&gIste){S.t="g";gIste=0;gForms()}ac();kaydet()};
 // sokak önerisi açıksa önce adres bulunur (en çok 8 saniye); beklerken yol değişirse eski istek ekranı açmaz
 const yk=karoYukle();if(!skIzin&&!yk){git();return}const dg=$("ym-git"),k=[S.a,S.b].join();dg.disabled=true;if(skIzin)$("ym-yuk").textContent=U.s_ara;$("ym-yuk").hidden=!skIzin;Promise.resolve(yk).then(()=>skIzin?Promise.race([skAdres(),new Promise(t=>setTimeout(t,8000))]):0).then(()=>{dg.disabled=false;$("ym-yuk").hidden=true;if([S.a,S.b].join()===k)git()})});
$("ym-devam").querySelector("button").onclick=()=>{S.t="o";ac()};
bolgeSec(0);
// ada.json inmezse (eski internetsiz kayıt) sayfa adasız açılır
Promise.all(DOSYA.map((x,i)=>{const y=jAl(x);return i>3?y.catch(()=>null):y})).then(async r=>{const n0=r[0].e.length;A=gecitEkle(agHazir(adaEkle(r[0],r[4])),r[5]);A.n0=n0;H=r[1];BL[0].A=A;BL[0].H=H;V=r[2];Y=r[3];sehirler();SH.forEach(s=>{if(!s.anahtar)s.anahtar=s.u+"|"+A.s[s.k][4]});
 {const x=oku("vt-yol");S.git=x&&x.git?1:0}
 {const q=oku("vt-rota"),g=oku("vt-gezi"),p=q&&q.sel?q.from:!S.pas&&g&&g.y&&g.y[0]&&g.y[0].p||"";if(p&&V.pl.indexOf(p)>=0&&p!==S.pas)S.pas=p;if(S.pas&&!(q&&q.sel))document.dispatchEvent(new CustomEvent("vt-pasaport-sec",{detail:S.pas}))}
 // kayıtlı yol ya da davet Kuzey Amerika'dan ise o bölge de şimdi iner
 if(bolgeNo(S.a)||bolgeNo(S.b)||/[#&][ab]=(US|CA|MX)(%40|%7C|@|\|)/i.test(String(window.vtDavet||""))){$("ym-yuk").hidden=false;await bolgeYukle(1).catch(()=>0)}
 const dv=grupBasla();if(bolgeNo(S.a)&&bolgeNo(S.b)&&BL[1].A)bolgeSec(1);form();$("ym-git").disabled=false;$("ym-yuk").hidden=true;Promise.resolve(karoYukle()).then(netBak).then(()=>{netYaz();if(dv)ac(1);else if(acikMi()&&!(S.git&&ac(1)))history.replaceState(null,"");
  // çevrimiçiyken kayıtlı yolun dosyalarını tazele (günde bir)
  let g="";try{g=localStorage.getItem("vt-yol-net")||""}catch(x){}if(S.git&&hazir===2&&navigator.onLine!==false&&g!==yerelGun()){R=R||rotaKur();kaydet()}})
}).catch(()=>{$("ym-yuk").textContent=U.hata});
if(!E[S.t]||S.t==="a"||S.t==="k"||!SRV&&S.t==="g")S.t="o";
// yalnız testler için: kutuya yazılınca çıkacak öneriler ve listedeki şehirlerin adları
window.vtYol={durum:()=>({S:S,R:R,hazir:hazir}),ara:v=>oneriler(v).map(x=>({a:x.s.anahtar,so:x.so,ad:x.s.ad,il:x.s.il||""})),hazirAra:()=>yerYukle(),sehirler:()=>SH.map(s=>({a:s.anahtar,na:s.na}))};
})();
