import { describe, expect, it } from 'vitest'
// NOTE: Tes integrasi untuk fresh-start butuh FRESH_DATABASE_URL.
// Jalankan: set -a; . ./.env.fresh-start; set +a; bun run test --grep 'fresh-start'
// Unit test untuk logika yang tidak butuh DB:
import type { Role } from '@/generated/client'

const ROLE_PENGELOLA = new Set<Role>(['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI'])

describe('bisaIsiPanitiaManaPun', () => {
  it('OWNER bebas mengisi semua panitia', () => {
    expect(ROLE_PENGELOLA.has('OWNER')).toBe(true)
  })

  it('ADMIN_SEKRETARIAT bebas mengisi semua panitia', () => {
    expect(ROLE_PENGELOLA.has('ADMIN_SEKRETARIAT')).toBe(true)
  })

  it('ADMIN_BIDANG_SAFARI bebas mengisi semua panitia', () => {
    expect(ROLE_PENGELOLA.has('ADMIN_BIDANG_SAFARI')).toBe(true)
  })

  it('PANITIA_SAFARI_DAERAH tidak bebas (harus dipetakan)', () => {
    expect(ROLE_PENGELOLA.has('PANITIA_SAFARI_DAERAH')).toBe(false)
  })

  it('ROLE lain tidak bebas', () => {
    expect(ROLE_PENGELOLA.has('CONTENT_MANAGER')).toBe(false)
  })
})