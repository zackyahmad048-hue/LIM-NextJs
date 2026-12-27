// app/(public)/falak/hitung-berikutnya.test.ts
import { describe, expect, it } from "vitest";
import { hitungBerikutnya } from "./hitung-berikutnya";
import { keMenit, type WaktuShalat } from "@/modules/falak/domain/digital-falak";

const WS: WaktuShalat = {
  imsak: "03:44",
  subuh: "03:54",
  terbit: "05:00",
  dzuhur: "11:37",
  ashar: "15:03",
  maghrib: "17:53",
  isya: "19:09",
};

const detik = (jam: number, menit: number, detik2: number = 0): number =>
  jam * 3600 + menit * 60 + detik2;

describe("hitungBerikutnya", () => {
  it("13:32:00 -> ashar, sisa 5460 detik", () => {
    const r = hitungBerikutnya(WS, detik(13, 32));
    expect(r.kunci).toBe("ashar");
    expect(r.sisa).toBe(5460);
  });

  it("18:47:37 -> isya", () => {
    const r = hitungBerikutnya(WS, detik(18, 47, 37));
    expect(r.kunci).toBe("isya");
    expect(r.progress).toBeGreaterThan(0.7);
    expect(r.progress).toBeLessThan(1);
  });

  it("20:00:00 -> subuh", () => {
    const r = hitungBerikutnya(WS, detik(20, 0));
    expect(r.kunci).toBe("subuh");
    expect(r.sisa).toBeGreaterThan(0);
  });

  it("01:00:00 -> subuh, progress antara 0 dan 1", () => {
    const r = hitungBerikutnya(WS, detik(1, 0));
    expect(r.kunci).toBe("subuh");
    expect(r.progress).toBeGreaterThan(0);
    expect(r.progress).toBeLessThan(1);
  });

  it("tepat 03:54:00 -> dzuhur", () => {
    const r = hitungBerikutnya(WS, detik(3, 54));
    expect(r.kunci).toBe("dzuhur");
    expect(r.sisa).toBe(keMenit("11:37") * 60 - detik(3, 54));
  });

  it("progress clamp 0..1", () => {
    const rAwal = hitungBerikutnya(WS, detik(3, 53));
    expect(rAwal.progress).toBeGreaterThanOrEqual(0);
    expect(rAwal.progress).toBeLessThanOrEqual(1);
    const rAkhir = hitungBerikutnya(WS, detik(19, 8));
    expect(rAkhir.progress).toBeGreaterThanOrEqual(0);
    expect(rAkhir.progress).toBeLessThanOrEqual(1);
  });
});
