/* ---- canlı trafik: rotanın üstündeki sıkışıklık ve sınır kapısına giden yolda biriken araçlar (TRF kapalıysa bu dosya sayfaya girmez, hiçbir istek gitmez) ----
   İstek yalnız ziyaretçi açtıysa gider: yolun geçtiği harita karelerinin numaraları sunucumuza, oradan TomTom'a (adres, konum, IP gitmez).
   Yanıt yalnız bellekte durur (TomTom şartı 11.4), 12 dakikadan eskisi gösterilmez. Sıkışıklık yola telefonda, gidiş yönüne göre eşlenir.
   TomTom yoldaki sıkışıklığı bilir, pasaport ve gümrük kontrolünün süresini bilmez: ikisi ekranda ayrı yazılır.
   TR: {an: yol, t: alındığı an, l: [{a, b: kalkıştan km, s: gecikme sn, m: ağırlık 1-3}], ek: alınamayan kare var mı, kp: her sınır için {k: km, ek} ya da null, z: kare büyüklüğü}; trH: 1 alınamadı, 3 kapalı */
let trSor=0,trIzin=0,TR=null,trH=0,trM=0,trS=0;try{trIzin=localStorage.getItem("vt-yol-trafik")==="1"?1:0}catch(x){}
// TomTom'un trafik kapsamında olmayan yerler (docs.tomtom.com, 25.12.2026)
const TRYOK=["AL","ME","MK","XK","MD","KKTC","FO","IM","JE","GG"],trBuyuk={minor:1,moderate:2,major:3},TRO=6e5,TRE=72e4,TRR=["","#ffd000","#d40000","#5c0011"];
// kare büyüdükçe çizgiler kabalaşır: yola ne kadar yakın olması gerektiği (km)
const TRM={12:.06,11:.06,10:.08,9:.12};
const trK=(p,z)=>{const n=2**z,r=p[1]*Math.PI/180;return[Math.floor((p[0]+180)/360*n),Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n)]};
const trP=(x,y,z)=>{const n=2**z,m=Math.PI*(1-2*y/n);return[x/n*360-180,Math.atan(Math.sinh(m))*180/Math.PI]};
// yolun geçtiği kareler; sınır kapılarının çevresi hep en ayrıntılı karede. Sığmıyorsa kareler büyür, küçük sıkışıklıklar görünmez olur. Feribotla geçilen sınırda kapı yolu yoktur
const trKapi=()=>R.sinir.map((p,i)=>{const a=R.ulke[i].i,b=R.ulke[i+1].i;if(sch(a)&&sch(b)||feri().some(f=>f.from===a&&f.to===b))return null;const x=DK.iz(p);return x&&x.m<12?x.k:null});
function trKare(){const kp=trKapi().map(k=>k===null?null:{k:k,l:new Set}),s={};DK.p.forEach((p,i,a)=>{if(!p[3])return;const o=a[i-1],n=Math.max(1,Math.ceil(mt(o,p)/1.5));for(let j=0;j<=n;j++){const q=[o[0]+(p[0]-o[0])*j/n,o[1]+(p[1]-o[1])*j/n],k=o[2]+(p[2]-o[2])*j/n;for(let z=9;z<13;z++){const t=z+"/"+trK(q,z).join("/");(s[z]=s[z]||new Set).add(t);if(z===12)kp.forEach(b=>{if(b&&k>b.k-9&&k<b.k+2)b.l.add(t)})}}});
 const kk=[...new Set(kp.flatMap(b=>b?[...b.l]:[]))];for(let z=12;z>8;z--){const t=[...new Set(kk.concat([...(s[z]||[])]))];if(t.length<=80||z===9)return{z:z,l:t.slice(0,120),kp:kp}}}
