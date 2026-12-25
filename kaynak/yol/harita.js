/* ---- sokak haritası: internet varken Leaflet (/app/leaflet/) + OpenStreetMap görselleri, yokken altındaki çizim ----
   Görseller yalnız ekrandaki harita için istenir ve kaydedilmez (OSM kuralı: önceden indirme yok).
   Kişinin yerini gösteren haritada (gz) görseller ancak "Sokak haritasını aç"a basılınca istenir; seçim DS.osm'de kalır.
   HV: ekrandaki haritanın verisi {an: görünüm kimliği, sinir: sığdırılacak noktalar, no: numaralı yerler, cok: öbür yerler, sb: sınırlar, ki: arkadaşlar, yer, gz}
   HM: tek Leaflet haritası; ekran yeniden yazılınca yeni kutuya taşınır, bakılan yer korunur. */
let HV=null,HM=null,LFY=null,hTam=0,hUst=0;
const lt_=p=>[p[1],p[0]];
const lfYukle=()=>window.L?Promise.resolve():LFY||(LFY=new Promise((ok,no)=>{const c=document.createElement("link");c.rel="stylesheet";c.href="/app/leaflet/leaflet.css";const s=document.createElement("script");s.src="/app/leaflet/leaflet.js";s.onload=()=>ok();s.onerror=()=>{LFY=null;no()};document.head.append(c,s)}));
function hKutu(svg,v){HV=v;const gz=v.gz&&!DS.osm;return`<div class="y-hk${hTam?" tam":""}">${svg}<p class="y-hn" hidden>${e(U.h_net)}</p></div>${gz?`<button type="button" class="y-btn" data-h="osm">${e(U.h_ac)}</button><p class="y-lead y-kuc">${e(U.h_ac2)}</p>`:""}`}
// yolun gerçek çizgisi: yol dosyaları indiyse sokaklara oturan noktalar, yoksa kaba ağ. k: kasabadan yola kuş uçuşu bağlantı, kesik çizilir
function hYol(){if(DK&&DK.an===dkAn(R)){const o=[],k=[];let on=null;DK.p.forEach(p=>{const h=p[5]?k:o;if(!p[3]||!on)h.push([]);else if(!!p[5]!==!!on[5]||!h.length)h.push([lt_(on)]);h[h.length-1].push(lt_(p));on=p});return{y:o,k:k}}const y=[];R.ulke.forEach(x=>x.yol.forEach((p,i)=>{if(!i||p[2])y.push([]);/* p[2]: feribottan inilen nokta, çizgi denizden geçmez */y[y.length-1].push(lt_(p))}));return{y:y,k:[]}}
// geniş ekranda harita hep yandadır: bölümün kendi haritası yoksa yolun haritası konur
const GNS=matchMedia("(min-width:900px)");GNS.addEventListener("change",()=>{if(yd.open){hTam=0;if(HM)HM.an=0;hKur()}});
function hGen(){const g=$("y-gen"),v=[].some.call(yd.querySelectorAll(".y-hk"),x=>!g||!g.contains(x));if(v||!GNS.matches){if(g)g.remove()}else if(!g&&R)$("y-m").insertAdjacentHTML("beforeend",`<div id="y-gen">${harita(S.i)}</div>`)}
function hKur(){hGen();const k=yd.querySelector(".y-hk");if(!k||!HV)return;if(HV.gz&&!DS.osm){hTam=0;k.classList.remove("tam");return}
 const n=k.querySelector(".y-hn"),yok=()=>{if(HM)HM.ok=0;hKucult();k.classList.remove("ac");n.hidden=false};if(navigator.onLine===false){yok();return}
 lfYukle().then(()=>{if(!k.isConnected||!yd.open)return;const G=window.L;
  if(!HM){const el=document.createElement("div");el.className="y-hl";k.appendChild(el);const m=G.map(el,{zoomControl:false,scrollWheelZoom:false,zoomSnap:.5,maxZoom:19,dragging:matchMedia("(pointer:fine)").matches}),t=G.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'});
   m.attributionControl.setPrefix(false);m.createPane("y-ad").style.zIndex=590;/* yer adları numaraların altında: şehre yaklaşan arkadaş adın arkasında kalıyordu */HM={el:el,m:m,t:t,ok:0,kat:G.layerGroup(),r:G.canvas({padding:.3,tolerance:10})};m.setView([48,15],4);HM.kat.addTo(m);
   t.on("tileload",()=>{HM.ok=1;hGor()});t.on("tileerror",()=>{if(!HM.ok)hGor()});t.addTo(m)}
  k.appendChild(HM.el);if(!k.querySelector(".y-hd"))k.insertAdjacentHTML("beforeend",`<div class="y-hd"><button type="button" data-h="tam"></button><button type="button" data-h="art" aria-label="${e(U.h_yak)}">+</button><button type="button" data-h="eks" aria-label="${e(U.h_uz)}">−</button></div>`);
  if(!HM.ok&&HM.an){HM.t.remove();HM.t.addTo(HM.m)}/* redraw() yarım yakınlaştırmayı yuvarlamaz, "6.5" adresli görsel ister */if(HM.ok)k.classList.add("ac");hBoy();hKat();if(HM.an!==HV.an){HM.an=HV.an;HM.m.closePopup();hSig()}hGor()}).catch(yok)}
