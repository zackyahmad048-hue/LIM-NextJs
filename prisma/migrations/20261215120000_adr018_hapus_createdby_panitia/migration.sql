-- ADR-018 (keputusan Owner): hapus kolom createdById PanitiaSafariDaerah.
-- Kolom ini terlanjur ditambahkan PR #57/PR-1b; ADR-018 Q10 memutuskan audit
-- pembuatan cukup lewat AuditLog, bukan kolom createdById pada panitia.
-- Idempotent: aman dijalankan di database yang kolomnya belum ada.
ALTER TABLE "PanitiaSafariDaerah" DROP CONSTRAINT IF EXISTS "PanitiaSafariDaerah_createdById_fkey";

DROP INDEX IF EXISTS "PanitiaSafariDaerah_createdById_idx";

ALTER TABLE "PanitiaSafariDaerah" DROP COLUMN IF EXISTS "createdById";
