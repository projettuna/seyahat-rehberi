# Vize başvuru sihirbazı verisi (Schengen kısa süreli vize, Türkiye'den başvuru). Çıktı: ../kurallar.json
# Ortak evrak listesi AB'nin Türkiye için uyumlaştırılmış listesinden (C(2021) 5156) ve Vize Kodu genel şartlarından gelir;
# Türkiye'deki tüm Schengen konsoloslukları için aynıdır. Ülkeye özel bilgi (başvuru yeri, resmî site) basvuru/ulkeler.json'dan okunur.
# kosul: cevaplarla eşleşme. Anahtarlar AND, liste içi OR. null = herkes.
import json, os
D = os.path.dirname(os.path.abspath(__file__))
K = "2026-11-29"
MZV = "https://mzv.gov.cz/jnp/en/information_for_aliens/"
S = {
 "hl": ["AB Komisyonu Uygulama Kararı C(2021) 5156, Türkiye için uyumlaştırılmış belge listesi (Çekya Dışişleri Bakanlığı yayını)", "https://mzv.gov.cz/public/3a/8a/d/6110001_3490348__4835381_2943202_Turecko_EN.pdf", "European Commission Implementing Decision C(2021) 5156: harmonised document list for Türkiye (published by the Czech Ministry of Foreign Affairs)"],
 "form": ["Çekya Dışişleri, Schengen vize başvuru formu (Vize Kodu md. 10, 11, 19)", MZV + "visa_form/index.html", "Czech Ministry of Foreign Affairs: Schengen visa application form (Visa Code Art. 10, 11, 19)"],
 "pas": ["Çekya Dışişleri, pasaport şartları (Vize Kodu md. 12)", MZV + "supporting_documents_overview/passport.html", "Czech Ministry of Foreign Affairs: passport requirements (Visa Code Art. 12)"],
 "foto": ["Çekya Dışişleri, fotoğraf şartları (Vize Kodu md. 13)", MZV + "supporting_documents_overview/photo.html", "Czech Ministry of Foreign Affairs: photo requirements (Visa Code Art. 13)"],
 "sig": ["Çekya Dışişleri, seyahat sağlık sigortası (Vize Kodu md. 15)", MZV + "supporting_documents_overview/travel_medical_insurance.html", "Czech Ministry of Foreign Affairs: travel medical insurance (Visa Code Art. 15)"],
 "ucret": ["Çekya Dışişleri, vize ücretleri (Vize Kodu md. 16)", MZV + "visa_fee_schedule/index.html", "Czech Ministry of Foreign Affairs: visa fees (Visa Code Art. 16)"],
 "konak": ["Çekya Dışişleri, konaklama belgesi (Vize Kodu md. 14)", MZV + "supporting_documents_overview/accommodation.html", "Czech Ministry of Foreign Affairs: proof of accommodation (Visa Code Art. 14)"],
 "turizm": ["Çekya Dışişleri, 90 güne kadar turistik vize: başvuru süresi ve inceleme süresi", MZV + "short_stay_visa/visa_for_a_stay_up_to_90_days_for_the.html", "Czech Ministry of Foreign Affairs: tourist visa up to 90 days, when to apply and processing time"],
 "k90": ["Çekya Dışişleri, 90/180 kuralı (Vize Kodu md. 25)", MZV + "short_stay_visa/x90_180_rule/index.html", "Czech Ministry of Foreign Affairs: the 90/180 rule (Visa Code Art. 25)"],
}
SORULAR = [
 {"id": "vatandaslik", "soru": {"tr": "Hangi ülkenin vatandaşısınız?", "en": "What is your nationality?"},
  "secenekler": [{"id": "TR", "ad": {"tr": "Türkiye Cumhuriyeti", "en": "Türkiye"}}, {"id": "diger", "ad": {"tr": "Başka bir ülke (Türkiye'de oturuyorum)", "en": "Another country (I live in Türkiye)"}}]},
 {"id": "ulke", "soru": {"tr": "Hangi ülkeye gideceksiniz? (Ana varış ülkesi; birden fazla ülkeye eşit süre gidecekseniz ilk giriş ülkesi)", "en": "Which country are you travelling to? (Main destination)"}, "kaynak_dosya": "basvuru/ulkeler.json"},
 {"id": "amac", "soru": {"tr": "Yolculuğunuzun amacı ne?", "en": "What is the purpose of your trip?"},
  "secenekler": [{"id": i, "ad": a} for i, a in [
   ("turizm", {"tr": "Turizm", "en": "Tourism"}), ("aile", {"tr": "Aile ya da arkadaş ziyareti", "en": "Visiting family or friends"}),
   ("is", {"tr": "İş", "en": "Business"}), ("kultur", {"tr": "Kültürel etkinlik ya da konferans", "en": "Cultural event or conference"}),
   ("spor", {"tr": "Spor etkinliği", "en": "Sporting event"}), ("egitim", {"tr": "AB eğitim, öğretim ya da araştırma programı", "en": "EU education, training or research programme"}),
   ("tedavi", {"tr": "Tedavi", "en": "Medical treatment"})]]},
 {"id": "meslek", "soru": {"tr": "Şu anki durumunuz?", "en": "What is your current situation?"},
  "secenekler": [{"id": i, "ad": a} for i, a in [
   ("calisan", {"tr": "Çalışan (maaşlı)", "en": "Employee"}), ("sirket", {"tr": "Şirket sahibi", "en": "Company owner"}),
   ("ciftci", {"tr": "Çiftçi", "en": "Farmer"}), ("ogrenci", {"tr": "Öğrenci", "en": "Student"}),
   ("tir", {"tr": "TIR şoförü", "en": "Truck driver"}), ("emekli", {"tr": "Emekli", "en": "Pensioner"}),
   ("diger", {"tr": "Diğer", "en": "Other"})]]},
 {"id": "cocuk", "soru": {"tr": "Başvuran 18 yaşından küçük ve yalnız ya da tek ebeveyniyle mi seyahat ediyor?", "en": "Is the applicant under 18 and travelling alone or with only one parent?"},
  "secenekler": [{"id": "hayir", "ad": {"tr": "Hayır", "en": "No"}}, {"id": "evet", "ad": {"tr": "Evet", "en": "Yes"}}]},
 {"id": "sure", "soru": {"tr": "Ne kadar kalacaksınız?", "en": "How long will you stay?"},
  "secenekler": [{"id": "kisa", "ad": {"tr": "180 gün içinde en fazla 90 gün", "en": "Up to 90 days within 180 days"}}, {"id": "uzun", "ad": {"tr": "Daha uzun", "en": "Longer"}}]},
]
# id, grup, kosul, kaynak, tr, en
E = [
 ("form", "temel", None, "form", "Eksiksiz ve okunaklı doldurulmuş, imzalı Schengen vize başvuru formu. 15 yaşından küçükler için formu ebeveyn imzalar.", "Fully and legibly completed, signed Schengen visa application form. Parents sign for children under 15."),
 ("pasaport", "temel", None, "pas", "Son 10 yıl içinde verilmiş, Schengen bölgesinden planlanan çıkıştan sonra en az 3 ay geçerli ve en az 2 boş sayfası olan pasaport.", "Passport issued within the last 10 years, valid at least 3 months after your planned departure from the Schengen area, with at least 2 blank pages."),
 ("foto", "temel", None, "foto", "Güncel görünümünüzü yansıtan, tam karşıdan çekilmiş 35 x 45 mm fotoğraf; güneş gözlüğü olmadan, dinî ya da sağlık nedeni dışında başı açık.", "Recent 35 x 45 mm full-face photo; no sunglasses, no head cover except for religious or health reasons."),
 ("sigorta", "temel", None, "sig", "Tüm Schengen bölgesinde ve kalışın tamamında geçerli, en az 30.000 € teminatlı seyahat sağlık sigortası; acil tedaviyi, hastane bakımını ve tıbbi nedenle ülkeye dönüşü kapsamalı.", "Travel medical insurance valid in the whole Schengen area for the entire stay, with cover of at least EUR 30,000, including urgent care, emergency hospital care and repatriation for medical reasons."),
 ("ucret", "temel", None, "ucret", "Vize ücreti 90 €; 6–11 yaş arası çocuklar 45 €; 6 yaş altı ücretsiz. Başvuruda ödenir, ret hâlinde iade edilmez.", "Visa fee EUR 90; children aged 6–11 EUR 45; under 6 free. Paid when you apply and not refunded if the visa is refused."),
 ("ucret_muaf", "temel", {"amac": ["egitim"]}, "ucret", "Eğitim ya da öğretim amacıyla seyahat eden öğrenciler ve eşlik eden öğretmenler ile bilimsel araştırma için giden araştırmacılar vize ücretinden muaftır.", "Pupils, students and accompanying teachers travelling for study or training, and researchers travelling for scientific research, are exempt from the visa fee."),
 ("ulasim", "genel", None, "hl", "Uçak rezervasyonu ya da başka ulaşım belgesi veya yolculuk planı.", "Flight reservation, other proof of transport, or travel itinerary."),
 ("nufus", "genel", None, "hl", "Tam tekmil vukuatlı nüfus kayıt örneği.", "Complete extract of the civil registry (Tam Tekmil Vukuatlı Nüfus Kayıt Örneği)."),
 ("konaklama", "genel", None, "hl", "Otel rezervasyonu ya da başka bir konaklama belgesi.", "Hotel booking or other proof of accommodation."),
 ("banka", "genel", None, "hl", "Son 3 ayın hareketlerini gösteren ve düzenli gelirin kaynağını kanıtlayan banka hesap dökümü.", "Bank account statement showing the last 3 months of movements and proving the source of regular income."),
 ("gelir", "genel", None, "hl", "Düzenli gelir belgesi, örneğin son 3 ayın maaş bordroları.", "Proof of regular income, such as salary slips for the last 3 months."),
 ("emekli", "meslek", {"meslek": ["emekli"]}, "hl", "Emekli cüzdanı.", "Pensioner booklet."),
 ("calisan_yazi", "meslek", {"meslek": ["calisan"]}, "hl", "İşveren yazısı ve/veya izin onayı. Yazıda şunlar bulunmalı: hitap edilen konsolosluk; adınız ve pasaport numaranız; işe başlama tarihiniz ve göreviniz; izin süresi ve ücretli mi ücretsiz mi olduğu (iş seyahati hariç); işverenin iletişim bilgileri; imzalayanın adı ve unvanı.", "Employer's letter and/or leave approval stating: the consulate it is addressed to; your name and passport number; start date and position; length of leave and whether it is paid or unpaid (not needed for business trips); employer contact details; name and position of the signer."),
 ("calisan_sgk", "meslek", {"meslek": ["calisan", "tir"]}, "hl", "SGK sigortalı işe giriş bildirgesi ile SGK tescil ve hizmet dökümü (karekodu okunabilir).", "SGK statement of employment (Sigortalı İşe Giriş Bildirgesi) and SGK registration and service record (SGK tescil ve hizmet dökümü), with readable QR code."),
 ("ciftci", "meslek", {"meslek": ["ciftci"]}, "hl", "Ziraat odasından alınmış çiftçi belgesi.", "Farmer certificate from a chamber of agriculture."),
 ("sirket", "meslek", {"meslek": ["sirket"]}, "hl", "Şirketin ticaret odası kaydı ve Ticaret Sicili Gazetesi kopyası; ödenen vergilere ilişkin belge; şirket faaliyet belgesi.", "Company registration with the chamber of commerce and a copy of the Trade Registry Gazette; statement of taxes paid; company activity certificate (Faaliyet Belgesi)."),
 ("ogrenci", "meslek", {"meslek": ["ogrenci"]}, "hl", "Yükseköğretim öğrencileri için YÖK'ten alınmış, karekodu okunabilir öğrenci belgesi; diğer öğrenciler için öğrenci belgesi.", "Higher-education students: student certificate from YÖK with readable QR code; other pupils and students: student certificate."),
 ("tir_garanti", "meslek", {"meslek": ["tir"]}, "hl", "İşverenden garanti mektubu.", "Guarantee letter from the employer."),
 ("tir_liste", "meslek", {"meslek": ["tir"]}, "hl", "Şirketin şoför listesi; her şoförün geçerli Schengen vizesi bilgisiyle (veren ülke ve bitiş tarihi).", "Company driver list (Şoför Listesi) with each driver's valid Schengen visa details (issuing country and expiry date)."),
 ("tir_sicil", "meslek", {"meslek": ["tir"]}, "hl", "Şirket kaydı: ticaret odası sicil kaydı.", "Company registration: extract from the chamber of commerce register."),
 ("tir_c2", "meslek", {"meslek": ["tir"]}, "hl", "Geçerli C2 yetki belgesi ve ekleri (taşıt belgesi) ya da C2 belgesi olan bir şirketle yapılmış sözleşme.", "Valid C2 authorisation certificate (Yetki Belgesi) with attachments (Taşıt Belgesi), or an agreement with a company holding a C2 certificate."),
 ("tir_src", "meslek", {"meslek": ["tir"]}, "hl", "Şoförün geçerli sürücü belgesi ve Ulaştırma Bakanlığından alınmış, karekodu okunabilir SRC 3 mesleki yeterlilik belgesi.", "Driver's valid licence and SRC 3 professional competence certificate from the Ministry of Transport, with readable QR code."),
 ("tir_cmr", "meslek", {"meslek": ["tir"]}, "hl", "Gidilen Schengen ülkesindeki bir şirketle iş yapıldığını gösteren, 6 aydan eski olmayan son 3 taşıma belgesi (CMR ve T1 ya da T2).", "Last 3 transport documents (CMR and T1 or T2), no older than 6 months, showing business with a company in the destination Schengen country."),
 ("tir_davet", "meslek", {"meslek": ["tir"]}, "hl", "Gidilen ülkedeki şirketten şoförün işverenine davet mektubu ya da iş ortaklığı belgesi.", "Invitation letter to the driver's employer, or business partnership certificate, from a company in the destination country."),
 ("cocuk", "ozel", {"cocuk": ["evet"]}, "hl", "Seyahat etmeyen ebeveynin (veya vasinin) noter onaylı muvafakatnamesi ya da noter onaylı tek velayet belgesi.", "Written consent of the non-travelling parent(s) or guardian(s), certified by a notary, or proof of sole custody certified by a notary."),
 ("ikamet", "ozel", {"vatandaslik": ["diger"]}, "hl", "Türkiye'de, Schengen bölgesinden planlanan çıkış tarihinden sonra en az 3 ay daha geçerli ikamet belgesi.", "Proof of residence in Türkiye valid for at least 3 months after your planned departure from the Schengen area."),
 ("aile_davet", "amac", {"amac": ["aile"]}, "hl", "Gerekiyorsa davet mektubu: kalış süresi, davet edenle yakınlığınız, davet edenin kimlik numarası (ve varsa o ülkedeki kişisel kimlik kodu), tarih ve imza.", "Invitation, if relevant, stating: length of stay; relation between inviter and applicant; inviter's ID number (and personal identification code of the Member State, if any); date and signature."),
 ("aile_bag", "amac", {"amac": ["aile"]}, "hl", "Gerekiyorsa akrabalık belgesi.", "Proof of family ties, if relevant."),
 ("aile_sponsor", "amac", {"amac": ["aile"]}, "hl", "Masrafları karşılayacak kişinin belgesi ve/veya konaklama belgesi; bazı ülkeler kendi ulusal formunu ister.", "Proof of sponsorship and/or accommodation; some Member States require their own national form."),
 ("is_banka", "amac", {"amac": ["is"]}, "hl", "Şirketin son 3 ayın hareketlerini gösteren banka hesap dökümü gibi geçim belgeleri.", "Proof of means of subsistence, such as the company's bank statement showing the last 3 months of movements."),
 ("is_fuar", "amac", {"amac": ["is"]}, "hl", "Fuara katılıyorsanız giriş kartı ya da katılım belgesi.", "For a trade fair: entry card or proof of participation."),
 ("is_davet", "amac", {"amac": ["is"]}, "hl", "Gidilen ülkedeki şirketten ziyaretin amacını ve süresini belirten davet; gönderen şirketin yazısında da amaç ve süre yer almalı; kalış masraflarını kimin karşılayacağı bilgisi.", "Invitation from the company in the destination country stating purpose and length of the visit; the sending company's letter must also state purpose and length; information on who covers the costs of the stay."),
 ("kultur_davet", "amac", {"amac": ["kultur"]}, "hl", "Organizatörden davet, kültürel hizmet sağlayıcıyla sözleşme ya da sanatsal çalışma daveti: amaç ve süre, iş birliği, masrafları kimin karşıladığı, imzalayanın iletişim bilgisi ve unvanı, tarih ve imza.", "Invitation from the organiser, contract with the cultural service provider or invitation to a creative work, stating purpose and length of stay, the cooperation, who pays, the signer's contact details and position, date and signature."),
 ("spor_davet", "amac", {"amac": ["spor"]}, "hl", "Spor kulübü ya da federasyonundan davet veya katılımı gösteren akreditasyon: etkinliğin düzeyi, amaç ve süre, iş birliği, masrafları kimin karşıladığı, imzalayanın iletişim bilgisi, tarih ve imza.", "Invitation from the sports club or federation, or accreditation confirming participation, stating the level of the event, purpose and length of stay, cooperation, who pays, the signer's contact details, date and signature."),
 ("spor_tr", "amac", {"amac": ["spor"]}, "hl", "Türkiye'deki spor kulübünüzden ya da federasyonunuzdan destek yazısı.", "Supporting letter from your sports club or federation in Türkiye."),
 ("egitim_davet", "amac", {"amac": ["egitim"]}, "hl", "Gidilen ülkedeki üniversite ya da araştırma merkezinden asıl davet mektubu.", "Original invitation letter from the university or research centre in the destination country."),
 ("egitim_ajans", "amac", {"amac": ["egitim"]}, "hl", "AB programı kapsamında desteklendiğinizi gösteren Türkiye Ulusal Ajansı (AB Eğitim ve Gençlik Programları Merkezi) ya da TÜBİTAK yazısı.", "Letter from the Turkish National Agency (Centre for EU Education and Youth Programmes) or TÜBİTAK confirming support under an EU programme."),
 ("egitim_isveren", "amac", {"amac": ["egitim"]}, "hl", "Öğretmen ya da öğretim üyesiyseniz işveren yazısı ve/veya izin onayı.", "Employer's letter and/or leave approval if you are a teacher or professor."),
 ("tedavi_rapor", "amac", {"amac": ["tedavi"]}, "hl", "Türkiye'deki doktorunuzdan ya da sağlık kuruluşundan belge.", "Certificate from a doctor or medical institution in your country of residence."),
 ("tedavi_kabul", "amac", {"amac": ["tedavi"]}, "hl", "Tedaviyi yapacak kurumdan, tedaviyi yapabileceğini, sizi kabul edeceğini ve tedavinin maliyetini belirten resmî belge.", "Official document from the receiving medical institution confirming it can carry out the treatment, will accept you, and the cost of treatment."),
 ("tedavi_para", "amac", {"amac": ["tedavi"]}, "hl", "Tedaviyi ve ilgili masrafları karşılayacak maddi gücünüzü gösteren belge; varsa ön ödeme belgesi.", "Proof of sufficient means to pay for the treatment and related costs; proof of prepayment, if relevant."),
 ("tedavi_yazisma", "amac", {"amac": ["tedavi"]}, "hl", "Varsa gönderen doktorla tedavi edecek hastane arasındaki yazışmalar.", "Correspondence between the referring doctor and the receiving hospital, if available."),
]
GRUP = {"temel": {"tr": "Her başvuru için zorunlu", "en": "Required for every application"},
        "genel": {"tr": "Türkiye'deki tüm başvuranlar için", "en": "For all applicants in Türkiye"},
        "meslek": {"tr": "Durumunuza göre", "en": "Depending on your situation"},
        "ozel": {"tr": "Size özel", "en": "Specific to you"},
        "amac": {"tr": "Yolculuk amacınıza göre", "en": "Depending on the purpose of your trip"}}
