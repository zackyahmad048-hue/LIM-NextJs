import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'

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
  redirectedTo: string | null
  httpStatus: number | null
}

type Row = {
  ts: string
  project: string
  projectNote: string
  mode: 'no-preference' | 'reduce'
  role: string
  route: string
  symptoms: Symptom
  screenshot: string | null
}

const inFile = process.argv[2] ?? '/tmp/opencode/audit-ui-fase0/audit.jsonl'
const outFile = process.argv[3] ?? 'docs/frontend/audit-ui-fase0.md'
const rows: Row[] = readFileSync(inFile, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l))

function sev(issues: string[]): 'P0' | 'P1' | 'P2' | 'P3' {
  const s = issues.join(' ')
  if (/blank|overlay|hydrat|pageerr|console|http [45]/i.test(s)) return 'P0'
  if (/overflow|stuck|covered/i.test(s)) return 'P1'
  if (/touch|notch/i.test(s)) return 'P2'
  return 'P3'
}

function esc(s: string) { return s.replace(/\|/g, '\\|').replace(/\n/g, ' ') }

function issuesFor(r: Row): Array<{ gejala: string; penyebab: string; file: string; tingkat: string }> {
  const s = r.symptoms
  const out: Array<{ gejala: string; penyebab: string; file: string; tingkat: string }> = []
  if (s.hydration.length > 0) {
    const first = s.hydration[0] ?? ''
    const cause = /Minified React error #418/.test(first)
      ? 'Terbukti di console: React #418 (hydration mismatch HTML server/klien).'
      : 'Terbukti di console: pesan hydration mismatch.'
    out.push({ gejala: `Hydration mismatch (${s.hydration.length} pesan)`, penyebab: cause, file: 'belum diketahui (stack trace minified)', tingkat: 'P0' })
  }
  if (s.consoleErrors.length > 0 && s.hydration.length === 0) {
    out.push({ gejala: `Error console (${s.consoleErrors.length})`, penyebab: 'belum diketahui (butuh inspeksi stack trace sumber)', file: 'belum diketahui', tingkat: 'P0' })
  }
  if (s.pageErrors.length > 0) {
    out.push({ gejala: `Page error (${s.pageErrors.length})`, penyebab: 'belum diketahui (butuh inspeksi stack trace sumber)', file: 'belum diketahui', tingkat: 'P0' })
  }
  if (s.blank) out.push({ gejala: 'Layar kosong/minim konten setelah load', penyebab: 'belum diketahui', file: 'belum diketahui', tingkat: 'P0' })
  if (s.overlayBlocked) out.push({ gejala: 'Overlay fixed menutupi viewport (opacity>0.3, z>=60)', penyebab: 'belum diketahui (perlu inspeksi elemen overlay)', file: 'belum diketahui', tingkat: 'P0' })
  if (s.stuckHidden > 0) out.push({ gejala: `${s.stuckHidden} elemen [data-motion] opacity<0.05 masih di viewport setelah 3s`, penyebab: 'belum diketahui (bisa animasi belum selesai / state motion / reduced-motion)', file: 'belum diketahui', tingkat: 'P1' })
  if (s.overflowX) out.push({ gejala: `Overflow horizontal (scrollWidth ${s.overflowX.scrollWidth} > innerWidth ${s.overflowX.innerWidth})`, penyebab: 'belum diketahui (perlu identifikasi elemen melebar)', file: 'belum diketahui', tingkat: 'P1' })
  if (s.coveredInteractives > 0) out.push({ gejala: `${s.coveredInteractives} elemen interaktif tertutup elemen lain (hit-test titik tengah)`, penyebab: 'belum diketahui', file: 'belum diketahui', tingkat: 'P1' })
  if (s.smallTouchTargets.length > 0) {
    const sample = s.smallTouchTargets.slice(0, 3).map((t) => `${t.tag}[${t.text || '-'}] ${t.w}x${t.h}`).join('; ')
    out.push({ gejala: `${s.smallTouchTargets.length} target sentuh <44px (contoh: ${sample})`, penyebab: 'Terbukti oleh ukuran bounding box <44px', file: 'belum diketahui (per komponen)', tingkat: 'P2' })
  }
  if (s.notchIssues.length > 0) {
    out.push({ gejala: `Indikasi notch/home-indicator: ${s.notchIssues[0]}`, penyebab: 'Terbukti: elemen fixed tepi tanpa env(safe-area-inset-*)', file: 'belum diketahui', tingkat: 'P2' })
  }
  if ((s.httpStatus ?? 200) >= 400) out.push({ gejala: `HTTP ${s.httpStatus}`, penyebab: 'belum diketahui', file: 'belum diketahui', tingkat: 'P1' })
  return out
}

