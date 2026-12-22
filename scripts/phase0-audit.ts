// Fase 0 audit UI/motion — matriks rute × project × reduced-motion.
// Hanya alat tes: tidak mengubah kode aplikasi, tidak menulis DB selain sesi login.
// Jalankan setelah server fase0 hidup di PHASE0_BASE_URL (default :3100):
//   source /tmp/opencode/phase0.env
//   bunx tsx scripts/phase0-audit.ts --scope=public
//   bunx tsx scripts/phase0-audit.ts --scope=dashboard --role=OWNER
//   bunx tsx scripts/phase0-audit.ts --scope=all
// Hasil: /tmp/opencode/phase0-results/audit.jsonl (+ screenshot anomali di folder sama)
import { chromium, firefox, webkit, devices, type Browser, type BrowserContext, type Page } from 'playwright'
import { mkdirSync, writeFileSync, appendFileSync, existsSync, readFileSync } from 'node:fs'

// Output dir bisa dioverlay (PHASE0_OUT_DIR) agar run verifikasi Fase lain tidak
// mencampur data ke audit.jsonl Fase 0.
const OUT = process.env.PHASE0_OUT_DIR ?? '/tmp/opencode/phase0-results'

let CREDS: Record<string, { email: string; password: string }> = {}
try {
  CREDS = JSON.parse(readFileSync('/tmp/opencode/phase0-creds.json', 'utf8'))
} catch {
  console.error('phase0-creds.json tidak ditemukan — jalankan scripts/phase0-fixtures.ts dulu.')
}

// ---- matriks ----------------------------------------------------------------
type ProjectDef = {
  name: string
  engine: 'chromium' | 'firefox' | 'webkit'
  device?: string
  viewport: { width: number; height: number }
  note: string
  /**
   * Base URL per project. Cookie sesi better-auth ber-prefix __Secure- (secure:true,
   * NODE_ENV=production) — WebKit WPE menolak cookie Secure di atas http://localhost
   * (Chromium/Firefox menerimanya karena localhost trusted origin). Project berbasis
   * WebKit therefore memakai proxy HTTPS self-signed :3443 → :3100 (alat tes saja).
   */
  base: string
}

const HTTP_BASE = process.env.PHASE0_BASE_URL ?? 'http://localhost:3100'
const HTTPS_BASE = process.env.PHASE0_HTTPS_BASE ?? 'https://localhost:3443'

const PROJECTS: ProjectDef[] = [
  { name: 'desktop-chromium', engine: 'chromium', viewport: { width: 1440, height: 900 }, note: 'Chrome/Edge desktop 1440', base: HTTP_BASE },
  { name: 'desktop-firefox', engine: 'firefox', viewport: { width: 1440, height: 900 }, note: 'Firefox desktop 1440', base: HTTP_BASE },
  { name: 'desktop-webkit', engine: 'webkit', viewport: { width: 1440, height: 900 }, note: 'WebKit desktop ≈ Safari macOS', base: HTTPS_BASE },
  { name: 'iphone', engine: 'webkit', device: 'iPhone 13', viewport: { width: 390, height: 844 }, note: 'iPhone (iOS WebKit) 390', base: HTTPS_BASE },
  { name: 'ipad', engine: 'webkit', device: 'iPad Pro 11', viewport: { width: 834, height: 1194 }, note: 'iPad (iPadOS WebKit) 834', base: HTTPS_BASE },
  { name: 'android', engine: 'chromium', device: 'Pixel 5', viewport: { width: 393, height: 851 }, note: 'Android (Chromium) 393', base: HTTP_BASE },
]

const MOBILE_PROJECTS = new Set(['iphone', 'ipad', 'android'])
const MOTION_MODES = ['no-preference', 'reduce'] as const

const PUBLIC_ROUTES = [
  '/',
  '/tentang',
  '/artikel',
  '/artikel/phase0-uji-artikel',
  '/falak',
  '/permohonan-guru-bantu',
  '/verifikasi',
  '/verifikasi/kode-tidak-valid-uji',
  '/login',
  '/lupa-password',
  '/reset-password',
]

