/* Arkadaş grubu ve sınır bekleme süresi (sayfa.js'in içine gömülür; SRV boşsa hiçbiri görünmez, hiçbir istek gitmez).
   Takma ad, durum ve konum burada, telefonda şifrelenir. Anahtar (G.k) yalnız davet bağlantısının # bölümündedir; sunucuya yalnız ondan türetilen kanıt gider.
   Kayıt: localStorage vt-yol-grup = {g,u,t,k: grup, kur, son, ad, d: durum, uye: son bilinen liste, dav: açılan davet, sira: süren ölçüm, kuy: gönderilecek ölçümler} */
const DUR=["y","m","s","v"],KPI=__KAPI__,EEA=AB.concat("NO","IS","LI","CH"),GK="vt-yol-grup";
let G=oku(GK);if(!G||typeof G!=="object"||Array.isArray(G))G={};if(!Array.isArray(G.kuy))G.kuy=[];
let SB=null,SBh=0,sbIst=0,gMsj="",gMesgul=0,gEmin="",gNet=1,gZ=0,kMsj=null,kSec={},kKuy="",tikSay=0;
const gSakla=()=>{try{localStorage.setItem(GK,JSON.stringify(G))}catch(x){kayitYok=1}};
const b64=u=>btoa(String.fromCharCode.apply(null,u)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),unb=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
const TE=new TextEncoder(),ozt=s=>crypto.subtle.digest("SHA-256",TE.encode(s)),anah=k=>ozt("vt-grup-sifre|"+k).then(h=>crypto.subtle.importKey("raw",h,"AES-GCM",false,["encrypt","decrypt"])),kanit=k=>ozt("vt-grup-katil|"+k).then(h=>b64(new Uint8Array(h)));
// boşlukla doldurulur: şifreli metnin uzunluğundan adın uzunluğu anlaşılmasın
function sifrele(k,o,boy){let m=TE.encode(JSON.stringify(o)),n=new Uint8Array(boy||384).fill(32);n.set(m);const iv=crypto.getRandomValues(new Uint8Array(12));return anah(k).then(a=>crypto.subtle.encrypt({name:"AES-GCM",iv:iv},a,n)).then(c=>{const r=new Uint8Array(12+c.byteLength);r.set(iv);r.set(new Uint8Array(c),12);return b64(r)})}
const ac1=(k,b)=>anah(k).then(a=>{const u=unb(b);return crypto.subtle.decrypt({name:"AES-GCM",iv:u.slice(0,12)},a,u.slice(12))}).then(m=>JSON.parse(new TextDecoder().decode(m)));
// arkadaş yeni anahtara geçene kadar kaydı eski anahtarladır: sırayla denenir
const acH=b=>[G.k].concat(G.ek||[]).reduce((p,k)=>p.catch(()=>ac1(k,b)),Promise.reject(0));
const coz=b=>acH(b).then(o=>({a:String(o.a||"").slice(0,20),d:DUR.indexOf(o.d)>=0?o.d:"",k:KPI[o.k]?o.k:"",z:+o.z||0,e:typeof o.e==="string"?o.e:""})).catch(()=>({a:"",d:"",k:"",z:0,e:""}));
const cozK=b=>b?acH(b).then(o=>Array.isArray(o.p)&&o.p.length===2&&o.p.every(Number.isFinite)?{p:o.p,pz:+o.z||0}:{}).catch(()=>({})):Promise.resolve({});
/* Anahtar yenileme: biri ayrılınca kalanlardan biri yeni anahtar üretir ve her üyeye ayrı zarfla gönderir. Üyenin açık anahtarı (e) şifreli kaydın içindedir, sunucu değiştiremez.
   Zarfın dışı eski grup anahtarıyla (sunucu uyduramaz), içi yalnız o üyenin açabileceği ECDH anahtarıyla kapalıdır (ayrılan açamaz). */
const EC={name:"ECDH",namedCurve:"P-256"},ikili=()=>crypto.subtle.generateKey(EC,true,["deriveBits"]).then(c=>Promise.all([crypto.subtle.exportKey("jwk",c.privateKey),crypto.subtle.exportKey("raw",c.publicKey)])).then(x=>({ozel:x[0],acik:b64(new Uint8Array(x[1]))}));
const ortak=(ozel,acik)=>Promise.all([crypto.subtle.importKey("jwk",ozel,EC,false,["deriveBits"]),crypto.subtle.importKey("raw",unb(acik),EC,false,[])]).then(x=>crypto.subtle.deriveBits({name:"ECDH",public:x[1]},x[0],256)).then(b=>b64(new Uint8Array(b)));
function zarfAc(w){return ac1(G.k,w).then(o=>ortak(G.oz,o.s).then(q=>ac1(q,o.c))).then(o=>{if(!/^[\w-]{22}$/.test(o.k)||o.n!==(G.n||0)+1)throw 0;yeniK(o.k,o.n)})}
function yeniK(k,n){G.ek=[G.k].concat(G.ek||[]).slice(0,6);G.k=k;G.n=n;G.gon=1;if(G.kon)G.kong=1;gSakla()}
function yenile(){const u=G.uye.filter(x=>x.o);if(!u.length||!u.every(x=>x.e))return Promise.resolve();const k=b64(crypto.getRandomValues(new Uint8Array(16))),n=(G.n||0)+1,g=G.g,l={};
 return Promise.all(u.map(x=>ortak(G.oz,x.e).then(q=>sifrele(q,{k:k,n:n},64)).then(c=>sifrele(G.k,{s:G.ac,c:c},256)).then(w=>{l[x.u]=w}))).then(()=>kanit(k)).then(j=>api("anahtar",Object.assign(kim(),{n:n,j:j,l:l}))).then(r=>{if(r.s===200&&G.g===g&&n===(G.n||0)+1){yeniK(k,n);return gonder()}})}
