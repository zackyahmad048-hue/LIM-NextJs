// app/(public)/falak/shalat-stepper.tsx
// Stepper waktu shalat: mobile timeline vertikal (titik sejajar baris, garis tipis),
// desktop titik horizontal di atas 6 tile jam.

"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { jamKini, type JadwalLengkap } from "@/lib/digital-falak";
import { keMenit } from "@/modules/falak/domain/digital-falak";
import {
  waktuShalatBerikutnya,
  type KunciShalat,
} from "@/modules/falak/domain/posisi-matahari";
import { cn } from "@/lib/utils";
import { Moon, Sunrise, Sun, Clock, Sunset, Star } from "lucide.react";

type KunciTampil = KunciShalat | "terbit";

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

export function ShalatStepper({
  jadwal,
  mode,
}: {
  jadwal: JadwalLengkap | null;
  mode: "standar" | "istiwa";
}) {
  const reduced = useReducedMotion();
  const [now, setNow] = useState<Date>(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!jadwal) return null;

  // Mode istiwa' memakai jadwal.wis; bila ada nilai kosong (mis. Terbit),
  // tampilkan kosong, jangan mengarang.
  const waktu = mode === "istiwa" ? jadwal.wis : jadwal.ws;
  const jamSekarang = jamKini(now, mode === "istiwa" ? jadwal.selisih : undefined);
  const menitSekarang = keMenit(jamSekarang);

  const kunciBerikut = waktuShalatBerikutnya(waktu, menitSekarang);
  const indeksBerikut = kunciBerikut ? URUTAN_TAMPIL.indexOf(kunciBerikut) : -1;

  return (
    <section className="flex flex-col gap-4">
      {/* Mobile: timeline vertikal di kiri, titik sejajar tiap baris */}
      <div className="lg:hidden rounded-2xl border border-border/60 bg-card p-2">
        <div className="relative flex flex-col gap-1.5">
          <div className="absolute left-2.5 top-0 bottom-0 w-[1px] border-l border-border" />
          {URUTAN_TAMPIL.map((kunci, i) => {
            const jam = waktu[kunci];
            const isPassed = indeksBerikut !== -1 && i < indeksBerikut;
            const isNext = indeksBerikut !== -1 && i === indeksBerikut;
            const dotColor = isPassed
              ? "bg-primary/40"
              : isNext
                ? "bg-primary"
                : "bg-muted-foreground/30";
            const Icon = IKON_SHALAT[kunci];
            return (
              <div
                key={kunci}
                className={cn(
                  "relative flex items-center gap-3 pl-8 py-1 transition-colors motion-reduce:transition-none",
                  isNext ? "bg-primary/10 rounded-full font-semibold" : "",
                )}
                aria-current={isNext ? "time" : undefined}
              >
                <div
                  className={cn(
                    "absolute left-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-colors motion-reduce:transition-none",
                    dotColor,
                    isNext && "ring-4 ring-primary/20 w-3 h-3",
                    !isNext && "w-2 h-2",
                  )}
                />
                <Icon className={cn("size-4 shrink-0", isPassed && "text-primary")} aria-hidden />
                <span className={cn(isNext ? "font-semibold" : "", "text-foreground text-sm")}>
                  {NAMA_TAMPIL[kunci]}
                </span>
                <span className="tabular-nums text-sm text-foreground whitespace-nowrap">
                  {jam}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop: titik horizontal di atas 6 tile jam */}
      <div className="hidden lg:flex lg:flex-col gap-4">
        <div className="relative w-full flex items-center justify-between px-2">
          {URUTAN_TAMPIL.map((kunci, i) => {
            const jam = waktu[kunci];
            const isPassed = indeksBerikut !== -1 && i < indeksBerikut;
            const isNext = indeksBerikut !== -1 && i === indeksBerikut;
            const dotColor = isPassed
              ? "bg-primary/40"
              : isNext
                ? "bg-primary"
                : "bg-muted-foreground/30";
            const isLast = i === URUTAN_TAMPIL.length - 1;
            return (
              <div key={kunci} className="relative flex flex-col items-center gap-0.5">
                <div
                  className={cn(
                    "relative z-10 rounded-full transition-colors motion-reduce:transition-none",
                    isNext ? "w-3 h-3 bg-primary ring-4 ring-primary/20" : "w-2 h-2",
                    dotColor,
                  )}
                />
                {!isLast && (
                  <div
                    className="absolute -top-1 left-[50%] -translate-x-1/2 w-[1px] h-2 border-t border-border"
                  />
                )}
                <span className="text-[10px] font-medium text-foreground uppercase leading-none">
                  {NAMA_TAMPIL[kunci]}
                </span>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-6 gap-2">
          {URUTAN_TAMPIL.map((kunci, i) => {
            const jam = waktu[kunci];
            const isPassed = indeksBerikut !== -1 && i < indeksBerikut;
            const isNext = indeksBerikut !== -1 && i === indeksBerikut;
            const Icon = IKON_SHALAT[kunci];
            return (
              <div
                key={kunci}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 rounded-lg border text-center transition-colors motion-reduce:transition-none",
                  isNext ? "bg-primary/10 font-semibold" : "",
                  isPassed ? "border border-primary/20 opacity-60" : "border-border",
                )}
              >
                <Icon className={cn("size-4 shrink-0", isPassed && "text-primary")} aria-hidden />
                <span className={cn(isNext ? "font-semibold" : "", "text-foreground text-[10px] uppercase leading-none")}>
                  {NAMA_TAMPIL[kunci]}
                </span>
                <span className="tabular-nums text-[10px]">{jam}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
