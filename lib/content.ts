import { entries } from "@/content/entries"
import type { Entry, Kind } from "@/lib/types"

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function assertEntries(list: Entry[]) {
  const slugs = new Set<string>()
  for (const entry of list) {
    if (!slugPattern.test(entry.slug)) {
      throw new Error(
        `Slug "${entry.slug}" should be lowercase words separated by hyphens.`,
      )
    }
    if (slugs.has(entry.slug)) {
      throw new Error(`Duplicate slug "${entry.slug}".`)
    }
    slugs.add(entry.slug)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) {
      throw new Error(`Date for "${entry.slug}" should be YYYY-MM-DD.`)
    }
  }
}

assertEntries(entries)

export function getAllEntries() {
  return [...entries].sort((a, b) => {
    if (a.date === b.date) return a.title.localeCompare(b.title)
    return a.date < b.date ? 1 : -1
  })
}

export function getEntriesByKind(kind: Kind) {
  return getAllEntries().filter((entry) => entry.kind === kind)
}

export function getEntry(kind: Kind, slug: string) {
  return entries.find((entry) => entry.kind === kind && entry.slug === slug)
}

export function getEntryBySlug(slug: string) {
  return entries.find((entry) => entry.slug === slug)
}

export function getStaticParams(kind: Kind) {
  return getEntriesByKind(kind).map((entry) => ({ slug: entry.slug }))
}
