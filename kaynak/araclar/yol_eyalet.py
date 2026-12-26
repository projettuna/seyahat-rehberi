"""ABD eyaletleri + DC ve Kanada eyalet/bölgeleri: eyalete göre değişen sürüş kuralları.
Okur veri/yol/eyalet/<US|CA>.json, yazar veri/yol/e-<dil>.json (sayfa yalnız yol ABD'den ya da Kanada'dan geçince indirir).
Sınırlar veri/yol/eyalet-sinir.json (kaynak/yol/eyalet-sinir.py). Kayıtlı olmayan konu yazılmaz; sayfa "kayıtlı değil" der.
Kural metinleri tr ve en eyalet dosyasında; öteki 9 dil kaynak/yol/eyalet-ceviri/<dil>.json'da, İngilizce metnin özetine (sha1) bağlı.
İngilizce metin değişirse eski çeviri kullanılmaz: o satır çevrilene kadar İngilizce gösterilir (eyalet-ceviri-test.py bunu yakalar)."""
import hashlib, json, os, re
KONU = ('hiz', 'alkol', 'sigorta', 'cocuk', 'telefon', 'malzeme', 'sag', 'kis')
_A = ('ey_bas', 'ey_not', 'ey_yok', 'ey_diger') + tuple('ey_' + k for k in KONU)
_U = dict(
    tr=("Geçtiğiniz eyaletlerin kuralları", "Kurallar eyaletten eyalete değişir. Levha her zaman önce gelir.", "Bu konuda kaydımız yok, resmî kaynağa bakın.", "Diğer kurallar", "Hız sınırı", "Alkol sınırı", "Zorunlu sigorta", "Çocuk koltuğu", "Telefon", "Araçta bulunması gerekenler", "Kırmızı ışıkta sağa dönüş", "Kış lastiği ve zincir"),
    en=("Rules of the states and provinces on your way", "Rules differ from state to state. Road signs always come first.", "We have no record on this; check the official source.", "Other rules", "Speed limit", "Alcohol limit", "Required insurance", "Child seats", "Phones", "Equipment you must carry", "Turning right on red", "Winter tyres and chains"),
    de=("Regeln der Bundesstaaten und Provinzen auf Ihrer Strecke", "Die Regeln unterscheiden sich von Staat zu Staat. Verkehrszeichen gehen immer vor.", "Dazu haben wir keinen Eintrag; bitte die amtliche Quelle prüfen.", "Weitere Regeln", "Tempolimit", "Alkoholgrenze", "Pflichtversicherung", "Kindersitz", "Telefon", "Vorgeschriebene Ausrüstung", "Rechtsabbiegen bei Rot", "Winterreifen und Ketten"),
    fr=("Règles des États et provinces traversés", "Les règles changent d’un État à l’autre. La signalisation prime toujours.", "Nous n’avons pas d’information sur ce point ; consultez la source officielle.", "Autres règles", "Limitation de vitesse", "Limite d’alcool", "Assurance obligatoire", "Sièges enfants", "Téléphone", "Équipement obligatoire", "Tourner à droite au rouge", "Pneus hiver et chaînes"),
    nl=("Regels van de staten en provincies op uw route", "De regels verschillen per staat. Verkeersborden gaan altijd voor.", "Hierover hebben we niets vastgelegd; kijk bij de officiële bron.", "Andere regels", "Maximumsnelheid", "Alcohollimiet", "Verplichte verzekering", "Kinderzitje", "Telefoon", "Verplichte uitrusting", "Rechtsaf door rood", "Winterbanden en kettingen"),
    es=("Normas de los estados y provincias de su ruta", "Las normas cambian de un estado a otro. Las señales siempre tienen prioridad.", "No tenemos datos sobre esto; consulte la fuente oficial.", "Otras normas", "Límite de velocidad", "Límite de alcohol", "Seguro obligatorio", "Sillas infantiles", "Teléfono", "Equipamiento obligatorio", "Girar a la derecha en rojo", "Neumáticos de invierno y cadenas"),
    it=("Regole degli stati e delle province sul percorso", "Le regole cambiano da stato a stato. La segnaletica ha sempre la precedenza.", "Su questo non abbiamo dati; consulta la fonte ufficiale.", "Altre regole", "Limite di velocità", "Limite di alcol", "Assicurazione obbligatoria", "Seggiolini per bambini", "Telefono", "Dotazioni obbligatorie", "Svolta a destra col rosso", "Gomme invernali e catene"),
    ru=("Правила штатов и провинций по маршруту", "Правила различаются в разных штатах. Дорожные знаки всегда важнее.", "Об этом у нас нет данных; проверьте в официальном источнике.", "Другие правила", "Ограничение скорости", "Допустимый уровень алкоголя", "Обязательная страховка", "Детские кресла", "Телефон", "Обязательное оснащение", "Поворот направо на красный", "Зимние шины и цепи"),
    ar=("قواعد الولايات والمقاطعات على طريقك", "تختلف القواعد من ولاية إلى أخرى. اللوحات المرورية لها الأولوية دائمًا.", "لا توجد لدينا معلومات عن هذا، راجع المصدر الرسمي.", "قواعد أخرى", "حد السرعة", "حد الكحول", "التأمين الإلزامي", "مقاعد الأطفال", "الهاتف", "المعدات الإلزامية", "الانعطاف يمينًا عند الإشارة الحمراء", "إطارات الشتاء والسلاسل"),
    ja=("ルート上の州・準州の交通ルール", "ルールは州ごとに異なります。標識が常に優先されます。", "この項目の登録はありません。公式情報をご確認ください。", "その他のルール", "制限速度", "飲酒の基準値", "加入が必要な保険", "チャイルドシート", "携帯電話", "車に備える義務があるもの", "赤信号での右折", "冬用タイヤとチェーン"),
    zh=("路线途经各州和省的交通规则", "各州规定不同。始终以交通标志为准。", "此项没有记录，请查看官方来源。", "其他规定", "限速", "酒精限值", "强制保险", "儿童安全座椅", "手机", "车上必备物品", "红灯右转", "冬季轮胎和防滑链"))
