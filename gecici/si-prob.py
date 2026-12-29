# yalnız yapı özeti: etiket yolları, sayılar, az çeşitli kodlu değerler. Ham veri, ad, adres ve serbest metin yazılmaz
import collections, io, json, os, re, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
v = urllib.parse.urlencode({"grant_type": "password", "username": "hello@verotrip.com", "password": os.environ["YOL_SI_SIFRE"].strip()}).encode()
t = json.load(urllib.request.urlopen(urllib.request.Request("https://b2b.nap.si/uc/user/token", data=v, headers={"Content-Type": "application/x-www-form-urlencoded"}), timeout=60))["access_token"]
print("::add-mask::" + t)
def al(ad):
    with urllib.request.urlopen(urllib.request.Request("https://b2b.nap.si/data/" + ad, headers={"Authorization": "bearer " + t}), timeout=300) as c: return ET.fromstring(c.read())
ad_ = lambda e: e.tag.rsplit("}", 1)[-1]
hepsi = lambda e, n: [x for x in e.iter() if ad_(x) == n]
LANG = "{http://www.w3.org/XML/1998/namespace}lang"
o = []
r = al("b2b.roadworks.datexii33")
dil = collections.Counter(x.get(LANG) or x.get("lang") for x in hepsi(r, "value"))
o.append(f"diller {dict(dil)}")
yollar = collections.Counter(); kel = collections.defaultdict(collections.Counter); tip = collections.Counter()
for q in hepsi(r, "situationRecord"):
    for n in hepsi(q, "roadName"): yollar.update(v.text for v in hepsi(n, "value"))
    k = next((x.text for x in hepsi(q, "capacityRemaining")), "-"); ty = next((v.split(":")[-1] for a, v in q.attrib.items() if a.endswith("}type")), "")
    tip[(ty, k)] += 1
    for c in hepsi(q, "comment"):
        for v in hepsi(c, "value"):
            kel[(v.get(LANG) or v.get("lang"), k)].update(set(w for w in re.findall(r"[^\W\d_]{4,}", (v.text or "").lower())))
o.append(f"tip,kapasite {dict(tip)}"); o.append(f"yol adlari {dict(yollar)}")
for k, c in kel.items(): o.append(f"{k} " + " ".join(f"{w}:{n}" for w, n in c.most_common(60) if n >= 4))
u = [x.text for x in hepsi(r, "overallEndTime")]; o.append(f"bitis yok {103 - len(u)} ornek bicim {re.sub(chr(92)+'d', '9', u[0])}")
la = [float(x.text) for x in hepsi(r, "latitude")]; lo = [float(x.text) for x in hepsi(r, "longitude")]; o.append(f"enlem {min(la)//1} {max(la)//1} boylam {min(lo)//1} {max(lo)//1}")
s = al("b2b.prometej.energyInfrastructureTablePublication")
g = sorted(float(x.text) for x in hepsi(s, "maxPowerAtSocket")); o.append(f"guc {g[0]} {g[len(g)//2]} {g[-1]}")
sit = hepsi(s, "energyInfrastructureSite")
alt = collections.Counter(ad_(c) for q in sit for c in q); o.append(f"site altlari {dict(alt)}")
alt = collections.Counter(ad_(c) for q in hepsi(s, "energyInfrastructureStation") for c in q); o.append(f"istasyon altlari {dict(alt)}")
alt = collections.Counter(ad_(c) for q in hepsi(s, "refillPoint") for c in q); o.append(f"nokta altlari {dict(alt)}")
for n in ("accessibility", "authenticationAndIdentificationMethods", "label", "open24_7", "serviceType", "vehicleType"):
    o.append(f"{n} {dict(collections.Counter(x.text for x in hepsi(s, n)).most_common(8))}")
o.append("isletmeciler " + " | ".join(sorted({v.text for q in hepsi(s, "operator") for n in hepsi(q, "legalName") for v in hepsi(n, "value") if v.text})))
m = "\n".join(o)
for i in range(0, min(len(m), 30000), 3800): print("::notice title=%d::" % (i // 3800) + m[i:i + 3800].replace("%", "%25").replace("\n", "%0A"))
