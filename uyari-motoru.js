/* VeroTrip uyarı motoru: kullanıcının cihazdaki seyahatlerini (IndexedDB "verotrip"/"kv") resmi değişiklik akışıyla (uyarilar.json)
   eşleştirir, gösterilecek bildirimleri döndürür. Hem service worker (sw.js) hem mobil uygulama (pwa.js, Capacitor) kullanır.
   Hiçbir veri cihaz dışına gönderilmez. */
(function(G){
// Bildirim metinleri (11 dil). {c} ülke, {n} gün.
const NT = {
  tr:{hv:"{c}: havalimanına gitme vakti", hb:"Havalimanında olmanız gereken en geç saat: {t}.", s7:"{c}: yolculuğa {n} gün kaldı", s1:"{c}: yarın yola çıkıyorsunuz", sb:"Vize, belge, hava ve grev uyarılarını gözden geçirin.", nw:"{c}: yeni resmî değişiklik"},
  en:{hv:"{c}: time to head to the airport", hb:"Be at the airport by {t}.", s7:"{c}: {n} days to go", s1:"{c}: you leave tomorrow", sb:"Review visa, documents, weather and strike alerts.", nw:"{c}: new official change"},
  de:{hv:"{c}: Zeit, zum Flughafen zu fahren", hb:"Spätestens um {t} am Flughafen sein.", s7:"{c}: noch {n} Tage", s1:"{c}: morgen geht es los", sb:"Prüfen Sie Visum, Unterlagen, Wetter- und Streikwarnungen.", nw:"{c}: neue amtliche Änderung"},
  fr:{hv:"{c} : il est temps de partir à l'aéroport", hb:"Soyez à l'aéroport à {t} au plus tard.", s7:"{c} : J-{n}", s1:"{c} : départ demain", sb:"Vérifiez visa, documents, alertes météo et grèves.", nw:"{c} : nouveau changement officiel"},
  nl:{hv:"{c}: tijd om naar de luchthaven te gaan", hb:"Uiterlijk om {t} op de luchthaven zijn.", s7:"{c}: nog {n} dagen", s1:"{c}: morgen vertrekt u", sb:"Controleer visum, documenten, weer- en stakingswaarschuwingen.", nw:"{c}: nieuwe officiële wijziging"},
  es:{hv:"{c}: hora de ir al aeropuerto", hb:"Esté en el aeropuerto a las {t} como tarde.", s7:"{c}: faltan {n} días", s1:"{c}: sale mañana", sb:"Revise visado, documentos y avisos de meteorología y huelgas.", nw:"{c}: nuevo cambio oficial"},
  it:{hv:"{c}: è ora di andare in aeroporto", hb:"Sii in aeroporto entro le {t}.", s7:"{c}: mancano {n} giorni", s1:"{c}: partite domani", sb:"Controllate visto, documenti, allerte meteo e scioperi.", nw:"{c}: nuova modifica ufficiale"},
  ru:{hv:"{c}: пора ехать в аэропорт", hb:"Будьте в аэропорту не позднее {t}.", s7:"{c}: осталось дней: {n}", s1:"{c}: отъезд завтра", sb:"Проверьте визу, документы, предупреждения о погоде и забастовках.", nw:"{c}: новое официальное изменение"},
  ar:{hv:"{c}: حان وقت التوجه إلى المطار", hb:"كن في المطار في موعد أقصاه {t}.", s7:"{c}: باقٍ {n} يوم", s1:"{c}: تسافر غدًا", sb:"راجع التأشيرة والوثائق وتحذيرات الطقس والإضرابات.", nw:"{c}: تغيير رسمي جديد"},
  zh:{hv:"{c}：该出发去机场了", hb:"最晚{t}到达机场。", s7:"{c}：还有{n}天出发", s1:"{c}：明天出发", sb:"请查看签证、证件、天气和罢工提醒。", nw:"{c}：新的官方变更"},
  ja:{hv:"{c}：空港へ向かう時間です", hb:"遅くとも{t}までに空港へ。", s7:"{c}：出発まであと {n} 日", s1:"{c}：明日出発", sb:"ビザ、書類、天気とストライキの情報を確認してください。", nw:"{c}：新しい公式の変更"}
};
const fill = (s, o) => Object.entries(o).reduce((a, [k, v]) => a.split("{" + k + "}").join(v), s);
const todayStr = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
// Kural değişikliği kayıtları (pasaport, tarih): yalnız o pasaporta ve gezi bitmeden başlayan kurala. bitis:1 = kuralın son günü; metin = eski kayıtta son geçerli gün.
const gunEk = (s, n) => { const d = new Date(s + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const uygun = (k, t) => { const son = t.bit || t.bas; if (typeof k.bitis === "string" && k.bitis < t.bas) return false; if (k.pasaport && !k.pasaport.includes(t.vat || (t.kim === "tr" ? "TR" : ""))) return false;
  return !!k.kitle || ((t.vat || "") !== (k.ulke || [])[0] && (k.bitis ? k.tarih < son : k.tarih <= son) && k.tarih >= gunEk(todayStr(), -60)); };
const daysTo = s => Math.round((new Date(s + "T12:00:00") - new Date(todayStr() + "T12:00:00")) / 864e5);

async function check(env){
  const kvGet = env.kvGet, kvSet = env.kvSet;
  const consent = (await kvGet("consent")) || {};
  if (!consent.bildirim || !env.granted()) return [];
  const trips = (await kvGet("trips")) || [];
  if (!trips.length) return [];
  const L = (await kvGet("lang")) || "en", T = NT[L] || NT.en;
  let names; try { names = new Intl.DisplayNames([L], {type: "region"}); } catch(e) { names = null; }
  const cn = c => { if (c === "KKTC") return L === "tr" ? "KKTC" : "TRNC"; try { return (names && names.of(c)) || c; } catch(e) { return c; } };
  const feed = await env.feed();
  const seen = (await kvGet("seen")) || {};
  const out = [];
  for (const t of trips){
    const end = t.bit || t.bas; if (!t.bas || daysTo(end) < 0) continue;
    const cs = (t.kim === "yab" ? ["TR"] : [t.ulke]).concat(t.via || []);
    const dest = cn(t.kim === "yab" ? "TR" : t.ulke);
    const left = daysTo(t.bas);
    for (const n of [1, 7]){
      const k = t.id + ":g" + n;
      if (left >= 0 && left <= n && !seen[k]){
        seen[t.id + ":g7"] = 1; seen[t.id + ":g1"] = left <= 1 ? 1 : seen[t.id + ":g1"]; seen[k] = 1;
        out.push({title: left <= 1 ? fill(T.s1, {c: dest}) : fill(T.s7, {c: dest, n: left}), body: T.sb, tag: k});
        break;
      }
    }
    // Uçuş günü: havalimanında olunacak saatten 3 saat önce bir kez hatırlat (web; mobil uygulama ileri tarihli kurar).
    if (t.varis && left === 0 && !seen[t.id + ":hv"]){
      const [hh, mm] = t.varis.split(":").map(Number), now = new Date(), m = now.getHours() * 60 + now.getMinutes();
      if (m >= hh * 60 + mm - 180 && m <= hh * 60 + mm){ seen[t.id + ":hv"] = 1; out.push({title: fill(T.hv, {c: dest}), body: fill(T.hb, {t: t.varis}), tag: t.id + ":hv"}); }
    }
    for (const it of (feed && feed.kayitlar) || []){
      const k = t.id + ":" + it.id;
      if (seen[k]) continue;
      const match = (it.ulke || []).some(u => u === "*" || cs.includes(u)) && (!it.kitle || it.kitle === "hepsi" || it.kitle === t.kim) && (!it.ulasim || it.ulasim.includes(t.ulasim)) && uygun(it, t);
      if (!match) continue;
      seen[k] = 1;
      if ((it.eklendi || it.tarih || "") < (t.olusturma || "")) continue;
      const c = (it.ulke || []).find(u => u !== "*" && cs.includes(u)) || (t.kim === "yab" ? "TR" : t.ulke);
      const b = it.baslik || {};
      out.push({title: fill(T.nw, {c: cn(c)}), body: b[L] || b.en || b.tr || "", tag: k});
    }
  }
  await kvSet("seen", seen);
  return out;
}

G.VTMotor = {check, uygun, NT, daysTo, todayStr};
})(typeof self !== "undefined" ? self : window);
