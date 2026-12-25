// ag.py'nin ürettiği ağı küçültür: şehirler arası en kısa yolların (tek ülkeden kaçınılan hâlleriyle) kullanmadığı yolları atar, ara düğümleri eritir.
// Kullanım: node kaynak/yol/buda.js <depo>
const fs=require('fs'),R=process.argv[2]||'.',Y=R+'/veri/yol/ag.json',A=JSON.parse(fs.readFileSync(Y));
const n=A.d.length/2,K=Array.from({length:n},()=>[]);A.e.forEach((e,j)=>{K[e[0]].push(j);K[e[1]].push(j)});
const top=new Set(),U=A.u;
function agac(s,yas){const D=new Float64Array(n).fill(1e9),pr=new Int32Array(n).fill(-1),son=new Uint8Array(n),ul=new Uint8Array(n),H=[[0,s]];D[s]=0;
  const it=x=>{let i=H.push(x)-1;while(i){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},cek=()=>{const r=H[0],x=H.pop();if(H.length){H[0]=x;let i=0;for(;;){let a=2*i+1,m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(a+1<H.length&&H[a+1][0]<H[m][0])m=a+1;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return r};
  while(H.length){const u=cek()[1];if(son[u])continue;son[u]=1;for(const j of K[u]){const e=A.e[j];if(yas&&e[3]===yas)continue;const v=e[0]===u?e[1]:e[0];let w=e[4]===2?e[2]*2+90:e[4]===3?e[2]+40:e[2]*(e[4]?1.35:1);if(e[3]&&ul[u]&&e[3]!==ul[u])w+=15;if(D[u]+w<D[v]){D[v]=D[u]+w;pr[v]=j;ul[v]=e[3]||ul[u];it([D[v],v])}}}
  const gor=new Uint8Array(n);for(const h of A.s){let x=h[1];while(x!==s&&pr[x]>=0&&!gor[x]){gor[x]=1;top.add(pr[x]);const e=A.e[pr[x]];x=e[0]===x?e[1]:e[0]}}}
A.s.forEach(h=>agac(h[1],0));const bir=top.size;
A.s.slice(0,130).forEach(h=>{for(let i=1;i<U.length;i++)if(i!==h[0])agac(h[1],i)});
let E=[...top].map(j=>{const e=A.e[j],p=[[A.d[2*e[0]],A.d[2*e[0]+1]]];for(let i=0;i<e[5].length;i+=2){const b=p[p.length-1];p.push([b[0]+e[5][i],b[1]+e[5][i+1]])}p.push([A.d[2*e[1]],A.d[2*e[1]+1]]);return{a:e[0],b:e[1],km:e[2],i:e[3],t:e[4],p}});
const G=new Map(),ek=(x,e)=>{G.has(x)||G.set(x,new Set());G.get(x).add(e)};E.forEach(e=>{ek(e.a,e);ek(e.b,e)});const sh=new Set(A.s.map(h=>h[1]));
for(const x of [...G.keys()]){const g=[...G.get(x)];if(sh.has(x)||g.length!==2)continue;const[e,f]=g;if(e.i!==f.i||e.t!==f.t)continue;const a=e.a===x?e.b:e.a,b=f.a===x?f.b:f.a;if(a===b||a===x||b===x)continue;
  const p1=e.b===x?e.p:[...e.p].reverse(),p2=f.a===x?f.p:[...f.p].reverse(),m={a,b,km:e.km+f.km,i:e.i,t:e.t,p:p1.concat(p2.slice(1))};G.get(a).delete(e);G.get(b).delete(f);ek(a,m);ek(b,m);G.delete(x)}
const dp=(p,e)=>{if(p.length<3)return p;const a=p[0],b=p[p.length-1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let m=0,x=0;for(let i=1;i<p.length-1;i++){const d=L?Math.abs((b[0]-a[0])*(a[1]-p[i][1])-(a[0]-p[i][0])*(b[1]-a[1]))/L:Math.hypot(p[i][0]-a[0],p[i][1]-a[1]);if(d>m){m=d;x=i}}return m>e?[...dp(p.slice(0,x+1),e).slice(0,-1),...dp(p.slice(x),e)]:[a,b]};
const no=new Map([...G.keys()].sort((a,b)=>a-b).map((x,k)=>[x,k])),S=new Set();G.forEach(g=>g.forEach(e=>S.add(e)));
A.e=[...S].sort((a,b)=>no.get(a.a)-no.get(b.a)||no.get(a.b)-no.get(b.b)).map(e=>{const p=dp(e.p,1.6),d=[];for(let i=1;i<p.length-1;i++)d.push(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return[no.get(e.a),no.get(e.b),+e.km.toFixed(e.km<10?1:0),e.i,e.t,d]});
const d=[];[...no.keys()].forEach(x=>d.push(A.d[2*x],A.d[2*x+1]));A.d=d;A.s=A.s.filter(h=>no.has(h[1]));A.s.forEach(h=>h[1]=no.get(h[1]));
fs.writeFileSync(Y,JSON.stringify(A));console.log('kenar',bir,'→',top.size,'→',A.e.length,'düğüm',no.size,'şehir',A.s.length,(fs.statSync(Y).size/1024|0)+' KB, gzip',(require('zlib').gzipSync(fs.readFileSync(Y)).length/1024|0)+' KB');