const DASHBOARD_EXTRA = ['/dashboard/ganti-sandi']
// 7 role utama: ambil seluruh rute nav yang ditemukan dari /dashboard.
const PRIMARY_NAV_ROLES = new Set([
  'OWNER',
  'ADMIN_SEKRETARIAT',
  'ADMIN_BIDANG_SAFARI',
  'ADMIN_BIDANG_PESANTREN_RAMADAN',
  'CONTENT_MANAGER',
  'TIM_WAJIB_KHIDMAH',
  'PANITIA_SAFARI_DAERAH',
])
const SETTLE_MS = 3000
// Mesin kecil (2 CPU / 3GB RAM): 2 context paralel per browser, project berurutan.
const PARALLEL = 2

// ---- helpers ----------------------------------------------------------------
type Cookie = {
  name: string
  value: string
  domain: string
  path: string
  expires: number
  httpOnly: boolean
  secure: boolean
  sameSite: 'Strict' | 'Lax' | 'None'
}

type StuckElement = {
  selector: string
  tag: string
  className: string
  parentDataMotion: string | null
  owner: string | null
  opacity: string
  transform: string
  inlineStyle: string
  hydrated: boolean | undefined
}

type MotionSample = {
  atMs: number
  hydrated: boolean | undefined
  stuckCount: number
  stuck: StuckElement[]
}

type Symptom = {
  consoleErrors: string[]
  pageErrors: string[]
  hydration: string[]
  overflowX: { scrollWidth: number; innerWidth: number } | null
  blank: boolean
  stuckHidden: number
  overlayBlocked: boolean
  coveredInteractives: number
  smallTouchTargets: Array<{ tag: string; text: string; w: number; h: number }>
  notchIssues: string[]
  motionTimeline: MotionSample[]
  redirectedTo: string | null
  httpStatus: number | null
}

function slugRoute(route: string) {
  return route.replace(/^\/+/, '').replace(/[\/\[\]]/g, '_') || 'root'
}

async function sampleMotion(page: Page, atMs: number): Promise<MotionSample> {
  return page.evaluate((ms) => {
    const hydrated = (window as Window & { __LIM_HYDRATED__?: boolean }).__LIM_HYDRATED__
    const ownerOf = (el: Element): string | null => {
      const key = Object.keys(el).find((k) => k.startsWith('__reactFiber$'))
      if (!key) return null
      let fiber: unknown = (el as unknown as Record<string, unknown>)[key]
      for (let i = 0; fiber && i < 20; i++) {
        const f = fiber as { type?: unknown; elementType?: unknown; return?: unknown; _debugOwner?: { name?: string } }
        const type = f.type ?? f.elementType
        if (typeof type === 'function' && type.name) return type.name
        if (f._debugOwner?.name) return f._debugOwner.name
        fiber = f.return
      }
      return null
    }
    const stuck: StuckElement[] = []
    for (const el of Array.from(document.querySelectorAll('[data-motion]'))) {
      const r = el.getBoundingClientRect()
      if (!(r.top < window.innerHeight && r.bottom > 0 && r.height > 0)) continue
      const cs = getComputedStyle(el)
      if (parseFloat(cs.opacity) >= 0.05) continue
      const parent = el.parentElement?.closest('[data-motion]')
      const cls = typeof el.className === 'string' ? el.className : ''
      stuck.push({
        selector: `${el.tagName.toLowerCase()}[data-motion]${cls ? '.' + cls.trim().split(/\s+/).slice(0, 3).join('.') : ''}`,
        tag: el.tagName.toLowerCase(),
        className: cls.slice(0, 160),
        parentDataMotion: parent ? `${parent.tagName.toLowerCase()}[data-motion]` : null,
        owner: ownerOf(el),
        opacity: cs.opacity,
        transform: cs.transform,
        inlineStyle: (el as HTMLElement).getAttribute('style') ?? '',
        hydrated,
      })
    }
    return { atMs: ms, hydrated, stuckCount: stuck.length, stuck }
  }, atMs)
}

