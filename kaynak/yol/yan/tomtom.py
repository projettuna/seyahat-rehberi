# TomTom karşılaştırması (yalnız denetim): tt.py <çift dosyası> [n]; önbellek tt.json
from saha import W
import json,sys,urllib.request,time,os
from concurrent.futures import ThreadPoolExecutor
def tt(p,q,tip='fast'):
    k=f'{p[1]:.4f},{p[0]:.4f}:{q[1]:.4f},{q[0]:.4f}:{tip}'
    if k in C: return C[k]
    for d in range(4):
        try:
            r=json.load(urllib.request.urlopen(f'https://api.tomtom.com/maps/orbis/routing/calculateRoute/{k.rsplit(":",1)[0]}/json?apiVersion=2&routeType={tip}&traffic=historical&departAt=2027-01-12T03:00:00Z',timeout=20))['routes'][0]['summary']; C[k]=[r['lengthInMeters']/1000,r['travelTimeInSeconds']/60]; return C[k]
        except urllib.error.HTTPError as e:
            if e.code==400: C[k]=None; return None
            time.sleep(1+d)
        except Exception: time.sleep(1+d)
    return None
F=W+'/tt.json'; C=json.load(open(F)) if os.path.exists(F) else {}
def toplu(L,tip='fast'):
    with ThreadPoolExecutor(3) as X: r=list(X.map(lambda z:tt(*z,tip),L))
    json.dump(C,open(F,'w')); return r
if __name__=='__main__': print(toplu([((29.1160,36.6214),(29.6393,36.2021)),((16.4402,43.5081),(16.2502,43.5170)),((29.1311,40.9246),(25.8744,40.8457))]),toplu([((29.1311,40.9246),(25.8744,40.8457))],'short'))
