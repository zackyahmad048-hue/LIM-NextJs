import { test, expect, type Page } from '@playwright/test'
import { dbTersedia, cariUserByEmail, hapusJurnalPada, pastikanDelegasi } from './safari-db'

// E2E Safari Jurnal: delegasi mengirim jurnal TPQ, jurnal tanggal sama ditolak
// (CONFLICT), dan delegasi tidak punya tombol Perbaiki.
// Butuh: DB dev/lokal + akun DELEGASI_SAFARI_DAERAH (E2E_DELEGASI_*).
// Tanggal 2026-02-20 berada dalam rentang jurnal Ramadhan 1447 H (H-2 s.d. 23 Ramadhan)
// dan sudah lewat, sehingga lolos validasi tanggal (tidak boleh di masa depan).

const TANGGAL_JURNAL = '2026-02-20'

test.describe('Safari Jurnal (Delegasi & Pengelola)', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })
  // Dev server (Turbopack) lambat pada compile pertama.
  test.setTimeout(120_000)
  test.describe.configure({ mode: 'serial' })

  const delegasiEmail = process.env.E2E_DELEGASI_EMAIL
  const delegasiPassword = process.env.E2E_DELEGASI_PASSWORD
  const ownerEmail = process.env.E2E_OWNER_EMAIL
  const ownerPassword = process.env.E2E_OWNER_PASSWORD

  const configured = Boolean(delegasiEmail && delegasiPassword && ownerEmail && ownerPassword)

  async function login(page: Page, email: string, password: string) {
    await page.goto('/login')
    await page.locator('input#email').fill(email)
    await page.locator('input#password').fill(password)
    await page.getByRole('button', { name: 'Masuk', exact: true }).click()
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 30_000 })
  }

  test.skip(!configured || !dbTersedia(), 'Butuh DB dev + akun fixture (E2E_DELEGASI_*, E2E_OWNER_*)')

  test('delegasi: jurnal TPQ terkirim, tanggal sama ditolak, tombol Perbaiki tidak ada', async ({ page }) => {
    // Bersihkan jurnal lama pada tanggal yang sama agar spec bisa dijalankan ulang.
    const user = await cariUserByEmail(delegasiEmail!)
    if (!user) throw new Error(`User ${delegasiEmail} tidak ada di DB`)
    await pastikanDelegasi(user.id)
    await hapusJurnalPada(user.id, TANGGAL_JURNAL)

    await login(page, delegasiEmail!, delegasiPassword!)
    await page.goto('/dashboard/safari/jurnal')
    await expect(page.getByRole('heading', { name: 'Safari Ramadan: Jurnal Harian' })).toBeVisible()

    await page.locator('input[name="tanggal"]').fill(TANGGAL_JURNAL)
    await page.locator('input[name="mengajarTpqDilaksanakan"]').check()
    await page.locator('input[name="jumlahSantriTpq"]').fill('15')
    await page.locator('textarea[name="pelajaranTpq"]').fill('Hafalan juz 30')
    await page.getByRole('button', { name: 'Kirim Jurnal' }).click()
    await expect(page.getByText('Berhasil disimpan.')).toBeVisible({ timeout: 20_000 })

    // Jurnal kedua pada tanggal sama -> CONFLICT.
    await page.locator('input[name="tanggal"]').fill(TANGGAL_JURNAL)
    await page.locator('input[name="mengajarTpqDilaksanakan"]').check()
    await page.locator('input[name="jumlahSantriTpq"]').fill('20')
    await page.locator('textarea[name="pelajaranTpq"]').fill('Hafalan juz 29')
    await page.getByRole('button', { name: 'Kirim Jurnal' }).click()
    await expect(page.getByText('Jurnal tanggal ini sudah terkirim')).toBeVisible({ timeout: 20_000 })

    // Delegasi tidak boleh memperbaiki jurnal.
    await expect(page.getByRole('link', { name: 'Perbaiki' })).toHaveCount(0)
  })

  test('pengelola: dapat membuka form perbaiki jurnal', async ({ page }) => {
    await login(page, ownerEmail!, ownerPassword!)
    await page.goto('/dashboard/safari/jurnal')
    await expect(page.getByRole('heading', { name: 'Safari Ramadan: Jurnal Harian' })).toBeVisible()

    const editLink = page.getByRole('link', { name: 'Perbaiki' }).first()
    if ((await editLink.count()) === 0) test.skip(true, 'Belum ada jurnal di DB (butuh fixture)')
    await editLink.click()
    await expect(page.getByRole('button', { name: 'Simpan Perbaikan' })).toBeVisible({ timeout: 20_000 })
  })
})
