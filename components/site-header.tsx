import Link from "next/link"
import { Suspense } from "react"
import { SiteNav, SiteNavFallback } from "@/components/site-nav"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-serif text-[1.35rem] leading-none tracking-tight"
        >
          <span className="flex gap-1" aria-hidden>
            <span className="size-2 rounded-full bg-sun" />
            <span className="size-2 rounded-full bg-sky" />
            <span className="size-2 rounded-full bg-wax" />
          </span>
          mustafas.world
        </Link>
        <Suspense fallback={<SiteNavFallback />}>
          <SiteNav />
        </Suspense>
      </div>
    </header>
  )
}
