/* ---- resmî yol çalışmaları ve kapanışlar (veri/yol/calisma/<ISO>.json, kaynak/yol/calisma-guncelle.py) ----
   Kayıtlar rotanın ağ kenarlarıyla eşlenir; yalnız geçilen ülkelerin dosyası iner, konum kullanılmaz.
   CL: ülke → {t: indirme anı, n: ağın kenar sayısı, k: [ad, adres], l: kayıtlar} | 0 (indirilemedi) */
const CL={},CY="/veri/yol/calisma/",clVar=c=>(V.cl||[]).indexOf(c)>=0;
const clDosya=r=>r?r.ulke.map(x=>x.i).filter((c,i,a)=>a.indexOf(c)===i&&clVar(c)).map(c=>CY+c+".json"):[];
// önce ağ: liste her gün değişir. İnternet yoksa yola çıkmadan kaydedilen kopya
function clYukle(){clDosya(R).forEach(x=>{const c=x.slice(CY.length,-5);if(CL[c]&&Date.now()-CL[c].al<36e5)return;const kb=()=>"caches"in window?caches.open("vt-yol"):Promise.reject();
 fetch(x,{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;const y=r.clone();kb().then(k=>k.match(x).then(m=>m?k.put(x,y):0)).catch(()=>0);return r.json()}).catch(()=>kb().then(k=>k.match(x)).then(r=>r.json()))
 .then(j=>{j.al=Date.now();CL[c]=j}).catch(()=>{if(!CL[c])CL[c]=0}).then(clTaze)})}
const clTaze=()=>{if(!R||acil||!yd.open)return;const n=$("y-cl");if(n&&S.t==="y")n.innerHTML=clIc(S.i);const o=$("y-clo");if(o&&S.t==="o")o.innerHTML=clOzet()};
const gunE=(t,n)=>{const z=new Date(t+"T00:00:00Z");z.setUTCDate(z.getUTCDate()+n);return z.toISOString().slice(0,10)};
// yola çıkış günü ve sonraki üç gün
const clGun=()=>[S.tarih,gunE(S.tarih,3)];
function clSure(s){const g=clGun();if(s.length<4)return s[0].slice(0,10)<=g[1]&&(!s[1]||s[1]>=g[0]);for(let i=0;i<4;i++){const t=gunE(g[0],i);if(t>=s[0]&&t<=s[1]&&s[4].indexOf(String(new Date(t+"T00:00:00Z").getUTCDay()||7))>=0)return true}return false}
// rotanın asıl kenarları: {kenar: [[baş, son (0-1), çizim yönünde mi, kalkıştan km, km]]}
function clKenar(){if(R.clk)return R.clk;const o={};let km=0;R.kenar.forEach(q=>{const x=A.e[q[0]];if(x[4]>1)return;const w=x[6]||[q[0],0,1],n=A.kz&&A.kz[w[0]]?A.kz[w[0]].join(":"):w[0];(o[n]=o[n]||[]).push([w[1],w[2],q[1],km,x[2]]);km+=x[2]});return R.clk=o}
function clListe(c){const j=CL[c];if(!j||j.n!==A.n0)return[];const K=clKenar(),o=[];
 j.l.forEach(x=>{const s=x[3].filter(clSure);if(!s.length)return;let a=1e9,b=-1,ters=0;
  for(let i=0;i<x[5].length;i+=3){const f=x[5][i+1]/1e3,h=x[5][i+2]/1e3,u=Math.min(f,h),v=Math.max(f,h);(typeof x[5][i]==="string"&&j.g!==(A.kr&&A.kr.g)?[]:K[x[5][i]]||[]).forEach(w=>{if(v<w[0]||u>w[1])return;if(x[6].t&&v-u>.001&&(h>f)!==w[2]){ters=1;return}
   const yer=t=>{const z=w[1]>w[0]?(Math.max(w[0],Math.min(w[1],t))-w[0])/(w[1]-w[0]):0;return w[3]+(w[2]?z:1-z)*w[4]},p=yer(u),q=yer(v);a=Math.min(a,p,q);b=Math.max(b,p,q)})}
  if(b>=0)o.push({r:x[0],y:x[1],t:x[2],s:s,p:x[4],e:x[6],a:a,b:b,k:x[6].k||0})});
 o.sort((p,q)=>p.a-q.a);
 // aynı işin art arda gelen parçaları tek satır olur
 const m=[];o.forEach(x=>{const an=JSON.stringify([x.r,x.t,x.s,x.e.y,x.e.z]),y=m.find(z=>z.an===an&&x.a-z.b<3);if(!y){x.an=an;m.push(x);return}y.b=Math.max(y.b,x.b);y.k+=x.k;["h","g"].forEach(k=>{if(x.e[k])y.e=Object.assign({},y.e,{[k]:Math.min(x.e[k],y.e[k]||1e9)})});if(x.y&&y.y&&x.y!==y.y)y.y=y.y.split(" - ")[0]+" - "+x.y.split(" - ").pop()});o.forEach(x=>{const q=x.y.split(" - ");if(q.length===2&&q[0]===q[1])x.y=q[0]});
 m.forEach(x=>{x.k=Math.min(x.k,Math.max(x.b-x.a,.1)*1.3+1)});return m}
