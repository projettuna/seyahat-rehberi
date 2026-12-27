/* ---- sürüş ekranı (27.12.2026): yolda takip. Konum yalnız bu ekran açıkken okunur, hiçbir isteğe girmez; harita görselleri yine izinle (DS.osm).
   Uzaklıklar yolun gerçek çizgisinden (DK), sınır ve ülke sırası R.sinir / R.ulke'den, hız sınırı ülke kaydından (u(c).hz) gelir.
   Hangi yol türünde olunduğu bilinmediği için hız sınırının tek bir sayısı seçilmez: ülkenin bütün sınırları gösterilir. ---- */
let SU=null;
const SUIK={e:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',f:'<path d="M4 21V4h9v17M3 21h11M4 10h9M13 8h3l2 2v7a1.500 1.500 0 0 0 3 0V8l-3-3"/>',d:'<path d="M5 8h11v5a5 5 0 0 1-11 0zM16 9h2a2.500 2.500 0 0 1 0 5h-2M4 21h14"/>'};
// yoldaki levha mil ise (ABD, İngiltere) ya da yolcu ABD pasaportluysa mil
const suKm=(k,c)=>{const mi=mill()||c==="US"||c==="GB"||u(c).hz&&u(c).hz.mil;if(mi){const x=k/MILKM;return nf(x,x<9.95?1:0)+"\u00a0"+U.br_mi}return k<.95?nf(Math.max(1,Math.round(k*10))*100)+"\u00a0m":nf(k,k<9.95?1:0)+"\u00a0km"};
function suAc(){if(!R||SU)return;durakYukle();const el=document.createElement("div");el.id="y-sur";el.setAttribute("role","group");el.setAttribute("aria-label",U.su_bas);
 el.innerHTML=`<header><button type="button" data-su="kapa" aria-label="${e(U.su_kapat)}">×</button><div><b>${e(U.su_bas)}</b><small>${e(R.a.ad+" – "+R.b.ad)}</small></div><button type="button" class="su-acil" data-su="acil">${e(U.acil)}</button></header>
 <div class="su-hr"><div class="su-h"></div><button type="button" data-su="takip" hidden>${e(U.su_takip)}</button></div>
 <div class="su-bil"><div class="su-izin"${DS.osm?" hidden":""}><button type="button" data-su="osm">${e(U.h_ac)}</button><small>${e(U.h_ac2)}</small></div><p class="su-d" role="status"></p><div class="su-buyuk"></div><div class="su-hiz"></div><div class="su-dur"></div><a class="su-gm" target="_blank" rel="noopener noreferrer" href="${e("https://www.google.com/maps/dir/?api=1&travelmode=driving&destination="+encodeURIComponent(skAdr("b",R.b)))}">${e(U.su_gm)}</a><p class="su-n">${e(U.su_gm2+" "+U.su_giz)}</p><p class="su-n">${e(U.su_dur)}</p></div>`;
 yd.appendChild(el);SU={el:el,p:null,k:0,uz:1,hata:0,takip:1,m:null,ic:"",kat:null,an:""};
 el.addEventListener("click",suTik);suKonum();suKilit();SU.t=setInterval(suYaz,4000);suYaz();
 lfYukle().then(suHarita).catch(()=>{});const x=el.querySelector("[data-su=kapa]");x.focus({preventScroll:true})}
function suKapa(){if(!SU)return;const s=SU;SU=null;if(s.w!==undefined)navigator.geolocation.clearWatch(s.w);clearInterval(s.t);if(s.kl)s.kl.release().catch(()=>{});if(s.m)s.m.remove();s.el.remove();const b=yd.querySelector("[data-su=ac]");if(b)b.focus({preventScroll:true})}
function suKonum(){if(!navigator.geolocation){SU.hata=1;return}SU.w=navigator.geolocation.watchPosition(q=>{if(!SU)return;const c=q.coords;if(c.accuracy>2000)return;SU.hata=0;SU.p=[c.longitude,c.latitude];SU.yon=c.speed>1&&c.heading>=0?c.heading:null;suYaz();suOrta()},x=>{if(!SU)return;if(x.code===1||!SU.p)SU.hata=1;suYaz()},{enableHighAccuracy:true,maximumAge:5000,timeout:30000})}
// ekran açık kalsın: tarayıcı kapalı ekranda konum vermez
function suKilit(){if(!SU||SU.kl||document.hidden||!("wakeLock"in navigator))return;navigator.wakeLock.request("screen").then(k=>{if(!SU){k.release();return}SU.kl=k;k.addEventListener("release",()=>{if(SU&&SU.kl===k)SU.kl=null})}).catch(()=>{})}
document.addEventListener("visibilitychange",()=>{if(SU&&!document.hidden){suKilit();suYaz()}});
yd.addEventListener("close",()=>suKapa());
yd.addEventListener("cancel",x=>{if(SU){x.preventDefault();suKapa()}});
function suTik(x){const b=x.target.closest("[data-su]");if(!b)return;x.stopPropagation();const q=b.dataset.su;
 if(q==="kapa")suKapa();else if(q==="acil"){suKapa();acil=1;ciz();ust()}else if(q==="takip"){SU.takip=1;b.hidden=true;suOrta()}else if(q==="osm"){DS.osm=1;dkSak();SU.el.querySelector(".su-izin").hidden=true;if(SU.m)suKaro()}}
// sınırların yol üzerindeki km'si; bulunamayan sınır ülke km'lerinin toplamından
function suSinir(){let t=0;const o=DK.km/(R.km||1);return R.sinir.map((p,i)=>{t+=R.ulke[i].km;const z=DK.iz(p);return z&&z.m<12?z.k:t*o})}
// yoldan ayrılınca (mola, yakıt) son bilinen yer korunur; hiç yola girilmediyse kalkıştan sayılır. Yol yeniden hesaplanınca (DK.an) sıfırlanır
function suYer(){SU.uz=1;if(!DK)return;if(SU.yan!==DK.an){SU.yan=DK.an;SU.k=0;SU.vardi=0}if(!SU.p)return;const z=DK.iz(SU.p);if(z&&z.m<=2){SU.uz=0;SU.k=z.k;SU.vardi=1}}
// yolun devamındaki ilk durak: karşı taraftakiler sayılmaz; yola bağlanmamış yer en çok 500 m uzaktaysa
function suDurak(t){let en=null,ek=1e9;DK.c.forEach(s=>{delete s.g;if(!dkUy(s,t,1))return;const z=dkIz(s);if(!z)return;if(s.k===null?z.m>.5:s.f===2||s.f===4)return;if(z.k>SU.k+.3&&z.k<ek){ek=z.k;en=s}});return en?[en,ek-SU.k]:null}
// konumun (yoksa yolun ülkedeki ilk noktasının) eyaleti ve hız kuralı; kayıt yoksa null
function suEyalet(x){const l=eyaletler(x);if(!l.length)return null;const k=SU.p&&!SU.uz&&l.find(c=>EYS[c].h.some(h=>icinde(SU.p[0],SU.p[1],h)))||(SU.p&&!SU.uz?null:l[0]),q=k&&(EYM[k]||{});return q&&q.hiz?[EYS[k].ad,q.hiz]:null}
const suYol=p=>"https://www.google.com/maps/dir/?api=1&travelmode=driving&destination="+p[1].toFixed(5)+"%2C"+p[0].toFixed(5);
function suKoy(s,h){const n=SU.el.querySelector(s);if(n&&n.innerHTML!==h)n.innerHTML=h}
function suYaz(){if(!SU||!R)return;suYer();
 const bk=DK?suSinir():[],i=Math.min(R.ulke.length-1,bk.filter(k=>k<=SU.k+.05).length),c=R.ulke[i].i,sonU=i>=R.ulke.length-1,nx=sonU?null:R.ulke[i+1].i,q=u(c),m=moto();
 if(!DK&&!DKh&&navigator.onLine!==false)durakYukle();
 suKoy(".su-d",e(SU.hata?U.su_hata:!SU.p?U.su_bekle:!DK?U.r_yukl:SU.uz?(SU.vardi?U.su_ayri:U.su_uzak):""));
 if(!DK){suKoy(".su-buyuk",DKh===1||DKm?"":`<p>${e(U.r_yuky)}</p>`);return}
 const kal=Math.max(0,(sonU?DK.km:bk[i])-SU.k);let ek="";
 if(sonU)ek=`<small>${bay(c,"su-by")}${e(ad(c)+" · "+R.b.ad)}</small>`;
 else{const nq=u(nx),kp=R.kapi[i],ic=sch(c)&&sch(nx),fr=feri().find(f=>f.from===c&&f.to===nx),pl=m&&nq.vin&&nq.vin.mx?U.y_vinm:nq.vin?U.y_vin0:nq.uc&&(nq.uc.tip==="gise"||nq.uc.tip==="karma")?U.y_gis:"";
  ek=`<small>${bay(nx,"su-by")}${e(ad(nx))}${kp?" · "+e(kp.ad):""}</small>${fr||ic||pl?`<small class="su-u">${e([fr?fr.tren?U.s_tun:U.s_fer:"",ic?U.s_ic:"",pl].filter(Boolean).join(" · "))}</small>`:""}`}
 suKoy(".su-buyuk",`<span>${e(sonU?U.su_varis:U.su_sinir)}</span><b>${e(suKm(kal,c))}</b>${ek}`);
 const h=q.hz,z=h&&(m?h.m:h.a),ey=!z&&!m?suEyalet(R.ulke[i]):null,lv=(v,a)=>v?`<div><i${String(v).length>3?' class="uz"':""}>${e(v)}</i><em>${e(a)}</em></div>`:"";
 suKoy(".su-hiz",`<p>${e(d(U.su_hiz,{u:ad(c)}))}${z?" · "+e(h.mil?U.mph:U.kmh):""}</p>${z?`<div>${lv(z[0],U.hs)}${lv(z[1],U.hd)}${lv(z[2],U.he)}${lv(z[3]||h.tav,z[3]?U.ho:U.hot)}</div>${h.n?`<details class="su-hn"><summary>${e(U.y_hizn)}</summary><p>${e(h.n)}</p></details>`:""}`:ey?`<p class="su-ey"><b>${e(ey[0])}:</b> <bdi${ey[1][2]?` lang="en" dir="ltr"`:""}>${e(ey[1][0])}</bdi></p>`:`<p>${e(m?U.hyokm:U.hyok)}. ${e(U.tabela)}</p>`}`);
 const durak=["e","f","d"].map(t=>[t,suDurak(t)]);SU.dur=durak;
 suKoy(".su-dur",durak.map(([t,v])=>{const bas=`<svg viewBox="0 0 24 24" aria-hidden="true">${SUIK[t]}</svg>`;return v?`<a href="${e(suYol(v[0].p))}" target="_blank" rel="noopener noreferrer">${bas}<span><em>${e(U["su_"+t])}</em><bdi>${e(v[0].ad||U.r_adsiz)}</bdi></span><b>${e(suKm(v[1],c))}</b></a>`:`<div>${bas}<span><em>${e(U["su_"+t])}</em>${e(U.su_yok)}</span></div>`}).join(""));
 suCiz()}
function suHarita(){if(!SU||SU.m)return;const G=window.L,h=SU.el.querySelector(".su-h"),m=G.map(h,{zoomControl:false,zoomSnap:.5,maxZoom:19});m.attributionControl.setPrefix(false);SU.m=m;SU.kat=G.layerGroup().addTo(m);m.setView(lt_(R.ulke[0].yol[0]),13);m.on("dragstart",()=>{SU.takip=0;SU.el.querySelector("[data-su=takip]").hidden=false});if(DS.osm)suKaro();suCiz();suOrta()}
function suKaro(){window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(SU.m)}
function suOrta(){if(!SU||!SU.m||!SU.takip)return;const p=SU.p&&!(SU.uz&&!DK)?SU.p:R.ulke[0].yol[0];SU.m.setView(lt_(p),SU.p?13.5:12,{animate:false})}
function suCiz(){if(!SU||!SU.m)return;const G=window.L,K=SU.kat,im=[DK?DK.an:"",SU.p,SU.yon,(SU.dur||[]).map(x=>x[1]&&x[1][0].p.join())].join("|");if(im===SU.an)return;SU.an=im;K.clearLayers();
 const q=hYol();G.polyline(q.y,{color:"#05090f",weight:13,opacity:.85,interactive:false}).addTo(K);G.polyline(q.y,{color:"#ffb84d",weight:7,interactive:false}).addTo(K);G.polyline(q.k,{color:"#ffb84d",weight:4,dashArray:"4 8",interactive:false}).addTo(K);feri().forEach(f=>G.polyline(f.yol.map(lt_),{color:"#8cc2f7",weight:3,dashArray:"2 8",interactive:false}).addTo(K));
 (SU.dur||[]).forEach(([t,v])=>{if(v)G.marker(lt_(v[0].p),{keyboard:false,interactive:false,icon:G.divIcon({className:"su-im",html:`<span><svg viewBox="0 0 24 24">${SUIK[t]}</svg></span>`,iconSize:[30,30]})}).addTo(K)});
 konlu().forEach((x,i)=>G.marker(lt_(x.p),{keyboard:false,interactive:false,icon:G.divIcon({className:"su-im su-ark",html:`<span>${e(x.a?x.a.charAt(0).toLocaleUpperCase(LG):nf(i+1))}</span>`,iconSize:[30,30]})}).addTo(K));
 if(SU.p)G.marker(lt_(SU.p),{keyboard:false,interactive:false,zIndexOffset:999,icon:G.divIcon({className:"su-ben",html:`<span${SU.yon===null||SU.yon===undefined?' class="yonsuz"':` style="transform:rotate(${Math.round(SU.yon)}deg)"`}></span>`,iconSize:[34,34]})}).addTo(K)}
