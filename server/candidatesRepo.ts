import type { Candidate, CandidateInput, Env } from './types'

export const CV_MAX_BYTES = 2 * 1024 * 1024 // 2 MB hard limit
export const CV_MIN_BYTES = 1 * 1024 // reject empty junk

const ALLOWED_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
  'image/webp',
])

const ALLOWED_EXT = /\.(pdf|doc|docx|jpg|jpeg|png|webp)$/i

export function validateCvFile(file: File | null): string | null {
  if (!file) return 'Please attach your CV (PDF, Word, or image).'
  if (file.size < CV_MIN_BYTES) return 'CV file is empty or too small.'
  if (file.size > CV_MAX_BYTES) return 'CV must be 2 MB or smaller.'
  const typeOk = !file.type || ALLOWED_TYPES.has(file.type)
  const extOk = ALLOWED_EXT.test(file.name)
  if (!typeOk && !extOk) return 'Allowed formats: PDF, DOC, DOCX, JPG, PNG, WEBP.'
  return null
}

async function putFile(env: Env, key: string, bytes: ArrayBuffer, contentType: string): Promise<void> {
  if (env.CV_R2) {
    await env.CV_R2.put(key, bytes, { httpMetadata: { contentType } })
    return
  }
  if (env.CV_FILES) {
    await env.CV_FILES.put(key, bytes, { metadata: { contentType } })
    return
  }
  throw new Error('CV_STORAGE_MISSING')
}

async function getFile(
  env: Env,
  key: string,
): Promise<{ body: ArrayBuffer; contentType: string } | null> {
  if (env.CV_R2) {
    const obj = await env.CV_R2.get(key)
    if (!obj) return null
    return {
      body: await obj.arrayBuffer(),
      contentType: obj.httpMetadata?.contentType || 'application/octet-stream',
    }
  }
  if (env.CV_FILES) {
    const withMeta = await env.CV_FILES.getWithMetadata<ArrayBuffer>(key, 'arrayBuffer')
    if (!withMeta.value) return null
    const contentType =
      (withMeta.metadata as { contentType?: string } | null)?.contentType || 'application/octet-stream'
    return { body: withMeta.value, contentType }
  }
  return null
}

export async function ensureCandidatesSchema(env: Env): Promise<void> {
  if (!env.DB) return
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS candidates (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      father_name TEXT,
      phone TEXT NOT NULL,
      whatsapp TEXT,
      email TEXT,
      city TEXT NOT NULL,
      trade TEXT NOT NULL,
      experience TEXT,
      preferred_country TEXT,
      passport_status TEXT,
      trade_test TEXT,
      education TEXT,
      notes TEXT,
      source TEXT,
      job_title TEXT,
      file_name TEXT,
      file_type TEXT,
      file_size INTEGER,
      file_key TEXT,
      created_at TEXT NOT NULL
    )`,
  ).run()
}

function rowToCandidate(row: Record<string, unknown>): Candidate {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    fatherName: String(row.father_name || ''),
    phone: String(row.phone),
    whatsapp: String(row.whatsapp || ''),
    email: String(row.email || ''),
    city: String(row.city),
    trade: String(row.trade),
    experience: String(row.experience || ''),
    preferredCountry: String(row.preferred_country || ''),
    passportStatus: String(row.passport_status || ''),
    tradeTest: String(row.trade_test || ''),
    education: String(row.education || ''),
    notes: String(row.notes || ''),
    source: String(row.source || ''),
    jobTitle: String(row.job_title || ''),
    fileName: String(row.file_name || ''),
    fileType: String(row.file_type || ''),
    fileSize: Number(row.file_size || 0),
    fileKey: String(row.file_key || ''),
    createdAt: String(row.created_at),
  }
}

export async function createCandidate(
  env: Env,
  input: CandidateInput,
  file: File,
): Promise<Candidate> {
  if (!env.DB) throw new Error('DB_MISSING')
  if (!env.CV_FILES && !env.CV_R2) throw new Error('CV_STORAGE_MISSING')

  await ensureCandidatesSchema(env)

  const id = crypto.randomUUID()
  const now = new Date().toISOString()
  const safeName = file.name.replace(/[^\w.\-()+ ]+/g, '_').slice(0, 120)
  const tradeSlug = input.trade
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
  const year = now.slice(0, 4)
  const fileKey = `candidates/${year}/${tradeSlug || 'general'}/${id}-${safeName}`
  const bytes = await file.arrayBuffer()
  const contentType = file.type || 'application/octet-stream'

  await putFile(env, fileKey, bytes, contentType)

  await env.DB.prepare(
    `INSERT INTO candidates (
      id, full_name, father_name, phone, whatsapp, email, city, trade, experience,
      preferred_country, passport_status, trade_test, education, notes, source, job_title,
      file_name, file_type, file_size, file_key, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      id,
      input.fullName,
      input.fatherName || '',
      input.phone,
      input.whatsapp || '',
      input.email || '',
      input.city,
      input.trade,
      input.experience || '',
      input.preferredCountry || '',
      input.passportStatus || '',
      input.tradeTest || '',
      input.education || '',
      input.notes || '',
      input.source || 'submit-cv',
      input.jobTitle || '',
      safeName,
      contentType,
      file.size,
      fileKey,
      now,
    )
    .run()

  return {
    id,
    fullName: input.fullName,
    fatherName: input.fatherName || '',
    phone: input.phone,
    whatsapp: input.whatsapp || '',
    email: input.email || '',
    city: input.city,
    trade: input.trade,
    experience: input.experience || '',
    preferredCountry: input.preferredCountry || '',
    passportStatus: input.passportStatus || '',
    tradeTest: input.tradeTest || '',
    education: input.education || '',
    notes: input.notes || '',
    source: input.source || 'submit-cv',
    jobTitle: input.jobTitle || '',
    fileName: safeName,
    fileType: contentType,
    fileSize: file.size,
    fileKey,
    createdAt: now,
  }
}

export async function listCandidates(env: Env, limit = 100): Promise<Candidate[]> {
  if (!env.DB) return []
  await ensureCandidatesSchema(env)
  const res = await env.DB.prepare(`SELECT * FROM candidates ORDER BY created_at DESC LIMIT ?`)
    .bind(Math.min(Math.max(limit, 1), 500))
    .all()
  return (res.results || []).map((row) => rowToCandidate(row as Record<string, unknown>))
}

export async function getCandidate(env: Env, id: string): Promise<Candidate | null> {
  if (!env.DB) return null
  await ensureCandidatesSchema(env)
  const row = await env.DB.prepare(`SELECT * FROM candidates WHERE id = ?`).bind(id).first()
  if (!row) return null
  return rowToCandidate(row as Record<string, unknown>)
}

export async function getCandidateFile(
  env: Env,
  id: string,
): Promise<{ candidate: Candidate; body: ArrayBuffer; contentType: string } | null> {
  const candidate = await getCandidate(env, id)
  if (!candidate?.fileKey) return null
  const file = await getFile(env, candidate.fileKey)
  if (!file) return null
  return { candidate, body: file.body, contentType: file.contentType || candidate.fileType }
}

export async function checkCvRateLimit(
  env: Env,
  ip: string,
): Promise<{ ok: boolean; remaining: number }> {
  if (!env.STORE) return { ok: true, remaining: 5 }
  const key = `cv-rate:${ip}`
  const raw = await env.STORE.get(key)
  const count = raw ? Number(raw) : 0
  if (count >= 8) return { ok: false, remaining: 0 }
  await env.STORE.put(key, String(count + 1), { expirationTtl: 60 * 60 })
  return { ok: true, remaining: 8 - count - 1 }
}
