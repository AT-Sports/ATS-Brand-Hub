import type { Metadata } from 'next'
import { BrandHub } from '@/components/brand-hub'
import { EditionAccessScreen } from '@/components/edition-access-screen'
import { FIELDR_EDITION } from '@/lib/editions'
import { isEditionUnlocked } from '@/lib/edition-access'

// The Fieldr (India & Middle East) edition, served at /fieldr. Password
// protected with its own credential (FIELDR_ACCESS_PASSWORD). Renders the shared
// BrandHub with the Resource Center in place of the Asset Library.
export const metadata: Metadata = {
  title: FIELDR_EDITION.meta.title,
  description: FIELDR_EDITION.meta.description,
}

export default async function FieldrBrandHub() {
  const unlocked = await isEditionUnlocked(FIELDR_EDITION)
  if (!unlocked) return <EditionAccessScreen slug="fieldr" />
  return <BrandHub edition={FIELDR_EDITION} />
}
