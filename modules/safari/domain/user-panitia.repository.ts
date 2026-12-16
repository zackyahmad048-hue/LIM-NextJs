// modules/safari/domain/user-panitia.repository.ts
// ADR-019 PR-6c-2: interface repository UserPanitia (tanpa Prisma).
export interface UserPanitiaRecord {
  id: string
  userId: string
  panitiaSafariDaerahId: string
  createdAt: Date
  updatedAt: Date
}

export interface UserPanitiaAuditDraft {
  userId: string
  action: string
  metadata?: Record<string, unknown>
  ipAddress?: string
}

export interface UserPanitiaTargetUser {
  id: string
  role: string
  deletedAt: Date | null
}

export interface UserPanitiaTargetPanitia {
  id: string
  deletedAt: Date | null
}

export interface UserPanitiaRepository {
  findUserById(id: string): Promise<UserPanitiaTargetUser | null>
  findPanitiaById(id: string): Promise<UserPanitiaTargetPanitia | null>
  findLinkByUserId(userId: string): Promise<UserPanitiaRecord | null>
  listLinks(): Promise<UserPanitiaRecord[]>
  link(
    data: { userId: string; panitiaSafariDaerahId: string },
    audit: UserPanitiaAuditDraft,
  ): Promise<UserPanitiaRecord>
  unlink(userId: string, audit: UserPanitiaAuditDraft): Promise<void>
  recordAudit(audit: UserPanitiaAuditDraft & { entityId: string }): Promise<void>
}
