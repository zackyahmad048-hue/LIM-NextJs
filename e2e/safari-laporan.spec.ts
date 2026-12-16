import { test, expect } from '@playwright/test'
import { dbTersedia, hapusLaporanPeriode, pastikanPanitia } from './safari-db'

// E2E Safari Laporan: OWNER membuat draft, mengirim, tombol Ubah hilang setelah
// terkirim, dan hapus terkirim wajib alasan >= 10 karakter.
// Butuh: DB dev/lokal + akun OWNER + minimal satu panitia Safari.

const PERIODE = '2099H'

test.describe('Safari Laporan (OWNER)', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })
  // Dev server (Turbopack) lambat pada compile pertama.
  test.setTimeout(120_000)
  test.describe.configure({ mode: 'serial' })

  const ownerEmail = process.env.E2E_OWNER_EMAIL ?? 'owner@lim.or.id'
  const ownerPassword = process.env.E2E_OWNER_PASSWORD ?? 'owner123'

  test.beforeEach(async ({ page }) => {
    if (!dbTersedia()) test.skip(true, 'Butuh DATABASE_URL (DB dev/lokal)')
    await hapusLaporanPeriode(PERIODE)
    await pastikanPanitia()

    page.on('dialog', (dialog) => dialog.accept())
    await page.goto('/login')
    await page.locator('input#email').fill(ownerEmail)
    await page.locator('input#password').fill(ownerPassword)
    await page.getByRole('button', { name: 'Masuk', exact: true }).click()
    await page.waitForURL(/\/dashboard/, { timeout: 30_000 }).catch(() => {})
    if (!page.url().includes('/dashboard')) test.skip(true, 'Login OWNER gagal (cek env E2E_OWNER_*)')
  })

  test('draft → kirim → tombol Ubah hilang → hapus terkirim butuh alasan ≥ 10 karakter', async ({ page }) => {
    await page.goto('/dashboard/safari/laporan?jenis=I')
    await expect(page.getByRole('heading', { name: 'Safari Ramadan: Laporan' })).toBeVisible()

    // Pengelola wajib memilih panitia.
    const panitiaSelect = page.locator('select[name="panitiaSafariDaerahId"]')
    if ((await panitiaSelect.count()) > 0) {
      const opsi = panitiaSelect.locator('option')
      if ((await opsi.count()) < 2) test.skip(true, 'Belum ada panitia di DB (butuh fixture)')
      const nilaiPanitia = await opsi.nth(1).getAttribute('value')
      await panitiaSelect.selectOption(nilaiPanitia!)
    }

    await page.locator('input[name="periode"]').fill(PERIODE)
    await page.locator('input[name="jumlahDelegasiWajib"]').fill('10')
    await page.locator('input[name="jumlahDelegasiNonWajib"]').fill('5')
    await page.locator('input[name="jumlahDelegasiQodlo"]').fill('2')
    await page.locator('input[name="teknisPemberangkatan"]').fill('Teknis pemberangkatan lancar')
    await page.locator('input[name="lokasiSafariDakwah"]').fill('Masjid Al-Ikhlas')
    await page.locator('input[name="titikDakwah"]').fill('Titik dakwah 1')
    await page.locator('input[name="titikMukim"]').fill('Titik mukim 1')
    await page.locator('input[name="mckDanFasilitas"]').fill('MCK memadai')

    await page.getByRole('button', { name: 'Simpan Draft' }).click()
    await expect(page.getByText('Berhasil disimpan.')).toBeVisible({ timeout: 20_000 })

    const baris = page.locator('tr', { hasText: PERIODE })
    await expect(baris).toBeVisible({ timeout: 20_000 })
    await expect(baris.getByRole('cell', { name: 'Draft', exact: true })).toBeVisible()

    // Kirim laporan.
    await baris.getByRole('button', { name: 'Kirim' }).click()
    await expect(baris.getByRole('cell', { name: 'Terkirim', exact: true })).toBeVisible({ timeout: 20_000 })
    await expect(baris.getByRole('link', { name: 'Ubah' })).toHaveCount(0)

    // Alasan < 10 karakter ditahan validasi browser: baris tetap terkirim.
    await baris.locator('input[name="alasan"]').fill('salah')
    await baris.getByRole('button', { name: 'Hapus Terkirim' }).click()
    await expect(baris.getByRole('cell', { name: 'Terkirim', exact: true })).toBeVisible()

    // Alasan >= 10 karakter: laporan terhapus.
    await baris.locator('input[name="alasan"]').fill('salah kirim periode laporan')
    await baris.getByRole('button', { name: 'Hapus Terkirim' }).click()
    await expect(page.locator('tr', { hasText: PERIODE })).toHaveCount(0, { timeout: 20_000 })
  })
})
