import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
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

const MOBILE = new Set(['iphone', 'ipad', 'android'])
const isMobile = (p: string) => MOBILE.has(p)

function esc(s: string) { return s.replace(/\|/g, '\\|').replace(/\n/g, ' ') }

function firstSourceRef(messages: string[]): string | null {
  // Cari referensi file repo dari stack/console (mis. app/foo.tsx:12:3 atau /_next/static/... tidak berguna).
  for (const m of messages) {
    const match = m.match(/((?:app|components|modules|lib|proxy\.ts|scripts)\/[A-Za-z0-9_\-./\[\]]+\.(?:tsx?|mts?|cts?|css)):(\d+)(?::\d+)?/)
    if (match) return `${match[1]}:${match[2]}`
    // webpack-internal style
    const match2 = m.match(/(webpack:\/\/(?:_N_E|)\/?\.?\/?((?:app|components|modules|lib)\/[A-Za-z0-9_\-./\[\]]+\.(?:tsx?|mts?|cts?|css))):?(\d+)?/)
    if (match2) return match2[3] ? `${match2[2]}:${match2[3]}` : match2[2]
  }
  return null
}

function issuesFor(r: Row): Array<{ gejala: string; penyebab: string; file: string; tingkat: string }> {
  const s = r.symptoms
  const out: Array<{ gejala: string; penyebab: string; file: string; tingkat: string }> = []
  if (s.hydration.length > 0) {
    const first = s.hydration[0] ?? ''
    const ref = firstSourceRef(s.hydration) ?? firstSourceRef(s.consoleErrors) ?? firstSourceRef(s.pageErrors)
    const cause = /Minified React error #418/.test(first)
      ? 'Terbukti di console: React #418 (hydration mismatch HTML server/klien).'
      : /Minified React error #\d+/.test(first)
        ? `Terbukti di console: ${first.match(/Minified React error #\d+/)?.[0]}.`
        : 'Terbukti di console: pesan hydration mismatch.'
    out.push({ gejala: `Hydration mismatch (${s.hydration.length} pesan)`, penyebab: cause, file: ref ?? 'belum diketahui (stack trace minified; tidak ada path sumber)', tingkat: 'P0' })
  }
  if (s.consoleErrors.length > 0 && s.hydration.length === 0) {
    const ref = firstSourceRef(s.consoleErrors)
    out.push({ gejala: `Error console (${s.consoleErrors.length}): ${(s.consoleErrors[0] ?? '').slice(0, 140)}`, penyebab: ref ? 'Terbukti dari stack trace console (path sumber terlihat).' : 'Terbukti ada error console; sumber belum terpetakan dari stack trace.', file: ref ?? 'belum diketahui (tidak ada path sumber di stack trace)', tingkat: 'P0' })
  }
  if (s.pageErrors.length > 0) {
    const ref = firstSourceRef(s.pageErrors)
    out.push({ gejala: `Page error (${s.pageErrors.length}): ${(s.pageErrors[0] ?? '').slice(0, 140)}`, penyebab: ref ? 'Terbukti dari stack trace pageerror (path sumber terlihat).' : 'Terbukti ada page error; sumber belum terpetakan dari stack trace.', file: ref ?? 'belum diketahui (tidak ada path sumber di stack trace)', tingkat: 'P0' })
  }
  if (s.blank) out.push({ gejala: 'Layar kosong/minim konten setelah load+3s', penyebab: 'Terbukti: body text < 30 char dan tidak ada heading.', file: 'belum diketahui (perlu inspeksi rute)', tingkat: 'P0' })
  if (s.overlayBlocked) out.push({ gejala: 'Overlay fixed menutupi viewport (opacity>0.3, z>=60)', penyebab: 'Terbukti oleh probe DOM (elemen fixed menutup >=80% viewport).', file: 'belum diketahui (perlu inspeksi elemen overlay)', tingkat: 'P0' })
  if (s.stuckHidden > 0) out.push({ gejala: `${s.stuckHidden} elemen [data-motion] opacity<0.05 masih di viewport setelah 3s`, penyebab: 'Terbukti oleh probe DOM: elemen [data-motion] di viewport masih opacity<0.05 setelah SETTLE_MS=3000.', file: 'belum diketahui (komponen motion terkait rute)', tingkat: 'P1' })
  if (s.overflowX) out.push({ gejala: `Overflow horizontal (scrollWidth ${s.overflowX.scrollWidth} > innerWidth ${s.overflowX.innerWidth})`, penyebab: 'Terbukti: scrollWidth > innerWidth+1 pada dokumen.', file: 'belum diketahui (perlu inspeksi elemen melebar)', tingkat: 'P1' })
  if (s.coveredInteractives > 0) out.push({ gejala: `${s.coveredInteractives} elemen interaktif tertutup elemen lain (hit-test titik tengah)`, penyebab: 'Terbukti oleh hit-test elementFromPoint pada titik tengah elemen interaktif.', file: 'belum diketahui (perlu inspeksi penutup)', tingkat: 'P1' })
  // Target sentuh <44px HANYA untuk mobile/tablet.
  if (isMobile(r.project) && s.smallTouchTargets.length > 0) {
    const sample = s.smallTouchTargets.slice(0, 3).map((t) => `${t.tag}[${t.text || '-'}] ${t.w}x${t.h}`).join('; ')
    out.push({ gejala: `${s.smallTouchTargets.length} target sentuh <44px (contoh: ${sample})`, penyebab: 'Terbukti oleh ukuran bounding box <44px pada viewport mobile/tablet.', file: 'belum diketahui (per komponen)', tingkat: 'P2' })
  }
  if (s.notchIssues.length > 0) {
    out.push({ gejala: `Indikasi notch/home-indicator: ${s.notchIssues[0]}`, penyebab: 'Terbukti: elemen fixed tepi tanpa env(safe-area-inset-*).', file: 'belum diketahui', tingkat: 'P2' })
  }
  if ((s.httpStatus ?? 200) >= 400) out.push({ gejala: `HTTP ${s.httpStatus}`, penyebab: 'Terbukti oleh status respons navigasi.', file: 'belum diketahui (perlu inspeksi rute/handler)', tingkat: 'P1' })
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
    lines.push(`| ${esc(r.route)} | ${esc(r.project)} | ${r.mode} | ${esc(it.gejala)} | ${esc(it.penyebab)} | ${esc(it.file)} | ${it.tingkat} |`)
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
lines.push('- Target sentuh kecil dihitung dari bounding box < 44x44 pada elemen interaktif terlihat, **hanya untuk project mobile/tablet** (`iphone`, `ipad`, `android`).')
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
