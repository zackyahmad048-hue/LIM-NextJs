// Klien Prisma khusus DB dev fresh-start. Memakai FRESH_DATABASE_URL/FRESH_DIRECT_URL,
// bukan DATABASE_URL aplikasi, agar tidak pernah menyentuh database produksi.
import { PrismaClient } from '@/prisma/generated/fresh-start-client'

const globalForFresh = globalThis as unknown as { freshPrisma?: PrismaClient }

function getFreshPrisma(): PrismaClient {
  if (!process.env.FRESH_DATABASE_URL || !process.env.FRESH_DIRECT_URL) {
    throw new Error('FRESH_DATABASE_URL dan FRESH_DIRECT_URL wajib diset. Jalankan: set -a; . ./.env.fresh-start; set +a; bun run dev')
  }
  return globalForFresh.freshPrisma ?? new PrismaClient()
}

export const freshPrisma = new Proxy({} as PrismaClient, {
  get(target, prop) {
    const client = getFreshPrisma()
    const value = Reflect.get(client, prop, client)
    // Method Prisma ($transaction, $executeRaw, dst.) memakai `this` internal;
    // tanpa bind, transaksi interaktif gagal "Transaction not found" (P2028).
    return typeof value === 'function' ? value.bind(client) : value
  },
})