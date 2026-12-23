#!/usr/bin/env python3
"""AB Komisyonu konsolosluk Excel'lerinden (2025 ve 2024) schengen-ret.json üretir (22.12.2026). openpyxl gerekir, yılda bir çalışır.
Kaynak sayfa: https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/eu-visa-policy/statistics-short-stay-visas_en (CC BY 4.0)
Kullanım: python3 -I schengen_ret_veri.py <2025.xlsx> <2024.xlsx> <cikti.json>
Satır: [Schengen ülkesi, başvuru, verilen (uniform+LTV), verilmeyen, 2024 ret oranı (binde) ya da null, [[şehir, başvuru, verilen, verilmeyen], …]]"""
import json, sys, collections, openpyxl
S = dict(zip("Austria,Belgium,Bulgaria,Croatia,Czech Republic,Denmark,Estonia,Finland,France,Germany,Greece,Hungary,Iceland,Italy,Latvia,Lithuania,Luxembourg,Malta,Netherlands,Norway,Poland,Portugal,Romania,Slovakia,Slovenia,Spain,Sweden,Switzerland".split(','),
             "AT BE BG HR CZ DK EE FI FR DE GR HU IS IT LV LT LU MT NL NO PL PT RO SK SI ES SE CH".split()))
C = {a: b for b, a in (x.split('=') for x in """AL=ALBANIA|DZ=ALGERIA|AD=ANDORRA|AO=ANGOLA|AR=ARGENTINA|AM=ARMENIA|AU=AUSTRALIA|AT=AUSTRIA|AZ=AZERBAIJAN|BH=BAHRAIN|BD=BANGLADESH|BY=BELARUS|BE=BELGIUM|BJ=BENIN|BO=BOLIVIA|BA=BOSNIA AND HERZEGOVINA|BW=BOTSWANA|BR=BRAZIL|BG=BULGARIA|BF=BURKINA FASO|BI=BURUNDI|KH=CAMBODIA|CM=CAMEROON|CA=CANADA|CV=CAPE VERDE|CF=CENTRAL AFRICAN REPUBLIC|TD=CHAD|CL=CHILE|CN=CHINA|CO=COLOMBIA|KM=COMOROS|CG=CONGO (BRAZZAVILLE)|CD=CONGO (DEMOCRATIC REPUBLIC)|CR=COSTA RICA|CI=COTE D'IVOIRE|HR=CROATIA|CU=CUBA|CY=CYPRUS|CZ=CZECH REPUBLIC|DK=DENMARK|DJ=DJIBOUTI|DO=DOMINICAN REPUBLIC|EC=ECUADOR|EG=EGYPT|SV=EL SALVADOR|GQ=EQUATORIAL GUINEA|ER=ERITREA|EE=ESTONIA|ET=ETHIOPIA|FI=FINLAND|FR=FRANCE|GA=GABON|GE=GEORGIA|DE=GERMANY|GH=GHANA|GR=GREECE|GT=GUATEMALA|GN=GUINEA|GW=GUINEA-BISSAU|HT=HAITI|HN=HONDURAS|HK=HONG KONG S.A.R.|HU=HUNGARY|IS=ICELAND|IN=INDIA|ID=INDONESIA|IR=IRAN|IQ=IRAQ|IE=IRELAND|IL=ISRAEL|IT=ITALY|JM=JAMAICA|JP=JAPAN|JO=JORDAN|KZ=KAZAKHSTAN|KE=KENYA|XK=KOSOVO|KW=KUWAIT|KG=KYRGYZSTAN|LA=LAOS|LV=LATVIA|LB=LEBANON|LR=LIBERIA|LY=LIBYA|LT=LITHUANIA|LU=LUXEMBOURG|MO=MACAO S.A.R.|MG=MADAGASCAR|MY=MALAYSIA|ML=MALI|MT=MALTA|MR=MAURITANIA|MU=MAURITIUS|MX=MEXICO|MD=MOLDOVA|MC=MONACO|MN=MONGOLIA|ME=MONTENEGRO|MA=MOROCCO|MZ=MOZAMBIQUE|MM=MYANMAR|NA=NAMIBIA|NP=NEPAL|NL=NETHERLANDS|NZ=NEW ZEALAND|NI=NICARAGUA|NE=NIGER|NG=NIGERIA|MK=NORTH MACEDONIA|NO=NORWAY|OM=OMAN|PK=PAKISTAN|PS=PALESTINIAN AUTHORITY|PA=PANAMA|PY=PARAGUAY|PE=PERU|PH=PHILIPPINES|PL=POLAND|PT=PORTUGAL|QA=QATAR|RO=ROMANIA|RU=RUSSIAN FEDERATION|RW=RWANDA|LC=SAINT LUCIA|SM=SAN MARINO|ST=SAO TOME AND PRINCIPE|SA=SAUDI ARABIA|SN=SENEGAL|RS=SERBIA|SL=SIERRA LEONE|SG=SINGAPORE|SK=SLOVAKIA|SI=SLOVENIA|ZA=SOUTH AFRICA|KR=SOUTH KOREA|ES=SPAIN|LK=SRI LANKA|SD=SUDAN|SR=SURINAME|SE=SWEDEN|CH=SWITZERLAND|SY=SYRIA|TW=TAIWAN|TJ=TAJIKISTAN|TZ=TANZANIA|TH=THAILAND|TL=TIMOR-LESTE|TG=TOGO|TT=TRINIDAD AND TOBAGO|TN=TUNISIA|TM=TURKMENISTAN|TR=TÜRKIYE|UG=UGANDA|UA=UKRAINE|AE=UNITED ARAB EMIRATES|GB=UNITED KINGDOM|UY=URUGUAY|US=USA|UZ=UZBEKISTAN|VU=VANUATU|VE=VENEZUELA|VN=VIETNAM|ZM=ZAMBIA|ZW=ZIMBABWE""".split('|'))}
def oku(f):
    o = collections.OrderedDict(); t = [0, 0, 0]; resmi = None
    for r in openpyxl.load_workbook(f, data_only=True)['Data for consulates'].iter_rows(min_row=2, values_only=True):
        if str(r[0] or '').startswith('Total worldwide') or str(r[1] or '').startswith('Total worldwide') or str(r[2] or '').startswith('Total worldwide'): resmi = (r[8], r[9] + r[12], r[13])
        if not (r[0] and r[1]) or r[0] not in S: continue
        a, v, n = int(r[8] or 0), int((r[9] or 0) + (r[12] or 0)), int(r[13] or 0)
        t = [t[0] + a, t[1] + v, t[2] + n]
        if a or v or n: o.setdefault((C[r[1].strip()], S[r[0]]), []).append([str(r[2]).strip(), a, v, n])
    assert resmi and (t[0], t[2]) == (resmi[0], resmi[2]), (t, resmi)   # resmî genel toplamla aynı olmalı
    return o, t
Y, ty = oku(sys.argv[1]); E, te = oku(sys.argv[2]); k = {}
for (c, s), g in Y.items():
    x = [sum(q[i] for q in g) for i in (1, 2, 3)]; e = E.get((c, s)); es = None
    # Bulgaristan ve Romanya 2024'te yılın yalnız bir bölümünde bu tabloda: karşılaştırılmaz. İki yılda da en az 100 karar şart.
    if e and s not in ('BG', 'RO'):
        ev, en = sum(q[2] for q in e), sum(q[3] for q in e)
        if ev + en >= 100 and x[1] + x[2] >= 100: es = round(1000 * en / (ev + en), 1)
    k.setdefault(c, []).append([s, *x, es, sorted(g, key=lambda q: -q[1])])
for c in k: k[c].sort(key=lambda q: -q[1])
json.dump({'yil': 2025, 'toplam': ty, 'k': dict(sorted(k.items()))}, open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(k), 'ülke', ty, te)
