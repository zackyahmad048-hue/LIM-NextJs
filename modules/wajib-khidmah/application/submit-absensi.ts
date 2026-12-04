// modules/wajib-khidmah/application/submit-absensi.ts
import type { AbsensiRepository } from '@/modules/wajib-khidmah/domain/absensi.repository'
import { Role, StatusPenugasan, StatusLembaga } from '@/generated/client'
import { prisma } from '@/lib/prisma'
import type { CreateAbsensiInput } from '@/modules/wajib-khidmah/domain/absensi.types'

export class SubmitAbsensiError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'SubmitAbsensiError'
  }
}

export async function submitAbsensi(
  repo: AbsensiRepository,
  input: CreateAbsensiInput,
  session: { user: { id: string; role: Role } },
  ipAddress: string
) {
  if (session.user.role !== Role.GURU_BANTU && session.user.role !== Role.LEMBAGA_EKSTERNAL) {
    throw new SubmitAbsensiError('Forbidden: Hanya Guru Bantu atau Lembaga Eksternal yang dapat mengirim absensi')
  }

  const penugasan = await prisma.penugasan.findUnique({
    where: { id: input.penugasanId },
    include: { lembaga: true, guruBantu: true },
  })

  if (!penugasan) throw new SubmitAbsensiError('Penugasan tidak ditemukan')

  if (penugasan.lembaga.status !== StatusLembaga.MITRA_AKTIF) {
    throw new SubmitAbsensiError('Lembaga tidak memenuhi syarat')
  }

  if (session.user.role === Role.GURU_BANTU && penugasan.guruBantu.userId !== session.user.id) {
    throw new SubmitAbsensiError('Forbidden: Anda tidak memiliki akses ke penugasan ini')
  }

  if (session.user.role === Role.LEMBAGA_EKSTERNAL && penugasan.lembaga.userId !== session.user.id) {
    throw new SubmitAbsensiError('Forbidden: Anda tidak memiliki akses ke penugasan ini')
  }

  if (penugasan.status !== StatusPenugasan.DIAKTIFKAN) {
    throw new SubmitAbsensiError(`Penugasan tidak aktif (status: ${penugasan.status})`)
  }

  const tanggal = new Date(input.tanggal)

  const absensi = await repo.findOrCreate(
    input.penugasanId,
    session.user.id,
    tanggal,
    {
      status: input.status,
      jumlahJamaah: input.jumlahJamaah,
      keterangan: input.keterangan,
    }
  )

  await prisma.auditLog.create({
    data: {
      userId: session.user.id,
      action: 'ABSENSI_HARIAN_SUBMITTED',
      entity: 'AbsensiHarian',
      entityId: absensi.id,
      metadata: {
        penugasanId: input.penugasanId,
        tanggal: tanggal.toISOString().slice(0, 10),
        status: input.status,
      },
      ipAddress,
    },
  })

  return absensi
}