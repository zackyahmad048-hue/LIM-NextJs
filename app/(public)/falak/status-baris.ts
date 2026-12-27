// app/(public)/falak/status-baris.ts
// Status per baris daftar waktu shalat, dihitung dari jam (bukan indeks).
// Setelah Isya, Subuh menjadi "berikutnya" (besok); Terbit bukan shalat wajib
// sehingga tidak pernah menjadi "berikutnya".

import { keMenit, type WaktuShalat } from "@/modules/falak/domain/digital-falak";

export type KunciBaris = "subuh" | "terbit" | "dzuhur" | "ashar" | "maghrib" | "isya";
export type StatusBaris = "lewat" | "berikutnya" | "belum tiba";

const KUNCI_SHALAT: readonly KunciBaris[] = ["subuh", "dzuhur", "ashar", "maghrib", "isya"];

/** Shalat wajib berikutnya; setelah Isya kembali ke Subuh (besok). */
export function kunciBerikutnya(waktu: WaktuShalat, menitSekarang: number): KunciBaris {
  return (
    KUNCI_SHALAT.find((kunci) => keMenit(waktu[kunci]) > menitSekarang) ?? "subuh"
  );
}

/**
 * Status satu baris daftar waktu shalat pada menit tertentu.
 * - "berikutnya": shalat wajib berikutnya (setelah Isya: Subuh besok).
 * - "lewat": waktunya sudah terlewat hari ini.
 * - "belum tiba": waktunya masih di depan.
 * Terbit tidak pernah "berikutnya": hanya "lewat" atau "belum tiba".
 */
export function statusBaris(
  waktu: WaktuShalat,
  kunci: KunciBaris,
  menitSekarang: number,
): StatusBaris {
  if (kunci === "terbit") {
    return keMenit(waktu.terbit) > menitSekarang ? "belum tiba" : "lewat";
  }
  if (kunci === kunciBerikutnya(waktu, menitSekarang)) return "berikutnya";
  return keMenit(waktu[kunci]) <= menitSekarang ? "lewat" : "belum tiba";
}