#!/usr/bin/env python3
"""Ortak kutuları için ülkeye ve şehre özel derin bağlantılar.
Kullanım: python3 kaynak/rehber/derin-baglanti.py app/vt.XXXX.js|ortaklar.json|ulkeler-ozet.json ...
Doğrulama: 15.12.2026 (Avrupa) ve 22.12.2026 (dünya). DiscoverCars ve Tiqets adresleri ortakların kendi sitesinde 200 döndü,
Tiqets kimlikleri tiqets.com site haritasından, Fever ülkeleri feverup.com ana sayfasından, Omio ülkeleri omio.com kıta sayfalarından.
derin: {u: ülke şablonu, s: {ISO: parça}, l: ortağın desteklediği diller, c: {u: şehir şablonu, s: {şehir: parça}}}
Şablonda {s} parça, {i} küçük harf ISO, {l} dil (listede yoksa en), {n} şehir adı."""
import json, sys
from urllib.parse import quote_plus

# Ortak aramalarında kullanılan İngilizce ülke adları. KP, SY, IR, CU, RU, BY, UA bilerek yok (ortak gösterilmez ya da genel bağlantı kalır).
EN = dict(x.split("=") for x in """AD=Andorra;AL=Albania;AT=Austria;BA=Bosnia and Herzegovina;BE=Belgium;BG=Bulgaria;CH=Switzerland;CY=Cyprus;CZ=Czech Republic;DE=Germany;DK=Denmark;EE=Estonia;ES=Spain;FI=Finland;FR=France;GB=United Kingdom;GR=Greece;HR=Croatia;HU=Hungary;IE=Ireland;IS=Iceland;IT=Italy;LI=Liechtenstein;LT=Lithuania;LU=Luxembourg;LV=Latvia;MC=Monaco;MD=Moldova;ME=Montenegro;MK=North Macedonia;MT=Malta;NL=Netherlands;NO=Norway;PL=Poland;PT=Portugal;RO=Romania;RS=Serbia;SE=Sweden;SI=Slovenia;SK=Slovakia;SM=San Marino;XK=Kosovo;TR=Turkey;VA=Vatican City
AE=United Arab Emirates;AM=Armenia;AZ=Azerbaijan;BH=Bahrain;BD=Bangladesh;BN=Brunei;BT=Bhutan;CN=China;GE=Georgia;HK=Hong Kong;ID=Indonesia;IL=Israel;IN=India;IQ=Iraq;JO=Jordan;JP=Japan;KG=Kyrgyzstan;KH=Cambodia;KR=South Korea;KW=Kuwait;KZ=Kazakhstan;LA=Laos;LB=Lebanon;LK=Sri Lanka;MN=Mongolia;MO=Macau;MV=Maldives;MY=Malaysia;NP=Nepal;OM=Oman;PH=Philippines;PK=Pakistan;QA=Qatar;SA=Saudi Arabia;SG=Singapore;TH=Thailand;TJ=Tajikistan;TL=East Timor;TM=Turkmenistan;TW=Taiwan;UZ=Uzbekistan;VN=Vietnam
AG=Antigua and Barbuda;AR=Argentina;BB=Barbados;BO=Bolivia;BR=Brazil;BS=Bahamas;BZ=Belize;CA=Canada;CL=Chile;CO=Colombia;CR=Costa Rica;CW=Curacao;DM=Dominica;DO=Dominican Republic;EC=Ecuador;GD=Grenada;GT=Guatemala;GY=Guyana;HN=Honduras;JM=Jamaica;KN=Saint Kitts and Nevis;LC=Saint Lucia;MX=Mexico;NI=Nicaragua;PA=Panama;PE=Peru;PY=Paraguay;SR=Suriname;SV=El Salvador;TT=Trinidad and Tobago;US=United States;UY=Uruguay;VC=Saint Vincent and the Grenadines
AO=Angola;BJ=Benin;BW=Botswana;CI=Ivory Coast;CM=Cameroon;CV=Cape Verde;DZ=Algeria;EG=Egypt;ET=Ethiopia;GA=Gabon;GH=Ghana;GM=Gambia;KE=Kenya;KM=Comoros;LS=Lesotho;MA=Morocco;MG=Madagascar;MU=Mauritius;MW=Malawi;MZ=Mozambique;NA=Namibia;NG=Nigeria;RW=Rwanda;SC=Seychelles;SL=Sierra Leone;SN=Senegal;ST=Sao Tome and Principe;SZ=Eswatini;TG=Togo;TN=Tunisia;TZ=Tanzania;UG=Uganda;ZA=South Africa;ZM=Zambia;ZW=Zimbabwe
AU=Australia;CK=Cook Islands;FJ=Fiji;FM=Micronesia;KI=Kiribati;MH=Marshall Islands;NZ=New Zealand;PG=Papua New Guinea;PW=Palau;SB=Solomon Islands;TO=Tonga;TV=Tuvalu;VU=Vanuatu;WS=Samoa""".replace("\n", ";").split(";"))
kisa = lambda k: EN[k].lower().replace(" ", "-")

