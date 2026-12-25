# ana ağın gerçek yol çizgileri düğümde birleşmiyorsa aradaki boşluk (km): kenar -> (baş, son)
import sys; from saha import *
import numpy as np
def uzak(p,q,k):
    if len(q)<2: return 9
    a=(q-p)*[k*111.2,111.2]; b=a[1:]-a[:-1]; t=np.clip(-(a[:-1]*b).sum(1)/np.maximum((b*b).sum(1),1e-9),0,1); return np.hypot(*(a[:-1]+t[:,None]*b).T).min()
def uclar():
    N={}
    for j,e in enumerate(AG['e']):
        v=YD.get(str(j))
        if e[4]<2 and v and v[0]:
            q=np.cumsum(np.array(v[0]).reshape(-1,2),axis=0)/1e4
            N.setdefault(e[0],[]).append((j,0,q[0],q));N.setdefault(e[1],[]).append((j,1,q[-1],q))
    U={}
    for n,L in N.items():
        if len(L)<2: continue
        P=np.array([l[2] for l in L]); k=np.cos(np.radians(P[0,1])); D=np.hypot((P[:,None,0]-P[None,:,0])*k,P[:,None,1]-P[None,:,1])*111.2; m=np.argmin(np.minimum(D,5).sum(1))
        for (j,u,uc,q),d in zip(L,D[m]):
            # çizgiler birbirinin üstüne biniyorsa boşluk yoktur
            if d>.15 and not any(uzak(uc,b[3],k)<.15 or uzak(b[2],q,k)<.15 for b in L if b[0]!=j): U.setdefault(j,[0,0])[u]=round(float(d)*1.2,1)
    return U
if __name__=='__main__':
    U=uclar(); a=np.array([x for v in U.values() for x in v if x]); print(len(U),len(a),np.percentile(a,[25,50,75,90,99]),a.sum()); print(U.get(313),U.get(312)); b=sorted(((max(v),j) for j,v in U.items()),reverse=True)[:15]; print([(x,j,AG['u'][AG['e'][j][3]],[AG['d'][2*AG['e'][j][0]]/100,AG['d'][2*AG['e'][j][0]+1]/100]) for x,j in b])
