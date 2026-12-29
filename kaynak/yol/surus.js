/* ---- sürüş ekranı (27.12.2026, navigasyon görünümü 29.12.2026): yolda takip. Harita TomTom karolarıdır ve yine izinle açılır (DS.hk).
   Konum yalnız bu ekran açıkken okunur ve hiçbir isteğe girmez; tek istisna "trafiğe göre rota" (ROTA) açıksa bulunulan yerin sunucumuz üzerinden TomTom'a gitmesidir.
   Harita gidiş yönüne döner: döndürülen kare, arabanın yeri merkezde olacak büyüklüktedir. Parmakla kaydırınca kuzey yukarıya döner, "Beni takip et" geri getirir.
   Uzaklıklar yolun gerçek çizgisinden (DK), sınır ve ülke sırası R.sinir / R.ulke'den, hız sınırı ülke kaydından (u(c).hz) gelir.
   Hangi yol türünde olunduğu bilinmediği için hız sınırının tek bir sayısı seçilmez: ülkenin bütün sınırları gösterilir. ---- */
let SU=null;
const SUIK={e:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',f:'<path d="M4 21V4h9v17M3 21h11M4 10h9M13 8h3l2 2v7a1.500 1.500 0 0 0 3 0V8l-3-3"/>',d:'<path d="M5 8h11v5a5 5 0 0 1-11 0zM16 9h2a2.500 2.500 0 0 1 0 5h-2M4 21h14"/>'};
// yoldaki levha mil ise (ABD, İngiltere) ya da yolcu ABD pasaportluysa mil
const suKm=(k,c)=>{const mi=mill()||c==="US"||c==="GB"||u(c).hz&&u(c).hz.mil;if(mi){const x=k/MILKM;return nf(x,x<9.95?1:0)+"\u00a0"+U.br_mi}return k<.95?nf(Math.max(1,Math.round(k*10))*100)+"\u00a0m":nf(k,k<9.95?1:0)+"\u00a0km"};
const suGece=()=>{const h=new Date().getHours();return h<7||h>=18};
// ilk okuma çoğu kez kabadır: en çok 8 saniye beklenip en doğrusu alınır (30 m ve altı gelirse hemen)
function suEnIyiKonum(ok,no){let en=null,w=null,bitti=0;const son=()=>{if(bitti)return;bitti=1;clearTimeout(z);if(w!==null)navigator.geolocation.clearWatch(w);if(en)ok(en);else no()},z=setTimeout(son,8000);
 w=navigator.geolocation.watchPosition(q=>{if(!en||q.coords.accuracy<en.coords.accuracy)en=q;if(en.coords.accuracy<=30)son()},x=>{if(x.code===1||!en){en=null;son()}},{enableHighAccuracy:true,maximumAge:0,timeout:20000});if(bitti)navigator.geolocation.clearWatch(w)}
function suAc(basla){if(!R||SU)return;durakYukle();const el=document.createElement("div");el.id="y-sur";el.setAttribute("role","group");el.setAttribute("aria-label",U.su_bas);
 // harita bütün ekrandır; üstte tek bilgi kartı, altta ince şerit, ayrıntılar yukarı çekilen paneldedir. Basılan öğeler bir kez kurulur, konum geldikçe yalnız yazıları değişir
 el.innerHTML=`<div class="su-hr"><div class="su-h"><div class="su-don"></div></div></div>
 <div class="su-ust"><div class="su-kart"><div class="su-buyuk"></div><p class="su-d" role="status"></p><p class="su-trf" role="status"></p></div><div class="su-uyari" hidden></div><button type="button" class="su-yon" data-su="yon" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l5 11H7z" fill="#e5484d"/><path d="M12 22l-5-11h10z" fill="#c9d1e0"/></svg></button></div>
 <div class="su-alt"><div class="su-sira"><button type="button" class="su-acil" data-su="acil">${e(U.acil)}</button><p class="su-gps" role="img"><b>–</b><small></small></p><button type="button" class="su-tk" data-su="takip" hidden>${e(U.su_takip)}</button></div><div class="su-sec" hidden></div>${KRT&&!DS.hk?`<div class="su-izin">${hIzin("su")}</div>`:""}<small class="su-kr" dir="ltr" hidden>${TTKR}</small>
 <div class="su-cub"><button type="button" class="su-kapa" data-su="kapa" aria-label="${e(U.su_kapat)}">×</button><button type="button" class="su-more" data-su="more" aria-expanded="false"><span class="su-cv"><b class="su-ck"></b><b class="su-cs"></b><b class="su-cz"></b></span><small></small><em>${e(U.su_more)} ▴</em></button></div></div>
 <div class="su-bil"><button type="button" class="su-in" data-su="more">${e(U.su_less)} ▾</button><header><b>${e(U.su_bas)}</b><small>${e(R.a.ad+" – "+R.b.ad)}</small></header><div class="su-hiz"></div><div class="su-dur">${["e","f","d"].map(t=>`<a class="yok" data-t="${t}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true">${SUIK[t]}</svg><span><em>${e(U["su_"+t])}</em><bdi></bdi></span><b></b></a>`).join("")}</div><div class="su-ek">${suEk()}</div></div>`;
 yd.appendChild(el);SU={el:el,p:null,k:0,uz:1,hata:0,takip:1,m:null,ic:"",kat:null,an:"",kuzey:0,aci:0,zk:0,rota:null,oneri:null,rt:0,sap:0,rh:0};
 el.addEventListener("click",suTik);suCek(el);SU.basla=SU.oto=basla?1:0;suKonum();suKilit();SU.t=setInterval(suYaz,4000);SU.th=setInterval(suGps,1000);suYaz();
 lfYukle().then(suHarita).catch(()=>{});const x=el.querySelector("[data-su=kapa]");x.focus({preventScroll:true})}
// ayrıntı bölümü: Google Haritalar, canlı trafik ve trafiğe göre rota için açma düğmeleri, notlar
function suEk(){const kos=()=>`<details><summary>${e(U.s_kos)}</summary><ul>${U.kosul.map(m=>`<li>${e(m)}</li>`).join("")}</ul><p><a href="/${L}/gizlilik/">${e(U.s_giz)}</a></p></details>`;
 const trf=TRF&&!trIzin?`<div class="su-ac"><p>${e(U.t_ac2)}</p><details><summary>${e(U.s_kos)}</summary><p>${e(U.t_kos1)}</p><ul>${U.t_kos2.map(m=>`<li>${e(m)}</li>`).join("")}</ul><p><a href="/${L}/gizlilik/">${e(U.s_giz)}</a></p></details><button type="button" data-su="trf">${e(U.t_ac)}</button></div>`:"";
 const rt=ROTA?suRotaIzin()?`<button type="button" data-su="rkap">${e(U.r_kap)}</button>`:`<div class="su-ac"><p>${e(U.r_ac2)}</p>${kos()}<button type="button" data-su="rac">${e(U.r_ac)}</button></div>`:"";
 return`${rt}${trf}<a class="su-gm" target="_blank" rel="noopener noreferrer" href="${e("https://www.google.com/maps/dir/?api=1&travelmode=driving&destination="+encodeURIComponent(skAdr("b",R.b)))}">${e(U.su_gm)}</a><p class="su-n">${e(U.su_gm2)}</p><p class="su-n su-giz">${e(ROTA&&suRotaIzin()?U.r_giz:U.su_giz)}</p><p class="su-n">${e(U.su_dur)}</p>`}
function suKapa(){if(!SU)return;const s=SU;SU=null;if(s.w!==undefined)navigator.geolocation.clearWatch(s.w);clearInterval(s.t);clearInterval(s.th);if(s.ro)s.ro.disconnect();if(s.kl)s.kl.release().catch(()=>{});if(s.m)s.m.remove();s.el.remove();const b=yd.querySelector("[data-su=ac]");if(b)b.focus({preventScroll:true})}
function suKonum(){if(!navigator.geolocation){SU.hata=1;return}SU.w=navigator.geolocation.watchPosition(q=>{if(!SU)return;const c=q.coords;if(c.accuracy>2000)return;/* iyi konumdan hemen sonra gelen çok kaba okuma noktayı kaydırmasın */if(SU.p&&c.accuracy>Math.max(100,3*SU.acc)&&Date.now()-SU.hizT<15000)return;SU.hata=0;SU.p=[c.longitude,c.latitude];SU.yon=c.speed>1&&c.heading>=0?c.heading:null;SU.hiz=typeof c.speed==="number"&&c.speed>=0?c.speed*3.6:null;SU.hizT=Date.now();SU.acc=c.accuracy;suGps();suYaz();suOrta();if(ROTA)suRota()},x=>{if(!SU)return;if(x.code===1||!SU.p)SU.hata=1;suYaz()},{enableHighAccuracy:true,maximumAge:2000,timeout:30000})}
// ekran açık kalsın: tarayıcı kapalı ekranda konum vermez
function suKilit(){if(!SU||SU.kl||document.hidden||!("wakeLock"in navigator))return;navigator.wakeLock.request("screen").then(k=>{if(!SU){k.release();return}SU.kl=k;k.addEventListener("release",()=>{if(SU&&SU.kl===k)SU.kl=null})}).catch(()=>{})}
document.addEventListener("visibilitychange",()=>{if(SU&&!document.hidden){suKilit();suYaz()}});
yd.addEventListener("close",()=>suKapa());
yd.addEventListener("cancel",x=>{if(SU){x.preventDefault();suKapa()}});
function suTik(x){const b=x.target.closest("[data-su]");if(!b)return;x.stopPropagation();const q=b.dataset.su;
 if(q==="kapa")suKapa();else if(q==="acil"){suKapa();acil=1;ciz();ust()}else if(q==="takip"){SU.takip=1;SU.elle=SU.z=null;b.hidden=true;suOrta()}else if(q==="yon"){if(typeof SU.elle==="number"){SU.elle=SU.z=null}else SU.kuzey=SU.kuzey?0:1;SU.takip=1;SU.el.querySelector("[data-su=takip]").hidden=true;suOrta()}
 else if(q==="more")suPanel(!SU.el.classList.contains("su-acik"));
 else if(q==="buradan")suBuradan();else if(q==="kalsin"){SU.birak=1;SU.cz=0;suYaz();suOrta()}
 else if(q==="hk"){DS.hk=1;dkSak();SU.el.querySelector(".su-izin").remove();suKaro();suOrta()}
 else if(q==="trf"){trIzin=1;trH=0;try{localStorage.setItem("vt-yol-trafik","1")}catch(z){}yerYukle();trTur(1);suEkYaz()}
 else if(q==="rac"||q==="rkap"){try{if(q==="rac")localStorage.setItem("vt-yol-rota","1");else localStorage.removeItem("vt-yol-rota")}catch(z){}SU.rz=q==="rac";SU.rota=SU.oneri=null;SU.rt=0;SU.rh=0;suEkYaz();suOneriYaz();SU.an="";suYaz();suRota()}
 else if(q==="ral"){if(SU.oneri){SU.rota=SU.oneri.r;SU.oneri=null;SU.an="";suOneriYaz();suYaz()}}else if(q==="rkal"){SU.red=Date.now();SU.oneri=null;SU.an="";suOneriYaz();suYaz()}}
function suPanel(a){if(!SU||SU.el.classList.contains("su-acik")===a)return;SU.el.classList.toggle("su-acik",a);SU.el.querySelector(".su-more").setAttribute("aria-expanded",String(a));SU.el.querySelector(".su-bil").scrollTop=0}
// alt şerit yukarı çekilince panel açılır, panel en üstteyken aşağı çekilince kapanır
function suCek(el){let y=null;el.addEventListener("touchstart",x=>{const p=x.target.closest(".su-bil"),k=x.target.closest(".su-cub");y=x.touches.length===1&&(k||p&&p.scrollTop<=0)?x.touches[0].clientY:null},{passive:true});
 el.addEventListener("touchend",x=>{if(y===null)return;const f=x.changedTouches[0].clientY-y;y=null;if(f<-40)suPanel(true);else if(f>60)suPanel(false)},{passive:true})}
const suEkYaz=()=>{const n=SU.el.querySelector(".su-ek");n.innerHTML=suEk()};
/* ---- trafiğe göre rota (ROTA kapalıyken hiç istek gitmez) ----
   SU.rota: izlenen TomTom yolu {y: noktalar [boylam,enlem], km, sn, gec, t}; SU.oneri: en az 5 dakika kısa yol {r, kazanc}. İlk istek yolu getirir, sonrakiler 5 dakikada bir izlenen yolun yanında daha iyisini sorar */
const RKAZ=300,RARA=3e5;
const suRotaIzin=()=>{if(SU&&SU.rz!==undefined)return SU.rz;try{return localStorage.getItem("vt-yol-rota")==="1"}catch(x){return false}};
function suCoz(t,h){const f=10**h,o=[];let i=0,a=0,b=0;const oku_=()=>{let r=0,s=0,c;do{c=t.charCodeAt(i++)-63;r|=(c&31)<<s;s+=5}while(c>=32);return r&1?~(r>>1):r>>1};while(i<t.length){a+=oku_();b+=oku_();o.push([b/f,a/f])}return o}
// yolun konuma en yakın noktasının sırası ve uzaklığı (km)
function suYakin(y,p){let en=0,m=1e9;const k=Math.cos(p[1]*Math.PI/180);y.forEach((q,i)=>{const o=y[i-1]||q,dx=(q[0]-o[0])*k,dy=q[1]-o[1],px=(p[0]-o[0])*k,py=p[1]-o[1],t=dx||dy?Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy))):0,u=Math.hypot(px-t*dx,py-t*dy)*111.2;if(u<m){m=u;en=i}});return{i:en,m:m}}
function suRota(){if(!SU||!suRotaIzin()||SU.bek||!SU.p||!DK||document.hidden||navigator.onLine===false)return;const s=SU,a=s.rota;let y=null;
 if(a){const z=suYakin(a.y,s.p);if(z.m>.3){if(++s.sap<3)return;s.rota=s.oneri=null;s.rt=0;suOneriYaz()}else{s.sap=0;if(Date.now()-s.rt<RARA)return;const kal=a.y.slice(z.i),ad_=Math.max(1,Math.ceil(kal.length/180));y=kal.filter((q,i)=>!(i%ad_)||i===kal.length-1)}}
 else if(Date.now()-s.rt<6e4)return;
 const son=DK.p[DK.p.length-1],ll=q=>[+q[1].toFixed(5),+q[0].toFixed(5)],g={o:ll(s.p),v:ll(son)};if(y&&y.length>1)g.y=y.map(ll);else y=null;
 s.bek=1;s.rt=Date.now();const c=new AbortController(),z=setTimeout(()=>c.abort(),15000);
 fetch(SRV+"/v1/rota",{method:"POST",headers:{"content-type":"text/plain"},body:JSON.stringify(g),signal:c.signal,credentials:"omit",referrerPolicy:"no-referrer"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{if(SU!==s||!suRotaIzin())return;const yap=t=>({y:suCoz(t.p,t.h),km:t.km,sn:t.sn,gec:t.gec,t:Date.now()}),ilk=yap(j.r[0]),iyi=j.r[1];s.rh=0;s.rota=ilk;
   s.oneri=y&&iyi&&ilk.sn-iyi.sn>=RKAZ&&!(s.red&&Date.now()-s.red<6e5)?{r:yap(iyi),kazanc:ilk.sn-iyi.sn}:null;s.an="";suOneriYaz();suYaz();suOrta()}).catch(()=>{if(SU!==s)return;s.rh=1;suYaz()}).then(()=>{clearTimeout(z);s.bek=0})}
function suOneriYaz(){const n=SU.el.querySelector(".su-uyari"),o=SU.oneri;n.hidden=!o;n.innerHTML=o?`<p role="alert"><b>${e(d(U.r_iyi,{d:trSure(o.kazanc)}))}</b></p><div><button type="button" data-su="ral">${e(U.r_al)}</button><button type="button" data-su="rkal">${e(U.r_kal)}</button></div>`:""}
const trSure=s=>sureY(Math.max(1,Math.round(s/60)));
// sınırların yol üzerindeki km'si; bulunamayan sınır ülke km'lerinin toplamından
function suSinir(){let t=0;const o=DK.km/(R.km||1);return R.sinir.map((p,i)=>{t+=R.ulke[i].km;const z=DK.iz(p);return z&&z.m<12?z.k:t*o})}
// yolun konuma en yakın noktası (DK.iz yalnız yakın çevreye bakar; bu bütün yola bakar): {k: yol km'si, m: uzaklık km}
function suEnYakin(q){let k=0,m=1e9;const c=Math.cos(q[1]*Math.PI/180),p=DK.p;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];if(!b[3])continue;const x=(b[0]-a[0])*c,y=b[1]-a[1],u=(q[0]-a[0])*c,v=q[1]-a[1],t=Math.max(0,Math.min(1,(u*x+v*y)/(x*x+y*y||1))),h=Math.hypot(u-t*x,v-t*y)*111.2;if(h<m){m=h;k=a[2]+t*(b[2]-a[2])}}return{k:k,m:m}}
// Yola 2 km'den yakınsa yolun üstündedir. Daha uzak ama 15 km içindeyse (başka yoldan gidiş) uzaklıklar en yakın noktadan sayılır; çok uzaksa son bilinen yer korunur, hiç yola girilmediyse kalkıştan. Yol yeniden hesaplanınca (DK.an) sıfırlanır
function suYer(){SU.uz=1;SU.yakin=null;if(!DK)return;if(SU.yan!==DK.an){SU.yan=DK.an;SU.k=0;SU.vardi=0}if(!SU.p)return;const z=DK.iz(SU.p);if(z&&z.m<=2){SU.uz=0;SU.k=z.k;SU.vardi=1;if(z.m>.25)SU.yakin={m:z.m,p:suNok(z.k)};return}
 const y=suEnYakin(SU.p);if(y.m<=40)SU.yakin={m:y.m,p:suNok(y.k)};if(y.m<=15){SU.k=y.k;SU.say=1}else SU.say=0}
