import type { Metadata } from "next"
import { KindIndex } from "@/components/kind-index"
import { kindMeta } from "@/lib/kinds"

export const metadata: Metadata = {
  title: "Flips",
  description: kindMeta.flip.description,
}

export default function Page() {
  return <KindIndex kind="flip" />
}
