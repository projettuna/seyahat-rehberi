// Nöbetçi kanıtı (Test ve Nöbet, 21.12.2026, Kalite isteği).
// Resmi uyarı değişikliklerini Kalite'nin teyit edebilmesi için ilgili ülke/duyuru sayfasını gerçek tarayıcıyla açar,
// ekran görüntüsünü ve "yayın/güncelleme tarihi" satırlarını nobetci-durum dalına yazar
// (bulut oturumları CDC ve gov.uk'ten eski kopya ya da 403 alıyor; Actions canlı okuyabiliyor).
// Kullanım: node kanit.js <durum-klasörü> [ek URL'ler, boşlukla]
//   Adresler: (1) verilen ek URL'ler, (2) rapor.json'daki tavsiye/sağlık değişikliklerinin farkında geçen sayfa yolları.
//   Çıktı: durum/kanit/<YYYY-MM-DD>/<ad>.png ve durum/kanit/<YYYY-MM-DD>/kanit.json
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const [,,DURUM,...EK]=process.argv;
const ENCOK=Number(process.env.KANIT_EN_COK||15);
const TARIH=/(date issued|issued|still current at|last updated|updated|page last reviewed|latest update|published|summary of latest changes|güncelleme)[: \t]*\n?[ \t]*[^\n]{0,120}/ig;

function adresler(){
  const s=new Set(EK.join(' ').split(/\s+/).filter(u=>/^https:\/\//.test(u)));
  const rf=path.join(DURUM,'rapor.json');
  if(fs.existsSync(rf)){
    const r=JSON.parse(fs.readFileSync(rf,'utf8'));
    for(const d of r.degisen||[]){
      if(!/^(tavsiye|saglik)/.test(d.modul||d.id))continue;
      const f=String(d.fark||'');
      for(const m of f.matchAll(/\/foreign-travel-advice\/[a-z-]+/g))s.add('https://www.gov.uk'+m[0]);
      for(const m of f.matchAll(/https:\/\/(?:travel\.state\.gov|wwwnc\.cdc\.gov|www\.cdc\.gov|travel\.gc\.ca|www\.auswaertiges-amt\.de)\/[^\s"'<>)\]]+/g))s.add(m[0].replace(/[.,;]+$/,''));
      if((d.id||'')==='tavsiye-us')for(const m of f.matchAll(/^\+\s*(?:<title>)?([A-Z][^<\n]+?) - Level \d/gm))s.add('abd:'+m[1].trim());
    }
  }
  return [...s].slice(0,ENCOK);
}
// ABD: travel.state.gov sayfaları GitHub sunucularına Cloudflare 403 veriyor (aşılmaz). Kanıt olarak nöbetçinin de okuduğu
// resmî RSS'teki kayıt yazılır: başlıktaki "Level N", yayın tarihi (pubDate / "Date issued"), kaynak adresi, okuma saati (Hakan 21.12).
const ABD_RSS='https://travel.state.gov/_res/rss/TAsTWs.xml';
const abdUlke=u=>{const m=u.match(/travel\.state\.gov\/.*\/([a-z-]+?)-travel-advisory\.html/i);return m?m[1].replace(/-/g,' '):null};
const temiz=x=>String(x||'').replace(/<!\[CDATA\[|\]\]>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
function abdKayit(xml,ulke){
  const n=ulke.toLowerCase();
  for(const it of xml.split(/<item>/i).slice(1)){
    const al=t=>{const m=it.match(new RegExp('<'+t+'[^>]*>([\\s\\S]*?)</'+t+'>','i'));return m?temiz(m[1]):''};
    const baslik=al('title');if(!baslik.toLowerCase().startsWith(n+' - level'))continue;
    const ac=al('description'),di=ac.match(/date issued:?\s*([^.;]{4,40})/i);
    return {abd_baslik:baslik,seviye:(baslik.match(/Level (\d)/)||[])[1]||null,abd_sayfa:al('link'),yayin_tarihi:al('pubDate')||(di?di[1].trim():null)};
  }
  return null;
}
const ad=u=>u.replace(/^https?:\/\//,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').slice(0,90);

(async()=>{
  const liste=adresler();
  if(!liste.length){console.log('kanıt: adres yok');return;}
  const gun=new Date().toISOString().slice(0,10),dir=path.join(DURUM,'kanit',gun);
  fs.mkdirSync(dir,{recursive:true});
  const b=await chromium.launch();
  const ctx=await b.newContext({locale:'en-GB',viewport:{width:1280,height:900},userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 VeroTrip-Nobetci'});
  const kf=path.join(dir,'kanit.json'),kayit=fs.existsSync(kf)?JSON.parse(fs.readFileSync(kf,'utf8')):[];
  let abdXml=null,abdHttp=null;
  for(const url of liste){
    const p=await ctx.newPage(),k={url,okundu_utc:new Date().toISOString()};
    if(!url.startsWith('abd:'))try{
      const res=await p.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
      await p.waitForTimeout(2500);
      k.http=res?res.status():null;
      k.baslik=(await p.title()).slice(0,200);
      const metin=await p.evaluate(()=>document.body?document.body.innerText:'');
      k.tarih_satirlari=[...new Set((metin.match(TARIH)||[]).map(s=>s.replace(/\s+/g,' ').trim()))].slice(0,6);
      k.goruntu=ad(url)+'.png';
      await p.screenshot({path:path.join(dir,k.goruntu),fullPage:false});
    }catch(e){k.hata=String(e.message||e).replace(/\u001b\[[0-9;]*m/g,"").split("\n")[0].slice(0,200);}
    await p.close();
    const ulke=url.startsWith('abd:')?url.slice(4):(k.http!==200?abdUlke(url):null);
    if(ulke){
      try{
        if(abdXml===null){const r=await ctx.request.get(ABD_RSS,{timeout:45000});abdXml=r.ok()?await r.text():'';abdHttp=r.status();}
        k.kaynak=ABD_RSS;k.kaynak_http=abdHttp;k.kaynak_okundu_utc=new Date().toISOString();
        const a=abdXml&&abdKayit(abdXml,ulke);
        if(a)Object.assign(k,a);else k.abd_not='RSS\'te "'+ulke+' - Level" kaydı bulunamadı';
      }catch(e){k.abd_hata=String(e.message||e).split('\n')[0].slice(0,200);}
    }
    kayit.push(k);
    console.log('KANIT',k.http||'-',url,'|',(k.tarih_satirlari||[]).join(' / ')||k.hata||'',k.abd_baslik?'| RSS: '+k.abd_baslik+' · '+(k.yayin_tarihi||'tarih yok'):(k.abd_not||k.abd_hata||''));
  }
  await b.close();
  fs.writeFileSync(kf,JSON.stringify(kayit,null,1));
})().catch(e=>{console.error('kanıt hatası (nöbetçi sonucu etkilenmez):',e.message);});
