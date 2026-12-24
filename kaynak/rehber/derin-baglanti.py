#!/usr/bin/env python3
"""Ortak kutuları için ülkeye ve şehre özel derin bağlantılar.
Kullanım: python3 kaynak/rehber/derin-baglanti.py app/vt.XXXX.js|ortaklar.json|ulkeler-ozet.json ...
Doğrulama: 15.12.2026 (Avrupa) ve 22.12.2026 (dünya). DiscoverCars ve Tiqets adresleri ortakların kendi sitesinde 200 döndü,
Tiqets kimlikleri tiqets.com site haritasından, Fever ülkeleri feverup.com ana sayfasından, Omio ülkeleri omio.com kıta sayfalarından.
derin: {u: ülke şablonu, s: {ISO: parça}, l: ortağın desteklediği diller, c: {u: şehir şablonu, s: {şehir: parça}, o: {şehir: tek geçerli ISO}}}
Şablonda {s} parça, {i} küçük harf ISO, {l} dil (listede yoksa en; ly dilinde ek hiç yazılmaz, en: yalnız İngilizcede farklı parça), {n} şehir adı."""
import json, sys
from urllib.parse import quote_plus

# Ortak aramalarında kullanılan İngilizce ülke adları. KP, SY, IR, CU, RU, BY, UA bilerek yok (ortak gösterilmez ya da genel bağlantı kalır).
EN = dict(x.split("=") for x in """AD=Andorra;AL=Albania;AT=Austria;BA=Bosnia and Herzegovina;BE=Belgium;BG=Bulgaria;CH=Switzerland;CY=Cyprus;CZ=Czech Republic;DE=Germany;DK=Denmark;EE=Estonia;ES=Spain;FI=Finland;FR=France;GB=United Kingdom;GR=Greece;HR=Croatia;HU=Hungary;IE=Ireland;IS=Iceland;IT=Italy;LI=Liechtenstein;LT=Lithuania;LU=Luxembourg;LV=Latvia;MC=Monaco;MD=Moldova;ME=Montenegro;MK=North Macedonia;MT=Malta;NL=Netherlands;NO=Norway;PL=Poland;PT=Portugal;RO=Romania;RS=Serbia;SE=Sweden;SI=Slovenia;SK=Slovakia;SM=San Marino;XK=Kosovo;TR=Turkey;VA=Vatican City
AE=United Arab Emirates;AM=Armenia;AZ=Azerbaijan;BH=Bahrain;BD=Bangladesh;BN=Brunei;BT=Bhutan;CN=China;GE=Georgia;HK=Hong Kong;ID=Indonesia;IL=Israel;IN=India;IQ=Iraq;JO=Jordan;JP=Japan;KG=Kyrgyzstan;KH=Cambodia;KR=South Korea;KW=Kuwait;KZ=Kazakhstan;LA=Laos;LB=Lebanon;LK=Sri Lanka;MN=Mongolia;MO=Macau;MV=Maldives;MY=Malaysia;NP=Nepal;OM=Oman;PH=Philippines;PK=Pakistan;QA=Qatar;SA=Saudi Arabia;SG=Singapore;TH=Thailand;TJ=Tajikistan;TL=East Timor;TM=Turkmenistan;TW=Taiwan;UZ=Uzbekistan;VN=Vietnam
AG=Antigua and Barbuda;AR=Argentina;BB=Barbados;BO=Bolivia;BR=Brazil;BS=Bahamas;BZ=Belize;CA=Canada;CL=Chile;CO=Colombia;CR=Costa Rica;CW=Curacao;DM=Dominica;DO=Dominican Republic;EC=Ecuador;GD=Grenada;GT=Guatemala;GY=Guyana;HN=Honduras;JM=Jamaica;KN=Saint Kitts and Nevis;LC=Saint Lucia;MX=Mexico;NI=Nicaragua;PA=Panama;PE=Peru;PY=Paraguay;SR=Suriname;SV=El Salvador;TT=Trinidad and Tobago;US=United States;UY=Uruguay;VC=Saint Vincent and the Grenadines
AO=Angola;BJ=Benin;BW=Botswana;CI=Ivory Coast;CM=Cameroon;CV=Cape Verde;DZ=Algeria;EG=Egypt;ET=Ethiopia;GA=Gabon;GH=Ghana;GM=Gambia;KE=Kenya;KM=Comoros;LS=Lesotho;MA=Morocco;MG=Madagascar;MU=Mauritius;MW=Malawi;MZ=Mozambique;NA=Namibia;NG=Nigeria;RW=Rwanda;SC=Seychelles;SL=Sierra Leone;SN=Senegal;ST=Sao Tome and Principe;SZ=Eswatini;TG=Togo;TN=Tunisia;TZ=Tanzania;UG=Uganda;ZA=South Africa;ZM=Zambia;ZW=Zimbabwe
AU=Australia;CK=Cook Islands;FJ=Fiji;FM=Micronesia;KI=Kiribati;MH=Marshall Islands;NZ=New Zealand;PG=Papua New Guinea;PW=Palau;SB=Solomon Islands;TO=Tonga;TV=Tuvalu;VU=Vanuatu;WS=Samoa""".replace("\n", ";").split(";"))
kisa = lambda k: EN[k].lower().replace(" ", "-")

