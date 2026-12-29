/* ---- yol durakları ve "Yolda kaldım" (veri: kaynak/yol/durak/bagla.py) ----
   İndirilen dosyalar yalnız seçilen yola göredir; konum hiçbir isteğe girmez, uzaklık ve taraf telefonda hesaplanır.
   DK: yolun durakları {p: gerçek yol noktaları [boylam, enlem, km], c: duraklar, ...}; DS: bu ekranın seçimleri (localStorage vt-yol-durak). */
let DK=null,DKh=0,DKm=null;
const DS={hk:0,mod:"u",tur:"e",mr:"",hiz:0,lpg:0,ucz:0,yon:0,cev:"eslc",n:8,bas:0};
{const x=oku("vt-yol-durak");if(x)for(const k of["hk","mod","tur","mr","hiz","lpg","ucz","yon","cev"])if(typeof x[k]===typeof DS[k])DS[k]=x[k]}
const dkSak=()=>{try{localStorage.setItem("vt-yol-durak",JSON.stringify({hk:DS.hk,mod:DS.mod,tur:DS.tur,mr:DS.mr,hiz:DS.hiz,lpg:DS.lpg,ucz:DS.ucz,yon:DS.yon,cev:DS.cev}))}catch(x){}};
let DY="/veri/yol/durak/";const flr=Math.floor;
// Yayında durak ve kasaba yolu dosyaları yalnız .gz olarak durur (site paketi sınırı; kaynak/yayin/sikistir.js dosyaları sıkıştırır ve VGZ'yi 1 yapar).
// Depoda ve yerelde VGZ=0: .json okunur. Önbellek anahtarı ("vt-yol") her iki durumda da .json adıdır, içeriği açılmış hâlidir: eski internetsiz kayıtlar geçerli kalır.
const VGZ=0;
let gzY=null;const gzYedek=()=>gzY||(gzY=new Promise((t,h)=>{const s=document.createElement("script");s.src="/app/gunzip-0.8.2.js";s.onload=()=>t(window.fflate);s.onerror=()=>{gzY=null;h(0)};document.head.appendChild(s)}));// eski tarayıcı (iOS 16.3 ve öncesi)
const gzAc=b=>{const u=new Uint8Array(b);if(u[0]!==31||u[1]!==139)return b;return"DecompressionStream"in window?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():gzYedek().then(f=>f.gunzipSync(u))};
const vAl=(x,o)=>VGZ&&(x.indexOf(DY)===0||x.indexOf(YAN)===0)?fetch(x+".gz",o).then(r=>r.ok?r.arrayBuffer().then(gzAc).then(b=>new Response(b,{headers:{"content-type":"application/json"}})):r):fetch(x,o);
// şehir ya da köy bir kenarı bölmüşse (rota.js, bagla) asıl kenar
const dkAsil=j=>A.e[A.e[j][6]?A.e[j][6][0]:j];
// kasaba yolu (rota.js karoEkle): durak dosyasının adı; büyük şehirler arası uzun parçalar (ana) ilk uçlarına göre 2 derecelik dosyalarda
const dkKare=(j,x)=>{const z=A.kz&&A.kz[j];return z?z[0]==="ana"?"a"+flr(A.d[2*x[0]+1]/200)*2+"_"+flr(A.d[2*x[0]]/200)*2:z[0]:""};
// yolun geçtiği kareler: yol dosyaları ağ kenarının ilk ucuna göre, durak dosyaları yolun 15 km çevresine göre
function durakDosya(r){r=r||R;if(!r||!r.kenar)return[];const s={};r.kenar.forEach(q=>{const x=dkAsil(q[0]),j=A.e[q[0]][6]?A.e[q[0]][6][0]:q[0];if(x[4]>1)return;if(A.kz&&A.kz[j]){s[DY+"n-"+dkKare(j,x)+".json"]=1;return}if(j>=A.n0)return;/* ada yollarının yol dosyası yok */s[DY+"y-"+flr(A.d[2*x[0]+1]/200)*2+"_"+flr(A.d[2*x[0]]/200)*2+".json"]=1});
 r.ulke.forEach(u=>u.yol.forEach((p,i,a)=>{if(p[2])i=0;const n=i?Math.max(1,Math.ceil(Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])/.2)):1;for(let j=1;j<=n;j++){const x=i?a[i-1][0]+(p[0]-a[i-1][0])*j/n:p[0],y=i?a[i-1][1]+(p[1]-a[i-1][1])*j/n:p[1];[-.14,.14].forEach(v=>[-.2,.2].forEach(w=>{const k=flr(y+v)+"_"+flr(x+w);if(V.dk&&V.dk.k.indexOf(k)>=0)s[DY+"d-"+k+".json"]=1;if(V.dk&&V.dk.o&&V.dk.o.indexOf(k)>=0)s[DY+"o-"+k+".json"]=1}))}}));return[DY+"liste.json"].concat(Object.keys(s))}
