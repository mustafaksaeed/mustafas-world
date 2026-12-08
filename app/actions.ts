"use server"

import { cookies, headers } from "next/headers"
import { getEntryBySlug } from "@/lib/content"
import {
  addCommentRecord,
  cleanBody,
  cleanName,
  type CommentResult,
} from "@/lib/comments"
import {
  VISITOR_COOKIE,
  getLikeState,
  isVisitorId,
  toggleLikeRecord,
} from "@/lib/likes"

const hits = new Map<string, number[]>()

function allow(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 60_000)
  if (recent.length >= 40) {
    hits.set(ip, recent)
    return false
  }
  recent.push(now)
  hits.set(ip, recent)
  return true
}

export async function toggleLike(slug: string) {
  if (!getEntryBySlug(slug)) {
    throw new Error("Unknown note")
  }

  const headerList = await headers()
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"

  const jar = await cookies()
  if (!allow(ip)) {
    return getLikeState(slug, jar.get(VISITOR_COOKIE)?.value)
  }

  let visitorId = jar.get(VISITOR_COOKIE)?.value
  if (!isVisitorId(visitorId)) {
    visitorId = crypto.randomUUID()
    jar.set(VISITOR_COOKIE, visitorId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 400,
    })
  }

  return toggleLikeRecord(slug, visitorId)
}

const commentHits = new Map<string, number[]>()

function allowComment(ip: string) {
  const now = Date.now()
  const recent = (commentHits.get(ip) ?? []).filter(
    (time) => now - time < 10 * 60 * 1000,
  )
  if (recent.length >= 6) {
    commentHits.set(ip, recent)
    return false
  }
  recent.push(now)
  commentHits.set(ip, recent)
  return true
}

export async function addComment(
  slug: string,
  formData: FormData,
): Promise<CommentResult> {
  if (!getEntryBySlug(slug)) {
    return { ok: false as const, error: "That note is not in the log." }
  }

  const company = String(formData.get("company") ?? "")
  if (company.trim()) {
    return { ok: false as const, error: "Could not post that." }
  }

  const headerList = await headers()
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  if (!allowComment(ip)) {
    return {
      ok: false as const,
      error: "Too many comments. Try again in a few minutes.",
    }
  }

  const name = cleanName(String(formData.get("name") ?? ""))
  if (!name) {
    return { ok: false as const, error: "Keep the name under 40 characters." }
  }

  const cleaned = cleanBody(String(formData.get("body") ?? ""))
  if (!cleaned.ok) {
    return { ok: false, error: cleaned.error }
  }

  const comment = await addCommentRecord(slug, name, cleaned.body)
  return { ok: true, comment }
}
