import { getPublicVerification } from '@/modules/letter/application/letter-operations'

export async function getLetterForVerification(slug: string) {
  return getPublicVerification(slug)
}
