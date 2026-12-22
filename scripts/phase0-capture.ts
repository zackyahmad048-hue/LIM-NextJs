import { chromium } from 'playwright'
import { mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

const HTTP_BASE = process.env.PHASE0_BASE_URL ?? 'http://localhost:3100'
const HTTPS_BASE = process.env.PHASE0_HTTPS_BASE ?? 'https://localhost:3443'
const OUT = process.argv[2] ?? 'docs/frontend/audit-ui-screens'

type Cookie = { name: string; value: string; domain: string; path: string; expires: number; httpOnly: boolean; secure: boolean; sameSite: 'Strict' | 'Lax' | 'None' }

const CREDS: Record<string, { email: string; password: string }> = JSON.parse(readFileSync('/tmp/opencode/phase0-creds.json', 'utf8'))

const VIEWPORTS = [
  { key: '390', width: 390, height: 844, mobile: true },
  { key: '820', width: 820, height: 1180, mobile: true },
  { key: '1440', width: 1440, height: 900, mobile: false },
] as const

const THEMES = ['light', 'dark'] as const

const PRIMARY: Array<{ role: string; slug: string }> = [
  { role: 'OWNER', slug: 'owner' },
  { role: 'ADMIN_SEKRETARIAT', slug: 'admin' },
  { role: 'ADMIN_BIDANG_SAFARI', slug: 'bidang-safari' },
  { role: 'ADMIN_BIDANG_PESANTREN_RAMADAN', slug: 'bidang-pesantren' },
  { role: 'CONTENT_MANAGER', slug: 'cms' },
  { role: 'TIM_WAJIB_KHIDMAH', slug: 'tim-wk' },
  { role: 'PANITIA_SAFARI_DAERAH', slug: 'panitia-safari' },
]

async function loginCookies(role: string): Promise<Cookie[]> {
  const cred = CREDS[role]
  if (!cred) throw new Error(`missing creds for ${role}`)
  const browser = await chromium.launch()
  const context = await browser.newContext({ baseURL: HTTPS_BASE, ignoreHTTPSErrors: true })
  const resp = await context.request.post('/api/auth/sign-in/email', {
    data: { email: cred.email, password: cred.password },
    headers: { Origin: HTTPS_BASE, Referer: `${HTTPS_BASE}/login` },
  })
  if (!resp.ok()) throw new Error(`login ${role} failed: ${resp.status()} ${await resp.text().catch(() => '')}`)
  const state = await context.storageState()
  await context.close()
  await browser.close()
  return state.cookies.map((c) => ({ name: c.name, value: c.value, domain: c.domain, path: c.path, expires: c.expires, httpOnly: c.httpOnly, secure: c.secure, sameSite: c.sameSite as Cookie['sameSite'] }))
}

async function shotPage(opts: { base: string; route: string; file: string; viewport: { width: number; height: number; mobile: boolean }; colorScheme: 'light' | 'dark'; cookies?: Cookie[] }) {
  const browser = await chromium.launch()
  const context = await browser.newContext({
    baseURL: opts.base,
    viewport: { width: opts.viewport.width, height: opts.viewport.height },
    colorScheme: opts.colorScheme,
    ignoreHTTPSErrors: true,
    isMobile: opts.viewport.mobile,
    ...(opts.cookies ? { storageState: { cookies: opts.cookies, origins: [] } } : {}),
  })
  const page = await context.newPage()
  await page.goto(opts.route, { waitUntil: 'domcontentloaded', timeout: 30000 })
  await page.waitForTimeout(1500)
  // paksa tema next-themes via localStorage + class agar deterministik
  await page.evaluate((theme) => {
    try { localStorage.setItem('theme', theme) } catch {}
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  }, opts.colorScheme)
  await page.waitForTimeout(500)
  await page.screenshot({ path: opts.file, fullPage: false })
  await context.close()
  await browser.close()
  console.log('shot', opts.file)
}

async function main() {
  mkdirSync(OUT, { recursive: true })
  // Public (sudah ada, tapi tangkap ulang agar dari build ini)
  const publics = [
    { route: '/', name: 'home' },
    { route: '/tentang', name: 'tentang' },
    { route: '/artikel', name: 'artikel' },
  ]
  for (const p of publics) {
    for (const v of VIEWPORTS) {
      for (const t of THEMES) {
        await shotPage({ base: HTTP_BASE, route: p.route, file: path.join(OUT, `${p.name}-${v.key}-${t}.png`), viewport: v, colorScheme: t })
      }
    }
  }

  // Dashboard per 7 role utama
  for (const pr of PRIMARY) {
    const cookies = await loginCookies(pr.role)
    for (const v of VIEWPORTS) {
      for (const t of THEMES) {
        await shotPage({
          base: HTTPS_BASE,
          route: '/dashboard',
          file: path.join(OUT, `dashboard-${pr.slug}-${v.key}-${t}.png`),
          viewport: v,
          colorScheme: t,
          cookies,
        })
      }
    }
  }
}

main().catch((e) => { console.error(e); process.exit(1) })
