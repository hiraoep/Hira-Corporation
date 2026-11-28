import { hashPassword, hmacSign, hmacVerify, randomToken, timingSafeEqual, verifyPassword } from './crypto'
import {
  AUTH_KEY,
  COOKIE_NAME,
  RATE_PREFIX,
  SESSION_PREFIX,
  SESSION_TTL_SECONDS,
  type Env,
  type StudioAuth,
} from './types'

type SessionRecord = {
  user: string
  createdAt: number
}

function getCookie(request: Request, name: string): string | null {
  const header = request.headers.get('Cookie') || ''
  const parts = header.split(';')
  for (const part of parts) {
    const [k, ...rest] = part.trim().split('=')
    if (k === name) return decodeURIComponent(rest.join('='))
  }
  return null
}

export function clearSessionCookie(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`
}

async function readAuthRecord(env: Env): Promise<StudioAuth | null> {
  if (!env.STORE) return null
  const raw = await env.STORE.get(AUTH_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as StudioAuth
    if (parsed?.username && parsed?.passwordHash && parsed?.sessionSecret) return parsed
  } catch {
    /* ignore */
  }
  return null
}

/** Ensure studio auth exists in KV (seeded from env hash/secret once). */
export async function ensureStudioAuth(env: Env): Promise<StudioAuth | null> {
  if (!env.STORE) return null

  const existing = await readAuthRecord(env)
  if (existing) return existing

  const username = (env.ADMIN_USERNAME || 'hiraadmin').trim()
  let passwordHash = env.ADMIN_PASSWORD_HASH?.trim() || ''
  if (!passwordHash && env.ADMIN_PASSWORD) {
    passwordHash = await hashPassword(env.ADMIN_PASSWORD)
  }
  const sessionSecret = env.SESSION_SECRET?.trim() || randomToken(32)
  if (!passwordHash) return null

  const record: StudioAuth = { username, passwordHash, sessionSecret }
  await env.STORE.put(AUTH_KEY, JSON.stringify(record))
  return record
}

export async function getStudioAuth(env: Env): Promise<StudioAuth | null> {
  return ensureStudioAuth(env)
}

export async function credentialsConfigured(env: Env): Promise<boolean> {
  if (!env.STORE) return false
  const auth = await ensureStudioAuth(env)
  return Boolean(auth)
}

export async function setSessionCookie(env: Env, username: string): Promise<string> {
  const auth = await ensureStudioAuth(env)
  if (!env.STORE || !auth) throw new Error('AUTH_NOT_CONFIGURED')
  const sid = randomToken(24)
  const sig = await hmacSign(auth.sessionSecret, sid)
  const token = `${sid}.${sig}`
  const record: SessionRecord = { user: username, createdAt: Date.now() }
  await env.STORE.put(`${SESSION_PREFIX}${sid}`, JSON.stringify(record), {
    expirationTtl: SESSION_TTL_SECONDS,
  })
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}`
}

export async function readSession(request: Request, env: Env): Promise<SessionRecord | null> {
  const auth = await ensureStudioAuth(env)
  if (!env.STORE || !auth) return null
  const raw = getCookie(request, COOKIE_NAME)
  if (!raw) return null
  const [sid, sig] = raw.split('.')
  if (!sid || !sig) return null
  if (!(await hmacVerify(auth.sessionSecret, sid, sig))) return null
  const stored = await env.STORE.get(`${SESSION_PREFIX}${sid}`)
  if (!stored) return null
  try {
    return JSON.parse(stored) as SessionRecord
  } catch {
    return null
  }
}

export async function destroySession(request: Request, env: Env): Promise<void> {
  if (!env.STORE) return
  const raw = getCookie(request, COOKIE_NAME)
  if (!raw) return
  const sid = raw.split('.')[0]
  if (sid) await env.STORE.delete(`${SESSION_PREFIX}${sid}`)
}

export async function verifyLogin(env: Env, username: string, password: string): Promise<boolean> {
  const auth = await ensureStudioAuth(env)
  if (!auth) return false

  // Prefer hashed KV/env credentials
  const userOk = timingSafeEqual(username, auth.username)
  const passOk = await verifyPassword(password, auth.passwordHash)
  if (userOk && passOk) return true

  // Local/dev plaintext fallback
  if (env.ADMIN_PASSWORD && env.ADMIN_USERNAME) {
    return (
      timingSafeEqual(username, env.ADMIN_USERNAME) && timingSafeEqual(password, env.ADMIN_PASSWORD)
    )
  }
  return false
}

export async function checkRateLimit(
  env: Env,
  ip: string,
): Promise<{ ok: boolean; retryAfter?: number }> {
  if (!env.STORE) return { ok: true }
  const key = `${RATE_PREFIX}${ip}`
  const raw = await env.STORE.get(key)
  const now = Date.now()
  let data = { count: 0, start: now }
  if (raw) {
    try {
      data = JSON.parse(raw) as typeof data
    } catch {
      /* reset */
    }
  }
  if (now - data.start > 15 * 60 * 1000) {
    data = { count: 0, start: now }
  }
  data.count += 1
  await env.STORE.put(key, JSON.stringify(data), { expirationTtl: 15 * 60 })
  if (data.count > 12) {
    return { ok: false, retryAfter: 900 }
  }
  return { ok: true }
}
