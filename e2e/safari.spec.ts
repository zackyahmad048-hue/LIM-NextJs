import { test, expect, type Page } from '@playwright/test'
import { prisma } from '../lib/prisma'
import { runWithTenantContext } from '../lib/tenant-context'
import { runWithFreshBypass } from '../modules/fresh-start/infrastructure/fresh-actor'

// Alur kunci Safari fresh-start ujung ke ujung (standar: issue Standar E2E Safari).
// Database fresh WAJIB branch khusus E2E (E2E_FRESH_DATABASE_URL) — spec ini
// menolak berjalan bila env itu kosong atau menunjuk host production fresh-start.
// Data awal dibuat langsung di DB dengan prefix unik per run dan dibersihkan di afterAll.

const RUN = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
const PREFIX = `e2e-safari-${RUN}`
const PANITIA_NAME = `${PREFIX} Panitia`
const KODE_INDEKS = `E2E-${RUN}`
const DELEGASI_NAME = `${PREFIX} Delegasi`
const PANITIA_EMAIL = `${PREFIX}-panitia@contoh.test`
const DELEGASI_EMAIL = `${PREFIX}-delegasi@contoh.test`
const PASSWORD = 'e2e-Rahasia-123'
const PERIODE = '1448H'
const KULTUM_TEXT = `Kultum E2E ${RUN}`
const OWNER_EMAIL = process.env.E2E_OWNER_EMAIL ?? 'owner@lim.or.id'
const OWNER_PASSWORD = process.env.E2E_OWNER_PASSWORD ?? 'owner123'
const APP_URL = process.env.BETTER_AUTH_URL ?? 'http://localhost:3000'

const ids = {
  panitiaUser: '',
  delegasiUser: '',
  panitia: '',
  delegasi: '',
  akunPanitia: '',
  akunDelegasi: '',
}

// Tabel utama memakai RLS; fixture user berjalan dengan scope PUSAT (pola wajib-khidmah).
const PUSAT = { scope: 'PUSAT' as const, unitId: null, userId: null }
function inPusat<T>(fn: () => Promise<T>): Promise<T> {
  return runWithTenantContext(PUSAT, fn)
}

async function login(page: Page, email: string, password: string) {
  await page.goto('/login')
  await page.locator('input#email').fill(email)
  await page.locator('input#password').fill(password)
  await page.getByRole('button', { name: 'Masuk' }).click()
  await page.waitForURL('**/dashboard', { timeout: 60_000 })
}

// User uji dibuat lewat endpoint Better Auth agar password di-hash oleh aplikasi.
async function signUp(email: string, name: string) {
  const response = await fetch(`${APP_URL}/api/auth/sign-up/email`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'http://localhost:3000' },
    body: JSON.stringify({ email, name, password: PASSWORD }),
  })
  if (!response.ok) throw new Error(`Gagal sign up ${email}: ${response.status} ${await response.text()}`)
}