async function visit(
  browser: Browser,
  project: ProjectDef,
  mode: (typeof MOTION_MODES)[number],
  route: string,
  cookies: Cookie[] | null,
  roleTag: string,
  shotDir: string,
  timeline = false,
): Promise<{ symptoms: Symptom; screenshot: string | null }> {
  const deviceOpts = project.device ? devices[project.device] : {}
  const context: BrowserContext = await browser.newContext({
    ...(deviceOpts as object),
    viewport: project.viewport,
    reducedMotion: mode,
    baseURL: project.base,
    ignoreHTTPSErrors: true,
    // Cookie diteruskan apa adanya (prefix __Secure- wajib secure:true, kalau
    // dipaksa false Chromium menolak dengan "Invalid cookie fields").
    ...(cookies ? { storageState: { cookies, origins: [] } } : {}),
  })
  const page: Page = await context.newPage()
  const symptoms: Symptom = {
    consoleErrors: [],
    pageErrors: [],
    hydration: [],
    overflowX: null,
    blank: false,
    stuckHidden: 0,
    overlayBlocked: false,
    coveredInteractives: 0,
    smallTouchTargets: [],
    notchIssues: [],
    motionTimeline: [],
    redirectedTo: null,
    httpStatus: null,
  }
  let screenshot: string | null = null

  page.on('console', (msg) => {
    if (msg.type() !== 'error') return
    const text = msg.text().slice(0, 300)
    symptoms.consoleErrors.push(text)
    if (/hydrat|did not match|Minified React error #(418|421|422|423|425)/i.test(text)) symptoms.hydration.push(text)
  })
  page.on('pageerror', (err) => {
    const text = String(err).slice(0, 300)
    symptoms.pageErrors.push(text)
    if (/hydrat|did not match|Minified React error/i.test(text)) symptoms.hydration.push(text)
  })

  try {
    const resp = await page.goto(route, { waitUntil: 'domcontentloaded', timeout: 30_000 })
    symptoms.httpStatus = resp?.status() ?? null
    if (timeline) {
      let elapsed = 0
      for (const at of [1000, 3000, 6000, 10000]) {
        await page.waitForTimeout(at - elapsed)
        elapsed = at
        symptoms.motionTimeline.push(await sampleMotion(page, at))
      }
      symptoms.stuckHidden = symptoms.motionTimeline.find((s) => s.atMs === 3000)?.stuckCount ?? 0
    } else {
      await page.waitForTimeout(SETTLE_MS)
    }
    const finalUrl = new URL(page.url())
    if (finalUrl.pathname !== route.split('#')[0] && finalUrl.pathname !== route) {
      symptoms.redirectedTo = finalUrl.pathname + finalUrl.search
    }
    const isMobile = MOBILE_PROJECTS.has(project.name)
    const probe = await page.evaluate((collectTouch: boolean) => {
      const de = document.documentElement
      const out: {
        textLen: number
        hasHeading: boolean
        stuck: number
        overlay: boolean
        covered: number
        scrollWidth: number
        innerWidth: number
        motionCount: number
        reduceMatches: boolean
        smallTouchTargets: Array<{ tag: string; text: string; w: number; h: number }>
        notchIssues: string[]
      } = {
        textLen: 0,
        hasHeading: false,
        stuck: 0,
        overlay: false,
        covered: 0,
        scrollWidth: de.scrollWidth,
        innerWidth: window.innerWidth,
        motionCount: 0,
        reduceMatches: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        smallTouchTargets: [],
        notchIssues: [],
      }
      out.textLen = (document.body?.innerText ?? '').trim().length
      out.hasHeading = !!document.querySelector('h1, h2')
      // Elemen animasi yang masih tersembunyi padahal berada di viewport.
      const movers = Array.from(document.querySelectorAll('[data-motion]'))
      out.motionCount = movers.length
      for (const el of movers) {
        const r = el.getBoundingClientRect()
        const inView = r.top < window.innerHeight && r.bottom > 0 && r.height > 0
        if (!inView) continue
        const cs = getComputedStyle(el)
        if (parseFloat(cs.opacity) < 0.05) out.stuck++
      }
      // Overlay fixed ber-z-index tinggi yang masih terlihat menutupi viewport
      // (gejala PageFade: overlay z-[70] opacity 1 bertahan tanpa/ sebelum JS).
      for (const el of Array.from(document.body?.querySelectorAll('*') ?? [])) {
        const cs = getComputedStyle(el as Element)
        if (cs.position !== 'fixed') continue
        const z = parseInt(cs.zIndex, 10)
        if (!Number.isFinite(z) || z < 60) continue
        const r = (el as Element).getBoundingClientRect()
        const covers = r.width >= window.innerWidth * 0.8 && r.height >= window.innerHeight * 0.8
        if (covers && parseFloat(cs.opacity) > 0.3) out.overlay = true
      }
      // Interaktif di viewport yang tertutup elemen lain di titik tengahnya.
      const interactives = Array.from(
        document.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>('a, button, input, select, textarea, [role="button"]'),
      ).filter((el) => {
        const r = el.getBoundingClientRect()
        return r.top >= 0 && r.bottom <= window.innerHeight && r.width > 0 && r.height > 0
      })
      for (const el of interactives.slice(0, 12)) {
        const r = el.getBoundingClientRect()
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
        if (top !== el && !el.contains(top) && !top?.contains(el)) out.covered++
      }
      // Target sentuh < 44px (elemen interaktif terlihat di viewport).
      // Hanya dihitung untuk viewport mobile/tablet (disuplai oleh caller).
      if (collectTouch) {
        const touchables = Array.from(
          document.querySelectorAll<HTMLElement>('a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [role="tab"]'),
        )
        for (const el of touchables) {
          const r = el.getBoundingClientRect()
          const inView = r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth
          if (!inView || r.width === 0 || r.height === 0) continue
          const cs = getComputedStyle(el)
          if (cs.visibility === 'hidden' || cs.display === 'none') continue
          if (r.width < 44 || r.height < 44) {
            const text = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('name') || '').trim().slice(0, 40)
            out.smallTouchTargets.push({ tag: el.tagName.toLowerCase(), text, w: Math.round(r.width), h: Math.round(r.height) })
          }
        }
        out.smallTouchTargets = out.smallTouchTargets.slice(0, 30)
      }

      // Indikasi notch/home-indicator: fixed/sticky di tepi atas/bawah tanpa safe-area.
      const edgeFixed = Array.from(document.querySelectorAll<HTMLElement>('header, nav, footer, [data-slot="sheet-content"], [class*="fixed"], [class*="sticky"]'))
      for (const el of edgeFixed) {
        const cs = getComputedStyle(el)
        if (!['fixed', 'sticky'].includes(cs.position)) continue
        const r = el.getBoundingClientRect()
        if (r.width < 40 || r.height < 10) continue
        const cls = (el.className && typeof el.className === 'string' ? el.className : '').slice(0, 120)
        const style = (el.getAttribute('style') || '')
        const hasSafeTop = /safe-area-inset-top|env\(safe-area-inset-top\)/.test(cls + style)
        const hasSafeBottom = /safe-area-inset-bottom|env\(safe-area-inset-bottom\)/.test(cls + style)
        if (cs.position === 'fixed' && r.top <= 1 && r.height > 20 && !hasSafeTop) {
          out.notchIssues.push(`fixed-top tanpa safe-area: <${el.tagName.toLowerCase()}> class="${cls.slice(0, 80)}"`)
        }
        if (cs.position === 'fixed' && Math.abs(r.bottom - window.innerHeight) <= 1 && r.height > 20 && !hasSafeBottom) {
          out.notchIssues.push(`fixed-bottom tanpa safe-area: <${el.tagName.toLowerCase()}> class="${cls.slice(0, 80)}"`)
        }
      }
      out.notchIssues = Array.from(new Set(out.notchIssues)).slice(0, 10)

      return out
    }, isMobile)
    symptoms.blank = probe.textLen < 30 && !probe.hasHeading
    symptoms.stuckHidden = probe.stuck
    symptoms.overlayBlocked = probe.overlay
    symptoms.coveredInteractives = probe.covered
    symptoms.smallTouchTargets = probe.smallTouchTargets
    symptoms.notchIssues = probe.notchIssues
    if (probe.scrollWidth > probe.innerWidth + 1) {
      symptoms.overflowX = { scrollWidth: probe.scrollWidth, innerWidth: probe.innerWidth }
    }

    const anomalous =
      symptoms.consoleErrors.length > 0 ||
      symptoms.pageErrors.length > 0 ||
      symptoms.hydration.length > 0 ||
      symptoms.overflowX !== null ||
      symptoms.blank ||
      symptoms.stuckHidden > 0 ||
      symptoms.overlayBlocked ||
      symptoms.coveredInteractives > 0

    if (anomalous) {
      screenshot = `${shotDir}/${project.name}__${mode}__${roleTag}__${slugRoute(route)}.png`
      try {
        await page.screenshot({ path: screenshot, fullPage: false })
      } catch {
        screenshot = null
      }
    }
    // Sanity: nilai reduced-motion emulation benar-benar diterapkan browser.
    if (mode === 'reduce' && !probe.reduceMatches) symptoms.consoleErrors.push('EMULASI_REDUCED_MOTION_TIDAK_AKTIF')
  } catch (err) {
    symptoms.pageErrors.push('NAVIGATION_FAIL: ' + String(err).split('\n')[0].slice(0, 200))
  } finally {
    await context.close().catch(() => {})
  }
  return { symptoms, screenshot }
}

