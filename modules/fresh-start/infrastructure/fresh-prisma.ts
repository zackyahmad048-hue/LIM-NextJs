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
    return Reflect.get(client, prop, client)
  },
})