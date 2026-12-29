/* Sokak önerisi ve sokaktan başlayan mesafe (sayfa.js'in içine gömülür; SOK kapalıysa hiçbiri görünmez, hiçbir istek gitmez).
   Öneriler açık gelir (Tuna, 29.12.2026); "Kapat" diyenin seçimi "0" olarak durur. İstek yalnız ziyaretçi yazınca ya da yolu kendi açınca gider, sayfa açılınca değil: yazılan sokak ve seçilen yerin merkezi sunucumuza, oradan TomTom'a. TomTom şartı (11.4) yanıtı saklamayı
   yasaklar: bulunan ad ve koordinat yalnız bellekte durur, kayıtlı yola (vt-yol) ziyaretçinin kendi yazdığı metin geçer. */
let skIzin=0,skHata=0;try{skIzin=SOK&&localStorage.getItem("vt-yol-sokak")!=="0"?1:0}catch(x){skIzin=SOK?1:0}
const skSec={a:null,b:null},skYer={};
// ekranda görünen sokak: öneriden seçildiyse seçilen ad, değilse yazılan
const skSecili=al=>{const s=skSec[al];return skIzin&&s&&s.y===S[al]&&s.t===S[al+"s"]?s:null},sokAd=al=>{const s=skSecili(al);return s?s.ad:S[al+"s"]};
// seçilen öneri başka ilçede olabilir: ekranda ve Google bağlantısında kendi mahallesi ve posta koduyla yazılır
const skAdr=(al,s)=>{const x=skSecili(al);return x?[x.ad,x.a,s.u==="KKTC"?"Northern Cyprus":de_?de_.of(s.u):s.u].filter(Boolean).join(", "):adr(s,S[al+"s"])},skAdrY=(al,s)=>{const x=skSecili(al);return x?e([x.ad,x.a,ad(s.u)].filter(Boolean).join(AV)):adrY(s,S[al+"s"])};
const skMer=s=>{const m=String(s.anahtar).match(/@(-?[\d.]+),(-?[\d.]+)/);return m?[m[1]/100,m[2]/100]:[A.d[2*s.n]/100,A.d[2*s.n+1]/100]};
const skAnah=(al,s)=>s.anahtar+"\n"+sokAd(al)+"\n"+((skSecili(al)||{}).a||""),skBul=(al,s)=>{if(!skIzin||!s||!sokAd(al))return null;const k=skAnah(al,s),y=skYer[k];return y&&y.g&&y.kn!==(A.kn||0)?skYer[k]=skDugum(s,y.g):y};
const skUygun=q=>skIzin&&skHata<3&&navigator.onLine!==false&&q.length>=3&&/\p{L}{2}/u.test(q);
// yer adı yazılmamışsa aranacak bölge: kutularda seçili yerlerin bölgesi, belli değilse ikisi de (NAS kapalıyken sunucu yalnız Avrupa'yı arar)
const skBolge=()=>{const l=[...new Set([S.a,S.b].filter(Boolean).map(bolgeNo))];return l.length===1?l[0]?"na":"eu":"hepsi"};
const skIste=(is,q,s,ek)=>{const m=s&&skMer(s);return api(is,{q:q,l:L,...(m?{x:m[0],y:m[1],u:s.u}:NAS?{b:skBolge()}:{}),...ek}).then(r=>{if(r.s===200){skHata=0;return r.g}if(r.s===404||r.s===429)skHata=3;else skHata++;skDur();throw 0})};
function skDur(){const y=$("ym-skh");if(y)y.textContent=skIzin&&skHata>=3?U.s_dur:""}
// iki kutunun adresini bulur; hiçbir şey bulunamazsa mesafe eskisi gibi yerin merkezinden hesaplanır
function skAdres(){return Promise.all(["a","b"].map(al=>{const s=sBul(S[al]);if(!s||s.u==="KKTC")return 0;const q=sokAd(al),k=skAnah(al,s);if(k in skYer||!skUygun(q))return 0;
 const x=skSecili(al);return skIste("adres",q,x?null:s,x?{sec:x.a}:{ad:s.en}).then(g=>{skYer[k]=typeof g.x==="number"&&typeof g.y==="number"?skDugum(s,g):{yok:1,cok:g.cok};return 1},()=>0)})).then(l=>l.some(Boolean))}
