// prisma/seed.ts
import { Role, AccountType } from '@/generated/client'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { runWithTenantContext } from '@/lib/tenant-context'
import { seedKepengurusan } from './seed-kepengurusan'

async function main() {
  return runWithTenantContext({ scope: 'PUSAT', unitId: null, userId: null }, async () => {
  console.log('🌱 Starting seed...')

  // Helper function untuk membuat user dengan Better Auth
  async function seedUser(
    email: string,
    name: string,
    role: Role,
    accountType: AccountType,
    password: string
  ) {
    try {
      await auth.api.signUpEmail({ body: { email, name, password } })
      await prisma.user.update({
        where: { email },
        data: { role, accountType, emailVerified: true },
      })
      console.log(`✅ Created User: ${email} (${role})`)
    } catch (error: unknown) {
      // Type guard: Pastikan error adalah objek Error sebelum akses .message
      if (error instanceof Error && error.message.includes('already exists')) {
        console.log(`⏭️  User already exists: ${email}`)
      } else {
        throw error
      }
    }
  }

  // 1. Buat User Owner & Admin
  await seedUser('owner@lim.or.id', 'Super Admin LIM', 'OWNER', 'PERSONAL', 'owner123')
  await seedUser('admin@lim.or.id', 'Admin Sekretariat', 'ADMIN_SEKRETARIAT', 'PERSONAL', 'admin123')

  // 2. Ambil atau Buat Periode Khidmat
  let periode = await prisma.periodeKhidmat.findFirst({
    where: { namaPeriode: 'Khidmat 2024-2029' }
  })

  if (!periode) {
    periode = await prisma.periodeKhidmat.create({
      data: {
        namaPeriode: 'Khidmat 2024-2029',
        tahunMulai: 2024,
        tahunSelesai: 2029,
        isActive: true,
      }
    })
    console.log(`✅ Created Periode Khidmat with ID: ${periode.id}`)
  } else {
    console.log(`⏭️  Periode Khidmat already exists. ID: ${periode.id}`)
  }

  // 3. Pastikan Unit Organisasi (PP) ada
  await prisma.unitOrganisasi.upsert({
    where: { levelCode: 'PP' },
    update: { tingkat: 'PP' },
    create: {
      namaUnit: 'Pengurus Pusat LIM',
      levelCode: 'PP',
      tingkat: 'PP',
      wilayah: 'Pusat',
    },
  })
  console.log('✅ Created Unit Organisasi: PP')

  // 4. Pastikan LetterPeriod ada (Relasi yang benar untuk LetterNumberCounter)
  let letterPeriod = await prisma.letterPeriod.findFirst({
    where: { periodId: periode.id }
  })

  if (!letterPeriod) {
    letterPeriod = await prisma.letterPeriod.create({
      data: {
        periodId: periode.id,
        namaPeriode: periode.namaPeriode,
        tahunMulai: periode.tahunMulai,
        tahunSelesai: periode.tahunSelesai,
        isActive: periode.isActive,
      }
    })
    console.log(`✅ Created LetterPeriod with ID: ${letterPeriod.id}`)
  } else {
    console.log(`⏭️  LetterPeriod already exists: ${letterPeriod.id}`)
  }

  // 5. 🔑 PASTIKAN LETTER NUMBER COUNTER ADA (idempoten — JANGAN hapus counter,
  //    nomor surat yang sudah terbit bergantung pada currentSeq).
  try {
    const counter = await prisma.letterNumberCounter.upsert({
      where: {
        periodId_levelCode_categoryCode: {
          periodId: letterPeriod.id,
          levelCode: 'PP',
          categoryCode: 'H',
        },
      },
      update: {},
      create: {
        period: {
          connect: { id: letterPeriod.id }
        },
        levelCode: 'PP',
        categoryCode: 'H',
        currentSeq: 0,
      },
    })
    console.log(`✅ Letter Number Counter siap: ${counter.id} (seq ${counter.currentSeq})`)
  } catch (error: unknown) {
    console.error('\n❌ Gagal menyiapkan Letter Number Counter.')
    
    // Ekstrak pesan error dengan aman tanpa menggunakan 'any'
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error('Detail Error:', errorMessage)
    
    throw error
  }

  const { unitCount, bidangCount } = await seedKepengurusan()
  console.log(`✅ Seed kepengurusan (ADR-018 PR-2): ${unitCount} unit + ${bidangCount} bidang`)

  console.log('\n🎉 Seed completed successfully!')
  console.log('\n📋 Test Credentials:')
  console.log('   Owner: owner@lim.or.id / owner123')
  console.log('   Admin: admin@lim.or.id / admin123')
  })
}

main()
  .catch((error: unknown) => {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error('❌ Seed failed:', errorMessage)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })