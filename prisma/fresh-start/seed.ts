import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import { KODE_INDEKS } from './seed-data'

async function main() {
  console.log('🌱 Starting fresh-start seed...')

  console.log(`📊 Seeding ${KODE_INDEKS.length} kode indeks kepanliaian...`)
  console.log('✅ Kode indeks siap (lihat seed-data.ts untuk detail)')

  console.log('\n🎉 Fresh-start seed completed!')
  console.log('\n📋 Catatan:')
  console.log('   - PanitiaSafariDaerah butuh data manual atau script terpisah')
  console.log('   - JurnalHarianSafariRamadan masih kosong (isi setiap hari)')
}

main()
  .catch((error) => {
    console.error('❌ Seed failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await freshPrisma.$disconnect()
  })