// internetsiz kayda eklenir: yolun geçtiği yerlerin öteki yol dosyaları. Aynı yolu ana ağdan, uzun parçadan ya da kasaba karesinden izleyen eşit uzunlukta yollar vardır; oturumda başka karelerle hesaplanmışsa internetsiz açılışta öteki seçilebilir ve durakları kayıtsız kalırdı
function durakYan(l){const s={},yk=V.dk&&V.dk.yok||[],ek=k=>{const f=DY+k+".json";if(yk.indexOf(k)<0&&l.indexOf(f)<0)s[f]=1};l.forEach(x=>{const m=x.match(/\/d-(-?\d+)_(-?\d+)\.json$/);if(!m)return;const k=flr(m[1]/2)*2+"_"+flr(m[2]/2)*2;ek("y-"+k);ek("n-a"+k);if(l.indexOf(YAN+m[1]+"_"+m[2]+".json")>=0)ek("n-"+m[1]+"_"+m[2])});return Object.keys(s)}
const dkAl=x=>("caches"in window?caches.open("vt-yol").then(k=>k.match(x)).catch(()=>null):Promise.resolve(null)).then(m=>m||vAl(x)).then(r=>{if(!r.ok)throw 0;return r.json()});
// d, y ve o dosyaları aynı listeden olmalı (g damgası): ay içinde liste yenilenince telefonda eskiyle yeni karışabilir
const dkAyni=l=>l.every(q=>q[1].g===l[1][1].g||/liste\.json$/.test(q[0]));
const dkAn=r=>r.kenar.map(q=>q[0]+(q[1]?"":"-")).join();
function durakYukle(){if(!R||!R.kenar)return;const r=R,an=dkAn(r);if(DKh===1&&DKm===an||DK&&DK.an===an)return;DK=null;DKh=1;DKm=an;DS.n=8;DS.bas=0;
 const ds=durakDosya(r);Promise.all(ds.map(x=>dkAl(x).then(j=>[x,j]))).then(l=>l.length<2||dkAyni(l)?l:Promise.all(ds.map(x=>vAl(x,{cache:"no-cache"}).then(q=>{if(!q.ok)throw 0;return q.json()}).then(j=>[x,j]))).catch(()=>l)).then(l=>{if(DKm!==an)return;DK=dkKur(r,l,an);DKh=2;dkTaze();if(yd.open&&(acil||S.t!=="r"))hKur();if(TRF)trTur()}).catch(()=>{if(DKm!==an)return;DKh=0;DKm=null;dkTaze(1)})}
