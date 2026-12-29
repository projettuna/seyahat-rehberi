// Yoldayız: internetsiz rota hesabı. Sayfaya olduğu gibi gömülür, testte de kullanılır.
// yol noktasının üçüncü sayısı 1 ise öncekiyle arası denizdir (feribot), çizgi oradan yeniden başlar; feribot[].from/to: iki yakanın ülkesi
// yolBul(ag, başlangıç düğümü, bitiş düğümü, kaçınılacak ülkeler) → {km, feribot, ulke:[{i,km,yol:[[x,y]…]}], sinir:[[x,y]…], kenar:[[ağ kenarının sırası, çizim yönünde mi]…]} | null
function agHazir(A){var n=A.d.length/2,k=[],i;if(Array.isArray(A.h)){k=A.h;A.h={};k.forEach(function(z,j){if(z)A.h[j]=z/100});k=[]}if(Array.isArray(A.uc)){k=A.uc;A.uc={};for(i=0;i<k.length;i+=3)A.uc[k[i]]=[k[i+1]/10,k[i+2]/10];k=[]}for(i=0;i<n;i++)k.push([]);A.e.forEach(function(e,j){k[e[0]].push(j);k[e[1]].push(j)});A.k=k;for(i in A.sb||{})sinirBol(A,+i,A.sb[i]);return A}
// sinirBol: ülke sınırını düğümsüz geçen kenar (A.sb, karoda K.sb; kaynak/yol/yan/sinir_bol.py) sınır noktasında bölünür, her parça kendi ülkesine yazılır.
// l = [ülke, t, x, y, ülke, …]: ülke A.u sırası, t sınırın kenardaki yeri (0-1), x,y sınır noktası (derece*100). Yalnız [ülke]: kenar baştan sona öbür ülkededir
function sinirBol(A,j,l){var i,m,ken=function(e){var n=A.e.push(e)-1;if(A.x&&A.x[j])A.x[n]=1;A.k[e[0]].push(n);A.k[e[1]].push(n);return n};A.e[j][3]=l[0];if(l.length<5)return;
  A.kap=A.kap||{};A.bl=A.bl||{};(A.sk=A.sk||{})[j]=[[0,l[0]]];(A.sp=A.sp||{})[j]={};for(i=1;i<l.length;i+=4)A.sk[j].push([l[i],l[i+3]]);
  for(i=1;i<l.length;i+=4){m=A.d.push(l[i+1],l[i+2])/2-1;A.k.push([]);bolKenar(A,j,l[i],m,ken)}}
// A.kap[j]: ana ağda çizili ama artık sefer olmayan feribot ya da yerine gerçek yolları konmuş ada yolu (ada/buyuk.json), hiç kullanılmaz
// A.h[kenar] (dosyada ×100, agHazir böler): hızı bilinen yolun km başına maliyeti (ana ağın hızı ölçülen kenarları, Azor, Madeira, İzlanda, Faroe, Man, Manş Adaları, buyuk.json'daki adalar)
// A.uc[kenar]: [baş, son] kenarın gerçek çizgisi düğüme kadar gelmiyorsa aradaki km (kenarın km'sinin içindedir)
// A.sz[kenar]: [ilk gün, son gün ya da 0] kışın duran hattın sezonu; A.gun (yola çıkış günü) bunun dışındaysa hat yalnız başka yol yoksa kullanılır
// sezonDisi: verilen gün hattın sezonunda değil
function sezonDisi(z,g){return!!(z&&g&&(g<z[0]||z[1]&&g>z[1]))}
// adaEkle: ada.json'u (adalar, Monako, feribotlar) ağın sonuna ekler; ağ değişmiş de ek yenilenmemişse eklemez. A.x[j]: kenar ekten geldi
// Ana yolun iskelede bölünmüş parçaları (7. öğe) ana ağdan sayılır ve A.bl'ye yazılır: karolar aynı yolu iskele düğümünden de böler, yoksa feribottan inen araç yolun ucuna kadar gitmek zorunda kalır (Bozcaada–Ezine 19 yerine 109 km)
function adaEkle(A,X){if(!X||!X.n||X.n[0]!==A.d.length/2||X.n[1]!==A.e.length)return A;A.x=[];A.kap={};(X.kap||[]).forEach(function(j){A.kap[j]=1});A.bl={};X.e.forEach(function(e,j){var p=e[6],L,i;if(!p||e[4]>1){A.x[A.e.length+j]=1;return}L=A.bl[p[0]]=A.bl[p[0]]||[[0,A.e[p[0]][0]],[1,A.e[p[0]][1]]];[[p[1],e[0]],[p[2],e[1]]].forEach(function(z){if(z[0]>0&&z[0]<1&&!L.some(function(q){return q[0]===z[0]})){for(i=0;L[i][0]<z[0];)i++;L.splice(i,0,z)}})});A.u=A.u.concat(X.u);A.d=A.d.concat(X.d);A.e=A.e.concat(X.e);A.as=X.s||[];A.bk={};(X.bk||[]).forEach(function(b){A.bk[X.n[1]+b[0]]=b.slice(1)});A.sz={};(X.sz||[]).forEach(function(b){A.sz[X.n[1]+b[0]]=b.slice(1)});A.l=X.l||[];A.h=A.h||{};var hc=Array.isArray(A.h)?10:.1;if(X.h)X.h[1].forEach(function(z,j){if(z)A.h[X.n[1]+X.h[0]+j]=z*hc});
  // A.ada[i]: düğüm küçük bir kara parçasında (feribotsuz ulaşılan düğüm sayısı 400'den az)
  var b=[],k,n=A.d.length/2,s=[],i;for(i=0;i<n;i++){b[i]=i;s[i]=0}k=function(i){while(b[i]!==i)i=b[i]=b[b[i]];return i};A.e.forEach(function(e){if(e[4]<2||e[4]===3)b[k(e[0])]=k(e[1])});for(i=0;i<n;i++)s[k(i)]++;A.ada=b.map(function(q,i){return s[k(i)]<400});return A}
