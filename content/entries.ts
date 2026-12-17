import type { Entry } from "@/lib/types"

/**
 * Add a note by copying an object into this list.
 *
 * slug: lowercase words, hyphens only, unique across the whole log
 * kind: "flip" | "hustle" | "project" | "build" | "learned"
 * date: "YYYY-MM-DD"
 * body blocks: "p", "h2", "ul", "quote"
 */
export const entries: Entry[] = [
  {
    slug: "how-i-log-a-flip",
    title: "How I log a flip",
    kind: "flip",
    date: "2026-12-08",
    status: "in progress",
    tags: ["phones", "resale"],
    summary:
      "Every phone gets the same facts: the model, what I paid, what I fixed, what it sold for, and the one tip worth copying.",
    body: [
      {
        type: "p",
        text: "Phone flipping is the business. Each phone gets a page written so someone following along can see the deal without guessing.",
      },
      {
        type: "h2",
        text: "What goes on the page",
      },
      {
        type: "ul",
        items: [
          "The phone: model, storage, and the condition when I bought it.",
          "The money: buy price, parts, and what it sold for.",
          "The work: what I fixed, and what I left alone.",
          "The lesson: the one tip I would put in a caption.",
        ],
      },
      {
        type: "p",
        text: "Copy this note in content/entries.ts and set kind to \"flip\". Swap in the real phone. Keep the numbers on the page so the next flip is easy to compare.",
      },
    ],
  },
  {
    slug: "the-side-hustle-shelf",
    title: "The side hustle shelf",
    kind: "hustle",
    date: "2026-12-08",
    tags: ["side hustle"],
    summary:
      "The other ways I make money, written like a flip: what it is, what it pays, and whether I would do it again.",
    body: [
      {
        type: "p",
        text: "Phone flipping is the main thing. Side hustles are everything next to it. Each one gets a short page so it is obvious what is worth the hours.",
      },
      {
        type: "ul",
        items: [
          "What the hustle is, in one sentence.",
          "What it pays, and how many hours it takes.",
          "What I would tell someone starting this week.",
        ],
      },
      {
        type: "p",
        text: "Add one with kind: \"hustle\". If a reader cannot tell whether to try it, the note is not finished.",
      },
    ],
  },
  {
    slug: "mustafas-world",
    title: "mustafas.world",
    kind: "project",
    date: "2026-12-08",
    status: "in progress",
    tags: ["site", "notes"],
    summary:
      "A single place for the work, the making, and the lessons, so none of it stays trapped in a chat window.",
    body: [
      {
        type: "p",
        text: "This site is the public notebook. Phone flips and side hustles sit up front. Projects, builds, and lessons stay here too.",
      },
      {
        type: "ul",
        items: [
          "Flips — phones I buy, fix, and sell.",
          "Hustles — the other ways I make money.",
          "Projects — what I'm making, and where it stands.",
          "Builds — how a piece of it got made.",
          "Learned — a lesson worth rereading.",
        ],
      },
      {
        type: "p",
        text: "Anyone can leave a like, one per browser, or a comment with whatever name they want to use. No account. Both are saved on the server with the note.",
      },
      {
        type: "h2",
        text: "How a note gets in",
      },
      {
        type: "p",
        text: "Open content/entries.ts and add an object. Give it a slug, a kind, a date, a summary, and a body. Save the file. The page shows up on its own.",
      },
    ],
  },
  {
    slug: "opening-the-log",
    title: "Opening the log",
    kind: "build",
    date: "2026-12-08",
    tags: ["next.js", "design"],
    summary:
      "The first build is the notebook itself: three sections, a page for each note, and a like that remembers who already marked it.",
    body: [
      {
        type: "p",
        text: "The first pass looked like a quiet notebook. This one is brighter: sunny yellow, sky blue, and coral, closer to how I talk to people watching.",
      },
      {
        type: "h2",
        text: "What got built",
      },
      {
        type: "ul",
        items: [
          "Notes live in one file, so adding a page is editing data.",
          "Each note has its own URL under Flips, Hustles, Projects, Builds, or Learned.",
          "Likes are stored in data/likes.json. A cookie remembers whether this browser already liked the note.",
        ],
      },
      {
        type: "p",
        text: "Later builds can be about anything else. This one exists so the log has a first page that is real.",
      },
    ],
  },
  {
    slug: "write-it-the-same-day",
    title: "Write it down the same day",
    kind: "learned",
    date: "2026-12-08",
    tags: ["writing", "memory"],
    summary:
      "A lesson I wait a week to write down turns into a headline with the useful part missing.",
    body: [
      {
        type: "p",
        text: "The details that made something click — the error, the wrong assumption, the one line that fixed it — fade fast. What stays is a vague sense that I learned something.",
      },
      {
        type: "p",
        text: "The rule for this log is short: if it cost me time, I write the note before the day ends. A few sentences is enough. Future me needs the cause.",
      },
      {
        type: "quote",
        text: "If I cannot find the note later, I did not learn it. I only met it.",
      },
    ],
  },
]
