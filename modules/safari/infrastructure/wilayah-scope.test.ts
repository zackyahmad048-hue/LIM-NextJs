// modules/safari/infrastructure/wilayah-scope.test.ts
import { describe, it, expect } from "vitest";
import { gabungWilayahScope } from "./wilayah-scope";

describe("gabungWilayahScope", () => {
  it("mempertahankan filter pemanggil dan menambahkan scope sebagai AND (direct)", () => {
    const where = { provinsi: { contains: "Jawa", mode: "insensitive" as const } };
    const result = gabungWilayahScope(where, { provinsiList: ["Jawa Timur"], kabupatenList: [] }, "direct") as Record<string, unknown>;

    expect(result.provinsi).toEqual({ contains: "Jawa", mode: "insensitive" });
    expect(result.AND).toEqual([{ provinsi: { in: ["Jawa Timur"] } }]);
    // tidak memutasi where asal
    expect(where).toEqual({ provinsi: { contains: "Jawa", mode: "insensitive" } });
  });

  it("fail-closed: scope kosong menghasilkan id in []", () => {
    const result = gabungWilayahScope({}, { provinsiList: [], kabupatenList: [] }, "delegasi") as Record<string, unknown>;
    expect(result.AND).toEqual([{ id: { in: [] } }]);
  });

  it("bentuk relasi untuk delegasi dan jurnal/sidak (via delegasi)", () => {
    const scope = { provinsiList: ["Jawa Timur"], kabupatenList: ["Kediri"] };
    expect((gabungWilayahScope({}, scope, "delegasi") as Record<string, unknown>).AND).toEqual([
      {
        OR: [
          { titikMukim: { provinsi: { in: ["Jawa Timur"] }, kabupaten: { in: ["Kediri"] } } },
          { titikDakwah: { provinsi: { in: ["Jawa Timur"] }, kabupaten: { in: ["Kediri"] } } },
        ],
      },
    ]);
    expect((gabungWilayahScope({}, scope, "delegasiRelasi") as Record<string, unknown>).AND).toEqual([
      {
        delegasi: {
          OR: [
            { titikMukim: { provinsi: { in: ["Jawa Timur"] }, kabupaten: { in: ["Kediri"] } } },
            { titikDakwah: { provinsi: { in: ["Jawa Timur"] }, kabupaten: { in: ["Kediri"] } } },
          ],
        },
      },
    ]);
  });
});