// gecitEkle: kışın kapanan dağ geçitleri (veri/yol/gecit.json, kaynak/yol/gecit), karoEkle'den önce. A.ga[kenar]: [[geçit, kenardaki yeri]…]; geçit listesi başka üretimden kalmışsa eklenmez
function gecitEkle(A,G){if(!G||!A.kr||G.g!==A.kr.g)return A;A.gp=G.p;A.gu=G.u;A.gk=G.k;A.gt=G.t;A.gy=G.y;A.ga={};G.a.forEach(function(q){(A.ga[q[0]]=A.ga[q[0]]||[]).push([q[1],q[2]/1e4])});return A}
// gecitler: kenarın üstündeki geçitler (bölünmüş parçada yalnız o aralıktakiler)
function gecitler(A,j){var o=A.e[j][6]||[j,0,1],l=A.ga&&A.ga[o[0]];return l?l.filter(function(q){return q[1]>=o[1]-1e-4&&q[1]<=o[2]+1e-4}).map(function(q){return q[0]}):[]}
// gecitDurum(geçit, gün): 2 kapalı olması beklenir, 1 kapalı olabilir, 0 açık. p: [ad, tür, kapanış ayı en erken, en geç, açılış en erken, en geç, ay kaynakta mı, kapandığı görülen gün, kaynak]
function gecitDurum(p,g){if(!g)return 0;var y=+g.slice(0,4),m=+g.slice(5,7),f=function(a,b){return(b-a+12)%12},z,s;if(p[1]===3)return y<p[4]?2:y===p[4]?1:0;s=f(p[2],m)<=f(p[2],p[5])?1:0;if(p[1]===2)return s;
  if(f(p[3],m)>0&&f(p[3],m)<f(p[3],p[4]))return 2;if(p[7]&&g>=p[7]){z=+p[7].slice(0,4)+(p[4]<=+p[7].slice(5,7)?1:0);if(g<z+"-"+("0"+p[4]).slice(-2)+"-01")return 2}return s}
