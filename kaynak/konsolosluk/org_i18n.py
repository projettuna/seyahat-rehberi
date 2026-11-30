# Daimi temsilciliklerin dillere göre tam adı (ad_ceviri.py'den sonra çalıştırın). Anahtar: ad_ceviri.py ORG değeri.
import json, os
L = ["de","fr","nl","es","it","ru","ar","zh","ja"]
N = {  # kuruluşun her dildeki adı, "bei/auprès de/..." kalıbına uyacak biçimde
 "United Nations, New York": ["den Vereinten Nationen, New York","des Nations unies, New York","de Verenigde Naties, New York","las Naciones Unidas, Nueva York","le Nazioni Unite, New York","ООН, Нью-Йорк","الأمم المتحدة، نيويورك","联合国","国際連合"],
 "OSCE": ["der OSZE","de l'OSCE","de OVSE","la OSCE","l'OSCE","ОБСЕ","منظمة الأمن والتعاون في أوروبا","欧安组织","OSCE"],
 "UN Office at Vienna": ["dem Büro der Vereinten Nationen in Wien","de l'Office des Nations unies à Vienne","het VN-bureau in Wenen","la Oficina de las Naciones Unidas en Viena","l'Ufficio delle Nazioni Unite a Vienna","Отделении ООН в Вене","مكتب الأمم المتحدة في فيينا","联合国维也纳办事处","国連ウィーン事務局"],
 "UN Office at Geneva": ["dem Büro der Vereinten Nationen in Genf","de l'Office des Nations unies à Genève","het VN-bureau in Genève","la Oficina de las Naciones Unidas en Ginebra","l'Ufficio delle Nazioni Unite a Ginevra","Отделении ООН в Женеве","مكتب الأمم المتحدة في جنيف","联合国日内瓦办事处","国連ジュネーブ事務局"],
 "European Union": ["der Europäischen Union","de l'Union européenne","de Europese Unie","la Unión Europea","l'Unione europea","Европейском союзе","الاتحاد الأوروبي","欧盟","欧州連合"],
 "NATO": ["der NATO","de l'OTAN","de NAVO","la OTAN","la NATO","НАТО","حلف الناتو","北约","NATO"],
 "Council of Europe": ["dem Europarat","du Conseil de l'Europe","de Raad van Europa","el Consejo de Europa","il Consiglio d'Europa","Совете Европы","مجلس أوروبا","欧洲委员会","欧州評議会"],
 "OECD": ["der OECD","de l'OCDE","de OESO","la OCDE","l'OCSE","ОЭСР","منظمة التعاون الاقتصادي والتنمية","经合组织","OECD"],
 "UNESCO": ["der UNESCO","de l'UNESCO","de UNESCO","la UNESCO","l'UNESCO","ЮНЕСКО","اليونسكو","联合国教科文组织","ユネスコ"],
 "WTO": ["der Welthandelsorganisation","de l'OMC","de WTO","la OMC","l'OMC","ВТО","منظمة التجارة العالمية","世界贸易组织","WTO"],
 "ICAO": ["der ICAO","de l'OACI","de ICAO","la OACI","l'ICAO","ИКАО","منظمة الطيران المدني الدولي","国际民航组织","ICAO"],
 "OIC": ["der Organisation für Islamische Zusammenarbeit","de l'Organisation de la coopération islamique","de Organisatie voor Islamitische Samenwerking","la Organización de Cooperación Islámica","l'Organizzazione della cooperazione islamica","ОИС","منظمة التعاون الإسلامي","伊斯兰合作组织","イスラム協力機構"],
}
T = dict(de="Ständige Vertretung der Türkei bei {s}", fr="Mission permanente de la Türkiye auprès {s}", nl="Permanente Vertegenwoordiging van Turkije bij {s}", es="Misión Permanente de Turquía ante {s}", it="Rappresentanza permanente della Turchia presso {s}", ru="Постоянное представительство Турции при {s}", ar="الوفد الدائم لتركيا لدى {s}", zh="土耳其常驻{s}代表团", ja="{s}トルコ政府代表部")
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
p = os.path.join(D, "yurtdisindaki-turk-temsilcilikleri.json"); d = json.load(open(p, encoding="utf-8")); n = 0
for u in d["ulkeler"]:
    for t in u["temsilcilikler"]:
        if t["tur"] != "Daimi Temsilcilik": continue
        en = t["ad_i18n"]["en"]; key = next(k for k in N if en.endswith(" " + k))
        for i, l in enumerate(L):
            v = N[key][i]
            t["ad_i18n"][l] = T[l].replace("{s}", v).replace("bei dem ", "beim ")
        n += 1
json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("guncellendi:", n)
