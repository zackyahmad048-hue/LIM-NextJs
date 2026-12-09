// modules/safari/application/mediator.ts
import type { MediatorRepository, CreateMediatorData, CreateDelegasiMediatorData } from '@/modules/safari/domain/mediator.repository'
import type { CreateMediatorInput, CreateDelegasiMediatorInput } from '@/modules/safari/domain/mediator.schema'

export class MediatorError extends Error {
  constructor(message: string) { super(message); this.name = 'MediatorError' }
}

export async function createMediator(repo: MediatorRepository, input: CreateMediatorInput) {
  const data: CreateMediatorData = { ...input }
  return repo.create(data)
}

export async function createDelegasiMediator(repo: MediatorRepository, input: CreateDelegasiMediatorInput) {
  const data: CreateDelegasiMediatorData = { ...input }
  return repo.createDelegasiMediator(data)
}