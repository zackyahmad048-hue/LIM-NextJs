// Konteks aktor RLS fresh-start: email+role+userId sesi diteruskan ke transaksi DB
// sebagai GUC lokal (app.actor_email/app.actor_role/app.actor_user_id) yang dibaca policy RLS.
// Hanya seed/migrasi yang boleh memakai bypass (app.bypass_rls='on').
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { PrismaClient } from '@/prisma/generated/fresh-start-client'

export type FreshDb = Pick<
  PrismaClient,
  | 'modulSistem'
  | 'panitiaSafariDaerah'
  | 'basecamp'
  | 'delegasiSafariRamadan'
  | 'akun'
  | 'auditLog'
  | 'jurnalHarianSafariRamadan'
  | 'laporanSafariI'
  | 'laporanSafariII'
  | 'laporanSafariIII'
  | 'laporanSafariIV'
  | 'laporanSafariV'
>

export type FreshActor = { email: string; role: string; userId?: string }

const TX_OPTIONS = { timeout: 30_000, maxWait: 10_000 }

export async function runWithFreshActor<T>(
  actor: FreshActor,
  fn: (db: FreshDb) => Promise<T>,
): Promise<T> {
  return freshPrisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT set_config('app.actor_email', ${actor.email}, true), set_config('app.actor_role', ${actor.role}, true), set_config('app.actor_user_id', ${actor.userId ?? ''}, true), set_config('app.bypass_rls', 'off', true)`
    return fn(tx as unknown as FreshDb)
  }, TX_OPTIONS)
}

export async function runWithFreshBypass<T>(fn: (db: FreshDb) => Promise<T>): Promise<T> {
  return freshPrisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT set_config('app.bypass_rls', 'on', true)`
    return fn(tx as unknown as FreshDb)
  }, TX_OPTIONS)
}
