import { createApiHandler, jsonOk, jsonValidationError, buildMeta, authorizeModulePermission } from '@/lib/api'
import { listSekolah, createSekolahRecord } from '@/modules/pesantren-ramadan/application/pesantren-operations'
import { listQuerySchema, createSekolahRequestSchema, toSekolahDto } from '@/modules/pesantren-ramadan/presentation/dto/pesantren.dto'

export const GET = createApiHandler(
  { auth: 'required', rateLimit: { prefix: 'pesantren:sekolah:list', tokens: 60, window: '1 m' } },
  async ({ request, requestId, principal }) => {
    if (!principal) throw new Error('unreachable')
    await authorizeModulePermission(principal, 'pesantren-ramadan', 'read')
    const url = new URL(request.url)
    const parsed = listQuerySchema.safeParse(Object.fromEntries(url.searchParams))
    if (!parsed.success) return jsonValidationError(parsed.error.flatten().fieldErrors, requestId)
    const { items, total } = await listSekolah(parsed.data)
    return jsonOk(items.map(toSekolahDto), requestId, { meta: buildMeta(parsed.data.page, parsed.data.limit, total) })
  }
)
export const POST = createApiHandler(
  { auth: 'required', rateLimit: { prefix: 'pesantren:sekolah:create', tokens: 20, window: '1 m' } },
  async ({ request, requestId, principal }) => {
    if (!principal) throw new Error('unreachable')
    await authorizeModulePermission(principal, 'pesantren-ramadan', 'create')
    const body = await request.json().catch(() => null)
    const parsed = createSekolahRequestSchema.safeParse(body)
    if (!parsed.success) return jsonValidationError(parsed.error.flatten().fieldErrors, requestId)
    const result = await createSekolahRecord(parsed.data, principal.subject)
    return jsonOk(toSekolahDto(result), requestId, { status: 201 })
  }
)
export const OPTIONS = createApiHandler({ auth: 'public' }, async () => new Response(null, { status: 204 }))