# DiscoverCars: discovercars.com/<ülke> 200 dönenler. 
DC = {k: kisa(k) for k in """AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LT LU LV MC MD ME MT NL NO PL PT RO RS SE SI SK XK TR
GE AZ AE QA SA JO TH JP KR SG MY ID CN IN MX BR AR CL CO PE DO EG MA TN ZA AU NZ CA AM IL OM BH KW LB LK PH TW KZ UZ CR PA EC UY JM BB KE TZ NA BW MU SC FJ
RW LA CW DZ ZM UG GT ZW NG GH MZ NI SN PK SV BO VU MG TT PY NP MN HN BT SR GY GA AG MW TG KM GD AO CI LS CM GM""".split()}
DC.update(MK="macedonia", VN="viet-nam", SZ="swaziland", DJ="djibouti", MR="mauritania")
DC_GENEL = ["US"]  # 22.12.2026: ülke sayfası yok ama araç var → ana sayfa; sayfası olmayan öteki ülkelerde (Maldivler, San Marino…) kutu çıkmaz.

# Omio: ülke sayfası olanlar ; listede olmayan ülkede kutu çıkmaz.
OM = {k: "trains/" + kisa(k) for k in "DE AT CH FR IT ES NL BE LU GB DK SE NO FI PL CZ HU RO US CA TH CN AU".split()}
OM.update(HR="buses/croatia", JP="trains/japan-kw42h", KH="trains/cambodia-kc1es", MY="trains/malaysia-qu8k0", GE="buses/georgia-5qn8h", AM="buses/armenia-z2542",
          VN="buses/vietnam-eswkq", SG="buses/singapore-r3jrt", IN="buses/india", ID="buses/indonesia-dxrp0", BR="buses/brazil-w3ne7", CL="buses/chile-w47us", CO="buses/colombia", PE="buses/peru")
# 22.12.2026: ülke sayfası kalkmış (410) olanlarda başkent ya da feribot sayfası (200 döndü). Karadağ'da sayfa yok → kutu çıkmaz.
OM.update(PT="trains/lisbon", GR="ferries/greece", IE="trains/dublin", SK="trains/bratislava", SI="trains/ljubljana", LT="trains/vilnius", LV="buses/riga", EE="buses/tallinn", RS="buses/belgrade", BA="buses/sarajevo", BG="buses/sofia")
OM = {k: v.replace("/", "%2F") for k, v in OM.items()}

# Omio şehir sayfaları (trains/ ya da buses/, 22.12.2026'da 200 dönenler).
OMC = dict(x.split("=") for x in """amsterdam=trains/amsterdam andorra-la-vella=buses/andorra-la-vella barcelona=trains/barcelona belgrade=buses/belgrade berlin=trains/berlin bled=trains/bled bratislava=trains/bratislava brussels=trains/brussels bucharest=buses/bucharest budapest=trains/budapest copenhagen=trains/copenhagen dublin=trains/dublin edinburgh=trains/edinburgh florence=trains/florence helsinki=trains/helsinki lisbon=trains/lisbon ljubljana=trains/ljubljana london=trains/london madrid=trains/madrid munich=trains/munich naples=trains/naples nice=trains/nice oslo=trains/oslo paris=trains/paris prague=trains/prague riga=buses/riga rome=trains/rome sarajevo=buses/sarajevo sofia=buses/sofia stockholm=trains/stockholm tallinn=buses/tallinn thessaloniki=buses/thessaloniki venice=trains/venice vienna=trains/vienna vilnius=buses/vilnius warsaw=trains/warsaw zagreb=trains/zagreb zurich=trains/zurich luxembourg-city=trains/luxembourg""".split())
OMC = {k: v.replace("/", "%2F") for k, v in OMC.items()}
# Feribot sayfasına giden ülkelerde düğme metni de feribot der.
OMF = dict(tr="Feribot seferlerini karşılaştırın", en="Compare ferry journeys", de="Fährverbindungen vergleichen", fr="Comparer les traversées en ferry", nl="Vergelijk veerboten", es="Compare trayectos en ferry",
           it="Confrontate i traghetti", ru="Сравните паромные рейсы", ar="قارن رحلات العبّارات", zh="比较渡轮班次", ja="フェリーの便を比較")

