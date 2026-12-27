/* Gök ve yol nesneleri (tuval). M: dildeki yazılar. */

/* renk geçişleri: sabah -> gün -> akşam -> gece */
const SKY=[['#1c2c55','#f2a35a','#22332c','#3d4670'],['#1a2850','#ee985c','#20302b','#394269'],['#17244a','#e28a62','#1e2d2b','#343d63'],['#141f43','#c97b6c','#1b292a','#2e365b'],['#111a3b','#a56a78','#182428','#283053'],['#0e1634','#80598a','#152026','#232a4b'],['#0b122b','#5c4a7a','#121b23','#1e2443'],['#090e22','#44406a','#0f171f','#1a203b']];
const mix=(a,b,t)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);return'rgb('+[16,8,0].map(s=>Math.round((x>>s&255)*(1-t)+(y>>s&255)*t)).join()+')'};
const ease=t=>{const s=t*t*(3-2*t);return s*.8+t*.2};
const camFor=q=>{const i=Math.min(N-1,Math.floor(q));return (i+ease(q-i))*GAP};


/* çizim yardımcıları */
const R=(x,y,w,h,c,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
const P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const T=(s,x,y,size,c='#fff',w=900,max)=>{g.save();g.translate(x,y);g.scale(.02,.02);g.fillStyle=c;g.font=`${w} ${size*50}px Figtree,Manrope,"IBM Plex Sans Arabic",system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0,max?max*50:undefined);g.restore()};
let IMG=new Image(),CITY='';
const bolt=(x,y,s,c)=>P([[x+.2*s,y-s],[x-.5*s,y+.15*s],[x,y+.15*s],[x-.2*s,y+s],[x+.55*s,y-.15*s],[x+.02*s,y-.15*s]],c);

/* nesneler: birim metre, zemin y=0, yukarı negatif */
const OBJ={
 1(t){ // şarj istasyonu
  R(-4.6,-.15,9.2,.3,'#cfd8e3');
  R(-4.2,-5,.28,5,'#e9eef5');R(3.9,-5,.28,5,'#e9eef5');
  R(-4.8,-5.9,9.6,1,'#24462c',.25);R(-4.8,-5.05,9.6,.18,'#b9f267');
  bolt(-3.6,-5.45,.36,'#fff');T(M.c.sarj,.4,-5.38,.62,'#fff',900,6.8);
  [-2.6,-.2,2.2].forEach((x,i)=>{
   R(x,-2.7,1.15,2.7,'#f4f7fb',.28);R(x+.14,-2.48,.87,.85,'#0a101c',.1);
   bolt(x+.575,-2.05,.32,flash&&Math.sin(t/130+i)>0?'#fff':'#b9f267');
   g.strokeStyle='#0a101c';g.lineWidth=.1;g.beginPath();g.moveTo(x+1.15,-1.5);g.bezierCurveTo(x+2,-1.4,x+1.8,0,x+1.3,-.8);g.stroke();
   C(x+.575,-1.2,.13,'#b9f267')});
  R(-6.3,-7.4,1.3,7.4,'#0a101c',.2);R(-6.15,-7.25,1,2,'#24462c',.15);bolt(-5.65,-6.25,.7,'#fff');T('EV',-5.65,-4.6,.6,'#b9f267');
 },
 2(){ // harita panosu + yol çalışması
  R(-3.6,-2,.25,2,'#667');R(3.3,-2,.25,2,'#667');
  R(-4.4,-7.6,8.8,5.8,'#0a101c',.35);R(-4.15,-7.35,8.3,5.3,'#e8ecdf',.2);
  g.lineWidth=.16;g.strokeStyle='#fff';for(let i=-3;i<4;i++){g.beginPath();g.moveTo(i*1.2,-7.3);g.lineTo(i*1.2+.7,-2.1);g.stroke()}
  [['#1c2a4a',[[-4,-2.6],[-1.8,-3.6],[-.6,-5.2],[1.4,-5.4],[2.4,-6.4]]],['#e5484d',[[-.6,-5.2],[.5,-5.3]]],['#ffb84d',[[1.4,-5.4],[2,-6]]]].forEach(([c,a])=>{g.strokeStyle=c;g.lineWidth=.32;g.lineCap='round';g.beginPath();a.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()});
  C(2.4,-6.7,.45,'#e5484d');C(2.4,-6.7,.17,'#fff');
  R(-3.9,-7.1,4.7,.95,'#fff',.45);T(M.c.adres,-1.55,-6.6,.46,'#0a101c',800,4.1);
  [-3,-1.8,-.6].forEach(x=>{P([[x,-1.1],[x+.35,0],[x-.35,0]],'#ff7a1a');R(x-.17,-.6,.34,.18,'#fff');R(x-.45,-.1,.9,.14,'#ff7a1a')});
 },
 3(){ // hizmet totemi
  R(-2.9,-.9,.3,.9,'#555');R(2.6,-.9,.3,.9,'#555');
  R(-3.5,-7.6,7,6.8,'#121b2c',.35);
  M.c.totem.map((s,i)=>[s,i?'#fff':'#ffb84d']).forEach(([s,c],i)=>{R(-3.2,-7.3+i*1.55,6.4,1.35,'#1c2a4a',.18);T(s,0,-6.62+i*1.55,.66,c,900,5.9)});
  R(4.1,-3.4,1.5,3.4,'#e5484d',.3);T('SOS',4.85,-2.7,.6);C(4.85,-1.5,.35,'#fff');
 },
 4(t,dz){ // sınır kapısı (yolu kaplar)
  const open=Math.max(0,Math.min(1,(34-dz)/14));
  R(-7.4,-7.2,.6,7.2,'#dfe5ee');R(6.8,-7.2,.6,7.2,'#dfe5ee');
  R(-8,-8.6,16,2,'#1c2a4a',.3);
  for(let i=0;i<12;i++){const a=i/12*6.283;C(-5.9+Math.cos(a)*.6,-7.6+Math.sin(a)*.6,.09,'#ffb84d')}
  T(M.ulke,.3,-7.85,.95,'#fff',900,8);T(M.c.sinir,.3,-6.98,.5,'#fff',600);
  R(7.5,-3.6,3,3.6,'#f4f7fb',.25);R(7.8,-3.1,2.4,1.3,'#7fb4e8',.1);R(7.3,-4,3.4,.45,'#e5484d');
  [[-6.8,1],[6.8,-1]].forEach(([x,dir])=>{g.save();g.translate(x,-1.3);g.rotate(-dir*open*1.35);for(let i=0;i<8;i++)R(dir>0?i*.82:-(i+1)*.82,-.17,.82,.34,i%2?'#fff':'#e5484d');g.restore();R(x-.3,-1.6,.6,1.6,'#0a101c',.1)});
 },
 5(){ // şehir
  const b=[[-15,6,'#41528a'],[-12,9,'#35457c'],[-9.4,5,'#4a5a94'],[8,7,'#41528a'],[10.8,11,'#35457c'],[13.6,6,'#4a5a94']];
  b.forEach(([x,h,c],k)=>{R(x,-h,2.6,h,c,.15);for(let j=1;j<h-.6;j+=1.1)for(let i=0;i<2;i++)if((j*3+i+k)%3>0.5)R(x+.45+i*1.1,-j-.4,.55,.55,'#ffd77a')});
  R(-4.6,-2.2,.3,2.2,'#556');R(4.3,-2.2,.3,2.2,'#556');
  R(-5.2,-8.6,10.4,6.6,'#fff',.3);
  if(IMG.complete&&IMG.naturalWidth){const bw=10,bh=5.1,ir=IMG.naturalWidth/IMG.naturalHeight,br=bw/bh;let sw=IMG.naturalWidth,sh=IMG.naturalHeight;ir>br?sw=sh*br:sh=sw/br;g.drawImage(IMG,(IMG.naturalWidth-sw)/2,(IMG.naturalHeight-sh)/2,sw,sh,-5,-8.4,bw,bh)}else R(-5,-8.4,10,5.1,'#c98d5c');
  T(CITY,0,-2.65,.72,'#0a101c',900,9.6);
 },
 6(){ // otel
  R(-4.5,-6,9,6,'#7b3f63',.2);R(-5,-6.5,10,.65,'#4a2340',.2);
  for(let r=0;r<2;r++)for(let c=0;c<5;c++)R(-3.9+c*1.7,-5.3+r*1.55,.9,1,(r*c+r+c)%4?'#ffd77a':'#37203a',.1);
  R(-1.2,-1.8,2.4,1.8,'#ffe7a8',.2);R(-2,-2.3,4,.45,'#ffb84d',.15);
  R(-3,-8.9,6,2.4,'#0a101c',.3);T(M.c.otel,0,-8.15,.85,'#ffb84d',900,5.4);
  R(-1.35,-7.55,2.7,.8,'#ffb84d',.15);T(M.reklam,0,-7.13,.6,'#0a101c',900,2.4);
 },
 7(){ // bilgi kulesi
  R(-.35,-2.4,.7,2.4,'#8a94a8');
  R(-4.2,-7.8,8.4,5.6,'#0a101c',.4);
  M.c.kule.map((s,i)=>[s,['#b9f267','#ffb84d','#ff8a8d','#9ec3ff'][i]]).forEach(([s,c],i)=>{R(-3.8,-7.45+i*1.27,.35,.95,c);T(s,.25,-6.95+i*1.27,.68,'#fff',900,6.8)});
  C(0,-8.25,.35,'#e5484d');
 }
};
const OX={1:6.4,2:6.6,3:5.6,4:0,5:0,6:6.4,7:5.8};
const HALF={1:5.6,2:6,3:4.6,4:8.2,5:5.6,6:5.2,7:4.4};
