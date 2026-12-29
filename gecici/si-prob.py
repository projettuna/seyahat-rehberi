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
    import datetime as Z, zoneinfo
    yz = lambda v: Z.datetime.fromisoformat(v.replace("Z", "+00:00")).astimezone(zoneinfo.ZoneInfo("Europe/Ljubljana")).strftime("%Y-%m-%dT%H:%M")
    H = []
    for e in R:
        al = lambda n: [x for x in e.iter() if ad(x) == n]
        d = [v.text.strip() for x in al("locationDescription") for v in x.iter() if ad(v) == "value" and v.get("lang") == "sl"]
        kor = [[float(c.text) for x in al("coordinatesForDisplay") for c in x if ad(c) == n] for n in ("latitude", "longitude")]
        pos = [p.text.split() for p in al("posList")]
        H.append((d[0] if d else "", yz(al("overallStartTime")[0].text), yz(al("overallEndTime")[0].text), (kor[0][0], kor[1][0]), [(float(v[i]), float(v[i+1])) for v in pos for i in range(0, len(v)-1, 2)], any(x.text == "0" for x in al("capacityRemaining"))))
    bozuk = []
    for x in j["l"]:
        es = [h for h in H if x[1] in h[0] and (not x[0] or x[0] in h[0]) and x[3][0] == [h[1], h[2]] and min(abs(x[4][0]-a) + abs(x[4][1]-b) for a, b in [h[3]] + h[4]) < .002]
        if not es or (x[2] == 2) != any(h[5] for h in es): bozuk.append(x[:5])
    o.append(f"karsilastirma: {len(j['l'])} kayit, uyusmayan {len(bozuk)} {bozuk[:5]}")
    o.append(f"ham {len(R)}; rampa {sum(any(x.text=='slipRoad' for x in e.iter() if ad(x)=='openlrFormOfWay') for e in R)}")
m = "\n".join(o)
for i in range(0, min(len(m), 36000), 3800): print("::notice title=%d::" % (i // 3800) + m[i:i + 3800].replace("%", "%25").replace("\n", "%0A"))
