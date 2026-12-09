// Verifies RLS on the DB behind DATABASE_URL (must be the runtime role, e.g. lim_app).
// Checks: role is not bypassing RLS, every tenant table has FORCE RLS + 4 tenant policies,
// and row visibility/insert/delete behave per policy. All fixture rows are rolled back.
// Usage: bun scripts/verify-rls.ts
import { PrismaClient, Prisma } from '@/generated/client'

const TENANT_TABLES = [
  'DaerahBinaan', 'DelegasiSafari', 'EvaluasiInduk', 'EvaluasiKasus', 'KontenDakwah',
  'LaporanMingguan', 'Lembaga', 'Letter', 'Penugasan', 'PenugasanPesantren',
  'PermohonanGuruBantu', 'SekolahMitra',
  'TitikMukim', 'TitikDakwah', 'Laporan5', 'JurnalHarianSafari', 'ApprovalJurnal',
  'LaporanSidak', 'DelegasiMediator', 'DelegasiBasecamp', 'Mediator', 'Basecamp',
]

const failures: string[] = []
function check(label: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected)
  console.log(`${ok ? '✅' : '❌'} ${label}${ok ? '' : ` — expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`}`)
  if (!ok) failures.push(label)
}

function isRlsDenial(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.meta?.code === '42501'
}

const prisma = new PrismaClient({ datasourceUrl: process.env.DATABASE_URL })

const ROLLBACK = new Error('rls-fixture-rollback')
const U1 = 'rls_verify_unit_1'
const U2 = 'rls_verify_unit_2'
const USER_A = 'rls_verify_user_a'
const USER_B = 'rls_verify_user_b'
const L1 = 'rls_verify_lembaga_self'   // unitId null, createdBy A -> SELF only
const L2 = 'rls_verify_lembaga_unit1'  // unitId U1, createdBy B
const L3 = 'rls_verify_lembaga_unit2'  // unitId U2, createdBy B
const LT1 = 'rls_verify_letter_public'
const LT2 = 'rls_verify_letter_deleted'
const LT3 = 'rls_verify_letter_noslug'
const TM1 = 'rls_verify_titik_mukim_1'  // unitId U1
const TM2 = 'rls_verify_titik_mukim_2'  // unitId U2
const TD1 = 'rls_verify_titik_dakwah_1' // unitId U1
const DG1 = 'rls_verify_delegasi_a'     // unitId U1, userId USER_A
const JR1 = 'rls_verify_jurnal_a'       // delegasi DG1
const FIXTURE_PREFIX = 'rls_verify_'

type Tx = Prisma.TransactionClient

async function setScope(tx: Tx, scope: string | null, unitId: string | null = null, userId: string | null = null) {
  await tx.$executeRaw`SELECT set_config('app.scope', ${scope}, true)`
  await tx.$executeRaw`SELECT set_config('app.unit_id', ${unitId}, true)`
  await tx.$executeRaw`SELECT set_config('app.user_id', ${userId}, true)`
}