// yolKis: seçilen günde kapalı olması beklenen geçitten geçmeyen yolu arar; başka yol yoksa geçitten geçen kalır. o.gec: yoldaki geçitler [sıra, durum], o.dol: dolaşılan geçitler
function yolGec(A,o){var l=[];o.kenar.forEach(function(q){gecitler(A,q[0]).forEach(function(i){if(!l.some(function(z){return z[0]===i}))l.push([i,gecitDurum(A.gp[i],A.gun)])})});return l.filter(function(z){return z[1]})}
function yolKis(A,s,t,kac){A.gkap=0;var a=yolBul(A,s,t,kac),b,f=function(l){return l.filter(function(z){return z[1]===2})};if(!a)return a;a.gec=A.gp?yolGec(A,a):[];a.dol=[];if(!f(a.gec).length)return a;A.gkap=1;b=yolBul(A,s,t,kac);A.gkap=0;if(!b)return a;b.gec=yolGec(A,b);if(f(b.gec).length>=f(a.gec).length)return a;b.dol=f(a.gec).filter(function(z){return!b.gec.some(function(q){return q[0]===z[0]})}).map(function(z){return z[0]});return b}
// karoEkle: bir derecelik karenin kasaba ve köy yollarını (veri/yol/yan, kaynak/yol/yan) ağa ekler; agHazir'dan sonra. Karolar ortak düğümlerini koordinattan tanır (A.ky).
// K.ad karenin adı (A.kz[kenar] = [ad, karedeki sırası]: durak ve yol çalışması dosyaları bununla bulur), K.d düğümler (0,0001 derece, öncekine göre), K.e [a, b, km×100, ülke (0: araba feribotu, kaynak/yol/yan/feribot.json), maliyet×100, ara nokta sayısı, dx, dy (0,001 derece)…], K.b [düğüm, ana ağ kenarı, kenardaki yeri (on binde)], K.y [x, y, düğüm, düğüme uzaklık×100]: yer.json'daki yerin gerçek yola bağlandığı nokta; x -9999 ise y ağdaki şehrin sırası, -9998 ise feribot iskelesinin düğümü (adaEkle'den sonra): iskele gerçek yola bağlanır, yoksa feribottan inen araç kaba yolun ucuna kadar gider (Kéa–Lávrio 10 yerine 102 km)
function karoEkle(A,K){var i,j,n=[],ko=[],x=0,y=0,g,a,b,r,ky=A.ky=A.ky||{},yr=A.yr=A.yr||{},ken=function(e,c){j=A.e.push(e)-1;if(c)A.h[j]=c;A.k[e[0]].push(j);A.k[e[1]].push(j);return j};A.h=A.h||{};A.bl=A.bl||{};A.kz=A.kz||{};A.kn=(A.kn||0)+1;
  for(i=0;i<K.d.length;i+=2){x+=K.d[i];y+=K.d[i+1];a=x+","+y;if(ky[a]===undefined){ky[a]=A.d.push(x/100,y/100)/2-1;A.k.push([])}n.push(ky[a]);ko.push(a)}
  r=0;for(i=0;i<K.e.length;i+=6+2*g){g=K.e[i+5];A.kz[ken([n[K.e[i]],n[K.e[i+1]],K.e[i+2]/100,K.e[i+3],K.e[i+3]?1:2,K.e.slice(i+6,i+6+2*g).map(function(v){return v/10})],K.e[i+4]/100)]=[K.ad,r++];
    if(A.gy&&(a=A.gy[[ko[K.e[i]],ko[K.e[i+1]],K.e[i+2]].join()])){A.ga[j]=[];for(b=0;b<a.length;b+=2)A.ga[j].push([a[b],a[b+1]/1e4])}
    if(K.sb&&K.sb[r-1])sinirBol(A,A.e.length-1,K.sb[r-1])}
  A.bd=A.bd||{};for(i=0;i<K.b.length;i+=3){A.bd[n[K.b[i]]]=1;bolKenar(A,K.b[i+1],K.b[i+2]/1e4,n[K.b[i]],ken)}
  for(i=0;i<K.y.length;i+=4){yr[K.y[i]+","+K.y[i+1]]=[n[K.y[i+2]],K.y[i+3]/100];
    if(K.y[i]===-9998&&A.x&&A.k[b=K.y[i+1]]){a=n[K.y[i+2]];r=A.k[a].filter(function(q){return A.e[q][4]<2})[0];g=Math.hypot((A.d[2*a]-A.d[2*b])*Math.cos(A.d[2*a+1]*Math.PI/18000),A.d[2*a+1]-A.d[2*b+1])*1.112;if(r!==undefined&&g<3&&!A.k[a].some(function(q){return A.e[q][0]===b||A.e[q][1]===b}))ken([a,b,Math.max(.05,Math.round(g*100)/100),A.e[r][3],1,[]])}}return A}
