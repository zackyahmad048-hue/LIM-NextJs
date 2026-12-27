// app/(public)/falak/shalat-stepper.tsx
// Stepper waktu shalat: mobile timeline vertikal (titik sejajar baris, garis tipis),
// desktop titik horizontal di atas 6 tile jam.

"use client";

import { useEffect, useState } from "react";
import { jamKini, type JadwalLengkap } from "@/lib/digital-falak";
import { keMenit } from "@/modules/falak/domain/digital-falak";
import {
  waktuShalatBerikutnya,
} from "@/modules/falak/domain/posisi-matahari";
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

export function ShalatStepper({
  jadwal,
  mode,
}: {
  jadwal: JadwalLengkap | null;
  mode: "standar" | "istiwa";
}) {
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
      {/* Mobile: timeline vertikal — lingkaran ikon size-8, grid [32px_1fr_auto],
          status per baris dari jam (bukan indeks), Terbit bergaris putus-putus */}
      <div className="lg:hidden rounded-2xl border border-border/60 bg-card p-2">
        <div className="relative flex flex-col">
          <div
            className="absolute left-4 top-4 bottom-4 w-[1px] -translate-x-1/2 bg-border"
            aria-hidden
          />
          {URUTAN_TAMPIL.map((kunci) => {
            const status = statusBaris(waktu, kunci, menitSekarang);
            const Icon = IKON_SHALAT[kunci];
            const isTerbit = kunci === "terbit";
            return (
              <div
                key={kunci}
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
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop: titik horizontal di atas 6 tile jam */}
      <div className="hidden lg:flex lg:flex-col gap-4">
        <div className="relative w-full flex items-center justify-between px-2">
          {URUTAN_TAMPIL.map((kunci, i) => {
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
                <span className="tabular-nums text-sm">{waktu[kunci]}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
