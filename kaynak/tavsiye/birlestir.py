# Dört hükümetin seyahat tavsiyelerini ülke (ISO2) bazında birleştirir: ham/*.json -> tavsiyeler.json
import json
H='/mnt/project-files/tavsiye/ham/'
P='/mnt/project-files/tavsiye/'
I3="polPL,belBE,chnCN,ltuLT,lvaLV,estEE,hkgHK,macMO,twnTW,laoLA,braBR,uryUY,chlCL,argAR,usaUS,colCO,rusRU,thaTH,armAM,azeAZ,blrBY,geoGE,mdaMD,ukrUA,turTR,yemYE,qatQA,sauSA,areAE,irnIR,irqIQ,somSO,codCD,sdnSD,ghaGH,sleSL,psePS,isrIL,lbnLB,bhrBH,kwtKW,omnOM,syrSY,afgAF,canCA,pakPK,htiHT,ngaNG,norNO,indIN,ginGN,domDO,cheCH,bgdBD,kazKZ,svkSK,panPA,gbrGB,kgzKG,tjkTJ,tkmTM,uzbUZ,musMU,xkxXK,srbRS,mkdMK,bihBA,mdgMG,kenKE,agoAO,senSN,mliML,namNA,zafZA,mwiMW,cogCG,zmbZM,tzaTZ,ugaUG,cpvCV,cmrCM,zweZW,benBJ,civCI,ethET,fraFR,hrvHR,cypCY,hunHU,czeCZ,espES,svnSI,sweSE,rouRO,prtPT,autAT,nldNL,mltMT,luxLU,itaIT,irlIE,grcGR,finFI,dnkDK,bgrBG,perPE,rwaRW,mmrMM,djiDJ,cubCU,lkaLK,bfaBF,idnID,phlPH,egyEG,jpnJP,bolBO,gmbGM,mexMX,wsmWS,tonTO,tgoTG,ausAU,prkKP,korKR,albAL,mneME,vnmVN,jorJO,tunTN,dzaDZ,mrtMR,bwaBW,lbyLY,khmKH,nzlNZ,bhsBS,blzBZ,dmaDM,grdGD,gnbGW,guyGY,kirKI,mdvMV,mhlMH,nruNR,stpST,surSR,ttoTT,vutVU,slbSB,tuvTV,fsmFM,pngPG,plwPW,hndHN,nplNP,tlsTL,mozMZ,slvSV,gtmGT,lbrLR,bdiBI,mngMN,lieLI,ecuEC,nicNI,islIS,mysMY,marMA,brnBN,criCR,andAD,pryPY,venVE,sgpSG,tcdTD,eriER,swzSZ,vctVC,gabGA,nerNE,brbBB,cafCF,jamJM,cokCK,knaKN,fjiFJ,comKM,btnBT,lcaLC,gnqGQ,vatVA,mcoMC,sycSC,lsoLS,smrSM,atgAG,ssdSS,niuNU"
I3=dict((x[:3],x[3:]) for x in I3.split(','))
I3.update({'deu':'DE','grl':'GL','xks':'XK','cuw':'CW','sxm':'SX','glp':'GP','blm':'BL','bes':'BQ','abw':'AW','mtq':'MQ','maf':'MF','guf':'GF','tca':'TC','msr':'MS','vgb':'VG','aia':'AI','cym':'KY','ncl':'NC','bmu':'BM','ata':'AQ','pyf':'PF'})
# ABD'nin ayrı sayfaları: Gazze ve Batı Şeria -> PS (en yüksek seviye alınır), Saba/St Eustatius -> BQ (Bonaire ile aynı seviye)
I3.update({'xgz':'PS','xwb':'PS','xqx':'BQ'})
ca=json.load(open(H+'ca.json',encoding='utf-8')); de=json.load(open(H+'de.json',encoding='utf-8'))
us=json.load(open(H+'us.json',encoding='utf-8')); uk=json.load(open(H+'uk.json',encoding='utf-8'))
# FCDO ülke sayfalarındaki pratik konu çapaları (para, dolandırıcılık, ulaşım...): ham/uk-pratik.json, 29.11.2026 gov.uk content API
ukp=json.load(open(H+'uk-pratik.json',encoding='utf-8'))
R={}
def g(iso): return R.setdefault(iso,{})
for iso,st,reg,d,slug in ca['c']:
    if len(iso)!=2: continue
    g(iso)['ca']=[st,reg,d,slug]