// bolKenar: ana ağın j kenarını t noktasında m düğümünden geçirir; kenarın kendisi kalır, iki yanındaki en yakın bölünme noktalarına parçaları eklenir (7. öğe: asıl kenar ve aralığı, bagla ile aynı)
function bolKenar(A,j,t,m,ken){var e=A.e[j],G=A.uc&&A.uc[j]||[0,0],L=A.bl[j]=A.bl[j]||[[0,e[0]],[1,e[1]]],i=0,p,q,g,uz,r,c=[],T=0;if(L.some(function(z){return z[1]===m}))return;while(i<L.length-2&&L[i+1][0]<=t)i++;p=L[i];q=L[i+1];
  if(!(g=A.bg&&A.bg[j])){g=[[A.d[2*e[0]],A.d[2*e[0]+1]]];for(r=0;r<e[5].length;r+=2){uz=g[g.length-1];g.push([uz[0]+e[5][r],uz[1]+e[5][r+1]])}g.push([A.d[2*e[1]],A.d[2*e[1]+1]]);g.forEach(function(z,k){if(k)T+=Math.hypot((z[0]-g[k-1][0])*Math.cos(z[1]*Math.PI/18000),z[1]-g[k-1][1]);z[2]=T});g.forEach(function(z){z[2]=T?z[2]/T:0});(A.bg=A.bg||{})[j]=g}
  var sk=A.sk&&A.sk[j];if(sk){r=p[1]+","+q[1];A.kap[A.sp[j][r]===undefined?j:A.sp[j][r]]=1}/* bölünen parça eski ülkesiyle yol aramasında kalmasın */
  var par=function(a,b){if(a[1]===b[1])return;var o=[A.d[2*a[1]],A.d[2*a[1]+1]],f=[];g.forEach(function(z){if(z[2]>a[0]+1e-6&&z[2]<b[0]-1e-6){f.push(z[0]-o[0],z[1]-o[1]);o=z}});var u=e[3],h=(a[0]+b[0])/2;if(sk)sk.forEach(function(z){if(z[0]<=h)u=z[1]});
    var n=ken([a[1],b[1],Math.max(.01,(e[2]-G[0]-G[1])*(b[0]-a[0])+(a[1]===e[0]?G[0]:0)+(b[1]===e[1]?G[1]:0)),u,e[4],f,[j,a[0],b[0]]]);if(sk)A.sp[j][a[1]+","+b[1]]=n};
  par(p,[t,m]);par([t,m],q);L.splice(i+1,0,[t,m])}
