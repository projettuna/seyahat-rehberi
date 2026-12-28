// node na_olc.js <depo> <çiftler.json> <sonuç.json>: veri/yol/na üstünde sayfanın rota koduyla her çift için [km (feribot dahil), feribot sayısı, dakika, geçilen ülkeler] ya da null
// çift: [ülke, x*100, y*100, ülke, x*100, y*100, şehir sırası ya da -1, şehir sırası ya da -1]
const fs=require("fs"),[R,C,CIK]=process.argv.slice(2);const M=new Function(fs.readFileSync(R+"/kaynak/yol/rota.js","utf8")+";return{agHazir,bagla,yolBul,karoEkle}")();
const D=R+"/veri/yol/na/",ag=fs.readFileSync(D+"ag.json","utf8"),L=JSON.parse(fs.readFileSync(C)),kare={};
// sayfa.js karoDosya ile aynı seçim
const karolar=(a,b)=>{const s=new Set(),ek=(x,y)=>[-.25,.25].forEach(v=>[-.35,.35].forEach(w=>s.add(Math.floor(y+v)+"_"+Math.floor(x+w))));const u=Math.hypot((a[0]-b[0])*Math.cos(a[1]*Math.PI/180),a[1]-b[1])*111.2,n=u<150?Math.ceil(u/20):1;for(let i=0;i<=n;i++)ek(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);return[...s].sort()};
let bk=0,en=0;const o=[];
for(const c of L){const A=M.agHazir(JSON.parse(ag));let b=0;for(const k of karolar([c[1]/100,c[2]/100],[c[4]/100,c[5]/100])){if(!(k in kare))kare[k]=fs.existsSync(D+"yan/"+k+".json")?fs.readFileSync(D+"yan/"+k+".json","utf8"):"";if(kare[k]){b+=kare[k].length;M.karoEkle(A,JSON.parse(kare[k]))}}
 const n=(x,y,u,k)=>k>=0?(A.yr&&A.yr["-9999,"+k]?A.yr["-9999,"+k][0]:A.s[k][1]):M.bagla(A,x,y,u),p=n(c[1],c[2],c[0],c[6]),q=n(c[4],c[5],c[3],c[7]),r=p<0||q<0?null:M.yolBul(A,p,q,[]);bk+=b;en=Math.max(en,b);
 o.push(r?[+(r.km+r.feribot.reduce((m,q)=>m+q.km,0)).toFixed(1),r.feribot.length,Math.round(r.w*60/95),r.ulke.map(z=>z.i).join(">")]:null)}
console.log("rota başına inen kare: ortalama",(bk/L.length/1024|0),"KB, en çok",(en/1024|0),"KB");fs.writeFileSync(CIK,JSON.stringify(o));
