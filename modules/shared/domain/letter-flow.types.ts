// modules/shared/domain/letter-flow.types.ts
// 7-day letter flow counts by status for dashboard right column

export interface LetterFlowDay {
  /** ISO date string (YYYY-MM-DD) */
  date: string
  /** Count of letters in DIKETIK status created on this day */
  diketik: number
  /** Count of letters in REVIEW status created on this day */
  review: number
  /** Count of letters in APPROVED status created on this day */
  approved: number
  /** Count of letters in SENT status created on this day */
  terkirim: number
}

export interface LetterFlowResult {
  /** Array of 7 days, most recent first */
  days: LetterFlowDay[]
  /** Total counts across all 7 days */
  totals: {
    diketik: number
    review: number
    approved: number
    terkirim: number
  }
}

export const LETTER_FLOW_STATUS = ['DIKETIK', 'REVIEW', 'APPROVED', 'SENT'] as const
export type LetterFlowStatus = (typeof LETTER_FLOW_STATUS)[number]