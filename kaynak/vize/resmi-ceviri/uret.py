# Dışişleri (Türk vatandaşları) resmî metin çevirileri -> <repo>/veri/mfa-ceviri/<dil>.json
# Her çeviri, çevrildiği Türkçe metnin özetiyle (h) saklanır. Dışişleri metni değişirse özet tutmaz
# ve site o ülkenin çevirisini göstermez (eski çeviri yeni kuralın yerine geçmesin). İçerik, 30.11.2026.
import json, sys, os
D = os.path.dirname(os.path.abspath(__file__))
REPO = sys.argv[1] if len(sys.argv) > 1 else "."
LANGS = "en de fr nl es it ru ar zh ja".split()
UI = {
 "en": ["Translation of the Turkish Ministry of Foreign Affairs text", "Source: Ministry of Foreign Affairs (Turkish)"],
 "de": ["Übersetzung des Textes des türkischen Außenministeriums", "Quelle: Außenministerium (Türkisch)"],
 "fr": ["Traduction du texte du ministère turc des Affaires étrangères", "Source : ministère des Affaires étrangères (turc)"],
 "nl": ["Vertaling van de tekst van het Turkse ministerie van Buitenlandse Zaken", "Bron: ministerie van Buitenlandse Zaken (Turks)"],
 "es": ["Traducción del texto del Ministerio de Asuntos Exteriores de Turquía", "Fuente: Ministerio de Asuntos Exteriores (turco)"],
 "it": ["Traduzione del testo del Ministero degli Esteri turco", "Fonte: Ministero degli Esteri (turco)"],
 "ru": ["Перевод текста МИД Турции", "Источник: МИД Турции (на турецком)"],
 "ar": ["ترجمة نص وزارة الخارجية التركية", "المصدر: وزارة الخارجية (بالتركية)"],
 "zh": ["土耳其外交部文本译文", "来源：土耳其外交部（土耳其语）"],
 "ja": ["トルコ外務省の文書の翻訳", "出典：トルコ外務省（トルコ語）"],
}
def h(s):  # shell.html mfaH ile aynı: UTF-16 birimleri üzerinde djb2, 32 bit
    x = 5381
    b = s.encode("utf-16-le")
    for i in range(0, len(b), 2):
        x = ((x * 33) ^ (b[i] | (b[i+1] << 8))) & 0xFFFFFFFF
    return format(x, "x")
src = json.load(open("/mnt/project-files/vize/turk-vatandaslari.json", encoding="utf-8"))
TR = {u["iso"]: u["resmi_metin"] for u in src["ulkeler"] if u.get("iso") and u.get("resmi_metin")}
out = os.path.join(REPO, "veri", "mfa-ceviri"); os.makedirs(out, exist_ok=True)
for l in LANGS:
    n = {}
    for f in ("", "-bilgi"):
        p = os.path.join(D, l + f + ".json")
        if not os.path.exists(p): continue
        for iso, t in json.load(open(p, encoding="utf-8")).items():
            if iso in TR: n[iso] = [h(TR[iso]), t]
            else: print("UYARI kaynakta yok:", l, iso)
    json.dump({"ui": UI[l], "n": dict(sorted(n.items()))}, open(os.path.join(out, l + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(l, len(n))
