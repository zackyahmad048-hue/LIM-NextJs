// modules/fresh-start/infrastructure/fresh-prisma.test.ts
import { describe, it, expect, vi } from "vitest";

process.env.FRESH_DATABASE_URL = "postgresql://user:pass@localhost/db";
process.env.FRESH_DIRECT_URL = "postgresql://user:pass@localhost/db";

vi.mock("@/prisma/generated/fresh-start-client", () => ({
  PrismaClient: class {
    marker = "real-client";
    panitiaSafariDaerah = { count: async () => 130 };
    async $transaction<T>(cb: (tx: unknown) => Promise<T>): Promise<T> {
      if (this.marker !== "real-client") throw new Error("this binding hilang");
      return cb(this);
    }
  },
}));

import { freshPrisma } from "./fresh-prisma";

describe("freshPrisma proxy", () => {
  it("method $transaction tetap terikat ke client asli (transaksi interaktif jalan)", async () => {
    const count = await freshPrisma.$transaction(async (tx) => {
      const client = tx as unknown as { panitiaSafariDaerah: { count: () => Promise<number> } };
      return client.panitiaSafariDaerah.count();
    });
    expect(count).toBe(130);
  });
});
