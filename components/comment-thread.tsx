"use client"

import { useRef, useState } from "react"
import { useFormStatus } from "react-dom"
import { addComment } from "@/app/actions"
import { formatWhen } from "@/lib/format"
import type { Comment } from "@/lib/comments"

export function CommentThread({
  slug,
  comments,
}: {
  slug: string
  comments: Comment[]
}) {
  const [extra, setExtra] = useState<Comment[]>([])
  const [error, setError] = useState("")
  const formRef = useRef<HTMLFormElement>(null)
  const visible = mergeComments(comments, extra)

  return (
    <section id="comments" className="mt-14 scroll-mt-24 border-t border-line pt-8">
      <h2 className="font-serif text-3xl tracking-[-0.02em]">Comments</h2>
      <p className="mt-2 text-ink-soft">
        No account. Leave a name, or post as Anonymous.
      </p>

      {visible.length === 0 ? (
        <p className="mt-6 text-ink-soft">No comments yet.</p>
      ) : (
        <ul className="mt-6">
          {visible.map((comment) => (
            <li key={comment.id} className="border-t border-line py-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
                <span className="text-ink">{comment.name}</span>
                <span aria-hidden> · </span>
                <time dateTime={comment.createdAt} suppressHydrationWarning>
                  {formatWhen(comment.createdAt)}
                </time>
              </p>
              <p className="mt-2 whitespace-pre-wrap leading-7">{comment.body}</p>
            </li>
          ))}
        </ul>
      )}

      <form
        ref={formRef}
        className="relative mt-8 space-y-4"
        action={async (formData) => {
          setError("")
          const result = await addComment(slug, formData)
          if (!result.ok) {
            setError(result.error)
            return
          }
          setExtra((current) =>
            current.some((comment) => comment.id === result.comment.id)
              ? current
              : [...current, result.comment],
          )
          formRef.current?.reset()
        }}
      >
        <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
          <label>
            Leave blank
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            Name
          </span>
          <input
            name="name"
            maxLength={40}
            placeholder="Anonymous"
            autoComplete="nickname"
            className="mt-2 w-full border border-line bg-paper px-3 py-2 text-ink outline-none placeholder:text-ink-soft/70 focus:border-wax"
          />
        </label>
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            Comment
          </span>
          <textarea
            name="body"
            required
            rows={4}
            maxLength={800}
            placeholder="What did this note bring up?"
            className="mt-2 w-full resize-y border border-line bg-paper px-3 py-2 text-ink outline-none placeholder:text-ink-soft/70 focus:border-wax"
          />
        </label>
        {error ? (
          <p role="alert" className="text-sm text-wax">
            {error}
          </p>
        ) : null}
        <SubmitComment />
      </form>
    </section>
  )
}

export function CommentsFallback() {
  return (
    <section id="comments" className="mt-14 scroll-mt-24 border-t border-line pt-8">
      <h2 className="font-serif text-3xl tracking-[-0.02em]">Comments</h2>
      <p className="mt-3 text-ink-soft">Loading comments…</p>
    </section>
  )
}

function SubmitComment() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center rounded-full border border-ink bg-ink px-4 text-sm text-paper transition-colors hover:border-wax hover:bg-wax disabled:opacity-70"
    >
      {pending ? "Posting…" : "Post comment"}
    </button>
  )
}

function mergeComments(initial: Comment[], extra: Comment[]) {
  const byId = new Map<string, Comment>()
  for (const comment of [...initial, ...extra]) byId.set(comment.id, comment)
  return [...byId.values()].sort((a, b) =>
    a.createdAt < b.createdAt ? -1 : 1,
  )
}
