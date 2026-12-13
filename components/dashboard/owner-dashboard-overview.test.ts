import { describe, expect, it } from "vitest";
import { kpiMenyimpangVariant, staggerDelayMs } from "./owner-dashboard-overview";

describe("kpiMenyimpangVariant", () => {
  it("menandai KPI nol dengan badge peringatan", () => {
    expect(kpiMenyimpangVariant(0)).toBe("warning-light");
  });

  it("menandai KPI berisi dengan badge netral-positif", () => {
    expect(kpiMenyimpangVariant(1)).toBe("primary-light");
    expect(kpiMenyimpangVariant(18420)).toBe("primary-light");
  });
});

describe("staggerDelayMs", () => {
  it("memberi jeda 50ms per item", () => {
    expect(staggerDelayMs(0)).toBe(0);
    expect(staggerDelayMs(1)).toBe(50);
    expect(staggerDelayMs(4)).toBe(200);
  });

  it("menjaga total animasi tidak melewati anggaran 500ms", () => {
    expect(staggerDelayMs(99)).toBe(250);
  });
});
