/**
 * Resource Center catalogue.
 *
 * One list of every downloadable or linkable resource a partner can use,
 * borrowed from the Template Hub model: each entry points at the CURRENT
 * approved version, carries a version/revision label, and can be requested in a
 * customised version. Previous versions are flagged `archived` instead of being
 * deleted, so they stay findable in the Archive view without being mistaken for
 * the live file.
 *
 * Editing rules
 * - Never inline a URL in a component; every link lives here (or in
 *   lib/assets.ts, which this file reuses for the shared asset packs).
 * - Leave `url` empty for anything not published yet: the card renders as
 *   "Coming soon" with the `eta` text instead of a broken button.
 * - `editions` limits an entry to specific edition slugs (e.g. Fieldr
 *   co-branded pieces). Omit it to show the entry in every edition that renders
 *   the Resource Center.
 * - To replace a file with a new revision: copy the old entry, set
 *   `archived: true` on the copy, then update `url` and `version` on the live
 *   entry.
 */

import { ASSET_LINKS } from '@/lib/assets'

export type ResourceCategory =
  | 'logos'
  | 'sales-sheets'
  | 'brochures'
  | 'promo-videos'
  | 'installation-videos'
  | 'technical'
  | 'education'
  | 'digital-tools'
  | 'media'

export type ResourceLine =
  | 'at-sports'
  | 'acrytech'
  | 'cushionx'
  | 'faultline'
  | 'rollx'

export type ResourceKind = 'download' | 'video' | 'tool' | 'page'

export type Resource = {
  id: string
  title: string
  description: string
  category: ResourceCategory
  line: ResourceLine
  kind: ResourceKind
  /** File format(s) or medium, e.g. "PDF", "SVG · PNG · EPS", "Web tool". */
  format: string
  /** Revision label shown on the card, e.g. "Rev. 11/2026" or "V. 1.0". */
  version?: string
  /** Live link. Empty = not published yet (renders as Coming soon). */
  url?: string
  /** Shown on Coming soon cards, e.g. "Weeks 2–3". */
  eta?: string
  /** True for partner co-branded pieces. */
  coBranded?: boolean
  /** Limit to these edition slugs. Omit = every edition. */
  editions?: string[]
  /** Previous version kept for reference; shown only in the Archive view. */
  archived?: boolean
}

export const RESOURCE_CATEGORIES: {
  id: ResourceCategory
  label: string
  blurb: string
}[] = [
  {
    id: 'logos',
    label: 'Logos',
    blurb: 'Corporate, product line and partner lockups.',
  },
  {
    id: 'sales-sheets',
    label: 'Sales Sheets',
    blurb: 'One-page product overviews for buyers.',
  },
  {
    id: 'brochures',
    label: 'Brochures',
    blurb: 'Multi-page product and market brochures.',
  },
  {
    id: 'promo-videos',
    label: 'Promo Videos',
    blurb: 'Brand and product videos for social, events and presentations.',
  },
  {
    id: 'installation-videos',
    label: 'Installation Videos',
    blurb: 'Step-by-step application and installation guidance.',
  },
  {
    id: 'technical',
    label: 'Technical Documents',
    blurb: 'TDS, specifications, submittals and test data.',
  },
  {
    id: 'education',
    label: 'Educational Library',
    blurb: 'Training, construction and court-care guides.',
  },
  {
    id: 'digital-tools',
    label: 'Website & Digital Tools',
    blurb: 'Interactive tools for planning, color and estimating.',
  },
  {
    id: 'media',
    label: 'Media Assets',
    blurb: 'Photography, color charts, social and press materials.',
  },
]

export const RESOURCE_LINES: { id: ResourceLine; label: string }[] = [
  { id: 'at-sports', label: 'AT Sports' },
  { id: 'acrytech', label: 'Acrytech' },
  { id: 'cushionx', label: 'CushionX' },
  { id: 'faultline', label: 'Faultline' },
  { id: 'rollx', label: 'RollX' },
]

/** Where "Request a version" sends partner requests. */
export const RESOURCE_REQUEST_EMAIL = 'malory@atsports.com'

/** Treat the shared-config placeholder as "not published". */
function live(url: string | undefined): string | undefined {
  return url && url !== 'DROPBOX_LINK_HERE' ? url : undefined
}

