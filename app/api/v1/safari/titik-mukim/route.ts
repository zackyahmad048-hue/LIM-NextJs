import { createApiHandler, jsonOk, jsonValidationError, buildMeta, authorizeModulePermission } from '@/lib/api'
import { listTitikMukim, createTitikMukimRecord } from '@/modules/safari/application/safari-operations'
import { createTitikMukimRequestSchema, listQuerySchema, toTitikMukimDto } from '@/modules/safari/presentation/dto/safari.dto'
import { getClientIp } from '@/lib/api/rate-limit'

export const GET = createApiHandler(
  { auth: 'required', rateLimit: { prefix: 'safari:titik-mukim:list', tokens: 60, window: '1 m' } },
  async ({ request, requestId, principal }) => {
    if (!principal) throw new Error('unreachable')
    await authorizeModulePermission(principal, 'safari', 'read')
    const url = new URL(request.url)
    const parsed = listQuerySchema.safeParse(Object.fromEntries(url.searchParams))
    if (!parsed.success) return jsonValidationError(parsed.error.flatten().fieldErrors, requestId)
    const { items, total } = await listTitikMukim(parsed.data, principal.subject)
    return jsonOk(items.map(toTitikMukimDto), requestId, { meta: buildMeta(parsed.data.page, parsed.data.limit, total) })
  }
)

export const POST = createApiHandler(
  { auth: 'required', idempotent: true, rateLimit: { prefix: 'safari:titik-mukim:create', tokens: 20, window: '1 m' } },
  async ({ request, requestId, principal }) => {
    if (!principal) throw new Error('unreachable')
    await authorizeModulePermission(principal, 'safari', 'create')
    const body = await request.json().catch(() => null)
    const parsed = createTitikMukimRequestSchema.safeParse(body)
    if (!parsed.success) return jsonValidationError(parsed.error.flatten().fieldErrors, requestId)
    const ipAddress = getClientIp(request)
    const result = await createTitikMukimRecord(parsed.data, { ...principal.subject, ipAddress })
    return jsonOk(toTitikMukimDto(result), requestId, { status: 201 })
  }
)

export const OPTIONS = createApiHandler({ auth: 'public' }, async () => new Response(null, { status: 204 }))