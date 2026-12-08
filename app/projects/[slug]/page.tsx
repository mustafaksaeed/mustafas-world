import type { Metadata } from "next"
import { Suspense } from "react"
import { EntryRoute, EntryRouteFallback } from "@/components/entry-screen"
import { getEntry, getStaticParams } from "@/lib/content"

export function generateStaticParams() {
  return getStaticParams("project")
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const entry = getEntry("project", slug)
  if (!entry) return { title: "Not found" }
  return { title: entry.title, description: entry.summary }
}

export default function Page({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<EntryRouteFallback />}>
      <EntryRoute kind="project" params={params} />
    </Suspense>
  )
}
