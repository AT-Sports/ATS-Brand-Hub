'use client'

import { useMemo, useState } from 'react'
import {
  Archive,
  ArrowUpRight,
  BookOpen,
  Clock,
  Download,
  FileText,
  Film,
  Images,
  LayoutGrid,
  MonitorSmartphone,
  Newspaper,
  PlayCircle,
  Search,
  Send,
  Wrench,
} from 'lucide-react'
import { Section, SectionHeading } from '@/components/section'
import { cn } from '@/lib/utils'
import type { Edition } from '@/lib/editions'
import {
  RESOURCE_CATEGORIES,
  RESOURCE_LINES,
  RESOURCE_REQUEST_EMAIL,
  resourcesForEdition,
  type Resource,
  type ResourceCategory,
  type ResourceLine,
} from '@/lib/resources'

const CATEGORY_ICONS: Record<
  ResourceCategory,
  React.ComponentType<{ className?: string }>
> = {
  logos: Images,
  'sales-sheets': FileText,
  brochures: Newspaper,
  'promo-videos': PlayCircle,
  'installation-videos': Film,
  technical: Wrench,
  education: BookOpen,
  'digital-tools': MonitorSmartphone,
  media: LayoutGrid,
}

const LINE_LOGO: Record<ResourceLine, string> = {
  'at-sports': 'at-sports-white.svg',
  acrytech: 'acrytech-white.svg',
  cushionx: 'cushionx-white.svg',
  faultline: 'faultline-white.svg',
  rollx: 'rollx-white.svg',
}

const LINE_LABEL = Object.fromEntries(
  RESOURCE_LINES.map((l) => [l.id, l.label]),
) as Record<ResourceLine, string>

const CATEGORY_LABEL = Object.fromEntries(
  RESOURCE_CATEGORIES.map((c) => [c.id, c.label]),
) as Record<ResourceCategory, string>

function actionLabel(r: Resource) {
  switch (r.kind) {
    case 'video':
      return 'Watch'
    case 'tool':
      return 'Open tool'
    case 'page':
      return 'Open'
    default:
      return 'Download'
  }
}

/**
 * "Request a version" — the Template Hub's prefilled request, adapted for
 * partners who do not edit in Claude. Opens an email to AT Sports Marketing
 * with the resource and the fields we need already laid out.
 */
function requestHref(r: Resource, partnerName: string) {
  const subject = `Resource request: ${r.title} (${partnerName})`
  const body = [
    `Resource: ${r.title}`,
    `Product line: ${LINE_LABEL[r.line]}`,
    `Current version: ${r.version ?? 'Latest'}`,
    '',
    'What I need (edits, project or vendor name, logo):',
    '',
    'Language (English / Hindi / Arabic / other):',
    'Units (metric / imperial):',
    'Format and quantity:',
    'Needed by:',
    '',
    `Requested by: ${partnerName}`,
  ].join('\n')
  return `mailto:${RESOURCE_REQUEST_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`
}

