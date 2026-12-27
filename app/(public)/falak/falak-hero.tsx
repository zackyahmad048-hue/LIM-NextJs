// app/(public)/falak/falak-hero.tsx
// Ringkasan "homepage-style" di atas halaman /falak: jam berjalan (WIB + Jam
// Istiwa') dan kartu waktu shalat berikutnya dengan hitung mundur langsung.
//
// STRUKTUR FUNGSIONAL mengadopsi pola homepage Falak-MA-LBY (Lajnah Falakiyah
// Ma'had 'Aly Lirboyo) — jam + kartu waktu berikutnya + hitung mundur + dual
// zona waktu. Dieksekusi ulang dengan design system LIM (token --primary /
// --card / --muted, Motion tokens, komponen shadcn) BUKAN salinan desain
// maupun data mereka. Sumber waktu shalat tetap API Digital Falak milik LIM.
//
// Catatan perizinan: tabel ijtimak resmi Lajnah Falakiyah & engine hisab
// offline mereka TIDAK dipakai di sini (menunggu izin tertulis Owner). Komponen
// ini hanya menampilkan data jadwal yang sudah tersedia di LIM.

"use client";

import { useEffect, useState } from "react";
import { jamKini, type JadwalLengkap } from "@/lib/digital-falak";
import { keMenit } from "@/modules/falak/domain/digital-falak";
import {
  waktuShalatBerikutnya,
  type KunciShalat,
} from "@/modules/falak/domain/posisi-matahari";
import { keHijri } from "@/modules/falak/application/kalender-tanggal";

const NAMA_SHALAT: Record<KunciShalat, string> = {
  subuh: "Subuh",
  dzuhur: "Dzuhur",
  ashar: "Ashar",
  maghrib: "Maghrib",
  isya: "Isya",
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
  hariIni,
  loading,
}: {
  jadwal: JadwalLengkap | null;
  hariIni: Date | null;
  loading: boolean;
}) {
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

  if (loading || !jadwal || !now || !hariIni) {
    return (
      <div
        className="mb-6 rounded-2xl border border-border bg-card p-5 sm:p-6"
        aria-hidden="true"
      >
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
  const kunciBerikut = waktuShalatBerikutnya(jadwal.ws, keMenit(jamWib));

  let countdown: string | null = null;
  let jamWsBerikutnya: string | null = null;
  let jamWisBerikutnya: string | null = null;

  if (kunciBerikut) {
    jamWsBerikutnya = jadwal.ws[kunciBerikut];
    jamWisBerikutnya = jadwal.wis[kunciBerikut];
    const detikBerikut = keMenit(jamWsBerikutnya) * 60;
    const [ch, cm, cs] = jamWib.split(":").map(Number);
    let detik = detikBerikut - (ch * 3600 + cm * 60 + cs);
    if (detik < 0) detik += 86400;
    countdown = formatCountdown(detik);
  }

  const hijri = keHijri(hariIni);
  const tanggalMasehi = hariIni.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const tanggalHijri = hijri
    ? `${hijri.hari} ${hijri.namaBulan} ${hijri.tahun} H`
    : null;

  return (
    <section
      aria-label="Ringkasan waktu shalat hari ini"
      className="mb-6 rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      {/* Jam berjalan: WIB besar + Jam Istiwa' */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="flex items-baseline gap-2">
          <span className="text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
            {jamWib}
          </span>
          <span className="text-sm font-medium text-muted-foreground">WIB</span>
        </p>
        <p className="flex items-baseline gap-1.5">
          <span className="text-xl font-medium text-muted-foreground tabular-nums">
            {jamIstiwa}
          </span>
          <span className="text-xs text-muted-foreground">Istiwa&apos;</span>
        </p>
      </div>

      {/* Waktu berikutnya + hitung mundur + dual zona */}
      <div className="mt-5 rounded-xl bg-primary/10 p-4">
        {kunciBerikut ? (
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Menuju waktu berikutnya
              </p>
              <p className="mt-1 text-2xl font-semibold text-primary-text">
                {NAMA_SHALAT[kunciBerikut]}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-xl font-semibold text-foreground tabular-nums">
                {countdown}
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">
                {jamWsBerikutnya} WIB · {jamWisBerikutnya} WIS
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Seluruh waktu shalat hari ini telah lewat — berikutannya Subuh besok.
          </p>
        )}
      </div>

      {/* Tanggal hari ini (Masehi + Hijriah) */}
      <p className="mt-4 text-sm text-muted-foreground">
        {tanggalMasehi}
        {tanggalHijri && <> · {tanggalHijri}</>}
      </p>
    </section>
  );
}