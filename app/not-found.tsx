import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-24">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
        404
      </p>
      <h1 className="mt-3 font-serif text-5xl tracking-[-0.03em] sm:text-6xl">
        This page is not in the log.
      </h1>
      <p className="mt-4 max-w-md text-lg text-ink-soft">
        The note might have moved, or the address is off by a letter.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block underline decoration-wax underline-offset-4"
      >
        Back to the log
      </Link>
    </div>
  )
}