const hSig=()=>HM.m.fitBounds(window.L.latLngBounds(HV.sinir.map(lt_)),Object.assign({maxZoom:16,animate:false},GNS.matches?{paddingTopLeft:[70,60],paddingBottomRight:[100,60]}:{paddingTopLeft:[26,26],paddingBottomRight:[66,40]}/* sağ altta kaynak yazısı var */));
// ilk görsel gelene kadar çizim görünür; hiç gelmezse çizim ve notu kalır
function hGor(){const k=yd.querySelector(".y-hk");if(!k||!HM||HM.el.parentNode!==k)return;const ilk=HM.ok&&!k.classList.contains("ac");k.classList.toggle("ac",!!HM.ok);k.querySelector(".y-hn").hidden=!!HM.ok;if(ilk){hBoy();hSig()}/* kutu görselle birlikte uzar: yeni boy bildirilmezse alt kenar boş kalır */}
function hBoy(){const k=HM.el.parentNode;if(!k)return;k.classList.toggle("tam",!!hTam);const b=k.querySelector("[data-h=tam]");if(b){b.textContent=hTam?"×":"⛶";b.setAttribute("aria-label",hTam?U.h_kuc:U.h_buy)}const ince=matchMedia("(pointer:fine)").matches;HM.m.dragging[hTam||ince||GNS.matches?"enable":"disable"]();HM.m.scrollWheelZoom[hTam||GNS.matches?"enable":"disable"]();HM.m.invalidateSize({animate:false})}
function hKucult(){if(!hTam)return;hTam=0;if(HM&&HM.el.isConnected){hBoy();hSig()}else{const k=yd.querySelector(".y-hk");if(k)k.classList.remove("tam")}$("y-kay").scrollTop=hUst}
function hKat(){const G=window.L,K=HM.kat,yz=c=>`<div class="y-hp" dir="${L==="ar"?"rtl":"ltr"}">${c}</div>`,ik=(t,c)=>G.divIcon({className:"y-hi",html:`<span style="background:${c}">${t}</span>`,iconSize:[28,28]}),pn=()=>({maxWidth:Math.min(250,HM.m.getSize().x-118),autoPanPaddingTopLeft:[14,14],autoPanPaddingBottomRight:[68,24],closeButton:false});K.clearLayers();
 const q=hYol(),y=q.y;G.polyline(y,{color:"#fff",weight:9,opacity:.9,interactive:false}).addTo(K);G.polyline(y,{color:"#d9622b",weight:5,interactive:false}).addTo(K);G.polyline(q.k,{color:"#5a4a3f",weight:3,dashArray:"4 8",interactive:false}).addTo(K);if(TRF)trCiz().forEach(x=>{G.polyline(x.y.map(lt_),{color:"#fff",weight:12,interactive:false}).addTo(K);G.polyline(x.y.map(lt_),{color:x.r,weight:8,interactive:false}).addTo(K)});feri().forEach(f=>G.polyline(f.yol.map(lt_),{color:"#0b5cad",weight:3,dashArray:"2 8",interactive:false}).addTo(K));
 const uc=(p,t)=>G.circleMarker(lt_(p),{radius:7,color:"#fff",weight:3,fillColor:"#0b5cad",fillOpacity:1}).addTo(K).bindTooltip(e(t),{permanent:!HV.no,direction:"auto",pane:"y-ad",className:"y-ht0",offset:[8,0]});
 uc(R.ulke[0].yol[0],R.a.ad);uc(R.ulke[R.ulke.length-1].yol.slice(-1)[0],R.b.ad);
 (HV.sb||[]).forEach(p=>G.circleMarker(lt_(p),{radius:5,color:"#fff",weight:2,fillColor:"#b3261e",fillOpacity:1,interactive:false}).addTo(K));
 (HV.cok||[]).forEach(s=>G.circleMarker(lt_(s.p),{renderer:HM.r,radius:6,color:"#fff",weight:1.5,fillColor:dkRenk(s),fillOpacity:1}).addTo(K).bindPopup(()=>yz(dkIc(s)),pn()));
 (HV.no||[]).map((s,i)=>[s,i]).reverse().forEach(q=>G.marker(lt_(q[0].p),{icon:ik(nf(q[1]+1),dkRenk(q[0])),title:q[0].ad||U.r_adsiz,zIndexOffset:500-q[1]}).addTo(K).bindPopup(()=>yz(dkIc(q[0])),pn()));
 (HV.ki||[]).forEach((x,i)=>G.marker(lt_(x.p),{icon:ik(nf(i+1),x.u===G_().u?"#0b7550":"#5b2a86"),title:x.a||"",zIndexOffset:900}).addTo(K));
 if(UYR)uyYol().forEach(x=>G.marker([x.y,x.x],{icon:ik("!","#8a4a00"),title:U["w_"+x.t]}).addTo(K));
 if(HV.yer)G.circleMarker(lt_(HV.yer),{radius:8,color:"#fff",weight:3,fillColor:"#111",fillOpacity:1}).addTo(K).bindTooltip(e(U.r_siz),{permanent:true,direction:"auto",pane:"y-ad",className:"y-ht0",offset:[8,0]})}
const G_=()=>G;
yd.addEventListener("click",x=>{const b=x.target.closest("[data-h]");if(!b)return;const q=b.dataset.h;if(q==="osm"){DS.osm=1;dkSak();const y=$("y-kay").scrollTop;ciz();$("y-kay").scrollTop=y}else if(!HM)return;else if(q==="art")HM.m.zoomIn();else if(q==="eks")HM.m.zoomOut();else if(hTam)hKucult();else{hUst=$("y-kay").scrollTop;hTam=1;hBoy();hSig()}});
yd.addEventListener("cancel",x=>{if(hTam){x.preventDefault();hKucult()}});
window.addEventListener("online",()=>{if(yd.open)hKur()});window.addEventListener("offline",()=>{if(yd.open)hKur()});
