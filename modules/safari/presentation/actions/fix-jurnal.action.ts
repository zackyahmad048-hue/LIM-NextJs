// modules/safari/presentation/actions/fix-jurnal.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { isPanitiaManager, isOwnerOrSekretariat } from '@/modules/authorization/domain/permissions'
import { perbaikiJurnalSchema } from '@/modules/safari/domain/jurnal-safari.schema'
import { perbaikiJurnal } from '@/modules/safari/application/jurnal-safari'
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import type { ActionResult } from '@/types/api'
import type { JurnalHarianSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'
import type { LIMSession } from '@/types/auth'
import { ApiError } from '@/lib/api/errors'
import { z } from 'zod'

const repo = new PrismaJurnalSafariRepository()

const schema = z.object({ id: z.string().min(1) }).and(perbaikiJurnalSchema)

const BOOLEAN_FIELDS = ['kultumDilaksanakan','muasyarohDilaksanakan','imamSubuh','imamDzuhur','imamAshar','imamMaghrib','imamIsya','imamTarawihDilaksanakan','mengajarTpqDilaksanakan','ngajiKupingDilaksanakan','kuliahSubuhDilaksanakan','ziarahMakamDilaksanakan','baktiSosialDilaksanakan','adaKendala']
const INT_FIELDS = ['kultumJumlahJamaah','jumlahSantriTpq','kulsubJumlahJamaah']

export async function fixJurnalAction(formData: FormData): Promise<ActionResult<JurnalHarianSafariRecord>> {
  const raw = Object.fromEntries(formData)
  const parsed = schema.safeParse({
    ...raw,
    ...Object.fromEntries(BOOLEAN_FIELDS.map((f) => [f, raw[f] === 'on' || raw[f] === 'true'])),
    ...Object.fromEntries(INT_FIELDS.map((f) => [f, raw[f] ? Number(raw[f]) : undefined])),
  })
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'safari', 'update')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk modul safari.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    try {
      const h = await headers()
      const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined
      const { id, ...fields } = parsed.data
      const result = await perbaikiJurnal(repo, {
        userId: session.user.id,
        role: session.user.role,
        isPanitiaManager: isPanitiaManager(session.user.role),
        canDeleteSent: isOwnerOrSekretariat(session.user.role),
        ipAddress,
      }, id, fields)
      revalidatePath('/dashboard/safari/jurnal', 'page')
      return { success: true, data: result }
    } catch (error) {
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      console.error('[fixJurnalAction]', error)
      return { success: false, error: 'Gagal memperbaiki jurnal', code: 'INTERNAL_ERROR' }
    }
  })
}
