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
