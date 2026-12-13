-- Kontrak Akun Safari (wayfinder: Kontrak Akun Safari): jenis akun delegasi,
-- kolom userId tertaut ke User platform utama (lintas basis data, tanpa FK,
-- keunikan dijaga index unik), dan tautan opsional ke profil
-- DelegasiSafariRamadan khusus Akun Delegasi. Kunci resolusi sesi tetap email;
-- RLS tidak berubah (delegasi bukan pengelola).

ALTER TYPE "JenisAkun" ADD VALUE 'DELEGASI_SAFARI_RAMADAN';

ALTER TABLE "Akun" ADD COLUMN "userId" TEXT;
ALTER TABLE "Akun" ADD COLUMN "delegasiSafariRamadanId" TEXT;

CREATE UNIQUE INDEX "Akun_userId_key" ON "Akun"("userId");
CREATE UNIQUE INDEX "Akun_delegasiSafariRamadanId_key" ON "Akun"("delegasiSafariRamadanId");

ALTER TABLE "Akun" ADD CONSTRAINT "Akun_delegasiSafariRamadanId_fkey" FOREIGN KEY ("delegasiSafariRamadanId") REFERENCES "DelegasiSafariRamadan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
