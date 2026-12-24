// Bir okuma koşusunun sonucunu nobetci-durum dalındaki okuma klasörüne ekler.
// Kullanım: node okuma-birlestir.js <hedef-klasör> <yeni-klasör> [<liste>-dizin.json]
// Bu koşuda okunamayan sayfanın eski metni ve son başarılı okuma tarihi silinmez; yalnız neden ve son deneme yazılır.
// robots.txt yasağı da kayda geçer, böylece raporda "okunamadı" olarak görünür.
const fs=require('fs'),path=require('path');
const [,,HEDEF,YENI,DIZIN]=process.argv;
const oku=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{};
fs.mkdirSync(path.join(HEDEF,'metin'),{recursive:true});
const pf=path.join(HEDEF,'parmakizi.json'),e=oku(pf),y=oku(path.join(YENI,'parmakizi.json'));
for(const [id,v] of Object.entries(y))e[id]=v.durum==='okunamadi'&&e[id]&&e[id].hash&&!v.hash?{...e[id],durum:'okunamadi',neden:v.neden,son_deneme:v.son_deneme}:v;
if(DIZIN&&fs.existsSync(DIZIN)){
  const d=oku(DIZIN),z=new Date().toISOString();
  for(const v of Object.values(d))if(v.robots)e[v.id]={...(e[v.id]||{}),durum:'okunamadi',neden:'robots.txt izin vermiyor',son_deneme:z};
  if(path.basename(HEDEF)==='okuma')fs.writeFileSync(path.join(HEDEF,'dizin.json'),JSON.stringify(Object.assign(oku(path.join(HEDEF,'dizin.json')),d),null,1));
}
fs.writeFileSync(pf,JSON.stringify(e,null,1));
const m=path.join(YENI,'metin');if(path.resolve(YENI)!==path.resolve(HEDEF)&&fs.existsSync(m))for(const f of fs.readdirSync(m))fs.copyFileSync(path.join(m,f),path.join(HEDEF,'metin',f));
