// modules/wajib-khidmah/infrastructure/wajib-khidmah.service.test.ts
import { describe, it, expect, beforeEach, vi } from 'vitest'
import type { Role, StatusHonor, Penugasan, LaporanMingguan, AbsensiHarian } from '@/generated/client'

vi.mock('@/lib/prisma', () => {
  const tx = {
    penugasan: { findUnique: vi.fn(), findFirst: vi.fn(), update: vi.fn(), create: vi.fn() },
    lembaga: { findUnique: vi.fn(), update: vi.fn(), create: vi.fn() },
    laporanMingguan: { findFirst: vi.fn(), create: vi.fn() },
    absensiHarian: { findFirst: vi.fn(), update: vi.fn(), create: vi.fn() },
    user: { findUnique: vi.fn(), update: vi.fn(), delete: vi.fn() },
    auditLog: { create: vi.fn() },
    riwayatPermohonan: { findUnique: vi.fn(), create: vi.fn(), update: vi.fn() },
    permohonanGuruBantu: { findUnique: vi.fn() },
    tahunAjaran: { findFirst: vi.fn(), findMany: vi.fn() },
    $transaction: vi.fn(async (cb: (t: typeof tx) => Promise<unknown>) => cb(tx)),
  }
  return {
    prisma: {
      penugasan: { findUnique: vi.fn(), findFirst: vi.fn(), update: vi.fn(), create: vi.fn() },
      lembaga: { findUnique: vi.fn(), update: vi.fn(), create: vi.fn() },
      laporanMingguan: { findFirst: vi.fn(), create: vi.fn() },
      absensiHarian: { findFirst: vi.fn(), update: vi.fn(), create: vi.fn() },
      user: { findUnique: vi.fn(), update: vi.fn(), delete: vi.fn() },
      auditLog: { create: vi.fn() },
      riwayatPermohonan: { findUnique: vi.fn(), create: vi.fn(), update: vi.fn() },
      permohonanGuruBantu: { findUnique: vi.fn() },
      tahunAjaran: { findFirst: vi.fn(), findMany: vi.fn() },
      $transaction: vi.fn(async (cb: (t: typeof tx) => Promise<unknown>) => cb(tx)),
    },
  }
})

import { prisma } from '@/lib/prisma'
import { submitLaporanRecord, submitAbsensiRecord } from './wajib-khidmah.service'
import { ApiError } from '@/lib/api/errors'

const guruActor = {
  userId: 'guru-1',
  role: 'GURU_BANTU' as Role,
  accountType: 'PERSONAL' as const,
  ipAddress: '127.0.0.1',
}

const ownerActor = {
  userId: 'owner-1',
  role: 'OWNER' as Role,
  accountType: 'PERSONAL' as const,
  ipAddress: '127.0.0.1',
}

const penugasanAktif = {
  id: 'penugasan-1',
  guruBantuId: 'guru-profile-1',
  lembagaId: 'lembaga-1',
  dosenPenanggungId: 'owner-1',
  status: 'DIAKTIFKAN' as const,
  lembaga: { id: 'lembaga-1', status: 'MITRA_AKTIF' as const, userId: 'lembaga-1' },
  guruBantu: { id: 'guru-profile-1', userId: 'guru-1' },
}

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(prisma.penugasan.findUnique).mockResolvedValue(penugasanAktif as unknown as Penugasan)
})

describe('submitLaporanRecord', () => {
  const input = {
    penugasanId: 'penugasan-1',
    periodeMinggu: 1,
    periodeTahun: 2026,
    jumlahHariHadir: 6,
    jumlahJamaahDilakukan: 20,
    aktivitasMingguan: 'Mengajar kitab',
    statusHonor: 'SUDAH_SESUAI' as StatusHonor,
    namaPengisi: 'Guru',
    jabatanPengisi: 'Guru Bantu',
  }

  it('berhasil membuat laporan untuk GURU_BANTU', async () => {
    vi.mocked(prisma.laporanMingguan.findFirst).mockResolvedValue(null)
    vi.mocked(prisma.laporanMingguan.create).mockResolvedValue({
      id: 'laporan-1',
      ...input,
    } as unknown as LaporanMingguan)

    const result = await submitLaporanRecord(input, guruActor)

    expect(result.id).toBe('laporan-1')
    expect(vi.mocked(prisma.auditLog.create).mock.calls[0]?.[0].data.action).toBe('LAPORAN_MINGGUAN_SUBMITTED')
  })

  it('tolak laporan duplikat', async () => {
    vi.mocked(prisma.laporanMingguan.findFirst).mockResolvedValue({ id: 'existing' } as unknown as LaporanMingguan)

    await expect(submitLaporanRecord(input, guruActor)).rejects.toBeInstanceOf(ApiError)
  })

  it('tolak role yang tidak diizinkan (OWNER)', async () => {
    await expect(submitLaporanRecord(input, ownerActor)).rejects.toBeInstanceOf(ApiError)
  })

  it('tolak lembaga bukan MITRA_AKTIF', async () => {
    vi.mocked(prisma.penugasan.findUnique).mockResolvedValue({
      ...penugasanAktif,
      lembaga: { ...penugasanAktif.lembaga, status: 'CALON' as const },
    } as unknown as Penugasan)

    await expect(submitLaporanRecord(input, guruActor)).rejects.toBeInstanceOf(ApiError)
  })

  it('tolak GURU_BANTU yang bukan pemilik penugasan', async () => {
    vi.mocked(prisma.penugasan.findUnique).mockResolvedValue({
      ...penugasanAktif,
      guruBantu: { id: 'guru-profile-1', userId: 'lainnya' },
    } as unknown as Penugasan)

    await expect(submitLaporanRecord(input, guruActor)).rejects.toBeInstanceOf(ApiError)
  })
})

describe('submitAbsensiRecord', () => {
  const tanggal = new Date('2026-01-10T00:00:00Z')
  const input = {
    penugasanId: 'penugasan-1',
    tanggal,
    status: 'HADIR' as const,
    jumlahJamaah: 20,
    keterangan: 'Hadir penuh',
  }

  it('berhasil membuat absensi harian', async () => {
    vi.mocked(prisma.absensiHarian.findFirst).mockResolvedValue(null)
    vi.mocked(prisma.absensiHarian.create).mockResolvedValue({
      id: 'absensi-1',
      ...input,
    } as unknown as AbsensiHarian)

    const result = await submitAbsensiRecord(input, guruActor)

    expect(result.id).toBe('absensi-1')
    expect(vi.mocked(prisma.auditLog.create).mock.calls[0]?.[0].data.action).toBe('ABSENSI_HARIAN_SUBMITTED')
  })

  it('update absensi yang sudah ada pada hari yang sama', async () => {
    vi.mocked(prisma.absensiHarian.findFirst).mockResolvedValue({ id: 'absensi-existing' } as unknown as AbsensiHarian)
    vi.mocked(prisma.absensiHarian.update).mockResolvedValue({ id: 'absensi-existing' } as unknown as AbsensiHarian)

    const result = await submitAbsensiRecord(input, guruActor)

    expect(result.id).toBe('absensi-existing')
    expect(vi.mocked(prisma.absensiHarian.update)).toHaveBeenCalled()
    expect(vi.mocked(prisma.absensiHarian.create)).not.toHaveBeenCalled()
  })

  it('tolak role yang tidak diizinkan (OWNER)', async () => {
    await expect(submitAbsensiRecord(input, ownerActor)).rejects.toBeInstanceOf(ApiError)
  })
})