// adresi yol ağına bağlar. Merkezden adrese karayolu kuş uçuşunun çok üstündeyse (boğazın ya da körfezin karşı kıyısı) ağ bu adres için fazla kabadır: merkez kalır
// bölge dosyası (karoYukle) sonradan inerse skBul yeniden bağlar: g ve kn bunun için durur
function skDugum(s,g){return Object.assign(skBag(s,g),{g:g,kn:bolgeNo(s.anahtar)===bNo?A.kn||0:-1})}
// yerin bölgesinin ağı henüz seçili değilse bağlanmaz (düğüm numaraları başka ağın olurdu); kn:-1 olduğu için skBul doğru ağda yeniden bağlar
function skBag(s,g){if(bolgeNo(s.anahtar)!==bNo)return{ad:String(g.ad||""),t:g.t?1:0,n:-1};const m=skMer(s),ku=Math.hypot((g.x-m[0])*Math.cos(g.y*Math.PI/180),g.y-m[1])*111.2,o={ad:String(g.ad||""),t:g.t?1:0,n:-1};if(ku>60)return{yok:1};const n=bagla(A,g.x*100,g.y*100,s.u,null);if(n<0)return{yok:1};if(n===s.n){o.n=n;return o}const r=yolBul(A,s.n,n,[]);if(!r||r.feribot.length||r.km>ku*2.5+3)return{yok:1};o.n=n;return o}
const skN=(al,s)=>{const y=skBul(al,s);return y&&y.n>=0?y.n:s.n};
const skNot=(al,s)=>{const y=skBul(al,s);return y?`<dd class="y-sk">${e(y.yok?d(y.cok?U.s_cok:U.s_yok,{a:sokAd(al),y:s.ad}):d(y.t||!/\d/.test(sokAd(al))?U.s_bul:U.s_sok,{a:y.ad}))}</dd>`:""};
const skKredi=()=>skBul("a",R.a)||skBul("b",R.b)?`<p class="y-lead y-kuc" dir="ltr">©TomTom, ©OpenStreetMap</p>`:"";
function skKutu(){const y=$("ym-sk");if(!y)return;$("ym-ska").hidden=!!skIzin;$("ym-skk").hidden=!skIzin;$("ym-son").textContent=skIzin?U.s_son:y.dataset.son;skDur()}
function skBasla(){const y=$("ym-sk");if(!y)return;y.dataset.son=$("ym-son").textContent;
 $("ym-skko").onclick=function(){const k=$("ym-skm");k.hidden=!k.hidden;this.setAttribute("aria-expanded",String(!k.hidden))};
 $("ym-skac").onclick=()=>{skIzin=1;skHata=0;try{localStorage.setItem("vt-yol-sokak","1")}catch(x){}skKutu();const g=skGor||$(S.a?"ym-a":"ym-b"),v=g.value;g.focus();g.value=v;if(skGor)g.dispatchEvent(new Event("input"))};
 $("ym-skkap").onclick=()=>{skIzin=0;skSec.a=skSec.b=null;["a","b"].forEach(skUnut);sakla();Object.keys(skYer).forEach(k=>delete skYer[k]);try{localStorage.setItem("vt-yol-sokak","0")}catch(x){}["a","b"].forEach(k=>{if(S[k])$("ym-"+k)._yaz()});skKutu();$("ym-skac").focus()};
 skKutu()}