// Mapbox vektör karesi: yalnız gereken alanlar okunur
function trCoz(b){let p=0;const vi=()=>{let r=0,s=1,c;do{c=b[p++];r+=(c&127)*s;s*=128}while(c&128&&p<b.length);return r},td=new TextDecoder(),o=[],yz=s=>td.decode(b.subarray(p,s)),dz=s=>{const l=[];while(p<s)l.push(vi());return l},zz=q=>q%2?-(q+1)/2:q/2;
 const oku_=(son,f)=>{while(p<son){const t=vi(),n=Math.floor(t/8),w=t%8;if(w===2){const u=vi(),s=p+u;f(n,s,2);p=s}else if(w===0)f(n,vi(),0);else if(w===5){f(n,null,5);p+=4}else if(w===1){f(n,null,1);p+=8}else throw 0}};
 oku_(b.length,(n,s)=>{if(n!==3)return;const Q={f:[],k:[],v:[],e:4096};oku_(s,(n,s,w)=>{if(n===2){const f={t:[],y:0,g:[]};oku_(s,(n,s)=>{if(n===2)f.t=dz(s);else if(n===3)f.y=s;else if(n===4)f.g=dz(s)});if(f.y===2)Q.f.push(f)}else if(n===3)Q.k.push(yz(s));else if(n===4){let v=null;oku_(s,(n,s,w)=>{v=w===2?yz(s):n===6?zz(s):s});Q.v.push(v)}else if(n===5&&w===0)Q.e=s});
  Q.f.forEach(f=>{const a={};for(let i=0;i<f.t.length;i+=2)a[Q.k[f.t[i]]]=Q.v[f.t[i+1]];const g=[];let x=0,y=0,c=null;for(let i=0;i<f.g.length;){const h=f.g[i++],k=h%8,n=Math.floor(h/8);if(k===7)continue;for(let j=0;j<n;j++){x+=zz(f.g[i++]);y+=zz(f.g[i++]);if(k===1){c=[];g.push(c)}c.push([x/Q.e,y/Q.e])}}o.push({a:a,g:g})})});return o}
// sıkışıklık bu yolda ve bu yönde mi: noktalarının çoğu yol çizgisine çok yakın, km gidiş yönünde artıyor. Yan yol, üst geçit ve karşı yön elenir
function trEsle(g,z){const q=[];g.forEach((p,i)=>{const o=g[i-1],n=o?Math.max(1,Math.ceil(mt(o,p)/.05)):1;for(let j=1;j<=n;j++)q.push(o?[o[0]+(p[0]-o[0])*j/n,o[1]+(p[1]-o[1])*j/n]:p)});let u=0;for(let i=1;i<g.length;i++)u+=mt(g[i-1],g[i]);
 const y=q.map(p=>DK.iz(p)).filter(x=>x&&!x.kb&&x.m<TRM[z]);if(y.length<2||y.length<q.length*.6)return null;const a=y[0].k,b=y[y.length-1].k;return b-a>u*.5&&b-a<u*2+.3?{a:a,b:b}:null}
// aynı kayıt birkaç karede parça parça gelir: birleştirilir, gecikmesi bir kez sayılır. Üst üste binen iki kayıttan gecikmesi büyük olan kalır; bağlantı yolu (_link) ancak kapı önünde sayılır
function trTopla(h,kp){const g={};h.forEach(x=>{const o=g[x.id]=g[x.id]||[],y=o.find(y=>x.a<=y.b+1&&x.b>=y.a-1);if(y){y.a=Math.min(y.a,x.a);y.b=Math.max(y.b,x.b);y.s=Math.max(y.s,x.s);y.m=Math.max(y.m,x.m)}else o.push(Object.assign({},x))});
 const l=[];Object.values(g).forEach(o=>{o.sort((x,y)=>x.a-y.a);const t=o[0];t.b=o.length>1?Math.max(...o.map(y=>y.b-y.a<20?y.b:t.b)):t.b;l.push(t)});
 const r=[];l.filter(x=>!x.bag||kp.some(b=>b&&x.b>b.k-9&&x.a<b.k+1)).sort((x,y)=>y.s-x.s||y.m-x.m||(y.b-y.a)-(x.b-x.a)).forEach(x=>{if(!r.some(y=>Math.min(x.b,y.b)-Math.max(x.a,y.a)>.3*Math.max(.05,Math.min(x.b-x.a,y.b-y.a))))r.push(x)});return r.sort((x,y)=>x.a-y.a)}