# Fever: etkinlik satılan ülkeler (feverup.com "Explore by country") ve en çok aranan şehirleri.
FE = {k: kisa(k) for k in """US CA BR MX AR CO CL PE DO DE ES FR GB IT NL BE CH AT PT IE SE DK PL FI HU NO GR RO BG LT LU HR MT CZ LV SI MC SK EE AU NZ SG JP KR AE HK IL SA QA ID TH ZA MA""".split()}
FE["TR"] = "turkiye"
FEC = {k: k for k in "madrid london new-york sao-paulo paris mexico-city barcelona los-angeles fortaleza montreal san-diego tokyo".split()}
FEC["new-york-city"] = "new-york"

# Tiqets: ülke (z) ve şehir (c) kimlikleri; site adres içindeki adı kendisi düzeltiyor, ortak kodu korunuyor.
TZ = dict(x.split(":") for x in """AG:50003 AR:50009 AW:50013 AU:50012 AT:50011 BS:50031 BE:50019 BR:50030 KH:50116 CA:50037 CN:50047 CO:50048 CR:50049 HR:50097 CZ:50055 DK:50058 DO:50060 EG:50064 EE:50063 FI:50069 FR:50074 DE:50056 GR:50088 HK:50094 HU:50099 IS:50108 IN:50104 ID:50100 IE:50101 IT:50109 JP:50113 JO:50112 KE:50114 LV:50135 LT:50133 LU:50134 MY:50158 MT:50153 MX:50157 MC:50138 MA:50137 NZ:50171 NO:50167 PA:50173 PE:50174 PH:50177 PL:50179 PT:50184 QA:50187 RO:50189 RS:50190 SG:50199 SK:50203 SI:50201 ZA:50247 KR:50121 ES:50067 SE:50198 CH:50042 TW:50228 TZ:50229 TH:50218 NL:50166 TR:50225 AE:50001 GB:50076 US:50233 VN:50241""".split())
TC = {k: int(v) for k, v in (x.split("|") for x in """abu-dhabi|60013 adelaide|60389 albufeira|76558 alice-springs|265132 amsterdam|75061 athens|99239 atlanta|79980 auckland|75167 austin|80575 bali|267738 bandung|68560 bangkok|78586 barcelona|66342 belfast|67614 berlin|65144 birmingham|67597 bologna|71986 bordeaux|67101 boston|80874 brighton|67570 brisbane|91 bruges|60844 brussels|60843 bucharest|76753 budapest|68199 buenos-aires|60189 busan|73075 cairns|60466 cairo|65792 calgary|62338 cancun|24 cape-town|82923 cappadocia|184 capri|105984 chiang-mai|78479 chicago|80816 christchurch|75166 colmar|67027 cologne|64765 copenhagen|113 cordoba|27 costa-adeje|261599 cusco|75323 dallas|80608 darwin|60383 denver|82031 doha|76635 dresden|65042 dubai|60005 dublin|68616 dusseldorf|65037 edinburgh|21 fira|187711 santorini|187711 florence|71854 fort-lauderdale|79817 frankfurt|64980 fuerteventura|274615 fukuoka|72613 funchal|76533 galway|42 genoa|71831 george-town|74412 penang|74412 giza|274 glasgow|5 gold-coast|60442 granada|66003 grindelwald|138034 hamburg|64886 hanoi|82689 ha-noi|82689 helsinki|66544 hobart|60437 ho-chi-minh-city|272460 hong-kong|34 honolulu|82342 houston|80638 hurghada|44 innsbruck|60358 interlaken|88270 inverness|29 istanbul|79079 kaohsiung|79190 key-west|79844 krabi|78465 krakow|46 kuala-lumpur|74416 kyoto|72420 langkawi|772 lanzarote|1217 las-palmas-de-gran-canaria|65973 las-vegas|82073 leipzig|64715 lisbon|76528 liverpool|67463 london|67458 los-angeles|81810 luxor|65786 lyon|66838 madrid|66254 malaga|32 manchester|67441 manila|75553 marrakesh|73471 marrakech|73471 marseille|66825 melaka|74395 melbourne|60426 mexico-city|74040 miami|79868 miami-beach|79869 milan|71749 milford-sound|2100 montreal|25 munich|31 naples|71720 nashville|82353 new-orleans|80162 new-york|260932 new-york-city|260932 niagara-falls|62419 nice|66770 orlando|79889 osaka|28 oslo|75084 ottawa|62431 oxford|67381 palermo|71428 mallorca|65915 paris|66746 pattaya|48 perth|60372 philadelphia|80492 phuket|78451 pisa|260935 playa-del-carmen|73927 pompei|71657 port-douglas|131733 porto|76573 potsdam|64529 prague|64162 quebec|62516 quebec-city|62516 queenstown|111798 reykjavik|22 rhodes|264570 rio-de-janeiro|61535 rome|71631 rotorua|75177 rotterdam|74895 rovaniemi|66502 salzburg|60346 san-antonio|248671 san-diego|81920 san-francisco|1772 tenerife|65876 savannah|80026 seattle|82304 seoul|73067 seville|65870 sharjah|60007 siem-reap|72961 siena|71558 singapore|78125 sintra|76496 sirmione|104764 stockholm|1638 sydney|60400 taichung|79183 tainan|79182 taipei|268268 tallinn|65702 tampa|79946 the-hague|74889 tokyo|72181 toledo|170113 toronto|62492 toulouse|66619 turin|71534 ubud|68270 utrecht|74866 valencia|65847 valletta|73787 vancouver|62496 venice|71510 verona|71506 victoria|62501 vienna|60335 warsaw|485 washington-dc|79751 york|67204 zurich|20""".split())}

