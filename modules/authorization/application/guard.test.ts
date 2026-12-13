import { describe, expect, it } from 'vitest'
import { checkModulePermission, checkLetterPermission, keputusanDenganEfektif } from './guard'
import { getModuleActionsForRole } from '../domain/matrix'
import type { AuthzContext } from '../domain/permissions'

const ROLES: AuthzContext['subject']['role'][] = [
  'OWNER',
  'ADMIN_SEKRETARIAT',
  'TIM_WAJIB_KHIDMAH',
  'CONTENT_MANAGER',
  'ADMIN_BIDANG_SAFARI',
  'ADMIN_BIDANG_PESANTREN_RAMADAN',
  'PW',
  'PC',
  'PANITIA_SAFARI_DAERAH',
  'DELEGASI_SAFARI_DAERAH',
  'PENGAJAR_PESANTREN_RAMADAN',
  'GURU_BANTU',
  'LEMBAGA_EKSTERNAL',
  'PONDOK_INTERNAL',
]

const MODULES: string[] = [
  'persuratan',
  'wajib-khidmah',
  'safari',
  'pesantren-ramadan',
  'falak',
  'cms',
  'dakwah-digital',
  'daerah-binaan',
]

const base = (overrides: Partial<AuthzContext['subject']> = {}): AuthzContext['subject'] => ({
  userId: 'u1',
  role: 'OWNER',
  accountType: 'PERSONAL',
  organisasiId: null,
  lembagaId: null,
  ...overrides,
})

const ctx = (subject: AuthzContext['subject'], resourceOrgId?: string): AuthzContext => ({
  subject,
  resourceOrgId,
})

describe('checkModulePermission — tiap role ditolak di luar haknya', () => {
  it.each(MODULES)('modul %s: guard sesuai matrix (role berhak read diizinkan, yang lain ditolak)', (module) => {
    for (const role of ROLES) {
      const expected = getModuleActionsForRole(role, module).includes('read')
      const subject = base({ role })
      if (role === 'PW' || role === 'PC' || role === 'PONDOK_INTERNAL') subject.organisasiId = 'org-x'
      const d = checkModulePermission(ctx(subject), module, 'read')
      expect(d.allowed).toBe(expected)
      if (!expected) expect(d.reason).toBe('role_not_allowed')
    }
  })
})

describe('checkModulePermission — scope organisasi', () => {
  it('PC baca data organisasi sendiri diizinkan', () => {
    const d = checkModulePermission(
      ctx(base({ role: 'PC', organisasiId: 'org-a' }), 'org-a'),
      'persuratan',
      'read'
    )
    expect(d.allowed).toBe(true)
  })

  it('PC ditolak baca data organisasi lain', () => {
    const d = checkModulePermission(
      ctx(base({ role: 'PC', organisasiId: 'org-a' }), 'org-b'),
      'persuratan',
      'read'
    )
    expect(d.allowed).toBe(false)
    expect(d.reason).toBe('cross_org_access')
  })

  it('PW tanpa organisasi ditolak', () => {
    const d = checkModulePermission(ctx(base({ role: 'PW', organisasiId: null })), 'persuratan', 'read')
    expect(d.allowed).toBe(false)
    expect(d.reason).toBe('missing_subject_org')
  })
})

describe('checkLetterPermission (kompatibel lama)', () => {
  it('OWNER boleh send secara global', () => {
    const d = checkLetterPermission({ subject: base({ role: 'OWNER' }) }, 'send')
    expect(d.allowed).toBe(true)
  })
  it('PC tidak boleh send', () => {
    const d = checkLetterPermission({ subject: base({ role: 'PC', organisasiId: 'org-a' }) }, 'send')
    expect(d.allowed).toBe(false)
  })
})

describe('keputusanDenganEfektif (setelan Owner)', () => {
  it('override memberi aksi yang semula ditolak kode', () => {
    const d = keputusanDenganEfektif(
      { subject: base({ role: 'PW', organisasiId: 'org-a' }), resourceOrgId: 'org-a' },
      'safari',
      'delete',
      { aksi: ['delete'], cakupan: 'pw', aktif: true }
    )
    expect(d.allowed).toBe(true)
    expect(d.scope).toBe('pw')
  })

  it('override nonaktif mencabut semua aksi termasuk untuk OWNER', () => {
    const d = keputusanDenganEfektif({ subject: base({ role: 'OWNER' }) }, 'safari', 'read', {
      aksi: ['read'],
      cakupan: 'global',
      aktif: false,
    })
    expect(d.allowed).toBe(false)
    expect(d.reason).toBe('action_not_allowed')
  })

  it('override scope pc tetap menolak lintas organisasi', () => {
    const d = keputusanDenganEfektif(
      { subject: base({ role: 'PW', organisasiId: 'org-a' }), resourceOrgId: 'org-b' },
      'safari',
      'read',
      { aksi: ['read'], cakupan: 'pc', aktif: true }
    )
    expect(d.allowed).toBe(false)
    expect(d.reason).toBe('cross_org_access')
  })
})
