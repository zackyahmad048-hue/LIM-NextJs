-- Fix infinite recursion in Lembaga policies
-- Drop the problematic policies that cause recursion
DROP POLICY IF EXISTS Lembaga_guru_bantu_select ON "Lembaga";
DROP POLICY IF EXISTS Lembaga_pw_pc_select ON "Lembaga";

-- Keep only the LEMBAGA_EKSTERNAL direct policy (no recursion)
-- GURU_BANTU and PW/PC will read Lembaga through application layer or PUSAT scope
