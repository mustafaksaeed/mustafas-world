import type { Metadata } from "next"
import { Suspense } from "react"
import { EntryRoute, EntryRouteFallback } from "@/components/entry-screen"
import { getEntry, getStaticParams } from "@/lib/content"

export function generateStaticParams() {
  return getStaticParams("learned")
}

export async function generateMetadata({
  params,
}: PageProps<"/learned/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const entry = getEntry("learned", slug)
  if (!entry) return { title: "Not found" }
  return { title: entry.title, description: entry.summary }
}

export default function Page({ params }: PageProps<"/learned/[slug]">) {
  return (
    <Suspense fallback={<EntryRouteFallback />}>
      <EntryRoute kind="learned" params={params} />
    </Suspense>
  )
}
