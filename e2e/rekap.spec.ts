import { test, expect, type Page } from '@playwright/test'

const OWNER_EMAIL = process.env.E2E_OWNER_EMAIL ?? 'owner@lim.or.id'
const OWNER_PASSWORD = process.env.E2E_OWNER_PASSWORD ?? 'owner123'

async function login(page: Page) {
  await page.goto('/login')
  await page.locator('input#email').fill(OWNER_EMAIL)
  await page.locator('input#password').fill(OWNER_PASSWORD)
  await page.getByRole('button', { name: 'Masuk' }).click()
  await page.waitForURL('**/dashboard', { timeout: 60_000 })
}

async function getFirstRekapHref(page: Page): Promise<string | null> {
  await page.goto('/dashboard/wajib-khidmah/penugasan')
  // Tunggu tabel penugasan load
  const row = page.locator('[data-slot="reui-data-table-cards"] li, [data-slot="reui-data-grid-table"] tbody tr').first()
  if (await row.count() === 0) return null
  // Ambil href langsung ke halaman rekap (selector yang benar)
  const link = row.locator('a[href*="/laporan/rekap/"]').first()
  if (await link.count() > 0) {
    return await link.getAttribute('href')
  }
  return null
}

test.describe('Rekap Bulanan', () => {
  test.beforeAll(async () => {
    // Job e2e-smoke CI tidak punya DATABASE_URL, sehingga spec ini akan di-skip.
    // Cakupan e2e hanya berjalan lokal atau di environment dengan DB.
    if (!process.env.DATABASE_URL) {
      test.skip(true, 'DATABASE_URL tidak tersedia; E2E butuh database dev. Di CI job e2e-smoke tidak ada DB, jadi cakupan = 0.')
    }
  })

  test('rekap bulanan page renders with detail table', async ({ page }) => {
    await login(page)
    const rekapHref = await getFirstRekapHref(page)
    
    if (!rekapHref) {
      test.skip(true, 'Tidak ada penugasan dengan link rekap di database untuk diuji.')
      return
    }
    
    // Navigasi langsung via href (sudah include query params bulan/tahun jika ada)
    await page.goto(rekapHref)
    
    // Should show the page title
    await expect(page.locator('h2:has-text("Rekap Bulanan")')).toBeVisible({ timeout: 30_000 })
    
    // Should show the detail table section
    await expect(page.locator('text=Detail Harian')).toBeVisible({ timeout: 30_000 })
    
    // Should show the ReuiDataTable (mobile cards or desktop table)
    const tableOrCards = page.locator('[data-slot="reui-data-table-cards"], [data-slot="reui-data-grid-table"]')
    await expect(tableOrCards.first()).toBeVisible({ timeout: 30_000 })
  })
})