const dkTaze=h=>{if(R&&(acil===2||!acil&&S.t==="r")){const y=$("y-kay").scrollTop;if(h){const n=$("yr-ic");if(n)n.innerHTML=`<div class="y-box w"><p>${e(U.r_yuky)}</p></div>`;return}ciz();$("y-kay").scrollTop=y}};
const mt=(a,b)=>{const k=Math.cos((a[1]+b[1])/2*Math.PI/180);return Math.hypot((a[0]-b[0])*k,a[1]-b[1])*111.2};
const dkKes=(g,G,p)=>{let m=1e9,o=0;const k=Math.cos(p[1]*Math.PI/180);for(let i=1;i<g.length;i++){const a=g[i-1],b=g[i],x=(b[0]-a[0])*k,y=b[1]-a[1],u=(p[0]-a[0])*k,v=p[1]-a[1],t=Math.max(0,Math.min(1,(u*x+v*y)/(x*x+y*y||1))),h=Math.hypot(u-t*x,v-t*y);if(h<m){m=h;o=G[i-1]+t*(G[i]-G[i-1])}}return o};
// ek bilgi: yt (üreticinin kendi listesi) marka süzgecinde de sayılır
const dkEk=(x,y)=>{const z=Object.assign({},x,y);if(z.yt)z.r=z.yt.concat((z.r||[]).filter(k=>z.yt.indexOf(k)<0));return z};
function dkKur(r,l,an){const D={},Y={},OV={},ls=l[0][1];l.slice(1).forEach(q=>{const m=q[0].match(/\/([dyon])-(.*)\.json$/);if(m[1]==="d")D[m[2]]=q[1];else if(m[1]==="o")OV[m[2]]=q[1];else if(m[1]==="n"){D[m[1]+m[2]]={g:q[1].g,m:[],b:[0,0],s:q[1].s};/* d dosyasında olmayan adsız otoparklar */const a=/^a/.test(m[2])?"ana":m[2];for(const i in q[1].e)Y[a+":"+i]={v:q[1].e[i],k:q[1].k,g:q[1].g,n:m[1]+m[2]}}else Object.assign(Y,Object.fromEntries(Object.entries(q[1].e).map(z=>[z[0],{v:z[1],k:q[1].k,g:q[1].g}])))});
 const c=[],no={},al=k=>{if(no[k])return no[k];const m=k.split(":"),d=D[m[0]];if(!d)return null;const s=d.s[+m[1]],b=d.b||m[0].split("_"),ay=d.b?"z"+s[1]+","+s[2]:k;if(no[ay])return no[k]=no[ay];/* iki karede yazılı aynı otopark */const o=OV[m[0]],ek=o&&o.g===d.g&&o.e[m[1]];return no[k]=no[ay]={t:s[0],p:[+b[1]+s[1]/1e5,+b[0]+s[2]/1e5],ad:s[3]<0?"":d.m[s[3]],x:ek?dkEk(s[4],ek):dkEk(s[4]),k:null,f:0}};
 const gor=new Set;Object.keys(D).forEach(k=>D[k].s.forEach((s,i)=>{const z=al(k+":"+i);if(!gor.has(z)){gor.add(z);c.push(z)}}));
 // Overture kayıtları (o-*.json): yolun hangi tarafında oldukları bilinmez, uzaklıkları yola göre ölçülür
 Object.keys(OV).forEach(k=>{const b=k.split("_");OV[k].s.forEach(s=>c.push({t:s[0],p:[+b[1]+s[1]/1e5,+b[0]+s[2]/1e5],ad:OV[k].m[s[3]],x:dkEk(s[4]),k:null,f:0,o:1}))});
 // yol: gerçek çizgi; yola oturmayan kenarda kaba çizgi ve "taraf bilinmiyor"
 let kop=0;const p=[],ONC={3:0,1:1,5:2,0:3,2:4,4:5};let km=0,ek=0;const uk=[];let su=null;
 r.kenar.forEach(q=>{const x=A.e[q[0]],ul=A.u[x[3]];if(x[4]>1){su=null;kop=1;return}if(ul!==su){uk.push([ul,km]);su=ul}
  const aj=x[6]?x[6][0]:q[0],z=Y[A.kz&&A.kz[aj]?A.kz[aj].join(":"):aj],v=z&&z.v,yo=v&&v[q[1]?2:3];let g=[];if(v&&v[0].length){let a=v[0][0],b=v[0][1];g.push([a/1e4,b/1e4]);for(let i=2;i<v[0].length;i+=2){a+=v[0][i];b+=v[0][i+1];g.push([a/1e4,b/1e4])}}
  else{let a=A.d[2*x[0]],b=A.d[2*x[0]+1];g.push([a/100,b/100]);for(let i=0;i<x[5].length;i+=2){a+=x[5][i];b+=x[5][i+1];g.push([a/100,b/100])}g.push([A.d[2*x[1]]/100,A.d[2*x[1]+1]/100])}
  if(!q[1])g.reverse();let u=0,b0=0,b1=1e9;let G=[0];for(let i=1;i<g.length;i++){u+=mt(g[i-1],g[i]);G.push(u)}
  // bölünmüş kenar: asıl yolun yalnız iki ucu arasındaki parçası
  if(v&&v[0].length&&x[6]){const w=x[6],bs=q[1]?w[1]:1-w[2],sn=q[1]?w[2]:1-w[1],D2=n=>[A.d[2*n]/100,A.d[2*n+1]/100];b0=bs>0?dkKes(g,G,D2(q[1]?x[0]:x[1])):0;b1=sn<1?dkKes(g,G,D2(q[1]?x[1]:x[0])):u;if(b1<b0)b1=b0;
   const ar=k=>{let i=1;while(i<G.length-1&&G[i]<k)i++;const t=G[i]>G[i-1]?(k-G[i-1])/(G[i]-G[i-1]):0;return[g[i-1][0]+(g[i][0]-g[i-1][0])*t,g[i-1][1]+(g[i][1]-g[i-1][1])*t]};
   const ic=g.map((a,i)=>[a,G[i]]).filter(z=>z[1]>b0&&z[1]<b1),y=[[ar(b0),b0]].concat(ic,[[ar(b1),b1]]);g=y.map(z=>z[0]);G=y.map(z=>z[1]-b0);u=b1-b0}
  if(yo)for(let i=0;i<yo.length;i+=4){const kk=yo[i+2]/10-b0;if(kk<-.05||kk>u+.3)continue;const kr=yo[i]<0?z.n:z.k[yo[i]],s=D[kr]&&D[kr].g===z.g?al(kr+":"+yo[i+1]):null;if(!s)continue;const w=yo[i+3];if(s.k===null||ONC[w]<ONC[s.f]){s.k=km+Math.max(0,Math.min(kk,u));s.f=w}}else ek+=u;
  {const o=p[p.length-1],yk=o&&o[4]===r.kenar&&!kop&&mt(o,g[0])<10;g.forEach((a,i)=>p.push([a[0],a[1],km+G[i],i||yk?1:0,r.kenar,i&&!(v&&v[0].length)?A.x&&A.x[aj]?2:1:0]));kop=0}km+=u});
 // Adalarda ve Monako'da (p[5]=2), yani ada.json yollarında; anakaranın kasaba yollarında değil, duraklar yola bağlanmamıştır: yakıt, otopark ve dinlenme de 1,5 km'ye kadar uzaklığıyla listelenir, taraf yazılmaz
 // yoldan en çok 3 km uzaktaki yerler: yolun parçaları 0,05 derecelik karelere bölünür
 const K={},ka=(x,y)=>flr(x/.05)+"_"+flr(y/.05);for(let i=1;i<p.length;i++)if(p[i][3]){const a=p[i-1],b=p[i],n=Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))/.04)||1;for(let j=0;j<=n;j++){const h=ka(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n);(K[h]=K[h]||new Set).add(i)}}
 const O={p:p,c:c,an:an,km:km,ek:ek,uk:uk,t:ls.t,ot:ls.ot,et:ls.et,rt:ls.rt,nt:ls.nt,K:K};
 O.iz=q=>{let en=null,kb=0,m=1e9;const X=flr(q[0]/.05),Y0=flr(q[1]/.05),k=Math.cos(q[1]*Math.PI/180),gor={};for(let a=-2;a<3;a++)for(let b=-1;b<2;b++)(K[(X+a)+"_"+(Y0+b)]||[]).forEach(i=>{if(gor[i])return;gor[i]=1;const s=p[i-1],w=p[i],x=(w[0]-s[0])*k,y=w[1]-s[1],u=(q[0]-s[0])*k,v=q[1]-s[1],t=Math.max(0,Math.min(1,(u*x+v*y)/(x*x+y*y||1))),h=Math.hypot(u-t*x,v-t*y)*111.2;if(h<m){m=h;en=s[2]+t*(w[2]-s[2]);kb=w[5]}});return en===null?null:{k:en,m:m,kb:kb}};
 return O}