// Önce yalnız ana ağ denenir. Ek ağ, ana ağda yol yoksa ya da karada daha uzun, denizde 30 km'den fazla uzun olmayan (ya da her deniz kilometresi için karada 3 km'den fazla kısaltan) daha iyi bir yol veriyorsa kullanılır: karadan gidilen yolculuk adalar üzerinden geçirilmez
function yolBir(A,s,t,kac){var a=yolHes(A,s,t,kac,1),b,f=function(o){return o.feribot.reduce(function(m,q){return m+(q.tren?0:q.km)},0)};if(!A.x)return a;b=yolHes(A,s,t,kac);if(A.gkap&&a&&b){var ka=function(o){return yolGec(A,o).filter(function(z){return z[1]===2}).length};if(ka(a)!==ka(b))return ka(a)<ka(b)?a:b}return a&&b?b.w<a.w-1&&b.km<=a.km+10&&(f(b)<=f(a)+30||a.km-b.km>3*(f(b)-f(a)))?b:a:a||b}
// yolBul: en hızlı yol; süresi ona çok yakın ama belirgin kısa bir yol varsa o. Kısa yol en çok %5 ve 15 dakika uzun sürebilir, en az %8 kısa olmalı ve kaybettirdiği her dakikaya karşılık en az 3 km kazandırmalı (İzmir–Edirne: İstanbul üzerinden 160 km uzun yol yalnız birkaç dakika kazandırıyordu)
// A.lam: aramada her kilometreye eklenen pay; w saatte 95 km ile kilometre cinsinden süredir
function yolBul(A,s,t,kac){var a=yolBir(A,s,t,kac),i=a,top=function(o){return o.feribot.reduce(function(m,q){return m+q.km},o.km)};if(!a)return a;var ka=top(a);[.3,.8].forEach(function(l){A.lam=l;var b=yolBir(A,s,t,kac);A.lam=0;if(!b)return;var kb=top(b),dk=((b.w-=l*kb)-a.w)*60/95;if(dk<=Math.min(15,a.w*.05*60/95)&&ka-kb>=.08*ka&&ka-kb>=3*dk&&(i===a||kb<top(i)))i=b});return i}
// kapiYani: kenarın herhangi bir noktası kapıya (boylam, enlem) 6 km'den yakın mı
var KAPIDISI=1e6;
function kapiYani(A,e,k){var x=A.d[2*e[0]],y=A.d[2*e[0]+1],c=Math.cos(k.y*Math.PI/180),i=0;for(;;){if(Math.hypot((x/100-k.x)*c,y/100-k.y)*111.2<6)return true;if(i>=e[5].length)break;x+=e[5][i];y+=e[5][i+1];i+=2}return Math.hypot((A.d[2*e[1]]/100-k.x)*c,A.d[2*e[1]+1]/100-k.y)*111.2<6}
// yolSaat: yolun trafiksiz süresi, dakika (otoyol saatte 95, öteki yol 70 km sayılır; arama cezaları süreye girmez)
function yolSaat(A,o){var t=0;o.kenar.forEach(function(q){var e=A.e[q[0]];t+=e[4]>=2?(e[4]===2&&A.h&&A.h[q[0]]?e[2]*A.h[q[0]]:e[2]*2+40):e[2]*(A.h&&A.h[e[6]?e[6][0]:q[0]]||(e[4]?1.35:1))});return Math.round(t*60/95)}
// ulkeS: yolun ülkesi; ana ağdaki yolun ucunu karodaki kavşağa bağlayan boysuz parça (bolKenar) hiçbir ülkeye sayılmaz, yoksa sınır yanındaki kavşakta sınır geçilmiş görünür
function ulkeS(e){return e[6]&&e[6][1]===e[6][2]?0:e[3]}
function yolHes(A,s,t,kac,ana){
  if(!A.k)agHazir(A);var n=A.d.length/2,D=new Float64Array(n).fill(1e9),pr=new Int32Array(n).fill(-1),son=new Uint8Array(n),yas={},ul=new Array(n).fill("");
  (kac||[]).forEach(function(c){yas[A.u.indexOf(c)]=1});D[s]=0;
  var H=[[0,s]];
  function it(x){var i=H.push(x)-1;while(i){var p=(i-1)>>1;if(H[p][0]<=H[i][0])break;var y=H[p];H[p]=H[i];H[i]=y;i=p}}
  function cek(){var r=H[0],x=H.pop();if(H.length){H[0]=x;var i=0;for(;;){var a=2*i+1,m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(a+1<H.length&&H[a+1][0]<H[m][0])m=a+1;if(m===i)break;var y=H[m];H[m]=H[i];H[i]=y;i=m}}return r}
  while(H.length){var u=cek()[1];if(son[u])continue;son[u]=1;if(u===t)break;
    A.k[u].forEach(function(j){var e=A.e[j];if(A.kap&&A.kap[j]||yas[e[3]]&&e[3]||ana&&A.x&&A.x[j])return;var v=e[0]===u?e[1]:e[0],c=A.u[ulkeS(e)];
      // otoyol 1, öteki yol 1,35, hızı bilinen yol ve geçiş süresi bilinen kısa feribot (A.h) süresine göre; öteki feribot pahalı, iki ada arasındaki 25 km üstü hat daha da pahalı (seyrek işler: art arda dört feribot yerine Pire'den tek feribot), yalnız yazın işleyen (6) yıl boyu işleyenden sonra, araba aldığı bilinmeyen (5) en son çare; ülke değiştirmek 15 km sayılır
      var w=e[4]===2&&A.h&&A.h[j]?e[2]*A.h[j]:e[4]===2?e[2]*2+(A.ada&&e[2]>25&&A.ada[e[0]]&&A.ada[e[1]]?360:90):e[4]===6?e[2]*2+300:e[4]===5?e[2]*2+3e3:e[4]===3?e[2]+40:e[2]*(A.h&&A.h[e[6]?e[6][0]:j]||(e[4]?1.35:1));if(c&&ul[u]&&c!==ul[u])w+=15;if(A.sz&&A.sz[j]&&sezonDisi(A.sz[j],A.gun))w+=600;if(A.gkap&&A.ga[e[6]?e[6][0]:j])gecitler(A,j).forEach(function(i){if(gecitDurum(A.gp[i],A.gun)===2)w+=600});
      // ana ağdan kasaba yoluna geçiş 0,3 km sayılır: aynı uzunluktaki yan kol ya da kavşak yolu için otoyoldan çıkılmaz
      if(A.bd&&A.kz[e[6]?e[6][0]:j])w+=.3*((A.bd[u]||0)+(A.bd[v]||0));if(A.lam)w+=e[2]*A.lam;if(A.kisa)w+=e[2]*A.kisa;if(A.ceza&&A.ceza[e[6]?e[6][0]:j])w+=w*.6;
      // seçilen sınır kapısı: o ülkeden yalnız bu kapının yanından çıkılır
      if(A.kp&&c&&ul[u]===A.kp.c&&c!==ul[u]&&!kapiYani(A,e,A.kp))w+=KAPIDISI;if(D[u]+w<D[v]){D[v]=D[u]+w;pr[v]=j;ul[v]=c||ul[u];it([D[v],v])}})}
  if(D[t]>=1e9)return null;
  var z=[],x=t;while(x!==s){var j=pr[x],e=A.e[j];z.push([e,e[1]===x,j]);x=e[0]===x?e[1]:e[0]}z.reverse();
  var o={w:D[t],km:0,feribot:[],ulke:[],sinir:[],kenar:z.map(function(q){return[q[2],q[1]]})},su=null,kop=0,bek=[],bir=function(a,b){return a.concat(b[0][2]?b:b.slice(1))};
  z.forEach(function(q,k){var e=q[0],p=[[A.d[2*e[0]],A.d[2*e[0]+1]]],c=A.u[ulkeS(e)]||su&&su.i,i;for(i=k;!c&&i<z.length;i++)c=A.u[ulkeS(z[i][0])];c=c||A.u[e[3]];for(i=0;i<e[5].length;i+=2){var b=p[p.length-1];p.push([b[0]+e[5][i],b[1]+e[5][i+1]])}
    p.push([A.d[2*e[1]],A.d[2*e[1]+1]]);if(!q[1])p.reverse();p=p.map(function(a){return[a[0]/100,a[1]/100]});
    if(e[4]>=2){var f={km:e[2],yol:p,tren:e[4]===3,bel:e[4]===5,mev:e[4]===6,bk:A.bk&&A.bk[q[2]],sz:A.sz&&A.sz[q[2]],from:su&&su.i,ek:!!(A.x&&A.x[q[2]])};o.feribot.push(f);bek.push(f);kop=1;return}
    if(kop&&e[4]<2){p[0]=[p[0][0],p[0][1],1];kop=0;bek.forEach(function(f){f.to=c});bek=[]}
    o.km+=e[2];if(!su||su.i!==c){if(su)o.sinir.push(p[0]);su={i:c,km:0,yol:[]};o.ulke.push(su)}
    su.km+=e[2];su.yol=su.yol.length?bir(su.yol,p):p});
  // sınır boyunca giden yolun komşuya girip çıkan kısa parçaları (en çok 10 km) aynı ülkeye yazılır
  for(var i=1;i<o.ulke.length-1;i++)if(o.ulke[i].km<=10&&o.ulke[i-1].i===o.ulke[i+1].i){var a=o.ulke[i-1],b=o.ulke[i],d=o.ulke[i+1];a.km+=b.km+d.km;a.yol=bir(bir(a.yol,b.yol),d.yol);o.ulke.splice(i,2);o.sinir.splice(i-1,2);i--}
  return o}
