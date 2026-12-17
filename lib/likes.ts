import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import path from "node:path"

const dataDir = path.join(process.cwd(), "data")
const storePath = path.join(dataDir, "likes.json")

export const VISITOR_COOKIE = "mw_visitor"

const visitorPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export type LikeState = {
  count: number
  liked: boolean
}

type Store = Record<string, string[]>

export function isVisitorId(value: string | undefined | null): value is string {
  return typeof value === "string" && visitorPattern.test(value)
}

function readStore(): Store {
  try {
    const raw = readFileSync(storePath, "utf8")
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {}

    const store: Store = {}
    for (const [slug, voters] of Object.entries(parsed)) {
      if (!Array.isArray(voters)) continue
      store[slug] = voters.filter(
        (voter): voter is string => typeof voter === "string" && isVisitorId(voter),
      )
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

export function getLikeState(
  slug: string,
  visitorId: string | undefined | null,
): LikeState {
  const voters = readStore()[slug] ?? []
  return {
    count: voters.length,
    liked: isVisitorId(visitorId) && voters.includes(visitorId),
  }
}

export function toggleLikeRecord(slug: string, visitorId: string) {
  return enqueue(() => {
    if (!isVisitorId(visitorId)) {
      throw new Error("Invalid visitor")
    }

    const store = readStore()
    const voters = new Set(store[slug] ?? [])
    const liked = !voters.has(visitorId)

    if (liked) voters.add(visitorId)
    else voters.delete(visitorId)

    if (voters.size === 0) delete store[slug]
    else store[slug] = [...voters]

    writeStore(store)
    return { count: voters.size, liked }
  })
}
