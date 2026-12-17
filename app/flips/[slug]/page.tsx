import type { Metadata } from "next"
import { Suspense } from "react"
import { EntryRoute, EntryRouteFallback } from "@/components/entry-screen"
import { getEntry, getStaticParams } from "@/lib/content"

export function generateStaticParams() {
  return getStaticParams("flip")
}

export async function generateMetadata({
  params,
}: PageProps<"/flips/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const entry = getEntry("flip", slug)
  if (!entry) return { title: "Not found" }
  return { title: entry.title, description: entry.summary }
}

export default function Page({ params }: PageProps<"/flips/[slug]">) {
  return (
    <Suspense fallback={<EntryRouteFallback />}>
      <EntryRoute kind="flip" params={params} />
    </Suspense>
  )
}
