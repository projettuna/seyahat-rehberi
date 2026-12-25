/* ---- Şarjda boş yer var mı? (25.12.2026) ----
   İstek yalnız düğmeye basınca, kendi sunucumuzdan geçer (sunucu.mjs "sarj"); giden yalnız listede görünen en çok 8 istasyonun yeri ya da numarasıdır.
   Kaynak saatleri "son değişiklik"tir: 24 saatten eski bildirim donmuş olabilir, "bilinmiyor" sayılır. Sonuç yalnız bellekte ve 10 dakika durur.
   İki işletmeci yan yanaysa ayrı ayrı yazılır; hangi kaydın listedeki istasyon olduğu tahmin edilmez. */
const CB={},CBK={DE:"NVBW · MobiData BW (dl-de/by-2-0), Eco-Movement, EnBW (CC BY 4.0)",NL:"NDW (CC0)",FI:"Fintraffic / digitraffic.fi (CC BY 4.0)",LT:"Via Lietuva (CC BY 4.0)",LU:"Chargy, data.public.lu (CC0)",FR:"transport.data.gouv.fr (Licence Ouverte 2.0)",LV:"Eco-Movement, transportdata.gov.lv (CC0)"},CBG=864e5,CBO=6e5;
let cbIs=0,cbNot="",cbFi=null,cbGor=[];
const cbA=s=>s.p[0].toFixed(5)+","+s.p[1].toFixed(5);
// istasyonun ülkesi: resmî listeden geldiyse kesin; değilse kaba sınırdan, sınıra 3 km'den yakınsa iki ülkeye de sorulur
const cbU=s=>s.cu||(s.cu=s.x.f?s.x.f==="D"?["DE"]:s.x.f==="N"?["NL"]:["FR"]:(u=>u.c?[u.c].concat(u.y):[])(ulkeBul(s.p)).filter(c=>CBK[c]));
const cbDrm=t=>/^AVAILABLE$/.test(t)?"b":/^(CHARGING|BLOCKED|RESERVED|OCCUPIED|PREPARING|FINISHING|SUSPENDED_EVS?E?)$/.test(t)?"d":/^(OUTOFORDER|INOPERATIVE|FAULT|FAULTED|UNAVAILABLE)$/.test(t)?"k":/^(REMOVED|PLANNED)$/.test(t)?"":"x";
const cbZam=t=>{const z=Date.parse(t||"");return z>0&&z<Date.now()+9e5?z:0};
// Litvanya saat dilimini yazmaz, yerel saattir (kaynağın kendi UTC damgasıyla karşılaştırıldı)
const cbLt=t=>{if(!t||/Z|[+-]\d\d:\d\d$/.test(t))return cbZam(t);const u=Date.parse(t+"Z");if(!u)return 0;const y=new Date(u).toLocaleString("sv-SE",{timeZone:"Europe/Vilnius"}).replace(" ","T")+"Z";return cbZam(new Date(2*u-Date.parse(y)).toISOString())};
// Almanya'da işletmeci özel kişi olabilir: ad yalnız kurum olduğu belliyse yazılır (kural kaynak/yol/durak/resmi-isim.json ile aynı yönde)
const cbAd=(u,a)=>{a=String(a||"").replace(/^[A-Z]{2}\*/,"").trim().slice(0,70);if(!a)return"";if(u!=="DE")return a;if(/\be\.\s?K|\bGbR\b|\bInh\b/i.test(a))return"";return/\b(GmbH|mbH|AG|SE|KG|B\.V\.|Inc|Stadtwerke|Energie\w*|Energy|Haftung|Aktiengesellschaft)\b/i.test(a)||!/\s/.test(a)||/^(Shell|Aral|Vattenfall|Mer|E\.ON|Plenitude|Contipark|Q-Park|ORLEN|Porsche|Univers|Total|BP|Fastned|Allego)\b/i.test(a)?a:""};
// ham cevap → [{p, ad, n:[{i, t, z}]} ya da {p, ad, z, tip:[{t, b, n}]}]
const CBT={IEC_62196_T2:"Type 2",IEC_62196_T2_COMBO:"CCS",CHADEMO:"CHAdeMO",IEC_62196_T1:"Type 1",TESLA_S:"Tesla",TESLA_R:"Tesla"};
const cbCoz={
 DE:j=>j.flatMap(q=>q?q.items:[]).map(q=>({p:[+q.coordinates.lon,+q.coordinates.lat],ad:cbAd("DE",q.operator&&q.operator.name),n:q.evses.map(v=>({i:String(v.evse_id||v.uid).replace(/\W/g,""),t:v.status,z:cbZam(v.status_last_updated)}))})),
 NL:j=>j.flatMap(q=>q?q.features:[]).map(q=>({i:q.id,p:q.geometry.coordinates,ad:cbAd("NL",q.properties.operator_name),z:cbZam(q.properties.last_updated),tip:q.properties.availabilities.map(a=>({t:CBT[a.connector_type]||"",b:+a.available,n:+a.total}))})),
 LT:j=>j.data.map(q=>({p:[+q.coordinates.longitude,+q.coordinates.latitude],ad:cbAd("LT",q.operator&&q.operator.name),n:q.evses.map(v=>({i:"LT"+v.uid,t:v.status,z:cbLt(v.last_updated)}))})),
 LU:t=>{const x=new DOMParser().parseFromString(t,"text/xml"),o=[];if(!x.querySelector("Placemark"))throw 0;const s=Date.now();x.querySelectorAll("Placemark").forEach(m=>{const k=m.querySelector("coordinates"),n=[];if(!k)return;m.querySelectorAll('Data[name="chargingdevice"] value').forEach(v=>{JSON.parse(v.textContent).connectors.forEach(c=>n.push({i:"LU"+c.id,t:c.description==="OFFLINE"?"":c.description,z:s,yz:1}))});o.push({p:k.textContent.trim().split(",").map(Number),ad:"Chargy",n:n})});return o}
};
// Fransa: canlı dosya bütün ülkedir ve yer yazmaz; numaralar kendi sitemizdeki 1 derecelik karelerden bulunur (durak/canli-fr.py). Yakında kayıt yoksa dosya hiç inmez.
// Saat dilimi yazmayan kayıt "bilinmiyor" sayılır: saati belirsizdir, bu kayıtların çoğu da bir gün boyunca hiç yenilenmedi (25.12.2026'da ölçüldü)
let cbFm=null;const cbFk={};
async function cbFr(l,s){const k=[...new Set(l.flatMap(q=>[-.0012,.0012].flatMap(a=>[-.0012,.0012].map(b=>Math.floor(q.p[1]+a)+"_"+Math.floor(q.p[0]+b)))))],yer=[],N=new Map();
 await Promise.all(k.map(async x=>{const j=cbFk[x]=cbFk[x]||await fetch("/veri/yol/sarj-fr/"+x+".json",{signal:s}).then(r=>{if(r.status===404)return{a:[],y:[]};if(!r.ok)throw 0;return r.json()});j.y.forEach(y=>{if(l.some(q=>mt(q.p,[y[0],y[1]])<=.08))yer.push({p:[y[0],y[1]],ad:j.a[y[2]],ts:j.a[y[3]],n:y[5].split(" ").map(z=>y[4]+z)})})}));if(!yer.length)return[];
 if(!cbFm||Date.now()-cbFm.z>6e4){const z=Date.now(),t=await cbGet({u:"FR"},s);cbFm={z:z,m:t};setTimeout(()=>{if(cbFm&&cbFm.z===z)cbFm=null},6e4)}
 const m=cbFm.m,bs=m.indexOf("\n"),b=m.slice(0,bs).replace(/^\ufeff/,"").trim().split(","),[ki,ke,ko,kh]=["id_pdc_itinerance","etat_pdc","occupation_pdc","horodatage"].map(a=>b.indexOf(a));if(ki!==0||ke<0||ko<0||kh<0||!m.endsWith("\n")){cbFm=null;throw 0}
 yer.forEach(y=>y.n.forEach(i=>N.set(i,{t:"",z:0})));
 for(let i=bs+1,j;i<m.length;i=j+1){j=m.indexOf("\n",i);const e=N.get(m.slice(i,m.indexOf(",",i)));if(!e)continue;const r=m.slice(i,j).trim().split(","),h=r[kh]||"",z=/(Z|[+-]\d\d:\d\d)$/.test(h)?cbZam(h.replace(" ","T").replace(/(\.\d{3})\d+/,"$1")):0,t=r[ke]==="hors_service"?"OUTOFORDER":r[ke]!=="en_service"?"":r[ko]==="libre"?"AVAILABLE":/^(occupe|reserve)$/.test(r[ko])?"OCCUPIED":"";
  if(z>e.z||z===e.z&&t!=="AVAILABLE"){e.z=z;e.t=t}}
 return yer.map(y=>({p:y.p,ad:cbAd("FR",y.ad),ts:y.ts,n:y.n.map(i=>({i:i,t:N.get(i).t,z:N.get(i).z}))}))}
