// app/(public)/falak/shalat-stepper.tsx
// Stepper waktu shalat: mobile timeline vertikal (titik sejajar baris, garis tipis),
// desktop titik horizontal di atas 6 tile jam.

"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { jamKini, type JadwalLengkap } from "@/lib/digital-falak";
import { keMenit } from "@/modules/falak/domain/digital-falak";
import {
  waktuShalatBerikutnya,
} from "@/modules/falak/domain/posisi-matahari";
import { MOTION, staggerContainerVariants } from "@/components/motion/motion-tokens";
import { cn } from "@/lib/utils";
import { Moon, Sunrise, Sun, Clock, Sunset, Star } from "lucide-react";
import { statusBaris } from "./status-baris";

type KunciTampil = "subuh" | "dzuhur" | "ashar" | "maghrib" | "isya" | "terbit";

const URUTAN_TAMPIL: KunciTampil[] = ["subuh", "terbit", "dzuhur", "ashar", "maghrib", "isya"];

const IKON_SHALAT: Record<KunciTampil, React.ElementType> = {
  subuh: Moon,
  terbit: Sunrise,
  dzuhur: Sun,
  ashar: Clock,
  maghrib: Sunset,
  isya: Star,
};

const NAMA_TAMPIL: Record<KunciTampil, string> = {
  subuh: "Subuh",
  terbit: "Terbit",
  dzuhur: "Dzuhur",
  ashar: "Ashar",
  maghrib: "Maghrib",
  isya: "Isya",
};

const container = staggerContainerVariants(MOTION.delayChildren, MOTION.staggerChildren);
const itemVariants = {
  hidden: { opacity: 0, y: MOTION.enterY },
  show: { opacity: 1, y: 0, transition: { duration: MOTION.duration, ease: MOTION.easeOut } },
};

export function ShalatStepper({
  jadwal,
  mode,
}: {
  jadwal: JadwalLengkap | null;
  mode: "standar" | "istiwa";
}) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    function updateTime() {
      setNow(new Date());
    }
    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  if (!jadwal || !now) return null;

  // Mode istiwa' memakai jadwal.wis; bila ada nilai kosong (mis. Terbit),
  // tampilkan kosong, jangan mengarang.
  const waktu = mode === "istiwa" ? jadwal.wis : jadwal.ws;
  const jamSekarang = jamKini(now, mode === "istiwa" ? jadwal.selisih : undefined);
  const menitSekarang = keMenit(jamSekarang);

  const kunciBerikut = waktuShalatBerikutnya(waktu, menitSekarang);
  const indeksBerikut = kunciBerikut ? URUTAN_TAMPIL.indexOf(kunciBerikut) : -1;

  return (
    <section className="flex flex-col gap-4">
      {/* Mobile: timeline vertikal — lingkaran ikon size-8, grid [32px_1fr_auto],
          status per baris dari jam (bukan indeks), Terbit bergaris putus-putus */}
      <div className="lg:hidden rounded-2xl border border-border/60 bg-card p-2">
        <motion.div className="relative flex flex-col" variants={container} initial="hidden" animate="show">
          <div
            className="absolute left-4 top-4 bottom-4 w-[1px] -translate-x-1/2 bg-border"
            aria-hidden
          />
          {URUTAN_TAMPIL.map((kunci) => {
            const status = statusBaris(waktu, kunci, menitSekarang);
            const Icon = IKON_SHALAT[kunci];
            const isTerbit = kunci === "terbit";
            return (
              <motion.div
                key={kunci}
                variants={itemVariants}
                className={cn(
                  "relative grid grid-cols-[32px_1fr_auto] items-center gap-x-3 rounded-xl py-2 pr-3 transition-colors motion-reduce:transition-none",
                  status === "berikutnya" && "bg-primary/10",
                  status === "lewat" && "opacity-60",
                )}
                aria-current={status === "berikutnya" ? "time" : undefined}
              >
                <span
                  className={cn(
                    "relative z-10 flex size-8 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none",
                    status === "berikutnya"
                      ? "border-primary bg-primary text-primary-foreground ring-4 ring-primary/20"
                      : status === "lewat"
                        ? "border-border bg-muted text-muted-foreground"
                        : "border-border bg-card text-foreground",
                    isTerbit && "border-dashed",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <span
                  className={cn(
                    "text-sm",
                    status === "berikutnya" ? "font-semibold text-foreground" : "text-foreground",
                    isTerbit && "text-muted-foreground",
                  )}
                >
                  {NAMA_TAMPIL[kunci]}
                </span>
                <span className="text-sm tabular-nums text-foreground whitespace-nowrap">
                  {waktu[kunci]}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Desktop: titik horizontal sejajar tengah tiap kolom di atas 6 tile jam */}
      <div className="hidden lg:flex lg:flex-col gap-3">
        <div className="relative grid grid-cols-6 gap-2">
          <div
            aria-hidden
            className="absolute top-1/2 right-[calc(100%/12)] left-[calc(100%/12)] h-px -translate-y-1/2 bg-border"
          />
          {URUTAN_TAMPIL.map((kunci, i) => {
            const isPassed = indeksBerikut !== -1 && i < indeksBerikut;
            const isNext = indeksBerikut !== -1 && i === indeksBerikut;
            const dotColor = isPassed
              ? "bg-primary/40"
              : isNext
                ? "bg-primary"
                : "bg-muted-foreground/30";
            return (
              <div key={kunci} className="relative flex h-3 items-center justify-center">
                <div
                  className={cn(
                    "relative z-10 rounded-full transition-colors motion-reduce:transition-none",
                    isNext ? "size-3 bg-primary ring-4 ring-primary/20" : "size-2",
                    dotColor,
                  )}
                />
              </div>
            );
          })}
        </div>
        <motion.div className="grid grid-cols-6 gap-2" variants={container} initial="hidden" animate="show">
          {URUTAN_TAMPIL.map((kunci, i) => {
            const isPassed = indeksBerikut !== -1 && i < indeksBerikut;
            const isNext = indeksBerikut !== -1 && i === indeksBerikut;
            const Icon = IKON_SHALAT[kunci];
            return (
              <motion.div
                key={kunci}
                variants={itemVariants}
                aria-current={isNext ? "time" : undefined}
                className={cn(
                  "flex min-w-0 flex-col items-center gap-1.5 rounded-xl border px-1.5 py-2.5 text-center transition-colors motion-reduce:transition-none",
                  isNext ? "border-primary/40 bg-primary/10 font-semibold" : "bg-card",
                  isPassed ? "border-primary/20 opacity-60" : !isNext && "border-border",
                )}
              >
                <Icon className={cn("size-4 shrink-0", isNext && "text-primary-text")} aria-hidden />
                <span className={cn(isNext ? "font-semibold text-primary-text" : "font-medium text-foreground", "text-xs leading-none tracking-tight")}>
                  {NAMA_TAMPIL[kunci]}
                </span>
                <span className="tabular-nums text-sm">{waktu[kunci]}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
