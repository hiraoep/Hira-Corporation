const te = new TextEncoder()

export function timingSafeEqual(a: string, b: string): boolean {
  const aa = te.encode(a)
  const bb = te.encode(b)
  if (aa.byteLength !== bb.byteLength) {
    let diff = aa.byteLength ^ bb.byteLength
    const len = Math.min(aa.byteLength, bb.byteLength)
    for (let i = 0; i < len; i++) diff |= aa[i]! ^ bb[i]!
    return false
  }
  let out = 0
  for (let i = 0; i < aa.byteLength; i++) out |= aa[i]! ^ bb[i]!
  return out === 0
}

export async function hmacSign(secret: string, value: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    te.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, te.encode(value))
  return bufferToBase64Url(sig)
}

export async function hmacVerify(secret: string, value: string, signature: string): Promise<boolean> {
  const expected = await hmacSign(secret, value)
  return timingSafeEqual(expected, signature)
}

export function randomToken(bytes = 32): string {
  const buf = new Uint8Array(bytes)
  crypto.getRandomValues(buf)
  return bufferToBase64Url(buf.buffer)
}

export async function hashPassword(password: string, iterations = 100_000): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const key = await crypto.subtle.importKey('raw', te.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    key,
    256,
  )
  return `pbkdf2$${iterations}$${bufferToBase64Url(salt.buffer)}$${bufferToBase64Url(bits)}`
}

export async function verifyPassword(password: string, encoded: string): Promise<boolean> {
  const [algo, iterStr, saltB64, hashB64] = encoded.split('$')
  if (algo !== 'pbkdf2' || !iterStr || !saltB64 || !hashB64) return false
  const iterations = Number(iterStr)
  if (!Number.isFinite(iterations) || iterations < 10_000) return false
  const salt = base64UrlToBytes(saltB64)
  const key = await crypto.subtle.importKey('raw', te.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    key,
    256,
  )
  return timingSafeEqual(bufferToBase64Url(bits), hashB64)
}

function bufferToBase64Url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf)
  let str = ''
  for (const b of bytes) str += String.fromCharCode(b)
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function base64UrlToBytes(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/')
  const pad = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4))
  const bin = atob(padded + pad)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}