// yoldan ölçülen uzaklık yalnız gerektiğinde, tür tür hesaplanır
const dkIz=s=>{if(s.iz===undefined)s.iz=s.k===null?DK.iz(s.p):{k:s.k,m:DK.iz(s.p)?DK.iz(s.p).m:0};return s.iz};
const DTUR=["e","f","p","d","s","l","c"];
// tür ve seçimlere uyuyor mu; kal: "Yolda kaldım" ekranındaki sorun
const dkUy=(s,t,sc)=>{const x=s.x,m=moto();if(t==="c"){if(s.t!=="c"&&!x.c)return false}else if(t==="l"){if(s.t!=="l"&&!(s.t==="s"&&x.l))return false}else if(t==="a"){if(!x.a)return false}else if(t==="q"){if(!x.q)return false}else if(s.t!==t)return false;
 if((t==="s"||t==="l"||t==="q")&&s.t==="s"&&(m?!x.m:x.m===1))return false;if(t==="p"&&!m&&x.m)return false;
 if(!sc)return true;if(t==="e"&&DS.hiz&&!(x.g>=50))return false;if(t==="f"&&DS.lpg&&!/l/.test(x.y||""))return false;if(t==="p"&&DS.ucz&&x.u!==0)return false;
 if(t==="s"&&DS.mr&&(DS.mr==="-"?!!(x.r||s.o&&!x.oz):!(x.r&&x.r.indexOf(DS.mr)>=0)))return false;return true};
const yonU=(a,b)=>U.r_yon[Math.round((Math.atan2((b[0]-a[0])*Math.cos(a[1]*Math.PI/180),b[1]-a[1])*180/Math.PI+360)/45)%8];
const yolU=k=>k<.95?d(U.r_yolm,{k:nf(Math.max(10,Math.round(k*100)*10))}):d(U.r_yolk,{k:nf(k,k<10?1:0)});
// kasabadan ana yola bağlantının gerçek çizgisi yoksa uzaklık yola değil, kalkış ya da varış yerine ölçülür
const ucY=p=>{const x=[[R.a,R.ulke[0].yol[0]],[R.b,R.ulke[R.ulke.length-1].yol.slice(-1)[0]]].map(u=>[u[0].ad,mt(p,u[1])]).sort((a,b)=>a[1]-b[1])[0];return x[1]<8?iz(x[0])+IKI+kmY(x[1]):""};
const kmY=k=>k<.95?d(U.r_kusm,{k:nf(Math.max(10,Math.round(k*100)*10))}):d(U.r_kus,{k:nf(k,k<10?1:0)});
const navA=p=>{const q=p[1].toFixed(5)+","+p[0].toFixed(5),a=navigator.userAgent;return/iPhone|iPad|Macintosh/.test(a)?"https://maps.apple.com/?q="+q+"&ll="+q:/Android/.test(a)?"geo:"+q+"?q="+q:"https://www.openstreetmap.org/?mlat="+p[1].toFixed(5)+"&mlon="+p[0].toFixed(5)+"#map=17/"+p[1].toFixed(5)+"/"+p[0].toFixed(5)};
const SOKT={c:"CCS",t:"Type 2",d:"CHAdeMO",s:"Tesla"};
function dkBilgi(s){const x=s.x,o=[];if(s.t==="e"){if(x.g)o.push(d(U.r_kw,{n:nf(x.g)}));if(x.s)o.push(x.s.split("").map(k=>SOKT[k]).join(" + "));if(x.sk)o.push(d(U.r_sok,{n:nf(x.sk)}));else if(x.k)o.push(d(U.r_arac,{n:nf(x.k)}));if("u"in x)o.push(x.u?U.r_ucr:U.r_ucz);if(x.m)o.push(U.r_mus)}
 else if(s.t==="f"){if(/l/.test(x.y||""))o.push(U.r_lpg);if(/c/.test(x.y||""))o.push(U.r_cng)}
 else if(s.t==="p"){if(x.m)o.push(U.r_mp);o.push(x.u>0?U.r_ucr:x.u===0?U.r_ucz:U.r_ucy);if(x.k)o.push(d(U.r_arac,{n:nf(x.k)}));if(x.b)o.push(U.r_kap);if(x.y)o.push(d(U.r_yuk,{n:nf(x.y,1)}))}
 else if(s.t==="d"){if(x.g)o.push(U.r_tes);if(x.w)o.push(U.r_wc)}
 else{if(s.t==="c"&&s.o)o.push(U.r_cara);if(s.t==="s"){o.push(x.yt?d(U.r_ytk,{m:x.yt.join(VR)}):x.r?(x.y?U.r_bay:U.r_mser)+": "+x.r.join(VR):s.o&&!x.oz?"":U.r_oz)}if(x.m)o.push(U.r_mm);if(x.c&&s.t!=="c")o.push(U.r_hc);if(x.l)o.push(U.r_hl);if(x.q)o.push(U.r_hq);if(x.a)o.push(U.r_ha)}
 if(x.h)o.push(U.r_24);return o.filter(Boolean)}
