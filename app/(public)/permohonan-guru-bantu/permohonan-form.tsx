'use client'

import { useEffect, useId, useRef, useState, useTransition } from 'react'
import { FormAlert } from '@/components/forms/form-alert'
import Link from 'next/link'
import { Check, CircleCheck } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import {
  BAHASA_KITAB,
  BAHASA_KITAB_LABEL,
  BAHASA_PENGANTAR,
  BAHASA_PENGANTAR_LABEL,
  JENIS_PENDIDIKAN,
  JENIS_PENDIDIKAN_LABEL,
  JENIS_KEAHLIAN,
  JENIS_KEAHLIAN_LABEL,
  LOKASI_MADRASAH,
  LOKASI_MADRASAH_LABEL,
  STATUS_PERAN,
  STATUS_PERAN_LABEL,
  UPLOAD_PURPOSE,
  UPLOAD_RULES,
  permohonanFormDataToObject,
  submitPermohonanGuruBantuSchema,
  type UploadKind,
} from '@/modules/wajib-khidmah/domain/permohonan-guru-bantu.schema'
import { presignPermohonanUploadAction } from '@/modules/wajib-khidmah/presentation/actions/presign-permohonan-upload.action'
import {
  submitPermohonanGuruBantuAction,
  type SubmitPermohonanResult,
} from '@/modules/wajib-khidmah/presentation/actions/submit-permohonan-guru-bantu.action'

type Errors = Record<string, string[] | undefined>

// Input berkas → field key di skema. Berkas diunggah dulu, lalu key-nya yang dikirim.
const FILE_FIELDS = [
  { input: 'fotoPengasuh', field: 'fotoPengasuhUrl', kind: 'foto', label: 'foto pengasuh' },
  { input: 'fotoPJ', field: 'fotoPJUrl', kind: 'foto', label: 'foto penanggung jawab' },
  { input: 'filePdf', field: 'filePdfUrl', kind: 'dokumen', label: 'dokumen PDF' },
] as const satisfies ReadonlyArray<{ input: string; field: string; kind: UploadKind; label: string }>

function fileProblem(file: File, kind: UploadKind): string | null {
  const rule = UPLOAD_RULES[kind]
  if (!(rule.contentTypes as readonly string[]).includes(file.type)) {
    return kind === 'foto' ? 'Foto harus JPG atau PNG' : 'Dokumen harus PDF'
  }
  if (file.size > rule.maxBytes) return kind === 'foto' ? 'Ukuran foto maksimal 2 MB' : 'Ukuran PDF maksimal 5 MB'
  return null
}

const SAMPLE_UUID = '00000000-0000-0000-0000-000000000000'
const SAMPLE_KEY = {
  foto: `uploads/${UPLOAD_PURPOSE}/2000/${SAMPLE_UUID}.jpg`,
  dokumen: `uploads/${UPLOAD_PURPOSE}/2000/${SAMPLE_UUID}.pdf`,
}

const fileIdentity = (f: File) => `${f.name}:${f.size}:${f.lastModified}`

// Lima langkah mengikuti section form yang sudah ada. Semua field tetap terpasang di DOM
// (langkah tidak aktif hanya disembunyikan), sehingga pengiriman FormData tidak berubah.
const STEP_TITLES = ['Lembaga pendidikan', 'Pengasuh', 'Penanggung jawab', 'Profil madrasah', 'Kebutuhan guru bantu'] as const
const STEP_FIELDS: ReadonlyArray<readonly string[]> = [
  ['namaLembagaPendidikan', 'rtRw', 'desaKelurahan', 'kecamatan', 'kabupatenKota', 'provinsi', 'noTeleponLembaga', 'mediaSosial'],
  ['namaPengasuh', 'statusPengasuh', 'alumniTahunPengasuh', 'statusPengasuhLainnya', 'noHpPengasuh', 'fotoPengasuhUrl'],
  ['namaPJ', 'statusPJ', 'alumniTahunPJ', 'statusPJLainnya', 'noHpPJ', 'fotoPJUrl'],
  ['lokasiMadrasah', 'jenisPendidikan', 'bahasaKitab', 'bahasaPengantar', 'jumlahPengurusPutra', 'jumlahPengurusPutri', 'jumlahSantriPutra', 'jumlahSantriPutri'],
  ['jumlahGuruDiminta', 'jenisKeahlian', 'tugasDiamanatkan', 'kitabAkanDiajarkan', 'catatanCalonGuru', 'filePdfUrl'],
]

