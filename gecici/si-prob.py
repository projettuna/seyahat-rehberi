# gerçek üreteci koşar; yalnız siteye yazılacak (yayınlanacak) kayıtları ve ham kaynakla karşılaştırma sayılarını yazar
import collections, json, os, subprocess, sys, time
import xml.etree.ElementTree as ET
t = time.time(); r = subprocess.run([sys.executable, "kaynak/yol/calisma-guncelle.py", "SI", "--ham", "/tmp/ham"], capture_output=True, text=True)
o = [r.stdout[-1500:], r.stderr[-1500:], f"sure {int(time.time()-t)} sn, cikis {r.returncode}"]
if os.path.exists("veri/yol/calisma/SI.json"):
    j = json.load(open("veri/yol/calisma/SI.json")); o += [json.dumps([x[0], x[1], x[2], x[3], x[4], x[6]], ensure_ascii=False) for x in j["l"]]
    ham = ET.fromstring(open("/tmp/ham/si-b2b.roadworks.datexii33", "rb").read()); ad = lambda e: e.tag.rsplit("}", 1)[-1]
    R = [e for e in ham.iter() if ad(e) == "situationRecord"]
    k = [[x.text for x in e.iter() if ad(x) in ("capacityRemaining", "overallStartTime", "overallEndTime")] for e in R if any(x.text == "0" for x in e.iter() if ad(x) == "capacityRemaining")]
    o.append(f"ham {len(R)}; kapasite0 {k}; rampa {sum(any(x.text=='slipRoad' for x in e.iter() if ad(x)=='openlrFormOfWay') for e in R)}")
    o.append(f"diller {collections.Counter((x.get('lang') or x.get('{http://www.w3.org/XML/1998/namespace}lang')) for x in ham.iter() if ad(x)=='value')}")
m = "\n".join(o)
for i in range(0, min(len(m), 36000), 3800): print("::notice title=%d::" % (i // 3800) + m[i:i + 3800].replace("%", "%25").replace("\n", "%0A"))