// yolun devamındaki ilk durak: karşı taraftakiler sayılmaz; yola bağlanmamış yer en çok 500 m uzaktaysa
function suDurak(t){let en=null,ek=1e9;DK.c.forEach(s=>{delete s.g;if(!dkUy(s,t,1))return;const z=dkIz(s);if(!z)return;if(s.k===null?z.m>.5:s.f===2||s.f===4)return;if(z.k>SU.k+.3&&z.k<ek){ek=z.k;en=s}});return en?[en,ek-SU.k]:null}
// konumun (yoksa yolun ülkedeki ilk noktasının) eyaleti ve hız kuralı; kayıt yoksa null
function suEyalet(x){const l=eyaletler(x);if(!l.length)return null;const k=SU.p&&!SU.uz&&l.find(c=>EYS[c].h.some(h=>icinde(SU.p[0],SU.p[1],h)))||(SU.p&&!SU.uz?null:l[0]),q=k&&(EYM[k]||{});return q&&q.hiz?[EYS[k].ad,q.hiz]:null}
const suYol=p=>"https://www.google.com/maps/dir/?api=1&travelmode=driving&destination="+p[1].toFixed(5)+"%2C"+p[0].toFixed(5);
function suKoy(s,h){const n=SU.el.querySelector(s);if(n&&n._h!==h){n._h=h;n.innerHTML=h}}
const suBirim=mil=>new Intl.NumberFormat(LG,{style:"unit",unit:mil?"mile-per-hour":"kilometer-per-hour"}).formatToParts(1).filter(p=>p.type==="unit").map(p=>p.value).join("");
function suMetin(n,t){if(n.textContent!==t)n.textContent=t}
function suYaz(){if(!SU||!R)return;suTakipDon();suYer();suIzinGor();
 const bk=DK?suSinir():[],i=Math.min(R.ulke.length-1,bk.filter(k=>k<=SU.k+.05).length),c=R.ulke[i].i,sonU=i>=R.ulke.length-1,nx=sonU?null:R.ulke[i+1].i,q=u(c),m=moto();
 if(!DK&&!DKh&&navigator.onLine!==false)durakYukle();
 if(TRF&&trIzin)trTur();suTrfYaz();
 suKoy(".su-d",e(SU.hata?U.su_hata:!SU.p?U.su_bekle:!DK?U.r_yukl:SU.cz?U.su_cizilemedi:SU.acc>100?d(U.su_kaba,{d:suKm(SU.acc/1000,c)}):SU.uz?(SU.say?d(U.su_yakin,{d:suKm(SU.yakin.m,c)}):SU.vardi?U.su_ayri:U.su_uzak):ROTA&&SU.rh?U.r_yok:""));
 const sor=!!(DK&&SU.p&&SU.uz&&!SU.birak&&!SU.bek2),sc=SU.el.querySelector(".su-sec");if(!SU.uz&&SU.p&&DK)SU.birak=SU.cz=0;sc.hidden=!sor;suIzinGor();suKoy(".su-sec",sor?`<button type="button" data-su="buradan">${e(U.su_buradan)}</button><button type="button" data-su="kalsin">${e(suAsil&&S.a===suAsil.yeni?U.su_kal:d(U.su_adresten,{a:R.a.ad}))}</button>`:"");
 suSerit();
 if(!DK){suKoy(".su-buyuk",DKh===1||DKm?"":`<p>${e(U.r_yuky)}</p>`);return}
 const kal=Math.max(0,(sonU?DK.km:bk[i])-SU.k);let ek="",not="";
 if(sonU)ek=`<small>${bay(c,"su-by")}${e(ad(c)+" · "+R.b.ad)}</small>`;
 else{const nq=u(nx),kp=R.kapi[i],ic=sch(c)&&sch(nx),fr=feri().find(f=>f.from===c&&f.to===nx),pl=m&&nq.vin&&nq.vin.mx?U.y_vinm:nq.vin?U.y_vin0:nq.uc&&(nq.uc.tip==="gise"||nq.uc.tip==="karma")?U.y_gis:"";
  ek=`<small>${bay(nx,"su-by")}${e(ad(nx))}${kp?" · "+e(kp.ad):""}</small>${fr?`<small class="su-u">${e(fr.tren?U.s_tun:U.s_fer)}</small>`:""}`;not=[ic?U.s_ic:"",pl].filter(Boolean).join(" · ")}
 const rt=ROTA&&suRotaIzin()&&SU.rota;
 suKoy(".su-buyuk",`<span>${e(sonU?U.su_varis:U.su_sinir)}</span><b>${e(suKm(kal,c))}</b>${ek}${rt&&rt.gec>=60?`<small class="su-eta"><em>${e(d(U.r_gec,{d:trSure(rt.gec)}))}</em></small>`:""}`);
 const h=q.hz,z=h&&(m?h.m:h.a),ey=!z&&!m?suEyalet(R.ulke[i]):null,lv=(v,a)=>v?`<div><i${String(v).length>3?' class="uz"':""}>${e(v)}</i><em>${e(a)}</em></div>`:"";
 suGps(h&&h.mil);
 suKoy(".su-hiz",`${not?`<p class="su-u">${e(not)}</p>`:""}<p>${e(d(U.su_hiz,{u:ad(c)}))}${z?" · "+e(h.mil?U.mph:U.kmh):""}</p>${z?`<div>${lv(z[0],U.hs)}${lv(z[1],U.hd)}${lv(z[2],U.he)}${lv(z[3]||h.tav,z[3]?U.ho:U.hot)}</div>${h.n?`<details class="su-hn"><summary>${e(U.y_hizn)}</summary><p>${e(h.n)}</p></details>`:""}`:ey?`<p class="su-ey"><b>${e(ey[0])}:</b> <bdi${ey[1][2]?` lang="en" dir="ltr"`:""}>${e(ey[1][0])}</bdi></p>`:`<p>${e(m?U.hyokm:U.hyok)}. ${e(U.tabela)}</p>`}`);
 const durak=["e","f","d"].map(t=>[t,suDurak(t)]);SU.dur=durak;
 durak.forEach(([t,v])=>{const n=SU.el.querySelector(`.su-dur [data-t="${t}"]`),yol=v?suYol(v[0].p):null;n.classList.toggle("yok",!v);if(yol){if(n.getAttribute("href")!==yol)n.href=yol}else n.removeAttribute("href");suMetin(n.querySelector("bdi"),v?v[0].ad||U.r_adsiz:U.su_yok);suMetin(n.querySelector("b"),v?suKm(v[1],c):"")});
 suCiz();suBasla();suOto()}
