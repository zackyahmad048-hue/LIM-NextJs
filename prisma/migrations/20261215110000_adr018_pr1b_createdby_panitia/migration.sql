-- ADR-018 PR-1b (temuan review PR #59): skema main (PR #57) mengharapkan kolom
-- "createdById" pada PanitiaSafariDaerah, tetapi penambahannya dilakukan dengan
-- mengubah migrasi lama 20261214120000 yang sudah terlanjur tercatat selesai di
-- database yang ada — Prisma tidak akan menjalankannya lagi. Migrasi baru ini
-- menambahkannya secara idempotent (aman dijalankan ulang / di branch mana pun).
ALTER TABLE "PanitiaSafariDaerah" ADD COLUMN IF NOT EXISTS "createdById" TEXT;

CREATE INDEX IF NOT EXISTS "PanitiaSafariDaerah_createdById_idx" ON "PanitiaSafariDaerah"("createdById");

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'PanitiaSafariDaerah_createdById_fkey'
    ) THEN
        ALTER TABLE "PanitiaSafariDaerah"
            ADD CONSTRAINT "PanitiaSafariDaerah_createdById_fkey"
            FOREIGN KEY ("createdById") REFERENCES "User"("id")
            ON DELETE SET NULL ON UPDATE CASCADE;
    END IF;
END $$;
