-- Break recursion: remove Penugasan policy that references Lembaga
DROP POLICY IF EXISTS Penugasan_lembaga_select ON "Penugasan";

-- Lembaga read via penugasan for GURU_BANTU (no cycle: Penugasan no longer references Lembaga)
DROP POLICY IF EXISTS Lembaga_guru_bantu_select ON "Lembaga";
CREATE POLICY Lembaga_guru_bantu_select ON "Lembaga" FOR SELECT USING (
  current_setting('app.scope', true) = 'SELF'
  AND EXISTS (
    SELECT 1 FROM "Penugasan" p
    JOIN "GuruBantuProfile" gbp ON gbp.id = p."guruBantuId"
    WHERE p."lembagaId" = "Lembaga".id
    AND gbp."userId" = current_setting('app.user_id', true)
  )
);

-- Lembaga read via mandated penugasan for PW/PC (no cycle)
DROP POLICY IF EXISTS Lembaga_pw_pc_select ON "Lembaga";
CREATE POLICY Lembaga_pw_pc_select ON "Lembaga" FOR SELECT USING (
  current_setting('app.scope', true) = 'UNIT'
  AND EXISTS (
    SELECT 1 FROM "Penugasan" p
    WHERE p."lembagaId" = "Lembaga".id
    AND p."mandatPengawasId" = current_setting('app.user_id', true)
  )
);
