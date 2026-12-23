import json,urllib.error,urllib.request,urllib.parse,time
K=json.load(open('foto/yer/kaynak.json'))
W="KR:kimchi HU:gellert MV:sorf MV:dalis CN:shamian MK:stone-bridge MD:chisinau CA:montmorency CA:banff BB:bridgetown CU:varadero JM:devon JM:negril VC:soufriere-vc LA:kup-ovasi XK:ljevis GT:lanquin NI:ometepe GD:carriacou ZM:selale ZM:kafue AG:st-johns AR:tren AR:catedral-b DO:macao DO:teleferik-pp BR:joaquina UY:chivito NA:deadvlei PE:colca RW:nyungwe RW:anit UZ:poi-kalyan BH:dilmun CY:kato-pafos CY:kurion CV:praia FR:saleya KR:seokguram-bulguksa US:fishermans AR:martial EC:cotopaxi IT:cantucci AL:berat-gjirokastra US:chicago US:capitol NO:akershus GY:stabroek GY:st-george TR:doner TR:balikekmek".split()
T={w:urllib.parse.unquote(K[w[:2]][w[3:]]['sayfa'].split('/wiki/')[1]).replace('_',' ') for w in W}
import os
E='foto/yer/_aday/cek.json';out={p['title']:p for p in (json.load(open(E)).values() if os.path.exists(E) else []) if p}
L=[t for t in T.values() if t not in out]
for a in range(0,len(L),10):
    d=urllib.parse.urlencode(dict(action='query',format='json',formatversion=2,prop='revisions|imageinfo',rvprop='content',rvslots='main',iiprop='user|extmetadata',iiextmetadatafilter='Artist|Credit|LicenseShortName|Attribution',titles='|'.join(L[a:a+10]),maxlag=5)).encode()
    r=urllib.request.Request('https://commons.wikimedia.org/w/api.php',d,{'User-Agent':'photo-credit-check/1.0'})
    for n in range(6):
        try: j=json.load(urllib.request.urlopen(r,timeout=30));break
        except urllib.error.HTTPError as e: print('HATA',e);time.sleep(int(e.headers.get('retry-after') or 0)+5*(n+1))
    else: continue
    for p in j['query']['pages']: out[p['title']]=p
    time.sleep(3)
json.dump({w:out.get(t) for w,t in T.items()},open('foto/yer/_aday/cek.json','w'),ensure_ascii=False)
print('var',len(out),'kalan',len(T)-len(out))
