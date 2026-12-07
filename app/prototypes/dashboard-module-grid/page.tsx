'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import {
  BookOpenCheck,
  Compass,
  FileText,
  GraduationCap,
  Map,
  MapPinned,
  Megaphone,
  Newspaper,
} from 'lucide-react'

const VARIANT_NAMES = ['Tenang', 'Redaksi', 'Padat']

const MODULES = [
  { module: 'persuratan', title: 'Persuratan', description: 'Administrasi & tata kelola surat', href: '/dashboard/letters', Icon: FileText },
  { module: 'wajib-khidmah', title: 'Wajib Khidmah', description: 'Penugasan & laporan guru bantu', href: '/dashboard/wajib-khidmah/penugasan', Icon: BookOpenCheck },
  { module: 'safari', title: 'Safari Ramadan', description: 'Titik, delegasi & jurnal harian', href: '/dashboard/safari/titik', Icon: MapPinned },
  { module: 'pesantren-ramadan', title: 'Pesantren Ramadan', description: 'Sekolah mitra & laporan pengajar', href: '/dashboard/pesantren/sekolah-mitra', Icon: GraduationCap },
  { module: 'daerah-binaan', title: 'Daerah Binaan', description: 'Laporan wilayah binaan bulanan', href: '/dashboard/daerah-binaan', Icon: Map },
  { module: 'cms', title: 'CMS', description: 'Artikel & konten portal', href: '/dashboard/cms/artikel', Icon: Newspaper },
  { module: 'dakwah-digital', title: 'Dakwah Digital', description: 'Webinar, podcast & konten dakwah', href: '/dashboard/dakwah/konten', Icon: Megaphone },
  { module: 'falak', title: 'Digital Falak', description: 'Jadwal shalat & awal bulan', href: '/dashboard/falak/konfigurasi', Icon: Compass },
]

const COUNTS: Record<string, { label: string; value: number }> = {
  persuratan: { label: 'surat', value: 24 },
  'wajib-khidmah': { label: 'tugas', value: 12 },
  safari: { label: 'titik', value: 18 },
  'pesantren-ramadan': { label: 'sekolah', value: 6 },
  'daerah-binaan': { label: 'wilayah', value: 4 },
  cms: { label: 'artikel', value: 31 },
  'dakwah-digital': { label: 'konten', value: 9 },
  falak: { label: 'jadwal', value: 1 },
}

// Picker markup/CSS/behavior = PICKER.md verbatim (chrome only, not a design decision).
const PICKER_CSS = `
.proto-picker {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2147483647;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(10, 10, 10, 0.82);
  -webkit-backdrop-filter: blur(12px) saturate(1.4);
  backdrop-filter: blur(12px) saturate(1.4);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.08) inset,
    0 8px 24px rgba(0, 0, 0, 0.24),
    0 2px 6px rgba(0, 0, 0, 0.12);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 13px;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  user-select: none;
  -webkit-user-select: none;
}
.proto-picker-highlight {
  position: absolute;
  top: 4px;
  left: 0;
  height: 28px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
}
.proto-picker[data-ready] .proto-picker-highlight {
  transition:
    transform 250ms cubic-bezier(0.23, 1, 0.32, 1),
    width 250ms cubic-bezier(0.23, 1, 0.32, 1);
}
@media (prefers-reduced-motion: reduce) {
  .proto-picker[data-ready] .proto-picker-highlight { transition: none; }
}
.proto-picker-item {
  position: relative;
  display: flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: rgba(255, 255, 255, 0.55);
  font: inherit;
  cursor: pointer;
  transition:
    color 150ms ease-out,
    transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
}
@media (hover: hover) and (pointer: fine) {
  .proto-picker-item:hover { color: rgba(255, 255, 255, 0.85); }
}
.proto-picker-item:active { transform: scale(0.97); }
.proto-picker-item:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.4);
  outline-offset: 2px;
}
.proto-picker-item[data-active] { color: #fff; }
.proto-picker-divider {
  width: 1px;
  height: 16px;
  margin: 0 4px;
  background: rgba(255, 255, 255, 0.12);
}
.proto-picker-replay {
  padding: 0 10px;
  font-size: 14px;
}
`

