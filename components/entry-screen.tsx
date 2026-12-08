import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { CommentLink, CommentLinkFallback } from "@/components/comment-link"
import { CommentsFallback } from "@/components/comment-thread"
import { LikeButtonFallback } from "@/components/like-button"
import { LiveComments } from "@/components/live-comments"
import { LiveLike } from "@/components/live-like"
import { formatDate } from "@/lib/format"
import { getEntriesByKind, getEntry } from "@/lib/content"
import { kindMeta } from "@/lib/kinds"
import type { Block, Entry, Kind } from "@/lib/types"

const statusLabel = {
  shipped: "Shipped",
  "in progress": "In progress",
  shelved: "Shelved",
} as const

export function EntryRouteFallback() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-20 pt-16">
      <p className="font-serif text-4xl tracking-[-0.03em] text-ink-soft">
        Opening the note…
      </p>
    </div>
  )
}

export async function EntryRoute({
  kind,
  params,
}: {
  kind: Kind
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <EntryScreen kind={kind} slug={slug} />
}

export function EntryScreen({ kind, slug }: { kind: Kind; slug: string }) {
  const entry = getEntry(kind, slug)
  if (!entry) notFound()

  const meta = kindMeta[kind]
  const siblings = getEntriesByKind(kind)
  const index = siblings.findIndex((item) => item.slug === entry.slug)
  const newer = index > 0 ? siblings[index - 1] : undefined
  const older = index >= 0 ? siblings[index + 1] : undefined

  return (
    <article className="mx-auto w-full max-w-5xl px-5 pb-20 pt-14 sm:pt-16">
      <div className="max-w-2xl">
        <Link
          href={meta.href}
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft hover:text-ink"
        >
          ← {meta.plural}
        </Link>
        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          <span className={`size-1.5 rounded-full ${meta.dot}`} aria-hidden />
          <span>{meta.label}</span>
          <span aria-hidden>·</span>
          <time dateTime={entry.date}>{formatDate(entry.date)}</time>
          {entry.status ? (
            <>
              <span aria-hidden>·</span>
              <span>{statusLabel[entry.status]}</span>
            </>
          ) : null}
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">
          {entry.title}
        </h1>
        <p className="mt-6 text-xl leading-8 text-ink-soft">{entry.summary}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Suspense fallback={<LikeButtonFallback size="full" />}>
            <LiveLike slug={entry.slug} size="full" />
          </Suspense>
          <Suspense fallback={<CommentLinkFallback />}>
            <CommentLink slug={entry.slug} href={`${meta.href}/${entry.slug}`} />
          </Suspense>
        </div>

        {entry.links && entry.links.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {entry.links.map((link) => (
              <li key={link.href}>
                <ExternalOrInternal link={link} />
              </li>
            ))}
          </ul>
        ) : null}

        <Blocks blocks={entry.body} />

        {entry.tags.length > 0 ? (
          <ul className="mt-10 flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <li
                key={tag}
                className="border border-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <Suspense fallback={<CommentsFallback />}>
          <LiveComments slug={entry.slug} />
        </Suspense>
      </div>

      {older || newer ? (
        <nav className="mt-16 grid gap-8 border-t border-line pt-6 sm:grid-cols-2">
          {older ? (
            <Neighbor
              label="Older"
              entry={older}
              href={`${meta.href}/${older.slug}`}
            />
          ) : (
            <span />
          )}
          {newer ? (
            <Neighbor
              label="Newer"
              entry={newer}
              href={`${meta.href}/${newer.slug}`}
              align="end"
            />
          ) : null}
        </nav>
      ) : null}
    </article>
  )
}

function Neighbor({
  label,
  entry,
  href,
  align = "start",
}: {
  label: string
  entry: Entry
  href: string
  align?: "start" | "end"
}) {
  return (
    <Link
      href={href}
      className={`group ${align === "end" ? "sm:text-right" : ""}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        {label}
      </span>
      <span className="mt-2 block font-serif text-2xl leading-tight tracking-[-0.02em] group-hover:text-wax">
        {entry.title}
      </span>
    </Link>
  )
}

function ExternalOrInternal({
  link,
}: {
  link: { label: string; href: string }
}) {
  const className =
    "underline decoration-line underline-offset-4 hover:decoration-wax"
  if (link.href.startsWith("http")) {
    return (
      <a href={link.href} className={className} target="_blank" rel="noreferrer">
        {link.label}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  )
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="mt-10 space-y-5 text-lg leading-8">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2
              key={index}
              className="pt-4 font-serif text-3xl leading-tight tracking-[-0.02em]"
            >
              {block.text}
            </h2>
          )
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5 marker:text-wax">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="border-l-2 border-wax pl-4 font-serif text-2xl italic leading-snug"
            >
              {block.text}
            </blockquote>
          )
        }
        return <p key={index}>{block.text}</p>
      })}
    </div>
  )
}