# DiscoverCars: discovercars.com/<ülke> 200 dönenler. ABD'de yalnız eyalet sayfası var → genel bağlantı kalır.
DC = {k: kisa(k) for k in """AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LT LU LV MC MD ME MT NL NO PL PT RO RS SE SI SK XK TR
GE AZ AE QA SA JO TH JP KR SG MY ID CN IN MX BR AR CL CO PE DO EG MA TN ZA AU NZ CA AM IL OM BH KW LB LK PH TW KZ UZ CR PA EC UY JM BB KE TZ NA BW MU SC FJ
RW LA CW DZ ZM UG GT ZW NG GH MZ NI SN PK SV BO VU MG TT PY NP MN HN""".split()}
DC.update(MK="macedonia", VN="viet-nam")

# Omio: ülke sayfası olanlar (listede olmayan ülkede genel bağlantı); YER_OMIO dışındaki ülkede kutu hiç çıkmaz.
OM = {k: "trains/" + kisa(k) for k in "DE AT CH FR IT ES NL BE LU GB DK SE NO FI PL CZ HU RO US CA TH CN AU".split()}
OM.update(HR="buses/croatia", JP="trains/japan-kw42h", KH="trains/cambodia-kc1es", MY="trains/malaysia-qu8k0", GE="buses/georgia-5qn8h", AM="buses/armenia-z2542",
          VN="buses/vietnam-eswkq", SG="buses/singapore-r3jrt", IN="buses/india", ID="buses/indonesia-dxrp0", BR="buses/brazil-w3ne7", CL="buses/chile-w47us", CO="buses/colombia", PE="buses/peru")
OM = {k: v.replace("/", "%2F") for k, v in OM.items()}
OMIO_YENI = "TH CN AU JP KH MY GE AM VN SG IN ID BR CL CO PE".split()

# Fever: etkinlik satılan ülkeler (feverup.com "Explore by country") ve en çok aranan şehirleri.
FE = {k: kisa(k) for k in """US CA BR MX AR CO CL PE DO DE ES FR GB IT NL BE CH AT PT IE SE DK PL FI HU NO GR RO BG LT LU HR MT CZ LV SI MC SK EE AU NZ SG JP KR AE HK IL SA QA ID TH ZA MA""".split()}
FE["TR"] = "turkiye"
FEC = {k: k for k in "madrid london new-york sao-paulo paris mexico-city barcelona los-angeles fortaleza montreal san-diego tokyo".split()}
FEC["new-york-city"] = "new-york"

# Tiqets: ülke (z) ve şehir (c) kimlikleri; site adres içindeki adı kendisi düzeltiyor, ortak kodu korunuyor.
TZ = dict(x.split(":") for x in """AG:50003 AR:50009 AW:50013 AU:50012 AT:50011 BS:50031 BE:50019 BR:50030 KH:50116 CA:50037 CN:50047 CO:50048 CR:50049 HR:50097 CZ:50055 DK:50058 DO:50060 EG:50064 EE:50063 FI:50069 FR:50074 DE:50056 GR:50088 HK:50094 HU:50099 IS:50108 IN:50104 ID:50100 IE:50101 IT:50109 JP:50113 JO:50112 KE:50114 LV:50135 LT:50133 LU:50134 MY:50158 MT:50153 MX:50157 MC:50138 MA:50137 NZ:50171 NO:50167 PA:50173 PE:50174 PH:50177 PL:50179 PT:50184 QA:50187 RO:50189 RS:50190 SG:50199 SK:50203 SI:50201 ZA:50247 KR:50121 ES:50067 SE:50198 CH:50042 TW:50228 TZ:50229 TH:50218 NL:50166 TR:50225 AE:50001 GB:50076 US:50233 VN:50241""".split())
TC = {k: int(v) for k, v in (x.split("|") for x in """abu-dhabi|60013 adelaide|60389 albufeira|76558 alice-springs|265132 amsterdam|75061 athens|99239 atlanta|79980 auckland|75167 austin|80575 bali|267738 bandung|68560 bangkok|78586 barcelona|66342 belfast|67614 berlin|65144 birmingham|67597 bologna|71986 bordeaux|67101 boston|80874 brighton|67570 brisbane|91 bruges|60844 brussels|60843 bucharest|76753 budapest|68199 buenos-aires|60189 busan|73075 cairns|60466 cairo|65792 calgary|62338 cancun|24 cape-town|82923 cappadocia|184 capri|105984 chiang-mai|78479 chicago|80816 christchurch|75166 colmar|67027 cologne|64765 copenhagen|113 cordoba|27 costa-adeje|261599 cusco|75323 dallas|80608 darwin|60383 denver|82031 doha|76635 dresden|65042 dubai|60005 dublin|68616 dusseldorf|65037 edinburgh|21 fira|187711 santorini|187711 florence|71854 fort-lauderdale|79817 frankfurt|64980 fuerteventura|274615 fukuoka|72613 funchal|76533 galway|42 genoa|71831 george-town|74412 penang|74412 giza|274 glasgow|5 gold-coast|60442 granada|66003 grindelwald|138034 hamburg|64886 hanoi|82689 ha-noi|82689 helsinki|66544 hobart|60437 ho-chi-minh-city|272460 hong-kong|34 honolulu|82342 houston|80638 hurghada|44 innsbruck|60358 interlaken|88270 inverness|29 istanbul|79079 kaohsiung|79190 key-west|79844 krabi|78465 krakow|46 kuala-lumpur|74416 kyoto|72420 langkawi|772 lanzarote|1217 las-palmas-de-gran-canaria|65973 las-vegas|82073 leipzig|64715 lisbon|76528 liverpool|67463 london|67458 los-angeles|81810 luxor|65786 lyon|66838 madrid|66254 malaga|32 manchester|67441 manila|75553 marrakesh|73471 marrakech|73471 marseille|66825 melaka|74395 melbourne|60426 mexico-city|74040 miami|79868 miami-beach|79869 milan|71749 milford-sound|2100 montreal|25 munich|31 naples|71720 nashville|82353 new-orleans|80162 new-york|260932 new-york-city|260932 niagara-falls|62419 nice|66770 orlando|79889 osaka|28 oslo|75084 ottawa|62431 oxford|67381 palermo|71428 mallorca|65915 paris|66746 pattaya|48 perth|60372 philadelphia|80492 phuket|78451 pisa|260935 playa-del-carmen|73927 pompei|71657 port-douglas|131733 porto|76573 potsdam|64529 prague|64162 quebec|62516 quebec-city|62516 queenstown|111798 reykjavik|22 rhodes|264570 rio-de-janeiro|61535 rome|71631 rotorua|75177 rotterdam|74895 rovaniemi|66502 salzburg|60346 san-antonio|248671 san-diego|81920 san-francisco|1772 tenerife|65876 savannah|80026 seattle|82304 seoul|73067 seville|65870 sharjah|60007 siem-reap|72961 siena|71558 singapore|78125 sintra|76496 sirmione|104764 stockholm|1638 sydney|60400 taichung|79183 tainan|79182 taipei|268268 tallinn|65702 tampa|79946 the-hague|74889 tokyo|72181 toledo|170113 toronto|62492 toulouse|66619 turin|71534 ubud|68270 utrecht|74866 valencia|65847 valletta|73787 vancouver|62496 venice|71510 verona|71506 victoria|62501 vienna|60335 warsaw|485 washington-dc|79751 york|67204 zurich|20""".split())}

