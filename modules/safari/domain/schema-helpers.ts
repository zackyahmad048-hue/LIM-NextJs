// modules/safari/domain/schema-helpers.ts
// Helper Zod bersama modul Safari: nilai kosong dari <select> ("" ) diperlakukan
// sebagai "tidak diisi" (undefined), bukan error validasi.
import { z } from 'zod'

/** Enum opsional: string kosong dari form -> undefined. */
export const enumOpsional = <T extends [string, ...string[]]>(...options: T) =>
  z.enum(options).optional().or(z.literal('').transform(() => undefined))

/** ID opsional (cuid): string kosong dari form -> undefined. */
export const cuidOpsional = z.string().cuid({ message: 'Panitia tidak valid' }).optional().or(z.literal('').transform(() => undefined))
