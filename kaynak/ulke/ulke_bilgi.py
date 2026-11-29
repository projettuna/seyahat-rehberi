# Ülke sayfaları için ek bilgi (tasarım thread'inin ulke-ozet.js'i okur). Yalnızca resmî kaynaktan doğrulanan alanlar.
# Çıktı: ../ulke-bilgi.json  {"GR":{"para":"EUR","acil":"112","kaynak":[[ad,url]],"son_kontrol":...}}
# Priz tipi bilinçli olarak YOK: bulunan resmî liste (ABD ITA, Electric Current Worldwide) çok eski (Burma, Swaziland, 220/380 V); güncel resmî kaynak bulununca eklenecek.
import json, os
D = os.path.dirname(os.path.abspath(__file__))
K = "2026-11-29"
AB = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split()
EURO = "AT BE BG HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES".split()  # 21 üye (ECB, Bulgaristan 01.01.2026)
assert len(AB) == 27 and len(EURO) == 21 and set(EURO) <= set(AB)
KYR = {"112": ["Avrupa Komisyonu, Your Europe: Acil durumlar (112 tüm AB ülkelerinde ücretsiz)", "https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/"],
       "euro": ["Avrupa Merkez Bankası, Bulgaristan avroya geçti (avro alanı 21 ülke)", "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html"]}
out = {}
for c in AB:
    r = {"acil": "112", "kaynak": [KYR["112"]], "son_kontrol": K}
    if c in EURO: r["para"] = "EUR"; r["kaynak"].append(KYR["euro"])
    out[c] = r
json.dump({"_not": "Yalnız doğrulanmış alanlar; olmayan alanı gizle. acil: AB'de 112 (bazı ülkelerde ulusal numaralar da var). para: ISO 4217 kodu, şimdilik yalnız avro alanı.", "son_kontrol": K, "ulkeler": out},
          open(os.path.join(D, "..", "ulke-bilgi.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(out), "ülke")
