import { describe, it, expect } from 'vitest'
import { buatDelegasiDenganAkun } from './delegasi-safari'
import type {
  DelegasiRepository,
  DelegasiSafariRecord,
  CreateDelegasiDenganAkunData,
  HasilAkunDelegasi,
} from '@/modules/safari/domain/delegasi-safari.repository'
import type { DelegasiActor } from './delegasi-safari'
import { ApiError } from '@/lib/api/errors'

const MGR: DelegasiActor = { userId: 'mgr', role: 'OWNER', isPanitiaManager: true }
const PANITIA: DelegasiActor = { userId: 'panitia-user', role: 'PANITIA_SAFARI_DAERAH', isPanitiaManager: false }

function akunRepo(opsi: { gagalkanDelegasi?: boolean } = {}) {
  const users = new Map<string, { id: string; email: string; role: string }>()
  const audits: { userId: string; action: string; entityId?: string; metadata?: Record<string, unknown> }[] = []
  let seq = 0
  const repo: DelegasiRepository = {
    createDelegasi: async () => { throw new Error('tidak dipakai') },
    createJurnal: async () => { throw new Error('tidak dipakai') },
    findDelegasiById: async () => null,
    findDelegasiByUser: async () => null,
    updateDelegasiSafari: async () => { throw new Error('tidak dipakai') },
    softDeleteDelegasiSafari: async () => {},
    listDelegasiSafari: async () => ({ rows: [], total: 0 }),
    listKandidatUserDelegasi: async () => [],
    findPanitiaIdByUserId: async (userId) => (userId === 'panitia-user' ? 'pan1' : null),
    findPanitiaById: async (id) =>
      id === 'pan1' ? { id, unitId: 'unit-pc1', deletedAt: null }
      : id === 'pan2' ? { id, unitId: 'unit-pc2', deletedAt: null }
      : null,
    findUserById: async () => null,
    findActiveDelegasiByUserId: async () => null,
    recordAudit: async (audit) => { audits.push(audit) },
    createDelegasiSafari: async () => { throw new Error('tidak dipakai') },
    createDelegasiDenganAkun: async (data: CreateDelegasiDenganAkunData, audit): Promise<HasilAkunDelegasi> => {
      // Simulasi transaksi: email ganda -> P2002 (dipetakan CONFLICT di repo nyata).
      if (users.has(data.akun.email)) {
        throw { code: 'P2002', meta: { target: 'User_email_key' } }
      }
      // Kontrak repo: akun tanpa role (role dipaksa di dalam repo).
      expect(Object.keys(data.akun).sort()).toEqual(['email', 'nama', 'password'])
      if (opsi.gagalkanDelegasi) throw new Error('simulasi gagal buat delegasi')
      const user = { id: `u${++seq}`, email: data.akun.email, role: 'DELEGASI_SAFARI_DAERAH' }
      users.set(user.email, user)
      const delegasi = {
        id: `dg${seq}`, userId: user.id, panitiaSafariDaerahId: data.delegasi.panitiaSafariDaerahId,
        unitId: data.delegasi.unitId,
      } as DelegasiSafariRecord
      audits.push({ ...audit, entityId: delegasi.id })
      return { user, delegasi }
    },
  }
  return { repo, users, audits }
}

const input = {
  email: 'delegasi@lim.or.id',
  titikMukimId: 'tm1',
  titikDakwahId: 'td1',
  namaLengkap: 'Delegasi Baru',
  noHp: '0812000000',
  panitiaSafariDaerahId: 'pan2',
}

describe('buatDelegasiDenganAkun', () => {
  it('panitia: panitia/unit dipaksa dari pemetaan, pilihan klien diabaikan', async () => {
    const { repo, users } = akunRepo()
    const hasil = await buatDelegasiDenganAkun(repo, PANITIA, input)
    expect(hasil.delegasi.panitiaSafariDaerahId).toBe('pan1')
    expect(hasil.delegasi.unitId).toBe('unit-pc1')
    expect(users.get('delegasi@lim.or.id')?.role).toBe('DELEGASI_SAFARI_DAERAH')
  })

  it('pengelola wajib memilih panitia', async () => {
    const { repo } = akunRepo()
    await expect(buatDelegasiDenganAkun(repo, MGR, { ...input, panitiaSafariDaerahId: undefined }))
      .rejects.toMatchObject({ code: 'VALIDATION_ERROR' })
  })

  it('email ganda (P2002 dari repo) diteruskan — dipetakan CONFLICT di repo nyata', async () => {
    const { repo } = akunRepo()
    await buatDelegasiDenganAkun(repo, PANITIA, input)
    await expect(buatDelegasiDenganAkun(repo, PANITIA, { ...input, email: 'delegasi@lim.or.id' }))
      .rejects.toMatchObject({ code: 'P2002' })
  })

  it('rollback: gagal buat delegasi -> tidak ada user dan tidak ada audit', async () => {
    const { repo, users, audits } = akunRepo({ gagalkanDelegasi: true })
    await expect(buatDelegasiDenganAkun(repo, PANITIA, input)).rejects.toThrow('simulasi gagal buat delegasi')
    expect(users.size).toBe(0)
    expect(audits.length).toBe(0)
  })

  it('audit DELEGASI_AKUN_DIBUAT tanpa password di metadata', async () => {
    const { repo, audits } = akunRepo()
    const hasil = await buatDelegasiDenganAkun(repo, PANITIA, input)
    expect(audits.length).toBe(1)
    expect(audits[0]!.action).toBe('DELEGASI_AKUN_DIBUAT')
    expect(JSON.stringify(audits[0]!.metadata)).not.toContain(hasil.temporaryPassword)
    expect(audits[0]!.metadata).toMatchObject({ email: 'delegasi@lim.or.id', panitiaSafariDaerahId: 'pan1' })
  })

  it('kata sandi sementara acak >= 8 karakter dan tidak plaintext di hasil delegasi', async () => {
    const { repo } = akunRepo()
    const a = await buatDelegasiDenganAkun(repo, PANITIA, input)
    const b = await buatDelegasiDenganAkun(repo, PANITIA, { ...input, email: 'lain@lim.or.id' })
    expect(a.temporaryPassword.length).toBeGreaterThanOrEqual(8)
    expect(a.temporaryPassword).not.toBe(b.temporaryPassword)
    expect(JSON.stringify(a.delegasi)).not.toContain(a.temporaryPassword)
  })

  it('ApiError dari repo (CONFLICT) diteruskan', async () => {
    const { repo, users } = akunRepo()
    users.set('delegasi@lim.or.id', { id: 'x', email: 'delegasi@lim.or.id', role: 'DELEGASI_SAFARI_DAERAH' })
    const repoApiError: DelegasiRepository = {
      ...repo,
      createDelegasiDenganAkun: async () => { throw new ApiError('CONFLICT', 'Email sudah terdaftar', 409) },
    }
    await expect(buatDelegasiDenganAkun(repoApiError, PANITIA, input))
      .rejects.toMatchObject({ code: 'CONFLICT', message: 'Email sudah terdaftar' })
  })
})
