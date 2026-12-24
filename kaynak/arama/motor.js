// Arama motoru (bağımlılıksız). VERI build.js tarafından üstüne eklenir.
// API: VTSearch.search(q, lang) → [{tur:"ulke"|"vize"|"ozellik"|"sayfa", baslik, alt, href, skor, yakinda?}]
var LANGS = ["tr","en","de","fr","nl","es","it","ru","ar","zh","ja"];
var LBL = {
 tr:{u:"Ülke sayfası",vt:"{c} vizesi (Türk vatandaşları)",vg:"{c} vatandaşları için Türkiye vizesi",b:"{c}: resmî vize başvuru adresi",k:"Türk temsilcilikleri: {c}",y:"{c} temsilciliği (Türkiye'de)",v:"Resmî seyahat tavsiyeleri: {c}",gi:"Türkiye'ye giriş: ülkelere göre vize",d:"en fazla {n} gün",
  T:{vizesiz:"Vizesiz",on_izin:"Vizesiz, önceden e-kayıt",kapida:"Kapıda vize",evize:"e-Vize",vize:"Vize gerekli",ozel:"Özel durum"},G:{vizesiz:"Vizesiz",evize:"e-Vize",kosullu_evize:"Koşullu e-Vize",vize:"Vize gerekli",ozel:"Özel durum"},kk:"KKTC (Kuzey Kıbrıs Türk Cumhuriyeti)"},
 en:{u:"Country page",vt:"{c} visa for Turkish citizens",vg:"Türkiye visa for citizens of {c}",b:"{c}: official visa application address",k:"Turkish embassies and consulates: {c}",y:"{c} embassy and consulates in Türkiye",v:"Official travel advice: {c}",gi:"Visiting Türkiye: visa by nationality",d:"up to {n} days",
  T:{vizesiz:"Visa-free",on_izin:"Visa-free, online pre-registration",kapida:"Visa on arrival",evize:"e-Visa",vize:"Visa required",ozel:"Special case"},G:{vizesiz:"Visa-free",evize:"e-Visa",kosullu_evize:"e-Visa with conditions",vize:"Visa required",ozel:"Special case"},kk:"Northern Cyprus (TRNC)"},
 de:{u:"Länderseite",vt:"{c}: Visum für türkische Staatsbürger",vg:"Türkei-Visum für Staatsangehörige: {c}",b:"{c}: offizielle Visumantragsstelle",k:"Türkische Botschaften und Konsulate: {c}",y:"Vertretungen von {c} in der Türkei",v:"Offizielle Reisehinweise: {c}",gi:"Einreise in die Türkei: Visum nach Staatsangehörigkeit",d:"bis zu {n} Tage",
  T:{vizesiz:"Visumfrei",on_izin:"Visumfrei, vorherige Online-Registrierung",kapida:"Visum bei Ankunft",evize:"E-Visum",vize:"Visum erforderlich",ozel:"Sonderfall"},G:{vizesiz:"Visumfrei",evize:"E-Visum",kosullu_evize:"E-Visum unter Bedingungen",vize:"Visum erforderlich",ozel:"Sonderfall"},kk:"Nordzypern"},
 fr:{u:"Page pays",vt:"{c} : visa pour les citoyens turcs",vg:"Visa pour la Türkiye : citoyens de {c}",b:"{c} : adresse officielle de demande de visa",k:"Ambassades et consulats turcs : {c}",y:"Représentations de {c} en Türkiye",v:"Conseils aux voyageurs officiels : {c}",gi:"Entrer en Türkiye : visa selon la nationalité",d:"jusqu'à {n} jours",
  T:{vizesiz:"Sans visa",on_izin:"Sans visa, enregistrement en ligne préalable",kapida:"Visa à l'arrivée",evize:"e-Visa",vize:"Visa requis",ozel:"Cas particulier"},G:{vizesiz:"Sans visa",evize:"e-Visa",kosullu_evize:"e-Visa sous conditions",vize:"Visa requis",ozel:"Cas particulier"},kk:"Chypre du Nord"},
 nl:{u:"Landenpagina",vt:"{c}: visum voor Turkse staatsburgers",vg:"Visum voor Türkiye: burgers van {c}",b:"{c}: officieel adres voor visumaanvraag",k:"Turkse ambassades en consulaten: {c}",y:"Vertegenwoordigingen van {c} in Türkiye",v:"Officieel reisadvies: {c}",gi:"Naar Türkiye: visum per nationaliteit",d:"tot {n} dagen",
  T:{vizesiz:"Visumvrij",on_izin:"Visumvrij, vooraf online registreren",kapida:"Visum bij aankomst",evize:"E-visum",vize:"Visum vereist",ozel:"Bijzonder geval"},G:{vizesiz:"Visumvrij",evize:"E-visum",kosullu_evize:"E-visum onder voorwaarden",vize:"Visum vereist",ozel:"Bijzonder geval"},kk:"Noord-Cyprus"},
 es:{u:"Página del país",vt:"{c}: visado para ciudadanos turcos",vg:"Visado para Türkiye: ciudadanos de {c}",b:"{c}: dirección oficial de solicitud de visado",k:"Embajadas y consulados turcos: {c}",y:"Representaciones de {c} en Türkiye",v:"Consejos de viaje oficiales: {c}",gi:"Entrar en Türkiye: visado según nacionalidad",d:"hasta {n} días",
  T:{vizesiz:"Sin visado",on_izin:"Sin visado, registro previo en línea",kapida:"Visado a la llegada",evize:"e-Visa",vize:"Visado obligatorio",ozel:"Caso especial"},G:{vizesiz:"Sin visado",evize:"e-Visa",kosullu_evize:"e-Visa con condiciones",vize:"Visado obligatorio",ozel:"Caso especial"},kk:"Chipre del Norte"},
 it:{u:"Pagina del paese",vt:"{c}: visto per cittadini turchi",vg:"Visto per la Türkiye: cittadini di {c}",b:"{c}: indirizzo ufficiale per la domanda di visto",k:"Ambasciate e consolati turchi: {c}",y:"Rappresentanze di {c} in Türkiye",v:"Avvisi di viaggio ufficiali: {c}",gi:"Entrare in Türkiye: visto per nazionalità",d:"fino a {n} giorni",
  T:{vizesiz:"Senza visto",on_izin:"Senza visto, registrazione online preventiva",kapida:"Visto all'arrivo",evize:"e-Visa",vize:"Visto obbligatorio",ozel:"Caso particolare"},G:{vizesiz:"Senza visto",evize:"e-Visa",kosullu_evize:"e-Visa con condizioni",vize:"Visto obbligatorio",ozel:"Caso particolare"},kk:"Cipro del Nord"},
 ru:{u:"Страница страны",vt:"{c}: виза для граждан Турции",vg:"Виза в Турцию для граждан: {c}",b:"{c}: официальный адрес подачи документов на визу",k:"Посольства и консульства Турции: {c}",y:"Представительства: {c} (в Турции)",v:"Официальные рекомендации для путешественников: {c}",gi:"Въезд в Турцию: виза по гражданству",d:"до {n} дней",
  T:{vizesiz:"Без визы",on_izin:"Без визы, предварительная онлайн-регистрация",kapida:"Виза по прибытии",evize:"Электронная виза",vize:"Нужна виза",ozel:"Особый случай"},G:{vizesiz:"Без визы",evize:"Электронная виза",kosullu_evize:"Электронная виза при условиях",vize:"Нужна виза",ozel:"Особый случай"},kk:"Северный Кипр"},
 ar:{u:"صفحة البلد",vt:"{c}: التأشيرة للمواطنين الأتراك",vg:"تأشيرة تركيا لمواطني {c}",b:"{c}: العنوان الرسمي لطلب التأشيرة",k:"السفارات والقنصليات التركية: {c}",y:"بعثات {c} في تركيا",v:"نصائح السفر الرسمية: {c}",gi:"دخول تركيا: التأشيرة حسب الجنسية",d:"حتى {n} يومًا",
  T:{vizesiz:"بدون تأشيرة",on_izin:"بدون تأشيرة، مع تسجيل مسبق عبر الإنترنت",kapida:"تأشيرة عند الوصول",evize:"تأشيرة إلكترونية",vize:"تأشيرة مطلوبة",ozel:"حالة خاصة"},G:{vizesiz:"بدون تأشيرة",evize:"تأشيرة إلكترونية",kosullu_evize:"تأشيرة إلكترونية بشروط",vize:"تأشيرة مطلوبة",ozel:"حالة خاصة"},kk:"شمال قبرص"},
 zh:{u:"国家页面",vt:"{c}：土耳其公民签证",vg:"土耳其签证：{c}公民",b:"{c}：官方签证申请地址",k:"土耳其驻外使领馆：{c}",y:"{c}驻土耳其使领馆",v:"官方旅行建议：{c}",gi:"入境土耳其：按国籍查看签证",d:"最多{n}天",
  T:{vizesiz:"免签",on_izin:"免签，需提前在线登记",kapida:"落地签",evize:"电子签证",vize:"需要签证",ozel:"特殊情况"},G:{vizesiz:"免签",evize:"电子签证",kosullu_evize:"有条件的电子签证",vize:"需要签证",ozel:"特殊情况"},kk:"北塞浦路斯"},
 ja:{u:"国のページ",vt:"{c}：トルコ国民のビザ",vg:"トルコのビザ：{c}国民",b:"{c}：公式ビザ申請先",k:"トルコ大使館・総領事館：{c}",y:"トルコにある{c}の大使館・領事館",v:"公式渡航情報：{c}",gi:"トルコ入国：国籍別のビザ",d:"最長{n}日",
  T:{vizesiz:"ビザ不要",on_izin:"ビザ不要（事前オンライン登録）",kapida:"到着時ビザ",evize:"電子ビザ",vize:"ビザが必要",ozel:"特別なケース"},G:{vizesiz:"ビザ不要",evize:"電子ビザ",kosullu_evize:"条件付き電子ビザ",vize:"ビザが必要",ozel:"特別なケース"},kk:"北キプロス"}
};
// Ek adlar: kısaltmalar, sıfatlar, şehirler, adalar, eski adlar (her dilde aranır)
var ALIAS = {
 GR:"yunan yunanlı hellas ellada ελλαδα ελλάδα atina athens selanik thessaloniki rodos rhodes midilli lesbos lesvos sakız chios istanköy kos sisam samos girit crete santorini mikonos mykonos korfu corfu leros patmos limni lemnos kalimnos kalymnos meis kastellorizo semadirek samothrace sömbeki symi",
 DE:"alman almanca deutschland berlin münih münchen frankfurt hamburg köln düsseldorf stuttgart",
 GB:"ingiltere britanya birleşik krallık uk england londra london iskoçya scotland galler wales manchester",
 US:"abd amerika usa america new york washington los angeles miami chicago",
 NL:"hollanda holland amsterdam rotterdam lahey",
 FR:"fransız paris lyon marsilya nice",
 IT:"italyan roma rome milano milan venedik venice floransa napoli",
 ES:"ispanyol madrid barselona barcelona sevilla",
 AT:"avusturya viyana wien vienna salzburg",
 CH:"isviçre zürih zurich cenevre geneva",
 BE:"belçika brüksel brussels",
 CZ:"çekya çek cumhuriyeti czech czechia prag prague",
 HU:"macar budapeşte budapest",
 PL:"polonya leh varşova warsaw krakow",
 BG:"bulgar sofya sofia kapıkule filibe plovdiv",
 RO:"romen bükreş bucharest",
 RS:"sırbistan sırp belgrad belgrade",
 HR:"hırvat zagreb dubrovnik split",
 BA:"bosna hersek saraybosna sarajevo",
 MK:"makedonya üsküp skopje",
 AL:"arnavut tiran tirana",
 ME:"karadağ podgorica",
 XK:"kosova priştine pristina",
 GE:"gürcü tiflis tbilisi batum batumi",
 AZ:"azeri bakü baku",
 RU:"rus moskova moscow petersburg",
 UA:"ukrayna kiev kyiv",
 AE:"bae birleşik arap emirlikleri uae emirates dubai abu dabi abu dhabi",
 SA:"suudi arabistan mekke medine riyad cidde umre hac saudi",
 EG:"mısır kahire cairo hurghada şarm",
 JP:"japon tokyo osaka kyoto",
 CN:"çin pekin beijing şanghay shanghai",
 KR:"kore güney kore seul seoul",
 TH:"tay bangkok phuket",
 CY:"kıbrıs gkry güney kıbrıs rum kesimi cyprus",
 KKTC:"kktc kuzey kıbrıs trnc lefkoşa girne mağusa kıbrıs cyprus",
 QA:"katar doha", IR:"iran tahran tehran", IL:"israil", MA:"fas marakeş kazablanka", TN:"tunus",
 IN:"hindistan delhi mumbai", ID:"endonezya bali cakarta", MY:"malezya kuala lumpur", SG:"singapur", VN:"vietnam hanoi",
 MV:"maldivler maldives", LK:"sri lanka", NP:"nepal", UZ:"özbekistan semerkand taşkent", KZ:"kazakistan almatı astana",
 CA:"kanada toronto vancouver montreal", AU:"avustralya sidney sydney melbourne okyanusya pasifik", NZ:"okyanusya pasifik", FJ:"okyanusya pasifik", MX:"meksika", BR:"brezilya rio",
 PT:"portekiz lizbon lisbon porto", IE:"irlanda dublin", SE:"isveç stokholm", NO:"norveç oslo", DK:"danimarka kopenhag", FI:"finlandiya helsinki",
 TR:"türkiye turkey türkei turquie turkije turquía turchia турция تركيا 土耳其 トルコ istanbul ankara antalya izmir kapadokya cappadocia"
};
// Niyet sözcükleri: aranan ülkenin hangi bilgisi öne çıksın
var NIYET = {
 vize:"vize vizesi vizeler evize schengen visa visas visum visado visto vistos viza виза визы تأشيرة تاشيرة التأشيرة 签证 ビザ 査証",
 k:"konsolosluk konsolosluğu konsolos elçilik elçiliği büyükelçilik temsilcilik embassy consulate botschaft konsulat ambassade consulat consulaat embajada consulado ambasciata consolato посольство консульство سفارة قنصلية 大使馆 领事馆 大使館 領事館",
 b:"başvuru basvuru randevu aracı kurum apply application appointment antrag termin demande rendez solicitud cita domanda appuntamento aanvraag afspraak заявление запись طلب موعد 申请 预约 申請 予約 idata vfs bls kosmos",
 v:"tavsiye uyarı güvenli güvenlik tehlikeli advice safety safe warning reisewarnung reisehinweise sicherheit conseils sécurité consejos seguridad sicurezza veiligheid reisadvies безопасность предупреждение نصائح أمان 安全 旅行建议 渡航情報"
};
var CJK = /[぀-ヿ㐀-鿿가-힯]/;
function norm(s){ return String(s||"").toLowerCase().replace(/ı/g,"i").replace(/ß/g,"ss").normalize("NFKD").replace(/\p{M}/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(); }
function toks(s){ var n = norm(s); return n ? n.split(" ") : []; }
function dist(a, b, max){ // Damerau-Levenshtein (sınırlı)
  if (Math.abs(a.length-b.length) > max) return max+1;
  var d = [], i, j; for (i=0;i<=a.length;i++){ d[i]=[i]; } for (j=0;j<=b.length;j++) d[0][j]=j;
  for (i=1;i<=a.length;i++){ var m = max+1; for (j=1;j<=b.length;j++){ var c = a[i-1]===b[j-1]?0:1;
    d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1]+c); if (i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2]+1); if (d[i][j]<m) m=d[i][j]; }
    if (m > max) return max+1; }
  return d[a.length][b.length];
}
// Sorgu sözcüğü q ile belge sözcüğü t eşleşme puanı (0-1). last: kullanıcı hâlâ yazıyor olabilir (önek kabul)
function tm(q, t, last){
  if (q===t) return 1;
  if (CJK.test(q)) return t.indexOf(q)>-1 ? (t.indexOf(q)===0?.95:.8) : 0;
  if (t.indexOf(q)===0 && q.length>=2) return (last||q.length>=3) ? .8 + .15*q.length/t.length : 0;
  var L = q.length; if (L>=4){ var mx = L>=8?2:1;
    if (dist(q, t, mx)<=mx) return .72;
    if (t.length>L && dist(q, t.slice(0,L), 1)<=1) return .6; }
  if (L>=4 && t.indexOf(q)>0) return .5;
  // Kaba kök eşleşmesi (Türkçe/Almanca ekler): "kapısı" ~ "kapıları"
  if (L>=5 && t.length>=4){ var cp = 0; while (cp<L && cp<t.length && q[cp]===t[cp]) cp++; if (cp>=4 && cp>=L-2) return .55; }
  return 0;
}
function best(q, arr, last){ var b=0; for (var i=0;i<arr.length;i++){ var s=tm(q, arr[i], last); if (s>b){ b=s; if (b===1) break; } } return b; }

