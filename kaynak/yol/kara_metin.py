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
  "İrlanda’da yaşıyor ve oradan geliyorsanız seyahat izni (ETA) gerekmez. 16 yaşından büyükseniz İrlanda’da yaşadığınızı gösteren resmî belgenin aslını yanınıza alın.",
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
  "15–45 yaş arasındaysanız e-vize ancak Turkish Airlines, AJet, Pegasus, Egypt Air ya da Air Cairo ile gelirseniz kullanılabilir. Karadan gelecekseniz vizeyi yola çıkmadan Türk temsilciliğinden alın.",
  "If you are between 15 and 45, the e-visa can only be used if you travel with Turkish Airlines, AJet, Pegasus, Egypt Air or Air Cairo. If you are coming by land, get your visa from a Turkish mission before you leave.",
  "Zwischen 15 und 45 Jahren gilt das E-Visum nur bei Anreise mit Turkish Airlines, AJet, Pegasus, Egypt Air oder Air Cairo. Wenn Sie auf dem Landweg kommen, holen Sie das Visum vorher bei einer türkischen Auslandsvertretung.",
  "Entre 15 et 45 ans, le visa électronique n’est utilisable que si vous voyagez avec Turkish Airlines, AJet, Pegasus, Egypt Air ou Air Cairo. Par la route, demandez le visa à une représentation turque avant de partir.",
  "Bent u tussen 15 en 45, dan is het e-visum alleen bruikbaar als u reist met Turkish Airlines, AJet, Pegasus, Egypt Air of Air Cairo. Komt u over land, haal het visum dan vooraf bij een Turkse vertegenwoordiging.",
  "Si tiene entre 15 y 45 años, el visado electrónico solo sirve si viaja con Turkish Airlines, AJet, Pegasus, Egypt Air o Air Cairo. Si llega por tierra, pida el visado en una representación turca antes de salir.",
  "Tra i 15 e i 45 anni il visto elettronico si può usare solo viaggiando con Turkish Airlines, AJet, Pegasus, Egypt Air o Air Cairo. Se arrivate via terra, chiedete il visto a una rappresentanza turca prima di partire.",
  "В возрасте от 15 до 45 лет электронная виза действует только при поездке рейсами Turkish Airlines, AJet, Pegasus, Egypt Air или Air Cairo. Если вы едете по суше, получите визу в турецком представительстве до отъезда.",
  "إذا كان عمرك بين 15 و45 عامًا فلا تُستخدم التأشيرة الإلكترونية إلا عند السفر على Turkish Airlines أو AJet أو Pegasus أو Egypt Air أو Air Cairo. إذا كنت قادمًا برًّا فاحصل على التأشيرة من ممثلية تركية قبل السفر.",
  "15 至 45 岁者，只有乘坐 Turkish Airlines、AJet、Pegasus、Egypt Air 或 Air Cairo 的航班入境才能使用电子签证。走陆路请出发前向土耳其使领馆申请签证。",
  "15～45歳の方の電子ビザは、Turkish Airlines、AJet、Pegasus、Egypt Air、Air Cairo を利用する場合にのみ使えます。陸路で入国する場合は、出発前にトルコの在外公館でビザを取得してください。")),
}

def kg(l):
    """l dilinde V.kg."""
    return {c: {a: ([list(x) for x in v] if a == 'k' else {p: x[l] for p, x in v.items()} if a == 'px' else v[l] if a in ('b', 't', 'e') else v) for a, v in q.items()} for c, q in KURAL.items()}
