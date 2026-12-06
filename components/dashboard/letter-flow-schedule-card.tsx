// components/dashboard/letter-flow-schedule-card.tsx
"use client"

import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

// Types for server-side data
type LetterFlowResult = {
  days: { diketik: number; review: number; approved: number; terkirim: number }[]
  totals: { diketik: number; review: number; approved: number; terkirim: number }
}

type PrayerScheduleResult = {
  times: { subuh: string; terbit: string; dzuhur: string; ashar: string; maghrib: string; isya: string } | null
  location: string | null
  showCard: boolean
}

interface LetterFlowCardProps {
  data: LetterFlowResult
  className?: string
}

export function LetterFlowCard({ data, className }: LetterFlowCardProps) {
  const reduceMotion = useReducedMotion()
  const t = (delay: number) =>
    reduceMotion ? { duration: 0.01 } : { duration: 0.45, ease, delay }

  if (data.totals.diketik === 0 && data.totals.review === 0 &&
      data.totals.approved === 0 && data.totals.terkirim === 0) {
    return null
  }

  return (
    <motion.div
      role="region"
      aria-label="Alur surat 7 hari terakhir"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={t(0.05)}
      className={cn(
        "rounded-2xl border border-white/45 bg-card/45 p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.35),0_8px_24px_-16px_oklch(0.147_0.004_49.3/0.2)] backdrop-blur-[12px] dark:border-white/10 dark:bg-card/35",
        className
      )}
    >
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">Alur surat 7 hari terakhir</h3>
      </div>
      <div className="space-y-3">
        <LetterFlowRow label="Diketik" value={data.totals.diketik} color="var(--chart-1)" />
        <LetterFlowRow label="Review" value={data.totals.review} color="var(--chart-2)" />
        <LetterFlowRow label="Approved" value={data.totals.approved} color="var(--chart-3)" />
        <LetterFlowRow label="Terkirim" value={data.totals.terkirim} color="var(--chart-4)" />
      </div>
    </motion.div>
  )
}

interface LetterFlowRowProps {
  label: string
  value: number
  color: string
}

function LetterFlowRow({ label, value, color }: LetterFlowRowProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <span className="text-sm text-foreground">{label}</span>
      </div>
      <span className="text-lg font-semibold tabular-nums text-foreground">{value}</span>
    </div>
  )
}

interface PrayerScheduleCardProps {
  data: PrayerScheduleResult
  className?: string
}

export function PrayerScheduleCard({ data, className }: PrayerScheduleCardProps) {
  const reduceMotion = useReducedMotion()
  const t = (delay: number) =>
    reduceMotion ? { duration: 0.01 } : { duration: 0.45, ease, delay }

  if (!data.showCard || !data.times || !data.location) {
    return null
  }

  return (
    <motion.div
      role="region"
      aria-label="Jadwal shalat hari ini"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={t(0.05)}
      className={cn(
        "rounded-2xl border border-white/45 bg-card/45 p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.35),0_8px_24px_-16px_oklch(0.147_0.004_49.3/0.2)] backdrop-blur-[12px] dark:border-white/10 dark:bg-card/35",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">Jadwal shalat hari ini</h3>
        <span className="text-xs text-muted-foreground/70">{data.location}</span>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        <PrayerTimeRow name="Subuh" time={data.times.subuh} />
        <PrayerTimeRow name="Terbit" time={data.times.terbit} />
        <PrayerTimeRow name="Dzuhur" time={data.times.dzuhur} />
        <PrayerTimeRow name="Ashar" time={data.times.ashar} />
        <PrayerTimeRow name="Maghrib" time={data.times.maghrib} />
        <PrayerTimeRow name="Isya" time={data.times.isya} />
      </div>
    </motion.div>
  )
}

interface PrayerTimeRowProps {
  name: string
  time: string
}

function PrayerTimeRow({ name, time }: PrayerTimeRowProps) {
  return (
    <div className="flex justify-between">
      <span className="text-sm text-muted-foreground">{name}</span>
      <span className="text-sm font-medium text-foreground">{time}</span>
    </div>
  )
}