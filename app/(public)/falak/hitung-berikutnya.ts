// app/(public)/falak/hitung-berikutnya.ts
// Hitung waktu shalat berikutnya dan progress countdown (fungsi murni, bebas sisi efek).
// Semua nilai dalam detik sejak tengah malam.

import { keMenit, type WaktuShalat } from "@/modules/falak/domain/digital-falak";
import type { KunciShalat } from "@/modules/falak/domain/posisi-matahari";

const URUT: KunciShalat[] = ["subuh", "dzuhur", "ashar", "maghrib", "isya"];

export interface HasilBerikutnya {
  kunci: KunciShalat;
  sisa: number;   // detik tersisa hingga waktu berikutnya
  progress: number; // 0..1, proporsi waktu antara shalat sebelumnya dan berikutnya
}

/**
 * Hitung waktu shalat berikutnya dan progress countdown.
 *
 * - Setelah Isya: next = Subuh, akhir = d[subuh] + 86400, mulai = d[isya].
 * - Setelah tengah malam sebelum Subuh: next = Subuh, akhir = d[subuh], mulai = d[isya] - 86400.
 * - Lainnya: next = URUT[idx], akhir = d[idx], mulai = d[idx-1].
 *
 * Progress = clamp((detikSekarang - mulai) / (akhir - mulai), 0, 1).
 */
export function hitungBerikutnya(
  waktu: WaktuShalat,
  detikSekarang: number,
): HasilBerikutnya {
  const d = URUT.map((k) => keMenit(waktu[k as keyof WaktuShalat]) * 60);
  const idx = URUT.findIndex((_, i) => d[i] > detikSekarang);

  let mulai: number;
  let akhir: number;
  let kunci: KunciShalat;

  if (idx === -1) {
    // Setelah Isya: Subuh besok.
    kunci = "subuh";
    mulai = keMenit(waktu.isya) * 60;
    akhir = keMenit(waktu.subuh) * 60 + 86400;
  } else if (idx === 0) {
    // Lebih awal dari Subuh: Subuh hari ini.
    kunci = "subuh";
    mulai = keMenit(waktu.isya) * 60 - 86400;
    akhir = keMenit(waktu.subuh) * 60;
  } else {
    kunci = URUT[idx];
    mulai = d[idx - 1];
    akhir = d[idx];
  }

  const sisa = akhir - detikSekarang;
  const progress = Math.min(1, Math.max(0, (detikSekarang - mulai) / (akhir - mulai)));

  return { kunci, sisa, progress };
}
