// Fixture Fase 0 audit UI — HANYA untuk branch Neon throwaway `e2e-phase0-ui-audit`.
// Membuat akun uji per role + 1 artikel terbit + menemukan slug verifikasi surat.
// Jalankan: source /tmp/opencode/audit.env && bunx tsx scripts/phase0-fixtures.ts
import { prisma } from '../lib/prisma'
import { runWithTenantContext } from '../lib/tenant-context'
import { createUserWithCredential, findUserByEmail } from '../modules/authentication/infrastructure/user.repository'
import type { Role } from '../generated/client'

const PASSWORD = process.env.PHASE0_PASSWORD ?? 'Phase0!2026'

const ROLES: { role: Role; slug: string; unitTingkat?: 'PW' | 'PC'; unitCode?: string }[] = [
  { role: 'OWNER', slug: 'owner' },
  { role: 'ADMIN_SEKRETARIAT', slug: 'admin' },
  { role: 'TIM_WAJIB_KHIDMAH', slug: 'tim-wk' },
  { role: 'CONTENT_MANAGER', slug: 'cms' },
  { role: 'ADMIN_BIDANG_SAFARI', slug: 'bidang-safari' },
  { role: 'ADMIN_BIDANG_PESANTREN_RAMADAN', slug: 'bidang-pesantren' },
  { role: 'PW', slug: 'pw', unitTingkat: 'PW' },
  { role: 'PC', slug: 'pc', unitTingkat: 'PC' },
  // Tidak ada tingkat PAC di enum; PAC memakai unit sendiri ber-tingkat PC.
  { role: 'PAC', slug: 'pac', unitTingkat: 'PC', unitCode: 'PAC-PHASE0' },
  { role: 'PANITIA_SAFARI_DAERAH', slug: 'panitia-safari' },
  { role: 'DELEGASI_SAFARI_DAERAH', slug: 'delegasi-safari' },
  { role: 'PENGAJAR_PESANTREN_RAMADAN', slug: 'pengajar' },
  { role: 'GURU_BANTU', slug: 'guru-bantu' },
  { role: 'LEMBAGA_EKSTERNAL', slug: 'lembaga' },
  { role: 'PONDOK_INTERNAL', slug: 'pondok' },
]

async function pastikanUnit(levelCode: string, tingkat: 'PW' | 'PC') {
  const existing = await prisma.unitOrganisasi.findUnique({ where: { levelCode }, select: { id: true } })
  if (existing) return existing.id
  const created = await prisma.unitOrganisasi.create({
    data: { levelCode, namaUnit: `Unit Fase0 ${levelCode}`, tingkat, wilayah: 'Uji' },
    select: { id: true },
  })
  return created.id
}

async function main() {
  const host = new URL(process.env.DATABASE_URL ?? '').hostname
  const allow = process.env.PHASE0_ALLOW_HOST
  const knownThrowaway = host.includes('ep-red-lab') || host.includes('ep-plain-hill-azhymqdl') || host.includes('phase0') || host.includes('audit')
  if (!knownThrowaway && allow !== host) {
    throw new Error(`Refusing to run fixtures against non-phase0 host: ${host}`)
  }
  const creds: Record<string, { email: string; password: string; role: string }> = {}

  await runWithTenantContext({ scope: 'PUSAT', unitId: null, userId: null }, async () => {
    for (const { role, slug, unitTingkat, unitCode } of ROLES) {
      const email = `phase0-${slug}@lim.or.id`
      let userId = (await findUserByEmail(email))?.id
      if (!userId) {
        const unitId = unitTingkat ? await pastikanUnit(unitCode ?? `${unitTingkat}-PHASE0`, unitTingkat) : undefined
        const user = await createUserWithCredential({
          name: `Fase0 ${role}`,
          email,
          password: PASSWORD,
          role,
          accountType: 'PERSONAL',
          unitId,
          mustChangePassword: false,
        })
        userId = user.id
        console.log(`created ${email} (${role})`)
      } else {
        console.log(`exists  ${email} (${role})`)
      }
      creds[role] = { email, password: PASSWORD, role }
    }

    // 1 artikel terbit untuk /artikel/[slug]
    const ownerEmail = creds['OWNER']!.email
    const owner = await prisma.user.findUnique({ where: { email: ownerEmail }, select: { id: true } })
    if (owner) {
      const slugArtikel = 'phase0-uji-artikel'
      const kategori =
        (await prisma.articleCategory.findUnique({ where: { slug: 'phase0-uji' }, select: { id: true } })) ??
        (await prisma.articleCategory.create({
          data: { nama: 'Fase0 Uji', slug: 'phase0-uji', urutan: 999 },
          select: { id: true },
        }))
      const ada = await prisma.article.findUnique({ where: { slug: slugArtikel }, select: { id: true } })
      if (!ada) {
        await prisma.article.create({
          data: {
            title: 'Artikel Uji Fase 0',
            slug: slugArtikel,
            excerpt: 'Konten uji untuk audit UI/motion Fase 0.',
            content:
              '<p>Paragraf uji dengan teks yang cukup panjang untuk menguji lebar baca dan ritme tipografi halaman artikel publik.</p><p>Paragraf kedua untuk mengecek section reveal dan stagger kartu terkait.</p>',
            status: 'PUBLISHED',
            publishedAt: new Date(),
            authorId: owner.id,
            categoryId: kategori.id,
          },
        })
        console.log(`created article /artikel/${slugArtikel}`)
      }
    }

    // Slug verifikasi surat (bila ada) untuk /verifikasi/[kode]
    const surat = await prisma.letter.findFirst({
      where: { verificationSlug: { not: null }, deletedAt: null },
      select: { verificationSlug: true },
    })
    console.log('verificationSlug:', surat?.verificationSlug ?? '(tidak ada)')
  })

  const fs = await import('node:fs')
  fs.writeFileSync('/tmp/opencode/phase0-creds.json', JSON.stringify(creds, null, 2))
  console.log('creds written to /tmp/opencode/phase0-creds.json')
  await prisma.$disconnect()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})