const dkRenk=s=>s.k===null||!s.f?"#0b5cad":s.f===2||s.f===4?"#8a4a00":"#0b7550";
const TARAF={3:["ok","r_keno"],1:["ok","r_ken"],0:["","r_yan"],2:["w","r_kar"],4:["w","r_karo"],5:["ok","r_karg"]};
// bir yerin adı, uzaklığı, bilgisi ve bağlantıları: listede ve haritadaki kutucukta aynı. Bilinmeyen bilgi yazılmaz
function dkIc(s){const z=dkIz(s)||{k:0,m:0},t=s.k!==null?TARAF[s.f]:null,uz=[],bl=dkBilgi(s);
 if(s.g!==undefined)uz.push(kmY(s.g)+(s.g>.05?VR+yonU(yer.p,s.p):""));else if(s.k===null&&z.kb&&ucY(s.p))uz.push(ucY(s.p));else{const k=Math.max(0,z.k-(DS.yk>=0?DS.yk:0));if(k>=1||s.k!==null)uz.push(d(DS.yk>=0?U.r_sonra:U.r_kalk,{k:nf(k,k<9.95&&k>=.05?1:0)}));if(s.k===null)uz.push(z.m<.15?U.r_tbil:yolU(z.m))}
 return`<b><bdi>${e(s.ad||U.r_adsiz)}</bdi></b><span>${e(uz.join(" · "))}</span>${t?`<span class="yr-t ${t[0]}">${e(U[t[1]])}</span>`:""}${bl.length?`<small>${e(bl.join(" · "))}</small>`:""}${cbYaz(s)}${s.x.t?`<small>${e(U.r_uct)} <bdi>${e(s.x.t)}</bdi></small>`:""}<span class="yr-a"><a href="${e(navA(s.p))}" ${/^geo/.test(navA(s.p))?"":'target="_blank" rel="noopener"'}>${e(U.r_ac)}</a>${cbIsl(s)}${s.x.n?`<a href="tel:${e(s.x.n.replace(/[^\d+]/g,""))}">${e(U.r_ara.split("{n}")[0])}<bdi dir="ltr">${e(s.x.n)}</bdi>${e(U.r_ara.split("{n}")[1])}</a>`:""}</span>`}
const dkSatir=(s,i)=>`<li class="yr-s" id="yr-${i}"><span class="yr-no" style="background:${dkRenk(s)}">${nf(i)}</span><div>${dkIc(s)}</div></li>`;
// liste: yolda (km sırası) ya da konuma en yakın
function dkAra(t,sc,yakin){if(yakin){const l=[];DK.c.forEach(s=>{if(!dkUy(s,t,sc))return;s.g=mt(yer.p,s.p);if(s.g<=100)l.push(s)});return l.sort((a,b)=>a.g-b.g)}
 const bs=DS.yk>=0?DS.yk-.2:DS.bas?DK.uk[DS.bas][1]:0,l=[],yk=[];DK.c.forEach(s=>{delete s.g;if(!dkUy(s,t,sc))return;const z=dkIz(s);if(!z||s.k===null&&z.m>3||DS.yon&&s.k!==null&&(s.f===2||s.f===4)||z.k<bs)return;if(s.k!==null||DS.cev.indexOf(t)>=0||z.kb===2&&z.m<=1.5)l.push(s);else if(z.m<=1.5)yk.push(s)});/* yolun üstünde az yer varsa 1,5 km'ye kadar yakındakiler de, uzaklığıyla */if(l.length<8)l.push(...yk);const y=s=>s.iz.k+(s.k===null?s.iz.m:0);return l.sort((a,b)=>y(a)-y(b))}
