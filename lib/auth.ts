// src/lib/auth.ts
import { cache } from 'react'
import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { apiKey } from '@better-auth/api-key'
import { prisma } from '@/lib/prisma'
import { buatKeputusanEfektif, requireModulePermission } from '@/modules/authorization/application/guard'
import { loadAuthzSubject } from '@/lib/auth-subject'
import { runWithTenantContext, tenantContextFromSubject } from '@/lib/tenant-context'
import type { AuthzDecision, PermissionAction } from '@/modules/authorization/domain/permissions'
import type { LIMSession } from '@/types/auth'

// Deployment bisa diakses dari beberapa host (domain produksi, branch/preview Vercel, localhost).
const appUrl = process.env.BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL
const allowedHosts = [
  'localhost:*',
  process.env.VERCEL_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ...(process.env.BETTER_AUTH_ALLOWED_HOSTS ?? '').split(',').map((host) => host.trim()),
].filter((host): host is string => Boolean(host))

export const auth = betterAuth({
  baseURL: {
    allowedHosts,
    ...(appUrl ? { fallback: appUrl } : {}),
  },
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),

  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },

  user: {
    modelName: 'User',
    fields: {
      name: 'name',
      email: 'email',
      emailVerified: 'emailVerified',
      image: 'image',
      createdAt: 'createdAt',
      updatedAt: 'updatedAt',
    },
    additionalFields: {
      role: {
        type: 'string',
        required: true,
        defaultValue: 'GURU_BANTU',
        input: false,
      },
      accountType: {
        type: 'string',
        required: true,
        defaultValue: 'PERSONAL',
        input: false,
      },
      mustChangePassword: {
        type: 'boolean',
        required: false,
        defaultValue: false,
        input: false,
      },
      nonaktifAt: {
        type: 'date',
        required: false,
        input: false,
      },
    },
  },

  emailAndPassword: {
    enabled: true,
    // Pendaftaran mandiri dimatikan: tidak ada akun dari form publik.
    // Akun hanya dibuat server-side (OWNER di /dashboard/pengguna, pengelola
    // untuk delegasi/panitia, atau sistem saat approve lembaga).
    disableSignUp: true,
    requireEmailVerification: false,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    // shortcut: belum ada SMTP — tautan reset dicetak ke log server; pasang provider email (mis. Resend) untuk produksi
    sendResetPassword: async ({ user, url }) => {
      console.info(`[auth] Tautan reset password untuk ${user.email}: ${url}`)
    },
  },

  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const user = await prisma.user.findUnique({
            where: { id: session.userId },
            select: { nonaktifAt: true, deletedAt: true },
          })
          if (!user || user.deletedAt || user.nonaktifAt) return false
        },
      },
    },
  },

  plugins: [
    apiKey({
      enableSessionForAPIKeys: false,
      customAPIKeyGetter: (ctx) => {
        const headers = ctx.headers
        if (!headers) return null
        const direct = headers.get('x-api-key')
        if (direct) return direct
        const authz = headers.get('authorization')
        if (!authz) return null
        const [scheme, value] = authz.split(/\s+/, 2)
        if (scheme?.toLowerCase() === 'bearer' && value) return value
        return null
      },
    }),
  ],

  advanced: {
    defaultCookieAttributes: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'lax',
    },
  },
})

// Helper function untuk mendapatkan session
export const getSession = cache(async (): Promise<LIMSession | null> => {
  const { headers } = await import('next/headers')
  const headersList = await headers()

  const session = await auth.api.getSession({
    headers: headersList,
  })
  if (!session?.user?.id) return session as LIMSession | null

  const status = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { deletedAt: true, nonaktifAt: true },
  })
  if (!status || status.deletedAt || status.nonaktifAt) return null
  return session as LIMSession | null
})

export async function getCurrentUser() {
  const session = await getSession()
  return session?.user ?? null
}

export async function runWithSessionTenant<T>(session: LIMSession, fn: () => Promise<T>): Promise<T> {
  const subject = await loadAuthzSubject(session.user)
  return runWithTenantContext(tenantContextFromSubject(subject), fn)
}

export async function withSessionTenant<T>(fn: (session: LIMSession) => Promise<T>): Promise<T | null> {
  const session = await getSession()
  if (!session) return null
  return runWithSessionTenant(session, () => fn(session))
}

export async function withRequiredSessionTenant<T>(fn: (session: LIMSession) => Promise<T>): Promise<T> {
  const session = await getSession()
  if (!session) {
    const { redirect } = await import('next/navigation')
    redirect('/login')
  }
  return runWithSessionTenant(session!, () => fn(session!))
}

// Bangun AuthzContext dari sesi (subjek + organisasi/lembaga) untuk guard per-modul.
export async function getAuthzContext(session: LIMSession): Promise<{ subject: Awaited<ReturnType<typeof loadAuthzSubject>> }> {
  const subject = await loadAuthzSubject(session.user)
  return { subject }
}

// Cek akses halaman; catat `ACCESS_DENIED` ke AuditLog saat ditolak, tidak lempar (halaman menanggapi sendiri).
export async function authorizePage(
  session: LIMSession,
  module: string,
  action: PermissionAction,
  tahap?: string
): Promise<AuthzDecision> {
  const ctx = await getAuthzContext(session)
  try {
    return await requireModulePermission(ctx, module, action, { status: tahap }) // diizinkan → decision; ditolak → lempar FORBIDDEN setelah audit
  } catch (error) {
    const err = error as Error & { code?: string }
    if (err.code === 'FORBIDDEN') return buatKeputusanEfektif(ctx, module, action, tahap) // decision sadar-setelan; audit sudah dicatat
    throw error
  }
}

// Jalankan fn dalam tenant context hanya jika akses modul diizinkan; null saat ditolak (halaman render EmptyState).
export async function withModuleGuard<T>(
  module: string,
  action: PermissionAction,
  fn: (session: LIMSession) => Promise<T>
): Promise<T | null> {
  const session = await getSession()
  if (!session) {
    const { redirect } = await import('next/navigation')
    redirect('/login')
    return null as never
  }
  const decision = await authorizePage(session, module, action)
  if (!decision.allowed) return null
  return runWithSessionTenant(session, () => fn(session))
}

// ✅ TAMBAHKAN INI: Type inference untuk session dengan field custom
export type AuthSession = typeof auth.$Infer.Session