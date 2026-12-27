// app/(public)/falak/falak-hero.tsx
// Hero ringkasan waktu shalat /falak: jam berjalan, waktu berikutnya, hitung mundur.

"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { jamKini, type JadwalLengkap } from "@/lib/digital-falak";
import { keMenit } from "@/modules/falak/domain/digital-falak";
import {
  waktuShalatBerikutnya,
  type KunciShalat,
} from "@/modules/falak/domain/posisi-matahari";

const NAMA_SHALAT: Record<KunciShalat, string> = {
  subuh: "Subuh",
  dzuhur: "Dzuhur",
  ashar: "Ashar",
  maghrib: "Maghrib",
  isya: "Isya",
};

// Urutan waktu shalat dalam satu hari (dari jadwal.ws). 'Terbit' dan 'Imsak'
// bukan kunci shalat wajib, tetapi tersedia di jadwal.ws sebagai referensi.
type WaktuKunci = KunciShalat | "terbit" | "imsak";
const PREV_SHALAT: Record<KunciShalat, WaktuKunci> = {
  subuh: "imsak",
  dzuhur: "terbit",
  ashar: "dzuhur",
  maghrib: "ashar",
  isya: "maghrib",
};

function formatCountdown(detik: number): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const j = Math.floor(detik / 3600);
  const m = Math.floor((detik % 3600) / 60);
  const s = detik % 60;
  return `${pad(j)}:${pad(m)}:${pad(s)}`;
}

export function FalakHero({
  jadwal,
  loading,
}: {
  jadwal: JadwalLengkap | null;
  loading: boolean;
}) {
  const reduced = useReducedMotion();
  // null di render pertama agar markup server === klien (hidrasi Next.js 16).
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    function updateTime() {
      setNow(new Date());
    }
    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  if (loading || !jadwal || !now) {
    return (
      <div className="mb-6 rounded-2xl border border-border bg-card p-5 sm:p-6" aria-hidden="true">
        <div className="flex items-baseline justify-between gap-4">
          <div className="h-10 w-44 animate-pulse rounded bg-muted" />
          <div className="h-6 w-28 animate-pulse rounded bg-muted" />
        </div>
        <div className="mt-5 h-20 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  const jamWib = jamKini(now);
  const jamIstiwa = jamKini(now, jadwal.selisih);

  const detikSekarang = (() => {
    const [ch, cm, cs] = jamWib.split(":").map(Number);
    return ch * 3600 + cm * 60 + cs;
  })();

  let kunciBerikut: KunciShalat | null = waktuShalatBerikutnya(jadwal.ws, keMenit(jamWib));
  let jamWsBerikutnya: string | null = null;
  let jamWisBerikutnya: string | null = null;
  let countdown: string | null = null;

  // Progress bar: proporsi waktu antara shalat sebelumnya dan berikutnya.
  let prevMenit = 0;
  let nextMenit = 0;

  if (kunciBerikut) {
    jamWsBerikutnya = jadwal.ws[kunciBerikut];
    jamWisBerikutnya = jadwal.wis[kunciBerikut];
    nextMenit = keMenit(jamWsBerikutnya) * 60;
    prevMenit = keMenit(jadwal.ws[PREV_SHALAT[kunciBerikut]]) * 60;
  } else {
    // Setelah Isya: hitung mundur ke Subuh besok.
    kunciBerikut = "subuh";
    jamWsBerikutnya = jadwal.ws.subuh;
    jamWisBerikutnya = jadwal.wis.subuh;
    nextMenit = keMenit(jadwal.ws.subuh) * 60 + 86400;
    prevMenit = keMenit(jadwal.ws.isya) * 60;
  }

  const detikBerikut = keMenit(jamWsBerikutnya!) * 60;
  let detik = detikBerikut - detikSekarang;
  if (detik < 0) detik += 86400;
  countdown = formatCountdown(detik);

  const progress = reduced
    ? 1
    : Math.min(1, Math.max(0, (detikSekarang / 60 - prevMenit) / (nextMenit - prevMenit)));

  return (
    <section aria-label="Ringkasan waktu shalat hari ini" className="mb-6 rounded-2xl border border-border/60 bg-card p-5 sm:p-6">
      {/* Jam berjalan: WIB besar + Jam Istiwa' kecil di samping */}
      <div className="flex items-baseline justify-between gap-x-4 gap-y-2">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
            {jamWib}
          </span>
          <span className="text-xs font-medium text-muted-foreground">WIB</span>
        </div>
        <div className="flex flex-col items-end justify-end">
          <span className="text-sm font-medium text-muted-foreground tabular-nums">
            {jamIstiwa}
          </span>
          <span className="text-[10px] text-muted-foreground uppercase leading-none">
            Istiwa&apos;
          </span>
        </div>
      </div>

      {/* Waktu berikutnya + hitung mundur + progress bar tipis */}
      <div className="mt-5 rounded-xl bg-primary/10 p-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Menuju waktu berikutnya
              </p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">
                {NAMA_SHALAT[kunciBerikut!]}
              </p>
            </div>
            <p className="font-mono text-sm font-semibold text-foreground tabular-nums">
              {countdown}
            </p>
          </div>
          <div className="w-full h-1.5 rounded-full bg-primary/15">
            <div
              className="h-full bg-primary rounded-full origin-left"
              style={{ transform: `scaleX(${progress})`, transformOrigin: "0%" }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground uppercase text-right leading-none">
            {jamWsBerikutnya} WIB · {jamWisBerikutnya} WIS
          </p>
        </div>
      </div>
    </section>
  );
}