# Kiwitaxi: transfer satılan ülkeler (kiwitaxi.com/en/taxi-transfers-worldwide, 22.12.2026); ortak kodu (pap) ülke sayfasında da çalışıyor. Rusça sayfada dil eki yok.
KT = {k: kisa(k) for k in """DZ CV EG MG MU MA NG OM SN SC ZA TZ TN AZ KH CN HK IN ID IL JP JO KZ KE KG MY MN PH QA SA SG KR TW TH TM UZ VN AL AD AM BE BG HR CY CZ DK EE FI FR GE DE GR HU IS
IE IT LV LI LT LU MT MD MC ME NL NO PL PT RO RS SK SI ES SE CH TR GB BS CA DO JM MX LC AU NZ AR BR CL CO EC PA PE AT""".split()}
KT.update(AE="uae", US="usa", BA="bosnia", MK="macedonia", MO="macao", LK="sri-lanka")

# Expedia: Creator bağlantı üreticide ülke ülke üretilen kısa adresler (Hotel-Search?destination=<ülke>, 22.12.2026). Yeni ülke için hesapta yeni kod üretilir.
EX = dict(x.split("=") for x in """FR=yGQhxue AD=eCWdgXo AL=YG8T5DX AT=IIlCUEU BA=faXlEFE BE=WK9YyXH BG=2nRT8e0 CH=p67ATWe CY=o9rTaLC CZ=LKR4D0l DE=oNzz8a8 DK=ImxFXZb EE=zsiVNt7 ES=kF1LC4d FI=FLOfybe GB=bxNk1aw GR=Sk8laqF HR=J4TdI6l HU=No1oKr7 IE=m0zrxBs IS=M8hlWTo IT=wW9tpYJ LI=pEVEAX6 LT=Aa0FNyL LU=o48O5Lc LV=k1o5wbt MC=VmlAcup MD=gTzRekh ME=YkBCyjp MK=7QsEh3m MT=dXbbNLO NL=bkbDEOO NO=b03tGJ4 PL=2s1K0G7 PT=HXIT67X RO=3oTfvRC RS=AXhLIEL SE=tax86Zb SI=PcixgXF SK=Q4iNBMI SM=eF5gU4q XK=TI1vP3s TR=yeeEBLm VA=sElNwqx AE=VSQuSBX AM=gfAhH1b AZ=DLMxbmt BH=I0H3e6g BD=aefgblK BN=95NpHg1 BT=0tA5OZN CN=qkm2koC GE=wR46Q5R HK=i5SGMEm ID=QSSWOso IL=Gr32RTZ IN=Yt6sSWW IQ=5IQVVQc JO=EQT5e8f JP=jiVNmmH KG=nejr6dF KH=y9Ua0ar KR=s2eOEmz KW=bUt8lkP KZ=juMUOPW LA=bZizSCr LB=1CIwYIE LK=TKIPJ7Y MN=hBJqkCz MO=9ZJjRz1
MV=RqlhvGd MY=4uVtK92 NP=Hd9VHIB OM=cq18dIr PH=t7xMMQV PK=u9vIdWW QA=EaKVGzg SA=DyBdZ3a SG=QZRdVFf TH=n4A9UFl TJ=fj5I870 TL=HYr4vmh TM=ju72WWX TW=1PhExgi UZ=ooKfeIO VN=ZCy7Fl9 AG=n9zBKzc AR=BPgiumi BB=b2vE0VB BO=oapPqOi BR=UBUJzXo BS=A5bNUU6 BZ=3jm6Gci CA=BAvPyOl CL=M193Igr CO=TJ9UJYk CR=JCCgV4P CW=JDTycsm DM=Q53RKrM DO=ajvACtd EC=k2Cddrd GD=0gVKyJA GT=GjfUIZ4 GY=JhWu4PE HN=hMQBdhJ JM=ZCkcw4O KN=MFfuV3m LC=FkP2uBg MX=7xl3dCP NI=yltuKv4 PA=RP85QNc PE=hbOJTrP PY=TCauRC0 SR=6v3SqU5 SV=Igr92W9 TT=ZWLMpxF US=76LyOpd UY=iMH11bg VC=3jAdOb0 AO=5TtpT6X BJ=POoT4J4 BW=XJvryLI CI=A1PF9gU CM=dpQ348D CV=TDcp4xn DZ=8feNjq0 EG=GEquLiQ ET=0HlAA9V GA=NUPVS0R GH=kYrezti GM=nVULNKM KE=kB4P7TN KM=iBzwphu LS=dcikjPo MA=4DltQ9R MG=MoheWzF MU=IajShpv MW=Q5zOtRq MZ=QmTv4Sc NA=RKWJFtS
NG=7rfvYiM RW=dhEwGTu SC=RyVwuY1 SL=vLpC13P SN=qVDIVV0 ST=EMFTgHi SZ=R8liyPi TG=PtEBcxQ TN=sJ7yX8j TZ=SXRXCq8 UG=2Pl2RCj ZA=zANzyo0 ZM=jaw4kJ8 ZW=BN0p085 AU=yLQvT4D CK=0Gx5Xmz FJ=Ua8N2mx FM=VgumbM6 KI=52BLc3Q MH=TxmFnMl NZ=a7thuZ1 PG=IPKR4Mw PW=2hQlTws SB=Pwd6wcv TO=uK3DV8m TV=ytlm5IR VU=Eeylh3f WS=aHFcKVo GN=Z2vK87U GQ=4u5QQ1B GW=ppiXooi DJ=1l6PiR9 MR=7QML1tW LR=Zq5ERP9 TD=9bHPz9W CG=isNMOjl BI=vVaJp3o ER=xcqABn9 NR=6frMGPo""".split())

