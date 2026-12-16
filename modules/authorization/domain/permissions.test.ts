import { describe, it, expect } from 'vitest'
import { isOwner, isOwnerOrSekretariat, isPanitiaManager } from './permissions'

describe('isPanitiaManager (ADR-018 PR-3 koreksi)', () => {
  it('OWNER, ADMIN_SEKRETARIAT, dan ADMIN_BIDANG_SAFARI diterima', () => {
    expect(isPanitiaManager('OWNER')).toBe(true)
    expect(isPanitiaManager('ADMIN_SEKRETARIAT')).toBe(true)
    expect(isPanitiaManager('ADMIN_BIDANG_SAFARI')).toBe(true)
  })

  it('CONTENT_MANAGER dan TIM_WAJIB_KHIDMAH ditolak (bukan pengelola panitia)', () => {
    expect(isPanitiaManager('CONTENT_MANAGER')).toBe(false)
    expect(isPanitiaManager('TIM_WAJIB_KHIDMAH')).toBe(false)
  })

  it('role wilayah/panitia biasa ditolak', () => {
    expect(isPanitiaManager('PW')).toBe(false)
    expect(isPanitiaManager('PC')).toBe(false)
    expect(isPanitiaManager('PANITIA_SAFARI_DAERAH')).toBe(false)
  })
})

describe('isOwner (ADR-018 PR-3 koreksi)', () => {
  it('hanya OWNER yang diterima', () => {
    expect(isOwner('OWNER')).toBe(true)
    expect(isOwner('ADMIN_SEKRETARIAT')).toBe(false)
    expect(isOwner('ADMIN_BIDANG_SAFARI')).toBe(false)
    expect(isOwner('CONTENT_MANAGER')).toBe(false)
    expect(isOwner('TIM_WAJIB_KHIDMAH')).toBe(false)
  })
})

describe('isOwnerOrSekretariat (ADR-019 PR-6c-1)', () => {
  it('OWNER dan ADMIN_SEKRETARIAT diterima', () => {
    expect(isOwnerOrSekretariat('OWNER')).toBe(true)
    expect(isOwnerOrSekretariat('ADMIN_SEKRETARIAT')).toBe(true)
  })

  it('ADMIN_BIDANG_SAFARI dan role lain ditolak', () => {
    expect(isOwnerOrSekretariat('ADMIN_BIDANG_SAFARI')).toBe(false)
    expect(isOwnerOrSekretariat('PW')).toBe(false)
    expect(isOwnerOrSekretariat('PC')).toBe(false)
    expect(isOwnerOrSekretariat('PANITIA_SAFARI_DAERAH')).toBe(false)
    expect(isOwnerOrSekretariat('CONTENT_MANAGER')).toBe(false)
  })
})
