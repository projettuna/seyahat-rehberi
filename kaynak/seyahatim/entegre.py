# Seyahatim modülünü rehber kabuğuna ekler. Tekrar çalıştırılabilir (idempotent): zaten varsa dokunmaz.
# Kullanım: python3 entegre.py /mnt/project-files/rehber/kaynak
import json, re, sys, os
R = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/rehber/kaynak'
def rw(p, f):
    s = open(p, encoding='utf8').read(); t = f(s)
    if t != s: open(p, 'w', encoding='utf8').write(t); print('güncellendi', os.path.basename(p))
# build.js: MODULES girişi
def bjs(s):
    if "'seyahatim'" in s: return s
    return re.sub(r"(const MODULES = \{\n)", r"\1  'seyahatim':   {ad: 'Seyahatim', bolum: 'uyarilar', dosya: P + 'seyahatim/seyahatim.html'},\n", s, count=1)
rw(R + '/build.js', bjs)
# shell.html: SECTIONS, DEF_SUB, MODLANG, pwa.js
def sh(s):
    if 'k:"seyahatim"' not in s:
        s = s.replace('    {k:"tavsiye",', '    {k:"seyahatim", ad:"Seyahatim: seyahatinize özel uyarılar", d:"Ülkeyi, tarihleri ve nasıl gideceğinizi girin; vize, hükümetlerin seyahat uyarıları, sınır kapıları, hava, grev ve nöbetçinin bulduğu resmî değişiklikler tek ekranda. İsterseniz bildirim ve konum; bilgileriniz yalnızca cihazınızda.", s:"live", mod:"seyahatim"},\n    {k:"tavsiye",', 1)
    if '"seyahatim":""' not in s:
        s = s.replace('const DEF_SUB = {', 'const DEF_SUB = {"seyahatim":"",', 1)
    if '"seyahatim":{"*":ALL}' not in s:
        s = s.replace('const MODLANG = {', 'const MODLANG = {"seyahatim":{"*":ALL}, ', 1)
    # Üst sayfada viewport yoksa telefonlar sayfayı 980 px genişlikte çizer (yalnızca iframe srcdoc içinde vardı).
    head = s[:s.find('<style')] if '<style' in s else s[:3000]
    if 'name="viewport"' not in head:
        s = '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' + s
    if 'apple-mobile-web-app-capable' not in s and '<link rel="manifest"' in s:
        s = re.sub(r'(<link rel="manifest"[^>]*>)', r'\1\n<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="VeroTrip">', s, count=1)
    if '/pwa.js' not in s:
        s = s.rstrip('\n') + '\n<script src="/pwa.js" defer></script>\n'
    return s
rw(R + '/shell.html', sh)
# yapi.json: uyarilar > uyari grubunun başına
def ya(s):
    y = json.loads(s)
    for b in y['bolumler']:
        for g in b['gruplar']:
            if 'seyahatim' in g['ozellik']: return s
    for b in y['bolumler']:
        if b['id'] == 'uyarilar':
            b['gruplar'][0]['ozellik'].insert(0, 'seyahatim')
    return json.dumps(y, ensure_ascii=False, indent=1) + '\n'
rw(R + '/yapi.json', ya)
F = {
 'en': ["My trips: alerts for your trip", "Enter the country, dates and how you travel; visa, government travel advice, border crossings, weather, strikes and newly found official changes on one screen. Optional notifications and location; your data stays on your device."],
 'de': ["Meine Reisen: Hinweise für Ihre Reise", "Land, Daten und Verkehrsmittel eingeben; Visum, Reisehinweise der Regierungen, Grenzübergänge, Wetter, Streiks und neu gefundene amtliche Änderungen auf einem Bildschirm. Benachrichtigungen und Standort optional; Ihre Daten bleiben auf Ihrem Gerät."],
 'fr': ["Mes voyages : alertes pour votre voyage", "Indiquez le pays, les dates et le moyen de transport ; visa, conseils des gouvernements, postes-frontières, météo, grèves et nouveaux changements officiels sur un seul écran. Notifications et localisation facultatives ; vos données restent sur votre appareil."],
 'nl': ["Mijn reizen: meldingen voor uw reis", "Vul land, data en vervoer in; visum, reisadviezen, grensovergangen, weer, stakingen en nieuwe officiële wijzigingen op één scherm. Meldingen en locatie optioneel; uw gegevens blijven op uw apparaat."],
 'es': ["Mis viajes: avisos para su viaje", "Indique país, fechas y medio de transporte; visado, avisos de los gobiernos, pasos fronterizos, meteorología, huelgas y nuevos cambios oficiales en una pantalla. Notificaciones y ubicación opcionales; sus datos se quedan en su dispositivo."],
 'it': ["I miei viaggi: avvisi per il vostro viaggio", "Inserite paese, date e mezzo; visto, avvisi dei governi, valichi, meteo, scioperi e nuove modifiche ufficiali in un'unica schermata. Notifiche e posizione facoltative; i dati restano sul vostro dispositivo."],
 'ru': ["Мои поездки: предупреждения для вашей поездки", "Укажите страну, даты и транспорт: виза, рекомендации правительств, пункты пропуска, погода, забастовки и новые официальные изменения на одном экране. Уведомления и геолокация по желанию; данные остаются на устройстве."],
 'ar': ["رحلاتي: تنبيهات خاصة برحلتك", "أدخل البلد والتواريخ ووسيلة السفر؛ التأشيرة ونصائح الحكومات والمعابر والطقس والإضرابات والتغييرات الرسمية الجديدة في شاشة واحدة. الإشعارات والموقع اختيارية؛ تبقى بياناتك على جهازك."],
 'zh': ["我的行程：专属行程提醒", "填写国家、日期和出行方式；签证、各国政府建议、边境口岸、天气、罢工和新发现的官方变更集中在一个页面。通知和定位可选；数据仅保存在您的设备上。"],
 'ja': ["マイ旅行：あなたの旅行への注意情報", "国、日程、移動手段を入力すると、ビザ、各国政府の渡航情報、国境検問所、天気、ストライキ、新たな公式の変更を1画面で確認できます。通知と位置情報は任意。データは端末内にのみ保存されます。"]}
for l, v in F.items():
    p = R + '/ceviri/' + l + '.json'
    def cv(s, v=v):
        c = json.loads(s)
        if 'seyahatim' in c.get('f', {}): return s
        c.setdefault('f', {})['seyahatim'] = v
        return json.dumps(c, ensure_ascii=False, indent=1) + '\n'
    rw(p, cv)
