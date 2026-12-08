import type { Metadata } from "next"
import { KindIndex } from "@/components/kind-index"
import { kindMeta } from "@/lib/kinds"

export const metadata: Metadata = {
  title: "Learned",
  description: kindMeta.learned.description,
}

export default function Page() {
  return <KindIndex kind="learned" />
}
