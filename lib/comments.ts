import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import path from "node:path"

const dataDir = path.join(process.cwd(), "data")
const storePath = path.join(dataDir, "comments.json")

export type Comment = {
  id: string
  name: string
  body: string
  createdAt: string
}

export type CommentResult =
  | { ok: true; comment: Comment }
  | { ok: false; error: string }

type Store = Record<string, Comment[]>

function readStore(): Store {
  try {
    const raw = readFileSync(storePath, "utf8")
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {}

    const store: Store = {}
    for (const [slug, comments] of Object.entries(parsed)) {
      if (!Array.isArray(comments)) continue
      store[slug] = comments.filter(isComment)
    }
    return store
  } catch {
    return {}
  }
}

function writeStore(store: Store) {
  mkdirSync(dataDir, { recursive: true })
  const tempPath = `${storePath}.tmp`
  writeFileSync(tempPath, `${JSON.stringify(store, null, 2)}\n`, "utf8")
  renameSync(tempPath, storePath)
}

let queue: Promise<void> = Promise.resolve()

function enqueue<T>(task: () => T): Promise<T> {
  const run = queue.then(task)
  queue = run.then(
    () => undefined,
    () => undefined,
  )
  return run
}

function isComment(value: unknown): value is Comment {
  if (!value || typeof value !== "object") return false
  const comment = value as Partial<Comment>
  return (
    typeof comment.id === "string" &&
    typeof comment.name === "string" &&
    typeof comment.body === "string" &&
    typeof comment.createdAt === "string"
  )
}

export function getComments(slug: string) {
  return [...(readStore()[slug] ?? [])].sort((a, b) =>
    a.createdAt < b.createdAt ? -1 : 1,
  )
}

export function cleanName(value: string) {
  const name = value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim()
  if (!name) return "Anonymous"
  if (name.length > 40) return null
  return name
}

export function cleanBody(
  value: string,
): { ok: true; body: string } | { ok: false; error: string } {
  const body = value.replace(/\u0000/g, "").trim()
  if (!body) return { ok: false, error: "Write a comment first." }
  if (body.length > 800) {
    return { ok: false, error: "Keep it under 800 characters." }
  }
  return { ok: true, body }
}

export function addCommentRecord(slug: string, name: string, body: string) {
  return enqueue(() => {
    const store = readStore()
    const comment: Comment = {
      id: crypto.randomUUID(),
      name,
      body,
      createdAt: new Date().toISOString(),
    }
    store[slug] = [...(store[slug] ?? []), comment]
    writeStore(store)
    return comment
  })
}