const FIELDR = ['fieldr']

export const RESOURCES: Resource[] = [
  /* ------------------------------- Logos -------------------------------- */
  {
    id: 'logo-pack',
    title: 'AT Sports Logo Pack',
    description:
      'Corporate logo and the Division of AT Sports tag in full color, black and reversed white.',
    category: 'logos',
    line: 'at-sports',
    kind: 'download',
    format: 'SVG · PNG · EPS',
    url: live(ASSET_LINKS.logoPack),
  },
  {
    id: 'product-line-logos',
    title: 'Product Line Logos',
    description:
      'Acrytech, CushionX, Faultline and RollX logos and product + tag lockups in every approved version.',
    category: 'logos',
    line: 'at-sports',
    kind: 'download',
    format: 'SVG · PNG · EPS',
    url: live(ASSET_LINKS.logoPack),
  },
  {
    id: 'fieldr-cobrand-lockup',
    title: 'Fieldr + AT Sports Partner Lockup',
    description:
      'Approved side-by-side lockup for co-branded materials, with clear-space and sizing rules.',
    category: 'logos',
    line: 'at-sports',
    kind: 'download',
    format: 'SVG · PNG',
    coBranded: true,
    editions: FIELDR,
    eta: 'Week 1',
  },

  /* ---------------------------- Sales sheets ---------------------------- */
  {
    id: 'sheet-rollx',
    title: 'Sales Sheet – RollX',
    description:
      'The portable court system: build, uses, court options and why RollX.',
    category: 'sales-sheets',
    line: 'rollx',
    kind: 'download',
    format: 'PDF',
    version: 'Rev. 11/2026',
  },
  {
    id: 'sheet-acrytech-fieldr',
    title: 'Sales Sheet – Acrytech (Fieldr)',
    description:
      'Co-branded Fieldr + AT Sports sheet in metric units for India and the Middle East.',
    category: 'sales-sheets',
    line: 'acrytech',
    kind: 'download',
    format: 'PDF',
    coBranded: true,
    editions: FIELDR,
    eta: 'Weeks 2–3',
  },
  {
    id: 'sheet-cushionx-fieldr',
    title: 'Sales Sheet – CushionX (Fieldr)',
    description:
      'Co-branded Fieldr + AT Sports sheet in metric units for India and the Middle East.',
    category: 'sales-sheets',
    line: 'cushionx',
    kind: 'download',
    format: 'PDF',
    coBranded: true,
    editions: FIELDR,
    eta: 'Weeks 2–3',
  },
  {
    id: 'sheet-faultline-fieldr',
    title: 'Sales Sheet – Faultline (Fieldr)',
    description:
      'Co-branded Fieldr + AT Sports sheet for repair and maintenance programs.',
    category: 'sales-sheets',
    line: 'faultline',
    kind: 'download',
    format: 'PDF',
    coBranded: true,
    editions: FIELDR,
    eta: 'Weeks 2–3',
  },
  {
    id: 'sheet-rollx-fieldr',
    title: 'Sales Sheet – RollX (Fieldr)',
    description:
      'Co-branded Fieldr + AT Sports sheet for events, tournaments and pop-up courts.',
    category: 'sales-sheets',
    line: 'rollx',
    kind: 'download',
    format: 'PDF',
    coBranded: true,
    editions: FIELDR,
    eta: 'Weeks 2–3',
  },

  /* ------------------------------ Brochures ----------------------------- */
  {
    id: 'brochure-tennis',
    title: 'Tennis Hard Court Brochure – Acrytech',
    description:
      'Acrytech tennis hard court systems from surface preparation to final color.',
    category: 'brochures',
    line: 'acrytech',
    kind: 'download',
    format: 'PDF',
    version: 'Rev. 11/2026',
  },
  {
    id: 'brochure-pickleball',
    title: 'Pickleball Courts Brochure',
    description:
      'Pickleball surfacing options across Acrytech, CushionX and RollX.',
    category: 'brochures',
    line: 'at-sports',
    kind: 'download',
    format: 'PDF',
    version: 'Rev. 11/2026',
  },
  {
    id: 'brochure-8page-fieldr',
    title: 'AT Sports Product Brochure (Fieldr)',
    description:
      'The 8-page Acrytech, CushionX and RollX brochure, co-branded for Fieldr.',
    category: 'brochures',
    line: 'at-sports',
    kind: 'download',
    format: 'PDF',
    coBranded: true,
    editions: FIELDR,
    eta: 'Weeks 3–4',
  },
  {
    id: 'overview-deck',
    title: 'AT Sports Company Overview Deck',
    description:
      'Who AT Sports is, how we manufacture, and the full product family.',
    category: 'brochures',
    line: 'at-sports',
    kind: 'page',
    format: 'Web presentation',
    url: 'https://atsports.com/surfaces-that-power-the-game/',
  },

  /* ---------------------------- Promo videos ---------------------------- */
  {
    id: 'video-channel',
    title: 'AT Sports Video Channel',
    description:
      'Brand, product and project videos approved for sharing and embedding.',
    category: 'promo-videos',
    line: 'at-sports',
    kind: 'video',
    format: 'YouTube',
    url: 'https://www.youtube.com/@ATSports_95',
  },
  {
    id: 'video-rollx-promo',
    title: 'RollX Promo – "Drop the Court"',
    description:
      'A 55-second RollX promo for social, events and sales presentations.',
    category: 'promo-videos',
    line: 'rollx',
    kind: 'video',
    format: 'MP4 · 16:9 and 9:16',
    eta: 'Coming soon',
  },

  /* ------------------------- Installation videos ------------------------ */
  {
    id: 'install-guides',
    title: 'Product Installation Guides',
    description:
      'Application and installation guidance for every AT Sports product line.',
    category: 'installation-videos',
    line: 'at-sports',
    kind: 'page',
    format: 'Web · Video · PDF',
    url: 'https://atsports.com/productinstallationguide/',
  },
  {
    id: 'install-cushionx',
    title: 'CushionX Installation Video',
    description: 'Laying, adhering and coating CushionX rubber rolls.',
    category: 'installation-videos',
    line: 'cushionx',
    kind: 'video',
    format: 'MP4',
    eta: 'With product training',
  },
  {
    id: 'install-rollx',
    title: 'RollX Court Setup Video',
    description: 'Rolling out, joining and lining a RollX court on site.',
    category: 'installation-videos',
    line: 'rollx',
    kind: 'video',
    format: 'MP4',
    eta: 'With product training',
  },

  /* ------------------------- Technical documents ------------------------ */
  {
    id: 'tds-rollx',
    title: 'TDS – RollX',
    description: 'Technical data sheet for the RollX portable court system.',
    category: 'technical',
    line: 'rollx',
    kind: 'download',
    format: 'PDF',
    version: 'V. 1.0',
  },
  {
    id: 'documents-library',
    title: 'Technical Documents Library',
    description:
      'TDS, SDS and product documents for every line on atsports.com.',
    category: 'technical',
    line: 'at-sports',
    kind: 'page',
    format: 'Web · PDF',
    url: 'https://atsports.com/documents/',
  },
  {
    id: 'spec-acrytech',
    title: 'Acrytech General Specification Package',
    description:
      'Submittal-ready specification with no installer or project named, for tenders.',
    category: 'technical',
    line: 'acrytech',
    kind: 'download',
    format: 'PDF',
    eta: 'Weeks 1–2',
  },
  {
    id: 'spec-cushionx',
    title: 'CushionX General Specification Package',
    description:
      'Submittal-ready specification with test data and warranty, for tenders.',
    category: 'technical',
    line: 'cushionx',
    kind: 'download',
    format: 'PDF',
    eta: 'Weeks 1–2',
  },
  {
    id: 'solar-reflectance',
    title: 'Solar Reflectance Test Results',
    description:
      'Solar reflectance data for Acrytech colors, useful for hot-climate projects.',
    category: 'technical',
    line: 'acrytech',
    kind: 'page',
    format: 'Web',
    url: 'https://atsports.com/solar-reflectance-test/',
  },

  /* ------------------------- Educational library ------------------------ */
  {
    id: 'pro-standard',
    title: 'The Pro Standard',
    description:
      'What professional-grade courts require, and how AT Sports meets it.',
    category: 'education',
    line: 'at-sports',
    kind: 'page',
    format: 'Web',
    url: 'https://atsports.com/theprostandard/',
  },
  {
    id: 'construction-guide',
    title: 'Sport Court Construction Guide',
    description:
      'Asphalt and concrete bases, primers and sealers, resurfacers and cushion systems.',
    category: 'education',
    line: 'at-sports',
    kind: 'download',
    format: 'PDF',
    eta: 'With product training',
  },
  {
    id: 'cushionx-training',
    title: 'CushionX Rubber Rolls Training Guide',
    description: 'Training guide for 4 mm, 6 mm and 8 mm CushionX systems.',
    category: 'education',
    line: 'cushionx',
    kind: 'download',
    format: 'PDF',
    eta: 'With product training',
  },
  {
    id: 'court-care',
    title: 'Court Care & Maintenance Guide',
    description:
      'Owner guidance on cleaning, inspection and resurfacing cycles, with Faultline repair.',
    category: 'education',
    line: 'faultline',
    kind: 'download',
    format: 'PDF',
    eta: 'Days 31–60',
  },

  /* ----------------------- Website & digital tools ---------------------- */
  {
    id: 'court-designer',
    title: 'Court Designer',
    description: 'Design court colors and layouts and share the result.',
    category: 'digital-tools',
    line: 'acrytech',
    kind: 'tool',
    format: 'Web tool',
    url: 'https://atsports.com/court-designer/',
  },
  {
    id: 'project-calculator',
    title: 'Project Calculator',
    description: 'Estimate product quantities for a court project.',
    category: 'digital-tools',
    line: 'acrytech',
    kind: 'tool',
    format: 'Web tool',
    url: 'https://atsports.com/paint-calculator/',
  },
  {
    id: 'color-options',
    title: 'Color Options',
    description: 'The full Acrytech color range for specification meetings.',
    category: 'digital-tools',
    line: 'acrytech',
    kind: 'tool',
    format: 'Web',
    url: 'https://atsports.com/color-options/',
  },
  {
    id: 'court-gallery',
    title: 'Court Gallery',
    description: 'Completed AT Sports courts to show buyers what is possible.',
    category: 'digital-tools',
    line: 'at-sports',
    kind: 'page',
    format: 'Web',
    url: 'https://atsports.com/court-gallery/',
  },
  {
    id: 'listing-copy-pack',
    title: 'Fieldr Marketplace Listing Pack',
    description:
      'Approved product names, descriptions, specs, FAQs and images for each Fieldr listing.',
    category: 'digital-tools',
    line: 'at-sports',
    kind: 'download',
    format: 'DOCX · Images',
    coBranded: true,
    editions: FIELDR,
    eta: 'Week 1',
  },

  /* ---------------------------- Media assets ---------------------------- */
  {
    id: 'marketing-media',
    title: 'Marketing Media Library',
    description:
      'Approved product photography, installation imagery and branded video files.',
    category: 'media',
    line: 'at-sports',
    kind: 'download',
    format: 'JPG · PNG · MP4',
    url: live(ASSET_LINKS.productLineAssets),
  },
  {
    id: 'color-charts',
    title: 'Acrytech Color Charts',
    description: 'Official coating color specifications for print and digital.',
    category: 'media',
    line: 'acrytech',
    kind: 'download',
    format: 'PDF · Swatches',
    url: live(ASSET_LINKS.colorSwatches),
  },
  {
    id: 'social-launch-pack',
    title: 'Launch Social Pack (Fieldr)',
    description:
      'Launch announcement graphics and starter posts for LinkedIn and Instagram.',
    category: 'media',
    line: 'at-sports',
    kind: 'download',
    format: 'PNG · MP4',
    coBranded: true,
    editions: FIELDR,
    eta: 'Weeks 2–3',
  },
  {
    id: 'press-release',
    title: 'Press Release – AT Sports Appoints Fieldr',
    description: 'Joint announcement, approved by both companies.',
    category: 'media',
    line: 'at-sports',
    kind: 'download',
    format: 'DOCX',
    coBranded: true,
    editions: FIELDR,
    eta: 'When the agreement is signed',
  },
]

/** Resources visible to an edition (live and archived). */
export function resourcesForEdition(slug: string | null): Resource[] {
  return RESOURCES.filter(
    (r) => !r.editions || (slug !== null && r.editions.includes(slug)),
  )
}
