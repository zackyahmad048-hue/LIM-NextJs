// modules/letter/presentation/queries/list-letters.query.ts
import { letterFilterSchema, type LetterFilter } from '@/modules/letter/domain/letter.schema'
import { type LetterActor } from '@/modules/letter/presentation/queries/letter-scope'
import { listLettersApp } from '@/modules/letter/application/letter-operations'

export async function listLetters(filter: Partial<LetterFilter>, actor: LetterActor) {
  const parsed = letterFilterSchema.parse(filter)
  const result = await listLettersApp({
    filter: parsed,
    actor: { id: actor.id, role: actor.role, accountType: actor.accountType },
  })
  return {
    items: result.items,
    page: parsed.page,
    limit: parsed.limit,
    total: result.total,
    totalPages: Math.ceil(result.total / parsed.limit),
  }
}