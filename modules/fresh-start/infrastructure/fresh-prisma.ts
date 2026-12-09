// Klien Prisma khusus DB dev fresh-start. Memakai FRESH_DATABASE_URL/FRESH_DIRECT_URL,
// bukan DATABASE_URL aplikasi, agar tidak pernah menyentuh database produksi.
import { PrismaClient } from '@/prisma/generated/fresh-start-client'

if (!process.env.FRESH_DATABASE_URL || !process.env.FRESH_DIRECT_URL) {
  throw new Error('FRESH_DATABASE_URL dan FRESH_DIRECT_URL wajib diset. Jalankan: set -a; . ./.env.fresh-start; set +a; bun run dev')
}

const globalForFresh = globalThis as unknown as { freshPrisma?: PrismaClient }

export const freshPrisma = globalForFresh.freshPrisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForFresh.freshPrisma = freshPrisma