// sunucudan en çok 40 kare birden; yanıt: her kare için 4 bayt uzunluk + kare, 0xFFFFFFFF alınamadı
function trIs(l){const c=new AbortController(),z=setTimeout(()=>c.abort(),25000);return fetch(SRV+"/v1/trafik",{method:"POST",headers:{"content-type":"text/plain"},body:JSON.stringify({k:l}),signal:c.signal,credentials:"omit",referrerPolicy:"no-referrer"}).then(r=>r.ok?r.arrayBuffer():{s:r.status}).then(b=>{if(b.s)return b;const v=new DataView(b),o=[];let p=0;l.forEach(()=>{const n=v.getUint32(p);p+=4;if(n===0xffffffff)o.push(null);else{o.push(new Uint8Array(b,p,n));p+=n}});return{o:o}}).catch(()=>({s:0})).then(r=>{clearTimeout(z);return r})}
async function trAl(){if(trM||!DK||DK.an!==dkAn(R))return;const an=DK.an;trM=1;trYaz();try{const K=trKare(),h=[],ek=new Set;let red=0,ok=0;
  for(let i=0;i<K.l.length;i+=40){const l=K.l.slice(i,i+40),r=red?{s:red}:await trIs(l);if(!trIzin)return;if(!r.o){if(r.s===404||r.s===429)red=r.s;l.forEach(t=>ek.add(t));continue}
   for(let j=0;j<l.length;j++){const t=l[j].split("/").map(Number);if(!r.o[j]){ek.add(l[j]);continue}ok++;await new Promise(s=>setTimeout(s,0));/* telefon takılmasın */if(!DK||DK.an!==an)return;
    try{trCoz(r.o[j]).forEach(f=>{const y=f.a;if(!Object.keys(y).some(k=>/^icon_category/.test(k)&&y[k]==="jam"))return;f.g.forEach(g=>{const e=trEsle(g.map(n=>trP(t[1]+n[0],t[2]+n[1],t[0])),t[0]);if(e)h.push({id:String(y.id),a:e.a,b:e.b,s:Math.max(0,+y.delay_in_seconds||0),m:trBuyuk[y.magnitude_of_delay]||1,bag:/_link$/.test(y.road_category||"")})})})}catch(x){ek.add(l[j])}}}
  if(!ok&&K.l.length){trH=red?3:1;return}
  K.kp.forEach(b=>{if(b)b.ek=[...b.l].some(t=>ek.has(t))});trH=0;TR={an:an,t:Date.now(),l:trTopla(h,K.kp),ek:ek.size>0,kp:K.kp,z:K.z}}finally{trM=0;trS=Date.now();trYaz();if(yd.open)hKur();if(DK&&R&&DK.an===dkAn(R)&&DK.an!==an)trTur()}}
