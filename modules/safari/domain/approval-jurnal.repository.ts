// modules/safari/domain/approval-jurnal.repository.ts

export interface ApprovalJurnalRecord {
  id: string
  delegasiId: string
  approverRole: string
  approverName: string
  approverJabatan: string | null
  isApproved: boolean
  tanggalApproval: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface CreateApprovalData {
  delegasiId: string
  approverRole: string
  approverName: string
  approverJabatan?: string
  isApproved: boolean
}

export interface ApprovalJurnalRepository {
  create(data: CreateApprovalData): Promise<ApprovalJurnalRecord>
  findByDelegasi(delegasiId: string): Promise<ApprovalJurnalRecord[]>
}
