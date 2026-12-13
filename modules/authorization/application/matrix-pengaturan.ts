import { prisma } from '@/lib/prisma'
import type { PermissionAction, Scope } from '../domain/permissions'
import type { SimpanFlowInput, SimpanMatrixInput } from '../domain/pengaturan.schema'

export type MatrixEfektif = {
  aksi: PermissionAction[]
  cakupan: Scope
  aktif: boolean
}

export type FlowEfektif = { diatur: true; aktif: boolean; aksi: PermissionAction[] } | { diatur: false }

const AKSI_SEMUA: PermissionAction[] = ['read', 'create', 'update', 'delete', 'review', 'approve', 'send']
const CAKUPAN_SEMUA: Scope[] = ['global', 'pw', 'pc', 'lembaga', 'self']

function sebagaiAksi(value: unknown): PermissionAction[] {
  return Array.isArray(value) ? value.filter((v): v is PermissionAction => typeof v === 'string' && (AKSI_SEMUA as string[]).includes(v)) : []
}

function sebagaiCakupan(value: string): Scope {
  return (CAKUPAN_SEMUA as string[]).includes(value) ? (value as Scope) : 'global'
}

// Override matrix aktif untuk satu role. Baris nonaktif tetap dimuat sebagai
// penanda cabut total (guard membaca aksi kosong darinya). Gagal baca apa pun
// (mis. tabel belum ada sebelum migrasi) berarti fallback penuh ke matrix.ts.
export async function muatMatrixEfektif(role: string): Promise<Map<string, MatrixEfektif>> {
  try {
    const rows = await prisma.matrixPengaturan.findMany({
      where: { role },
      select: { modul: true, aksi: true, cakupan: true, aktif: true },
    })
    return new Map(rows.map((row) => [row.modul, { aksi: sebagaiAksi(row.aksi), cakupan: sebagaiCakupan(row.cakupan), aktif: row.aktif }]))
  } catch {
    return new Map()
  }
}

// Setelan flow untuk satu tahap tertentu. Tanpa baris berarti tahap ini tidak
// diatur dan matrix biasa yang berlaku.
export async function muatFlow(modul: string, tahap: string, role: string): Promise<FlowEfektif> {
  try {
    const row = await prisma.flowPengaturan.findUnique({
      where: { modul_tahap_role: { modul, tahap, role } },
      select: { aktif: true, aksi: true },
    })
    return row ? { diatur: true, aktif: row.aktif, aksi: sebagaiAksi(row.aksi) } : { diatur: false }
  } catch {
    return { diatur: false }
  }
}

export async function muatSemuaPengaturan() {
  try {
    const [matrix, flow] = await Promise.all([
      prisma.matrixPengaturan.findMany({ orderBy: [{ modul: 'asc' }, { role: 'asc' }] }),
      prisma.flowPengaturan.findMany({ orderBy: [{ modul: 'asc' }, { tahap: 'asc' }, { role: 'asc' }] }),
    ])
    return { matrix, flow }
  } catch {
    return { matrix: [], flow: [] }
  }
}

export async function simpanMatrixPengaturan(input: SimpanMatrixInput, diubahOlehId: string) {
  return prisma.matrixPengaturan.upsert({
    where: { modul_role: { modul: input.modul, role: input.role } },
    create: { modul: input.modul, role: input.role, aksi: [...input.aksi], cakupan: input.cakupan, aktif: input.aktif, diubahOlehId },
    update: { aksi: [...input.aksi], cakupan: input.cakupan, aktif: input.aktif, diubahOlehId },
  })
}

export async function hapusMatrixPengaturan(modul: string, role?: string) {
  return prisma.matrixPengaturan.deleteMany({ where: role ? { modul, role } : { modul } })
}

export async function simpanFlowPengaturan(input: SimpanFlowInput, diubahOlehId: string) {
  return prisma.flowPengaturan.upsert({
    where: { modul_tahap_role: { modul: input.modul, tahap: input.tahap, role: input.role } },
    create: { modul: input.modul, tahap: input.tahap, role: input.role, aksi: [...input.aksi], aktif: input.aktif, diubahOlehId },
    update: { aksi: [...input.aksi], aktif: input.aktif, diubahOlehId },
  })
}

export async function hapusFlowPengaturan(modul: string, tahap: string, role?: string) {
  return prisma.flowPengaturan.deleteMany({ where: role ? { modul, tahap, role } : { modul, tahap } })
}
