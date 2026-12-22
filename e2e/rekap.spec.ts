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

test.describe('Rekap Bulanan', () => {
  test.beforeAll(async () => {
    if (!process.env.DATABASE_URL) {
      test.skip(true, 'DATABASE_URL tidak tersedia; E2E butuh database dev.')
    }
  })

  test('rekap bulanan page renders with detail table', async ({ page }) => {
    await login(page)
    await page.goto('/dashboard/wajib-khidmah/laporan/rekap/test-penugasan?bulan=1&tahun=2025')
    
    // Should show the page title
    await expect(page.locator('h2:has-text("Rekap Bulanan")')).toBeVisible({ timeout: 30_000 })
    
    // Should show the detail table section
    await expect(page.locator('text=Detail Harian')).toBeVisible({ timeout: 30_000 })
    
    // Should show the ReuiDataTable (mobile cards or desktop table)
    const tableOrCards = page.locator('[data-slot="reui-data-table-cards"], [data-slot="reui-data-grid-table"]')
    await expect(tableOrCards.first()).toBeVisible({ timeout: 30_000 })
  })
})