// yakinYol: noktaya (derece*100) o ülkedeki en yakın yol → {km, j: kenar, t: kenardaki yeri 0-1, p: izdüşüm, s: kaçıncı parça}
// bolundu: karoların böldüğü ana yolda yerine daha kısa parçaları geçmiş uzun parça (kenarlarda durur); yer ona bağlanırsa aradaki kavşakları göremez. Boysuz bağlantı parçasına da bağlanmaz
function bolundu(A,e,j){var p=e[6]||[j,0,1],L=A.bl&&A.bl[p[0]];if(e[6]&&p[1]===p[2])return true;return!!L&&L.some(function(z){return z[0]>p[1]+1e-9&&z[0]<p[2]-1e-9})}
function yakinYol(A,x,y,u,suz){var c=A.u.indexOf(u),k=Math.cos(y*Math.PI/18000),en=null,m=1e18,L=[],J,r;
  if(!A.g)A.g=[];
  for(var j=0;j<A.e.length;j++){var e=A.e[j];if(e[3]!==c||e[4]>=2||A.kap&&A.kap[j]||(suz?!suz(j):bolundu(A,e,j)))continue;var g=A.g[j];J=null;r=1e18;
    if(!g){var a0=A.d[2*e[0]],b0=A.d[2*e[0]+1];g=[a0,b0];for(var i=0;i<e[5].length;i+=2){a0+=e[5][i];b0+=e[5][i+1];g.push(a0,b0)}g.push(A.d[2*e[1]],A.d[2*e[1]+1]);A.g[j]=g}
    for(i=2;i<g.length;i+=2){var ax=(g[i-2]-x)*k,ay=g[i-1]-y,dx=(g[i]-g[i-2])*k,dy=g[i+1]-g[i-1],q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/q)):0,z=(ax+t*dx)*(ax+t*dx)+(ay+t*dy)*(ay+t*dy);
      if(z<=r+1e-9){r=z;if(z<=m+.054*Math.sqrt(m)+1e-3)J={j:j,s:i,t:t,u:e[2],z:z,p:[g[i-2]+t*(g[i]-g[i-2]),g[i-1]+t*dy]}}}
    if(J&&J.z===r){m=Math.min(m,r);L.push(J)}}
  // aynı yol birkaç dosyada üst üste durabilir (ana ağ, ana.json, kare): en yakına 30 m içindeki yolların en kısa parçası, dosyaların iniş sırası sonucu değiştirmesin
  m=Math.sqrt(m)+.027;L.forEach(function(q){if(Math.sqrt(q.z)<=m&&(!en||q.u<en.u-1e-9||q.u<en.u+1e-9&&q.z<en.z-1e-12))en=q});
  if(en)en.km=Math.sqrt(en.z)*1.112;return en}
