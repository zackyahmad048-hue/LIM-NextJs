// modules/safari/application/basecamp.ts
import type { BasecampRepository, CreateBasecampData, CreateDelegasiBasecampData } from '@/modules/safari/domain/basecamp.repository'
import type { CreateBasecampInput, CreateDelegasiBasecampInput } from '@/modules/safari/domain/basecamp.schema'

export class BasecampError extends Error {
  constructor(message: string) { super(message); this.name = 'BasecampError' }
}

export async function createBasecamp(repo: BasecampRepository, input: CreateBasecampInput) {
  const data: CreateBasecampData = { ...input }
  return repo.create(data)
}

export async function createDelegasiBasecamp(repo: BasecampRepository, input: CreateDelegasiBasecampInput) {
  const data: CreateDelegasiBasecampData = { ...input }
  return repo.createDelegasiBasecamp(data)
}