const lines: string[] = []
lines.push('# Audit UI Fase 0 (Otomatis + Bukti Screenshot)')
lines.push('')
lines.push(`Dibuat: ${new Date().toISOString()}`)
lines.push(`Sumber data: \`${inFile}\` (${rows.length} kunjungan).`)
lines.push('')
lines.push('## Cakupan')
const projects = [...new Set(rows.map((r) => `${r.project} (${r.projectNote})`))]
const modes = [...new Set(rows.map((r) => r.mode))]
const roles = [...new Set(rows.map((r) => r.role))]
lines.push(`- Project/browser: ${projects.join(', ') || '(belum ada data)'}`)
lines.push(`- Mode motion: ${modes.join(', ') || '(belum ada data)'}`)
lines.push(`- Role/scope: ${roles.join(', ') || '(belum ada data)'}`)
lines.push('- Screenshot wajib 390/820/1440 terang+gelap: `docs/frontend/audit-ui-screens/`')
lines.push('')
lines.push('## Tabel Temuan')
lines.push('')
lines.push('| rute | perangkat | mode motion | gejala | penyebab | file:baris | tingkat |')
lines.push('|---|---|---|---|---|---|---|')
let issueCount = 0
for (const r of rows) {
  const issues = issuesFor(r)
  if (issues.length === 0) continue
  for (const it of issues) {
    issueCount++
    lines.push(`| ${esc(r.route)} | ${esc(r.project)} | ${r.mode === 'reduce' ? 'reduce' : 'normal'} | ${esc(it.gejala)} | ${esc(it.penyebab)} | ${esc(it.file)} | ${it.tingkat} |`)
  }
}
if (issueCount === 0) lines.push('| (tidak ada temuan tercatat) | - | - | - | - | - | - |')

lines.push('')
lines.push('## Perlu dicek di perangkat asli')
lines.push('')
lines.push('- WebKit Playwright adalah engine WebKit (WPE) Linux, **bukan Safari macOS/iOS asli**. Hasil webkit/iphone/ipad perlu konfirmasi di Safari macOS + Safari iOS/iPadOS nyata.')
lines.push('- `prefers-reduced-motion` diverifikasi via emulasi Playwright (`reducedMotion: "reduce"`), bukan setting OS asli macOS/Windows/iOS/Android.')
lines.push('- Safe-area/notch/home indicator hanya diestimasi dari bounding box + class `env(safe-area-inset-*)`; verifikasi visual tetap perlu di iPhone/iPad fisik (notch/dynamic island/home indicator).')
lines.push('- Perilaku `input[type="date"]` native picker iOS/Safari tidak bisa diverifikasi penuh lewat Playwright Linux.')
lines.push('- Sentuhan nyata (momentum scroll, tap highlight, overscroll/bounce) tidak bisa diverifikasi lewat otomatisasi desktop.')
lines.push('')
lines.push('## Catatan Metode')
lines.push('')
lines.push('- Audit membaca DOM setelah load + tunggu 3 detik (`SETTLE_MS=3000`).')
lines.push('- "Tersembunyi" dihitung sebagai elemen `[data-motion]` yang berada di viewport dengan opacity terhitung < 0.05 setelah 3 detik.')
lines.push('- Target sentuh kecil dihitung dari bounding box < 44x44 pada elemen interaktif terlihat.')
lines.push('- Penyebab hanya diisi bila terbukti oleh data runtime (console/hydration/ukuran/posisi). Selain itu "belum diketahui".')
lines.push('')
lines.push('## Ringkasan')
lines.push('')
const bySev: Record<string, number> = {}
for (const r of rows) for (const it of issuesFor(r)) bySev[it.tingkat] = (bySev[it.tingkat] ?? 0) + 1
lines.push(`- Total baris temuan: ${issueCount}`)
lines.push(`- P0: ${bySev.P0 ?? 0}, P1: ${bySev.P1 ?? 0}, P2: ${bySev.P2 ?? 0}, P3: ${bySev.P3 ?? 0}`)

mkdirSync(path.dirname(outFile), { recursive: true })
writeFileSync(outFile, lines.join('\n') + '\n')
console.log(`wrote ${outFile} (${rows.length} rows, ${issueCount} issues)`)
