import 'server-only'

import { cookies } from 'next/headers'
import { createHash, timingSafeEqual } from 'node:crypto'
import type { Edition } from '@/lib/editions'
import { issueSession, validSession, SESSION_MAX_AGE } from '@/lib/edition-session'

const cookieName = (slug: string) => `atsh_access_${slug}`

function credentials(edition: Edition) {
  const password = edition.passwordEnvVar && process.env[edition.passwordEnvVar]
  const secret = process.env.BRAND_HUB_SESSION_SECRET
  if (!edition.slug || !password || !secret) return null
  return { slug: edition.slug, password, secret }
}

export function isEditionProtected(edition: Edition): boolean {
  return Boolean(edition.passwordEnvVar)
}

export async function isEditionUnlocked(edition: Edition): Promise<boolean> {
  if (!isEditionProtected(edition)) return true
  const config = credentials(edition)
  if (!config) return false
  const token = (await cookies()).get(cookieName(config.slug))?.value
  return !!token && validSession(token, config)
}

export function verifyEditionPassword(edition: Edition, password: string): boolean {
  const config = credentials(edition)
  if (!config) return false
  const digest = (value: string) => createHash('sha256').update(value).digest()
  return timingSafeEqual(digest(password), digest(config.password))
}

export async function unlockEdition(edition: Edition): Promise<void> {
  const config = credentials(edition)
  if (!config) throw new Error('Edition access is unavailable.')
  const store = await cookies()
  store.set(cookieName(config.slug), issueSession(config), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })
}
