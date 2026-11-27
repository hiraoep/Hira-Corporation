import { hmacSign, hmacVerify, randomToken, timingSafeEqual } from './crypto'
import {
  COOKIE_NAME,
  RATE_PREFIX,
  SESSION_PREFIX,
  SESSION_TTL_SECONDS,
  type Env,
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

function cookieOptions(maxAge: number): string {
  const secure = 'Secure; '
  return `${COOKIE_NAME}=; Path=/; HttpOnly; ${secure}SameSite=Strict; Max-Age=${maxAge}`
}

export function clearSessionCookie(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`
}

export async function setSessionCookie(env: Env, username: string): Promise<string> {
  if (!env.STORE || !env.SESSION_SECRET) throw new Error('AUTH_NOT_CONFIGURED')
  const sid = randomToken(24)
  const sig = await hmacSign(env.SESSION_SECRET, sid)
  const token = `${sid}.${sig}`
  const record: SessionRecord = { user: username, createdAt: Date.now() }
  await env.STORE.put(`${SESSION_PREFIX}${sid}`, JSON.stringify(record), {
    expirationTtl: SESSION_TTL_SECONDS,
  })
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}`
}

export async function readSession(request: Request, env: Env): Promise<SessionRecord | null> {
  if (!env.STORE || !env.SESSION_SECRET) return null
  const raw = getCookie(request, COOKIE_NAME)
  if (!raw) return null
  const [sid, sig] = raw.split('.')
  if (!sid || !sig) return null
  if (!(await hmacVerify(env.SESSION_SECRET, sid, sig))) return null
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

export function credentialsConfigured(env: Env): boolean {
  return Boolean(env.ADMIN_USERNAME && env.ADMIN_PASSWORD && env.SESSION_SECRET && env.STORE)
}

export async function verifyLogin(
  env: Env,
  username: string,
  password: string,
): Promise<boolean> {
  if (!credentialsConfigured(env)) return false
  const userOk = timingSafeEqual(username, env.ADMIN_USERNAME!)
  const passOk = timingSafeEqual(password, env.ADMIN_PASSWORD!)
  return userOk && passOk
}

export async function checkRateLimit(env: Env, ip: string): Promise<{ ok: boolean; retryAfter?: number }> {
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

export { cookieOptions }
