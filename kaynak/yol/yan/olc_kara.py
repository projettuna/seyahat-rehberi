import sys,json,glob; from saha import *
Y=yerler(ag_yukle()); ns=len(AG['s']); s=set()
for f in glob.glob(sys.argv[1]+'/*_*.json'):
    y=json.load(open(f))['y']; s.update(zip(y[::4],y[1::4]))
k=[((-9999,i) if i<ns else (round(y[2]*100),round(y[3]*100))) in s for i,y in enumerate(Y)]; json.dump([int(x) for x in k],open(W+'/kara.json','w'))
import collections; print(sum(k),len(k)); c=collections.Counter(Y[i][0] for i in range(len(Y)) if not k[i]); print(c); print([(Y[i][1],Y[i][0]) for i in range(ns) if not k[i]][:60])
