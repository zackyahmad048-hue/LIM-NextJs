// modules/letter/presentation/queries/get-letter-by-id.query.ts
import { getLetterByIdApp } from '@/modules/letter/application/letter-operations'
import { type LetterActor } from '@/modules/letter/presentation/queries/letter-scope'

export async function getLetterById(id: string, actor: LetterActor) {
  return getLetterByIdApp(id, { id: actor.id, role: actor.role, accountType: actor.accountType })
}