// kutudaki yazıdan TomTom'a gidecek sorgu: içinde ilçe ya da şehir geçiyorsa sokak o yerin çevresinde aranır, geçmiyorsa yazılanın tamamı sorulur
let skGor=null;const skBek={a:null,b:null};
function skSorgu(v){const q=v.replace(/\s+/g," ").trim().slice(0,160),x=yerAra(q).find(x=>x.so.length>2&&x.c>18&&(x.p.s||x.p.b>2||x.c>90)),s=x&&(x.p.s||sBul(x.a));return s&&/^[A-Z]{2}$/.test(s.u)?{q:x.so,s:s}:{q:q,s:null}}
function skAra(v){const y=skSorgu(v);if(!skUygun(y.q))return Promise.resolve({y:y,o:[]});const sor=(q,s)=>skIste("sokak",q,s,s?{ad:s.en}:{}).then(r=>Array.isArray(r.o)?r.o:[]);return sor(y.q,y.s).then(o=>o.length||!y.s?o:sor(v.replace(/\s+/g," ").trim().slice(0,160),null)).then(o=>({y:y,o:o}))}
// yanıt saklanamadığı için cihaza yalnız ziyaretçinin yazdığı ve seçtiği satırın geri çevrilemeyen özeti geçer; sayfa yenilenince aynı satır yeniden sorulup özetinden tanınır
const skOz=x=>{let h=5381;for(const c of x.b+"|"+x.a)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const skUnut=al=>{S[al+"q"]=S[al+"h"]=S[al+"n"]=""};
const skKur=(al,x,no)=>({y:S[al],t:S[al+"s"],b:x.b,no:no,ad:x.b+(no?" "+no:""),a:x.a,u:x.u});
const skYaz=x=>[x.ad,x.a,x.u].filter(Boolean).join(AV);
const skNo=(v,x)=>{if(x.t)return"";const b=x.b.match(/\d+/g)||[],l=[...v.matchAll(/(?:^|[\s,])(\d{1,4}\p{L}?(?:[/-]\d+\p{L}?)?)(?=$|[\s,])/gu)].map(m=>m[1]).filter(n=>b.indexOf(n.match(/\d+/)[0])<0);return l.length?l[l.length-1]:""};
// adresin ilçesi ya da şehri kendi listemizden bulunur: önce adı tutan, yoksa 8 km içindeki en büyük, o da yoksa en yakın yer.
// Kıbrıs: TomTom iki yakayı ayırmaz; en yakın yer alınır, öbür yakadaki yer de 5 km içinde uzaksa hangi yaka olduğu bilinemez, yer verilmez
function skYeri(g){const i=nrm(g.i||""),uz=p=>{const m=p.s?skMer(p.s):[p.z[1]/100,p.z[2]/100];return Math.hypot((m[0]-g.x)*Math.cos(g.y*Math.PI/180),m[1]-g.y)*111.2},l=(P&&P.length?P:BL[bNo].sh.map(s=>({u:s.u,s:s,ara:nrm(s.ad),b:12}))).filter(p=>p.u===g.u||g.u==="CY"&&p.u==="KKTC").map(p=>({p:p,d:uz(p)})).filter(x=>x.d<60).sort((x,y)=>x.d-y.d);
 if(g.u==="CY"&&l.length){const n=l[0],o=l.find(x=>x.p.u!==n.p.u);return o&&o.d-n.d<5?null:n.p.s||sBul(yerAnah(n.p))||null}
 for(const x of l.filter(x=>x.p.ara===i).concat(l.filter(x=>x.d<8).sort((x,y)=>y.p.b-x.p.b||x.d-y.d),l).slice(0,8)){const s=x.p.s||sBul(yerAnah(x.p));if(s)return s}return null}
// listeden sokak seçildi: yeri sorulur, kutunun yeri (S.a, S.b) bulunan ilçe olur
function skTut(al,x,g){const v=g.value,no=skNo(v,x),y=skSorgu(v),oz=skOz(x),n=skBek[al]={};S[al]="";S[al+"s"]=y.q.slice(0,120);const ad=x.b+(no?" "+no:"");g.value=skYaz({ad:ad,a:x.a,u:x.u});durum("");
 return n.p=yerYukle().then(()=>skIste("adres",ad,null,{sec:x.a})).catch(()=>({})).then(r=>{if(skBek[al]!==n)return;skBek[al]=null;const s=typeof r.x==="number"&&typeof r.y==="number"?skYeri(r):null;if(!s){durum(U.s_yer);return}
  S[al]=s.anahtar;S[al+"q"]=v.slice(0,160);S[al+"h"]=oz;S[al+"n"]=no;skSec[al]=skKur(al,x,no);skYer[skAnah(al,s)]=skDugum(s,r);S.kac=[];g.removeAttribute("aria-invalid");sakla();durum("");$("ym-son").hidden=false;skKutu();if(!no&&!x.t&&document.activeElement===g)try{g.setSelectionRange(x.b.length,x.b.length)}catch(z){}})}
// seçilen sokağın yanına yalnız kapı numarası eklendi ya da değişti: seçim bozulmaz
function skNoYaz(al,g){const x=skSec[al];if(!skIzin||!x||!S[al])return false;const ek=AV+[x.a,x.u].filter(Boolean).join(AV),v=g.value;if(!v.startsWith(x.b)||!v.endsWith(ek)||v.length<x.b.length+ek.length)return false;const no=v.slice(x.b.length,v.length-ek.length).trim();if(no&&!/^\d{1,4}\s?\p{L}?(?:[/-]\d*\p{L}?)?$/u.test(no))return false;S[al+"n"]=no;skSec[al]=skKur(al,x,no);sakla();return true}
// sayfa yenilendi: seçilmiş sokak özetinden bulunur
const skGeri=()=>Promise.all(["a","b"].map(al=>{const k=S[al],v=S[al+"q"],h=S[al+"h"];if(!k||!v||!h||skSec[al]||!skIzin||navigator.onLine===false)return 0;return yerYukle().then(()=>skAra(v)).then(r=>{const x=r.o.find(x=>skOz(x)===h);if(!x||S[al]!==k||S[al+"h"]!==h||skSec[al])return;skSec[al]=skKur(al,x,S[al+"n"]||"");const g=$("ym-"+al);if(document.activeElement!==g)g._yaz()}).catch(()=>0)}));
