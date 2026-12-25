/* Sokak önerisi ve sokaktan başlayan mesafe (sayfa.js'in içine gömülür; SOK kapalıysa hiçbiri görünmez, hiçbir istek gitmez).
   İstek yalnız ziyaretçi açtıysa gider: yazılan sokak ve seçilen yerin merkezi sunucumuza, oradan TomTom'a. TomTom şartı (11.4) yanıtı saklamayı
   yasaklar: bulunan ad ve koordinat yalnız bellekte durur, kayıtlı yola (vt-yol) ziyaretçinin kendi yazdığı metin geçer. */
let skIzin=0,skHata=0;try{skIzin=SOK&&localStorage.getItem("vt-yol-sokak")==="1"?1:0}catch(x){}
const skSec={a:null,b:null},skYer={};
// ekranda görünen sokak: öneriden seçildiyse seçilen ad, değilse yazılan
const skSecili=al=>{const s=skSec[al];return skIzin&&s&&s.y===S[al]&&s.t===S[al+"s"]?s:null},sokAd=al=>{const s=skSecili(al);return s?s.ad:S[al+"s"]};
// seçilen öneri başka ilçede olabilir: ekranda ve Google bağlantısında kendi mahallesi ve posta koduyla yazılır
const skAdr=(al,s)=>{const x=skSecili(al);return x?[x.ad,x.a,de_?de_.of(s.u):s.u].filter(Boolean).join(", "):adr(s,S[al+"s"])},skAdrY=(al,s)=>{const x=skSecili(al);return x?e([x.ad,x.a,ad(s.u)].filter(Boolean).join(AV)):adrY(s,S[al+"s"])};
const skMer=s=>{const m=String(s.anahtar).match(/@(-?\d+),(-?\d+)/);return m?[m[1]/100,m[2]/100]:[A.d[2*s.n]/100,A.d[2*s.n+1]/100]};
const skAnah=(al,s)=>s.anahtar+"\n"+sokAd(al)+"\n"+((skSecili(al)||{}).a||""),skBul=(al,s)=>skIzin&&s&&sokAd(al)?skYer[skAnah(al,s)]:null;
const skUygun=(s,q)=>skIzin&&skHata<3&&navigator.onLine!==false&&q.length>=3&&/\p{L}{2}/u.test(q)&&/^[A-Z]{2}$/.test(s.u);
const skIste=(is,s,q,ek)=>{const m=skMer(s);return api(is,{q:q,x:m[0],y:m[1],u:s.u,l:L,...ek}).then(r=>{if(r.s===200){skHata=0;return r.g}if(r.s===404||r.s===429)skHata=3;else skHata++;skDur();throw 0})};
function skDur(){const y=$("ym-skh");if(y)y.textContent=skIzin&&skHata>=3?U.s_dur:""}
// iki kutunun adresini bulur; hiçbir şey bulunamazsa mesafe eskisi gibi yerin merkezinden hesaplanır
function skAdres(){return Promise.all(["a","b"].map(al=>{const s=sBul(S[al]);if(!s)return 0;const q=sokAd(al),k=skAnah(al,s);if(k in skYer||!skUygun(s,q))return 0;
 return skIste("adres",s,q,{ad:s.en,sec:(skSecili(al)||{}).a||""}).then(g=>{skYer[k]=typeof g.x==="number"&&typeof g.y==="number"?skDugum(s,g):{yok:1};return 1},()=>0)})).then(l=>l.some(Boolean))}
