import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { BrandHub } from '@/components/brand-hub'
import { FIELDR_EDITION, PUBLIC_EDITION } from '@/lib/editions'

const edition = process.env.NODE_ENV === 'development' && process.env.BRAND_HUB_EDITOR_EDITION === 'fieldr'
  ? FIELDR_EDITION
  : PUBLIC_EDITION

// The Public Brand Hub is the default, open surface at `/`. It renders the same
// shared BrandHub as every other edition, trimmed to public-facing sections and
// content. It never references or links to the password-protected editions.
export const metadata: Metadata = {
  title: edition.meta.title,
  description: edition.meta.description,
}

export default function Home() {
  if (edition === FIELDR_EDITION) redirect('/fieldr')
  return <BrandHub edition={PUBLIC_EDITION} />
}
