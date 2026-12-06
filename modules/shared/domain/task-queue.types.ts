// modules/shared/domain/task-queue.types.ts

// Task queue row: a piece of work that requires action from the actor's organization
export type TaskModule = 'letters' | 'wajib-khidmah' | 'dakwah-digital' | 'safari'

export interface TaskRow {
  /** Unique identifier within the row (e.g., letterId, evaluasiId, kontenId, approvalId) */
  id: string
  /** Source module */
  module: TaskModule
  /** Human-readable summary shown in the panel */
  summary: string
  /** Current status label */
  status: string
  /** Link to the existing detail page */
  link: string
}

export interface TaskQueueData {
  /** Rows needing action, sorted by creation date descending */
  rows: TaskRow[]
}