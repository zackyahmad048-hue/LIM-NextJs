-- Allow PUSAT scope to insert Lembaga (needed for approve flow creating lembaga)
DROP POLICY IF EXISTS "Lembaga_tenant_insert" ON "Lembaga";
CREATE POLICY "Lembaga_tenant_insert" ON "Lembaga" FOR INSERT WITH CHECK (
  current_setting('app.scope', true) = 'PUSAT'
  OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
);