GYG = {k: quote_plus(v) for k, v in EN.items()}
DERIN = {
    "discovercars": {"u": "https://www.discovercars.com/{s}?a_aid=verotrip", "s": DC},
    "omio": {"u": "https://omio.sjv.io/WOMrnZ?u=https%3A%2F%2Fwww.omio.com%2F{s}", "s": OM},
    "getyourguide": {"u": "https://www.getyourguide.com/s/?q={s}&partner_id=JYHSFHC&utm_medium=online_publisher&cmp={i}", "s": GYG},
    "viator": {"u": "https://www.viator.com/searchResults/all?text={s}+tours&pid=P00334896&mcid=42383&medium=link&campaign={i}-ulke", "s": GYG},
    "fever": {"u": "https://fever.pxf.io/2R4yWQ?u=https%3A%2F%2Ffeverup.com%2Fen%2Fcountry%2F{s}", "s": FE,
              "c": {"u": "https://fever.pxf.io/2R4yWQ?u=https%3A%2F%2Ffeverup.com%2Fen%2F{s}", "s": FEC}},
    "tiqets": {"u": "https://www.tiqets.com/{l}/{i}-attractions-z{s}/?partner=verotrip_tuna_cokun-192316", "s": TZ, "l": ["en", "de", "es", "fr", "it", "nl", "ru", "ja", "zh"],
               "c": {"u": "https://www.tiqets.com/{l}/{n}-attractions-c{s}/?partner=verotrip_tuna_cokun-192316", "s": TC}},
}

def uygula(L):
    for o in L:
        if o["id"] in DERIN: o["derin"] = DERIN[o["id"]]
        # Yalnız satış yaptıkları ülkelerde göster (boş sayfaya göndermeyelim).
        if o["id"] in ("fever", "tiqets"): o["yer"] = dict(o.get("yer") or {}, ulke=sorted(DERIN[o["id"]]["s"]))
        if o["id"] == "omio": o["yer"]["ulke"] += [k for k in OMIO_YENI if k not in o["yer"]["ulke"]]

if __name__ == "__main__":
    for p in sys.argv[1:]:
        s = open(p, encoding="utf-8").read()
        if p.endswith(".js"):
            i = s.find("const ULKE = ") + 13; j = s.find(";\n", i)
            d = json.loads(s[i:j]); uygula(d["ort"]); s = s[:i] + json.dumps(d, ensure_ascii=False) + s[j:]
        else:
            d = json.loads(s); uygula(d.get("ortaklar") or d["ort"]); s = json.dumps(d, ensure_ascii=False, indent=2 if "ortaklar" in d else None) + "\n"
        open(p, "w", encoding="utf-8").write(s)
        print("ok", p)
