# ana omurga: büyük şehirler arası en hızlı yolların ana ağda olmayan parçaları (yalnız otoyol, ana yol, birinci derece yol)
import sys,time,pickle,gc; from blok import *
def ana():
    t=time.time(); L=[];T=[]
    for f in sorted(os.listdir(W+'/ek')):
        z=np.load(W+'/ham/'+f);e=np.load(W+'/ek/'+f); 
        if not len(e['o']): continue
        i,j=map(int,f[:-4].split('_')); n=z['n'];ua,ub,o=e['ua'],e['ub'],e['o']; q=np.flatnonzero(((z['c']<=2)|(z['c']==9)|o)&gecer(z,e)); xy=z['xy']
        L.append((z['a'][q],z['b'][q],z['km'][q],z['v'][q],xy[n[:-1][q]],xy[n[1:][q]-1],o[q])); T.append((np.int64(i+50)*1000+j+50)*10**7+q)
    a,b,km,v,PA,PB,o=[np.concatenate([l[k] for l in L]) for k in range(7)]; ids=np.concatenate(T); del L,T; gc.collect()
    id_,ii=np.unique(np.r_[a,b],return_inverse=True); m=len(a);A,B=ii[:m],ii[m:];N=len(id_); P=np.empty((N,2),'f4');P[A]=PA;P[B]=PB; print('ham',m,N,time.time()-t,flush=True)
    bil=connected_components(coo_matrix((np.ones(m,bool),(A,B)),shape=(N,N)),directed=False)[1];boy=np.bincount(bil); buy=np.flatnonzero(boy[bil]>5000)
    Y=yerler(ag_yukle()); se=[i for i,y in enumerate(Y) if y[4]>=7 and y[0] in UK]; X=np.array([(Y[i][2],Y[i][3]) for i in se]); U3=lambda p:np.c_[np.cos(np.radians(p[:,1]))*np.cos(np.radians(p[:,0])),np.cos(np.radians(p[:,1]))*np.sin(np.radians(p[:,0])),np.sin(np.radians(p[:,1]))]*6371
    d,nn=cKDTree(U3(P[buy])).query(U3(X)); al=d<8; se=np.array(se)[al];X=X[al];yn=buy[nn[al]]
    tut=np.zeros(N,bool);tut[yn]=True; z,Uu,V=zincir(A,B,tut,N); dk=np.bincount(z,km/v*60);kk=np.bincount(z,km); iy=np.flatnonzero(Uu>=0); dug,uv=np.unique(np.r_[Uu[iy],V[iy]],return_inverse=True); ne=len(iy); no=np.full(N,-1);no[dug]=np.arange(len(dug)); print('zincir',ne,'şehir',len(se),time.time()-t,flush=True)
    Q=U3(X); kt=cKDTree(Q); hed=[]
    for s in range(len(se)):
        d,n=kt.query(Q[s],k=120); h=set(n[(d>15)][:10].tolist())
        yo=(np.arctan2(X[n,1]-X[s,1],(X[n,0]-X[s,0])*np.cos(np.radians(X[s,1])))+np.pi)/(2*np.pi)*8
        for w in range(8):
            f=n[(yo.astype(int)%8==w)&(d>120)]
            if len(f): h.add(int(f[0]))
        hed.append(sorted(h))
    M=csr(len(dug),uv[:ne],uv[ne:],dk[iy],kk[iy]); gw,gk,hb=dij(M,no[yn],[no[yn[h]] for h in hed],900,True); ku=np.zeros(ne,int); kullan(ku); f=np.zeros(z.max()+1,bool); f[iy[ku>0]]=True; hm=f[z]
    print('çift',len(gw),'yolsuz',np.isnan(gw).sum(),'km',kk[iy[ku>0]].sum(),'ağda olmayan km',km[hm&~o].sum(),time.time()-t)
    pickle.dump(dict(ham=ids[hm],yer=se[:0],yn=id_[yn[:0]],yd=np.zeros(0),P=np.zeros((0,2))),open(W+'/omurga.pkl','wb'))
if __name__=='__main__': ana()