// Letonya: canlı dosya bütün ülkedir ve yer yazmaz; numaralar veri/yol/sarj-lv.json'dan (durak/canli-lv.py). Yakında kayıt yoksa dosya inmez
let cbLl=null;
async function cbLv(l,s){cbLl=cbLl||await fetch("/veri/yol/sarj-lv.json",{signal:s}).then(r=>{if(!r.ok)throw 0;return r.json()});const yer=cbLl.y.filter(y=>l.some(q=>mt(q.p,[y[1],y[2]])<=.08));if(!yer.length)return[];
 const x=new DOMParser().parseFromString(await cbGet({u:"LV"},s),"text/xml"),T=(e,a)=>[...e.getElementsByTagNameNS("*",a)],M=new Map(T(x,"energyInfrastructureSiteStatus").map(q=>[T(q,"reference")[0].getAttribute("id"),q]));if(!M.size||T(x,"parsererror").length)throw 0;
 return yer.map(y=>({p:[y[1],y[2]],ad:cbAd("LV",cbLl.a[y[3]]),n:M.has(y[0])?T(M.get(y[0]),"refillPointStatus").map(r=>({i:T(r,"reference")[0].getAttribute("id"),t:T(r,"status")[0].textContent.toUpperCase(),z:cbZam(T(r.parentNode,"lastUpdated")[0].textContent)})):[]}))}
