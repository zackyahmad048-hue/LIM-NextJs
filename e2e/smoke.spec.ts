import { test, expect } from '@playwright/test'

test('home page loads', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/.+/)
})

test('form permohonan guru bantu tampil tanpa login', async ({ page }) => {
  await page.goto('/permohonan-guru-bantu')
  await expect(page.getByRole('heading', { level: 1, name: 'Permohonan guru bantu' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Kirim permohonan' })).toBeVisible()
})
