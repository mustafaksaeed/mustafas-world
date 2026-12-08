import type { Metadata } from "next"
import { Suspense } from "react"
import { EntryRoute, EntryRouteFallback } from "@/components/entry-screen"
import { getEntry, getStaticParams } from "@/lib/content"

export function generateStaticParams() {
  return getStaticParams("build")
}

export async function generateMetadata({
  params,
}: PageProps<"/builds/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const entry = getEntry("build", slug)
  if (!entry) return { title: "Not found" }
  return { title: entry.title, description: entry.summary }
}

export default function Page({ params }: PageProps<"/builds/[slug]">) {
  return (
    <Suspense fallback={<EntryRouteFallback />}>
      <EntryRoute kind="build" params={params} />
    </Suspense>
  )
}
