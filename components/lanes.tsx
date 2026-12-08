import Link from "next/link"
import { getEntriesByKind } from "@/lib/content"
import { featuredKinds, kindMeta, kindOrder } from "@/lib/kinds"
import type { Kind } from "@/lib/types"

export function Lanes() {
  const rest = kindOrder.filter((kind) => !featuredKinds.includes(kind))

  return (
    <section className="space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        {featuredKinds.map((kind) => (
          <Lane key={kind} kind={kind} featured />
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {rest.map((kind) => (
          <Lane key={kind} kind={kind} />
        ))}
      </div>
    </section>
  )
}

function Lane({ kind, featured = false }: { kind: Kind; featured?: boolean }) {
  const meta = kindMeta[kind]
  const count = getEntriesByKind(kind).length

  return (
    <Link
      href={meta.href}
      className={`group flex flex-col justify-between rounded-3xl border border-white/80 p-5 shadow-[0_8px_0_rgba(28,36,48,0.06)] transition hover:-translate-y-0.5 ${meta.wash} ${
        featured ? "min-h-52" : "min-h-44"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
          <span className={`size-2 rounded-full ${meta.dot}`} aria-hidden />
          {meta.plural}
        </span>
        <span className="rounded-full bg-white/80 px-2 py-0.5 font-mono text-[11px] text-ink-soft">
          {String(count).padStart(2, "0")}
        </span>
      </div>
      <p
        className={`font-serif leading-[1.15] tracking-[-0.03em] group-hover:text-wax ${
          featured ? "text-3xl" : "text-2xl"
        }`}
      >
        {meta.blurb}
        <span className="mt-3 block font-sans text-sm tracking-normal text-ink-soft motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
          Open →
        </span>
      </p>
    </Link>
  )
}
