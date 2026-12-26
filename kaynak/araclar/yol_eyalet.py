"""ABD eyaletleri + DC ve Kanada eyalet/bölgeleri: eyalete göre değişen sürüş kuralları.
Okur veri/yol/eyalet/<US|CA>.json, yazar veri/yol/e-<dil>.json (sayfa yalnız yol ABD'den ya da Kanada'dan geçince indirir).
Sınırlar veri/yol/eyalet-sinir.json (kaynak/yol/eyalet-sinir.py). Kayıtlı olmayan konu yazılmaz; sayfa "kayıtlı değil" der.
Kural metinleri tr ve en; öteki 9 dilde İngilizce gösterilir, konu başlıkları 11 dildedir."""
import json, os
KONU = ('hiz', 'alkol', 'sigorta', 'cocuk', 'telefon', 'malzeme', 'sag', 'kis')
_A = ('ey_bas', 'ey_not', 'ey_yok') + tuple('ey_' + k for k in KONU)
_U = dict(
    tr=("Geçtiğiniz eyaletlerin kuralları", "Kurallar eyaletten eyalete değişir. Levha her zaman önce gelir.", "Bu konuda henüz kaydımız yok", "Hız sınırı", "Alkol sınırı", "Zorunlu sigorta", "Çocuk koltuğu", "Telefon", "Araçta bulunması gerekenler", "Kırmızı ışıkta sağa dönüş", "Kış lastiği ve zincir"),
    en=("Rules of the states and provinces on your way", "Rules differ from state to state. Road signs always come first.", "We have no record on this yet", "Speed limit", "Alcohol limit", "Required insurance", "Child seats", "Phones", "Equipment you must carry", "Turning right on red", "Winter tyres and chains"),
    de=("Regeln der Bundesstaaten und Provinzen auf Ihrer Strecke", "Die Regeln unterscheiden sich von Staat zu Staat. Verkehrszeichen gehen immer vor.", "Dazu haben wir noch keinen Eintrag", "Tempolimit", "Alkoholgrenze", "Pflichtversicherung", "Kindersitz", "Telefon", "Vorgeschriebene Ausrüstung", "Rechtsabbiegen bei Rot", "Winterreifen und Ketten"),
    fr=("Règles des États et provinces traversés", "Les règles changent d’un État à l’autre. La signalisation prime toujours.", "Nous n’avons pas encore d’information sur ce point", "Limitation de vitesse", "Limite d’alcool", "Assurance obligatoire", "Sièges enfants", "Téléphone", "Équipement obligatoire", "Tourner à droite au rouge", "Pneus hiver et chaînes"),
    nl=("Regels van de staten en provincies op uw route", "De regels verschillen per staat. Verkeersborden gaan altijd voor.", "Hierover hebben we nog niets vastgelegd", "Maximumsnelheid", "Alcohollimiet", "Verplichte verzekering", "Kinderzitje", "Telefoon", "Verplichte uitrusting", "Rechtsaf door rood", "Winterbanden en kettingen"),
    es=("Normas de los estados y provincias de su ruta", "Las normas cambian de un estado a otro. Las señales siempre tienen prioridad.", "Todavía no tenemos datos sobre esto", "Límite de velocidad", "Límite de alcohol", "Seguro obligatorio", "Sillas infantiles", "Teléfono", "Equipamiento obligatorio", "Girar a la derecha en rojo", "Neumáticos de invierno y cadenas"),
    it=("Regole degli stati e delle province sul percorso", "Le regole cambiano da stato a stato. La segnaletica ha sempre la precedenza.", "Su questo non abbiamo ancora dati", "Limite di velocità", "Limite di alcol", "Assicurazione obbligatoria", "Seggiolini per bambini", "Telefono", "Dotazioni obbligatorie", "Svolta a destra col rosso", "Gomme invernali e catene"),
    ru=("Правила штатов и провинций по маршруту", "Правила различаются в разных штатах. Дорожные знаки всегда важнее.", "Об этом у нас пока нет данных", "Ограничение скорости", "Допустимый уровень алкоголя", "Обязательная страховка", "Детские кресла", "Телефон", "Обязательное оснащение", "Поворот направо на красный", "Зимние шины и цепи"),
    ar=("قواعد الولايات والمقاطعات على طريقك", "تختلف القواعد من ولاية إلى أخرى. اللوحات المرورية لها الأولوية دائمًا.", "لا توجد لدينا معلومات عن هذا بعد", "حد السرعة", "حد الكحول", "التأمين الإلزامي", "مقاعد الأطفال", "الهاتف", "المعدات الإلزامية", "الانعطاف يمينًا عند الإشارة الحمراء", "إطارات الشتاء والسلاسل"),
    ja=("ルート上の州・準州の交通ルール", "ルールは州ごとに異なります。標識が常に優先されます。", "この項目はまだ登録がありません", "制限速度", "飲酒の基準値", "加入が必要な保険", "チャイルドシート", "携帯電話", "車に備える義務があるもの", "赤信号での右折", "冬用タイヤとチェーン"),
    zh=("路线途经各州和省的交通规则", "各州规定不同。始终以交通标志为准。", "此项暂无记录", "限速", "酒精限值", "强制保险", "儿童安全座椅", "手机", "车上必备物品", "红灯右转", "冬季轮胎和防滑链"))
assert all(len(v) == len(_A) for v in _U.values())
U = {l: dict(zip(_A, v)) for l, v in _U.items()}

def yaz(R, diller):
    ulke = {}
    for c in ('US', 'CA'):
        f = f'{R}/veri/yol/eyalet/{c}.json'
        if os.path.exists(f): ulke.update({f'{c}-{k}': v for k, v in json.load(open(f, encoding='utf-8'))['eyalet'].items()})
    for l in diller:
        d = l if l == 'tr' else 'en'
        o = {k: {konu: [v[konu]['metin'][d], [v[konu]['kaynak']['ad'], v[konu]['kaynak']['url'], v[konu]['kontrol']]] for konu in KONU if konu in v} for k, v in ulke.items()}
        json.dump(o, open(f'{R}/veri/yol/e-{l}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    return len(ulke)