test.describe('Safari fresh-start', () => {
  test.describe.configure({ mode: 'serial' })

  test.beforeAll(async () => {
    const freshUrl = process.env.E2E_FRESH_DATABASE_URL ?? ''
    if (!freshUrl) {
      test.skip(true, 'E2E_FRESH_DATABASE_URL tidak tersedia; E2E Safari butuh branch Neon khusus E2E (lihat standar E2E Safari).')
      return
    }
    if (freshUrl.includes('ep-damp-hall')) {
      test.skip(true, 'E2E_FRESH_DATABASE_URL menunjuk database production fresh-start; menolak berjalan.')
      return
    }

    await inPusat(async () => {
      const owner = await prisma.user.findUnique({ where: { email: OWNER_EMAIL }, select: { id: true } })
      if (!owner) {
        test.skip(true, `Akun owner ${OWNER_EMAIL} tidak ditemukan; jalankan bun run db:seed.`)
        return
      }

      await signUp(PANITIA_EMAIL, PANITIA_NAME)
      await signUp(DELEGASI_EMAIL, DELEGASI_NAME)

      const panitiaUser = await prisma.user.findUniqueOrThrow({ where: { email: PANITIA_EMAIL }, select: { id: true } })
      const delegasiUser = await prisma.user.findUniqueOrThrow({ where: { email: DELEGASI_EMAIL }, select: { id: true } })
      ids.panitiaUser = panitiaUser.id
      ids.delegasiUser = delegasiUser.id
      await prisma.user.update({
        where: { id: panitiaUser.id },
        data: { role: 'PANITIA_SAFARI_DAERAH', emailVerified: true },
      })
      await prisma.user.update({
        where: { id: delegasiUser.id },
        data: { role: 'DELEGASI_SAFARI_DAERAH', emailVerified: true },
      })
    })

    await runWithFreshBypass(async (db) => {
      const panitia = await db.panitiaSafariDaerah.create({
        data: { nama: PANITIA_NAME, kodeIndeks: KODE_INDEKS, tingkat: 'PC' },
      })
      ids.panitia = panitia.id

      const delegasi = await db.delegasiSafariRamadan.create({
        data: {
          namaDelegasi: DELEGASI_NAME,
          panitiaSafariDaerahId: panitia.id,
          titikDakwah: 'Masjid E2E',
          titikMukim: 'Rumah mediator E2E',
          namaMediator: 'Mediator E2E',
          asalDaerah: 'Kediri',
        },
      })
      ids.delegasi = delegasi.id

      const akunPanitia = await db.akun.create({
        data: {
          nama: PANITIA_NAME,
          email: PANITIA_EMAIL,
          userId: ids.panitiaUser,
          jenisAkun: 'PANITIA_SAFARI_DAERAH',
          panitiaSafariDaerahId: panitia.id,
        },
      })
      ids.akunPanitia = akunPanitia.id

      const akunDelegasi = await db.akun.create({
        data: {
          nama: DELEGASI_NAME,
          email: DELEGASI_EMAIL,
          userId: ids.delegasiUser,
          jenisAkun: 'DELEGASI_SAFARI_RAMADAN',
          panitiaSafariDaerahId: panitia.id,
          delegasiSafariRamadanId: delegasi.id,
        },
      })
      ids.akunDelegasi = akunDelegasi.id
    })
  })

  test.afterAll(async () => {
    if (ids.panitia) {
      await runWithFreshBypass(async (db) => {
        await db.jurnalHarianSafariRamadan.deleteMany({ where: { delegasiId: ids.delegasi } })
        await db.laporanSafariI.deleteMany({ where: { panitiaSafariDaerahId: ids.panitia } })
        await db.laporanSafariII.deleteMany({ where: { panitiaSafariDaerahId: ids.panitia } })
        await db.laporanSafariIII.deleteMany({ where: { panitiaSafariDaerahId: ids.panitia } })
        await db.laporanSafariIV.deleteMany({ where: { panitiaSafariDaerahId: ids.panitia } })
        await db.laporanSafariV.deleteMany({ where: { panitiaSafariDaerahId: ids.panitia } })
        await db.akun.deleteMany({ where: { id: { in: [ids.akunPanitia, ids.akunDelegasi] } } })
        await db.delegasiSafariRamadan.deleteMany({ where: { id: ids.delegasi } })
        await db.panitiaSafariDaerah.deleteMany({ where: { id: ids.panitia } })
      })
    }
    const userIds = [ids.panitiaUser, ids.delegasiUser].filter(Boolean)
    if (userIds.length > 0) {
      await inPusat(() => prisma.user.deleteMany({ where: { id: { in: userIds } } }))
    }
  })

  test('pengelola membuka dashboard Safari', async ({ page }) => {
    test.setTimeout(180_000)
    await login(page, OWNER_EMAIL, OWNER_PASSWORD)
    await page.goto('/dashboard/safari')
    await expect(page.getByRole('heading', { name: 'Dashboard Safari Ramadan' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Kepanitiaan' })).toBeVisible()
  })

  test('redirect kanonis halaman lama', async ({ page }) => {
    test.setTimeout(180_000)
    await login(page, OWNER_EMAIL, OWNER_PASSWORD)
    await page.goto('/dashboard/safari/jurnal')
    await expect(page).toHaveURL(/\/dashboard\/fresh\/jurnal$/, { timeout: 30_000 })
    await page.goto('/dashboard/safari/laporan5')
    await expect(page).toHaveURL(/\/dashboard\/fresh\/laporan$/, { timeout: 30_000 })
  })

  test('delegasi mengirim jurnal harian', async ({ page }) => {
    test.setTimeout(180_000)
    await login(page, DELEGASI_EMAIL, PASSWORD)
    await page.goto('/dashboard/fresh/jurnal')

    await page.locator('select[name="delegasiId"]').selectOption(ids.delegasi)
    await page.locator('input[name="kultum.dilaksanakan"]').check()
    const kultumIsi = page.locator('input[name="kultum.isi"]')
    await expect(kultumIsi).toBeEnabled()
    await kultumIsi.fill(KULTUM_TEXT)
    await page.locator('input[name="kegiatanPositifLain"]').fill(`Positif E2E ${RUN}`)
    await page.locator('textarea[name="kendala.catatan"]').fill(`Kendala E2E ${RUN}`)
    await page.locator('textarea[name="catatanUmum"]').fill(`Catatan E2E ${RUN}`)

    await page.getByRole('button', { name: 'Kirim Jurnal' }).click()
    await expect
      .poll(
        async () =>
          runWithFreshBypass(async (db) => {
            const row = await db.jurnalHarianSafariRamadan.findFirst({
              where: { delegasiId: ids.delegasi },
              select: { id: true },
            })
            return row?.id ?? null
          }),
        { timeout: 60_000 }
      )
      .not.toBeNull()
  })

  test('panitia mengirim laporan dan pengelola menerima', async ({ page }) => {
    test.setTimeout(180_000)
    await login(page, PANITIA_EMAIL, PASSWORD)
    await page.goto('/dashboard/fresh/laporan/1/' + PERIODE)

    await page.locator('select[name="panitiaSafariDaerahId"]').selectOption(ids.panitia)
    await page.locator('input[name="periode"]').fill(PERIODE)
    await page.locator('[name="jumlahDelegasiWajib"]').fill('2')
    await page.locator('[name="jumlahDelegasiNonWajib"]').fill('0')
    await page.locator('[name="jumlahDelegasiQodlo"]').fill('0')
    await page.locator('[name="teknisPemberangkatan"]').fill(`Teknis E2E ${RUN}`)
    await page.locator('[name="lokasiSafariDakwah"]').fill('Kediri')
    await page.locator('[name="titikDakwah"]').fill('Masjid E2E')
    await page.locator('[name="titikMukim"]').fill('Rumah mediator E2E')
    await page.locator('[name="mckDanFasilitas"]').fill('Cukup')

    await page.getByRole('button', { name: 'Simpan Draft' }).click()
    await expect
      .poll(
        async () =>
          runWithFreshBypass(async (db) => {
            const row = await db.laporanSafariI.findFirst({
              where: { panitiaSafariDaerahId: ids.panitia, periode: PERIODE },
              select: { status: true },
            })
            return row?.status ?? null
          }),
        { timeout: 20_000 }
      )
      .toBe('DRAFT')

    await page.getByRole('button', { name: 'Kirim', exact: true }).click()
    await page.waitForLoadState('networkidle')
    await expect
      .poll(
        async () =>
          runWithFreshBypass(async (db) => {
            const row = await db.laporanSafariI.findFirst({
              where: { panitiaSafariDaerahId: ids.panitia, periode: PERIODE },
              select: { status: true },
            })
            return row?.status ?? null
          }),
        { timeout: 20_000 }
      )
      .toBe('DIKIRIM')

    await login(page, OWNER_EMAIL, OWNER_PASSWORD)
    await page.goto(`/dashboard/fresh/laporan/1/${PERIODE}?panitia=${ids.panitia}`)
    await page.getByRole('button', { name: 'Terima', exact: true }).click()
    await expect
      .poll(
        async () =>
          runWithFreshBypass(async (db) => {
            const row = await db.laporanSafariI.findFirst({
              where: { panitiaSafariDaerahId: ids.panitia, periode: PERIODE },
              select: { status: true },
            })
            return row?.status ?? null
          }),
        { timeout: 60_000 }
      )
      .toBe('DITERIMA')
  })

  test('dialog jurnal pengelola dapat disaring', async ({ page }) => {
    test.setTimeout(180_000)
    await login(page, OWNER_EMAIL, OWNER_PASSWORD)
    await page.goto('/dashboard/safari')

    await page.locator('input[placeholder="Cari delegasi, daerah, atau titik..."]').fill(DELEGASI_NAME)
    const baris = page.locator('tr', { hasText: DELEGASI_NAME })
    await expect(baris).toBeVisible()
    await baris.getByRole('button', { name: 'Tampilkan Jurnal' }).click()

    await expect(page.getByRole('heading', { name: `Jurnal: ${DELEGASI_NAME}` })).toBeVisible()
    const saring = page.locator('input[placeholder="Saring tanggal atau kegiatan..."]')
    await saring.fill(KULTUM_TEXT)
    await expect(page.getByText(KULTUM_TEXT)).toBeVisible()

    await saring.fill('tidak-ada-xyz')
    await expect(page.getByText('Tidak ada jurnal yang cocok dengan filter.')).toBeVisible()
  })
})