// ağ hatasında {s:0}
function api(is,g){const c=new AbortController(),z=setTimeout(()=>c.abort(),12000);return fetch(SRV+"/v1/"+is,g?{method:"POST",headers:{"content-type":"text/plain"},body:JSON.stringify(g),signal:c.signal,credentials:"omit",referrerPolicy:"no-referrer"}:{signal:c.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"}).then(r=>r.json().then(j=>({s:r.status,g:j}))).catch(()=>({s:0,g:{}})).then(r=>{clearTimeout(z);return r})}
const kim=()=>({g:G.g,u:G.u,t:G.t}),ben=()=>({a:G.ad,d:G.d.d,k:G.d.k,z:G.d.z,e:G.ac});
const hataYaz=s=>s===429?U.g_kota:s===409?U.g_dolu:s===404?U.g_yok:U.g_hata;
const birim=(n,b)=>{try{return new Intl.NumberFormat(LG,{style:"unit",unit:b,unitDisplay:"short"}).format(n)}catch(x){return n+(b==="hour"?" h":" min")}};
const sureY=m=>m<60?birim(m,"minute"):birim(Math.floor(m/60),"hour")+(m%60?" "+birim(m%60,"minute"):"");
const once=z=>{const m=Math.max(0,Math.round((Date.now()-z)/6e4));try{const f=new Intl.RelativeTimeFormat(LG,{numeric:"auto"});return m<1?f.format(0,"second"):m<60?f.format(-m,"minute"):m<1440?f.format(-Math.round(m/60),"hour"):f.format(-Math.round(m/1440),"day")}catch(x){return sureY(m)}};
const saat=z=>{try{return new Intl.DateTimeFormat(LG,{hour:"2-digit",minute:"2-digit"}).format(z)}catch(x){return new Date(z).toTimeString().slice(0,5)}};
const gunEk=n=>{const t=new Date(Date.now()+n*864e5);return new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
function gBirak(){["g","u","t","k","kur","son","d","uye","onay","gon","ek","n","oz","ac","kon","kong","p","pz","ps","psz"].forEach(x=>delete G[x]);gEmin="";gSakla();ekran()}
/* ---- grup işlemleri ---- */
const gIs=f=>{if(gMesgul)return;gMesgul=1;gMsj="";gCiz();f().catch(()=>{gMsj=U.g_hata}).then(()=>{gMesgul=0;gCiz()})};
const yeniD=()=>({d:"",k:"",z:Date.now()});
function gAl(){const a=$("y-gad"),s=$("y-gson");if(a){const v=a.value.replace(/\s+/g," ").trim(),ok=v&&Array.from(v).length<=20;a.setAttribute("aria-invalid",String(!ok));$("y-gadh").textContent=ok?"":U.g_adh;if(!ok){a.focus();return 0}G.ad=v}
 if(s){const ok=/^\d{4}-\d\d-\d\d$/.test(s.value)&&s.value>=yerelGun()&&s.value<=gunEk(60);s.setAttribute("aria-invalid",String(!ok));$("y-gsonh").textContent=ok?"":U.g_sonh;if(!ok){s.focus();return 0}G.son=s.value}
 const o=$("y-g18"),ok=o.checked;o.setAttribute("aria-invalid",String(!ok));$("y-g18h").textContent=ok?"":U.g_18h;if(!ok){o.focus();return 0}return 1}
function gKur(){if(!gAl())return;gIs(()=>{const k=b64(crypto.getRandomValues(new Uint8Array(16))),d=yeniD();let c;return ikili().then(x=>{c=x;return Promise.all([kanit(k),sifrele(k,{a:G.ad,d:d.d,k:d.k,z:d.z,e:c.acik})])}).then(x=>api("kur",{son:G.son,j:x[0],b:x[1]})).then(r=>{if(r.s!==200){gMsj=r.s===404?U.g_hata:hataYaz(r.s);return}Object.assign(G,{g:r.g.g,u:r.g.u,t:r.g.t,k:k,n:0,ek:[],oz:c.ozel,ac:c.acik,kur:r.g.u,onay:1,d:d});G.uye=[Object.assign({u:G.u,o:1},ben())];gSakla();gZ=Date.now()})})}
function katil(){const v=G.dav;if(!v||!gAl())return;gIs(()=>{const d=yeniD(),esk=G.g?kim():null;let c;return ikili().then(x=>{c=x;return Promise.all([kanit(v.k),sifrele(v.k,{a:G.ad,d:d.d,k:d.k,z:d.z,e:c.acik})])}).then(x=>api("katil",{g:v.g,j:x[0],b:x[1]})).then(r=>{if(r.s!==200){gMsj=hataYaz(r.s);return}if(esk)api("cik",esk);gBirak();Object.assign(G,{g:v.g,u:r.g.u,t:r.g.t,k:v.k,n:r.g.n||0,ek:[],oz:c.ozel,ac:c.acik,onay:0,d:d});delete G.dav;gSakla()})})}
function tazele(){if(!G.g)return Promise.resolve();const g=G.g;return gonder().then(()=>api("oku",kim())).then(r=>{if(G.g!==g)return;if(!r.s||r.s>=500){gNet=0;return}gNet=1;gZ=Date.now();if(r.s===404){gBirak();gMsj=U.g_yok;return 1}if(r.s!==200)return;const ilk=!G.onay&&r.g.onay;G.onay=r.g.onay;G.son=r.g.son;if(!G.onay){gSakla();return}G.kur=r.g.kur;const z=r.g.n>(G.n||0)?String(r.g.w||"").split(" ").slice(-(r.g.n-(G.n||0))):[];
  return z.reduce((p,w)=>p.then(()=>zarfAc(w)),Promise.resolve()).catch(()=>{}).then(()=>Promise.all(r.g.uye.map(x=>Promise.all([coz(x.b),cozK(x.kon)]).then(o=>Object.assign({u:x.u,o:x.onay},o[0],o[1]))))).then(l=>{if(G.g!==g)return;G.uye=l;gSakla();return(r.g.don&&r.g.n===(G.n||0)?yenile():gonder()).then(()=>ilk)})})}
// durum değişikliği internet yokken bekler, zamanı değiştirildiği andır
function gonder(){if(!G.g)return Promise.resolve();const du=G.gon?JSON.stringify([ben(),G.n]):"",ko=G.kong?JSON.stringify([G.p,G.pz,G.kon,G.n]):"",g=G.g;
 return(du?sifrele(G.k,ben()).then(b=>api("durum",Object.assign(kim(),{b:b,n:G.n||0}))).then(r=>{if(G.g===g&&r.s===200&&du===JSON.stringify([ben(),G.n])){delete G.gon;gSakla()}gNet=r.s?1:0}):Promise.resolve())
 .then(()=>{if(!ko||G.g!==g||!G.onay)return;const p=G.kon>Date.now()&&G.p;return(p?sifrele(G.k,{p:p,z:G.pz},96):Promise.resolve(null)).then(b=>api("konum",Object.assign(kim(),{b:b},b?{bit:G.kon}:{}))).then(r=>{if(G.g===g&&r.s===200&&ko===JSON.stringify([G.p,G.pz,G.kon,G.n])){delete G.kong;gSakla()}})})}
/* ---- konum: yalnız kişi açarsa, seçtiği süre boyunca ve sayfa ekranda açıkken. Pil için 2 dakikada bir, düşük doğrulukla alınır; 300 m yer değişince ya da 8 dakikada bir gönderilir ---- */
let kT=0,kH="",g18=0;
/* ekranı açık tutma: tarayıcı kapalı ekranda yer alamaz. Yalnız yer gösterilirken ve bu ekran açıkken; 20 dakika 300 m yer değişmezse bırakılır (mola, gece), telefona dokununca ya da sayfaya dönünce yeniden başlar. G.ekk: kişi kapattı */
let eK=null,eBek=0,eH=0,eZ=0,eP=null;const ekVar="wakeLock"in navigator;
function ekran(yeni){if(yeni)eZ=Date.now();if(!ekVar)return;if(!(G.g&&G.kon>Date.now()&&!G.ekk&&yd.open&&!document.hidden&&Date.now()-eZ<12e5)){if(eK){const k=eK;eK=null;k.release().catch(()=>{})}return}
 if(eK||eBek)return;eBek=1;navigator.wakeLock.request("screen").then(k=>{eBek=0;eK=k;k.addEventListener("release",()=>{if(eK===k)eK=null});const h=eH;eH=0;ekran();if(h)gYaz()},()=>{eBek=0;if(!document.hidden&&!eH){eH=1;gYaz()}})}
const uzk=(a,b)=>Math.hypot((a[0]-b[0])*Math.cos(a[1]*Math.PI/180),a[1]-b[1])*111.2;
function konAl(){if(!G.kon||!navigator.geolocation)return;const g=G.g;kT=Date.now();navigator.geolocation.getCurrentPosition(q=>{if(G.g!==g||!G.kon)return;kH="";const p=[+q.coords.longitude.toFixed(3),+q.coords.latitude.toFixed(3)],z=Date.now();if(!eP||uzk(p,eP)>=.3){eP=p;ekran(1)}if(!G.ps||uzk(p,G.ps)>=.3||z-G.psz>=48e4){G.ps=p;G.psz=z;G.p=p;G.pz=z;G.kong=1;const b=(G.uye||[]).find(x=>x.u===G.u);if(b){b.p=p;b.pz=z}gSakla();gonder().then(gCiz)}},x=>{if(G.g!==g||!G.kon)return;if(x.code===1){konBit();kH=U.kvhata}else if(!G.p)kH=U.kvhata;gCiz()},{enableHighAccuracy:false,timeout:20000,maximumAge:60000})}
function konBit(){["p","pz","ps","psz","kon"].forEach(x=>delete G[x]);G.kong=1;const b=(G.uye||[]).find(x=>x.u===G.u);if(b){delete b.p;delete b.pz}gSakla();ekran();return gonder()}
function konTur(){if(!G.g||!G.kon)return;if(G.kon<=Date.now()){konBit().then(gCiz);return}if(yd.open&&!document.hidden&&Date.now()-kT>=12e4)konAl()}
const konlu=()=>(G.uye||[]).filter(x=>x.o&&x.p);
const gHar=()=>konlu().length?harita(S.i):"";
// 24 saatlik sürede bitiş yarına kalır: saatin yanına gün yazılır
const bitS=z=>{const t=new Date(z);if(t.toDateString()===new Date().toDateString())return saat(z);try{return new Intl.DateTimeFormat(LG,{weekday:"long",hour:"2-digit",minute:"2-digit"}).format(t)}catch(x){return saat(z)}};
const gEk=()=>ekVar?`<label class="y-onay"><input type="checkbox" id="y-gek"${G.ekk?"":' checked=""'}><span>${e(U.g_ek)}</span></label><p class="y-kuc">${e(U.g_ek2)}</p>${eH&&!G.ekk?`<p class="y-ht" role="alert">${e(U.g_ekh)}</p>`:""}`:"";
const gKon=()=>`<div class="y-box" id="y-gk"><b>${e(U.g_kon)}</b>${G.kon?`<p>${e(G.p?d(U.g_kond,{t:bitS(G.kon)}):kH||U.ariyor)}</p>${gEk()}${gDug("konk",U.g_konk)}`:`<p>${e(U.g_kon2)}</p>${kH?`<p class="y-ht" role="alert">${e(kH)}</p>`:""}<div class="y-iki y-uc">${[2,8,24].map(h=>gDug("konac",d(U.g_kona,{d:sureY(h*60)}),"",`data-k="${h}"`)).join("")}</div>`}</div>`;
function durumYap(d,k){if(!G.g)return;G.d={d:d,k:k||"",z:Date.now()};G.gon=1;const b=(G.uye||[]).find(x=>x.u===G.u);if(b)Object.assign(b,ben());if(d==="v"&&G.kon)konBit();gSakla();gCiz();gonder().then(gCiz)}
const davetUrl=()=>location.origin+"/"+L+"/road-trip/#g="+G.g+"."+G.k+"&a="+encodeURIComponent(sAsil().a)+"&b="+encodeURIComponent(S.b)+"&k="+encodeURIComponent(G.ad)+"&v=1";
function paylas(){const m=d(U.g_paym,{a:R.a.ad,b:R.b.ad}),l=davetUrl(),kop=()=>(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>{gMsj=U.g_kop},()=>{const y=$("y-glink");if(y){y.hidden=false;y.value=l;y.focus();y.select()}}).then(()=>gYaz());
 if(navigator.share)navigator.share({text:m,url:l}).catch(x=>{if(x&&x.name!=="AbortError")return kop()});else kop()}
// davet bağlantısı: sayfanın başındaki küçük betik # bölümünü adresten siler ve window.vtDavet'e koyar
function davetAl(){const h=String(window.vtDavet||"");window.vtDavet="";const m=h.match(/^#g=([\w-]{8,40})\.([\w-]{22})(?:&|$)/);if(!m)return 0;const q=new URLSearchParams(h.slice(1)),a=q.get("a"),b=q.get("b");if(sBul(a)&&sBul(b)&&a!==b&&(S.a!==a||S.b!==b)){S.a=a;S.b=b;S.as=S.bs="";S.kac=[];S.i=0;S.km=0}
 if(!sBul(S.a)||!sBul(S.b))return 0;S.git=1;S.t="g";if(G.g!==m[1]){G.dav={g:m[1],k:m[2],kim:String(q.get("k")||"").replace(/\s+/g," ").trim().slice(0,20)};gSakla()}sakla();return 1}
/* ---- grup ekranı ---- */
const drm=x=>x.d?U["gd_"+x.d]+(x.d==="s"&&x.k?IKI+KPI[x.k][4]:""):U.g_yeniu;
// takma ad başka yazı yönünde olabilir: çevresinden yalıtılır
const iz=v=>"\u2068"+v+"\u2069",IKI=L==="ja"||L==="zh"?"：":L==="fr"?"\u00a0: ":": ";
const gDug=(a,t,c,ek)=>`<button type="button" class="y-btn ${c||""}" data-g="${a}" ${ek||""} ${gMesgul?"disabled":""}>${e(t)}</button>`;
const gForm=son=>`<label class="y-f">${e(U.g_ad)}<input type="text" id="y-gad" maxlength="40" autocomplete="nickname" aria-describedby="y-gadh" value="${e(G.ad||"")}"></label><p id="y-gadh" class="y-ht" role="alert"></p>${son?`<label class="y-f">${e(U.g_son)}<input type="date" id="y-gson" min="${yerelGun()}" max="${gunEk(60)}" aria-describedby="y-gsonh" value="${e(G.son&&G.son>=yerelGun()?G.son:S.tarih>gunEk(53)?gunEk(60):new Date(Date.parse(S.tarih)+7*864e5).toISOString().slice(0,10))}"></label><p id="y-gsonh" class="y-ht" role="alert"></p>`:""}<label class="y-onay"><input type="checkbox" id="y-g18" aria-describedby="y-g18h"${g18?" checked":""}><span>${e(U.g_18)}</span></label><p id="y-g18h" class="y-ht" role="alert"></p>`;
const gGiz=()=>`<p class="y-lead y-kuc">${e(U.g_giz)} <a href="/${L}/gizlilik/">${e(U.g_gizb)}</a></p>`,gMs=()=>`<p id="y-gm" class="y-gm" role="status">${e(gMsj)}</p>`;
function gListe(){const u=G.uye||[],bk=u.filter(x=>!x.o),ic=u.filter(x=>x.o);
 return bk.map(x=>`<div class="y-box w"><b>${e(d(U.g_ist,{a:iz(x.a||U.g_okun)}))}</b><div class="y-iki">${gDug("kabul",U.g_kabul,"go",`data-k="${e(x.u)}"`)}${gDug("ret",U.g_ret,"",`data-k="${e(x.u)}"`)}</div></div>`).join("")
 +`<div class="y-ust">${ic.map(x=>`<div class="y-gu d-${x.d||"0"}"><i aria-hidden="true"></i><div><b><bdi>${e(x.a||U.g_okun)}</bdi>${x.u===G.u?` <small>(${e(U.g_siz)})</small>`:""}</b><span>${e(drm(x))}</span>${x.p?`<span>${e(d(U.g_hrt,{n:nf(konlu().indexOf(x)+1),z:once(x.pz)}))}</span>`:""}</div><small>${x.z&&x.d?e(once(x.z)):""}</small></div>`).join("")}</div>
 ${ic.length<2&&!bk.length?`<p class="y-lead">${e(U.g_tek)}</p>`:""}<p class="y-lead y-kuc">${e(gNet?gZ?d(U.g_gun,{t:saat(gZ)}):"":U.g_int)}</p>`}
function gEkran(){const v=G.dav;
 if(v)return`<div class="y-p"><h2>${e(v.kim?d(U.g_dav,{a:iz(v.kim)}):U.g_dav0)}</h2><p class="y-lead">${e(d(U.g_dyol,{a:R.a.ad,b:R.b.ad}))}</p><p>${e(U.g_dav2)}</p>${G.g?`<div class="y-box w"><p>${e(U.g_bska)}</p></div>`:""}${gForm(0)}${gMs()}${gDug("katil",U.g_kat,"go")}${gDug("davk",U.g_davk)}${gGiz()}</div>`;
 if(!G.g)return`<div class="y-p"><h2>${e(U.g_bas)}</h2><p class="y-lead">${e(U.g_lede)}</p>${gForm(1)}${gMs()}${gDug("kur",U.g_kur,"go")}${gGiz()}</div>`;
 if(!G.onay)return`<div class="y-p"><h2>${e(U.g_bek)}</h2><p class="y-lead">${e(U.g_bek2)}</p>${gNet?"":`<p class="y-lead">${e(U.g_hata)}</p>`}${gMs()}${gDug("cik",U.g_geri)}${gGiz()}</div>`;
 const ku=G.kur===G.u,emin=(a,t)=>gDug(a,gEmin===a?U.g_emin:t,gEmin===a?"sil":"");
 return`<div id="y-gh">${gHar()}</div><div class="y-p"><h2>${e(U.g_bas)}</h2><h3 id="y-gdl">${e(U.g_dur)}</h3><div class="y-gd" role="group" aria-labelledby="y-gdl">${DUR.map(x=>`<button type="button" data-g="durum" data-k="${x}" class="d-${x}" aria-pressed="${G.d.d===x}"><i aria-hidden="true"></i>${e(U["gb_"+x])}</button>`).join("")}</div><p class="y-lead y-kuc">${e(U.g_yol)}</p>
 <div id="y-gl">${gListe()}</div>${gKon()}${gMs()}${gDug("paylas",U.g_pay,"go")}<input type="text" id="y-glink" readonly hidden aria-label="${e(U.g_pay)}"><p class="y-lead y-kuc">${e(U.g_payu)} ${e(U.g_payy)}</p>
 <details id="y-gay"><summary>${e(U.g_ayar)}</summary>${ku?`<label class="y-f">${e(U.g_son)}<input type="date" id="y-gtar" min="${yerelGun()}" max="${gunEk(60)}" value="${e(G.son)}"></label><p class="y-ht" id="y-gtarh" role="alert"></p>${gDug("tarih",U.g_kay)}${(G.uye||[]).filter(x=>x.o&&x.u!==G.u).map(x=>gDug("cikar",d(U.g_cikar,{a:iz(x.a||U.g_okun)}),"",`data-k="${e(x.u)}"`)).join("")}`:`<p>${e(U.g_son+IKI)}${e(gun(G.son))}</p>`}${emin("cik",U.g_cik)}${ku?emin("sil",U.g_sil):""}</details>${gGiz()}</div>`}
const gBekle=()=>(G.uye||[]).filter(x=>!x.o).length;
// arka plandaki yenileme yalnız listeyi yazar: açık ayarlar ve yazılan alanlar bozulmaz
function gYaz(){const l=$("y-gl"),m=$("y-gm");const h=$("y-gh"),k=$("y-gk");if(l)l.innerHTML=gListe();if(h&&!hTam){h.innerHTML=gHar();hKur()}if(k&&!k.contains(document.activeElement)){const y=gKon();if(k.outerHTML!==y)k.outerHTML=y}if(m&&m.textContent!==gMsj)m.textContent=gMsj;const t=yd.querySelector('#y-tb [data-t="g"] small');if(t)t.textContent=gSat();gForms()}
// ilk ekrandaki satır: bekleyen istek, gruptakiler ya da kısa açıklama
// formun üstündeki satır: yol seçiliyse grup ekranını açar, değilse önce yolu ister (gIste)
let gIste=0;const gForms=()=>{const n=$("ym-gs");const x=gSat();if(n&&!gIste)n.textContent=x===U.o_g2?"":x};
function gAc(){gIste=1;if(sBul(S.a)&&sBul(S.b)&&S.a!==S.b){$("ym").requestSubmit();return}$("ym-gs").textContent=U.g_ilk;$(sBul(S.a)?"ym-b":"ym-a").focus()}
const gSat=()=>{const u=(G.uye||[]).filter(x=>x.o);return gBekle()?U.g_kabul+" ("+nf(gBekle())+")":G.g&&u.length>1?u.map(x=>iz(x.a||U.g_okun)).join(VR):U.o_g2}
function gCiz(){if(S.t==="g"&&!acil&&yd.open){const y=$("y-gay"),a=y&&y.open,f=document.activeElement&&document.activeElement.dataset,o=f&&f.g,k=f&&f.k,ad=$("y-gad");if(ad&&gMesgul===0&&!G.ad)G.ad=ad.value;ciz();if(a&&$("y-gay"))$("y-gay").open=true;if(o){const b=yd.querySelector(`[data-g="${o}"]${k?`[data-k="${k}"]`:""}`);if(b)b.focus({preventScroll:true})}}else gYaz()}
function gTik(q){const a=q.g,ist=(is,g)=>gIs(()=>api(is,Object.assign(kim(),g)).then(r=>{if(r.s!==200&&r.s!==404)gMsj=hataYaz(r.s);return tazele()}));
 if(a!=="cik"&&a!=="sil")gEmin="";
 if(a==="kur")gKur();else if(a==="katil")katil();else if(a==="davk"){delete G.dav;gMsj="";gSakla();ciz()}else if(a==="durum")durumYap(q.k);else if(a==="paylas")paylas();else if(a==="sure"){sbIst=1;const v=$("y-kv");v.tabIndex=-1;v.focus({preventScroll:true});kYaz();sbAl()}else if(a==="konac"){if(!navigator.geolocation)kH=U.kvyok;else{kH="";G.kon=Date.now()+q.k*36e5;gSakla();eP=null;ekran(1);konAl()}gCiz()}else if(a==="konk"){konBit().then(gCiz);gCiz()}else if(a==="kabul")ist("kabul",{kim:q.k});else if(a==="ret"||a==="cikar")ist("cikar",{kim:q.k});
 else if(a==="tarih"){const t=$("y-gtar"),ok=t.value>=yerelGun()&&t.value<=gunEk(60);t.setAttribute("aria-invalid",String(!ok));$("y-gtarh").textContent=ok?"":U.g_sonh;if(ok){const s=t.value;gIs(()=>api("tarih",Object.assign(kim(),{son:s})).then(r=>{if(r.s===200){G.son=s;gMsj=U.g_kayd;gSakla()}else gMsj=hataYaz(r.s)}))}}
 else if(a==="cik"||a==="sil"){if(G.onay&&gEmin!==a){gEmin=a;gCiz();return}gIs(()=>api(a,kim()).then(r=>{if(r.s===200||r.s===404)gBirak();else gMsj=hataYaz(r.s)}))}
 else if(a==="gir")sirayaGir(+q.k);else if(a==="gec")gecti(+q.k);else if(a==="vaz"){delete G.sira;gSakla();ciz()}else if(a==="kuyruk"){kKuy=q.k;ciz()}}
/* ---- sınırda bekleme ---- */
const kapilar=i=>{const a=R.ulke[i].i,b=R.ulke[i+1].i,p=R.sinir[i],u=k=>Math.hypot((KPI[k][2]-p[0])*Math.cos(p[1]*Math.PI/180),KPI[k][3]-p[1]);return Object.keys(KPI).filter(k=>KPI[k].indexOf(a)>=0&&KPI[k].indexOf(b)>=0).sort((x,y)=>u(x)-u(y))};
// kuyruk ayrımı yalnız sınırın bir yanı AB, AEA ya da İsviçre ise sorulur
const kuyV=i=>EEA.indexOf(R.ulke[i].i)>=0||EEA.indexOf(R.ulke[i+1].i)>=0,kuyS=i=>!kuyV(i)?"diger":kKuy||(EEA.indexOf(S.pas)>=0?"ab":"diger");
const kapiS=i=>{const l=kapilar(i),s=kSec[R.ulke[i].i+R.ulke[i+1].i];return l.indexOf(s)>=0?s:l[0]};
// süreler yalnız kişi düğmeye basınca alınır: özelliği kullanmayanın sunucuya hiç isteği gitmez
function kDeger(k,y,s){if(!sbIst)return gDug("sure",U.k_gos);const v=SB&&SB.k[[k,y,s,S.arac].join("|")];if(!SB||Date.now()-SB.a>9e5)return`<p>${e(SBh||navigator.onLine===false?U.k_net:U.k_yuk)}</p>`;if(!v)return`<p>${e(U.k_hic)}</p>`;return v.dk?`<p class="y-kd">${e(d(U.k_sure,{d:sureY(v.dk)}))}</p><p>${e(d(U.k_kac,{n:nf(v.n),z:once(v.z)}))}</p>`:`<p>${e(d(U.k_az,{n:nf(v.n)}))}</p>`}
function bekleme(i){const l=kapilar(i);if(!l.length)return"";const q=G.sira,b=R.ulke[i+1].i;
 if(q&&KPI[q.k]&&l.indexOf(q.k)>=0&&q.y===b)return`<div class="y-box w" id="y-kb"><b>${e(U.k_bas+IKI+KPI[q.k][4])}</b><p class="y-kd" id="y-ks">${e(d(U.k_sira,{d:sureY(Math.max(0,Math.floor((Date.now()-q.t)/6e4)))}))}</p><p>${e(d(U.k_bas2,{t:saat(q.t)}))}</p>${gDug("gec",d(U.s_gec,{u:ad(b)}),"go",`data-k="${i}"`)}${gDug("vaz",U.k_vaz)}</div>`;
 const k=kapiS(i),s=kuyS(i);
 return`<div class="y-box" id="y-kb"><b>${e(U.k_bas)}${l.length<2?e(IKI+KPI[k][4]):""}</b>${l.length>1?`<label class="y-f">${e(U.k_kapi)}<select id="y-kk" data-c="${R.ulke[i].i+b}">${l.map(x=>`<option value="${x}"${x===k?" selected":""}>${e(KPI[x][4])}</option>`).join("")}</select></label>`:""}
 ${kuyV(i)?`<span class="y-f" id="y-kyl">${e(U.k_kuy)}</span><div class="y-seg" role="group" aria-labelledby="y-kyl">${[["ab",U.k_ab],["diger",U.k_dig]].map(x=>`<button type="button" data-g="kuyruk" data-k="${x[0]}" aria-pressed="${s===x[0]}">${e(x[1])}</button>`).join("")}</div>`:""}
 <div id="y-kv" aria-live="polite" data-k="${k}|${b}|${s}">${kDeger(k,b,s)}</div>${q?`<p>${e(d(U.k_bsk,{k:(KPI[q.k]||[])[4]||""}))}</p>${gDug("vaz",U.k_vaz)}`:gDug("gir",U.k_gir,"",`data-k="${i}"`)}<p class="y-kuc">${e(U.k_gir2)}</p><details><summary>${e(U.k_nas)}</summary><p>${e(U.k_nas2)}</p></details></div>`}
const kNot=()=>{const m=kMsj;if(!m)return"";return`<div class="y-box ${m.ok?"ok":"w"}" id="y-kn" role="status"><p>${e(m.ok?d(G.kuy.some(x=>x.n===m.n)?U.k_bekler:U.k_bitti,{k:m.k,d:m.d}):U.k_kisa)}</p></div>`};
function sirayaGir(i){const k=kapiS(i);kMsj=null;G.sira={k:k,y:R.ulke[i+1].i,s:kuyS(i),a:S.arac,t:Date.now()};gSakla();if(G.g&&G.onay)durumYap("s",k);ciz()}
function gecti(i){const q=G.sira;if(!q)return;const t=Date.now(),m=Math.round((t-q.t)/6e4),ok=m>=2&&m<=1440,n=b64(crypto.getRandomValues(new Uint8Array(12)));delete G.sira;kMsj={ok:ok,n:n,k:KPI[q.k][4],d:sureY(m)};if(ok)G.kuy.push({n:n,k:q.k,y:q.y,s:q.s,a:q.a,dk:m,t:t});gSakla();if(G.g&&G.onay)durumYap("y");S.i=i+1;S.t="y";ciz();ust();olcGonder()}
let olcM=0;
// bekleyen ölçümler: 24 saatten eskisi gönderilmez, sunucunun geri çevirdiği yeniden denenmez
function olcGonder(){if(olcM)return Promise.resolve();G.kuy=G.kuy.filter(x=>x&&Date.now()-x.t<864e5);const x=G.kuy[0];if(!x){gSakla();return Promise.resolve()}olcM=1;return api("olcum",{n:x.n,k:x.k,y:x.y,s:x.s,a:x.a,dk:x.dk,once:Math.max(0,Math.floor((Date.now()-x.t)/6e4))}).then(r=>{olcM=0;if(!r.s||r.s>=500)return;G.kuy=G.kuy.filter(y=>y.n!==x.n);gSakla();const k=$("y-kn");if(k&&kMsj)k.outerHTML=kNot();return olcGonder()})}
function sbAl(){return api("sinir").then(r=>{if(r.s===200&&r.g&&r.g.k){SB={k:r.g.k,a:Date.now()};SBh=0}else SBh=1;kYaz()})}
function kYaz(){const v=$("y-kv"),s=$("y-ks");if(v){const p=v.dataset.k.split("|"),h=kDeger(p[0],p[1],p[2]);if(v.innerHTML!==h)v.innerHTML=h}if(s&&G.sira)s.textContent=d(U.k_sira,{d:sureY(Math.max(0,Math.floor((Date.now()-G.sira.t)/6e4)))});
 const y=$("ym-sinir"),yb=$("ym-sb");if(y&&yb){y.hidden=false;yb.hidden=!!sbIst;$("ym-sd").textContent=!sbIst?"":!SB?(SBh||navigator.onLine===false?U.k_net:U.k_yuk):Object.keys(SB.k).some(a=>SB.k[a].dk&&KPI[a.split("|")[0]])?"":U.k_bos}if(y&&SB){const l=Object.keys(SB.k).filter(a=>SB.k[a].dk&&KPI[a.split("|")[0]]);$("ym-sl").innerHTML=l.map(a=>{const p=a.split("|"),x=SB.k[a];return`<li><b>${e(KPI[p[0]][4])}</b> <span>${e(d(U.k_yon,{u:ad(p[1])})+VR+(p[2]==="ab"?U.k_ab:U.k_dig)+VR+(p[3]==="m"?U.mot:U.oto))}</span><strong>${e(sureY(x.dk))}</strong><small>${e(d(U.k_kac,{n:nf(x.n),z:once(x.z)}))}</small></li>`}).join("")}}
yd.addEventListener("change",x=>{if(x.target.id==="y-kk"){kSec[x.target.dataset.c]=x.target.value;ciz();$("y-kk").focus({preventScroll:true})}});
yd.addEventListener("input",x=>{if(x.target.id==="y-gad")G.ad=x.target.value;if(x.target.id==="y-g18")g18=x.target.checked;if(x.target.id==="y-gek"){G.ekk=x.target.checked?0:1;eH=0;gSakla();ekran(1)}});
yd.addEventListener("click",()=>{if(G.kon)ekran(1)});yd.addEventListener("close",()=>ekran());
// ekran açıkken: grup sekmesinde 30 saniyede, öbür sekmelerde 2 dakikada bir; ekran kapalıyken hiç istek yok
function grupTur(hep){if(!SRV||document.hidden)return;if(yd.open){kYaz();if(S.t==="g")gYaz()}if(navigator.onLine===false){gNet=0;gYaz();if(TRF)trTur();return}tikSay++;if(G.kuy.length)olcGonder();konTur();ekran();if(TRF)trTur();if(!yd.open&&!hep)return;
 if(hep||tikSay%4===0){if(sbIst)sbAl();if(UYR)uyAl()}if(G.g&&!gMesgul&&(hep||S.t==="g"||tikSay%4===0))tazele().then(c=>{if(c)gCiz();else gYaz()})}
function grupBasla(){if(!SRV)return;$("ym-sb").addEventListener("click",()=>{sbIst=1;const v=$("ym-sd");v.focus({preventScroll:true});kYaz();sbAl()});kYaz();$("ym-grup").addEventListener("click",gAc);gForms();const a=davetAl();setInterval(grupTur,30000);document.addEventListener("visibilitychange",()=>{ekran(1);grupTur(1)});window.addEventListener("online",()=>grupTur(1));window.addEventListener("offline",()=>{gNet=0;gYaz()});
 // sayfa açıkken yeni bir davet bağlantısına basılırsa
 window.addEventListener("hashchange",()=>{if(/^#g=/.test(location.hash)){window.vtDavet=location.hash;history.replaceState(history.state,"",location.pathname+location.search);if(davetAl()){form();Promise.resolve(karoYukle()).then(()=>{ac();grupTur(1)})}}});grupTur(1);return a}
/* haritaya eklenenler: grup sekmesinde numaralı arkadaşlar, iki sekmede de yol uyarıları. Üst üste gelen numaralar yana kaydırılır */
function haritaEk(P,W,Hh){let o="";const f=n=>n.toFixed(1);if(UYR)uyYol().forEach(x=>{const p=P([x.x,x.y]);o+=`<g class="y-uy"><path d="M${f(p[0])} ${f(p[1]-9)}l9 15h-18z" fill="#f2b705" stroke="#3a2a00" stroke-width="1.5"/></g>`});if(S.t!=="g"||acil)return o;const l=[];
 konlu().forEach((x,i)=>{const s=P(x.p);let p=[Math.max(12,Math.min(W-12,s[0])),Math.max(12,Math.min(Hh-12,s[1]))],n=0;while(n++<40&&l.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<20))p=p[0]+21<W-10?[p[0]+21,p[1]]:[12,p[1]+21];l.push(p);o+=`<g class="y-kisi"><circle cx="${f(p[0])}" cy="${f(p[1])}" r="11" fill="${x.u===G.u?"#0b7550":"#5b2a86"}" stroke="#fff" stroke-width="2"/><text x="${f(p[0])}" y="${f(p[1]+4.5)}" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">${nf(i+1)}</text></g>`});return o}
