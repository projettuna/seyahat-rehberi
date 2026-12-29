import json, os, urllib.parse, urllib.request
os.makedirs("si-ham", exist_ok=True)
v = urllib.parse.urlencode({"grant_type": "password", "username": "hello@verotrip.com", "password": os.environ["YOL_SI_SIFRE"].strip()}).encode()
t = json.load(urllib.request.urlopen(urllib.request.Request("https://b2b.nap.si/uc/user/token", data=v, headers={"Content-Type": "application/x-www-form-urlencoded"}), timeout=60))
print("::add-mask::" + t["access_token"])
for ad in ("b2b.roadworks.datexii33", "b2b.prometej.energyInfrastructureTablePublication", "b2b.prometej.energyInfrastructureStatusPublication"):
    try:
        with urllib.request.urlopen(urllib.request.Request("https://b2b.nap.si/data/" + ad, headers={"Authorization": "bearer " + t["access_token"]}), timeout=120) as c: b = c.read()
        open("si-ham/" + ad, "wb").write(b); print(ad, len(b))
    except Exception as e: print(ad, type(e).__name__, str(e)[:80])
