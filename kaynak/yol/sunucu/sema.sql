-- Yoldayız sunucusu (Cloudflare D1). Kimlik, e-posta, telefon, konum ve açık IP adresi hiçbir tabloda yoktur.
-- Grup: j = davet anahtarından türetilen katılma kanıtının özeti; anahtarın kendisi sunucuya hiç gelmez. bitis = silineceği an (ms).
CREATE TABLE IF NOT EXISTS grup (id TEXT PRIMARY KEY, j TEXT NOT NULL, kur TEXT NOT NULL, son TEXT NOT NULL, bitis INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS grup_bitis ON grup (bitis);
-- Üye: b = telefonda şifrelenmiş takma ad ve durum; t = üye anahtarının özeti; onay = 0 bekliyor, 1 grupta.
CREATE TABLE IF NOT EXISTS uye (g TEXT NOT NULL, u TEXT NOT NULL, t TEXT NOT NULL, b TEXT NOT NULL, onay INTEGER NOT NULL DEFAULT 0, sira INTEGER NOT NULL, PRIMARY KEY (g, u));
-- Sınır ölçümü: gruba ya da üyeye bağlı değildir. ag = günlük tuzla özetlenmiş ağ adresi (yalnız "en az üç ayrı ağ" kuralı için), 24 saatte silinir.
CREATE TABLE IF NOT EXISTS olcum (n TEXT PRIMARY KEY, k TEXT NOT NULL, y TEXT NOT NULL, s TEXT NOT NULL, a TEXT NOT NULL, dk INTEGER NOT NULL, z INTEGER NOT NULL, ag TEXT);
CREATE INDEX IF NOT EXISTS olcum_z ON olcum (z);
-- Kötüye kullanım sayacı: anahtar = iş + günlük özet; 48 saatte silinir. tuz: her gün yeni rastgele sayı, 48 saatte silinir.
CREATE TABLE IF NOT EXISTS sayac (a TEXT PRIMARY KEY, gun TEXT NOT NULL, n INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS tuz (gun TEXT PRIMARY KEY, d TEXT NOT NULL);
