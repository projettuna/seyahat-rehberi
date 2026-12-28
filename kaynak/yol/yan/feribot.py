# feribot.json'daki geçişleri yol ağına ekler: <iş klasörü>/ham/900_900.npz ve ek/900_900.npz (sınıf 9). blok.py, omurga.py ve karo.py onları yol gibi kullanır; karoda ülkesi 0 yazılır, sayfa feribot sayar
from saha import *
F=json.load(open(os.path.join(BU,f'feribot{EK_AD}.json'))); n=[0];xy=[]
for f in F: xy+=f[7]; n.append(len(xy))
a=np.array([int(f[5]) for f in F],np.uint64);b=np.array([int(f[6]) for f in F],np.uint64); km=np.array([max(.05,f[2]) for f in F],'f4'); dk=np.array([f[3]+f[4] for f in F])
np.savez(W+'/ham/900_900.npz',a=a,b=b,km=km,v=(km/dk*60).astype('f4'),c=np.full(len(F),9,'i1'),xy=np.array(xy,'f4'),n=np.array(n,'i4'))
u=np.full(len(F),len(UK),'i1'); np.savez(W+'/ek/900_900.npz',ua=u,ub=u,o=np.zeros(len(F),bool)); print('feribot',len(F))