// "Yolculuğa başla" ile açıldıysa ilk sağlam konumda yol bulunulan yerden çizilir (30 km'den uzaktaysa sorulur)
function suBasla(){if(!SU||!SU.basla||!DK||!SU.p||!(SU.acc<=100))return;const z=DK.iz(SU.p),m=z&&z.m<=2?z.m:SU.yakin?SU.yakin.m:99;SU.basla=0;if(m>.06&&m<=30)suBuradan()}
// alt şerit: varışa kalan yol, süre ve varış saati. Süre yol ağımızın trafiksiz tahminidir (trafiğe göre rota açıksa onun süresi)
function suSerit(){const toplam=DK?DK.km:R.km,kalan=Math.max(0,toplam-(DK?SU.k:0)),rt=ROTA&&suRotaIzin()&&SU.rota;
 if(SU.tkR!==R){SU.tkR=R;let dk=0;try{if(R.kenar)dk=yolSaat(A,R)}catch(x){}SU.dk=dk||R.km*60/85}
 const dk=rt?Math.max(1,(rt.t+rt.sn*1e3-Date.now())/6e4):Math.max(1,SU.dk*kalan/(toplam||1)),c=R.ulke[0].i,n=SU.el.querySelector(".su-more");
 suMetin(n.querySelector(".su-ck"),suKm(kalan,c));suMetin(n.querySelector(".su-cs"),sureY(Math.round(dk)));suMetin(n.querySelector(".su-cz"),saat(Date.now()+dk*6e4));suMetin(n.querySelector("small"),rt?"":U.su_tahmin)}
