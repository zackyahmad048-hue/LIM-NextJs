// Agregator hasil Fase 0: audit.jsonl → REPORT.md (tabel temuan per rute/periksa gejala).
// Jalankan: bunx tsx scripts/tmp-phase0-report.ts
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'

const JSONL = '/tmp/opencode/phase0-results/audit.jsonl'
const OUT = '/tmp/opencode/phase0-results/REPORT.md'

type Rec = {
  project: string
  projectNote: string
  mode: string
  role: string
  route: string
  screenshot: string | null
  symptoms: {
    consoleErrors: string[]
    pageErrors: string[]
    hydration: string[]
    overflowX: { scrollWidth: number; innerWidth: number } | null
    blank: boolean
    stuckHidden: number
    overlayBlocked: boolean
    coveredInteractives: number
    redirectedTo: string | null
    httpStatus: number | null
  }
}

const lines = readFileSync(JSONL, 'utf8')
  .trim()
  .split('\n')
  .filter(Boolean)
const recs: Rec[] = lines.map((l) => JSON.parse(l))

const shots = readdirSync('/tmp/opencode/phase0-results').filter((f) => f.endsWith('.png'))

function symptomList(r: Rec): string[] {
  const s = r.symptoms
  const out: string[] = []
  if (s.hydration.length) out.push(`HYDRASI (${s.hydration.length})`)
  else if (s.pageErrors.length) out.push(`ERROR JS (${s.pageErrors.length})`)
  else if (s.consoleErrors.length) out.push(`CONSOLE.ERROR (${s.consoleErrors.length})`)
  if (s.overflowX) out.push(`OVERFLOW-X ${s.overflowX.scrollWidth}>${s.overflowX.innerWidth}`)
  if (s.blank) out.push('LAYAR-KOSONG')
  if (s.stuckHidden > 0) out.push(`TERSEMBUNYI-OPACITY (${s.stuckHidden})`)
  if (s.overlayBlocked) out.push('OVERLAY-MENUTUPI')
  if (s.coveredInteractives > 0) out.push(`TAK-BISA-KLIK (${s.coveredInteractives})`)
  if (s.httpStatus && s.httpStatus >= 400) out.push(`HTTP-${s.httpStatus}`)
  return out
}

// Group per (route, role) lintas project+mode
const byRoute = new Map<string, Rec[]>()
for (const r of recs) {
  const key = `${r.role === 'anon' ? '' : `[${r.role}] `}${r.route}`
  byRoute.set(key, [...(byRoute.get(key) ?? []), r])
}

let md = `# Fase 0 — Laporan Reproduksi UI/Motion (LIM-NextJs)\n\n`
md += `Dibangkitkan otomatis dari \`/tmp/opencode/phase0-results/audit.jsonl\` (${recs.length} kunjungan, ${shots.length} screenshot anomali).\n\n`

// 1. Ringkasan gejala
const counts = {
  hydration: 0,
  consoleError: 0,
  overflowX: 0,
  blank: 0,
  stuck: 0,
  overlay: 0,
  covered: 0,
  redirect: 0,
  http4xx5xx: 0,
}
const modeCounts = { 'no-preference': 0, reduce: 0 }
const symptomByMode = { 'no-preference': 0, reduce: 0 }
for (const r of recs) {
  const s = r.symptoms
  modeCounts[r.mode as keyof typeof modeCounts]++
  const has = symptomList(r).length > 0
  if (has) symptomByMode[r.mode as keyof typeof symptomByMode]++
  if (s.hydration.length) counts.hydration++
  if (s.consoleErrors.length) counts.consoleError++
  if (s.overflowX) counts.overflowX++
  if (s.blank) counts.blank++
  if (s.stuckHidden > 0) counts.stuck++
  if (s.overlayBlocked) counts.overlay++
  if (s.coveredInteractives > 0) counts.covered++
  if (s.redirectedTo) counts.redirect++
  if (s.httpStatus && s.httpStatus >= 400) counts.http4xx5xx++
}

md += `## 1. Ringkasan\n\n`
md += `| gejala | kunjungan terdampak |\n|---|---|\n`
md += `| hydration mismatch/error | ${counts.hydration} |\n`
md += `| console error | ${counts.consoleError} |\n`
md += `| overflow horizontal | ${counts.overflowX} |\n`
md += `| layar kosong | ${counts.blank} |\n`
md += `| elemen animasi stuck opacity<0.05 di viewport | ${counts.stuck} |\n`
md += `| overlay fixed menutupi halaman | ${counts.overlay} |\n`
md += `| elemen interaktif tertutup (tak bisa diklik) | ${counts.covered} |\n`
md += `| redirect (akses/peran, informasional) | ${counts.redirect} |\n`
md += `| HTTP 4xx/5xx | ${counts.http4xx5xx} |\n\n`
md += `Kunjungan per mode: no-preference=${modeCounts['no-preference']}, reduce=${modeCounts['reduce']}. `
md += `Berkunya gejala: no-preference=${symptomByMode['no-preference']}, reduce=${symptomByMode['reduce']}.\n\n`