function stepForField(field: string): number {
  const i = STEP_FIELDS.findIndex((fields) => fields.includes(field))
  return i >= 0 ? i : 0
}

type FileToUpload = { field: string; kind: UploadKind; label: string; file: File }

// Validasi satu langkah (onlyStep) atau seluruh form. Berkas langkah lain tidak ikut dinilai/diupload.
function validatePermohonan(data: FormData, onlyStep?: number): { errors: Errors; files: FileToUpload[] } {
  const fileErrors: Errors = {}
  const files: FileToUpload[] = []
  for (const f of FILE_FIELDS) {
    const value = data.get(f.input)
    data.delete(f.input)
    const inScope = onlyStep === undefined || STEP_FIELDS[onlyStep].includes(f.field)
    if (!(value instanceof File) || value.size === 0) {
      if (inScope) fileErrors[f.field] = [f.kind === 'foto' ? 'Foto wajib diunggah' : 'Dokumen PDF wajib diunggah']
      continue
    }
    const problem = fileProblem(value, f.kind)
    if (problem) {
      if (inScope) fileErrors[f.field] = [problem]
    } else if (inScope) {
      files.push({ field: f.field, kind: f.kind, label: f.label, file: value })
    }
  }
  const preview = submitPermohonanGuruBantuSchema.safeParse({
    ...permohonanFormDataToObject(data),
    fotoPengasuhUrl: SAMPLE_KEY.foto,
    fotoPJUrl: SAMPLE_KEY.foto,
    filePdfUrl: SAMPLE_KEY.dokumen,
  })
  const allFieldErrors: Errors = preview.success ? {} : preview.error.flatten().fieldErrors
  const fieldErrors: Errors = {}
  for (const [key, msgs] of Object.entries(allFieldErrors)) {
    if (onlyStep === undefined || STEP_FIELDS[onlyStep].includes(key)) fieldErrors[key] = msgs
  }
  return { errors: { ...fieldErrors, ...fileErrors }, files }
}