async function visibleTitikMukim(tx: Tx) {
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "TitikMukim" WHERE id IN (${TM1}, ${TM2}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function visibleJurnal(tx: Tx) {
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "JurnalHarianSafari" WHERE id = ${JR1}`
  return rows.map((r) => r.id)
}

async function visibleLembaga(tx: Tx) {
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "Lembaga" WHERE id IN (${L1}, ${L2}, ${L3}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function main() {
  console.log(`→ DATABASE_URL role check (${(process.env.DATABASE_URL ?? '').replace(/:[^:@/]+@/, ':***@').split('?')[0]})`)

  const [role] = await prisma.$queryRaw<{ current_user: string; rolsuper: boolean; rolbypassrls: boolean }[]>`
    SELECT current_user, rolsuper, rolbypassrls FROM pg_roles WHERE rolname = current_user`
  check('role is not superuser', role.rolsuper, false)
  check('role does not bypass RLS', role.rolbypassrls, false)

  const tables = await prisma.$queryRaw<{ relname: string; relrowsecurity: boolean; relforcerowsecurity: boolean }[]>`
    SELECT c.relname, c.relrowsecurity, c.relforcerowsecurity
    FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relname = ANY(${TENANT_TABLES})`
  check('every tenant table has FORCE RLS', [tables.filter((t) => t.relrowsecurity && t.relforcerowsecurity).length, tables.length], [TENANT_TABLES.length, TENANT_TABLES.length])

  const policies = await prisma.$queryRaw<{ policyname: string }[]>`
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename = ANY(${TENANT_TABLES})`
  const policyNames = new Set(policies.map((p) => p.policyname))
  const expectedPolicies = TENANT_TABLES.flatMap((t) =>
    ['select', 'insert', 'update', 'delete'].map((cmd) => `${t}_tenant_${cmd}`),
  )
  check('4 tenant policies on every tenant table', expectedPolicies.filter((n) => !policyNames.has(n)), [])

  try {
    await prisma.$transaction(async (tx) => {
      await setScope(tx, 'PUSAT')
      await tx.$executeRaw`INSERT INTO "User"(id, email, name, "updatedAt") VALUES
        (${USER_A}, 'rls-verify-a@test.invalid', 'RLS A', now()),
        (${USER_B}, 'rls-verify-b@test.invalid', 'RLS B', now())`
      await tx.$executeRaw`INSERT INTO "UnitOrganisasi"(id, "namaUnit", "levelCode", "updatedAt") VALUES
        (${U1}, 'RLS Unit 1', 'RLS_TEST_1', now()),
        (${U2}, 'RLS Unit 2', 'RLS_TEST_2', now())`
      await tx.$executeRaw`INSERT INTO "Lembaga"(id, "namaLembaga", "namaPimpinan", "alamatLengkap", kategori, "unitId", "createdById", "updatedAt") VALUES
        (${L1}, 'RLS Self', 'Pimpinan', 'Alamat', 'INTERNAL', NULL, ${USER_A}, now()),
        (${L2}, 'RLS Unit 1', 'Pimpinan', 'Alamat', 'INTERNAL', ${U1}, ${USER_B}, now()),
        (${L3}, 'RLS Unit 2', 'Pimpinan', 'Alamat', 'INTERNAL', ${U2}, ${USER_B}, now())`
      await tx.$executeRaw`INSERT INTO "Letter"(id, type, pengirim, perihal, "isiSurat", "verificationSlug", "createdById", "unitId", "updatedAt", "deletedAt") VALUES
        (${LT1}, 'KELUAR', 'PUSAT', 'Publik', 'isi', 'rls-verify-public', ${USER_A}, ${U1}, now(), NULL),
        (${LT2}, 'KELUAR', 'PUSAT', 'Terhapus', 'isi', 'rls-verify-deleted', ${USER_A}, ${U1}, now(), now()),
        (${LT3}, 'KELUAR', 'PUSAT', 'Tanpa slug', 'isi', NULL, ${USER_A}, ${U1}, now(), NULL)`
      await tx.$executeRaw`INSERT INTO "TitikMukim"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt") VALUES
        (${TM1}, 'TM 1', 'Alamat', 'Jawa Timur', 'Surabaya', 'Kec', 'Desa', ${U1}, now()),
        (${TM2}, 'TM 2', 'Alamat', 'Jawa Timur', 'Sidoarjo', 'Kec', 'Desa', ${U2}, now())`
      await tx.$executeRaw`INSERT INTO "TitikDakwah"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt") VALUES
        (${TD1}, 'TD 1', 'Alamat', 'Jawa Timur', 'Surabaya', 'Kec', 'Desa', ${U1}, now())`
      await tx.$executeRaw`INSERT INTO "DelegasiSafari"(id, "titikMukimId", "titikDakwahId", "userId", "namaLengkap", "noHp", "unitId", "updatedAt") VALUES
        (${DG1}, ${TM1}, ${TD1}, ${USER_A}, 'Delegasi A', '0812', ${U1}, now())`
      await tx.$executeRaw`INSERT INTO "JurnalHarianSafari"(id, "delegasiId", tanggal, kegiatan, "jenisKegiatan", lokasi, "updatedAt") VALUES
        (${JR1}, ${DG1}, now(), 'Kultum', 'KULTUM', 'TITIK_MUKIM', now())`

      await setScope(tx, null)
      check('no context: Lembaga invisible', (await visibleLembaga(tx)).length, 0)
      check('no context: Letter invisible', (await tx.$queryRaw<{ id: string }[]>`SELECT id FROM "Letter" WHERE id IN (${LT1}, ${LT2}, ${LT3})`).length, 0)

      await setScope(tx, 'UNIT', U1)
      check('UNIT 1: sees own unit only', await visibleLembaga(tx), [L2])
      await setScope(tx, 'UNIT', U2)
      check('UNIT 2: sees own unit only', await visibleLembaga(tx), [L3])
      await setScope(tx, 'UNIT', U1, USER_A)
      check('UNIT 1: SELF row from another unit stays hidden', (await visibleLembaga(tx)).includes(L1), false)

      await setScope(tx, 'PUSAT')
      check('PUSAT: sees all', (await visibleLembaga(tx)).length, 3)

      await setScope(tx, 'SELF', null, USER_A)
      check('SELF: sees own created row only', await visibleLembaga(tx), [L1])
      check('SELF: delegate sees own jurnal', await visibleJurnal(tx), [JR1])
      await setScope(tx, null)
      check('no context: TitikMukim invisible', (await visibleTitikMukim(tx)).length, 0)
      check('no context: Jurnal invisible', (await visibleJurnal(tx)).length, 0)
      await setScope(tx, 'UNIT', U1)
      check('UNIT 1: sees own TitikMukim only', await visibleTitikMukim(tx), [TM1])
      await setScope(tx, 'UNIT', U2)
      check('UNIT 2: sees own TitikMukim only', await visibleTitikMukim(tx), [TM2])
      await setScope(tx, 'PUSAT')
      check('PUSAT: sees all TitikMukim', (await visibleTitikMukim(tx)).length, 2)

      await setScope(tx, 'PUBLIC')
      check('PUBLIC: no Lembaga access', (await visibleLembaga(tx)).length, 0)
      const publicLetters = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM "Letter" WHERE id IN (${LT1}, ${LT2}, ${LT3}) ORDER BY id`
      check('PUBLIC: only verifiable, undeleted letters', publicLetters.map((r) => r.id), [LT1])

      await setScope(tx, 'UNIT', U1)
      await tx.$executeRaw`UPDATE "Letter" SET "deletedAt" = now() WHERE id = ${LT1}`
      await setScope(tx, 'PUBLIC')
      const afterSoftDelete = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM "Letter" WHERE id IN (${LT1}, ${LT2}, ${LT3}) ORDER BY id`
      check('PUBLIC: soft-deleted letter drops out', afterSoftDelete.length, 0)

      await setScope(tx, 'UNIT', U1)
      const deleted = await tx.$executeRaw`DELETE FROM "Lembaga" WHERE id = ${L3}`
      check('UNIT 1: cannot delete UNIT 2 row', deleted, 0)

      // Last: a denied INSERT aborts the transaction, so it must be the final statement.
      const insertDenied = await tx.$executeRaw`INSERT INTO "Lembaga"(id, "namaLembaga", "namaPimpinan", "alamatLengkap", kategori, "unitId", "updatedAt")
        VALUES ('rls_verify_forbidden', 'Forbidden', 'Pimpinan', 'Alamat', 'INTERNAL', ${U2}, now())`
        .then(
          () => 'inserted',
          (error: unknown) => {
            if (!isRlsDenial(error)) throw error
            return 'denied'
          },
        )
      check('UNIT 1: cannot insert into UNIT 2', insertDenied, 'denied')

      throw ROLLBACK
    }, { timeout: 30_000 })
  } catch (error) {
    if (error !== ROLLBACK) throw error
  }

  const leftovers = await prisma.$transaction(async (tx) => {
    await setScope(tx, 'PUSAT')
    return tx.$queryRaw<{ n: bigint }[]>`
      SELECT (SELECT count(*) FROM "Lembaga" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "Letter" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "User" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "UnitOrganisasi" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "TitikMukim" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "TitikDakwah" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "DelegasiSafari" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "JurnalHarianSafari" WHERE id LIKE ${FIXTURE_PREFIX + '%'}) AS n`
  })
  check('fixtures rolled back', Number(leftovers[0].n), 0)

  console.log(failures.length === 0 ? '\n✅ RLS verification passed' : `\n❌ ${failures.length} check(s) failed`)
  process.exitCode = failures.length === 0 ? 0 : 1
}

main()
  .catch((error) => {
    console.error('❌ RLS verification error:', error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
