// modules/safari/domain/delegasi-safari.repository.ts

export interface DelegasiSafariRecord {
  id: string
  titikMukimId: string
  titikDakwahId: string
  userId: string
  unitId: string | null
  namaLengkap: string
  noHp: string
  asalPondok: string | null
  status: 'AKTIF' | 'GUGUR' | 'SELESAI' | 'IZIN'
  alasanGugur: string | null
  kategoriDelegasi: 'WAJIB' | 'NORMAL' | 'QODLO'
  sertifikasiAlQuran: boolean
  createdAt: Date
  updatedAt: Date
}

export interface JurnalHarianSafariRecord {
  id: string
  delegasiId: string
  tanggal: Date
  kegiatan: string
  jenisKegiatan: 'KULTUM' | 'MUASAROH' | 'IMAM_TARAWIH' | 'TPQ_MADIN' | 'NGAJI_KUPING' | 'KUPPUR_HAI' | 'ZIARAH' | 'BAKTIF_SOSIAL' | 'KEGIATAN_LAINNYA'
  lokasi: 'TITIK_MUKIM' | 'TITIK_DAKWAH'
  jumlahJamaah: number | null
  catatan: string | null
  dikirimKePusat: boolean
  tanggalDikirim: Date | null
  dikirimOlehId: string | null
  createdAt: Date
  updatedAt: Date
}

export interface CreateDelegasiData {
  titikMukimId: string
  titikDakwahId: string
  userId: string
  namaLengkap: string
  noHp: string
  asalPondok?: string
  kategoriDelegasi?: 'WAJIB' | 'NORMAL' | 'QODLO'
  sertifikasiAlQuran?: boolean
}

export interface CreateJurnalData {
  delegasiId: string
  tanggal: Date
  kegiatan: string
  jenisKegiatan: 'KULTUM' | 'MUASAROH' | 'IMAM_TARAWIH' | 'TPQ_MADIN' | 'NGAJI_KUPING' | 'KUPPUR_HAI' | 'ZIARAH' | 'BAKTIF_SOSIAL' | 'KEGIATAN_LAINNYA'
  lokasi: 'TITIK_MUKIM' | 'TITIK_DAKWAH'
  jumlahJamaah?: number
  catatan?: string
}

export interface DelegasiRepository {
  createDelegasi(data: CreateDelegasiData): Promise<DelegasiSafariRecord>
  findDelegasiById(id: string): Promise<DelegasiSafariRecord | null>
  findDelegasiByUser(userId: string): Promise<DelegasiSafariRecord | null>
  createJurnal(data: CreateJurnalData): Promise<JurnalHarianSafariRecord>
}
