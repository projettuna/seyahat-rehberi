// "Türkiye'ye özel içerik" işaretleri: capraz-test.js (T1/T2) ve denetim-test.js aynı listeyi kullanır; yeni işaret yalnız buraya eklenir.
// Ülke adı olarak "Türkiye/Turkey" serbesttir; renk adı turkuaz/turchese (24.12.2026 gece turu yanlış alarmı) Türkiye işareti değildir; KKTC, Türkmenistan, Turks ve Caicos ülke adıdır; Turkistan/Turkistán Kazakistan'da bir şehirdir.
// 22.12.2026: önceki liste yalnız "Türk…/HGS/Kapıkule/sıla yolu" arıyordu; "T.C. Dışişleri", MGM, İpsala, TÜRSAB, Yeşil kart, "Türkiye'den başvuru"
// geçen eski sayfalar bu yüzden temiz sayılmıştı (denetim 22.12, P0-2).
const TR_VATANDAS=/([Tt]ürk(?!iye|istan|is(?!ch)|ei(?![\p{L}])|m[eé]n)[\p{L}]*(?:\s+[\p{L}]+){0,2}|Turk(?!ey|iye|ije|[ei]st[aá]n|m[eé]+n|uaz|s (?:and|&) Caicos)[\p{L}]*(?:\s+[\p{L}]+){0,2}|(?<![\p{L}])[Tt]urc(?!hia|hes|om[aá]n)[\p{L}]*|[Тт]ур(?:ец|ок|к[аио])[\p{L}]*|土耳其(?:公民|护照|人)|トルコ(?:国民|国籍|人)|(?<![\p{L}])HGS(?![\p{L}])|Kapıkule|[Ss]ıla yolu|gurbetçi)/u;
const TR_KURUM=/(T\.C\. ?[\p{L}]+|konsolosluk\.gov\.tr|(?<![\p{L}])MGM(?![\p{L}])|MeteoUyarı|TÜRSAB|(?<![\p{L}])(?:İpsala|Ipsala|Pazarkule|Hamzabeyli|Dereköy)(?![\p{L}])|[Yy]eşil (?:kart fiyat|pasaport)|idata\.com\.tr)/u;
// "Türkiye'den başvuru" 11 dilde (evrak sihirbazının başlığı ve düğmesi)
const TR_BASVURU=/(Türkiye['’]den (?:vize )?başvur|appl(?:y|ying|ication)[^.\n]{0,20} from T[uü]rk|aus der Türkei|depuis la T[uü]r[qk]|desde T[uü]rq?[uk]|dalla T[uü]r[ck]|vanuit T[uü]rk|из Турции|من تركيا|トルコから|从土耳其|在土耳其(?:申请|递))/u;
const TR_MUAF=/Kuzey Kıbrıs Türk|Turkish Republic of Northern|Türkische Republik Nordzypern|Turks-? (?:and|ve|und|en|e) Caicos|Islas Turcas y Caicos|Turkmenistan|Türkmenistan|Azerbaycan Türkçesi/;
// /pasaport/ listesinin kaynak satırı bütün hedef ülkelerin bakanlıklarını sayar; Türkiye'ye giriş kuralının kaynağı (T.C. Dışişleri) orada doğrudur.
const kaynakSatiri=(s,yol)=>/^\/..\/pasaport\/$/.test(yol||'')&&s.split(' · ').length>5;
const bul=(s,yol)=>TR_MUAF.test(s)?null:s.match(TR_VATANDAS)||(kaynakSatiri(s,yol)?null:s.match(TR_KURUM))||s.match(TR_BASVURU);
module.exports={bul,TR_BASVURU,TR_MUAF};
