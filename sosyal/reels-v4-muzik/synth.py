import numpy as np, wave, sys
sr=44100; bpm=104; beat=60/bpm; bars=12; dur=bars*4*beat
n=int(dur*sr); t=np.arange(n)/sr
L=np.zeros(n); R=np.zeros(n)
def note(f): return 440*2**((f-69)/12)
def add(sig,start,pan=0.0,g=1.0):
    i=int(start*sr); j=min(n,i+len(sig)); s=sig[:j-i]*g
    L[i:j]+=s*(1-pan)/1.0 if pan>0 else s; R[i:j]+=s*(1+pan) if pan<0 else s
    if pan>0: R[i:j]+=0; 
rng=np.random.default_rng(7)
# chords Am F C G (midi)
prog=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]]
bassn=[45,41,48,43]
def epiano(f,d):
    tt=np.arange(int(d*sr))/sr
    env=np.exp(-tt*2.2)*(1-np.exp(-tt*200))
    s=np.sin(2*np.pi*f*tt+0.8*np.exp(-tt*4)*np.sin(2*np.pi*f*2*tt))
    s+=0.25*np.sin(2*np.pi*f*3.01*tt)*np.exp(-tt*6)
    return s*env
def pad(f,d):
    tt=np.arange(int(d*sr))/sr
    env=np.minimum(1,tt/0.4)*np.minimum(1,(d-tt)/0.4)
    s=sum(np.sin(2*np.pi*f*k*tt*(1+dt))/(k) for k,dt in [(1,0),(1,0.004),(2,-0.003),(3,0.002)])
    return s*env
def kick():
    tt=np.arange(int(0.35*sr))/sr
    f=50+90*np.exp(-tt*28); ph=2*np.pi*np.cumsum(f)/sr
    return np.sin(ph)*np.exp(-tt*9)
def snare():
    tt=np.arange(int(0.25*sr))/sr
    return (rng.standard_normal(len(tt))*0.6+np.sin(2*np.pi*190*tt))*np.exp(-tt*18)
def hat(open_=False):
    tt=np.arange(int(0.12*sr))/sr
    x=rng.standard_normal(len(tt)); x=np.diff(np.concatenate([[0],x]))
    return x*np.exp(-tt*(25 if open_ else 70))
def bass(f,d):
    tt=np.arange(int(d*sr))/sr
    env=np.minimum(1,tt/0.01)*np.exp(-tt*1.5)*np.minimum(1,(d-tt)/0.03)
    return (np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt))*env
pl=[];pr=[]
for b in range(bars):
    c=prog[b%4]; t0=b*4*beat
    for m in c: add(pad(note(m),4*beat),t0,g=0.05)
    # epiano rhythm
    for k,off in enumerate([0,1.5,2.5,3.5]):
        for m in c[1:]: add(epiano(note(m+12),1.2),t0+off*beat,g=0.07*(1 if k==0 else .7))
    # melody bell, arpeggio after bar 4
    if b>=4:
        arp=[c[0]+24,c[2]+12,c[1]+24,c[3]+12,c[2]+24,c[1]+24,c[3]+12,c[0]+24]
        for k,m in enumerate(arp): add(epiano(note(m),0.5),t0+k*0.5*beat,g=0.045)
    for k,off in enumerate([0,1.75,2.5]): add(bass(note(bassn[b%4]),0.9*beat if k else 1.6*beat),t0+off*beat,g=0.32)
    if b>=2:
        for off in [0,2.5]: add(kick(),t0+off*beat,g=0.55)
        for off in [1,3]: add(snare(),t0+off*beat,g=0.18)
    if b==1: add(kick(),t0+2*beat,g=0.4)
    for h in range(8):
        sw=0.06*beat if h%2 else 0
        add(hat(h==7),t0+h*0.5*beat+sw,g=0.05 if h%2 else 0.08)
mix=np.stack([L,R],1)
# fade out last bar
fo=int(2*beat*sr); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix/=np.max(np.abs(mix))*1.12
w=wave.open('ham.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print(dur)
