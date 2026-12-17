export type Kind = "flip" | "hustle" | "project" | "build" | "learned"

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }

export type EntryStatus = "shipped" | "in progress" | "shelved"

export type EntryLink = {
  label: string
  href: string
}

export type Entry = {
  slug: string
  title: string
  kind: Kind
  /** YYYY-MM-DD */
  date: string
  summary: string
  tags: string[]
  status?: EntryStatus
  links?: EntryLink[]
  body: Block[]
}
