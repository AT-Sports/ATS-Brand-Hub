import 'server-only'
import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'
import { headers } from 'next/headers'

// Increment and assign the original window's TTL atomically across instances.
const counterScript = `local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('EXPIRE', KEYS[1], 900) end; return n`

export async function editionAttempt(slug: string): Promise<'allow' | 'limited' | 'unavailable'> {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN
  const secret = process.env.BRAND_HUB_SESSION_SECRET
  if (!url?.startsWith('https://') || !token || !secret) return 'unavailable'

  // Only Vercel's overwritten source header is trusted; other hosts share a bucket.
  const ip = process.env.VERCEL === '1' ? (await headers()).get('x-vercel-forwarded-for')?.trim() : null
  const source = ip && isIP(ip) ? ip : 'shared'
  const key = createHmac('sha256', secret).update(JSON.stringify([slug, source])).digest('hex')
  try {
    const response = await fetch(url, {
      method: 'POST', cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(3000),
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(['EVAL', counterScript, 1, `brandhub:login:${key}`]),
    })
    if (!response.ok) return 'unavailable'
    const { result } = await response.json()
    if (!Number.isSafeInteger(result) || result < 1) return 'unavailable'
    return result <= 10 ? 'allow' : 'limited'
  } catch {
    return 'unavailable'
  }
}
