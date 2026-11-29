#!/usr/bin/env python3
"""Hukuk metinlerini ../metinler.json olarak birleştirir. Çalıştır: python3 yap.py
seo/kaynak/uret.js bu dosyayı okuyup /<dil>/gizlilik/ ve /<dil>/kosullar/ sayfalarını üretir,
ayrıca çerez sayfasındaki yurt dışı aktarım paragrafını 'cerez_aktarim' ile değiştirir."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tr_en import TR, EN
from ceviri_1 import DE, FR, NL, ES
from ceviri_2 import IT, RU, AR, ZH, JA

# Çerez sayfasının 2. paragrafı (eskisi aktarımı "açık rızaya dayanır" diye risk bilgisi vermeden anlatıyordu;
# KVKK md. 9/6-a açık rızanın muhtemel riskler bildirilerek alınmasını şart koşar).
AKTARIM = {
 "tr": "Google Analytics verileri Google Ireland Ltd. ve Google LLC tarafından işlenir ve yurt dışına (ABD dahil) aktarılır. Bu ülkeler için Türk hukukunda yeterlilik kararı bulunmaması durumunda verileriniz Türkiye'deki kadar korunmayabilir, o ülkenin makamları verilere erişebilir ve haklarınızı orada kullanmanız zorlaşabilir. \"Kabul et\"i seçerek bu riskleri bilerek işlemeye ve aktarıma açık rıza vermiş olursunuz (KVKK md. 5/1 ve 9/6-a, GDPR md. 6/1-a); rızanızı aşağıdaki düğmeyle her zaman geri alabilirsiniz. Ayrıntılar gizlilik metnindedir.",
 "en": "Google Analytics data is processed by Google Ireland Ltd. and Google LLC and transferred abroad (including to the USA). Where Turkish law has no adequacy decision for these countries, your data may not be protected as well as in Turkey, authorities there may access it and it may be harder to exercise your rights there. By choosing \"Accept\" you give explicit consent to this processing and transfer knowing these risks (KVKK Art. 5(1) and 9(6)(a), GDPR Art. 6(1)(a)); you can withdraw it at any time with the button below. Details are in the privacy notice.",
 "de": "Die Daten von Google Analytics werden von Google Ireland Ltd. und Google LLC verarbeitet und ins Ausland (auch in die USA) übermittelt. Besteht dafür nach türkischem Recht kein Angemessenheitsbeschluss, sind Ihre Daten dort möglicherweise weniger geschützt, Behörden können darauf zugreifen und die Ausübung Ihrer Rechte kann schwieriger sein. Mit \"Akzeptieren\" willigen Sie in Kenntnis dieser Risiken ausdrücklich in Verarbeitung und Übermittlung ein (KVKK Art. 5 Abs. 1 und Art. 9 Abs. 6 lit. a, DSGVO Art. 6 Abs. 1 lit. a); Sie können dies jederzeit mit der Schaltfläche unten widerrufen. Einzelheiten in den Datenschutzhinweisen.",
 "fr": "Les données de Google Analytics sont traitées par Google Ireland Ltd. et Google LLC et transférées à l’étranger (y compris aux États-Unis). En l’absence de décision d’adéquation en droit turc pour ces pays, vos données peuvent y être moins protégées, les autorités peuvent y accéder et l’exercice de vos droits peut être plus difficile. En choisissant « Accepter », vous consentez explicitement à ce traitement et à ce transfert en connaissance de ces risques (KVKK art. 5/1 et 9/6-a, RGPD art. 6, par. 1, a) ; vous pouvez retirer ce consentement à tout moment avec le bouton ci-dessous. Détails dans la notice de confidentialité.",
 "nl": "Gegevens van Google Analytics worden verwerkt door Google Ireland Ltd. en Google LLC en naar het buitenland (ook de VS) doorgegeven. Zonder adequaatheidsbesluit naar Turks recht zijn uw gegevens daar mogelijk minder beschermd, kunnen autoriteiten er toegang toe krijgen en is het uitoefenen van uw rechten lastiger. Met \"Accepteren\" geeft u, met kennis van deze risico’s, uitdrukkelijk toestemming voor verwerking en doorgifte (KVKK art. 5 lid 1 en 9 lid 6 a, AVG art. 6 lid 1 a); u kunt die altijd intrekken met de knop hieronder. Zie de privacyverklaring.",
 "es": "Los datos de Google Analytics los tratan Google Ireland Ltd. y Google LLC y se transfieren al extranjero (incluido EE. UU.). Si el derecho turco no tiene una decisión de adecuación para esos países, sus datos pueden estar menos protegidos, las autoridades pueden acceder a ellos y ejercer sus derechos puede ser más difícil. Al elegir «Aceptar» consiente explícitamente este tratamiento y transferencia conociendo estos riesgos (KVKK art. 5.1 y 9.6.a, RGPD art. 6.1.a); puede retirarlo en cualquier momento con el botón de abajo. Más detalles en la política de privacidad.",
 "it": "I dati di Google Analytics sono trattati da Google Ireland Ltd. e Google LLC e trasferiti all’estero (anche negli USA). In assenza di una decisione di adeguatezza secondo il diritto turco, i suoi dati potrebbero essere meno protetti, le autorità potrebbero accedervi ed esercitare i suoi diritti potrebbe essere più difficile. Scegliendo «Accetta» presta consenso esplicito a questo trattamento e trasferimento conoscendo tali rischi (KVKK art. 5, c. 1 e art. 9, c. 6, lett. a; GDPR art. 6, par. 1, lett. a); può revocarlo in qualsiasi momento con il pulsante qui sotto. Dettagli nell’informativa privacy.",
 "ru": "Данные Google Analytics обрабатываются Google Ireland Ltd. и Google LLC и передаются за рубеж (в том числе в США). Если по праву Турции для этих стран нет решения об адекватности, ваши данные там могут быть защищены хуже, местные органы могут получить к ним доступ, а реализовать права может быть сложнее. Выбирая «Принять», вы даёте явное согласие на такую обработку и передачу, зная об этих рисках (KVKK ст. 5 ч. 1 и ст. 9 ч. 6 п. a, GDPR ст. 6 ч. 1 п. a); его можно отозвать в любой момент кнопкой ниже. Подробнее — в уведомлении о конфиденциальности.",
 "ar": "تعالج Google Ireland Ltd. وGoogle LLC بيانات Google Analytics وتُنقل إلى الخارج (بما في ذلك الولايات المتحدة). في غياب قرار كفاية بموجب القانون التركي لهذه الدول قد تكون بياناتك أقل حماية، وقد تصل إليها السلطات هناك، وقد يصعب عليك ممارسة حقوقك. باختيار «قبول» تمنح موافقة صريحة على هذه المعالجة والنقل مع علمك بهذه المخاطر (KVKK المادة 5/1 و9/6-أ، GDPR المادة 6/1-أ)، ويمكنك سحبها في أي وقت بالزر أدناه. التفاصيل في إشعار الخصوصية.",
 "zh": "Google Analytics 的数据由 Google Ireland Ltd. 和 Google LLC 处理，并传输至境外（包括美国）。如果土耳其法律未就这些国家作出充分性认定，您的数据在当地可能得不到同等保护，当地机关可能访问这些数据，您行使权利也可能更困难。选择“接受”即表示您在知悉上述风险的情况下明确同意该处理和传输（KVKK 第 5 条第 1 款及第 9 条第 6 款 a 项，GDPR 第 6 条第 1 款 a 项）；您可随时通过下方按钮撤回。详见隐私说明。",
 "ja": "Google Analytics のデータは Google Ireland Ltd. と Google LLC が取り扱い、国外（米国を含む）に移転されます。トルコ法上これらの国に十分性認定がない場合、データが同等に保護されない、現地当局がアクセスする可能性がある、権利を行使しにくいといったおそれがあります。「同意する」を選ぶと、これらのリスクを理解した上でこの取扱いと移転に明示的に同意したことになります（KVKK 第 5 条第 1 項・第 9 条第 6 項 a、GDPR 第 6 条第 1 項 a）。下のボタンでいつでも撤回できます。詳しくはプライバシー通知をご覧ください。",
}

out = {"_not": "Hukuk departmanı. Kaynak: hukuk/kaynak/*.py, yap.py ile üretilir; elle düzenleme. Bağlayıcı metin Türkçedir.",
       "guncelleme": "2026-11-29"}
for l, d in [("tr", TR), ("en", EN), ("de", DE), ("fr", FR), ("nl", NL), ("es", ES), ("it", IT), ("ru", RU), ("ar", AR), ("zh", ZH), ("ja", JA)]:
    d = dict(d); d["cerez_aktarim"] = AKTARIM[l]
    for k in ("gizlilik", "kosullar"):
        assert len(d[k]["bolumler"]) == len(TR[k]["bolumler"]), (l, k)
    out[l] = d
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "metinler.json")
with open(p, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("ok", p)
