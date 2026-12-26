"""Yoldayız: kışın kapanan dağ geçitlerinin metinleri (tr, en; dokuz dil kaynak/araclar/ceviri/). yol.py okur."""
U = {'tr': dict(
    gc_bas="Dağ geçitleri",
    gc_dol="{g} kışın kapanır. Seçtiğiniz tarihte kapalı olması beklendiği için yolu başka yerden çizdik.",
    gc_kal="{g} kışın kapanır ve seçtiğiniz tarihte kapalı olması beklenir. Bu yol oradan geçiyor; uygun başka yol bulamadık.",
    gc_bel="{g} kışın kapanır. Bu yol oradan geçiyor ve seçtiğiniz tarihte kapalı olabilir.",
    gc_kab="Bu yol {g} üzerinden geçiyor. Geçit kışın kapanabilir.",
    gc_kay0="Bunu resmî bir kaynaktan doğrulayamadık.",
    gc_dol3="{g} uzun süreli kapalı; duyurulan açılış yılı {y}. Yolu başka yerden çizdik.",
    gc_uz="{g} uzun süreli kapalı; duyurulan açılış yılı {y}. Bu yol oradan geçiyor.",
    gc_ay="Genelde kapalı olduğu dönem: {a} – {b}.",
    gc_not="Geçidin kapandığı ve açıldığı gün her yıl havaya göre değişir. Yola çıkmadan yolu işleten kurumun duyurusuna bakın. Burada yazmayan geçitler de kapanabilir."),
     'en': dict(
    gc_bas="Mountain passes",
    gc_dol="{g} closes in winter. It is expected to be closed on your date, so we drew the route another way.",
    gc_kal="{g} closes in winter and is expected to be closed on your date. This route goes over it; we found no suitable alternative.",
    gc_bel="{g} closes in winter. This route goes over it and it may be closed on your date.",
    gc_kab="This route goes over {g}. The pass may close in winter.",
    gc_kay0="We could not confirm this from an official source.",
    gc_dol3="{g} is closed long-term; the announced reopening year is {y}. We drew the route another way.",
    gc_uz="{g} is closed long-term; the announced reopening year is {y}. This route goes over it.",
    gc_ay="Usual closed period: {a} – {b}.",
    gc_not="The days a pass closes and opens change every year with the weather. Check the road operator’s notice before you leave. Passes not listed here may close too.")}
# Kuzey Amerika: liste yalnız geçit değil (yol, sınır kapısı, feribot); kk_uy: resmî kaynaktan doğrulanamayan kayıt
U['tr'].update(kk_bas="Kışın kapanan yerler", kk_kab="Bu yol {g} üzerinden geçiyor. Burası kışın kapanabilir.", kk_uy="{g} kışın kapalı olabilir. Bunu resmî bir kaynaktan doğrulayamadık; yola çıkmadan resmî sayfaya bakın.", kk_say="Resmî sayfa", kk_not="Kapanış ve açılış günleri her yıl havaya göre değişir. Yola çıkmadan işleten kurumun duyurusuna bakın. Burada yazmayan yerler de kapanabilir.")
U['en'].update(kk_bas="Winter closures", kk_kab="This route goes over {g}, which may close in winter.", kk_uy="{g} may be closed in winter. We could not confirm this from an official source; check the official page before you leave.", kk_say="Official page", kk_not="Closing and reopening days change every year with the weather. Check the operator’s notice before you leave. Places not listed here may close too.")
