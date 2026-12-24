// Veri denetimi (22.12.2026): "Kaynak oku" iş akışının listesini kurar.
// Kullanım: node kaynak-oku-liste.js <cikti.json> ; girdiler ortam değişkeninden:
//   ULKELER  : boşlukla ISO kodları (boş = hiçbiri, "hepsi" = tüm ülke rehberleri) → veri/ulke-rehber/<ISO>.json içindeki tüm kaynak adresleri
//   ADRESLER : boşlukla ek adresler (rehber dışı resmî sayfalar); uzun listede ADRES_DOSYA=<dosya> (ortam değişkeni 128 KB ile sınırlı)
// Yalnız herkese açık sayfalar okunur; robots.txt'nin "User-agent: *" kurallarına uyulur, yasak adres listeye girmez
// (dizinde "robots" olarak işaretlenir). Reklam/ortak bağlantıları okunmaz. Kimlik: r-<ISO>-<özet> (nöbetçiyle aynı), ek adresler x-<özet>.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const CIKTI=process.argv[2];
const D=path.join(__dirname,'../../veri/ulke-rehber');
const REKLAM=/expedia|viator|sjv\.io|omio|kiwitaxi|discovercars|tiqets|getyourguide|booking\.com|affiliate/i;
const ozet=u=>(parseInt(crypto.createHash('sha1').update(u).digest('hex').slice(0,8),16)>>>0).toString(36);
const kay=new Map();
function gez(o,iso){
  if(Array.isArray(o)){o.forEach(x=>gez(x,iso));return;}
  if(!o||typeof o!=='object')return;
  for(const [k,v] of Object.entries(o)){
    if((k==='url'||k==='kaynak_url'||k==='ucus_url')&&typeof v==='string'&&/^https?:\/\//.test(v)&&!REKLAM.test(v)){const u=v.split('#')[0];if(!kay.has(u))kay.set(u,'r-'+iso+'-'+ozet(u));}
    else if(k!=='otel_url'&&k!=='turlar')gez(v,iso);
  }
}
const ist=(process.env.ULKELER||'').trim();
if(ist){
  const hepsi=ist.toLowerCase()==='hepsi',set=new Set(ist.toUpperCase().split(/[\s,]+/));
  for(const f of fs.readdirSync(D).filter(f=>/^[A-Z]{2}\.json$/.test(f))){
    const iso=f.slice(0,2);if(!hepsi&&!set.has(iso))continue;
    gez(JSON.parse(fs.readFileSync(path.join(D,f),'utf8')),iso);
  }
}
for(const u of ((process.env.ADRESLER||'')+' '+(process.env.ADRES_DOSYA?fs.readFileSync(process.env.ADRES_DOSYA,'utf8'):'')).split(/\s+/).filter(u=>/^https?:\/\//.test(u)&&!REKLAM.test(u))){const a=u.split('#')[0];if(!kay.has(a))kay.set(a,'x-'+ozet(a));}

// robots.txt: yalnız "User-agent: *" grubu; en uzun eşleşen kural geçerli (Allow eşitlikte kazanır)
async function robots(origin){
  try{
    const r=await fetch(origin+'/robots.txt',{signal:AbortSignal.timeout(15000),headers:{'user-agent':'VeroTrip-Nobetci'}});
    if(!r.ok)return [];
    const t=await r.text();if(/<html/i.test(t.slice(0,500)))return [];
    const kural=[];let bizim=false,oncekiUA=false;
    for(let s of t.split('\n')){s=s.replace(/#.*/,'').trim();const m=s.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);if(!m)continue;
      const a=m[1].toLowerCase(),d=m[2].trim();
      if(a==='user-agent'){if(!oncekiUA)bizim=false;if(d==='*')bizim=true;oncekiUA=true;}
      else{oncekiUA=false;if(bizim&&(a==='disallow'||a==='allow')&&d)kural.push([a==='allow',d]);}
    }
    return kural;
  }catch(e){return [];}
}
const uyar=(yol,k)=>{const re=new RegExp('^'+k.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\\\$$/,'$'));return re.test(yol);};
(async()=>{
  const hostlar=new Map();
  for(const u of kay.keys()){let o;try{o=new URL(u).origin}catch(e){continue}if(!hostlar.has(o))hostlar.set(o,null);}
  const liste=[...hostlar.keys()];
  for(let i=0;i<liste.length;i+=12)await Promise.all(liste.slice(i,i+12).map(async o=>hostlar.set(o,await robots(o))));
  const kayitlar=[],dizin={};
  for(const [url,id] of kay){
    let U;try{U=new URL(url)}catch(e){continue}
    const yol=U.pathname+U.search;let en=-1,izin=true;
    for(const [al,k] of hostlar.get(U.origin)||[]){if(uyar(yol,k)&&(k.length>en||(k.length===en&&al))){en=k.length;izin=al;}}
    dizin[url]={id,robots:izin?undefined:'yasak'};
    if(izin)kayitlar.push({id,modul:'okuma',konu:id,url});
  }
  fs.writeFileSync(CIKTI,JSON.stringify({kayitlar},null,1));
  fs.writeFileSync(CIKTI.replace(/\.json$/,'')+'-dizin.json',JSON.stringify(dizin,null,1));
  console.log(`kaynak oku: ${kay.size} adres, ${hostlar.size} sunucu, okunacak ${kayitlar.length}, robots.txt yasağı ${kay.size-kayitlar.length}`);
})();