const EMAIL = 'pengelola@lim.or.id'
const GREGORIAN = 'Senin, 07 Desember 2026'
const HIJRI = '17 Rajab 1448 H'

function sapaan({ variant }: { variant: 'tenang' | 'redaksi' | 'padat' }) {
  const isRedaksi = variant === 'redaksi'
  const isPadat = variant === 'padat'
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1
          className={cn(
            isRedaksi ? 'text-3xl font-bold tracking-tight' : 'text-xl font-semibold tracking-tight',
            'text-foreground',
          )}
        >
          Konsol Pusat
        </h1>
        <p className="mt-0.5 text-sm text-foreground/80">Masuk sebagai {EMAIL}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            isRedaksi ? 'rounded-xl bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground' : 'rounded-lg border border-white/30 bg-white/10 px-2.5 py-1 text-xs text-foreground/90',
            isPadat ? 'text-[11px] px-2 py-0.5' : '',
          )}
        >
          {GREGORIAN}
        </span>
        <span
          className={cn(
            isRedaksi ? 'rounded-xl bg-white/10 px-3 py-1.5 text-xs font-medium text-foreground' : 'rounded-lg border border-white/30 bg-white/10 px-2.5 py-1 text-xs text-foreground/80',
            isPadat ? 'text-[11px] px-2 py-0.5' : '',
          )}
        >
          Periode: {HIJRI}
        </span>
      </div>
    </div>
  )
}

const EASE = [0.22, 1, 0.36, 1] as const

function cardMotion(index: number, reduceMotion: boolean) {
  return {
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion
      ? { duration: 0.01 }
      : { duration: 0.4, ease: EASE, delay: index * 0.05 },
  }
}