function dkHarita(l,hep){if(!l.length)return"";const q=l.map(s=>s.p),yv=yer&&(l[0].g!==undefined||DS.yk>=0);if(yer&&(l[0].g!==undefined||DS.yk>=0))q.push(yer.p);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;q.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});
 const cx=(x0+x1)/2,cy=(y0+y1)/2,k=Math.cos(cy*Math.PI/180),W=368,Hh=280;let w=Math.max((x1-x0)*k*1.28,.012),h=Math.max((y1-y0)*1.4,.01);if(h/w<Hh/W)h=w*Hh/W;else w=h*W/Hh;const s=W/w,P=p=>[(p[0]-cx)*k*s+W/2,(cy-p[1])*s+Hh/2],f=n=>n.toFixed(1),ic=(p,z)=>p[0]>-z&&p[0]<W+z&&p[1]>-z&&p[1]<Hh+z;
 let ul="";Object.keys(H).forEach(c=>H[c].forEach(r=>{let x=r[0],y=r[1],a=1e9,b=-1e9,g=1e9,z=-1e9;const n=[[x,y]];for(let j=2;j<r.length;j+=2){x+=r[j];y+=r[j+1];n.push([x,y])}n.forEach(p=>{a=Math.min(a,p[0]);b=Math.max(b,p[0]);g=Math.min(g,p[1]);z=Math.max(z,p[1])});if(b/100<cx-w/k||a/100>cx+w/k||z/100<cy-h||g/100>cy+h)return;ul+=`<path d="M${n.map(p=>P([p[0]/100,p[1]/100]).map(v=>f(Math.max(-9e4,Math.min(9e4,v)))).join(" ")).join("L")}Z"/>`}));
 let yo="",on=null;DK.p.forEach((p,i)=>{const m=P(p),v=p[3]&&on&&(ic(m,60)||ic(on,60)||Math.hypot(m[0]-on[0],m[1]-on[1])>200);if(v){if(!yo||yo.slice(-1)==="|")yo=yo.slice(0,-1)+"M"+f(on[0])+" "+f(on[1]);yo+="L"+f(m[0])+" "+f(m[1])}else if(yo&&yo.slice(-1)!=="|")yo+="|";on=m});yo=yo.replace("|","");
 const sh=[];A.s.some((c,i)=>{const n=[A.d[2*c[1]]/100,A.d[2*c[1]+1]/100],m=P(n);if(ic(m,-24)&&!sh.some(z=>Math.hypot(z[0]-m[0],z[1]-m[1])<70))sh.push([m[0],m[1],BL[bNo].sh[i]?BL[bNo].sh[i].ad:""]);return sh.length>3});
 // ölçek çubuğu
 const kmp=W/(w*111.2),ol=[.1,.2,.5,1,2,5,10,20,50,100,200,500].filter(v=>v*kmp<110).pop()||.1,gy=[];
 const pn=l.map((q,i)=>{let m=P(q.p),t=0;while(t++<14&&gy.some(z=>Math.hypot(z[0]-m[0],z[1]-m[1])<21))m=[m[0]+(t%2?13:-9),m[1]+(t%3?-11:15)];m=[Math.max(13,Math.min(W-13,m[0])),Math.max(13,Math.min(Hh-13,m[1]))];gy.push(m);const g=P(q.p);return[g,m,i+1,dkRenk(q)]});
 return hKutu(`<svg class="y-map yr-m" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${e(d(U.r_hrt,{n:nf(l.length)}))}">${ul}<path d="${yo}" style="fill:none;stroke:#e0773a;stroke-width:4.5;stroke-linejoin:round;stroke-linecap:round"/><g class="y-et">${sh.filter(z=>!pn.some(q=>Math.abs(q[1][0]-z[0])<38&&Math.abs(q[1][1]-z[1]+13)<20)).map(z=>`<text x="${f(z[0])}" y="${f(z[1]-9)}" text-anchor="middle">${e(z[2])}</text>`).join("")}</g>${pn.map(z=>`<line x1="${f(z[0][0])}" y1="${f(z[0][1])}" x2="${f(z[1][0])}" y2="${f(z[1][1])}" stroke="${z[3]}" stroke-width="1.5"/>`).join("")}${pn.slice().reverse().map(z=>`<g data-yr="${z[2]}"><circle cx="${f(z[1][0])}" cy="${f(z[1][1])}" r="11" fill="${z[3]}" stroke="#fff" stroke-width="2"/><text x="${f(z[1][0])}" y="${f(z[1][1]+4)}" text-anchor="middle" class="yr-n">${nf(z[2])}</text></g>`).join("")}${yer&&(l[0].g!==undefined||DS.yk>=0)?(m=>`<circle cx="${f(m[0])}" cy="${f(m[1])}" r="7" fill="#111" stroke="#fff" stroke-width="3"/><g class="y-et"><text x="${f(m[0]+(m[0]>W/2?-11:11))}" y="${f(m[1]+18)}" text-anchor="${m[0]>W/2?"end":"start"}">${e(U.r_siz)}</text></g>`)(P(yer.p)):""}<g transform="translate(12 ${Hh-12})"><path d="M0-5V0H${f(ol*kmp)}V-5" style="fill:none;stroke:var(--i);stroke-width:1.5"/><g class="y-et"><text x="${f(ol*kmp+6)}" y="1">${nf(ol,ol<1?1:0)} km</text></g></g></svg>`,{an:["r",acil,hAn(),acil?KAL:DS.tur,DS.mod,DS.mr,l.length,l[0].p].join("|"),sinir:q,no:l,cok:hep.slice(l.length,3000),yer:yer&&yer.p,gz:!!yv})}
const yrDug=(a,v,t,on)=>`<button type="button" data-yr-${a}="${v}" aria-pressed="${!!on}">${e(t)}</button>`;
function dkListe(t,sc){const yk=DS.mod==="y"||!sc;if(yk&&!yer)return`<div class="y-box"><p>${e(U.r_kongerek)}</p></div>`;
 const l=dkAra(t,sc,yk),g=l.slice(0,DS.n);if(yk&&!DK.c.some(s=>mt(yer.p,s.p)<25))return`<div class="y-box w"><p>${e(U.r_uzak)}</p></div>`;
 if(yk&&!l.length)return`<div class="y-box${sc?"":" w"}"><p>${e(sc?U.r_hicy:U.r_hick)}</p></div>`;
 if(!l.length)return`<div class="y-box"><p>${e(sc&&(t==="e"&&DS.hiz||t==="f"&&DS.lpg||t==="p"&&DS.ucz||t==="s"&&DS.mr||DS.mod==="u"&&(DS.yon||DS.cev.indexOf(t)<0))?U.r_hicf:U.r_hic)}</p></div>`;
 // harita yakın olanları gösterir: yolda ilk sekiz yer çok yayılmışsa bile liste numaralarıyla aynı kalır
 return`${dkHarita(g,l)}<p class="y-lead">${e(d(U.r_say,{n:nf(l.length),m:nf(g.length)}))}</p>${t==="e"?cbKutu(g,yk):""}<ol class="yr-l">${g.map((s,i)=>dkSatir(s,i+1)).join("")}</ol>${l.length>g.length?`<button type="button" class="y-btn" data-r="cok">${e(U.r_cok)}</button>`:""}`}
