import type { Kind } from "@/lib/types"

export const featuredKinds: Kind[] = ["flip", "hustle"]

export const kindOrder: Kind[] = [
  "flip",
  "hustle",
  "project",
  "build",
  "learned",
]

export const kindMeta: Record<
  Kind,
  {
    label: string
    plural: string
    href: "/flips" | "/hustles" | "/projects" | "/builds" | "/learned"
    blurb: string
    description: string
    dot: string
    wash: string
  }
> = {
  flip: {
    label: "Flip",
    plural: "Flips",
    href: "/flips",
    blurb: "Phones I buy, fix, and sell.",
    description:
      "The phone flipping business. Each note has the model, the money, the work, and the tip worth passing on.",
    dot: "bg-sun ring-2 ring-ink/20",
    wash: "bg-sun/70",
  },
  hustle: {
    label: "Hustle",
    plural: "Hustles",
    href: "/hustles",
    blurb: "The other ways I make money.",
    description:
      "Side hustles beside phone flipping. What it is, what it pays, and whether it is worth doing again.",
    dot: "bg-grape",
    wash: "bg-grape/15",
  },
  project: {
    label: "Project",
    plural: "Projects",
    href: "/projects",
    blurb: "Things with a name and a direction.",
    description:
      "Work I'm shaping. Each note says what it is, where it stands, and what I want from it.",
    dot: "bg-sky",
    wash: "bg-sky/15",
  },
  build: {
    label: "Build",
    plural: "Builds",
    href: "/builds",
    blurb: "How something actually got made.",
    description:
      "The making, including the parts that broke. A build note records the path.",
    dot: "bg-wax",
    wash: "bg-wax/15",
  },
  learned: {
    label: "Learned",
    plural: "Learned",
    href: "/learned",
    blurb: "What I want to remember.",
    description:
      "Short notes on things that changed how I work. If it took effort to learn, it gets a page.",
    dot: "bg-mint",
    wash: "bg-mint/15",
  },
}