function Chip({
  active,
  onClick,
  children,
  count,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
  count?: number
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
        active
          ? 'border-sky bg-sky text-white'
          : 'border-border bg-card text-slate hover:border-sky/60 hover:text-navy',
      )}
    >
      {children}
      {typeof count === 'number' && (
        <span
          className={cn(
            'font-mono text-[10px]',
            active ? 'text-white/80' : 'text-steel',
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
}

function ResourceCard({
  resource: r,
  partnerName,
}: {
  resource: Resource
  partnerName: string
}) {
  const Icon = CATEGORY_ICONS[r.category]
  const isLive = Boolean(r.url)
  // A published version with no link yet is an upload gap, not a future piece.
  const pendingLabel = r.version ? 'Upload pending' : r.eta ?? 'Coming soon'

  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-md border bg-card transition-colors',
        r.archived ? 'border-border opacity-70' : 'border-border hover:border-sky/50',
      )}
    >
      {/* Thumbnail plate: reversed product-line mark on Navy, per logo rules */}
      <div className="relative flex aspect-[16/9] items-center justify-center border-b border-border bg-navy p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/logos/${LINE_LOGO[r.line]}`}
          alt=""
          aria-hidden
          className="max-h-10 max-w-[60%] object-contain opacity-90"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
          <Icon className="size-3" />
          {CATEGORY_LABEL[r.category]}
        </span>
        {r.coBranded && (
          <span className="absolute top-3 right-3 rounded-full bg-sky px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white uppercase">
            Co-branded
          </span>
        )}
        {r.archived && (
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white uppercase">
            <Archive className="size-3" />
            Archived
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-widest text-sky uppercase">
            {LINE_LABEL[r.line]}
          </span>
          {r.version && (
            <span className="font-mono text-[11px] text-slate">{r.version}</span>
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-base leading-snug font-semibold text-navy">
            {r.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
            {r.description}
          </p>
        </div>
        <p className="text-xs text-slate">{r.format}</p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {isLive ? (
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-sky px-3 text-sm font-medium text-white transition-colors hover:bg-sky/85"
            >
              {r.kind === 'download' ? (
                <Download className="size-4" />
              ) : (
                <ArrowUpRight className="size-4" />
              )}
              {actionLabel(r)}
            </a>
          ) : (
            <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-slate">
              <Clock className="size-4" />
              {pendingLabel}
            </span>
          )}
          {!r.archived && r.kind !== 'tool' && r.kind !== 'page' && (
            <a
              href={requestHref(r, partnerName)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-ink/90 transition-colors hover:border-sky/60 hover:text-navy"
            >
              <Send className="size-4" />
              Request a version
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function ResourceCenter({ edition }: { edition: Edition }) {
  const all = useMemo(() => resourcesForEdition(edition.slug), [edition.slug])
  const [category, setCategory] = useState<ResourceCategory | 'all'>('all')
  const [line, setLine] = useState<ResourceLine | 'all'>('all')
  const [query, setQuery] = useState('')
  const [showArchive, setShowArchive] = useState(false)

  const pool = all.filter((r) => Boolean(r.archived) === showArchive)

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: pool.length }
    for (const r of pool) c[r.category] = (c[r.category] ?? 0) + 1
    return c
  }, [pool])

  const q = query.trim().toLowerCase()
  const visible = pool.filter(
    (r) =>
      (category === 'all' || r.category === category) &&
      (line === 'all' || r.line === line) &&
      (!q ||
        `${r.title} ${r.description} ${r.format} ${LINE_LABEL[r.line]}`
          .toLowerCase()
          .includes(q)),
  )

  const activeBlurb =
    category === 'all'
      ? null
      : RESOURCE_CATEGORIES.find((c) => c.id === category)?.blurb

  return (
    <Section id="resources">
      <SectionHeading
        eyebrow="Resource Center"
        title="Resource Center"
        intro="Every approved logo, sales sheet, brochure, video, technical document and tool in one place. Each card opens the current version, so download fresh every time rather than reusing old copies."
      />

      {/* How it works — the Template Hub's three-step model for partners */}
      <ol className="mb-10 grid gap-4 sm:grid-cols-3">
        {[
          {
            title: 'Find it',
            body: 'Filter by type or product line, or search by name.',
          },
          {
            title: 'Always current',
            body: 'Cards open the latest approved version. Older versions move to the Archive.',
          },
          {
            title: 'Need a version?',
            body: 'Use Request a version for co-branding, a project name, translation or metric units.',
          },
        ].map((step, i) => (
          <li
            key={step.title}
            className="flex gap-3 rounded-md border border-border bg-card p-4"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sky font-mono text-xs font-semibold text-white">
              {i + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-navy">{step.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Controls */}
      <div className="mb-6 flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">Search resources</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search resources"
              className="h-9 w-full rounded-lg border border-border bg-card pr-3 pl-9 text-sm text-ink placeholder:text-slate focus-visible:border-sky focus-visible:outline-none"
            />
          </label>
          <Chip
            active={showArchive}
            onClick={() => setShowArchive((v) => !v)}
          >
            <Archive className="size-3.5" />
            {showArchive ? 'Back to current' : 'Archive'}
          </Chip>
        </div>

        <div
          role="group"
          aria-label="Resource type"
          className="flex flex-wrap gap-2"
        >
          <Chip
            active={category === 'all'}
            onClick={() => setCategory('all')}
            count={counts.all}
          >
            All
          </Chip>
          {RESOURCE_CATEGORIES.map((c) => (
            <Chip
              key={c.id}
              active={category === c.id}
              onClick={() => setCategory(c.id)}
              count={counts[c.id] ?? 0}
            >
              {c.label}
            </Chip>
          ))}
        </div>

        <div
          role="group"
          aria-label="Product line"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 font-mono text-[11px] tracking-widest text-slate uppercase">
            Product line
          </span>
          <Chip active={line === 'all'} onClick={() => setLine('all')}>
            All
          </Chip>
          {RESOURCE_LINES.map((l) => (
            <Chip
              key={l.id}
              active={line === l.id}
              onClick={() => setLine(l.id)}
            >
              {l.label}
            </Chip>
          ))}
        </div>

        {activeBlurb && <p className="text-sm text-slate">{activeBlurb}</p>}
      </div>

      {/* Results */}
      {visible.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((r) => (
            <ResourceCard
              key={r.id}
              resource={r}
              partnerName={edition.partnerName}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-border p-10 text-center">
          <p className="text-sm font-semibold text-navy">
            {showArchive ? 'Nothing archived yet' : 'No matching resources'}
          </p>
          <p className="mt-1 text-sm text-slate">
            {showArchive
              ? 'When a resource is updated, its previous version is kept here for reference.'
              : 'Try another filter, or ask us for what you need.'}
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-2 rounded-md border border-sky/40 bg-sky/5 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink/80">
          Can't find what you need, or something looks out of date?
        </p>
        <a
          href={`mailto:${RESOURCE_REQUEST_EMAIL}?subject=${encodeURIComponent(
            `Resource Center request (${edition.partnerName})`,
          )}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky underline underline-offset-2"
        >
          <Send className="size-4" />
          Ask AT Sports Marketing
        </a>
      </div>
    </Section>
  )
}
