// modules/safari/application/titik-mukim.ts
import type { TitikMukimRepository, CreateTitikMukimData } from '@/modules/safari/domain/titik-mukim.repository'
import type { CreateTitikMukimInput } from '@/modules/safari/domain/titik-mukim.schema'

export async function createTitikMukim(repo: TitikMukimRepository, input: CreateTitikMukimInput) {
  const data: CreateTitikMukimData = { ...input }
  return repo.create(data)
}