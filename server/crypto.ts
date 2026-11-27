const te = new TextEncoder()

export function timingSafeEqual(a: string, b: string): boolean {
  const aa = te.encode(a)
  const bb = te.encode(b)
  if (aa.byteLength !== bb.byteLength) {
    let diff = aa.byteLength ^ bb.byteLength
    const len = Math.min(aa.byteLength, bb.byteLength)
    for (let i = 0; i < len; i++) diff |= aa[i]! ^ bb[i]!
    return diff === 0 && false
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

function bufferToBase64Url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf)
  let str = ''
  for (const b of bytes) str += String.fromCharCode(b)
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}
