# yalnız yapı özeti: etiket yolları, sayılar, az çeşitli kodlu değerler. Ham veri, ad, adres ve serbest metin yazılmaz
import collections, io, json, os, re, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
v = urllib.parse.urlencode({"grant_type": "password", "username": "hello@verotrip.com", "password": os.environ["YOL_SI_SIFRE"].strip()}).encode()
t = json.load(urllib.request.urlopen(urllib.request.Request("https://b2b.nap.si/uc/user/token", data=v, headers={"Content-Type": "application/x-www-form-urlencoded"}), timeout=60))["access_token"]
print("::add-mask::" + t)
KOD = re.compile(r"[A-Za-z0-9_]{1,40}$")
for no, ad in enumerate(("b2b.roadworks.datexii33", "b2b.prometej.energyInfrastructureTablePublication")):
    with urllib.request.urlopen(urllib.request.Request("https://b2b.nap.si/data/" + ad, headers={"Authorization": "bearer " + t}), timeout=300) as c: b = c.read()
    say = collections.Counter(); deg = collections.defaultdict(set)
    if b.lstrip()[:1] == b"<":
        def gez(e, yol):
            n = e.tag.rsplit("}", 1)[-1]; y = yol + "/" + n; say[y] += 1
            for k, w in e.attrib.items():
                if k.endswith("}type"): say[y + "@type=" + w.split(":")[-1]] += 1
            if not len(e) and e.text: deg[y].add(e.text.strip())
            for x in e: gez(x, y)
        gez(ET.fromstring(b), "")
    else:
        def gez(e, y):
            say[y] += 1
            if isinstance(e, dict):
                for k, w in e.items(): gez(w, y + "/" + k)
            elif isinstance(e, list):
                for w in e: gez(w, y + "[]")
            else: deg[y].add(str(e))
        gez(json.loads(b), "")
    sat = [f"{ad} {len(b)} bayt"]
    for y, s in say.items():
        d = deg.get(y); k = "/".join(y.split("/")[-4:])
        ek = " = " + "|".join(sorted(d)) if d and len(d) <= 12 and all(KOD.match(x) for x in d) else f" ({len(d)} farklı)" if d else ""
        sat.append(f"{k} ×{s}{ek}")
    m = "\n".join(sat)
    for i in range(0, min(len(m), 16000), 3800): print("::notice title=%d-%d::" % (no, i // 3800) + m[i:i + 3800].replace("%", "%25").replace("\n", "%0A"))
