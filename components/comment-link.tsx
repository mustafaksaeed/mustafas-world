import Link from "next/link"
import { connection } from "next/server"
import { formatComments } from "@/lib/format"
import { getComments } from "@/lib/comments"

export async function CommentLink({
  slug,
  href,
}: {
  slug: string
  href: string
}) {
  await connection()
  const count = getComments(slug).length

  return (
    <Link
      href={`${href}#comments`}
      className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft hover:text-ink"
    >
      {formatComments(count)}
    </Link>
  )
}

export function CommentLinkFallback() {
  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
      Comments
    </span>
  )
}
