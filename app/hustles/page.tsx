import type { Metadata } from "next"
import { KindIndex } from "@/components/kind-index"
import { kindMeta } from "@/lib/kinds"

export const metadata: Metadata = {
  title: "Hustles",
  description: kindMeta.hustle.description,
}

export default function Page() {
  return <KindIndex kind="hustle" />
}
