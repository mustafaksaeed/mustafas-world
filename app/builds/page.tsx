import type { Metadata } from "next"
import { KindIndex } from "@/components/kind-index"
import { kindMeta } from "@/lib/kinds"

export const metadata: Metadata = {
  title: "Builds",
  description: kindMeta.build.description,
}

export default function Page() {
  return <KindIndex kind="build" />
}
