# dij.cpp: çok kaynaklı en kısa yol (OpenMP); kitaplık iş klasöründe bir kez derlenir
import ctypes as C,numpy as np,os,subprocess
from saha import W,BU
_so=W+'/libdij.so'
if not os.path.exists(_so): subprocess.run(['g++','-O3','-march=native','-fopenmp','-shared','-fPIC',BU+'/dij.cpp','-o',_so],check=True)
_l=C.CDLL(_so); _l.yolboy.restype=C.c_int64; _l.yolboy.argtypes=[C.c_int64]; _l.yolal.argtypes=[C.c_int64,C.c_void_p]
def csr(n,u,v,w,k):
    e=np.arange(len(u)); a=np.r_[u,v];b=np.r_[v,u]; o=np.argsort(a,kind='stable'); ip=np.r_[0,np.cumsum(np.bincount(a,minlength=n))].astype(np.int64)
    return n,ip,b[o].astype(np.int32),np.r_[w,w][o].astype(float),np.r_[k,k][o].astype(float),np.r_[e,e][o].astype(np.int32)
def dij(M,src,hed,sinir,yol=False):
    """src: kaynak düğümler, hed: her kaynağın hedef listesi -> (w, km) düz dizi, hb"""
    n,ip,ix,w,k,ed=M; src=np.asarray(src,np.int32); hb=np.r_[0,np.cumsum([len(h) for h in hed])].astype(np.int64); hd=np.concatenate(hed).astype(np.int32)
    sn=np.ascontiguousarray(np.broadcast_to(np.asarray(sinir,float),(len(src),)));
    ow=np.empty(len(hd));ok=np.empty(len(hd)); p=lambda a:a.ctypes.data_as(C.c_void_p)
    _l.dij(C.c_int(n),p(ip),p(ix),p(w),p(k),p(ed),C.c_int(len(src)),p(src),p(hb),p(hd),p(sn),p(ow),p(ok),C.c_int(int(yol)))
    return ow,ok,hb
def yolal(h):
    o=np.empty(_l.yolboy(int(h)),np.int32); _l.yolal(int(h),o.ctypes.data_as(C.c_void_p)); return o
