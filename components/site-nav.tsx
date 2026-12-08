"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  { href: "/flips", label: "Flips" },
  { href: "/projects", label: "Projects" },
  { href: "/learned", label: "Learned" },
] as const

export function SiteNav() {
  const pathname = usePathname()
  return <Nav pathname={pathname} />
}

export function SiteNavFallback() {
  return <Nav pathname={null} />
}

function Nav({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Sections" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:gap-x-5">
      {links.map((link) => {
        const active =
          pathname === link.href || pathname?.startsWith(`${link.href}/`)
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "text-ink underline decoration-wax decoration-2 underline-offset-8"
                : "text-ink-soft underline decoration-transparent decoration-2 underline-offset-8 hover:text-ink hover:decoration-line"
            }
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