// adresi yol ağına bağlar. Merkezden adrese karayolu kuş uçuşunun çok üstündeyse (boğazın ya da körfezin karşı kıyısı) ağ bu adres için fazla kabadır: merkez kalır
function skDugum(s,g){const m=skMer(s),ku=Math.hypot((g.x-m[0])*Math.cos(g.y*Math.PI/180),g.y-m[1])*111.2,o={ad:String(g.ad||""),t:g.t?1:0,n:-1};if(ku>60)return{yok:1};const n=bagla(A,g.x*100,g.y*100,s.u,null);if(n<0)return{yok:1};if(n===s.n){o.n=n;return o}const r=yolBul(A,s.n,n,[]);if(!r||r.feribot.length||r.km>ku*2.5+3)return{yok:1};o.n=n;return o}
const skN=(al,s)=>{const y=skBul(al,s);return y&&y.n>=0?y.n:s.n};
const skNot=(al,s)=>{const y=skBul(al,s);return y?`<dd class="y-sk">${e(y.yok?d(U.s_yok,{a:sokAd(al),y:s.ad}):d(y.t||!/\d/.test(sokAd(al))?U.s_bul:U.s_sok,{a:y.ad}))}</dd>`:""};
const skKredi=()=>skBul("a",R.a)||skBul("b",R.b)?`<p class="y-lead y-kuc" dir="ltr">©TomTom, ©OpenStreetMap</p>`:"";
function skKutu(){const y=$("ym-sk");if(!y)return;y.hidden=!S.a&&!S.b;$("ym-ska").hidden=!!skIzin;$("ym-skk").hidden=!skIzin;$("ym-son").textContent=skIzin?U.s_son:y.dataset.son;skDur()}
function skBasla(){const y=$("ym-sk");if(!y)return;y.dataset.son=$("ym-son").textContent;
 $("ym-skac").onclick=()=>{skIzin=1;skHata=0;try{localStorage.setItem("vt-yol-sokak","1")}catch(x){}skKutu();const g=$(S.a?"ym-as":"ym-bs");g.focus();g.dispatchEvent(new Event("input"))};
 $("ym-skkap").onclick=()=>{skIzin=0;skSec.a=skSec.b=null;Object.keys(skYer).forEach(k=>delete skYer[k]);try{localStorage.removeItem("vt-yol-sokak")}catch(x){}["a","b"].forEach(k=>$("ym-"+k)._yaz());skKutu();$("ym-skac").focus()}}
// sokak kutusunun öneri listesi
function skListe(id,al){const g=$(id+"s"),l=$(id+"s-l");let o=[],sec=-1,z=0,no=0;if(!l)return;
 const kapa=()=>{clearTimeout(z);no++;o=[];sec=-1;l.hidden=true;l.innerHTML="";g.setAttribute("aria-expanded","false");g.removeAttribute("aria-activedescendant")};
 const ciz=()=>{l.innerHTML=o.map((x,i)=>`<li role="option" id="${id}s-${i}" data-n="${i}" aria-selected="${i===sec}"><span>${e(x.b)}</span> <small>${e(x.a)}</small></li>`).join("")+(o.length?`<li class="ym-yok ym-kr" role="presentation" dir="ltr">©TomTom, ©OpenStreetMap</li>`:"");l.hidden=!o.length;g.setAttribute("aria-expanded",String(!l.hidden));if(sec>=0)g.setAttribute("aria-activedescendant",id+"s-"+sec);else g.removeAttribute("aria-activedescendant")};
 // öneride kapı numarası yoksa kişinin yazdığı numara korunur
 const tut=x=>{const yz=S[al+"s"],n=!x.t&&yz.match(/(?:^|[\s,])(\d+[\p{L}]?(?:[/-]\d+[\p{L}]?)?)\s*$/u);skSec[al]={y:S[al],t:yz,ad:x.b+(n?" "+n[1]:""),a:x.a};g.value=skSec[al].ad;kapa()};
 g.addEventListener("input",()=>{skSec[al]=null;const s=sBul(S[al]),q=S[al+"s"];clearTimeout(z);no++;if(!s||!skUygun(s,q)){kapa();return}const b=no;z=setTimeout(()=>skIste("sokak",s,q,{ad:s.en}).then(r=>{if(b!==no||document.activeElement!==g)return;o=Array.isArray(r.o)?r.o:[];sec=-1;ciz()},()=>{if(b===no)kapa()}),350)});
 g.addEventListener("keydown",x=>{if(x.isComposing||l.hidden)return;if(x.key==="ArrowDown"||x.key==="ArrowUp"){x.preventDefault();sec=(sec<0&&x.key==="ArrowUp"?o.length-1:(sec+(x.key==="ArrowDown"?1:-1)+o.length)%o.length);ciz()}else if(x.key==="Enter"&&sec>=0){x.preventDefault();tut(o[sec])}else if(x.key==="Escape"){x.preventDefault();kapa()}});
 l.addEventListener("pointerdown",x=>{const b=x.target.closest("[data-n]");x.preventDefault();if(b)tut(o[+b.dataset.n])});g.addEventListener("blur",kapa)}
