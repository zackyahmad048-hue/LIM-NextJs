// modules/safari/application/titik-dakwah.ts
import type { TitikDakwahRepository, CreateTitikDakwahData } from '@/modules/safari/domain/titik-dakwah.repository'
import type { CreateTitikDakwahInput } from '@/modules/safari/domain/titik-dakwah.schema'

export async function createTitikDakwah(repo: TitikDakwahRepository, input: CreateTitikDakwahInput) {
  const data: CreateTitikDakwahData = { ...input }
  return repo.create(data)
}