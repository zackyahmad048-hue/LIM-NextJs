'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { FormField } from '@/components/forms/form-field'
import { FormSection, LEGEND_WAJIB } from '@/components/forms/form-section'
import { YaTidakField } from '@/components/forms/ya-tidak-field'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'
import { FieldError } from '@/components/forms/action-form'
import { createJurnalAction } from '@/modules/safari/presentation/actions/create-jurnal.action'
import { fixJurnalAction } from '@/modules/safari/presentation/actions/fix-jurnal.action'
import { JURNAL_SECTIONS, type JurnalFieldDef } from '@/modules/safari/domain/jurnal-safari.fields'
import type { ActionResult } from '@/types/api'
import type { JurnalHarianSafariRecord } from '@/modules/safari/domain/delegasi-safari.repository'

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2 min-h-11 sm:min-h-0'

/** Field ya/tidak jurnal, dari definisi field supaya ikut berubah bila definisi berubah. */
const FIELD_YA_TIDAK = JURNAL_SECTIONS.flatMap((section) => section.fields).filter((field) => field.type === 'checkbox')

type BGrup = { id: string; label: string; fields: JurnalFieldDef[] }

/** Delapan sub-seksi B (setingkat, bukan bersarang) sesuai rancangan PR-5. */
const GRUP_B: BGrup[] = [
  { id: 'imam-5-waktu', label: 'Imam 5 waktu', fields: JURNAL_SECTIONS[1].fields.filter((f) => ['imamSubuh', 'imamDzuhur', 'imamAshar', 'imamMaghrib', 'imamIsya'].includes(f.name)) },
  { id: 'imam-tarawih', label: 'Imam Tarawih', fields: JURNAL_SECTIONS[1].fields.filter((f) => f.name === 'imamTarawihDilaksanakan') },
  { id: 'mengajar-tpq', label: 'Mengajar TPQ', fields: JURNAL_SECTIONS[1].fields.filter((f) => f.name === 'mengajarTpqDilaksanakan' || f.dependsOn === 'mengajarTpqDilaksanakan') },
  { id: 'ngaji-kuping', label: 'Ngaji kuping', fields: JURNAL_SECTIONS[1].fields.filter((f) => f.name === 'ngajiKupingDilaksanakan' || f.dependsOn === 'ngajiKupingDilaksanakan') },
  { id: 'kuliah-subuh', label: 'Kuliah subuh', fields: JURNAL_SECTIONS[1].fields.filter((f) => f.name === 'kuliahSubuhDilaksanakan' || f.dependsOn === 'kuliahSubuhDilaksanakan') },
  { id: 'ziarah-makam', label: 'Ziarah makam', fields: JURNAL_SECTIONS[1].fields.filter((f) => f.name === 'ziarahMakamDilaksanakan' || f.dependsOn === 'ziarahMakamDilaksanakan') },
  { id: 'bakti-sosial', label: 'Bakti sosial', fields: JURNAL_SECTIONS[1].fields.filter((f) => f.name === 'baktiSosialDilaksanakan' || f.dependsOn === 'baktiSosialDilaksanakan') },
  { id: 'kegiatan-positif-lain', label: 'Kegiatan positif lain', fields: JURNAL_SECTIONS[1].fields.filter((f) => f.name === 'kegiatanPositifLain') },
]

const NAMA_KE_GRUP: Record<string, string> = {}
for (const g of GRUP_B) for (const f of g.fields) NAMA_KE_GRUP[f.name] = g.id

export interface DelegasiSelectOption {
  id: string
  label: string
}

interface JurnalFormProps {
  mode: 'create' | 'edit'
  initial?: JurnalHarianSafariRecord
  isDelegasi?: boolean
  manager?: boolean
  delegasiOptions?: DelegasiSelectOption[]
}

function getInitialValue(initial: JurnalHarianSafariRecord | undefined, name: string): string | number | boolean | undefined {
  if (!initial) return undefined
  const v = initial[name as keyof JurnalHarianSafariRecord]
  if (typeof v === 'boolean') return v
  if (typeof v === 'number') return v
  if (typeof v === 'string') return v
  return undefined
}