var U = VERI.ulke, NAMES = null, NIYETT = {};
Object.keys(NIYET).forEach(function(k){ NIYETT[k] = toks(NIYET[k]); });
function dn(lang){ try { return new Intl.DisplayNames([lang], {type:"region"}); } catch(e){ return null; } }
function cname(c, lang){
  if (c.i==="KKTC") return LBL[lang].kk;
  if (lang==="tr" && c.a && (c.i==="CY" || !/^[A-Z]{2}$/.test(c.i))) return c.a;
  var d = dn(lang), n = d && d.of(c.i); return (n && n!==c.i) ? n : (c.e || c.a || c.i);
}
function buildNames(){ // her ülke için tüm dillerde ad dizileri (sözcük dizisi olarak)
  NAMES = U.map(function(c){
    var ns = {}; LANGS.forEach(function(l){ ns[norm(cname(c,l))] = 1; });
    if (c.a) ns[norm(c.a)] = 1; if (c.e) ns[norm(c.e)] = 1;
    var al = (ALIAS[c.i]||"").split(" ").filter(Boolean).map(norm);
    return {c:c, names:Object.keys(ns).filter(Boolean).map(function(n){ return n.split(" "); }), al:al};
  });
}
// Sorguda ülke bul: ad (çok sözcüklü olabilir) sorgunun ardışık sözcükleriyle eşleşmeli
function findCountries(qt){
  var out = [];
  NAMES.forEach(function(e){
    var bestS = 0, used = null;
    function tryName(nt, isAl){
      for (var s=0; s+nt.length<=qt.length; s++){
        var sum = 0, ok = true;
        for (var k=0;k<nt.length;k++){ var last = (s+k===qt.length-1); var sc = tm(qt[s+k], nt[k], last); if (!sc){ ok=false; break; } sum += sc; }
        if (ok && isAl && sum/nt.length<.95 && qt[s].length<5) ok = false;
        if (ok){ var sc2 = sum/nt.length; if (sc2>bestS){ bestS=sc2; used=[]; for (k=0;k<nt.length;k++) used.push(s+k); } }
      }
      // Tek sözcüklü sorgu, çok sözcüklü adın ilk sözcüğüyse (ör. "birleşik")
      if (qt.length===1 && nt.length>1 && qt[0].length>=3){ var p = tm(qt[0], nt[0], true)*.85; if (p>bestS){ bestS=p; used=[0]; } }
      // CJK: boşluksuz yazım
      if (nt.length===1 && CJK.test(nt[0])) for (var s3=0;s3<qt.length;s3++){ if (CJK.test(qt[s3]) && qt[s3].indexOf(nt[0])>-1 && nt[0].length>=2){ if (.95>bestS){ bestS=.95; used=[s3]; } } }
    }
    e.names.forEach(tryName);
    // Takma adlar (şehir, ada, kısaltma) yalnızca tam ya da 5+ harfle eşleşir: "kapı" Kapıkule'yi getirmesin
    e.al.forEach(function(a){ tryName([a], true); });
    // Çok sözcüklü takma adlar (ör. "new york", "abu dhabi") sözcük sözcük: yukarıda tek tek denendi; yeterli
    if (bestS>=.6) out.push({e:e, s:bestS, used:used});
  });
  out.sort(function(a,b){ return b.s-a.s; });
  // Zayıf (yazım hatası) ülke eşleşmesi, sözcük sitede başka anlamda geçiyorsa (ör. "grev") kullanılmaz
  out = out.filter(function(x){ return x.s>=.8 || !(x.used||[]).some(function(i){ return VOC[qt[i]]; }); });
  if (out.length && out[0].s>=.95) out = out.filter(function(x){ return x.s>=.85; });
  return out.slice(0,3);
}
function fmt(s, c){ return s.replace("{c}", c); }
function sure(s, l){ return s && s.gun ? LBL[l].d.replace("{n}", s.gun) : ""; }
function icerik(lang){ return VERI.icerik.map(function(m){ var t = m.t[lang] || m.t.en || m.t.tr; return t ? {h:m.h, b:t[0], d:t[1], m:m.m} : null; }).filter(Boolean); }
var ICC = {};
function docsFor(lang){
  if (ICC[lang]) return ICC[lang];
  var arr = icerik(lang).map(function(x){ var ad = (VERI.modad[x.m]||{})[lang] || (VERI.modad[x.m]||{}).en || "";
    return {tur:"sayfa", baslik:x.b, alt:ad, href:x.h, tt:toks(x.b), bt:toks(x.d)}; });
  return (ICC[lang] = arr);
}
function featDocs(){ // rehber kabuğunun özellik envanteri (INV) — kabukla aynı genel kapsamda
  try { if (typeof INV==="undefined") return []; } catch(e){ return []; }
  var out = [];
  try { Object.keys(INV).forEach(function(k){ var f = INV[k], loc = (typeof LOC!=="undefined") && LOC[k];
    var live = typeof isLive==="function" ? isLive(f) : !!f.mod;
    var where = loc ? sAd(loc.s)+" · "+gAd(loc.g) : "";
    out.push({tur:"ozellik", baslik:fAd(f), alt:where, href: live ? featLink(f) : "#"+(loc?loc.s.id:"ana"), yakinda:!live,
      tt:toks(fAd(f)+" "+(f.ad||"")), bt:toks(fD(f)+" "+where)}); }); } catch(e){}
  return out;
}
function textScore(qs, d){ // tüm sözcükler eşleşmeli
  if (!qs.length) return 0; var sum = 0;
  for (var i=0;i<qs.length;i++){ var last = i===qs.length-1; var a = best(qs[i], d.tt, last), b = best(qs[i], d.bt, last)*.6; var s = Math.max(a,b); if (!s) return 0; sum += s; }
  return sum/qs.length;
}
var VOC = {};
function vocab(lang){ VOC = {}; Object.keys(NIYETT).forEach(function(k){ NIYETT[k].forEach(function(w){ VOC[w]=1; }); });
  docsFor(lang).concat(featDocs()).forEach(function(d){ d.tt.concat(d.bt).forEach(function(w){ if (w.length>=3) VOC[w]=1; }); }); }
