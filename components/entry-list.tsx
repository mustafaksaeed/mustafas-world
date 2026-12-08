import Link from "next/link"
import { Suspense } from "react"
import { CommentLink, CommentLinkFallback } from "@/components/comment-link"
import { LikeButtonFallback } from "@/components/like-button"
import { LiveLike } from "@/components/live-like"
import { formatDate } from "@/lib/format"
import { kindMeta } from "@/lib/kinds"
import type { Entry } from "@/lib/types"

export function EntryList({
  entries,
  showKind = false,
  heading = "h2",
}: {
  entries: Entry[]
  showKind?: boolean
  heading?: "h2" | "h3"
}) {
  if (entries.length === 0) return null

  return (
    <ul>
      {entries.map((entry) => {
        const meta = kindMeta[entry.kind]
        return (
          <li key={entry.slug} className="border-t border-line">
            <div className="flex items-start justify-between gap-4 py-6 sm:gap-8">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
                  <span className={`size-1.5 rounded-full ${meta.dot}`} aria-hidden />
                  {showKind ? (
                    <Link href={meta.href} className="hover:text-ink">
                      {meta.label}
                    </Link>
                  ) : (
                    <span>{meta.label}</span>
                  )}
                  <span aria-hidden>·</span>
                  <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                  {entry.status ? (
                    <>
                      <span aria-hidden>·</span>
                      <span>{statusLabel[entry.status]}</span>
                    </>
                  ) : null}
                </p>
                <Title
                  as={heading}
                  className="mt-2 font-serif text-[1.7rem] leading-tight tracking-[-0.02em]"
                >
                  <Link
                    href={`${meta.href}/${entry.slug}`}
                    className="hover:text-wax"
                  >
                    {entry.title}
                  </Link>
                </Title>
                <p className="mt-2 max-w-xl text-ink-soft">{entry.summary}</p>
                <p className="mt-3">
                  <Suspense fallback={<CommentLinkFallback />}>
                    <CommentLink
                      slug={entry.slug}
                      href={`${meta.href}/${entry.slug}`}
                    />
                  </Suspense>
                </p>
              </div>
              <div className="shrink-0 pt-1">
                <Suspense fallback={<LikeButtonFallback />}>
                  <LiveLike slug={entry.slug} />
                </Suspense>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Title({
  as,
  className,
  children,
}: {
  as: "h2" | "h3"
  className: string
  children: React.ReactNode
}) {
  const Tag = as
  return <Tag className={className}>{children}</Tag>
}

const statusLabel = {
  shipped: "Shipped",
  "in progress": "In progress",
  shelved: "Shelved",
} as const