async function cbSor(u,l){const c=new AbortController(),z=setTimeout(()=>c.abort(),u==="FR"?45000:15000);try{let g={u:u},yer=null;if(u==="FR")return await cbFr(l,c.signal);if(u==="LV")return await cbLv(l,c.signal);
  if(u==="DE"||u==="NL")g.p=l.map(s=>[s.p[1],s.p[0]]);
  if(u==="FI"){cbFi=cbFi||await fetch("/veri/yol/sarj-fi.json",{signal:c.signal}).then(r=>{if(!r.ok)throw 0;return r.json()});yer=[];l.forEach(s=>cbFi.y.forEach(y=>{if(yer.indexOf(y)<0&&mt(s.p,[y[1],y[2]])<=.08)yer.push(y)}));if(!yer.length)return[];g=[];for(let i=0;i<yer.length&&i<16;i+=8)g.push(yer.slice(i,i+8));
   const o=await Promise.all(g.map(d=>cbGet({u:u,i:d.map(y=>y[0])},c.signal).then(t=>JSON.parse(t).map((q,i)=>q&&{p:[d[i][1],d[i][2]],ad:cbAd("FI",cbFi.a[d[i][3]]),n:q.statuses.map(v=>({i:v.evseId,t:v.status,z:cbZam(v.lastUpdatedAt)}))}))));const k=o.flat();if(k.some(q=>!q)||yer.length>16)k.eksik=1;const r=k.filter(Boolean);r.eksik=k.eksik;return r}
  const t=await cbGet(g,c.signal);if(u==="LU")return cbCoz.LU(t);const j=JSON.parse(t),o=cbCoz[u](j);if(g.p)o.yok=l.filter((s,i)=>!j[i]);return o}finally{clearTimeout(z)}}