async function loginCookies(role: string): Promise<Cookie[] | null> {
  const cred = CREDS[role]
  if (!cred) throw new Error(`Kredensial role ${role} tidak ada di phase0-creds.json`)
  // Login lewat base HTTPS: cookie __Secure- pasti terkirim; cookie yang sama
  // juga dipakai project http://localhost (Chromium/Firefox treats localhost trusted).
  const ctx = await chromium.launch().then(async (b) => {
    const c = await b.newContext({ baseURL: HTTPS_BASE, ignoreHTTPSErrors: true })
    return { b, c }
  })
  try {
    const resp = await ctx.c.request.post('/api/auth/sign-in/email', {
      data: { email: cred.email, password: cred.password },
      headers: { Origin: HTTPS_BASE, Referer: `${HTTPS_BASE}/login` },
    })
    if (!resp.ok()) {
      console.error(`login ${role} gagal: HTTP ${resp.status()} ${await resp.text().catch(() => '')}`)
      return null
    }
    const state = await ctx.c.storageState()
    // Cookie session better-auth ber-prefix __Secure- (secure:true) — jangan ubah field-nya.
    return state.cookies.map((c) => ({
      name: c.name,
      value: c.value,
      domain: c.domain,
      path: c.path,
      expires: c.expires,
      httpOnly: c.httpOnly,
      secure: c.secure,
      sameSite: c.sameSite as Cookie['sameSite'],
    }))
  } finally {
    await ctx.c.close()
    await ctx.b.close()
  }
}

