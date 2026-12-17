"use client"

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-24">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
        Error
      </p>
      <h1 className="mt-3 font-serif text-5xl tracking-[-0.03em]">
        This page failed to load.
      </h1>
      <button
        type="button"
        onClick={reset}
        className="mt-8 underline decoration-wax underline-offset-4"
      >
        Try again
      </button>
    </div>
  )
}