const cbGet=(g,s)=>fetch(SRV+"/v1/sarj",{method:"POST",headers:{"content-type":"text/plain"},body:JSON.stringify(g),signal:s,credentials:"omit",referrerPolicy:"no-referrer"}).then(r=>{if(!r.ok)throw r.status;return r.text()});
// 80 m içindeki kayıtlar işletmeciye göre toplanır; aynı şarj noktası iki kaynakta varsa yenisi sayılır
function cbTop(s,l){const g={};l.filter(q=>mt(s.p,q.p)<=.08).forEach(q=>{const k=q.ad.toLowerCase(),o=g[k]=g[k]||{ad:q.ad,n:{},tip:{},b:0,d:0,k:0,x:0,z:0,gor:{},ts:[]};if(q.ts)o.ts.push(q.ts);
  if(q.tip){if(o.gor[q.i])return;o.gor[q.i]=1;const es=!(Date.now()-q.z<CBG);if(!es)o.z=Math.max(o.z,q.z);q.tip.forEach(a=>{if(!(a.n>0&&a.b>=0&&a.b<=a.n))return;if(es){o.x+=a.n;return}const y=o.tip[a.t]=o.tip[a.t]||[0,0];y[0]+=a.b;y[1]+=a.n;o.b+=a.b;o.d+=a.n-a.b})}
  else q.n.forEach(v=>{const e=o.n[v.i];if(!e||v.z>e.z)o.n[v.i]=v})});
 return Object.values(g).map(o=>{Object.values(o.n).forEach(v=>{const t=cbDrm(v.t);if(!t)return;const y=t!=="x"&&Date.now()-v.z<CBG;o[y?t:"x"]++;if(v.yz)o.yz=1;else if(y)o.z=Math.max(o.z,v.z)});delete o.n;delete o.gor;return o}).filter(o=>o.b+o.d+o.k+o.x)}
async function cbBak(){if(cbIs||navigator.onLine===false)return;const g=cbGor.filter(s=>cbU(s).length),n=Date.now(),l=g.slice().sort((a,b)=>((CB[cbA(a)]||{}).z||0)-((CB[cbA(b)]||{}).z||0)).slice(0,8);if(!l.length)return;cbIs=1;cbNot="";cbCiz();
 const u=[...new Set(l.flatMap(cbU))],o={};await Promise.all(u.map(c=>cbSor(c,l.filter(s=>cbU(s).indexOf(c)>=0)).then(r=>{o[c]=r},k=>{o[c]=0;if(k===429)cbNot=U.bs_kota})));let ol=0;
 l.forEach(s=>{const k=cbU(s),yok=k.some(c=>o[c]&&o[c].yok&&o[c].yok.indexOf(s)>=0),r=yok?[]:cbTop(s,k.flatMap(c=>o[c]||[])),h=yok||k.some(c=>!o[c]||o[c].eksik);if(!r.length&&h&&k.every(c=>!o[c]))return;ol++;CB[cbA(s)]={z:Date.now(),l:r,h:!r.length&&h}});
 cbIs=0;if(!ol)cbNot=cbNot||U.bs_hata;setTimeout(()=>cbCiz(),CBO+500);cbCiz(1)}