async function navRoutesFor(role: string, cookies: Cookie[]): Promise<string[]> {
  // Pakai cookie role yang diberikan (bukan hardcoded OWNER) agar nav yang
  // diekstrak sesuai izin role tersebut.
  const browser = await chromium.launch()
  const context = await browser.newContext({
    baseURL: HTTPS_BASE,
    ignoreHTTPSErrors: true,
    viewport: { width: 1440, height: 900 },
    storageState: { cookies, origins: [] },
  })
  const page = await context.newPage()
  const routes = new Set<string>(['/dashboard'])
  try {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded', timeout: 30_000 })
    await page.waitForTimeout(1500)
    const hrefs = await page.$$eval('a[href^="/dashboard"]', (as) => as.map((a) => a.getAttribute('href') ?? ''))
    for (const h of hrefs) {
      const clean = h.split('#')[0].split('?')[0]
      if (clean && clean !== '/dashboard' && !clean.includes('[')) routes.add(clean)
    }
  } catch (e) {
    console.error(`nav extract ${role} gagal:`, String(e).split('\n')[0])
  } finally {
    await context.close()
    await browser.close()
  }
  const extra = DASHBOARD_EXTRA.filter((r) => !routes.has(r))
  // Cap dinaikkan ke 40: OWNER punya ~30 rute nav (cap 16 sebelumnya memotong).
  return [...routes, ...extra].slice(0, 40)
}