# id, kosul, tür (kural/oneri), kaynak, tr, en
U = [
 ("zaman", None, "kural", "turizm", "Başvuru en erken yolculuktan 6 ay, en geç 15 gün önce yapılabilir. İnceleme süresi 15 gündür; ek inceleme gerekirse 45 güne kadar uzayabilir. Parmak izi için başvuruyu şahsen yaparsınız (12 yaş altı parmak izi vermez).", "You can apply at the earliest 6 months and at the latest 15 days before your trip. Processing takes 15 days and can be extended to up to 45 days if further checks are needed. You apply in person to give fingerprints (children under 12 do not)."),
 ("k90", None, "kural", "k90", "Kısa süreli Schengen vizesiyle herhangi bir 180 günlük dönemde en fazla 90 gün kalabilirsiniz.", "With a short-stay Schengen visa you may stay at most 90 days in any 180-day period."),
 ("uzun", {"sure": ["uzun"]}, "kural", "k90", "90 günden uzun kalış kısa süreli Schengen vizesiyle olmaz; gideceğiniz ülkenin ulusal (uzun süreli) vize ya da oturum izni kurallarına bakın. Bu sihirbazın listesi o başvurular için geçerli değildir.", "Stays longer than 90 days are not possible with a short-stay Schengen visa; check the destination country's national (long-stay) visa or residence permit rules. This checklist does not apply to those applications."),
 ("ortak", None, "kural", "hl", "Bu liste AB'nin Türkiye'deki Schengen konsoloslukları için belirlediği ortak (uyumlaştırılmış) belge listesine dayanır.", "This list is based on the EU's harmonised list of supporting documents for Schengen consulates in Türkiye."),
 ("ulke_liste", None, "oneri", None, "Başvurudan önce gideceğiniz ülkenin resmî vize sayfasındaki ve yetkili aracı kurumundaki güncel listeyi de kontrol edin; konsolosluk ayrıca belge isteyebilir.", "Before applying, also check the current list on the destination country's official visa page and with its authorised visa centre; the consulate may ask for more documents."),
 ("sahte", None, "oneri", None, "Randevuyu ve ödemeyi yalnızca resmî site ya da yetkili aracı kurum üzerinden yapın. Emin olmadığınız siteyi \"Bu site resmi mi?\" aracıyla kontrol edin.", "Book appointments and pay only through the official website or the authorised visa centre. Check any site you are unsure about with the \"Is this site official?\" tool."),
 ("meslek_diger", {"meslek": ["diger"]}, "oneri", None, "Ortak listede durumunuza özel bir belge yok. Geliriniz yoksa masraflarınızı kimin karşılayacağını gösteren belgeyi konsolosluğa ya da aracı kuruma sorun.", "The harmonised list has no specific document for your situation. If you have no income of your own, ask the consulate or visa centre how to prove who covers your costs."),
]
b = json.load(open(os.path.join(D, "..", "..", "basvuru", "ulkeler.json"), encoding="utf-8"))
sonuc = {}
for u in b["ulkeler"]:
    sonuc[u["iso"]] = {"ad": u["ad"], "basvuru_ref": "basvuru/ulkeler.json#" + u["iso"], "resmi": u["resmi"], "nereye": u["nereye"],
                       "araci": u.get("araci"), "alanlar": u.get("alanlar", []), "rehber": "#basvuru-" + u["iso"].lower()}