function cbCiz(){const a=document.activeElement&&document.activeElement.dataset.r==="bos";dkTaze();const b=a&&yd.querySelector('[data-r="bos"]');if(b)b.focus({preventScroll:true})}
const cbSaat=z=>{const t=new Date(z),b=t.toDateString()===new Date().toDateString();return new Intl.DateTimeFormat(LG,b?{hour:"2-digit",minute:"2-digit"}:{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(t)};
const cbTaze=s=>{const c=CB[cbA(s)];if(c&&Date.now()-c.z>=CBO){delete CB[cbA(s)];return null}return c};
// bir istasyonun sonucu; listede ve haritadaki kutucukta aynı
function cbYaz(s){if(s.t!=="e"||!SRV)return"";const c=cbTaze(s);if(!c)return"";if(!c.l.length)return`<small class="yr-cb">${e(c.h?U.bs_hata:U.bs_yok)}</small>`;
 const ad=(s.ad||"").toLowerCase(),kn=ad.length>2?c.l.filter(o=>[o.ad].concat(o.ts).some(a=>a&&a.length>1&&(a.toLowerCase().indexOf(ad)>=0||ad.indexOf(a.toLowerCase())>=0))):[],l=kn.length?kn:c.l,tek=l.length===1?l[0]:null;
 const bas=tek?tek.b?["ok",U.bs_var]:tek.x?["",U.bs_bel]:["w",U.bs_dol]:null;
 return`<span class="yr-cb">${bas?`<span class="yr-t ${bas[0]}">${e(bas[1])}</span>`:`<small>${e(U.bs_cok)}</small>`}${l.map(o=>{const t=Object.keys(o.tip),p=t.length?t.map(k=>d(U.bs_tip,{t:k||U.bs_dig,b:nf(o.tip[k][0]),n:nf(o.tip[k][1])})):[o.b&&d(U.bs_b,{n:nf(o.b)}),o.d&&d(U.bs_d,{n:nf(o.d)}),o.k&&d(U.bs_k,{n:nf(o.k)})];if(o.x)p.push(d(U.bs_x,{n:nf(o.x)}));return`<small><bdi>${e(o.ad||U.bs_adsiz)}</bdi>: ${e(p.filter(Boolean).join(" · "))}${o.z?" · "+e(d(U.bs_son,{t:cbSaat(o.z)})):o.yz?" · "+e(U.bs_yz):""}</small>`}).join("")}</span>`}
// düğme: yalnız listede canlı bilgisi olan bir ülkenin istasyonu varsa görünür
function cbKutu(l,yk){cbGor=l;if(!SRV)return"";const v=l.filter(s=>cbU(s).length);if(!v.length)return"";const off=navigator.onLine===false,c=v.map(cbTaze).filter(Boolean),z=c.length?Math.min(...c.map(q=>q.z)):0;
 return`<div class="y-box yr-bos"><p><b>${e(U.bs_bas)}</b></p><button type="button" class="y-btn go" data-r="bos"${off||cbIs?` aria-disabled="true"`:""}>${e(cbIs?U.bs_bak:c.length?U.bs_yen:U.bs_btn)}</button><p class="y-kuc" role="status">${e(off?U.bs_off:cbNot||(z?d(U.bs_al,{t:cbSaat(z)}):""))}</p><p class="y-kuc">${e(U.bs_giz+(yk?" "+U.bs_giz2:""))}${v.some(s=>cbU(s).indexOf("FR")>=0)?" "+e(U.bs_fr):""}${v.length<l.length?" "+e(U.bs_ulk):""}</p></div>`}
const cbKaynak=()=>{const u=[...new Set((DK?DK.uk:[]).map(q=>q[0]).filter(c=>CBK[c]))];return SRV&&u.length?`<p class="y-lead y-kuc">${e(U.bs_kay)} <bdi dir="ltr">${e(u.map(c=>CBK[c]).join("; "))}</bdi> · <a href="/veri/yol/durak/KAYNAK.txt" target="_blank" rel="noopener">${e(U.bs_lis)}</a></p>`:""};
["online","offline"].forEach(o=>addEventListener(o,()=>{if(yd.open&&S.t==="r"&&DS.tur==="e")dkTaze()}));
// Türkiye'de canlı bilgi veren açık kaynak yok: istasyonun yanına işletmecinin kendi haritası konur. 1: işletmeci o sayfada anlık durum gösterdiğini kendisi yazıyor (25.12.2026'da bakıldı)
const CBI=[[/^(togg )?trugo(?![a-z])/i,"https://trugo.com.tr/individual/network",1],[/^astor ?([sş]arj|enerji)/i,"https://astorsarj.com.tr/harita/",1],[/^zes(?![a-z])/i,"https://zes.net/en/charging-stations"],[/^e[sş]arj(?![a-z])/i,"https://esarj.com/tr/esarj-noktalari"],[/^wat mobilite/i,"https://www.watmobilite.com/istasyon-haritasi"],[/^otopriz/i,"https://otopriz.com.tr/"],[/^voltrun/i,"https://www.voltrun.com/en#station-map"]];
function cbIsl(s){if(s.t!=="e"||!s.ad)return"";const i=CBI.find(q=>q[0].test(s.ad));if(!i||ulkeBul(s.p).c!=="TR")return"";return`<a href="${i[1]}" target="_blank" rel="noopener">${e(i[2]?U.bs_istc:U.bs_ist)}</a>`}