const dkAlt=t=>`<details class="y-kay"><summary>${e(U.kay)}</summary><p>${t==="s"?e(U.r_yet)+" ":""}${e(U.r_kusn)} ${e(d(U.r_veri,{t:gun(DK.t)}))}${DK.ot?" "+e(d(U.r_veri2,{t:gun(DK.ot)})):""}${DK.et&&DK.uk.some(q=>q[0]==="TR")?" "+e(d(U.r_veri3,{t:gun(DK.et)})):""}${DK.rt&&DK.uk.some(q=>["DE","FR","NL"].indexOf(q[0])>=0)?" "+e(d(U.r_veri4,{t:gun(DK.rt)})):""}${DK.rt&&DK.c.some(s=>s.x&&s.x.f==="S")?" "+e(d(U.r_veri5,{t:gun(DK.rt)})):""}${DK.nt&&DK.uk.some(q=>q[0]==="NO"||q[0]==="SE")?" "+e(d(U.r_veri6,{t:gun(DK.nt)})):""}${DK.p.some(q=>q[5]===2)?" "+e(U.r_ada):""}${DK.ek>5?" "+e(d(U.r_eksik,{k:nf(Math.round(DK.ek))})):""}</p></details><p class="y-lead y-kuc"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">${e(U.r_lis)}</a>${DK.ot?` · <a href="/veri/yol/durak/KAYNAK.txt" target="_blank" rel="noopener">Overture Maps Foundation</a>`:""}</p>${t==="e"?cbKaynak():""}`;
const dkKonum=ek=>`<button type="button" class="y-btn${yer||ek?"":" go"}" data-r="konum">${e(yer?U.r_konyen:U.r_konal)}</button><p class="y-lead y-kuc" id="yr-k" role="status">${e(yerHata||(yer&&yer.z?d(U.r_kont,{t:new Intl.DateTimeFormat(LG,{hour:"2-digit",minute:"2-digit"}).format(yer.z)}):U.r_kong))}</p>`;
function dkYer(){DS.yk=-1;if(yer&&DK){const z=DK.iz(yer.p);if(z&&z.m<=2)DS.yk=z.k}}
E.r=()=>{dkYer();const t=DS.tur;let ic;if(!DK)ic=`<p class="y-lead" role="status">${e(DKh===1||DKm?U.r_yukl:U.r_yuky)}</p>`;else{
  const mk={};if(t==="s")DK.c.forEach(s=>{if(s.x.r&&dkUy(s,"s")&&(z=>z&&(s.k!==null||z.m<=3||DS.mod==="y"))(dkIz(s)))s.x.r.forEach(k=>mk[k]=(mk[k]||0)+1)});if(t==="s"&&DS.mr&&DS.mr!=="-"&&!mk[DS.mr])mk[DS.mr]=0;
  // ülkesinde servis arama sayfası olan marka, listede yeri olmasa da seçilebilir
  const uk=DK.uk.map(q=>q[0]).filter((c,i,a)=>a.indexOf(c)===i),mu=V.dk.mu||{};if(t==="s")Object.keys(mu).forEach(k=>{if(!(k in mk)&&uk.some(c=>mu[k][c]))mk[k]=0});const mul=t==="s"&&mu[DS.mr]?uk.filter(c=>mu[DS.mr][c]):[];
  const sz=(k,m)=>`<label class="yr-c"><input type="checkbox" data-yrs="${k}" ${DS[k]?"checked":""}> ${e(m)}</label>`,ml=V.dk.m[DS.mr];
  const sec=(DS.mod==="u"?sz("yon",U.r_fyon)+`<label class="yr-c"><input type="checkbox" data-yrs="cev" ${DS.cev.indexOf(t)>=0?"checked":""}> ${e(U.r_fcev)}</label>`:"")+(t==="e"?sz("hiz",U.r_hiz):t==="f"?sz("lpg",U.r_flpg):t==="p"?sz("ucz",U.r_fucz):""),bas=DS.mod==="u"&&DS.yk<0&&DK.uk.length>1?`<label class="y-f" for="yr-bs">${e(U.r_bas0)}</label><select id="yr-bs">${DK.uk.map((q,i)=>`<option value="${i}"${i===DS.bas?" selected":""}>${e(ad(q[0]))}</option>`).join("")}</select>`:"";
  ic=(t==="s"?`<select id="yr-mr" aria-label="${e(U.r_marka)}"><option value="">${e(U.r_hepsi)}</option><option value="-"${DS.mr==="-"?" selected":""}>${e(U.r_ozel)}</option>${Object.keys(mk).sort((a,b)=>a.localeCompare(b,"en")).map(k=>`<option value="${e(k)}"${DS.mr===k?" selected":""}>${e(k)} (${nf(mk[k])})</option>`).join("")}</select>${ml?`<p class="y-lead y-kuc"><a href="${e(ml)}" target="_blank" rel="noopener">${e(d(U.r_yetl,{m:DS.mr}))}</a></p>`:""}${mul.length?`<p class="yr-a yr-mu">${mul.map(c=>`<a href="${e(mu[DS.mr][c])}" target="_blank" rel="noopener" data-mu="${c}">${e(d(U.r_yetu,{m:DS.mr,u:ad(c)}))}</a>`).join("")}</p>`:""}`:"")
   +(DS.mod==="u"&&yer&&DS.yk<0?`<div class="y-box w"><p>${e(U.r_kondis)}</p></div>`:"")+`<div id="yr-l">${dkListe(t,1)}</div>`
   +(sec||bas?`<details class="yr-sc"${DS.ac||DS.mod==="u"&&DS.yon||t==="e"&&DS.hiz||t==="f"&&DS.lpg||t==="p"&&DS.ucz?" open":""}><summary>${e(U.r_sec)}</summary>${sec}${bas}</details>`:"")}
 return`<div class="y-p"><div class="yr-ust"><h2>${e(U.t_r)}</h2><button type="button" class="yr-kal" data-r="kal">${e(U.r_kal)}</button></div>
 <div class="y-cip yr-tur" role="group" aria-label="${e(U.r_tur)}">${DTUR.map(k=>yrDug("tur",k,U["r_"+k],t===k)).join("")}</div>
 <div class="y-seg" role="group" aria-label="${e(U.r_mod)}">${yrDug("mod","u",U.r_ust,DS.mod==="u")}${yrDug("mod","y",U.r_yak,DS.mod==="y")}</div>
 ${DS.mod==="y"&&!yer?dkKonum():""}<div id="yr-ic">${ic}${DK?(DS.mod==="y"&&!yer?"":dkKonum(1))+dkAlt(t):""}</div><p class="y-lead y-kuc">${e(U.r_sur)}</p></div>`};
