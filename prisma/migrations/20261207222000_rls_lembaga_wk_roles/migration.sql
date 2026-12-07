-- Allow GURU_BANTU to read Lembaga via their penugasan (for include in queries)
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

-- Allow LEMBAGA_EKSTERNAL to read their own Lembaga
DROP POLICY IF EXISTS Lembaga_lembaga_select ON "Lembaga";
CREATE POLICY Lembaga_lembaga_select ON "Lembaga" FOR SELECT USING (
  current_setting('app.scope', true) = 'SELF'
  AND "Lembaga"."userId" = current_setting('app.user_id', true)
);

-- Allow PW/PC to read Lembaga via their mandated penugasan
DROP POLICY IF EXISTS Lembaga_pw_pc_select ON "Lembaga";
CREATE POLICY Lembaga_pw_pc_select ON "Lembaga" FOR SELECT USING (
  current_setting('app.scope', true) = 'UNIT'
  AND EXISTS (
    SELECT 1 FROM "Penugasan" p
    WHERE p."lembagaId" = "Lembaga".id
    AND p."mandatPengawasId" = current_setting('app.user_id', true)
  )
);
