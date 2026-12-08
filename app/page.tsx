import { EntryList } from "@/components/entry-list"
import { Lanes } from "@/components/lanes"
import { SectionLabel } from "@/components/section-label"
import { getAllEntries } from "@/lib/content"

export default function Home() {
  const notes = getAllEntries()

  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-8">
      <section className="pb-14 pt-14 sm:pb-16 sm:pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft">
          Phone flips, side hustles, and notes
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(3.1rem,11vw,7rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
          mustafas<span className="italic text-wax">.world</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
          I write down the phones I flip, the side hustles I try, and the
          lessons in between. Straight answers, so you can follow along.
        </p>
      </section>

      <Lanes />

      <section className="py-16">
        <SectionLabel>Latest</SectionLabel>
        <div className="mt-2">
          {notes.length === 0 ? (
            <p className="border-t border-line py-8 text-ink-soft">
              The log is empty. Add the first note in{" "}
              <code className="font-mono text-sm">content/entries.ts</code>.
            </p>
          ) : (
            <EntryList entries={notes} showKind heading="h3" />
          )}
        </div>
      </section>
    </div>
  )
}