const trVar=()=>trIzin&&TR&&R&&TR.an===dkAn(R)&&Date.now()-TR.t<TRE?TR:null;
// yol ekranı açıkken 10 dakikada bir yenilenir; alınamadıysa 2 dakika sonra yeniden denenir
function trTur(hep){if(!trIzin||!yd.open||!R||bNo&&!NAS)return;/* NAS kapalıyken Kuzey Amerika kareleri istenmez: canlı sunucu henüz kabul etmiyor olabilir */if(TR&&!trVar()){TR=null;trYaz();hKur()}if(document.hidden||navigator.onLine===false||!DK||DK.an!==dkAn(R)){trYaz();return}const v=trVar();if(hep||!v&&(!trH||Date.now()-trS>12e4)||v&&Date.now()-v.t>TRO&&Date.now()-trS>12e4)trAl();else trYaz()}
/* ekran */
const trSn=s=>sureY(Math.max(1,Math.round(s/60))),trKm=x=>{const u=Math.max(.1,x.b-x.a);return nf(u,u<9.95?1:0)},trBoy=x=>e(d(x.s?U.t_sat:U.t_uzn,{u:trKm(x),d:x.s?trSn(x.s):""}));
const trNk=k=>{const p=DK.p;let i=p.findIndex(q=>q[2]>=k);if(i<1)i=1;const a=p[i-1],b=p[i],t=b[2]>a[2]?Math.max(0,Math.min(1,(k-a[2])/(b[2]-a[2]))):0;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
const trSat=x=>{if(x.y===undefined&&P)x.y=iskele(trNk((x.a+x.b)/2));return`<li><i style="background:${TRR[x.m]}"></i><span><b>${e(d(U.t_km,{k:nf(Math.round(x.a))}))}${x.y?VR+e(x.y):""}</b> <small>${e(U["t_"+x.m])}${VR}${trBoy(x)}</small></span></li>`};
const trKr=`<p class="y-lead y-kuc" dir="ltr">©TomTom, ©OpenStreetMap</p>`,trBt=(q,t)=>`<button type="button" class="y-btn" data-tr="${q}">${e(t)}</button>`;
const trDur=()=>trM&&!trVar()?U.t_yuk:trH===3?U.t_dur:trH||navigator.onLine===false?U.t_net:U.t_yuk;
// kapıya giden yol: kapıdan önceki 9 km
function trKp(i){const v=trVar(),a=R.ulke[i].i;if(TRYOK.indexOf(a)>=0)return`<p>${e(U.t_kapu)}</p>`;if(!v)return`<p>${e(trDur())}</p>`;const b=v.kp[i];if(!b)return`<p>${e(U.t_kapu)}</p>`;const l=v.l.filter(x=>x.b>b.k-9&&x.a<b.k+1);
 return(l.length?l.map(x=>`<p><b class="y-trk" style="--r:${TRR[x.m]}">${trBoy(x)}</b></p>`).join(""):`<p>${e(b.ek?U.t_kape:U.t_kapy)}</p>`)+(l.length&&b.ek?`<p>${e(U.t_ek)}</p>`:"")}
function trKapiK(i){const a=R.ulke[i].i,b=R.ulke[i+1].i;if(sch(a)&&sch(b)||feri().some(f=>f.from===a&&f.to===b))return"";if(!trIzin)return trBt("git",U.t_ask);return`<div class="y-box" id="y-trk" data-i="${i}">${trKapiI(i)}</div>`}
const trKapiI=i=>{const v=trVar();return`<b>${e(U.t_kapi)}</b>${trKp(i)}${v?`<p class="y-kuc">${e(d(U.t_al,{t:saat(v.t)}))}</p>`:""}<p class="y-kuc">${e(U.t_kapn)}</p>${trKr}`};
// ilk ekranda tek düğme; basılınca neyin gittiği ve koşullar açılır, istek ancak ikinci düğmeyle başlar
function trIc(){if(!trIzin&&!trSor)return trBt("sor",U.t_ac);if(!trIzin)return`<b>${e(U.t_bas)}</b><p>${e(U.t_ac2)}</p><details><summary>${e(U.s_kos)}</summary><p>${e(U.t_kos1)}</p><ul>${U.t_kos2.map(m=>`<li>${e(m)}</li>`).join("")}</ul><p><a href="/${L}/gizlilik/">${e(U.s_giz)}</a></p></details>${trBt("ac",U.t_ac)}`;
 const v=trVar(),yok=tekU().filter(c=>TRYOK.indexOf(c)>=0),alt=`<div class="y-iki">${trBt("yen",U.t_yen)}${trBt("kap",U.t_kap)}</div>`,uy=yok.length?`<p>${e(d(U.t_ulk,{u:yok.map(ad).join(VR)}))}</p>`:"";
 if(!v)return`<b>${e(U.t_bas)}</b><p>${e(trDur())}</p>${uy}${alt}`;
 const t=v.l.reduce((q,x)=>q+x.s,0),kd=v.l.filter(x=>!v.kp.some((b,i)=>b&&TRYOK.indexOf(R.ulke[i].i)<0&&x.b>b.k-9&&x.a<b.k+1)),en=kd.slice().sort((x,y)=>y.s-x.s||y.m-x.m).slice(0,3),ilk=kd.filter(x=>en.indexOf(x)>=0),kal=kd.filter(x=>en.indexOf(x)<0);
 const kp=v.kp.map((b,i)=>b?`<div class="y-t"><b>${e(R.kapi[i]?R.kapi[i].ad:ad(R.ulke[i].i)+" – "+ad(R.ulke[i+1].i))}</b><em>${e(U.t_kapi)}</em>${trKp(i)}</div>`:"").join("");
 return`<b>${e(U.t_bas)}</b><p class="y-kuc">${e(trM?U.t_yuk:d(U.t_al,{t:saat(v.t)}))}</p>${trH&&!trM?`<p>${e(trDur())}</p>`:""}${v.l.length?t?`<p>${e(d(U.t_top,{d:trSn(t)}))}</p>`:"":v.ek?"":`<p>${e(U.t_yok)}</p>`}${kp}${kp?`<p class="y-kuc">${e(U.t_kapn)}</p>`:""}${ilk.length?`<ul class="y-trl">${ilk.map(trSat).join("")}</ul>`:""}${kal.length?`<details><summary>${e(U.t_cok)} (${nf(kal.length)})</summary><ul class="y-trl">${kal.map(trSat).join("")}</ul></details>`:""}
 ${v.ek?`<p>${e(U.t_ek)}</p>`:""}${uy}<p class="y-kuc">${v.z<11?e(U.t_uz)+" ":""}${e(U.t_not)}</p>${trKr}${alt}`}
const trKutu=()=>`<div class="y-box${trIzin||trSor?"":" y-tr0"}" id="y-tr">${trIc()}</div>`;
function trYaz(){if(!yd.open||!R)return;const n=$("y-tr"),k=$("y-trk"),o=document.activeElement,q=o&&o.dataset&&o.dataset.tr,ac=n&&n.querySelector("details[open]");if(n){const h=trIc();if(n._h!==h){n._h=h;n.innerHTML=h;n.classList.toggle("y-tr0",!trIzin&&!trSor);if(ac&&n.querySelector("details"))n.querySelector("details").open=true;if(q){const b=n.querySelector(`[data-tr="${q}"]`);if(b)b.focus({preventScroll:true})}}}if(k)k.innerHTML=trKapiI(+k.dataset.i)}
yerBekle.push(()=>trYaz());
// haritada: yol çizgisinin sıkışık parçası, beyaz kenarlı
const trCiz=()=>{const v=trVar();if(!v||!DK||DK.an!==v.an)return[];return v.l.map(x=>({r:TRR[x.m],y:[trNk(x.a)].concat(DK.p.filter(q=>q[2]>x.a&&q[2]<x.b),[trNk(x.b)])})).sort((x,y)=>TRR.indexOf(x.r)-TRR.indexOf(y.r))};
yd.addEventListener("click",x=>{const b=x.target.closest("[data-tr]");if(!b)return;const q=b.dataset.tr;
 if(q==="sor"){trSor=1;trYaz();const n=yd.querySelector('#y-tr [data-tr="ac"]');n.focus({preventScroll:true})}
 else if(q==="ac"){trIzin=1;trH=0;try{localStorage.setItem("vt-yol-trafik","1")}catch(z){}yerYukle();trYaz();trTur(1);const n=yd.querySelector('#y-tr [data-tr="yen"]');if(n)n.focus({preventScroll:true})}
 else if(q==="kap"){trIzin=trSor=0;TR=null;trH=0;try{localStorage.removeItem("vt-yol-trafik")}catch(z){}trYaz();hKur();const n=yd.querySelector('#y-tr [data-tr="sor"]');if(n)n.focus({preventScroll:true})}
 else if(q==="yen"){if(Date.now()-trS>2e4||trH)trTur(1)}
 else{trSor=1;ozet();const n=$("y-tr");n.scrollIntoView({block:"start"});n.querySelector('[data-tr="ac"]').focus({preventScroll:true})}});
