import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:3000'

// Matriks browser penuh (spesifikasi Fase 0 perbaikan UI/motion) diaktifkan dengan
// E2E_FULL_BROWSERS=1. Job CI `e2e-smoke` hanya menginstal chromium, jadi default
// tetap Desktop Chrome agar CI tidak rusak.
//   E2E_FULL_BROWSERS=1 bunx playwright test --project=firefox --project=webkit ...
const fullMatrix = process.env.E2E_FULL_BROWSERS === '1'

// Pass reduced-motion: E2E_REDUCED_MOTION=reduce menjalankan ulang matriks dengan
// prefers-reduced-motion: reduce (verifikasi gejala macOS + spec Fase 3).
const reducedMotion =
  process.env.E2E_REDUCED_MOTION === 'reduce' ? ('reduce' as const) : undefined

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL,
    trace: 'on-first-retry',
    reducedMotion,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    ...(fullMatrix
      ? [
          { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
          { name: 'webkit', use: { ...devices['Desktop Safari'] } },
          { name: 'iphone', use: { ...devices['iPhone 13'] } },
          { name: 'ipad', use: { ...devices['iPad Pro 11'] } },
          { name: 'android', use: { ...devices['Pixel 5'] } },
        ]
      : []),
  ],
  // E2E_BASE_URL dipakai saat server sudah jalan (mis. dev server port lain).
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'bun run dev',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120000,
      },
})