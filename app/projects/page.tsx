import type { Metadata } from "next"
import { KindIndex } from "@/components/kind-index"
import { kindMeta } from "@/lib/kinds"

export const metadata: Metadata = {
  title: "Projects",
  description: kindMeta.project.description,
}

export default function Page() {
  return <KindIndex kind="project" />
}