for iso,w,pw,sw,spw,d,cid in de['c']:
    g(iso)['de']=[w,1 if (pw or spw) else 0,d]
miss=[]
for i3,lv,d,ad,fips in us['c']:
    iso=I3.get(i3)
    if not iso: (miss.append(('us',i3,ad)) if i3 else None); continue
    o=g(iso); prev=o.get('us')
    if not prev or lv>prev[0]: o['us']=[lv,d,i3]
# İngiltere: slug -> ISO2. Önce Kanada'nın slug'ı ve adlar, sonra elle.
cas={x[4]:x[0] for x in ca['c'] if len(x[0])==2}
UKM={'usa':'US','canada':'CA','turkey':'TR','the-gambia':'GM','congo':'CG','democratic-republic-of-the-congo':'CD','cote-d-ivoire':'CI','palestine':'PS','israel':'IL','myanmar':'MM','macao':'MO','bonaire-sint-eustatius-saba':'BQ','st-kitts-and-nevis':'KN','st-lucia':'LC','sint-maarten':'SX','st-martin-and-st-barthelemy':'MF','st-pierre-and-miquelon':'PM','st-vincent-and-the-grenadines':'VC','cape-verde':'CV','timor-leste':'TL','federated-states-of-micronesia':'FM','micronesia':'FM','cook-islands-tokelau-and-niue':'CK','antarctica-british-antarctic-territory':'AQ','western-sahara':'EH','pitcairn-island':'PN','wallis-and-futuna':'WF','south-georgia-and-south-sandwich-islands':'GS','st-helena-ascension-and-tristan-da-cunha':'SH','british-indian-ocean-territory':'IO','united-arab-emirates':'AE','north-korea':'KP','south-korea':'KR','the-bahamas':'BS','sao-tome-and-principe':'ST','kosovo':'XK','naoero':'NR','mayotte':'YT','reunion':'RE','curacao':'CW','vatican-city':'VA'}
# Resmi metne göre "ülkenin büyük bölümü": bayrak "parts" olsa da metin ülkenin tamamına yakınını kapsıyor (29.11.2026; 22.12.2026'da on ülke yeniden okundu, warnings-and-insurance sayfaları).
UKBUYUK={'sudan':'A','somalia':'A','libya':'A','central-african-republic':'A','ukraine':'A','eritrea':'E','saudi-arabia':'E','iraq':'E','chad':'E','venezuela':'E'}
for slug,ad,st,d in uk['c']:
    iso=UKM.get(slug) or cas.get(slug)
    if not iso: miss.append(('uk',slug,ad)); continue
    s=st.split()
    if 'avoid_all_travel_to_whole_country' in s: lv='A'
    elif 'avoid_all_but_essential_travel_to_whole_country' in s: lv='E'
    elif UKBUYUK.get(slug): lv=UKBUYUK[slug]+'m'
    elif s: lv='P'
    else: lv=''
    g(iso)['uk']=[lv,d,slug]+([ukp[slug]] if ukp.get(slug) else [])
out={'son_kontrol':'2026-12-22','kaynaklar':{
 'ca':{'ad':'Government of Canada, Travel Advice and Advisories','url':'https://travel.gc.ca/travelling/advisories','veri':'https://data.international.gc.ca/travel-voyage/index-updated.json','uretim':ca['g']},
 'de':{'ad':'Auswärtiges Amt, Reise- und Sicherheitshinweise','url':'https://www.auswaertiges-amt.de/de/ReiseUndSicherheit/reise-und-sicherheitshinweise','veri':'https://www.auswaertiges-amt.de/opendata/travelwarning'},
 'us':{'ad':'U.S. Department of State, Travel Advisories','url':'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html','veri':'https://travel.state.gov/_res/rss/TAsTWs.xml'},
 'uk':{'ad':'GOV.UK, Foreign travel advice (FCDO)','url':'https://www.gov.uk/foreign-travel-advice','veri':'https://www.gov.uk/api/content/foreign-travel-advice'}},
 'ulkeler':R,
 'notlar':{k:v for k,v in json.load(open(P+'kaynak/para-notlari.json',encoding='utf-8')).items() if k[0]!='_'}}
json.dump(out,open(P+'tavsiyeler.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(len(R),'ülke; eşleşmeyen:',miss)
for k in ['AF','TR','SD','EG','SA','RU','DE','GR']: print(k,R.get(k))