export function PermohonanForm() {
  const formRef = useRef<HTMLFormElement>(null)
  // Berkas yang sudah terunggah tidak diunggah ulang saat pengguna memperbaiki isian lain.
  const uploaded = useRef(new Map<string, string>())
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [progress, setProgress] = useState<string | null>(null)
  const [result, setResult] = useState<SubmitPermohonanResult | null>(null)
  const [pending, startTransition] = useTransition()
  const [step, setStep] = useState(0)
  const [maxReached, setMaxReached] = useState(0)
  const firstStepRender = useRef(true)

  useEffect(() => {
    if (Object.keys(errors).length === 0) return
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [errors])

  useEffect(() => {
    if (result) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [result])

  useEffect(() => {
    if (firstStepRender.current) {
      firstStepRender.current = false
      return
    }
    if (Object.keys(errors).length > 0) return
    const panel = formRef.current?.querySelector<HTMLElement>(`[data-step-panel="${step}"]`)
    panel?.scrollIntoView({ block: 'start' })
    panel?.focus({ preventScroll: true })
  }, [step, errors])

  function handleNext() {
    const form = formRef.current
    if (!form) return
    const { errors: stepErrors } = validatePermohonan(new FormData(form), step)
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors)
      setFormError('Periksa kembali isian yang ditandai.')
      return
    }
    setErrors({})
    setFormError(null)
    const next = Math.min(step + 1, STEP_TITLES.length - 1)
    setStep(next)
    setMaxReached((m) => Math.max(m, next))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Enter pada langkah selain terakhir berarti "Lanjut", bukan kirim.
    if (step < STEP_TITLES.length - 1) {
      handleNext()
      return
    }
    const data = new FormData(event.currentTarget)

    startTransition(async () => {
      setFormError(null)

      // 1. Validasi seluruh form di sisi klien dulu supaya tidak menunggu unggahan yang pasti ditolak.
      const { errors: validationErrors, files } = validatePermohonan(data)
      if (Object.keys(validationErrors).length > 0) {
        const firstKey = Object.keys(validationErrors)[0]
        if (firstKey) setStep(stepForField(firstKey))
        setErrors(validationErrors)
        setFormError('Periksa kembali isian yang ditandai.')
        return
      }

      // 2. Unggah langsung ke penyimpanan, satu per satu.
      for (const f of files) {
        const id = fileIdentity(f.file)
        let key = uploaded.current.get(`${f.field}|${id}`)
        if (!key) {
          setProgress(`Mengunggah ${f.label}…`)
          const presign = await presignPermohonanUploadAction({
            kind: f.kind,
            contentType: f.file.type,
            size: f.file.size,
          })
          if (!presign.success || !presign.data) {
            setProgress(null)
            setStep(stepForField(f.field))
            setErrors({ [f.field]: [presign.error ?? 'Berkas ditolak'] })
            setFormError(presign.error ?? `Gagal mengunggah ${f.label}.`)
            return
          }
          const put = await fetch(presign.data.uploadUrl, {
            method: 'PUT',
            headers: { 'Content-Type': presign.data.contentType },
            body: f.file,
          }).catch(() => null)
          if (!put?.ok) {
            setProgress(null)
            setStep(stepForField(f.field))
            setErrors({ [f.field]: ['Unggahan gagal, coba lagi'] })
            setFormError(`Gagal mengunggah ${f.label}. Periksa koneksi lalu kirim ulang.`)
            return
          }
          key = presign.data.key
          uploaded.current.set(`${f.field}|${id}`, key)
        }
        data.set(f.field, key)
      }

      // 3. Kirim isian.
      setProgress('Mengirim permohonan…')
      const res = await submitPermohonanGuruBantuAction(data)
      setProgress(null)
      if (res.success && res.data) {
        setErrors({})
        setResult(res.data)
        return
      }
      const firstServerKey = res.errors ? Object.keys(res.errors)[0] : undefined
      if (firstServerKey) setStep(stepForField(firstServerKey))
      setErrors(res.errors ?? {})
      setFormError(res.error ?? 'Permohonan gagal dikirim.')
    })
  }

  if (result) return <SubmittedNotice result={result} />

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative">
      <nav aria-label="Langkah permohonan" className="mb-8">
        <ol className="flex items-start">
          {STEP_TITLES.map((title, i) => (
            <li key={title} className={cn('flex items-start gap-2', i < STEP_TITLES.length - 1 && 'flex-1 sm:gap-3')}>
              <button
                type="button"
                disabled={i > maxReached}
                aria-current={i === step ? 'step' : undefined}
                aria-label={`Langkah ${i + 1}: ${title}`}
                onClick={() => setStep(i)}
                className="group flex shrink-0 flex-col items-center gap-2 outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span
                  className={cn(
                    'flex size-11 items-center justify-center rounded-full border text-sm font-semibold tabular-nums transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring/50 lg:size-9',
                    i === step
                      ? 'border-primary bg-primary text-primary-foreground'
                      : i < step
                        ? 'border-primary/40 bg-primary/10 text-primary-text group-hover:bg-primary/15'
                        : 'border-border bg-background text-muted-foreground group-hover:text-foreground',
                  )}
                >
                  {i < step ? <Check aria-hidden className="size-4" /> : i + 1}
                </span>
                <span
                  className={cn(
                    'max-w-20 text-center text-sm leading-tight sm:max-w-24',
                    i === step ? 'font-medium text-foreground' : i < step ? 'text-primary-text' : 'text-muted-foreground',
                    i !== step && 'hidden sm:block',
                  )}
                >
                  {title}
                </span>
              </button>
              {i < STEP_TITLES.length - 1 && (
                <span aria-hidden className={cn('mt-[21px] h-px flex-1 lg:mt-[17px]', i < step ? 'bg-primary' : 'bg-border')} />
              )}
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
          Langkah {step + 1} dari {STEP_TITLES.length}: {STEP_TITLES[step]}
        </p>
      </nav>

      <div hidden={step !== 0} data-step-panel={0} tabIndex={-1} className="outline-none">
      <Section number="1" title="Lembaga pendidikan" description="Identitas dan alamat lembaga yang mengajukan.">
        <Field name="namaLembagaPendidikan" label="Nama lembaga" errors={errors} className="md:col-span-2">
          {(p) => <Input {...p} autoComplete="organization" />}
        </Field>
        <Field name="rtRw" label="RT/RW" hint="Contoh: 003/005" errors={errors}>
          {(p) => <Input {...p} inputMode="numeric" />}
        </Field>
        <Field name="desaKelurahan" label="Desa/kelurahan" errors={errors}>
          {(p) => <Input {...p} />}
        </Field>
        <Field name="kecamatan" label="Kecamatan" errors={errors}>
          {(p) => <Input {...p} />}
        </Field>
        <Field name="kabupatenKota" label="Kabupaten/kota" errors={errors}>
          {(p) => <Input {...p} />}
        </Field>
        <Field name="provinsi" label="Provinsi" errors={errors}>
          {(p) => <Input {...p} />}
        </Field>
        <Field name="noTeleponLembaga" label="Nomor telepon lembaga" errors={errors}>
          {(p) => <Input {...p} type="tel" inputMode="tel" autoComplete="tel" />}
        </Field>
        <Field
          name="mediaSosial"
          label="Media sosial"
          optional
          hint="Akun Instagram, Facebook, atau situs lembaga"
          errors={errors}
          className="md:col-span-2"
        >
          {(p) => <Input {...p} />}
        </Field>
      </Section>
      </div>

      <div hidden={step !== 1} data-step-panel={1} tabIndex={-1} className="outline-none">
      <PersonSection number="2" title="Pengasuh" prefix="Pengasuh" fileInput="fotoPengasuh" errors={errors} />
      </div>

      <div hidden={step !== 2} data-step-panel={2} tabIndex={-1} className="outline-none">
      <PersonSection number="3" title="Penanggung jawab" prefix="PJ" fileInput="fotoPJ" errors={errors} />
      </div>

      <div hidden={step !== 3} data-step-panel={3} tabIndex={-1} className="outline-none">
      <Section number="4" title="Profil madrasah" description="Gambaran lembaga dan jumlah warganya saat ini.">
        <ChoiceGroup
          type="radio"
          name="lokasiMadrasah"
          legend="Lokasi madrasah"
          options={LOKASI_MADRASAH.map((v) => ({ value: v, label: LOKASI_MADRASAH_LABEL[v] }))}
          errors={errors}
          className="md:col-span-2"
        />
        <ChoiceGroup
          type="checkbox"
          name="jenisPendidikan"
          legend="Jenis pendidikan"
          hint="Boleh pilih lebih dari satu"
          options={JENIS_PENDIDIKAN.map((v) => ({ value: v, label: JENIS_PENDIDIKAN_LABEL[v] }))}
          errors={errors}
          className="md:col-span-2"
        />
        <ChoiceGroup
          type="checkbox"
          name="bahasaKitab"
          legend="Bahasa makna kitab"
          options={BAHASA_KITAB.map((v) => ({ value: v, label: BAHASA_KITAB_LABEL[v] }))}
          errors={errors}
        />
        <ChoiceGroup
          type="checkbox"
          name="bahasaPengantar"
          legend="Bahasa pengantar"
          options={BAHASA_PENGANTAR.map((v) => ({ value: v, label: BAHASA_PENGANTAR_LABEL[v] }))}
          errors={errors}
        />
        <CountField name="jumlahPengurusPutra" label="Pengurus putra" errors={errors} />
        <CountField name="jumlahPengurusPutri" label="Pengurus putri" errors={errors} />
        <CountField name="jumlahSantriPutra" label="Santri putra" errors={errors} />
        <CountField name="jumlahSantriPutri" label="Santri putri" errors={errors} />
      </Section>
      </div>

      <div hidden={step !== 4} data-step-panel={4} tabIndex={-1} className="outline-none">
      <Section number="5" title="Kebutuhan guru bantu" description="Apa yang akan diamanatkan kepada guru yang dikirim.">
        <CountField name="jumlahGuruDiminta" label="Jumlah guru yang diminta" min={1} errors={errors} />
        <ChoiceGroup
          type="radio"
          name="jenisKeahlian"
          legend="Jenis keahlian guru"
          options={JENIS_KEAHLIAN.map((v) => ({ value: v, label: JENIS_KEAHLIAN_LABEL[v] }))}
          errors={errors}
        />
        <Field name="tugasDiamanatkan" label="Tugas yang diamanatkan" errors={errors} className="md:col-span-2">
          {(p) => <Textarea {...p} rows={3} className="min-h-24" />}
        </Field>
        <Field name="kitabAkanDiajarkan" label="Kitab yang akan diajarkan" errors={errors} className="md:col-span-2">
          {(p) => <Textarea {...p} rows={3} className="min-h-24" />}
        </Field>
        <Field
          name="catatanCalonGuru"
          label="Catatan untuk calon guru"
          hint="Misalnya tempat tinggal, jadwal mengajar, atau hal lain yang perlu diketahui"
          errors={errors}
          className="md:col-span-2"
        >
          {(p) => <Textarea {...p} rows={3} className="min-h-24" />}
        </Field>
        <FileField
          name="filePdf"
          errorKey="filePdfUrl"
          kind="dokumen"
          label="Dokumen permohonan (PDF)"
          hint="PDF, maksimal 5 MB"
          errors={errors}
          className="md:col-span-2"
        />
      </Section>
      </div>

      {/* Honeypot anti-bot — disembunyikan dari pengguna dan pembaca layar */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Ponsel: tombol menempel di bawah layar. md+: di akhir form. */}
      <div className="sticky bottom-0 z-10 -mx-5 mt-10 border-t border-border bg-background/95 px-5 pt-4 pb-[calc(1rem_+_env(safe-area-inset-bottom))] backdrop-blur sm:-mx-6 sm:px-6 md:static md:mx-0 md:border-t-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none lg:grid lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="hidden lg:block" />
        <div>
          {formError ? <FormAlert message={formError} className="mb-3" /> : null}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {step > 0 && (
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={pending}
                onClick={() => setStep(step - 1)}
                className="w-full sm:w-auto"
              >
                Kembali
              </Button>
            )}
            {step < STEP_TITLES.length - 1 ? (
              <Button type="button" size="lg" disabled={pending} onClick={handleNext} className="w-full sm:w-auto">
                Lanjut
              </Button>
            ) : (
              <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
                {pending ? (progress ?? 'Memproses…') : 'Kirim permohonan'}
              </Button>
            )}
            <p aria-live="polite" className="text-sm text-muted-foreground">
              {pending && progress ? 'Jangan tutup halaman ini.' : ''}
            </p>
          </div>
        </div>
      </div>
    </form>
  )
}

// --- Bagian form ---

function Section({
  number,
  title,
  description,
  children,
}: {
  number: string
  title: string
  description: string
  children: React.ReactNode
}) {
  const headingId = useId()
  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-6 border-t border-border py-10 first:border-t-0 first:pt-0 lg:grid-cols-[1fr_2fr] lg:gap-16"
    >
      <div>
        <p className="font-mono text-sm text-muted-foreground tabular-nums">{number.padStart(2, '0')}</p>
        <h2 id={headingId} className="mt-1 text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-x-5 gap-y-6 md:grid-cols-2">{children}</div>
    </section>
  )
}

function PersonSection({
  number,
  title,
  prefix,
  fileInput,
  errors,
}: {
  number: string
  title: string
  prefix: 'Pengasuh' | 'PJ'
  fileInput: 'fotoPengasuh' | 'fotoPJ'
  errors: Errors
}) {
  const [status, setStatus] = useState<string>('')
  const lower = title.toLowerCase()
  return (
    <Section number={number} title={title} description={`Data ${lower} yang bisa dihubungi oleh tim pusat.`}>
      <Field name={`nama${prefix}`} label={`Nama ${lower}`} errors={errors} className="md:col-span-2">
        {(p) => <Input {...p} autoComplete="name" />}
      </Field>
      <ChoiceGroup
        type="radio"
        name={`status${prefix}`}
        legend={`Status ${lower}`}
        options={STATUS_PERAN.map((v) => ({ value: v, label: STATUS_PERAN_LABEL[v] }))}
        onChange={setStatus}
        errors={errors}
        className="md:col-span-2"
      />
      {status === 'ALUMNI_LIRBOYO' && (
        <Field name={`alumniTahun${prefix}`} label="Tahun alumni" hint="Tahun keluar dari Lirboyo" errors={errors}>
          {(p) => <Input {...p} inputMode="numeric" maxLength={4} />}
        </Field>
      )}
      {status === 'LAINNYA' && (
        <Field name={`status${prefix}Lainnya`} label="Status lainnya" errors={errors}>
          {(p) => <Input {...p} />}
        </Field>
      )}
      <Field name={`noHp${prefix}`} label="Nomor HP" hint="Utamakan nomor WhatsApp" errors={errors}>
        {(p) => <Input {...p} type="tel" inputMode="tel" autoComplete="tel" />}
      </Field>
      <FileField
        name={fileInput}
        errorKey={`${fileInput}Url`}
        kind="foto"
        label={`Foto ${lower}`}
        hint="JPG atau PNG, maksimal 2 MB"
        errors={errors}
        className="md:col-span-2"
      />
    </Section>
  )
}

// --- Field ---

type ControlProps = {
  id: string
  name: string
  'aria-invalid': boolean
  'aria-describedby'?: string
  required?: boolean
  className: string
}

function Field({
  name,
  label,
  hint,
  optional,
  errors,
  className,
  children,
}: {
  name: string
  label: string
  hint?: string
  optional?: boolean
  errors: Errors
  className?: string
  children: (props: ControlProps) => React.ReactNode
}) {
  const id = `f-${name}`
  const error = errors[name]?.[0]
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cn('space-y-2', className)}>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
        {optional && <span className="ml-1 font-normal text-muted-foreground">(opsional)</span>}
      </label>
      {children({
        id,
        name,
        'aria-invalid': !!error,
        'aria-describedby': describedBy,
        required: !optional,
        className: 'h-11 border-muted-foreground/30',
      })}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function CountField({ name, label, min = 0, errors }: { name: string; label: string; min?: number; errors: Errors }) {
  return (
    <Field name={name} label={label} errors={errors}>
      {(p) => <Input {...p} type="number" inputMode="numeric" min={min} step={1} className={cn(p.className, 'tabular-nums')} />}
    </Field>
  )
}

function ChoiceGroup({
  type,
  name,
  legend,
  hint,
  options,
  onChange,
  errors,
  className,
}: {
  type: 'radio' | 'checkbox'
  name: string
  legend: string
  hint?: string
  options: Array<{ value: string; label: string }>
  onChange?: (value: string) => void
  errors: Errors
  className?: string
}) {
  const id = `f-${name}`
  const error = errors[name]?.[0]
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <fieldset className={cn('space-y-3', className)} aria-describedby={describedBy}>
      <legend className="text-sm font-medium">{legend}</legend>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label
            key={o.value}
            className={cn(
              'flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2 text-sm transition-colors select-none',
              'border-border hover:bg-muted/60 has-[:checked]:border-primary has-[:checked]:bg-primary/[0.06] has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/30',
              error && 'border-destructive/60'
            )}
          >
            <input
              type={type}
              name={name}
              value={o.value}
              aria-invalid={i === 0 ? !!error : undefined}
              onChange={onChange ? (e) => onChange(e.target.value) : undefined}
              className="size-4 shrink-0 accent-primary outline-none"
            />
            {o.label}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function FileField({
  name,
  errorKey,
  kind,
  label,
  hint,
  errors,
  className,
}: {
  name: string
  errorKey: string
  kind: UploadKind
  label: string
  hint: string
  errors: Errors
  className?: string
}) {
  const id = `f-${name}`
  const [localError, setLocalError] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const error = localError ?? errors[errorKey]?.[0]
  const describedBy = [`${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  const accept = UPLOAD_RULES[kind].contentTypes.join(',')

  return (
    <div className={cn('space-y-2', className)}>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type="file"
        name={name}
        accept={accept}
        required
        aria-invalid={!!error}
        aria-describedby={describedBy}
        onChange={(e) => {
          const file = e.target.files?.[0]
          setSelected(file ? `${file.name} · ${(file.size / 1024 / 1024).toFixed(1)} MB` : null)
          setLocalError(file ? fileProblem(file, kind) : null)
        }}
        className={cn(
          'block w-full cursor-pointer rounded-2xl border border-dashed border-muted-foreground/40 p-2 text-sm text-muted-foreground outline-none',
          'file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-2 file:text-sm file:font-medium file:text-secondary-foreground',
          'focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive'
        )}
      />
      <p id={`${id}-hint`} className="text-sm text-muted-foreground">
        {selected ?? hint}
      </p>
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function SubmittedNotice({ result }: { result: SubmitPermohonanResult }) {
  const tanggal = new Date(result.createdAt)
  return (
    <div role="status" className="max-w-2xl">
      <CircleCheck aria-hidden className="size-10 text-success" />
      <h2 className="mt-4 text-2xl font-semibold tracking-tight">Permohonan sudah kami terima</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Tim Wajib Khidmah LIM akan meninjau permohonan ini. Bila disetujui, lembaga Anda akan dibuatkan akun untuk
        masuk ke dashboard.
      </p>
      <dl className="mt-8 grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Nomor referensi</dt>
          <dd className="mt-1 font-mono text-base font-medium break-all">{result.id}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Dikirim</dt>
          <dd className="mt-1 text-base font-medium">
            {tanggal.toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-sm text-muted-foreground">Simpan nomor referensi ini bila perlu menghubungi pengurus.</p>
      <Link href="/" className={cn(buttonVariants({ variant: 'outline' }), 'mt-8')}>
        Kembali ke beranda
      </Link>
    </div>
  )
}
