"""Yoldayız: vize verisinden AYRI tutulan giriş kuralları (26.12.2026).
Vize verisi (veri/pasaport, veri/rotalar) kuralı yolun türüne bakmadan yazar; bazı e-vize ve seyahat izinleri yalnız uçakla girişte geçer ya da istenir.
Yeni bir ülke ağa eklenince o ülkenin e-vize ve izinleri karadan giriş için resmî kaynaktan okunup buraya yazılır. yol.py okur, sayfa.js vize() uygular.
d: bu vize durum kodlarında geçerli (o izin, e e-vize, c koşullu, x vize, z özel); pas: yalnız bu pasaportlar; on: ülkeye yalnız bunlardan girildiğinde;
b: başlığın yerine geçer (r renk, ok ya da w), yoksa metin vize kutusunun sonuna eklenir; e: d 'x' değilse eklenen metin; px: pasaporta özel ek."""
D = ('tr', 'en', 'de', 'fr', 'nl', 'es', 'it', 'ru', 'ar', 'zh', 'ja')
def m(*a):
    assert len(a) == 11 and all(a); return dict(zip(D, a))

KURAL = {
 # 26.12.2026: gov.uk/eta/when-not-need-eta
 'GB': dict(d='o', on=['IE'], k=[['gov.uk', 'https://www.gov.uk/eta/when-not-need-eta']], t=m(
  "İrlanda’da yaşıyor ve oradan geliyorsanız seyahat izni (ETA) gerekmez. 16 yaş ve üzeriyseniz İrlanda’da yaşadığınızı gösteren resmî belgenin aslını yanınıza alın.",
  "If you live in Ireland and are travelling from there, you do not need an ETA. If you are 16 or over, carry an original official document showing that you live in Ireland.",
  "Wenn Sie in Irland wohnen und von dort einreisen, brauchen Sie keine ETA. Ab 16 Jahren führen Sie ein amtliches Originaldokument mit, das Ihren Wohnsitz in Irland belegt.",
  "Si vous vivez en Irlande et arrivez de là, l’ETA n’est pas nécessaire. À partir de 16 ans, emportez l’original d’un document officiel prouvant que vous vivez en Irlande.",
  "Woont u in Ierland en reist u vandaar, dan hebt u geen ETA nodig. Bent u 16 of ouder, neem dan een origineel officieel document mee waaruit blijkt dat u in Ierland woont.",
  "Si vive en Irlanda y viaja desde allí, no necesita la ETA. A partir de los 16 años, lleve el original de un documento oficial que demuestre que vive en Irlanda.",
  "Se vivete in Irlanda e arrivate da lì, l’ETA non serve. Dai 16 anni portate l’originale di un documento ufficiale che dimostri che vivete in Irlanda.",
  "Если вы живёте в Ирландии и едете оттуда, ETA не нужна. С 16 лет возьмите с собой подлинник официального документа, подтверждающего, что вы живёте в Ирландии.",
  "إذا كنت تقيم في أيرلندا وتسافر منها فلا تحتاج إلى تصريح ETA. من عمر 16 عامًا احمل أصل وثيقة رسمية تثبت إقامتك في أيرلندا.",
  "如果您住在爱尔兰并从爱尔兰入境，则无需 ETA。年满 16 岁者须携带证明您住在爱尔兰的官方文件原件。",
  "アイルランドに住んでいて、そこから入国する場合、ETAは不要です。16歳以上の方は、アイルランド在住を示す公的書類の原本を携帯してください。")),
 # 26.12.2026: mfa.gov.tr "Visa information for foreigners", Egypt
 'TR': dict(d='z', pas=['EG'], k=[['mfa.gov.tr', 'https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa']], t=m(
  "15–45 yaş arasındaysanız e-vize için iki şart birlikte aranır: geçerli bir Schengen, ABD, Birleşik Krallık ya da İrlanda vizeniz veya oturum izniniz olmalı ve Türkiye’ye Turkish Airlines, AJet, Pegasus, Egypt Air ya da Air Cairo ile gitmelisiniz. Karadan gelirseniz e-vizeyi kullanamazsınız; vizeyi yola çıkmadan Türk temsilciliğinden alın. 15 yaş altı ve 45 yaş üstü e-vizeyi ek koşulsuz alabilir.",
  "If you are between 15 and 45, the e-visa has two conditions that must both be met: you hold a valid Schengen, US, UK or Irish visa or residence permit, and you travel to Türkiye with Turkish Airlines, AJet, Pegasus, Egypt Air or Air Cairo. If you come by land you cannot use the e-visa; get your visa from a Turkish mission before you leave. Under 15s and over 45s can get the e-visa without extra conditions.",
  "Zwischen 15 und 45 Jahren gelten für das E-Visum zwei Bedingungen, die beide erfüllt sein müssen: ein gültiges Visum oder ein Aufenthaltstitel für den Schengen-Raum, die USA, das Vereinigte Königreich oder Irland, und die Anreise in die Türkei mit Turkish Airlines, AJet, Pegasus, Egypt Air oder Air Cairo. Auf dem Landweg können Sie das E-Visum nicht nutzen; holen Sie das Visum vorher bei einer türkischen Auslandsvertretung. Unter 15 und über 45 gibt es das E-Visum ohne Zusatzbedingungen.",
  "Entre 15 et 45 ans, le visa électronique exige deux conditions à la fois : un visa ou un titre de séjour valide Schengen, américain, britannique ou irlandais, et un voyage vers la Türkiye avec Turkish Airlines, AJet, Pegasus, Egypt Air ou Air Cairo. Par la route, le visa électronique n’est pas utilisable : demandez un visa à une représentation turque avant de partir. Avant 15 ans et après 45 ans, il s’obtient sans condition supplémentaire.",
  "Bent u tussen 15 en 45, dan gelden voor het e-visum twee voorwaarden tegelijk: een geldig visum of verblijfsvergunning van Schengen, de VS, het VK of Ierland, en u reist naar Türkiye met Turkish Airlines, AJet, Pegasus, Egypt Air of Air Cairo. Over land kunt u het e-visum niet gebruiken; haal vóór vertrek een visum bij een Turkse vertegenwoordiging. Onder de 15 en boven de 45 kan het e-visum zonder extra voorwaarden.",
  "Si tiene entre 15 y 45 años, el visado electrónico exige dos condiciones a la vez: un visado o permiso de residencia en vigor de Schengen, Estados Unidos, Reino Unido o Irlanda, y viajar a Türkiye con Turkish Airlines, AJet, Pegasus, Egypt Air o Air Cairo. Si llega por tierra no puede usar el visado electrónico; pida el visado en una representación turca antes de salir. Los menores de 15 y los mayores de 45 pueden obtenerlo sin condiciones adicionales.",
  "Tra i 15 e i 45 anni per il visto elettronico servono due condizioni insieme: un visto o permesso di soggiorno valido Schengen, USA, Regno Unito o Irlanda, e il viaggio in Türkiye con Turkish Airlines, AJet, Pegasus, Egypt Air o Air Cairo. Arrivando via terra non potete usare il visto elettronico; chiedete il visto a una rappresentanza turca prima di partire. Sotto i 15 e sopra i 45 anni si ottiene senza altre condizioni.",
  "В возрасте от 15 до 45 лет для электронной визы нужно выполнить сразу два условия: иметь действующую визу или вид на жительство Шенгена, США, Великобритании или Ирландии и лететь в Турцию рейсами Turkish Airlines, AJet, Pegasus, Egypt Air или Air Cairo. Если вы едете по суше, электронной визой воспользоваться нельзя: получите визу в турецком представительстве до отъезда. До 15 и после 45 лет электронная виза выдаётся без дополнительных условий.",
  "إذا كان عمرك بين 15 و45 عامًا فيجب توفر شرطين معًا للتأشيرة الإلكترونية: تأشيرة أو إقامة سارية من دول شنغن أو الولايات المتحدة أو المملكة المتحدة أو أيرلندا، والسفر إلى تركيا على Turkish Airlines أو AJet أو Pegasus أو Egypt Air أو Air Cairo. إذا كنت قادمًا برًّا فلا يمكنك استخدام التأشيرة الإلكترونية؛ احصل على التأشيرة من ممثلية تركية قبل السفر. من هم دون 15 وفوق 45 يحصلون عليها دون شروط إضافية.",
  "15 至 45 岁者申请电子签证须同时满足两个条件：持有效的申根、美国、英国或爱尔兰签证或居留许可，并且乘坐 Turkish Airlines、AJet、Pegasus、Egypt Air 或 Air Cairo 前往土耳其。走陆路无法使用电子签证，请出发前向土耳其使领馆申请签证。15 岁以下和 45 岁以上无需附加条件即可办理电子签证。",
  "15～45歳の方が電子ビザを使うには、次の2つの条件を両方満たす必要があります。有効なシェンゲン、米国、英国またはアイルランドのビザか滞在許可を持っていること、そして Turkish Airlines、AJet、Pegasus、Egypt Air、Air Cairo でトルコに渡航することです。陸路では電子ビザは使えないため、出発前にトルコの在外公館でビザを取得してください。15歳未満と45歳超の方は追加条件なしで電子ビザを取得できます。")),
}

def kg(l):
    """l dilinde V.kg."""
    return {c: {a: ([list(x) for x in v] if a == 'k' else {p: x[l] for p, x in v.items()} if a == 'px' else v[l] if a in ('b', 't', 'e') else v) for a, v in q.items()} for c, q in KURAL.items()}
