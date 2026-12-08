import { connection } from "next/server"
import { cookies } from "next/headers"
import { LikeButton } from "@/components/like-button"
import { VISITOR_COOKIE, getLikeState } from "@/lib/likes"

export async function LiveLike({
  slug,
  size = "compact",
}: {
  slug: string
  size?: "compact" | "full"
}) {
  await connection()
  const jar = await cookies()
  const state = getLikeState(slug, jar.get(VISITOR_COOKIE)?.value)

  return (
    <LikeButton
      slug={slug}
      count={state.count}
      liked={state.liked}
      size={size}
    />
  )
}
