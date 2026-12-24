// Yoldayız: internetsiz rota hesabı. Sayfaya olduğu gibi gömülür, testte de kullanılır.
// yolBul(ag, başlangıç düğümü, bitiş düğümü, kaçınılacak ülkeler) → {km, feribot, ulke:[{i,km,yol:[[x,y]…]}], sinir:[[x,y]…]} | null
function agHazir(A){var n=A.d.length/2,k=[],i;for(i=0;i<n;i++)k.push([]);A.e.forEach(function(e,j){k[e[0]].push(j);k[e[1]].push(j)});A.k=k;return A}
function yolBul(A,s,t,kac){
  if(!A.k)agHazir(A);var n=A.d.length/2,D=new Float64Array(n).fill(1e9),pr=new Int32Array(n).fill(-1),son=new Uint8Array(n),yas={},ul=new Array(n).fill("");
  (kac||[]).forEach(function(c){yas[A.u.indexOf(c)]=1});D[s]=0;
  var H=[[0,s]];
  function it(x){var i=H.push(x)-1;while(i){var p=(i-1)>>1;if(H[p][0]<=H[i][0])break;var y=H[p];H[p]=H[i];H[i]=y;i=p}}
  function cek(){var r=H[0],x=H.pop();if(H.length){H[0]=x;var i=0;for(;;){var a=2*i+1,m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(a+1<H.length&&H[a+1][0]<H[m][0])m=a+1;if(m===i)break;var y=H[m];H[m]=H[i];H[i]=y;i=m}}return r}
  while(H.length){var u=cek()[1];if(son[u])continue;son[u]=1;if(u===t)break;
    A.k[u].forEach(function(j){var e=A.e[j];if(yas[e[3]]&&e[3])return;var v=e[0]===u?e[1]:e[0],c=A.u[e[3]];
      // otoyol 1, öteki yol 1,35; feribot pahalı; ülke değiştirmek 15 km sayılır
      var w=e[4]===2?e[2]*2+90:e[4]===3?e[2]+40:e[2]*(e[4]?1.35:1);if(c&&ul[u]&&c!==ul[u])w+=15;
      if(D[u]+w<D[v]){D[v]=D[u]+w;pr[v]=j;ul[v]=c||ul[u];it([D[v],v])}})}
  if(D[t]>=1e9)return null;
  var z=[],x=t;while(x!==s){var j=pr[x],e=A.e[j];z.push([e,e[1]===x]);x=e[0]===x?e[1]:e[0]}z.reverse();
  var o={km:0,feribot:[],ulke:[],sinir:[]},su=null;
  z.forEach(function(q){var e=q[0],p=[[A.d[2*e[0]],A.d[2*e[0]+1]]],c=A.u[e[3]],i;for(i=0;i<e[5].length;i+=2){var b=p[p.length-1];p.push([b[0]+e[5][i],b[1]+e[5][i+1]])}
    p.push([A.d[2*e[1]],A.d[2*e[1]+1]]);if(!q[1])p.reverse();p=p.map(function(a){return[a[0]/100,a[1]/100]});
    if(e[4]>=2){o.feribot.push({km:e[2],yol:p,tren:e[4]===3,from:su&&su.i});return}
    o.km+=e[2];if(!su||su.i!==c){if(su)o.sinir.push(p[0]);su={i:c,km:0,yol:[]};o.ulke.push(su)}
    su.km+=e[2];su.yol=su.yol.concat(su.yol.length?p.slice(1):p)});
  // sınır boyunca giden yolun komşuya girip çıkan kısa parçaları (en çok 10 km) aynı ülkeye yazılır
  for(var i=1;i<o.ulke.length-1;i++)if(o.ulke[i].km<=10&&o.ulke[i-1].i===o.ulke[i+1].i){var a=o.ulke[i-1],b=o.ulke[i],d=o.ulke[i+1];a.km+=b.km+d.km;a.yol=a.yol.concat(b.yol.slice(1),d.yol.slice(1));o.ulke.splice(i,2);o.sinir.splice(i-1,2);i--}
  return o}
