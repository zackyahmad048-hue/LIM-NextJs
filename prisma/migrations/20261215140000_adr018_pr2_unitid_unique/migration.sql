-- ADR-018 PR-2 (koreksi Owner 2026-12-15): satu kepengurusan (unitId)
-- maksimal memiliki satu Panitia Safari Daerah.
CREATE UNIQUE INDEX "PanitiaSafariDaerah_unitId_key" ON "PanitiaSafariDaerah"("unitId");