for e in E: assert e[3] in S and e[1] in GRUP, e[0]
for x in U: assert x[3] is None or x[3] in S, x[0]
ids = [e[0] for e in E]; assert len(ids) == len(set(ids))
# Diğer diller: dil/<dil>.json, anahtarlar kapsam, q.<soru>, o.<soru>.<seçenek>, g.<grup>, e.<evrak>, u.<uyarı>
import glob
anah = ["kapsam"] + ["q."+q["id"] for q in SORULAR] + ["o.%s.%s" % (q["id"], o["id"]) for q in SORULAR for o in q.get("secenekler", [])] + ["g."+g for g in GRUP] + ["e."+e[0] for e in E] + ["u."+x[0] for x in U]
DIL = {}
for p in sorted(glob.glob(os.path.join(D, "dil", "*.json"))):
    l = os.path.basename(p)[:-5]; t = json.load(open(p, encoding="utf-8"))
    eks = [k for k in anah if not t.get(k)]; fazla = [k for k in t if k not in anah]
    assert not eks and not fazla, (l, eks[:5], fazla[:5]); DIL[l] = t
def ek(o, k):
    for l, t in DIL.items(): o[l] = t[k]
    return o
out = {"_not": "Sihirbaz verisi. evrak[].kosul: cevap eşleşmesi (anahtarlar AND, liste içi OR, null herkes). Tüm Schengen ülkeleri için ortak liste; ülkeye özel kısım sonuclar[ISO]. Metin dilleri: diller[]. sonuclar[].nereye yalnız Türkçe.",
       "son_kontrol": K, "kapsam": ek({"tr": "Schengen kısa süreli (C) vizesi, Türkiye'den başvuru", "en": "Schengen short-stay (C) visa, applying from Türkiye"}, "kapsam"),
       "kaynaklar": S, "sorular": SORULAR, "gruplar": {g: ek(dict(v), "g."+g) for g, v in GRUP.items()},
       "evrak": [dict(id=a, grup=b_, kosul=c, kaynak=d, ad=ek({"tr": t, "en": en}, "e."+a)) for a, b_, c, d, t, en in E],
       "uyarilar": [dict(id=a, kosul=c, tur=tu, kaynak=d, metin=ek({"tr": t, "en": en}, "u."+a)) for a, c, tu, d, t, en in U],
       "sonuclar": sonuc}
for q in SORULAR:
    ek(q["soru"], "q."+q["id"])
    for o in q.get("secenekler", []): ek(o["ad"], "o.%s.%s" % (q["id"], o["id"]))
out["diller"] = ["tr", "en"] + sorted(DIL)
json.dump(out, open(os.path.join(D, "..", "kurallar.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(E), "evrak,", len(U), "uyarı,", len(sonuc), "ülke:", ", ".join(sonuc))