// bagla: listedeki yeri ağa ekler (en yakın yolu o noktada böler), yeni düğümün sırasını verir.
// Bölünen parçanın 7. öğesi [asıl kenar, başı, sonu (0-1)]: yol durakları asıl kenara göre kayıtlıdır (durak.js)
// v: en yakın yol körfezin ya da boğazın karşısındaysa listede yazan, aynı kara parçasındaki yol noktası
function bagla(A,x,y,u,v){if(!A.k)agHazir(A);var yr=A.yr&&A.yr[x+","+y];if(yr){if(yr[1]<.3)return yr[0];A.d.push(x,y);A.k.push([]);var yn=A.d.length/2-1,yj=A.e.push([yr[0],yn,yr[1]*1.25,A.u.indexOf(u),1,[]])-1;A.k[yr[0]].push(yj);A.k[yn].push(yj);return yn}var q=yakinYol(A,v?v[0]:x,v?v[1]:y,u);if(!q||q.km>(v?3:110))return-1;if(v)q.km=Math.hypot((x-v[0])*Math.cos(y*Math.PI/18000),y-v[1])*1.112;var e=A.e[q.j],g=A.g[q.j],uz=function(g){var r=0;for(var i=2;i<g.length;i+=2)r+=Math.hypot((g[i]-g[i-2])*Math.cos(g[i-1]*Math.PI/18000),g[i+1]-g[i-1]);return r},
    fark=function(g){var o=[];for(var i=2;i<g.length-2;i+=2)o.push(g[i]-g[i-2],g[i+1]-g[i-1]);return o},
    dug=function(a,b){A.d.push(a,b);A.k.push([]);return A.d.length/2-1},ken=function(e){var j=A.e.push(e)-1;if(A.x&&A.x[q.j])A.x[j]=1;A.k[e[0]].push(j);A.k[e[1]].push(j)},
    g1=g.slice(0,q.s).concat(q.p),g2=q.p.concat(g.slice(q.s)),a=uz(g1),b=uz(g2),o=a+b?a/(a+b):0,m=dug(q.p[0],q.p[1]),z=e[6]||[q.j,0,1],zo=z[1]+(z[2]-z[1])*o;
  ken([e[0],m,e[2]*o,e[3],e[4],fark(g1),[z[0],z[1],zo]]);ken([m,e[1],e[2]*(1-o),e[3],e[4],fark(g2),[z[0],zo,z[2]]]);
  if(q.km<.3)return m;var n=dug(x,y);ken([m,n,q.km*(v?1.4:1.25),e[3],1,[]]);return n}