assert all(len(v) == len(_A) for v in _U.values())
U = {l: dict(zip(_A, v)) for l, v in _U.items()}

# hiç kaydı olmayan bölgelerin resmî sürücü sayfası (26.12.2026)
RESMI = {'US-IL': ('Illinois Secretary of State', 'https://www.ilsos.gov/'), 'US-NH': ('New Hampshire DMV', 'https://www.dmv.nh.gov/'),
         'CA-NT': ('Northwest Territories: Driver and Vehicle Services', 'https://www.idmv.inf.gov.nt.ca/'),
         'CA-PE': ('Prince Edward Island: Driver’s Handbook', 'https://www.princeedwardisland.ca/en/publication/drivers-handbook'),
         'CA-YT': ('Yukon Driver’s Basic Handbook', 'https://yukon.ca/en/yukon-drivers-basic-handbook')}

def resmi(k, v):
    """Bölgenin genel resmî bağlantısı: elle yazılan ya da kayıtlarındaki el kitabı, yoksa ilk kaynağın alan adı"""
    if k in RESMI: return list(RESMI[k])
    q = [v[x]['kaynak'] for x in KONU if x in v]
    for y in q:
        if re.search(r'manual|handbook|guide', y['ad'] + ' ' + y['url'], re.I): return [y['ad'], y['url']]
    u = '/'.join(q[0]['url'].split('/')[:3]) + '/'
    return [u.split('/')[2].removeprefix('www.'), u]

def ozet(en):
    return hashlib.sha1(en.encode()).hexdigest()[:10]

def yaz(R, diller):
    ulke = {}
    for c in ('US', 'CA'):
        f = f'{R}/veri/yol/eyalet/{c}.json'
        if os.path.exists(f): ulke.update({f'{c}-{k}': v for k, v in json.load(open(f, encoding='utf-8'))['eyalet'].items()})
    for k in RESMI: ulke.setdefault(k, {})
    bek = json.load(open(f'{R}/veri/yol/ikinci-okuma.json', encoding='utf-8'))['eyalet']
    for l in diller:
        o = {}; cv = {}
        if l not in ('tr', 'en'): cv = json.load(open(f'{R}/kaynak/yol/eyalet-ceviri/{l}.json', encoding='utf-8'))
        def satir(x):  # [metin, [kaynak]] ; üçüncü öğe 1: çevirisi yok, İngilizce
            m = x['metin']; t = m.get(l) if l in ('tr', 'en') else cv.get(ozet(m['en']))
            return [t or m['en'], [x['kaynak']['ad'], x['kaynak']['url'], x['kontrol']]] + ([] if t else [1])
        for k, v in ulke.items():
            gizli = bek.get(k, [])
            o[k] = {konu: satir(v[konu]) for konu in KONU if konu in v and konu not in gizli}
            o[k]['_'] = resmi(k, v)
            y = {konu: [v[konu]['kaynak']['ad'], v[konu]['kaynak']['url']] for konu in gizli if konu in v}
            if y: o[k]['y'] = y
        json.dump(o, open(f'{R}/veri/yol/e-{l}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    return len(ulke)
