# ortak: iş klasörü (YAN_IS, varsayılan /tmp/yan-is), depo, ana ağ, yerler
import json,glob,os,sys,numpy as np,shapely
BOLGE=os.environ.get('BOLGE','')  # 'na': ABD, Kanada, Meksika (veri/yol/na, OKU-na.md); boş: Avrupa
W=os.environ.get('YAN_IS','/tmp/yan-is'); BU=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(BU+'/../../..')
UK='AD AL AT BA BE BG CH CZ DE DK EE ES FI FR GB GR HR HU IE IT LI LT LU LV MC MD ME MK NL NO PL PT RO RS SE SI SK SM TR XK'.split()
SCH=set('AT BE BG HR CZ DK EE FI FR DE GR HU IT LV LI LT LU NL NO PL PT RO SK SI ES SE CH SM MC'.split())  # araları ara yoldan da geçilir; ötekiler yalnız ana ağın sınır yollarından
OF=50; EK_AD=''; VERI=R+'/veri/yol/'  # OF: ham parça kimliğinde karo sırasının kayması
if BOLGE=='na': UK=['US','CA','MX']; SCH=set(); OF=90; EK_AD='-na'; VERI+='na/'
def merc(p): p=np.asarray(p,float).reshape(-1,2); return np.c_[p[:,0],np.degrees(np.log(np.tan(np.pi/4+np.radians(p[:,1])/2)))]
J=lambda f:json.load(open(VERI+f))
AG=J('ag.json') if os.path.exists(VERI+'ag.json') else {'u':['']+UK,'d':[],'e':[],'s':[]};E0=len(AG['e']);N0=len(AG['d'])//2
YD={}
# ağ kenarlarının gerçek çizgisi: Avrupa'da durak dosyalarında, Kuzey Amerika'da iş klasöründe (na_ag.py yazar)
for f in (glob.glob(W+'/y.json') if BOLGE else glob.glob(R+'/veri/yol/durak/y-*.json')): YD.update(json.load(open(f))['e'])
def yciz(j):
    v=YD.get(str(j))
    if not v or not v[0]: return None
    q=np.cumsum(np.array(v[0],float).reshape(-1,2),0)/1e4; return q if len(q)>1 else None
def ag_yukle():
    A=json.loads(json.dumps(AG)); X=J('ada.json') if os.path.exists(VERI+'ada.json') else {'u':[],'d':[],'e':[],'s':[],'kap':[]}; A['u']+=X['u'];A['d']+=X['d'];A['e']+=X['e'];A['kap']=set(X['kap']);A['h']={}
    if X.get('h'):
        for i,z in enumerate(X['h'][1]):
            if z: A['h'][E0+X['h'][0]+i]=z/10
    A['as']=X['s']; return A
def yerler(A):
    L=[]
    sk={} if BOLGE else {k:(x,y) for k,x,y in json.load(open(os.path.join(BU,'sehir.json')))}
    for k,s in enumerate(A['s']): L.append((A['u'][s[0]],s[4],*sk.get(k,(AG['d'][2*s[1]]/100,AG['d'][2*s[1]+1]/100)),12,s[1],None))
    for s in A['as']: L.append((A['u'][s[0]],s[4],s[1]/100,s[2]/100,8,-1,None))
    for u,l in J('yer.json')['u'].items():
        for z in l: L.append((u,z[0],z[1]/100,z[2]/100,z[4],-1,(z[6]/100,z[7]/100) if len(z)>6 else None))
    return L
def iskeleler(A):
    """Feribot iskeleleri, yerlerin ardına eklenir: (ülke, 'iskele', boylam, enlem, 0, düğüm sırası, None). Kareler her iskeleyi gerçek yola bağlar (K.y'de x -9998), yoksa feribottan inen araç ada.json'un kaba yolunun ucuna kadar gider"""
    d,e=A['d'],A['e']; ul={}; fer=set()
    for q in e:
        for n in q[:2]:
            if q[4] in (2,5,6): fer.add(n)
            elif q[4]<2 and A['u'][q[3]] in UK: ul.setdefault(n,A['u'][q[3]])
    return [(ul[n],'iskele',d[2*n]/100,d[2*n+1]/100,0,n,None) for n in sorted(fer) if n in ul]