# GetYourGuide ülke sayfaları (kendi site haritasından, 22.12.2026). Düz ad araması başka ülkenin turlarını getirdiği için kullanılmaz
# (Georgia: ABD eyaleti, Dedeağaç: Mısır İskenderiyesi). Sayfası olmayan ülkede kutu çıkmaz.
GYG = dict(x.split("=") for x in """AD=andorra-l169056 AE=united-arab-emirates-l169038 AF=afghanistan-l169197 AG=antigua-and-barbuda-l169059 AI=anguilla-l169058 AL=albania-l169053 AM=armenia-l169060 AO=angola-l169057 AR=argentina-l168992 AT=austria-l169004 AU=australia-l168949 AW=aruba-l169061
AX=aland-islands-l169052 AZ=azerbaijan-l169062 BA=bosnia-and-herzegovina-l169073 BB=barbados-l169066 BE=belgium-l169005 BF=burkina-faso-l169205 BG=bulgaria-l169077 BH=bahrain-l169064 BI=burundi-l169078 BJ=benin-l169069 BL=saint-barthelemy-l169226 BM=bermuda-l169070
BN=brunei-l169076 BO=bolivia-l169072 BQ=bonaire-l169199 BR=brazil-l169000 BS=bahamas-l169063 BT=bhutan-l169071 BW=botswana-l169074 BZ=belize-l169068 CA=canada-l168991 CD=democratic-republic-of-the-congo-l169085 CG=republic-of-the-congo-l169209 CH=switzerland-l169023
CI=cote-d-ivoire-l169087 CK=cook-islands-l169086 CL=chile-l168993 CM=cameroon-l169080 CN=china-l169032 CO=colombia-l168994 CR=costa-rica-l168995 CS=serbia-l169172 CV=cape-verde-l169081 CW=curacao-l169198 CY=cyprus-l169006 CZ=czechia-l169019
DD=germany-l169009 DE=germany-l169009 DJ=djibouti-l169210 DK=denmark-l169020 DM=dominica-l169090 DO=dominican-republic-l169091 DY=benin-l169069 DZ=algeria-l169054 EC=ecuador-l169092 EE=estonia-l169026 EG=egypt-l169049 ER=eritrea-l169094
ES=spain-l169003 ET=ethiopia-l169095 FI=finland-l169007 FJ=fiji-l169098 FK=falkland-islands-l169097 FO=faroe-islands-l169096 FR=france-l169008 FX=france-l169008 GA=gabon-l169101 GB=united-kingdom-l169017 GD=grenada-l169107 GE=georgia-l169103
GF=french-guiana-l169099 GG=guernsey-l169111 GH=ghana-l169104 GI=gibraltar-l169105 GL=greenland-l169106 GM=gambia-l169102 GN=guinea-l169213 GP=guadeloupe-l169108 GR=greece-l169010 GT=guatemala-l169110 GU=guam-l169109 GW=guinea-bissau-l169214
GY=guyana-l169112 HK=hong-kong-l169041 HN=honduras-l169114 HR=croatia-l169088 HU=hungary-l169024 HV=burkina-faso-l169205 ID=indonesia-l169044 IE=ireland-l169016 IL=israel-l169033 IM=isle-of-man-l169117 IN=india-l169037 IQ=iraq-l169116
IS=iceland-l169030 IT=italy-l169011 JE=jersey-l169119 JM=jamaica-l169118 JO=jordan-l169120 JP=japan-l169034 KE=kenya-l169122 KG=kyrgyz-republic-l169125 KH=cambodia-l169079 KM=comoros-l169084 KN=saint-kitts-and-nevis-l169164 KR=south-korea-l169035
KW=kuwait-l169124 KY=cayman-islands-l169082 KZ=kazakhstan-l169121 LA=laos-l169126 LB=lebanon-l169127 LC=saint-lucia-l169165 LI=liechtenstein-l169130 LK=sri-lanka-l169048 LR=liberia-l169217 LS=lesotho-l169128 LT=lithuania-l169028 LU=luxembourg-l169012
LV=latvia-l169027 LY=libya-l169129 MA=morocco-l169143 MC=monaco-l169140 MD=moldova-l169139 ME=montenegro-l169142 MF=saint-martin-l169166 MG=madagascar-l169133 MK=north-macedonia-l169132 ML=mali-l169218 MM=myanmar-l169145 MN=mongolia-l169141
MO=macao-l169131 MQ=martinique-l169136 MR=mauritania-l169220 MS=montserrat-l169222 MT=malta-l169013 MU=mauritius-l169137 MV=maldives-l169135 MW=malawi-l169134 MX=mexico-l169001 MY=malaysia-l169045 MZ=mozambique-l169144 NA=namibia-l169146
NC=new-caledonia-l169148 NE=niger-l169150 NG=nigeria-l169151 NH=vanuatu-l169192 NI=nicaragua-l169149 NL=netherlands-l169014 NO=norway-l169022 NP=nepal-l169147 NR=nauru-l169223 NZ=new-zealand-l168989 OM=oman-l169153 PA=panama-l169156
PE=peru-l168997 PF=french-polynesia-l169100 PG=papua-new-guinea-l169157 PH=philippines-l169047 PK=pakistan-l169046 PL=poland-l169018 PM=saint-pierre-and-miquelon-l169228 PR=puerto-rico-l169159 PS=palestine-l169155 PT=portugal-l169015 PW=palau-l169154 PY=paraguay-l168996
QA=qatar-l169160 RE=reunion-l169161 RH=zimbabwe-l169196 RO=romania-l169162 RS=serbia-l169172 RW=rwanda-l169163 SA=saudi-arabia-l169036 SB=solomon-islands-l169174 SC=seychelles-l169173 SD=sudan-l169176 SE=sweden-l169025 SG=singapore-l169042
SI=slovenia-l169002 SJ=svalbard-and-jan-mayen-l169178 SK=slovakia-l169021 SL=sierra-leone-l169229 SM=republic-of-san-marino-l169169 SN=senegal-l169171 SO=somalia-l169175 SR=suriname-l169177 SS=south-sudan-l169235 ST=sao-tome-and-principe-l169170 SV=el-salvador-l169093 SX=sint-maarten-l169201
SZ=eswatini-l169179 TC=turks-and-caicos-islands-l169188 TG=togo-l169183 TH=thailand-l169040 TJ=tajikistan-l169181 TL=timor-leste-l169182 TM=turkmenistan-l169187 TN=tunisia-l169186 TO=tonga-l169184 TP=timor-leste-l169182 TR=turkiye-l169039 TT=trinidad-and-tobago-l169185
TW=taiwan-l169043 TZ=tanzania-l169051 UG=uganda-l169189 UK=united-kingdom-l169017 US=united-states-l168990 UY=uruguay-l168998 UZ=uzbekistan-l169191 VC=saint-vincent-and-the-grenadines-l169167 VD=vietnam-l169193 VE=venezuela-l168999 VG=british-virgin-islands-l169075 VI=us-virgin-islands-l169190
VN=vietnam-l169193 VU=vanuatu-l169192 WS=samoa-l169168 XK=kosovo-l169200 YD=yemen-l169234 YE=yemen-l169234 YT=mayotte-l169138 YU=serbia-l169172 ZA=south-africa-l169050 ZM=zambia-l169195 ZW=zimbabwe-l169196""".split())
# Viator ülke sayfaları (viator.com konum listesi ve arama sonuçları, 22.12.2026). Listede olmayan ülke İngilizce adıyla aranır.
VIA = {k: quote_plus(x) for k, x in EN.items()}
VIA = {k: f"searchResults/all?text={x}+tours&" for k, x in VIA.items()}
VIA.update({k: v + "-ttd?" for k, v in (x.split("=") for x in """AD=Andorra/d21795 AE=United-Arab-Emirates/d743 AG=Antigua-and-Barbuda/d27 AL=Albania/d4471 AM=Armenia/d21802 AR=Argentina/d78 AT=Austria/d44 AU=Australia/d22 AZ=Azerbaijan/d22315 HK=Hong-Kong-SAR/d35959 MO=Macau-SAR/d4460 BA=Bosnia-and-Herzegovina/d22158 BB=Barbados/d30 BE=Belgium/d45
BG=Bulgaria/d46 BO=Bolivia/d5026 BR=Brazil/d79 BS=Bahamas/d29 BT=Bhutan/d21472 BW=Botswana/d780 BZ=Belize/d746 CA=Canada/d75 CH=Switzerland/d69 CI=Cote-dIvoire/d26731 CL=Chile/d80 CN=China/d13
CO=Colombia/d4497 CR=Costa-Rica/d747 CV=Cape-Verde/d4461 CW=Curacao/d725 CY=Cyprus/d47 CZ=Czech-Republic/d48 DE=Germany/d52 DK=Denmark/d49 DM=Dominica/d814 DO=Dominican-Republic/d32 DZ=Algeria/d21801 EC=Ecuador/d727
EE=Estonia/d4146 ES=Spain/d67 FI=Finland/d50 FJ=Fiji/d23 FR=France/d51 GB=United-Kingdom/d60457 GD=Grenada/d967 GE=Georgia/d21901 GH=Ghana/d4439 GM=Gambia/d22232 GR=Greece/d53 GT=Guatemala/d748
GY=Guyana/d22314 HN=Honduras/d4131 HR=Croatia/d730 HU=Hungary/d54 ID=Indonesia/d15 IE=Ireland/d56 IN=India/d723 IS=Iceland/d55 IT=Italy/d57 JM=Jamaica/d34 JP=Japan/d16 KE=Kenya/d801
KG=Kyrgyzstan/d21902 KR=South-Korea/d972 KZ=Kazakhstan/d21770 LA=Laos/d5438 LC=St-Lucia/d38 LI=Liechtenstein/d1004 LK=Sri-Lanka/d19 LT=Lithuania/d58 LU=Luxembourg/d21797 LV=Latvia/d4479 MA=Morocco/d825 MC=Monaco/d948
MD=Moldova/d21900 ME=Montenegro/d4475 MG=Madagascar/d4733 MK=North-Macedonia/d21800 MN=Mongolia/d21767 MT=Malta/d4141 MV=Maldives/d4672 MX=Mexico/d76 MY=Malaysia/d17 MZ=Mozambique/d4830 NA=Namibia/d10 NI=Nicaragua/d4499
NL=Netherlands/d60 NO=Norway/d61 NP=Nepal/d724 NZ=New-Zealand/d24 OM=Oman/d745 PA=Panama/d749 PE=Peru/d927 PH=Philippines/d4603 PL=Poland/d62 PT=Portugal/d63 PY=Paraguay/d21940 QA=Qatar/d4452
RO=Romania/d64 RS=Serbia/d21912 RW=Rwanda/d21908 SA=Saudi-Arabia/d22154 SC=Seychelles/d4868 SE=Sweden/d68 SG=Singapore/d18 SI=Slovenia/d734 SK=Slovakia/d66 SN=Senegal/d4448 SR=Suriname/d22165 SV=El-Salvador/d5069
TH=Thailand/d20 TN=Tunisia/d4393 TR=Turkey/d70 TT=Trinidad-and-Tobago/d39 TW=Taiwan/d778 TZ=Tanzania/d5589 UG=Uganda/d5575 US=USA/d77 UY=Uruguay/d4514 UZ=Uzbekistan/d21936 VA=Vatican-City/d60477 VC=St-Vincent-and-the-Grenadines/d4321
VN=Vietnam/d21 VU=Vanuatu/d4772 WS=Samoa/d4770 XK=Kosovo/d26852 ZA=South-Africa/d11 ZM=Zambia/d779 ZW=Zimbabwe/d5308""".split())})
# Şehir tablolarında adı başka ülkede de geçen şehirler: bağlantı yalnız bu ülkede çıkar (Granada, Nikaragua'da İspanya bileti çıkıyordu).
AYNI = dict(x.split("=") for x in "granada=ES cordoba=ES valencia=ES toledo=ES birmingham=GB manchester=GB york=GB victoria=CA george-town=MY perth=AU savannah=US san-antonio=US".split())
DERIN = {
    "discovercars": {"u": "https://www.discovercars.com/{s}?a_aid=verotrip", "s": DC},
    "omio": {"u": "https://omio.sjv.io/WOMrnZ?u=https%3A%2F%2Fwww.omio.com%2F{s}", "s": OM, "c": {"u": "https://omio.sjv.io/WOMrnZ?u=https%3A%2F%2Fwww.omio.com%2F{s}", "s": OMC}, "cta": {"GR": OMF}},
    "kiwitaxi": {"u": "https://kiwitaxi.com/{l}/{s}?pap=lkjfrxzx92bxc", "s": KT, "l": ["en", "de", "fr", "es", "it", "nl"], "ly": "ru", "en": {"LK": "sri-lanka-airport-transfers"}},
    "expedia": {"u": "https://expedia.com/affiliate/{s}", "s": EX},
    "getyourguide": {"u": "https://www.getyourguide.com/{s}/?partner_id=JYHSFHC&utm_medium=online_publisher&cmp={i}", "s": GYG},
    "viator": {"u": "https://www.viator.com/{s}pid=P00334896&mcid=42383&medium=link&campaign={i}-ulke", "s": VIA},
    "fever": {"u": "https://fever.pxf.io/2R4yWQ?u=https%3A%2F%2Ffeverup.com%2Fen%2Fcountry%2F{s}", "s": FE,
              "c": {"u": "https://fever.pxf.io/2R4yWQ?u=https%3A%2F%2Ffeverup.com%2Fen%2F{s}", "s": FEC}},
    "tiqets": {"u": "https://www.tiqets.com/{l}/{i}-attractions-z{s}/?partner=verotrip_tuna_cokun-192316", "s": TZ, "l": ["en", "de", "es", "fr", "it", "nl", "ru", "ja", "zh"],
               "c": {"u": "https://www.tiqets.com/{l}/{n}-attractions-c{s}/?partner=verotrip_tuna_cokun-192316", "s": TC, "o": AYNI}},
}

def uygula(L):
    for o in L:
        if o["id"] in DERIN: o["derin"] = DERIN[o["id"]]
        # Yalnız satış yaptıkları ülkelerde göster (boş sayfaya göndermeyelim).
        if o["id"] in ("fever", "tiqets", "kiwitaxi", "omio", "discovercars", "getyourguide"):
            o["yer"] = dict(o.get("yer") or {}, ulke=sorted(list(DERIN[o["id"]]["s"]) + (DC_GENEL if o["id"] == "discovercars" else [])))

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
