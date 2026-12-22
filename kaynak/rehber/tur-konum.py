#!/usr/bin/env python3
"""tur-konum.json tablosunu app/vt.kaynak.js içindeki KONUM sabitine yazar.
Kullanım: python3 kaynak/rehber/tur-konum.py [--kontrol]
Tablo: "ISO:bölge kimliği" → {g: GetYourGuide konum sayfası, gy: yemek turu sayfası, v: Viator konumu (Ad/dNNN) ya da false}.
g yoksa o şehirde GetYourGuide bağlantısı çizilmez. v false ise Viator bağlantısı çizilmez; v hiç yoksa ülke adıyla aranır.
Yeni şehir eklerken: GetYourGuide'ın şehir sayfasını açıp ülkesini ve turların o şehirden kalktığını gör, sonra buraya yaz.
Kaynak listeler: kaynak/kalite/ortak-konum.js (GetYourGuide site haritası)."""
import json, os, re, sys
K = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(K, "..", "..", "app", "vt.kaynak.js")
S = json.load(open(os.path.join(K, "tur-konum.json"), encoding="utf-8"))["sehir"]
o = {}
for k, x in sorted(S.items()):
    y = {}
    if x.get("g"):
        assert re.fullmatch(r"[a-z0-9-]+-l\d+", x["g"]), k
        y["g"] = x["g"]
        if x.get("gy"):
            assert x["gy"] in (x["g"] + "/food-drinks-tc103", x["g"] + "/street-food-tc248"), (k, x["gy"])
            y["y"] = 1 if x["gy"].endswith("tc103") else 2
    if x.get("v"):
        assert re.fullmatch(r"[A-Za-z0-9-]+/d\d+", x["v"]), k
        y["v"] = x["v"]
    elif x.get("v") is False or not x.get("g"): y["v"] = 0
    o[k] = y
yeni = "const KONUM = " + json.dumps(o, ensure_ascii=False, separators=(",", ":")) + ";\n"
s = open(V, encoding="utf-8").read()
i = s.find("const KONUM = "); j = s.index("\n", i) + 1 if i >= 0 else 0
if i < 0: i = j = s.index("const gqU = ")
if "--kontrol" in sys.argv: sys.exit(0 if s[i:j] == yeni else "KONUM güncel değil: python3 kaynak/rehber/tur-konum.py")
open(V, "w", encoding="utf-8").write(s[:i] + yeni + s[j:]); print("ok", len(o), "şehir,", sum("g" in x for x in o.values()), "GetYourGuide,", sum(bool(x.get("v")) for x in o.values()), "Viator")
