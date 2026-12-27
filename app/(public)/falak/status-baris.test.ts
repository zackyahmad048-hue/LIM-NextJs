// app/(public)/falak/status-baris.test.ts
import { describe, expect, it } from "vitest";
import { keMenit, type WaktuShalat } from "@/modules/falak/domain/digital-falak";
import { kunciBerikutnya, statusBaris } from "./status-baris";

const WS: WaktuShalat = {
  imsak: "03:44",
  subuh: "03:54",
  terbit: "05:00",
  dzuhur: "11:54",
  ashar: "15:21",
  maghrib: "17:43",
  isya: "19:00",
};

describe("kunciBerikutnya", () => {
  it("menemukan shalat wajib berikutnya sebelum Isya", () => {
    expect(kunciBerikutnya(WS, keMenit("08:00"))).toBe("dzuhur");
  });

  it("setelah Isya kembali ke Subuh (besok)", () => {
    expect(kunciBerikutnya(WS, keMenit("20:30"))).toBe("subuh");
  });

  it("sebelum Subuh tetap Subuh hari ini", () => {
    expect(kunciBerikutnya(WS, keMenit("02:00"))).toBe("subuh");
  });
});

describe("statusBaris", () => {
  it("lewat untuk waktu yang sudah terlewat", () => {
    const menit = keMenit("13:00");
    expect(statusBaris(WS, "subuh", menit)).toBe("lewat");
    expect(statusBaris(WS, "dzuhur", menit)).toBe("lewat");
    expect(statusBaris(WS, "terbit", menit)).toBe("lewat");
  });

  it("berikutnya hanya untuk satu baris", () => {
    const menit = keMenit("13:00");
    expect(statusBaris(WS, "ashar", menit)).toBe("berikutnya");
    expect(statusBaris(WS, "maghrib", menit)).toBe("belum tiba");
    expect(statusBaris(WS, "isya", menit)).toBe("belum tiba");
  });

  it("setelah Isya: Subuh berikutnya, lainnya lewat", () => {
    const menit = keMenit("20:30");
    expect(statusBaris(WS, "subuh", menit)).toBe("berikutnya");
    expect(statusBaris(WS, "terbit", menit)).toBe("lewat");
    expect(statusBaris(WS, "dzuhur", menit)).toBe("lewat");
    expect(statusBaris(WS, "ashar", menit)).toBe("lewat");
    expect(statusBaris(WS, "maghrib", menit)).toBe("lewat");
    expect(statusBaris(WS, "isya", menit)).toBe("lewat");
  });

  it("sebelum Subuh: Subuh berikutnya, lainnya belum tiba", () => {
    const menit = keMenit("02:00");
    expect(statusBaris(WS, "subuh", menit)).toBe("berikutnya");
    expect(statusBaris(WS, "terbit", menit)).toBe("belum tiba");
    expect(statusBaris(WS, "dzuhur", menit)).toBe("belum tiba");
    expect(statusBaris(WS, "isya", menit)).toBe("belum tiba");
  });

  it("Terbit tidak pernah berikutnya", () => {
    // Sebelum Subuh: Terbit belum tiba, Subuh berikutnya.
    const sebelumSubuh = keMenit("03:00");
    expect(statusBaris(WS, "terbit", sebelumSubuh)).toBe("belum tiba");
    expect(statusBaris(WS, "subuh", sebelumSubuh)).toBe("berikutnya");
    // Sesudah Terbit: Terbit lewat, Subuh juga lewat (Subuh berikutnya besok
    // hanya setelah Isya; di sini Dzuhur yang berikutnya).
    const sesudahTerbit = keMenit("06:00");
    expect(statusBaris(WS, "terbit", sesudahTerbit)).toBe("lewat");
    expect(statusBaris(WS, "subuh", sesudahTerbit)).toBe("lewat");
    expect(statusBaris(WS, "dzuhur", sesudahTerbit)).toBe("berikutnya");
  });

  it("tepat di waktu shalat: baris itu lewat, berikutnya baris sesudahnya", () => {
    const menit = keMenit("11:54");
    expect(statusBaris(WS, "dzuhur", menit)).toBe("lewat");
    expect(statusBaris(WS, "ashar", menit)).toBe("berikutnya");
    expect(statusBaris(WS, "subuh", menit)).toBe("lewat");
  });
});