// yoldan uzaktayken "Konumumdan yol çiz": başlangıç bulunulan nokta olur, yol kendi yol ağımızdan bu cihazda hesaplanır; yol çıkmazsa eski yol kalır
function suBuradan(){const s=SU,p=s.p;if(!p||s.bek2)return;const c=ulkeBul(p).c,an=c&&c+"@"+(p[0]*100).toFixed(1)+","+(p[1]*100).toFixed(1)+","+U.su_konumum+",",olmadi=()=>{s.cz=1;suYaz()};if(!an||bolgeNo(an)!==bolgeNo(S.b)){olmadi();return}
 const as_=sAsil(),eski={a:S.a,as:S.as,aq:S.aq,ah:S.ah,an:S.an,kac:S.kac},ilk={a:as_.a,as:as_.as,aq:as_.aq,ah:as_.ah,an:as_.an,kac:as_.kac},ek=skSec.a,onc=suAsil,geri=()=>{Object.assign(S,eski);skSec.a=ek;suAsil=onc};
 suAsil={yeni:an,eski:ilk};suKler.add(an);Object.assign(S,{a:an,as:"",aq:"",ah:"",an:"",kac:[]});skSec.a=null;s.bek2=1;s.cz=0;suYaz();
 Promise.resolve(karoYukle()).then(()=>{s.bek2=0;const y=SU===s&&S.a===an&&rotaKur();if(!y){if(S.a===an)geri();if(SU===s)olmadi();return}
  R=y;S.i=0;S.km=0;sakla();okYenile();durakYukle();clYukle();$("ym-a")._yaz();devam();if(!acil)ciz();s.el.querySelector("header small").textContent=R.a.ad+" – "+R.b.ad;s.an="";s.takip=1;suYaz();suOrta()}).catch(()=>{s.bek2=0;geri();if(SU===s)olmadi()})}