function getStringVal(initial: JurnalHarianSafariRecord | undefined, name: string): string {
  const v = getInitialValue(initial, name)
  if (typeof v === 'string') return v
  if (typeof v === 'number') return String(v)
  return ''
}

function adaIsi(initial: JurnalHarianSafariRecord | undefined, name: string): boolean {
  const v = getInitialValue(initial, name)
  if (typeof v === 'string') return v.trim() !== ''
  if (typeof v === 'number') return true
  return false
}

export function JurnalForm({ mode, initial, isDelegasi = false, manager = false, delegasiOptions }: JurnalFormProps) {
  const isEdit = mode === 'edit'
  const action = isEdit ? fixJurnalAction : createJurnalAction
  const getVal = (name: string) => getStringVal(initial, name)
  const getChecked = (name: string) => Boolean(getInitialValue(initial, name))

  // Buat baru sengaja kosong: belum ada pertanyaan yang terjawab (D18).
  const [checkedState, setCheckedState] = useState<Record<string, boolean>>(() => {
    if (!isEdit) return {}
    return Object.fromEntries(FIELD_YA_TIDAK.map((f) => [f.name, getChecked(f.name)]))
  })

  // Nilai teks/angka yang dipantau hanya untuk hitung progres + status header.
  const [terisi, setTerisi] = useState<Record<string, boolean>>(() => {
    if (!initial) return {}
    const out: Record<string, boolean> = {}
    for (const section of JURNAL_SECTIONS) {
      for (const f of section.fields) {
        if (f.type !== 'checkbox') out[f.name] = adaIsi(initial, f.name)
      }
    }
    return out
  })

  const [bukaB, setBukaB] = useState<string[]>(() => {
    const desktop = typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 1024px)').matches
    if (desktop) return GRUP_B.map((g) => g.id)
    // Mobile/bawaan: tertutup kecuali yang belum lengkap (mode ubah bisa punya data kosong).
    if (!isEdit) return []
    const awalCek: Record<string, boolean> = {}
    const awalIsi: Record<string, boolean> = {}
    if (initial) {
      for (const section of JURNAL_SECTIONS) {
        for (const f of section.fields) {
          if (f.type === 'checkbox') awalCek[f.name] = Boolean(getInitialValue(initial, f.name))
          else awalIsi[f.name] = adaIsi(initial, f.name)
        }
      }
    }
    return GRUP_B.filter((g) => !grupLengkap(g, awalCek, awalIsi)).map((g) => g.id)
  })
  const formRef = useRef<HTMLFormElement>(null)

  const fokusNamaRef = useRef<string | null>(null)

  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => {
      const result = await action(formData)
      if (result.success && !isEdit) {
        setCheckedState({})
        setTerisi({})
      }
      if (!result.success && result.errors) {
        const namaError = Object.keys(result.errors)
        const perluBuka = namaError.map((n) => NAMA_KE_GRUP[n]).filter((x): x is string => Boolean(x))
        if (perluBuka.length > 0) setBukaB((prev) => Array.from(new Set([...prev, ...perluBuka])))
        fokusNamaRef.current = namaError[0] ?? null
      }
      return result
    },
    { success: false } as ActionResult<unknown>,
  )

  // Fokus ke field pertama yang salah setelah render (DOM perlu ada lebih dulu).
  useEffect(() => {
    const nama = fokusNamaRef.current
    if (!nama || state.success) return
    fokusNamaRef.current = null
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${CSS.escape(nama)}"]`)
    el?.focus()
  }, [state])

  const setJawabanYaTidak = (name: string, checked: boolean) => {
    setCheckedState((prev) => ({ ...prev, [name]: checked }))
  }
  const tandaiTerisi = (name: string, value: string) => {
    setTerisi((prev) => ({ ...prev, [name]: value.trim() !== '' }))
  }

  const shouldShow = (field: JurnalFieldDef) => {
    if (!field.dependsOn) return true
    return checkedState[field.dependsOn] === true
  }

  const errors = state.errors

  const progres = hitungProgres(checkedState, terisi)
  const totalYaB = GRUP_B.reduce((n, g) => n + g.fields.filter((f) => f.type === 'checkbox' && checkedState[f.name] === true).length, 0)
  const totalTanyaB = GRUP_B.reduce((n, g) => n + g.fields.filter((f) => f.type === 'checkbox').length, 0)

  return (
    <form ref={formRef} action={formAction} className="pb-24 sm:pb-0">
      {state.error && <p role="alert" className="mb-4 rounded-md bg-destructive/10 p-2 text-sm text-destructive">{state.error}</p>}
      {state.success && <p role="status" className="mb-4 rounded-md bg-success/10 p-2 text-sm text-success">Berhasil disimpan.</p>}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">{LEGEND_WAJIB}</p>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          Progres {progres.terisi} dari {progres.total} terisi
          {progres.sisaRincian > 0 ? `, ${progres.sisaRincian} rincian belum lengkap` : ''}
        </p>
      </div>
      <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div className="h-full bg-primary transition-[width]" style={{ width: `${progres.persen}%` }} />
      </div>

      {isEdit && initial && <input type="hidden" name="id" value={initial.id} />}
      {!isDelegasi && manager && !isEdit && (
        <div className="mb-6">
          <FormField label="Delegasi" name="delegasiId" required>
            <select name="delegasiId" required className={inputClass} defaultValue="">
              <option value="" disabled>Pilih delegasi</option>
              {delegasiOptions?.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </select>
            <FieldError errors={errors} name="delegasiId" />
          </FormField>
        </div>
      )}
      {!isEdit && (
        <div className="mb-6">
          <FormField label="Tanggal" name="tanggal" required>
            <input name="tanggal" type="date" required defaultValue={getVal('tanggal')} className={inputClass} />
            <FieldError errors={errors} name="tanggal" />
          </FormField>
        </div>
      )}

      <div className="space-y-6">
        <FormSection title="Kegiatan utama">
          <div className="grid gap-4 sm:grid-cols-2">
            {JURNAL_SECTIONS[0].fields.map((field) => renderField(field, { checkedState, getVal, setJawabanYaTidak, tandaiTerisi, shouldShow, errors }))}
          </div>
        </FormSection>

        <Separator />

        <section className="space-y-3" data-slot="form-section">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-medium">Kegiatan lain</h3>
            <p className="text-xs text-muted-foreground">Ya: {totalYaB}/{totalTanyaB}</p>
          </div>
          <Accordion multiple value={bukaB} onValueChange={(v) => setBukaB(v as string[])}>
            {GRUP_B.map((g) => {
              const status = statusGrup(g, checkedState, terisi, errors)
              return (
                <AccordionItem key={g.id} value={g.id}>
                  <AccordionTrigger>
                    <span className="flex min-w-0 flex-1 items-center justify-between gap-3 pr-2">
                      <span>{g.label}</span>
                      <span className={`shrink-0 text-xs font-normal ${status.nada}`}>{status.teks}</span>
                    </span>
                  </AccordionTrigger>
                  {/* keepMounted: panel tertutup tetap di DOM agar Ya/Tidak & teks di dalamnya ikut FormData. */}
                  <AccordionContent keepMounted>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {g.fields.map((field) => renderField(field, { checkedState, getVal, setJawabanYaTidak, tandaiTerisi, shouldShow, errors }))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </section>

        <Separator />

        <FormSection title="Kendala dan catatan">
          <div className="grid gap-4">
            {JURNAL_SECTIONS[2].fields.map((field) => renderField(field, { checkedState, getVal, setJawabanYaTidak, tandaiTerisi, shouldShow, errors }))}
          </div>
        </FormSection>
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 mt-6 border-t bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none">
        <button
          type="submit"
          disabled={pending}
          className="min-h-11 w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50 sm:w-auto"
        >
          {pending ? 'Menyimpan…' : isEdit ? 'Simpan Perbaikan' : 'Kirim jurnal'}
        </button>
      </div>
    </form>
  )
}

type Ctx = {
  checkedState: Record<string, boolean>
  getVal: (name: string) => string
  setJawabanYaTidak: (name: string, checked: boolean) => void
  tandaiTerisi: (name: string, value: string) => void
  shouldShow: (field: JurnalFieldDef) => boolean
  errors: ActionResult<unknown>['errors']
}

function renderField(field: JurnalFieldDef, ctx: Ctx) {
  if (!ctx.shouldShow(field)) return null
  if (field.type === 'checkbox') {
    return (
      <div key={field.name} className="space-y-1">
        <YaTidakField
          name={field.name}
          label={field.label}
          value={ctx.checkedState[field.name]}
          onValueChange={(v) => ctx.setJawabanYaTidak(field.name, v)}
        />
        <FieldError errors={ctx.errors} name={field.name} />
      </div>
    )
  }
  return (
    <FormField key={field.name} label={field.label} name={field.name} required={field.required}>
      {field.type === 'textarea' ? (
        <textarea
          id={field.name}
          name={field.name}
          required={field.required}
          defaultValue={ctx.getVal(field.name)}
          rows={field.rows ?? 2}
          className={inputClass}
          onChange={(e) => ctx.tandaiTerisi(field.name, e.target.value)}
        />
      ) : field.type === 'number' ? (
        <input
          id={field.name}
          name={field.name}
          type="number"
          required={field.required}
          min={field.min ?? 0}
          defaultValue={ctx.getVal(field.name)}
          className={inputClass}
          onChange={(e) => ctx.tandaiTerisi(field.name, e.target.value)}
        />
      ) : (
        <input
          id={field.name}
          name={field.name}
          required={field.required}
          defaultValue={ctx.getVal(field.name)}
          className={inputClass}
          onChange={(e) => ctx.tandaiTerisi(field.name, e.target.value)}
        />
      )}
      <FieldError errors={ctx.errors} name={field.name} />
    </FormField>
  )
}

function hitungProgres(checkedState: Record<string, boolean>, terisi: Record<string, boolean>) {
  const totalTitik = FIELD_YA_TIDAK.length + 2 // 13 ya/tidak + kendalaCatatan + catatanUmum
  let terjawab = 0
  for (const f of FIELD_YA_TIDAK) if (f.name in checkedState) terjawab++
  const cWajib = ['kendalaCatatan', 'catatanUmum']
  for (const n of cWajib) if (terisi[n]) terjawab++

  // Rincian wajib yang sedang tampil (dependsOn aktif & required).
  let rincianWajib = 0
  let rincianTerisi = 0
  for (const section of JURNAL_SECTIONS) {
    for (const f of section.fields) {
      if (!f.dependsOn || !f.required) continue
      if (checkedState[f.dependsOn] === true) {
        rincianWajib++
        if (terisi[f.name]) rincianTerisi++
      }
    }
  }
  const total = totalTitik + rincianWajib
  const terisiTotal = terjawab + rincianTerisi
  const sisaRincian = terjawab === totalTitik ? rincianWajib - rincianTerisi : 0
  const persen = total === 0 ? 0 : Math.round((terisiTotal / total) * 100)
  return { terisi: terjawab, total: totalTitik, sisaRincian, persen }
}

function grupLengkap(g: BGrup, checkedState: Record<string, boolean>, terisi: Record<string, boolean>): boolean {
  for (const f of g.fields) {
    if (f.type === 'checkbox') {
      if (!(f.name in checkedState)) return false
    } else if (f.dependsOn) {
      if (checkedState[f.dependsOn] === true && f.required && !terisi[f.name]) return false
    }
  }
  return true
}

function statusGrup(
  g: BGrup,
  checkedState: Record<string, boolean>,
  terisi: Record<string, boolean>,
  errors: ActionResult<unknown>['errors'],
): { teks: string; nada: string } {
  const adaError = g.fields.some((f) => errors?.[f.name])
  if (adaError) return { teks: 'Periksa isian', nada: 'text-destructive' }

  const cek = g.fields.filter((f) => f.type === 'checkbox')
  const ya = cek.filter((f) => checkedState[f.name] === true).length
  const lengkap = grupLengkap(g, checkedState, terisi)
  if (!lengkap) return { teks: cek.length > 1 ? `Belum diisi · Ya: ${ya}/${cek.length}` : 'Belum diisi', nada: 'text-amber-700 dark:text-amber-400' }
  if (cek.length === 0) return { teks: terisi['kegiatanPositifLain'] ? 'Terisi' : 'Opsional', nada: 'text-muted-foreground' }
  if (cek.length === 1) return { teks: ya === 1 ? 'Ya' : 'Tidak', nada: 'text-muted-foreground' }
  return { teks: `Ya: ${ya}/${cek.length}`, nada: 'text-muted-foreground' }
}