// 2. Tabel per rute
md += `## 2. Tabel temuan per rute (agregat lintas project × mode)\n\n`
md += `| Rute | Project terdampak | Mode | Gejala | Detail singkat |\n|---|---|---|---|---|\n`
const sortedKeys = [...byRoute.keys()].sort()
for (const key of sortedKeys) {
  const rs = byRoute.get(key)!
  const bad = rs.filter((r) => symptomList(r).length > 0)
  if (bad.length === 0) {
    md += `| \`${key}\` | — (semua ${rs.length} kombinasi bersih) | — | OK | |\n`
    continue
  }
  const projects = [...new Set(bad.map((r) => r.project))].join(', ')
  const modes = [...new Set(bad.map((r) => r.mode))].join(', ')
  const symptoms = [...new Set(bad.flatMap(symptomList))].join('; ')
  // detail: error unik pertama
  const detailSrc = bad.find((r) => r.symptoms.consoleErrors.length || r.symptoms.pageErrors.length)
  const detail = detailSrc
    ? (detailSrc.symptoms.pageErrors[0] ?? detailSrc.symptoms.consoleErrors[0] ?? '').replace(/\|/g, '/').slice(0, 160)
    : ''
  md += `| \`${key}\` | ${projects} | ${modes} | ${symptoms} | ${detail} |\n`
}
md += `\n`

// 3. Error console/pageerror unik
const errMap = new Map<string, { count: number; routes: Set<string>; modes: Set<string>; projects: Set<string> }>()
for (const r of recs) {
  for (const e of [...r.symptoms.consoleErrors, ...r.symptoms.pageErrors]) {
    const norm = e.replace(/0x[0-9a-f]+/g, '0x…').replace(/\d{2,}/g, 'N').slice(0, 180)
    const ent = errMap.get(norm) ?? { count: 0, routes: new Set<string>(), modes: new Set<string>(), projects: new Set<string>() }
    ent.count++
    ent.routes.add(r.route)
    ent.modes.add(r.mode)
    ent.projects.add(r.project)
    errMap.set(norm, ent)
  }
}
md += `## 3. Error console/JS unik (dinormalisasi)\n\n`
md += `| Error (potongan) | Jumlah | Rute | Mode | Project |\n|---|---|---|---|---|\n`
for (const [err, e] of [...errMap.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 25)) {
  md += `| ${err.replace(/\|/g, '/')} | ${e.count} | ${[...e.routes].slice(0, 4).join(', ')}${e.routes.size > 4 ? '…' : ''} | ${[...e.modes].join(',')} | ${[...e.projects].slice(0, 3).join(', ')}${e.projects.size > 3 ? '…' : ''} |\n`
}
md += `\n`

// 4. Hydration khusus
const hyd = recs.filter((r) => r.symptoms.hydration.length > 0)
md += `## 4. Hydration mismatch/error\n\n`
if (hyd.length === 0) md += `Tidak ada.\n\n`
else {
  md += `| Rute | Role | Project | Mode | Error |\n|---|---|---|---|---|\n`
  for (const r of hyd.slice(0, 40)) {
    md += `| \`${r.route}\` | ${r.role} | ${r.project} | ${r.mode} | ${r.symptoms.hydration[0].replace(/\|/g, '/').slice(0, 120)} |\n`
  }
  md += `\n`
}

// 5. Redirect per role (peta akses, informasional)
const redir = recs.filter((r) => r.symptoms.redirectedTo)
if (redir.length) {
  md += `## 5. Redirect teramati (informasional — cek apakah sesuai RBAC)\n\n`
  md += `| Role | Rute | Redirect ke | Jumlah |\n|---|---|---|---|\n`
  const rmap = new Map<string, number>()
  for (const r of redir) {
    const k = `${r.role}|${r.route}|${r.symptoms.redirectedTo}`
    rmap.set(k, (rmap.get(k) ?? 0) + 1)
  }
  for (const [k, n] of [...rmap.entries()].sort()) {
    const [role, route, to] = k.split('|')
    md += `| ${role} | \`${route}\` | \`${to}\` | ${n} |\n`
  }
  md += `\n`
}

// 6. Catatan perangkat
md += `## 6. Catatan batas reproduksi\n\n`
md += `- WebKit Playwright = build WPE/GTK Linux, **bukan Safari asli macOS/iOS**. Gejala engine-specific Safari (mis. \`input[type=date]\`, \`100vh\`, safe-area) wajib dicek ulang di perangkat fisik.\n`
md += `- Project \`android\` (Pixel 5) memakai Chromium, bukan WebView Android asli.\n`
md += `- Gejala "motion tidak jalan di macOS" tidak bisa direproduksi langsung di mesin ini (Linux); verifikasi \`matchMedia('(prefers-reduced-motion: reduce)').matches\` di Mac pengguna masih dibutuhkan.\n`
md += `- Mode \`reduce\` diemulasi via Playwright \`reducedMotion: 'reduce'\` (sudah disanity-check per kunjungan).\n`
md += `- DB = branch Neon throwaway \`e2e-phase0-ui-audit\` (salinan production; data asli tidak tersentuh). Tidak ada surat ber-\`verificationSlug\`, jadi \`/verifikasi/[kode]\` diuji dengan kode tidak valid (empty state).\n\n`

// 7. Screenshot
md += `## 7. Screenshot anomali (${shots.length})\n\n`
for (const s of shots.slice(0, 60)) md += `- \`/tmp/opencode/phase0-results/${s}\`\n`
if (shots.length > 60) md += `- … dan ${shots.length - 60} lainnya.\n`

writeFileSync(OUT, md)
console.log(`Laporan: ${OUT} (${recs.length} rec, ${shots.length} shot)`)