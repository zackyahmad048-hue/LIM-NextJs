// lib/storage/r2.ts — akses bucket privat (Cloudflare R2 / S3-compatible).
// Dipakai bersama oleh /api/v1/uploads/presign dan form publik permohonan guru bantu.
import { S3Client, PutObjectCommand, HeadObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

export type R2Config = {
  accessKeyId: string
  secretAccessKey: string
  bucket: string
  endpoint: string
  region: string
  forcePathStyle: boolean
}

export function getR2Config(): R2Config | null {
  const accountId = process.env.R2_ACCOUNT_ID
  const accessKeyId = process.env.R2_ACCESS_KEY_ID
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY
  const bucket = process.env.R2_BUCKET_NAME
  const endpoint = process.env.R2_ENDPOINT || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : undefined)
  const region = process.env.R2_REGION || (endpoint?.includes('r2.cloudflarestorage.com') ? 'auto' : '')
  const forcePathStyle =
    process.env.R2_FORCE_PATH_STYLE === 'true' || (!!endpoint && !endpoint.includes('r2.cloudflarestorage.com'))
  if (!accessKeyId || !secretAccessKey || !bucket || !endpoint) return null
  return { accessKeyId, secretAccessKey, bucket, endpoint, region: region || 'auto', forcePathStyle }
}

let s3: S3Client | null = null
export function getS3(cfg: R2Config): S3Client {
  if (s3) return s3
  s3 = new S3Client({
    region: cfg.region,
    endpoint: cfg.endpoint,
    forcePathStyle: cfg.forcePathStyle,
    credentials: { accessKeyId: cfg.accessKeyId, secretAccessKey: cfg.secretAccessKey },
  })
  return s3
}

export async function createPresignedPut(
  cfg: R2Config,
  opts: { key: string; contentType: string; size: number; expiresIn?: number }
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: cfg.bucket,
    Key: opts.key,
    ContentType: opts.contentType,
    ContentLength: opts.size,
  })
  return getSignedUrl(getS3(cfg), command, { expiresIn: opts.expiresIn ?? 3600 })
}

/** Ukuran objek dalam byte, atau null bila objek tidak ada. */
export async function getObjectSize(cfg: R2Config, key: string): Promise<number | null> {
  try {
    const head = await getS3(cfg).send(new HeadObjectCommand({ Bucket: cfg.bucket, Key: key }))
    return head.ContentLength ?? null
  } catch (error) {
    const status = (error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode
    if (status === 404) return null
    throw error
  }
}
