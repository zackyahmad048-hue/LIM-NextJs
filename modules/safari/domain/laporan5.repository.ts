// modules/safari/domain/laporan5.repository.ts

export interface Laporan5Record {
  id: string
  unitId: string | null
  nomor: number
  judul: string
  isi: string
  tanggal: Date
  status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'
  createdById: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateLaporan5Data {
  unitId?: string
  nomor: number  // 1-5
  judul: string
  isi: string
  tanggal: Date
  status?: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'
  createdById: string
}

export interface Laporan5Repository {
  create(data: CreateLaporan5Data): Promise<Laporan5Record>
  findMany(filter?: { unitId?: string; status?: string }): Promise<Laporan5Record[]>
  findById(id: string): Promise<Laporan5Record | null>
  findByUnitAndNomor(unitId: string, nomor: number): Promise<Laporan5Record | null>
  updateStatus(id: string, status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'): Promise<Laporan5Record>
}