const clT=(t,sa)=>{const z=new Date((t.length>10?t:t+"T00:00")+":00Z"),o={day:"numeric",month:"short",timeZone:"UTC"};if(t.slice(0,4)!==yerelGun().slice(0,4)||!sa)o.year="numeric";if(sa){o.hour="2-digit";o.minute="2-digit";o.hourCycle="h23"}try{return new Intl.DateTimeFormat(LG,o).format(z)}catch(x){return t.replace("T"," ")}};
function clZaman(s){const bg=yerelGun();if(s.length>3){const g=[];for(const k of s[4])g.push(new Intl.DateTimeFormat(LG,{weekday:"short",timeZone:"UTC"}).format(new Date(Date.UTC(2027,1,+k))));return g.join(VR)+" "+s[2]+"–"+s[3]+" ("+clT(s[0])+" – "+clT(s[1])+")"}
 if(!s[1])return(s[0].slice(0,10)>bg?clT(s[0])+". ":"")+U.c_acik;if((Date.parse(s[1]+"Z")-Date.parse(s[0]+"Z"))/864e5>3)return s[0].slice(0,10)>bg?clT(s[0])+" – "+clT(s[1]):d(U.c_son,{b:clT(s[1])});return clT(s[0],1)+" – "+clT(s[1],1)}
const clBas=x=>x.t===2?U.c_2:x.t===3?(x.e.t?U.c_3y:U.c_3):U.c_1;
function clSatir(x){const km=Math.round(x.a),o=[km<1?"":d(U.c_km,{k:nf(km)}),x.k>=.2?d(U.c_uz,{k:nf(x.k,x.k<9.95?1:0)}):"",x.e.h?d(U.c_h,{h:nf(x.e.h)}):"",x.e.g?d(U.c_g,{g:nf(x.e.g,1)}):""].filter(Boolean);
 return`<div class="y-t y-cl${x.t>1?" k":""}"><b><span class="y-clt">${e(clBas(x))}</span> <bdi>${e(x.r||U.c_ad)}</bdi></b>${x.y||x.e.y?`<em><bdi>${e([x.y,x.e.y].filter(Boolean).join(" · "))}</bdi></em>`:""}<em>${x.s.slice(0,3).map(s=>e(clZaman(s))).join("<br>")}${x.e.z?" · "+e(x.e.z==="n"?U.c_n:U.c_d):""}</em>${o.length?`<em>${e(o.join(" · "))}</em>`:""}<em><a href="${e(navA([x.p[1],x.p[0]]))}" ${/^geo/.test(navA([0,0]))?"":'target="_blank" rel="noopener"'}>${e(U.r_ac)}</a></em></div>`}
let clAc=0;
function clIc(i){const c=R.ulke[i].i,j=CL[c],g=clGun(),b=`<h3>${e(U.c_bas)}</h3>`;if(!clVar(c))return b+`<p class="y-lead">${e(U.c_lis0)}</p>`;if(j===undefined)return b+`<p class="y-lead" role="status">${e(U.c_yuk)}</p>`;if(!j||j.n!==A.n0)return b+`<div class="y-box w"><p>${e(U.c_net)}</p></div>`;
 const l=clListe(c),k=l.filter(x=>x.t>1),n=l.filter(x=>x.t===1),t=j.t.slice(0,10),yas=Math.round((Date.parse(yerelGun())-Date.parse(t))/864e5);
 return b+(yas>3?`<div class="y-box w"><p>${e(d(U.c_eski,{t:gun(t)}))}</p></div>`:"")+`<p class="y-lead">${e(d(l.length?U.c_ara:U.c_yok,{a:clT(g[0]),b:clT(g[1])}))}</p>${k.map(clSatir).join("")}${n.slice(0,k.length?2:4).map(clSatir).join("")}${n.length>(k.length?2:4)?`<details data-cl="1"${clAc?" open":""}><summary>${e(d(U.c_cok,{n:nf(n.length-(k.length?2:4))}))}</summary>${n.slice(k.length?2:4).map(clSatir).join("")}</details>`:""}
 <p class="y-lead y-kuc">${k.length?e(U.c_not)+" ":""}${U["c_x"+c]?e(U["c_x"+c])+" ":""}${e(d(U.c_kay,{t:gun(t)}))} <a href="${e(j.k[1])}" target="_blank" rel="noopener">${e(kAd(j.k[0]))}</a></p>`}
// hazırlık ekranında: yolda bildirilmiş kapanış varsa tek kutu
function clOzet(){const o=[];R.ulke.map(x=>x.i).filter((c,i,a)=>a.indexOf(c)===i).forEach(c=>clListe(c).filter(x=>x.t>1).forEach(x=>{const y=[x.r||x.y.split(" - ")[0]||U.c_ad,ad(c)].join(", ");if(o.indexOf(y)<0)o.push(y)}));const g=clGun();
 return o.length?`<div class="y-box w"><b>${e(U.c_oz)}</b><p>${e(clT(g[0])+" – "+clT(g[1])+": "+o.slice(0,6).join("; ")+(o.length>6?"; +"+nf(o.length-6):""))}</p><p>${e(d(U.c_oz2,{y:U.t_y}))}</p></div>`:""}
yd.addEventListener("toggle",x=>{if(x.target.dataset&&x.target.dataset.cl)clAc=x.target.open},true);