// yoldaki sıradaki sıkışıklık (canlı trafik açıksa)
// "Yolculuğa başla" ile sürerken yoldan 300 m'den fazla ayrılınca yol kendiliğinden yeniden çizilir: 10 saniye boyunca, araç hareket hâlinde ve konum kesinken; "yolda kal" seçildiyse çizilmez.
// Yeni çizgi de yakından geçmiyorsa (yol verisinde olmayan yol) aralık her seferinde uzar, sürekli yeniden hesaplanmaz
function suOto(){const t=Date.now();if(SU.p&&!SU.yakin&&!SU.uz)SU.otoN=0;if(!SU.oto||!SU.yakin||SU.yakin.m<=.3||SU.yakin.m>30||SU.birak||SU.bek2||!(SU.acc<=40)||!(SU.hiz>=15)){SU.uzT=0;return}if(!SU.uzT)SU.uzT=t;else if(t-SU.uzT>=10000&&t-(SU.otoT||0)>=30000*Math.min(SU.otoN||0,10)){SU.otoT=t;SU.otoN=(SU.otoN||0)+1;SU.uzT=0;suBuradan()}}
function suTrfYaz(){const v=TRF?trVar():null,x=v&&DK&&!SU.uz?v.l.filter(x=>x.b>SU.k+.05).sort((a,b)=>a.a-b.a)[0]:null;let t="";if(x){const c=R.ulke[0].i,o={k:suKm(Math.max(.1,x.a-SU.k),c),d:x.s?trSure(x.s):""};t=x.a<=SU.k+.05?x.s?d(U.su_ici,o):"":d(x.s?U.su_jam:U.su_jam0,o)}suKoy(".su-trf",e(t))}
// yol üzerinde km'deki nokta ve gidiş yönü (kuzeyden saat yönünde derece)
function suNok(k){const p=DK.p;let i=p.findIndex(q=>q[2]>=k);if(i<1)i=1;const a=p[i-1],b=p[i],t=b[2]>a[2]?Math.max(0,Math.min(1,(k-a[2])/(b[2]-a[2]))):0;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
const suAci=(a,b)=>(Math.atan2((b[0]-a[0])*Math.cos(a[1]*Math.PI/180),b[1]-a[1])*180/Math.PI+360)%360;
// arabanın gösterildiği yer (yola 150 m'den yakınsa yolun üstünde) ve gidiş yönü
function suBen(){if(!SU.p)return null;const rt=ROTA&&suRotaIzin()&&SU.rota;if(rt){const z=suYakin(rt.y,SU.p);if(z.m<.15){const n=rt.y[z.i],s=rt.y.slice(z.i+1).find(q=>Math.hypot((q[0]-n[0])*Math.cos(n[1]*Math.PI/180),q[1]-n[1])>.0006);return{p:n,a:s?suAci(n,s):SU.yon}}}
 if(DK&&!SU.uz){const z=DK.iz(SU.p);if(z&&z.m<.15&&!(SU.k<.3&&!(SU.hiz>=10))){/* başlangıçta dururken nokta gerçek yerinde kalır */const n=suNok(SU.k);return{p:n,a:SU.k+.08<DK.km?suAci(n,suNok(SU.k+.08)):SU.yon}}}return{p:SU.p,a:SU.yon}}
// haritaya bakıp bırakınca 15 sn sonra takip kendiliğinden döner
// telefonun konumla verdiği hız (cihazda kalır, hiçbir yere gitmez); 5 sn'den eskiyse ya da verilmiyorsa rakam yerine tire yazılır
function suGps(mil){if(!SU)return;if(mil!==undefined)SU.mil=!!mil;const c=R.ulke[0].i,mi=SU.mil||mill()||c==="US"||c==="GB",n=SU.el.querySelector(".su-gps"),taze=typeof SU.hiz==="number"&&Date.now()-SU.hizT<5000,v=taze?nf(Math.round(mi?SU.hiz/MILKM:SU.hiz)):"–",b=suBirim(mi);suMetin(n.firstChild,v);suMetin(n.lastChild,b);n.setAttribute("aria-label",v+" "+b)}
function suTakipDon(){if(SU.takip||!SU.p||!SU.pan||Date.now()-SU.pan<15000)return;SU.takip=1;SU.pan=0;SU.el.querySelector("[data-su=takip]").hidden=true;suOrta()}
function suHarita(){if(!SU||SU.m)return;const G=window.L,h=SU.el.querySelector(".su-h"),m=G.map(h.firstChild,{zoomControl:false,touchZoom:false,zoomSnap:.5,maxZoom:19,attributionControl:false});SU.m=m;SU.kat=G.layerGroup().addTo(m);m.setView(lt_(R.ulke[0].yol[0]),13);
 // tek parmakla kaydırınca takip biter, kuzey yukarı döner ve harita kaydırılabilir
 let bas=null;h.addEventListener("pointerdown",x=>{bas=x.isPrimary?[x.clientX,x.clientY]:null});h.addEventListener("pointermove",x=>{if(bas&&x.isPrimary&&SU&&SU.takip&&Math.hypot(x.clientX-bas[0],x.clientY-bas[1])>14){bas=null;SU.takip=0;SU.pan=Date.now();SU.el.querySelector("[data-su=takip]").hidden=false;suOrta()}else if(SU&&!SU.takip&&x.isPrimary&&x.buttons)SU.pan=Date.now()});
 h.addEventListener("pointerup",()=>{bas=null});
 // iki parmak: çevirince harita döner (takip sürer, açı pusulaya basılana kadar kalır), sıkınca yakınlaşır
 let ik=null;const aci=t=>Math.atan2(t[1].clientY-t[0].clientY,t[1].clientX-t[0].clientX)*180/Math.PI,ara=t=>Math.hypot(t[1].clientX-t[0].clientX,t[1].clientY-t[0].clientY);
 h.addEventListener("touchstart",x=>{if(!SU||x.touches.length!==2)return;bas=null;SU.iki=1;ik={a:aci(x.touches),u:ara(x.touches)||1,z:SU.m.getZoom(),b:SU.aci,don:0}},{passive:true});
 h.addEventListener("touchmove",x=>{if(!SU||!ik||x.touches.length!==2)return;x.preventDefault();x.stopPropagation();const f=((aci(x.touches)-ik.a)%360+540)%360-180;if(!ik.don&&Math.abs(f)>7){ik.don=1;SU.takip=1;SU.el.querySelector("[data-su=takip]").hidden=true;SU.elle=ik.b;SU.iki=0;suOrta();SU.iki=1;ik.a=aci(x.touches);q_().style.transition="none"}
   else if(ik.don){SU.aci=SU.elle=ik.b+f;q_().style.transform=`rotate(${SU.aci.toFixed(1)}deg)`;h.style.setProperty("--don",`${(-SU.aci).toFixed(1)}deg`);const y=SU.el.querySelector("[data-su=yon]").firstChild;y.style.transform=`rotate(${SU.aci.toFixed(1)}deg)`}
   const z=Math.max(5,Math.min(18,ik.z+Math.log2((ara(x.touches)||1)/ik.u)));if(Math.abs(z-ik.z)>.15){ik.olcek=1;SU.m.setZoom(z,{animate:false})}},{passive:false,capture:true});
 const birak=x=>{if(!SU||!ik||x.touches.length>1)return;if(ik.olcek)SU.z=Math.round(SU.m.getZoom()*2)/2;ik=null;SU.iki=0;q_().style.transition="";suOrta()},q_=()=>h.firstChild;
 h.addEventListener("touchend",birak,{passive:true});h.addEventListener("touchcancel",birak,{passive:true});
 if(window.ResizeObserver){SU.ro=new ResizeObserver(()=>{if(SU)suOrta()});SU.ro.observe(h)}if(KRT&&DS.hk)suKaro();suCiz();suOrta()}
// internet yokken izin kutusu çizgiyi örtmez; başlangıç sorulurken düğmelerin üstüne binmez, seçimden sonra görünür
function suIzinGor(){const n=SU&&SU.el.querySelector(".su-izin");if(n)n.hidden=navigator.onLine===false||!SU.el.querySelector(".su-sec").hidden}
// kaynak yazısı görseller istenir istenmez görünür (görsel geç inse de yazısız harita olmaz)
function suKaro(){if(!KRT||!SU||!SU.m||SU.karo)return;SU.karo=karoKat(suGece(),{tileSize:512,zoomOffset:-1}).addTo(SU.m);SU.el.querySelector(".su-kr").hidden=false;SU.el.classList.toggle("su-gunduz",!suGece())}
// takipte harita gidiş yönüne döner, araba alttan üçte birdedir; döndürülen kare ekranın köşelerini de örtecek büyüklüktedir
function suOrta(){if(!SU||!SU.m||SU.iki)return;const h=SU.el.querySelector(".su-h"),q=h.firstChild,w=h.clientWidth,y=h.clientHeight;if(!w||!y)return;const b=suBen(),izle=SU.takip&&SU.p&&!(SU.uz&&!DK),tum=!!(SU.uz&&SU.birak&&DK&&SU.p),don=izle&&!tum&&!SU.yakin&&!SU.kuzey&&b&&b.a!==null&&b.a!==undefined,elle=izle&&!tum&&typeof SU.elle==="number",doner=don||elle;
 const hr=h.getBoundingClientRect(),kutu=s=>{const n=SU.el.querySelector(s);return n&&!n.hidden&&n.offsetHeight?n.getBoundingClientRect():null},ust=kutu(".su-kart"),ab=kutu(".su-sec")||kutu(".su-izin"),sira=kutu(".su-sira"),ustB=ust?ust.bottom-hr.top:0,altB=ab?ab.top-hr.top:sira?sira.top-hr.top:y;
 let g=[0,0,w,y];if(izle&&(!SU.yakin||elle||typeof SU.z==="number")&&!tum){const ax=w/2,ay=Math.round(Math.max(Math.min(y*.68,altB-32),Math.min(ustB+40,y*.6))),uzak=Math.max(ay,y-ay),r=Math.ceil(Math.hypot(ax,uzak));g=doner?[ax-r,ay-r,2*r,2*r]:[0,ay-uzak,w,2*uzak]}
 const olc=g.join();if(SU.olc!==olc){SU.olc=olc;q.style.cssText=`left:${g[0]}px;top:${g[1]}px;width:${g[2]}px;height:${g[3]}px`;SU.m.invalidateSize({animate:false,pan:false})}
 const h_=elle?SU.elle:don?-b.a:0;SU.aci+=((h_-SU.aci)%360+540)%360-180;q.style.transform=`rotate(${SU.aci.toFixed(1)}deg)`;h.style.setProperty("--don",`${(-SU.aci).toFixed(1)}deg`);
 SU.m.dragging[doner?"disable":"enable"]();
 const yon=SU.el.querySelector("[data-su=yon]");yon.hidden=!SU.p;yon.firstChild.style.transform=`rotate(${SU.aci.toFixed(1)}deg)`;yon.setAttribute("aria-label",SU.kuzey?U.su_yonum:U.su_kuzey);
 SU.el.querySelector("[data-su=takip]").hidden=!!SU.takip&&typeof SU.z!=="number";
 if(!SU.takip)return;
 // yoldan uzakta: girilen yol korunduysa bütün yol ve bulunulan yer, değilse bulunulan yer ile yolun en yakın noktası gösterilir; seçim düğmeleri yeri örtmez
 if(tum){SU.m.fitBounds(window.L.latLngBounds(hYol().y).extend(lt_(SU.p)),{paddingTopLeft:[30,ustB+20],paddingBottomRight:[30,y-altB+20],animate:false});return}
 if(SU.yakin&&!elle&&typeof SU.z!=="number"){SU.m.fitBounds([lt_(SU.p),lt_(SU.yakin.p)],{paddingTopLeft:[50,ustB+30],paddingBottomRight:[50,y-altB+30],maxZoom:15,animate:false});return}const z=typeof SU.z==="number"?SU.z:!SU.p?12:SU.hiz!==null&&SU.hiz!==undefined&&SU.hiz<35?15:SU.hiz<90?14.5:14;SU.m.setView(lt_(izle?b.p:SU.p&&!(SU.uz&&!DK)?SU.p:R.ulke[0].yol[0]),z,{animate:false})}
function suCiz(){if(!SU||!SU.m)return;const G=window.L,K=SU.kat,b=suBen(),rt=ROTA&&suRotaIzin()&&SU.rota,tr=TRF&&trVar(),im=[SU.p&&Math.round(SU.acc/10),SU.p,DK?DK.an:"",b&&b.p,b&&b.a,rt?rt.t:"",SU.oneri?SU.oneri.r.t:"",tr?tr.t:"",(SU.dur||[]).map(x=>x[1]&&x[1][0].p.join()),SU.yakin&&SU.yakin.p.join()].join("|");if(im===SU.an)return;SU.an=im;K.clearLayers();
 const cz=(y,o)=>G.polyline(y,Object.assign({interactive:false},o)).addTo(K),yol=(y,renk,w)=>{cz(y,{color:"#fff",weight:w+6,opacity:.95});cz(y,{color:renk,weight:w})},q=hYol();
 if(rt){cz(q.y,{color:"#8a93a6",weight:4,dashArray:"6 8"});if(SU.oneri)yol(SU.oneri.r.y.map(lt_),"#0b7550",6);yol(rt.y.map(lt_),"#1668e3",14)}else{yol(q.y,"#1668e3",14);
  // geçilen kısım gri
  if(DK&&SU.k>.1){const g=[[]];DK.p.forEach(p=>{if(p[2]>SU.k)return;if(!p[3])g.push([]);g[g.length-1].push(lt_(p))});cz(g,{color:"#9aa3b5",weight:14})}
  if(tr)trCiz().forEach(x=>cz(x.y.map(lt_),{color:x.r,weight:14}))}
 cz(q.k,{color:"#1668e3",weight:4,dashArray:"4 8"});feri().forEach(f=>cz(f.yol.map(lt_),{color:"#5aa9f0",weight:3,dashArray:"2 8"}));
 const im_=(p,cls,html,n,z)=>G.marker(lt_(p),{keyboard:false,interactive:false,zIndexOffset:z||0,icon:G.divIcon({className:cls,html:html,iconSize:[n,n]})}).addTo(K);
 (SU.dur||[]).forEach(([t,v])=>{if(v)im_(v[0].p,"su-im",`<span><svg viewBox="0 0 24 24">${SUIK[t]}</svg></span>`,30)});
 konlu().forEach((x,i)=>im_(x.p,"su-im su-ark",`<span>${e(x.a?x.a.charAt(0).toLocaleUpperCase(LG):nf(i+1))}</span>`,30));
 if(SU.yakin&&SU.p){cz([lt_(SU.p),lt_(SU.yakin.p)],{color:"#e0773a",weight:4,dashArray:"4 8"});im_(SU.yakin.p,"su-im su-yk","<span></span>",18,500)}
 // yolun başı ve sonu: uzaktan da seçilen iki ayrı işaret, yer adıyla (harita dönse de dik durur)
 const uc=(ll,cls,a)=>G.marker(ll,{keyboard:false,interactive:false,zIndexOffset:cls==="son"?1500:1400,icon:G.divIcon({className:"su-uc su-"+cls,html:`<span><b>${e(a)}</b><i></i></span>`,iconSize:[0,0]})}).addTo(K);
 if(q.y.length){const son=q.y[q.y.length-1],bas=q.y[0][0];
  // yol verisinde ara sokaklar yok: yol en yakın ana yoldan başlar. Bulunulan yerden yolun başına kesik çizgi çekilir; başlangıç "Konumum" ise işareti gerçek yerde durur
  const km=(p,w)=>Math.hypot((p[0]-w[0])*111.2,(p[1]-w[1])*111.2*Math.cos(w[0]*Math.PI/180)),k=suAsil&&S.a===suAsil.yeni&&String(S.a).match(/@(-?[\d.]+),(-?[\d.]+)/),kp=k&&[+k[2]/100,+k[1]/100];
  if(kp&&SU.p&&!SU.basK&&km(lt_(SU.p),kp)<.15)SU.basK=lt_(SU.p);
  const yer=kp?SU.basK&&km(SU.basK,kp)<.15?SU.basK:kp:bas,z=DK&&SU.p&&DK.iz(SU.p);
  if(SU.p&&!SU.yakin&&SU.k<.3&&!(SU.hiz>=10)&&(!z||z.m>.03)&&km(lt_(SU.p),bas)<1.5&&km(lt_(SU.p),bas)>.03)cz([lt_(SU.p),bas],{color:"#1668e3",weight:5,dashArray:"2 10"});
  else if(kp&&km(yer,bas)>.03&&SU.k<.3)cz([yer,bas],{color:"#1668e3",weight:5,dashArray:"2 10"});
  uc(yer,"bas",R.a.ad);uc(son[son.length-1],"son",R.b.ad)}
 // konumun doğruluk çemberi: nokta kesin değilse ne kadar yanılabileceği görünür
 if(SU.p&&SU.acc>25)G.circle(lt_(SU.p),{radius:SU.acc,interactive:false,color:"#1668e3",weight:1,fillOpacity:.14}).addTo(K);
 if(b)im_(b.p,"su-ben",`<span${b.a===null||b.a===undefined?' class="yonsuz"':` style="transform:rotate(${Math.round(b.a)}deg)"`}></span>`,56,3000)}
