"use client"

import { useState } from "react"
import { useFormStatus } from "react-dom"
import { toggleLike } from "@/app/actions"
import { formatLikes } from "@/lib/format"
import type { LikeState } from "@/lib/likes"

type Size = "compact" | "full"

export function LikeButton({
  slug,
  count,
  liked,
  size = "compact",
}: LikeState & { slug: string; size?: Size }) {
  const [state, setState] = useState({ count, liked })
  const [locked, setLocked] = useState(false)
  const [pulse, setPulse] = useState(false)

  if (!locked && (state.count !== count || state.liked !== liked)) {
    setState({ count, liked })
  }

  return (
    <form
      action={async () => {
        setLocked(true)
        const nextLiked = !state.liked
        if (nextLiked) setPulse(true)
        setState({
          liked: nextLiked,
          count: Math.max(0, state.count + (nextLiked ? 1 : -1)),
        })
        const result = await toggleLike(slug)
        setState(result)
      }}
    >
      <LikeFace
        size={size}
        liked={state.liked}
        count={state.count}
        pulse={pulse}
        onPulseEnd={() => setPulse(false)}
      />
    </form>
  )
}

export function LikeButtonFallback({ size = "compact" }: { size?: Size }) {
  return (
    <span
      aria-hidden="true"
      className={
        size === "full"
          ? "inline-flex h-11 w-40 rounded-full border border-line bg-paper-2"
          : "inline-flex h-9 w-[4.5rem] rounded-full border border-line bg-paper-2"
      }
    />
  )
}

function LikeFace({
  size,
  liked,
  count,
  pulse,
  onPulseEnd,
}: {
  size: Size
  liked: boolean
  count: number
  pulse: boolean
  onPulseEnd: () => void
}) {
  const { pending } = useFormStatus()
  const label = liked
    ? `Unlike. ${formatLikes(count)}`
    : `Like. ${formatLikes(count)}`

  return (
    <button
      type="submit"
      aria-pressed={liked}
      aria-label={label}
      disabled={pending}
      className={
        size === "full"
          ? `inline-flex h-11 items-center gap-2.5 rounded-full border px-4 text-sm transition-colors disabled:opacity-70 ${
              liked
                ? "border-wax bg-wax text-wax-ink"
                : "border-line bg-paper text-ink hover:border-wax hover:text-wax"
            }`
          : `inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm tabular-nums transition-colors disabled:opacity-70 ${
              liked
                ? "border-wax bg-wax text-wax-ink"
                : "border-line bg-paper text-ink hover:border-wax hover:text-wax"
            }`
      }
    >
      <Heart filled={liked} pulse={pulse} onPulseEnd={onPulseEnd} />
      {size === "full" ? (
        <>
          <span>{liked ? "Liked" : "Like"}</span>
          <span className={liked ? "opacity-80" : "text-ink-soft"}>
            {formatLikes(count)}
          </span>
        </>
      ) : (
        <span>{count}</span>
      )}
    </button>
  )
}

function Heart({
  filled,
  pulse,
  onPulseEnd,
}: {
  filled: boolean
  pulse: boolean
  onPulseEnd: () => void
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      onAnimationEnd={onPulseEnd}
      className={pulse ? "stamp" : undefined}
    >
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  )
}
