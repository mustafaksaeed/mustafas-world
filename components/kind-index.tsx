import Link from "next/link"
import { EntryList } from "@/components/entry-list"
import { getEntriesByKind } from "@/lib/content"
import { kindMeta } from "@/lib/kinds"
import type { Kind } from "@/lib/types"

export function KindIndex({ kind }: { kind: Kind }) {
  const meta = kindMeta[kind]
  const notes = getEntriesByKind(kind)

  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-20 pt-14 sm:pt-16">
      <Link
        href="/"
        className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft hover:text-ink"
      >
        Log
      </Link>
      <h1 className="mt-4 font-serif text-6xl leading-none tracking-[-0.03em] sm:text-7xl">
        {meta.plural}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">
        {meta.description}
      </p>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        {String(notes.length).padStart(2, "0")}{" "}
        {notes.length === 1 ? "note" : "notes"}
      </p>

      <div className="mt-8">
        {notes.length === 0 ? (
          <EmptyKind kind={kind} />
        ) : (
          <EntryList entries={notes} />
        )}
      </div>
    </div>
  )
}

function EmptyKind({ kind }: { kind: Kind }) {
  return (
    <div className="border-t border-line py-10">
      <p className="font-serif text-3xl tracking-[-0.02em]">Nothing filed yet.</p>
      <p className="mt-3 max-w-xl text-ink-soft">
        Add an object to <code className="font-mono text-sm">content/entries.ts</code>{" "}
        with <code className="font-mono text-sm">kind: &quot;{kind}&quot;</code>.
      </p>
      <pre className="mt-6 max-w-xl overflow-x-auto border border-line bg-paper-2 p-4 font-mono text-[13px] leading-6 text-ink">
        {`{
  slug: "my-${kind}",
  title: "A title",
  kind: "${kind}",
  date: "2026-12-08",
  summary: "One sentence on what this is.",
  tags: [],
  body: [
    { type: "p", text: "What happened, and why it matters." },
  ],
}`}
      </pre>
    </div>
  )
}
