// modules/safari/infrastructure/prisma-delegasi.repository.ts
import { prisma } from '@/lib/prisma'
import type { DelegasiRepository, CreateDelegasiData, CreateJurnalData } from '@/modules/safari/domain/delegasi-safari.repository'

export class PrismaDelegasiRepository implements DelegasiRepository {
  async createDelegasi(data: CreateDelegasiData) {
    return prisma.delegasiSafari.create({ 
      data: { 
        titikMukimId: data.titikMukimId,
        titikDakwahId: data.titikDakwahId,
        userId: data.userId,
        namaLengkap: data.namaLengkap,
        noHp: data.noHp,
        asalPondok: data.asalPondok,
        status: 'AKTIF',
        kategoriDelegasi: data.kategoriDelegasi || 'NORMAL',
        sertifikasiAlQuran: data.sertifikasiAlQuran || false,
      } 
    })
  }
  async findDelegasiById(id: string) {
    return prisma.delegasiSafari.findUnique({ where: { id } })
  }
  async findDelegasiByUser(userId: string) {
    return prisma.delegasiSafari.findFirst({ where: { userId, status: 'AKTIF' } })
  }
  async createJurnal(data: CreateJurnalData) {
    return prisma.jurnalHarianSafari.create({ data })
  }
}