var VOCL = null;
function search(q, lang){
  lang = LBL[lang] ? lang : "en"; var Lb = LBL[lang];
  if (VOCL!==lang){ vocab(lang); VOCL = lang; }
  var qt = toks(q); if (!qt.length) return [];
  if (!NAMES) buildNames();
  var found = findCountries(qt), usedIdx = {};
  found.forEach(function(f){ (f.used||[]).forEach(function(i){ usedIdx[i]=1; }); });
  var rest = qt.filter(function(_,i){ return !usedIdx[i]; });
  var niyet = {}, free = [];
  rest.forEach(function(w, i){ var hit = false; Object.keys(NIYETT).forEach(function(k){ if (best(w, NIYETT[k], i===rest.length-1)>=.72){ niyet[k]=1; hit=true; } }); if (!hit || !found.length) free.push(w); });
  var R = [];
  var any = Object.keys(niyet).length>0;
  found.forEach(function(f, ix){
    var c = f.e.c, n = cname(c, lang), base = f.s*100 - ix*30;
    // P0-1 (Selin): ülke satırına dile göre yönü belirsiz vize durumu yazılmaz; rozeti kabuk seçili pasaporta göre ekler (dPill).
    var alt = Lb.u;
    var hasU = c.f.indexOf("u")>-1 && /^[A-Z]{2}$/.test(c.i); if (!hasU) alt = alt.replace(Lb.u+" · ","").replace(Lb.u,"");
    var uh = hasU ? "#ulke-"+c.i.toLowerCase() : c.i==="TR" ? "#vize-giris" : c.t && lang==="tr" ? "#vize-turk-"+c.i.toLowerCase() : c.g ? "#vize-giris-"+c.i.toLowerCase() : c.t ? "#vize-turk-"+c.i.toLowerCase() : "#vize";
    R.push({tur:"ulke", iso:c.i.toLowerCase(), baslik:n, alt:alt, href:uh, skor:1000+base});
    var vz = niyet.vize ? 60 : 0, ot = function(k){ return niyet[k] ? 950 : (any ? 400 : 600); };
    if (c.i==="TR") R.push({tur:"vize", baslik:Lb.gi, alt:"", href:"#vize-giris", skor:800+base+vz});
    if (c.t) R.push({tur:"vize", baslik:fmt(Lb.vt, n), alt:[Lb.T[c.t], sure(c.ts, lang)].filter(Boolean).join(" · "), href:"#vize-turk-"+c.i.toLowerCase(), skor:800+base+vz+(lang==="tr"?20:0)});
    if (c.g) R.push({tur:"vize", baslik:fmt(Lb.vg, n), alt:[Lb.G[c.g], sure(c.gs, lang)].filter(Boolean).join(" · "), href:"#vize-giris-"+c.i.toLowerCase(), skor:800+base+vz+(lang!=="tr"?20:0)});
    if (c.f.indexOf("b")>-1) R.push({tur:"sayfa", baslik:fmt(Lb.b, n), alt:"", href:"#basvuru-"+c.i.toLowerCase(), skor:ot("b")+base+5});
    if (c.f.indexOf("k")>-1) R.push({tur:"sayfa", baslik:fmt(Lb.k, n), alt:"", href:"#konsolosluk", skor:ot("k")+base+3});
    if (c.f.indexOf("y")>-1 && c.i!=="TR") R.push({tur:"sayfa", baslik:fmt(Lb.y, n), alt:"", href:"#konsolosluk-turkiyede", skor:ot("k")+base+2});
    if (c.f.indexOf("v")>-1) R.push({tur:"sayfa", baslik:fmt(Lb.v, n), alt:"", href:"#tavsiye", skor:ot("v")+base+1});
  });
  var docs = docsFor(lang).concat(featDocs());
  if (free.length){
    docs.forEach(function(d){ var s = textScore(free, d); if (s>=.6) R.push(Object.assign({}, d, {skor:(d.tur==="ozellik"?320:300)+s*100 - (d.yakinda?60:0)})); });
  } else if (found.length){
    // Yalnızca ülke arandıysa: metninde o ülke geçen maddeler (ör. "Yunan adaları")
    var cw = []; found.slice(0,1).forEach(function(f){ f.e.names.forEach(function(nt){ if (nt.length===1) cw.push(nt[0]); }); cw = cw.concat(f.e.al.filter(function(a){ return a.length>=4; })); });
    docs.forEach(function(d){ var s = 0; for (var i=0;i<cw.length && s<1;i++){ if (d.tt.indexOf(cw[i])>-1) s = 1; else if (d.bt.indexOf(cw[i])>-1) s = Math.max(s,.7); } if (s) R.push(Object.assign({}, d, {skor:200+s*100-(d.yakinda?60:0)})); });
  }
  var seen = {}, out = [];
  R.sort(function(a,b){ return b.skor-a.skor; }).forEach(function(r){ var k = r.href+"|"+r.baslik; if (seen[k]) return; seen[k]=1; delete r.tt; delete r.bt; r.skor = Math.round(r.skor); out.push(r); });
  return out.slice(0, 12);
}
window.VTSearch = {search:search, norm:norm, version:"1"};
