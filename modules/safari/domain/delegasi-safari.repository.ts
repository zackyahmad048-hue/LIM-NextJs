// modules/safari/domain/delegasi-safari.repository.ts
import type { DelegasiSafari, JurnalHarianSafari } from '@/generated/client'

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
  createDelegasi(data: CreateDelegasiData): Promise<DelegasiSafari>
  findDelegasiById(id: string): Promise<DelegasiSafari | null>
  findDelegasiByUser(userId: string): Promise<DelegasiSafari | null>
  createJurnal(data: CreateJurnalData): Promise<JurnalHarianSafari>
}