// ---------- Variant 1: Tenang (axis: border over shadow, minimal motion) ----------
function Tenang() {
  const reduceMotion = useReducedMotion() ?? false
  return (
    <section className="space-y-6">
      {sapaan({ variant: 'tenang' })}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MODULES.map((m, i) => {
          const Icon = m.Icon
          return (
            <motion.div key={m.href} {...cardMotion(i, reduceMotion)} className="group block rounded-xl border border-white/35 bg-white/35 p-4 shadow-sm hover:bg-white/50 hover:border-primary/40 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <a href={m.href} className="block">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-5 w-5 text-foreground/90" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-foreground">{m.title}</h3>
                </div>
                <p className="mt-1.5 text-xs text-foreground/70 leading-relaxed">{m.description}</p>
              </a>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

// ---------- Variant 2: Redaksi (axis: large type, generous whitespace) ----------
function Redaksi() {
  const reduceMotion = useReducedMotion() ?? false
  return (
    <section className="space-y-8">
      {sapaan({ variant: 'redaksi' })}
      <div className="grid gap-6 lg:grid-cols-3">
        {MODULES.map((m, i) => {
          const Icon = m.Icon
          return (
            <motion.div key={m.href} {...cardMotion(i, reduceMotion)} className="group block rounded-2xl border border-white/40 bg-white/45 p-6 shadow-lg hover:bg-white/60 hover:border-primary/50 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <a href={m.href} className="block">
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="h-6 w-6 text-foreground/90" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-foreground">{m.title}</h3>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">{m.description}</p>
              </a>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

// ---------- Variant 3: Padat (axis: smaller cards, more info per card) ----------
function Padat() {
  const reduceMotion = useReducedMotion() ?? false
  return (
    <section className="space-y-4">
      {sapaan({ variant: 'padat' })}
      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {MODULES.map((m, i) => {
          const Icon = m.Icon
          const count = COUNTS[m.module]
          return (
            <motion.div key={m.href} {...cardMotion(i, reduceMotion)} className="group block rounded-lg border border-white/30 bg-white/30 p-3 hover:bg-white/45 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <a href={m.href} className="block">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-foreground/90" aria-hidden="true" />
                    <h3 className="text-xs font-semibold text-foreground truncate">{m.title}</h3>
                  </div>
                  <span className="text-[10px] font-medium text-primary bg-primary/10 rounded px-1.5 py-0.5">
                    {count.value} {count.label}
                  </span>
                </div>
                <p className="text-[10px] text-foreground/60 leading-tight line-clamp-2">{m.description}</p>
              </a>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

const RENDERS = [Tenang, Redaksi, Padat]

export default function PrototypePage() {
  const [current, setCurrent] = useState(() => {
    if (typeof window === 'undefined') return 0
    const requested = parseInt(new URLSearchParams(window.location.search).get('v') ?? '1', 10)
    return requested >= 1 && requested <= VARIANT_NAMES.length ? requested - 1 : 0
  })
  const [ready, setReady] = useState(false)
  const [stageKey, setStageKey] = useState(current)

  const stageRef = useRef<HTMLDivElement>(null)
  const pickerRef = useRef<HTMLDivElement>(null)
  const highlightRef = useRef<HTMLSpanElement>(null)

  // Enable the slide only after first paint, so load doesn't animate.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setReady(true))
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  const switchVariant = useCallback((i: number) => {
    if (i < 0 || i >= VARIANT_NAMES.length) return
    setCurrent(i)
    setStageKey((k) => k + 1) // remount -> entrance animations re-run
    const url = new URL(window.location.href)
    url.searchParams.set('v', String(i + 1))
    window.history.replaceState(null, '', url)
  }, [])

  const replay = useCallback(() => {
    setStageKey((k) => k + 1)
  }, [])

  const moveHighlight = useCallback(() => {
    const highlight = highlightRef.current
    const items = pickerRef.current?.querySelectorAll<HTMLButtonElement>(
      '.proto-picker-item:not(.proto-picker-replay)',
    )
    const el = items?.[current]
    if (!el || !highlight) return
    highlight.style.width = `${el.offsetWidth}px`
    highlight.style.transform = `translateX(${el.offsetLeft}px)`
  }, [current])

  useEffect(() => {
    if (!ready) return
    moveHighlight()
    window.addEventListener('resize', moveHighlight)
    return () => window.removeEventListener('resize', moveHighlight)
  }, [ready, current, moveHighlight])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable)
        return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const num = parseInt(e.key, 10)
      if (num >= 1 && num <= VARIANT_NAMES.length) {
        switchVariant(num - 1)
        return
      }
      if (e.key === 'ArrowRight') {
        switchVariant((current + 1) % VARIANT_NAMES.length)
        return
      }
      if (e.key === 'ArrowLeft') {
        switchVariant((current - 1 + VARIANT_NAMES.length) % VARIANT_NAMES.length)
        return
      }
      if (e.key === 'r' || e.key === 'R') replay()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, switchVariant, replay])

  return (
    <div className="relative min-h-[100dvh] bg-[oklch(0.147_0.004_49.3)] text-foreground">
      {/* Realistic surrounding context: photo background area + header strip. */}
      <div className="mx-auto max-w-7xl p-6 md:p-8">
        <div ref={stageRef} key={stageKey} className="space-y-8">
          {RENDERS[current]()}
        </div>
      </div>
      {/* Picker: data-position="top" because content occupies bottom-center. */}
      <nav
        className="proto-picker"
        aria-label="Prototype variants"
        data-position="top"
        ref={pickerRef}
        data-ready={ready ? '' : undefined}
      >
        <span className="proto-picker-highlight" aria-hidden="true" ref={highlightRef}></span>
        {VARIANT_NAMES.map((name, i) => (
          <button
            key={name}
            className="proto-picker-item"
            data-active={i === current}
            aria-current={i === current ? 'true' : undefined}
            onClick={() => switchVariant(i)}
          >
            {name}
          </button>
        ))}
        <span className="proto-picker-divider" aria-hidden="true"></span>
        <button className="proto-picker-item proto-picker-replay" aria-label="Replay animation (R)" onClick={replay}>
          ↻
        </button>
      </nav>
      <style dangerouslySetInnerHTML={{ __html: PICKER_CSS }} />
    </div>
  )
}
