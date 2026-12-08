import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

export const SESSION_MAX_AGE = 12 * 60 * 60

type Credentials = { slug: string; password: string; secret: string }

function signature({ slug, password, secret }: Credentials, payload: string) {
  return createHmac('sha256', secret)
    .update(JSON.stringify(['edition-session:v2', slug, password, payload]))
    .digest('hex')
}

export function issueSession(credentials: Credentials, now = Date.now()) {
  const expires = Math.floor(now / 1000) + SESSION_MAX_AGE
  const payload = `${expires}.${randomBytes(16).toString('hex')}`
  return `${payload}.${signature(credentials, payload)}`
}

export function validSession(token: string, credentials: Credentials, now = Date.now()) {
  const parts = /^(\d{10})\.([a-f0-9]{32})\.([a-f0-9]{64})$/.exec(token)
  if (!parts || parts[0] !== token || Number(parts[1]) <= Math.floor(now / 1000)) return false
  const expected = signature(credentials, `${parts[1]}.${parts[2]}`)
  return timingSafeEqual(Buffer.from(parts[3], 'hex'), Buffer.from(expected, 'hex'))
}
