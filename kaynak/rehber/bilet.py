#!/usr/bin/env python3
"""Gezilecek yer kartlarına bilet satırı: önce resmî bilet sayfası, sonra "Reklam" etiketli GetYourGuide/Tiqets bağlantısı.
Kaynak: kaynak/rehber/bilet.json. Kullanım: python3 kaynak/rehber/bilet.py <depo>
vt.js'te /*BILET*/ ... /*BILET-SON*/ bölümünü yazar; ilk koşuda kart çizimine bağlar (tekrar koşulabilir).
Sonra dosya adını yenile (yeniden-hash)."""
import glob, json, os, sys
R = sys.argv[1] if len(sys.argv) > 1 else '.'
D = json.load(open(f'{R}/kaynak/rehber/bilet.json', encoding='utf-8'))['yer']
for k in D:  # her anahtar ülke verisinde gerçekten var mı
    iso, i = k.split(':')
    J = json.load(open(f'{R}/veri/ulke-rehber/{iso}.json', encoding='utf-8'))
    assert any(g['id'] == i for g in J.get('gezilecek') or []), k
V, = glob.glob(f'{R}/app/vt.*.js')
s = open(V, encoding='utf-8').read()
B, S = '/*BILET*/', '/*BILET-SON*/'
kod = B + 'const BILET = ' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ''';
const BILETL = {s:{tr:"Saatli bilet: önceden ayırtın",en:"Timed ticket: book ahead",de:"Zeitticket: vorab buchen",fr:"Billet horodaté : réservez à l’avance",nl:"Ticket met tijdslot: boek vooraf",es:"Entrada con hora: reserve antes",it:"Biglietto a orario: prenotate prima",ru:"Билет на время: бронируйте заранее",ar:"تذكرة بموعد محدد: احجز مسبقًا",zh:"分时门票：请提前预订",ja:"時間指定チケット：事前予約を"},
  r:{tr:"Resmî bilet sayfası",en:"Official tickets",de:"Offizielle Tickets",fr:"Billetterie officielle",nl:"Officiële tickets",es:"Entradas oficiales",it:"Biglietti ufficiali",ru:"Официальные билеты",ar:"التذاكر الرسمية",zh:"官方门票",ja:"公式チケット"},
  g:{tr:"Turlar: GetYourGuide",en:"Tours: GetYourGuide",de:"Touren: GetYourGuide",fr:"Visites : GetYourGuide",nl:"Tours: GetYourGuide",es:"Tours: GetYourGuide",it:"Tour: GetYourGuide",ru:"Экскурсии: GetYourGuide",ar:"الجولات: GetYourGuide",zh:"游览：GetYourGuide",ja:"ツアー：GetYourGuide"},
  t:{tr:"Bilet: Tiqets",en:"Tickets: Tiqets",de:"Tickets: Tiqets",fr:"Billets : Tiqets",nl:"Tickets: Tiqets",es:"Entradas: Tiqets",it:"Biglietti: Tiqets",ru:"Билеты: Tiqets",ar:"التذاكر: Tiqets",zh:"门票：Tiqets",ja:"チケット：Tiqets"}};
// Kart altı bilet satırı: resmî bilet sayfası (reklamsız) her zaman önce, ortak bağlantıları ayrı satırda ve etiketli. Veri: kaynak/rehber/bilet.json.
const biletK = (x, iso) => { const b = BILET[iso+":"+x.id]; if (!b) return ""; const y = k => esc(BILETL[k][L] || BILETL[k].en), tl = ["en","de","es","fr","it","nl","ru","ja","zh"].includes(L) ? L : "en";
  return (b.r ? '<p class="zbil"><a href="'+esc(b.r)+'" target="_blank" rel="noopener">'+y("r")+' ↗</a>'+(b.s ? '<span class="zsaat">'+y("s")+'</span>' : '')+'</p>' : '')+
    '<p class="zotel zbil"><span class="vt-ad-tag">'+esc(uu("adTag"))+'</span><a href="https://www.getyourguide.com/s/?q='+encodeURIComponent(b.g)+'&amp;partner_id=JYHSFHC&amp;utm_medium=online_publisher&amp;cmp='+iso.toLowerCase()+'-yer" target="_blank" rel="sponsored nofollow noopener">'+y("g")+' ↗</a>'+
    (b.t ? '<a href="https://www.tiqets.com/'+tl+'/'+b.g.toLowerCase().replace(/[^a-z0-9]+/g,"-")+'-tickets-l'+b.t+'/?partner=verotrip_tuna_cokun-192316" target="_blank" rel="sponsored nofollow noopener">'+y("t")+' ↗</a>' : '')+'</p>'; };
''' + S
def degis(a, b, n=1):
    global s
    if b in s: return
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)
if B in s:
    # Blokta elle eklenmiş kod da var (UCR, ucrK…): yalnız ilk satırdaki BILET tablosu yenilenir.
    i = s.index(B); j = s.index('\n', i)
    assert s[i:j].startswith(B + 'const BILET = {') and s[i:j].endswith('};'), s[i:i+40]
    s = s[:i] + kod[:kod.index('\n')] + s[j:]
else:
    a = 'const gq = b =>'; assert s.count(a) == 1
    s = s.replace(a, kod + '\n' + a)
# şehir ve ülke sayfasındaki "Gezilecek yerler" kartları
# yeni tasarımda kart kodu değişti; bilet satırı zaten bağlıysa yalnız tablo yenilenir
if 'biletK(x, iso)' not in s: degis("""</p>'+zmap(x)+srcA(x.kaynak, x.kontrol, fgun(x))+'</li>').join("")+'</ol>'""",
      """</p>'+zmap(x)+biletK(x, iso)+srcA(x.kaynak, x.kontrol, fgun(x))+'</li>').join("")+'</ol>'""", 2)
open(V, 'w', encoding='utf-8').write(s)
print('ok', V, len(D), 'yer,', sum('r' in x for x in D.values()), 'resmî bilet sayfası')