// ---- runner -----------------------------------------------------------------
async function main() {
  const args = process.argv.slice(2)
  const scope = (args.find((a) => a.startsWith('--scope='))?.split('=')[1] ?? 'public') as 'public' | 'dashboard' | 'all'
  const roleFilter = args.find((a) => a.startsWith('--role='))?.split('=')[1]
  const projectFilter = args.find((a) => a.startsWith('--project='))?.split('=')[1]
  const modeFilter = args.find((a) => a.startsWith('--mode='))?.split('=')[1]
  const outName = args.find((a) => a.startsWith('--out-name='))?.split('=')[1]
  const timeline = args.includes('--timeline')
  const workersArg = Number(args.find((a) => a.startsWith('--workers='))?.split('=')[1])
  const routeFilter = args.find((a) => a.startsWith('--routes='))?.split('=')[1]?.split(',').filter(Boolean)
  const workers = Number.isFinite(workersArg) && workersArg > 0 ? workersArg : PARALLEL
  const matchRoutes = (list: string[]) => routeFilter ? list.filter((r) => routeFilter.includes(r)) : list

  mkdirSync(OUT, { recursive: true })
  const jsonl = `${OUT}/${outName ?? 'audit.jsonl'}`
  if (!existsSync(jsonl)) writeFileSync(jsonl, '')
  const shotDir = OUT
  const projectNames = projectFilter?.split(',').filter(Boolean)
  const projects = PROJECTS.filter((p) => !projectNames || projectNames.includes(p.name))
  const modes = MOTION_MODES.filter((m) => !modeFilter || m === modeFilter)

  let visited = 0
  const t0 = Date.now()

  type Job = { route: string; mode: (typeof MOTION_MODES)[number]; role: string; cookies: Cookie[] | null }
  const runProject = async (project: ProjectDef, jobs: Job[]) => {
    const engine = project.engine === 'chromium' ? chromium : project.engine === 'firefox' ? firefox : webkit
    const browser = await engine.launch()
    // worker sederhana: PARALLEL context sekaligus
    let idx = 0
    const worker = async () => {
      while (idx < jobs.length) {
        const job = jobs[idx++]
        const { symptoms, screenshot } = await visit(browser, project, job.mode, job.route, job.cookies, job.role || 'anon', shotDir, timeline)
        const rec = {
          ts: new Date().toISOString(),
          project: project.name,
          projectNote: project.note,
          mode: job.mode,
          role: job.role || 'anon',
          route: job.route,
          symptoms,
          screenshot,
        }
        appendFileSync(jsonl, JSON.stringify(rec) + '\n')
        visited++
        if (visited % 25 === 0) console.log(`[${visited}] ${((Date.now() - t0) / 1000).toFixed(0)}s terjual — terakhir: ${project.name}/${job.mode} ${job.route}`)
      }
    }
    await Promise.all(Array.from({ length: workers }, worker))
    await browser.close()
  }

  // Scope public
  if (scope === 'public' || scope === 'all') {
    const jobsBase = matchRoutes(PUBLIC_ROUTES).flatMap((route) =>
      modes.flatMap((mode) => [{ route, mode, role: 'anon', cookies: null }]),
    )
    // Project berurutan (RAM/CPU terbatas); di dalam project 2 context paralel.
    for (const project of projects) {
      await runProject(project, jobsBase.map((j) => ({ ...j })))
    }
  }

  // Scope dashboard per role
  if (scope === 'dashboard' || scope === 'all') {
    const roles = Object.keys(CREDS).filter((r) => !roleFilter || r === roleFilter)
    for (const role of roles) {
      const cookies = await loginCookies(role)
      if (!cookies) {
        console.error(`SKIP ${role}: login gagal`)
        continue
      }
      // 7 role utama: seluruh rute nav. 8 role sisanya: minimal /dashboard + /dashboard/ganti-sandi.
      const routes = matchRoutes(
        PRIMARY_NAV_ROLES.has(role)
          ? await navRoutesFor(role, cookies)
          : ['/dashboard', '/dashboard/ganti-sandi'],
      )
      console.log(`${role}: ${routes.length} rute dashboard`)
      const jobsBase = routes.flatMap((route) =>
        modes.flatMap((mode) => [{ route, mode, role, cookies }]),
      )
      for (const project of projects) {
        await runProject(project, jobsBase.map((j) => ({ ...j })))
      }
    }
  }

  console.log(`SELESAI: ${visited} kunjungan dalam ${((Date.now() - t0) / 60000).toFixed(1)} menit → ${jsonl}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