/* ---- Yolda kaldım: acil ekranının ikinci sayfası (acil=2) ---- */
let KAL="c";
E.k=()=>{dkYer();const z=yer?ulkeBul(yer.p).c:null,c=z&&V.u[z]?z:R.ulke[S.i].i,q=u(c),a=(q.ac||[])[0],yy=q.yy||[];
 return`<div class="y-p"><h2>${e(U.r_kal)}</h2><h3>${e(U.r_kal1)}</h3><ol class="yr-g">${(V.dk.sol.indexOf(c)>=0?U.r_kal2s:U.r_kal2).map(m=>`<li>${e(m)}</li>`).join("")}</ol>
 <h3>${e(U.r_kal3)} <small class="y-yok">${e(ad(c))}</small></h3><p>${e(U.r_kal4)}</p>${a?`<a class="y-no" href="tel:${e(a[0])}">${e(a[0])}</a>`:`<p class="y-yok">${e(U.yok)}</p>`}
 ${yy.length?`<p class="yr-yy">${e(U.r_kal5)}</p>${yy.map(y=>`<div class="y-t"><a class="n" href="tel:${e(y[0].replace(/\s/g,""))}" dir="ltr">${e(y[0])}</a>${e(y[1])}</div>`).join("")}`:""}<div class="y-box"><p>${e(U.r_kal6)}</p></div>
 <h3>${e(U.r_kal7)}</h3>${yer?`<p class="yr-yer"><b dir="ltr">${e(yer.t)}</b></p><button type="button" class="y-btn go" data-r="gonder">${e(U.r_kal9)}</button><p class="y-lead" id="yr-gm" role="status"></p>`:""}${dkKonum()}
 <h3 id="yr-kl">${e(U.r_kal10)}</h3><div class="y-cip" role="group" aria-labelledby="yr-kl">${["c","l","a","q","s"].map(k=>yrDug("kal",k,U["r_k"+k],KAL===k)).join("")}</div>
 ${DK?dkListe(KAL,0)+dkAlt():`<p class="y-lead" role="status">${e(DKh===1||DKm?U.r_yukl:U.r_yuky)}</p>`}<button type="button" class="y-btn" data-a="kapa">${e(U.kapat)}</button></div>`};
function dkKonumAl(){const y=$("yr-k");if(!navigator.geolocation){yerHata=U.kvyok;ciz();return}y.textContent=U.ariyor;navigator.geolocation.getCurrentPosition(p=>{yer={p:[p.coords.longitude,p.coords.latitude],t:p.coords.latitude.toFixed(5)+", "+p.coords.longitude.toFixed(5),z:Date.now()};yerHata="";DS.n=8;dkTaze()},()=>{yerHata=U.kvhata;dkTaze()},{enableHighAccuracy:true,timeout:15000})}
yd.addEventListener("click",x=>{const n=x.target.closest("[data-yr]");if(n){const s=$("yr-"+n.dataset.yr);if(s)s.scrollIntoView({block:"center"});return}const b=x.target.closest("button");if(!b)return;const q=b.dataset;let od="";
 if(q.yrMod){DS.mod=q.yrMod;DS.n=8;od=`[data-yr-mod="${q.yrMod}"]`}else if(q.yrTur){DS.tur=q.yrTur;DS.n=8;od=`[data-yr-tur="${q.yrTur}"]`}else if(q.yrKal){KAL=q.yrKal;DS.n=8;od=`[data-yr-kal="${q.yrKal}"]`}
 else if(q.r==="cok"){DS.n+=8;od="#yr-"+(DS.n-7)+" a"}else if(q.r==="konum"){dkKonumAl();return}else if(q.r==="bos"){cbBak();return}else if(q.r==="kal"){acil=2;DS.n=8;durakYukle();ciz();ust();return}
 else if(q.r==="gonder"){const m=d(U.r_kalm,{k:yer.t+" https://www.openstreetmap.org/?mlat="+yer.p[1].toFixed(5)+"&mlon="+yer.p[0].toFixed(5)});if(navigator.share)navigator.share({text:m}).catch(()=>0);else if(navigator.clipboard)navigator.clipboard.writeText(m).then(()=>{$("yr-gm").textContent=U.r_kalk0}).catch(()=>{$("yr-gm").textContent=m});else $("yr-gm").textContent=m;return}
 else return;dkSak();const y=$("y-kay").scrollTop;ciz();$("y-kay").scrollTop=y;const o=yd.querySelector(od);if(o)o.focus({preventScroll:true})});
yd.addEventListener("toggle",x=>{if(x.target.className==="yr-sc")DS.ac=x.target.open},true);
yd.addEventListener("change",x=>{const t=x.target,y=$("y-kay").scrollTop;let od;if(t.dataset.yrs){if(t.dataset.yrs==="cev")DS.cev=DS.cev.replace(DS.tur,"")+(t.checked?DS.tur:"");else DS[t.dataset.yrs]=t.checked?1:0;od=`[data-yrs="${t.dataset.yrs}"]`}else if(t.id==="yr-mr"){DS.mr=t.value;od="#yr-mr"}else if(t.id==="yr-bs"){DS.bas=+t.value;od="#yr-bs"}else return;DS.n=8;dkSak();ciz();$("y-kay").scrollTop=y;yd.querySelector(od).focus({preventScroll:true})});
