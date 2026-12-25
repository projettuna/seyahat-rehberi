-- Yoldayız sunucusu (Cloudflare D1 ya da SQLite). Kimlik, e-posta, telefon, okunabilir kişi konumu ve açık IP adresi hiçbir tabloda yoktur.
-- Grup: j = davet anahtarından türetilen katılma kanıtının özeti; anahtarın kendisi sunucuya hiç gelmez. bitis = silineceği an (ms). n = anahtarın sürümü, don = biri ayrıldı, anahtar yenilenmeli.
CREATE TABLE IF NOT EXISTS grup (id TEXT PRIMARY KEY, j TEXT NOT NULL, kur TEXT NOT NULL, son TEXT NOT NULL, bitis INTEGER NOT NULL, n INTEGER NOT NULL DEFAULT 0, don INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS grup_bitis ON grup (bitis);
-- Üye: b = telefonda şifrelenmiş takma ad, durum; kon = şifreli son konum (geçmiş tutulmaz), konb = paylaşımın bittiği an; w = bu üye için şifrelenmiş yeni grup anahtarı; t = üye anahtarının özeti; onay = 0 bekliyor, 1 grupta.
CREATE TABLE IF NOT EXISTS uye (g TEXT NOT NULL, u TEXT NOT NULL, t TEXT NOT NULL, b TEXT NOT NULL, onay INTEGER NOT NULL DEFAULT 0, sira INTEGER NOT NULL, w TEXT, kon TEXT, konb INTEGER, PRIMARY KEY (g, u));
-- Sınır ölçümü: gruba ya da üyeye bağlı değildir. ag = günlük tuzla özetlenmiş ağ adresi (yalnız "en az üç ayrı ağ" kuralı için), 24 saatte silinir.
CREATE TABLE IF NOT EXISTS olcum (n TEXT PRIMARY KEY, k TEXT NOT NULL, y TEXT NOT NULL, s TEXT NOT NULL, a TEXT NOT NULL, dk INTEGER NOT NULL, z INTEGER NOT NULL, ag TEXT);
CREATE INDEX IF NOT EXISTS olcum_z ON olcum (z);
-- Kötüye kullanım sayacı: anahtar = iş + günlük özet; 48 saatte silinir. tuz: her gün yeni rastgele sayı, 48 saatte silinir.
CREATE TABLE IF NOT EXISTS sayac (a TEXT PRIMARY KEY, gun TEXT NOT NULL, n INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS tuz (gun TEXT PRIMARY KEY, d TEXT NOT NULL);
-- Günlük kurulan grup sayısı: yalnız gün ve sayı; hiçbir kayda, kişiye ya da ağa bağlı değildir. 400 günde silinir. Haftalık kontrol: .github/workflows/yol-sayac.yml
CREATE TABLE IF NOT EXISTS gunluk (gun TEXT PRIMARY KEY, n INTEGER NOT NULL);
-- Yol uyarısı: yer 100 m'ye yuvarlanır, kişi ya da grup yazılmaz; son doğrulamadan 2 saat sonra gösterilmez, en geç bir saat içinde silinir. oy.ag = günlük ağ özeti, uyarıyla birlikte silinir.
CREATE TABLE IF NOT EXISTS uyari (i TEXT PRIMARY KEY, t TEXT NOT NULL, x REAL NOT NULL, y REAL NOT NULL, yon INTEGER, z INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS oy (i TEXT NOT NULL, ag TEXT NOT NULL, v INTEGER NOT NULL, PRIMARY KEY (i, ag));
