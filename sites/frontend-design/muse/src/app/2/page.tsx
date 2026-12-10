"use client";

import { useState } from "react";

type Card = {
  head: string;
  body: string;
  margin: string;
  stamp: string;
};

const DRAWERS: Record<string, { label: string; cards: Card[] }> = {
  reading: {
    label: "Reading",
    cards: [
      {
        head: "Locke, on commonplace books",
        body: "Copy what strikes you, then index it under simple headings — otherwise you have a pile, not a resource. The index is the thinking.",
        margin: "filed under: method ✓",
        stamp: "READ",
      },
      {
        head: "A sentence worth stealing",
        body: "“Attention is the rarest and purest form of generosity.” — Simone Weil. Copied 12 March. Used it in the essay twice already.",
        margin: "this one keeps coming back",
        stamp: "QUOTED ×2",
      },
      {
        head: "What I disagreed with",
        body: "The review says memory is a filing cabinet. It isn't — it's a reconstruction. Which is why the same note reads differently at 40 than at 25.",
        margin: "argue with this next month",
        stamp: "DISPUTED",
      },
    ],
  },
  meetings: {
    label: "Meetings",
    cards: [
      {
        head: "Sprint review, 4 June",
        body: "Ana said the onboarding drop-off isn't confusion, it's embarrassment at step three. Everyone nodded. Nobody had written that anywhere before.",
        margin: "ask Ana for the data behind this",
        stamp: "STAFF",
      },
      {
        head: "Budget, Q3",
        body: "We cut the thing with the quiet users and kept the thing with the loud ones. Note to self: loudness is not usage.",
        margin: "ouch, but true",
        stamp: "FILED",
      },
      {
        head: "Decision: ship the draft",
        body: "Tom opposed. His objection is on card 118. If the draft fails, read 118 first — he may have been right for the wrong reason.",
        margin: "cross-ref: 118",
        stamp: "DECIDED",
      },
    ],
  },
  ideas: {
    label: "Half-formed ideas",
    cards: [
      {
        head: "Essays as gardens?",
        body: "Publish the note, tend it in public, let readers prune. The finished essay becomes the harvest, not the planting.",
        margin: "half-formed is fine here",
        stamp: "SPROUT",
      },
      {
        head: "A course made of margins",
        body: "Teach by annotating other people's chapter drafts. The margin is where the actual teaching happens anyway.",
        margin: "who would take this? everyone?",
        stamp: "SPROUT",
      },
      {
        head: "The 10-year commonplace",
        body: "What would a decade of copied sentences look like as a book? Someone should find out. Possibly me, in 2036.",
        margin: "start date: today, apparently",
        stamp: "SPROUT",
      },
    ],
  },
};

const CARDS_ORDER = ["reading", "meetings", "ideas"] as const;

export default function Page2() {
  const [drawerKey, setDrawerKey] = useState<(typeof CARDS_ORDER)[number]>("reading");
  const [cardIdx, setCardIdx] = useState(0);
  const drawer = DRAWERS[drawerKey];
  const card = drawer.cards[cardIdx];

  const pick = (k: (typeof CARDS_ORDER)[number]) => {
    setDrawerKey(k);
    setCardIdx(0);
  };

  return (
    <div className="min-h-screen bg-[#e9e2cf] text-[#26352d]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="/2" className="f-plex text-lg font-bold tracking-tight">
          Re:member <span className="font-normal text-[#8a6d1f]">commonplace companion</span>
        </a>
        <nav className="hidden items-center gap-7 text-[15px] font-medium md:flex" aria-label="Main">
          <a href="#drawers" className="hover:text-[#31456b]">The drawers</a>
          <a href="#method" className="hover:text-[#31456b]">Locke&apos;s method</a>
          <a href="#library" className="hover:text-[#31456b]">Library card</a>
        </nav>
        <a
          href="#library"
          className="-rotate-1 rounded-sm bg-[#31456b] px-5 py-2.5 font-semibold text-[#fdf6e3] shadow-[3px_3px_0_#26352d] hover:rotate-0"
        >
          Get a library card
        </a>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <section className="grid items-center gap-12 pt-10 pb-20 lg:grid-cols-[1fr_1.1fr]">
          <div className="rise">
            <h1 className="f-plex text-[40px] leading-[1.08] font-bold tracking-tight sm:text-[54px]">
              Copy it out.<br />Find it again.
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#26352d]/80">
              For three hundred years, thinkers kept a commonplace book: a notebook
              of copied passages, meeting scraps, and half-formed ideas — indexed
              by hand. Re:member is that book, without the handwriting you
              can&apos;t read back.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#library"
                className="rounded-sm bg-[#b03a2e] px-7 py-3.5 font-semibold text-white shadow-[4px_4px_0_#26352d] hover:translate-x-0.5 hover:shadow-[2px_2px_0_#26352d]"
              >
                Start your commonplace book
              </a>
              <a href="#drawers" className="font-semibold text-[#31456b] underline underline-offset-4">
                Open a drawer
              </a>
            </div>
            <p className="f-caveat mt-8 text-[26px] text-[#b03a2e]">
              nobody ever regretted writing it down — only not finding it again
            </p>
          </div>

          <div id="drawers" className="rise rise-1 scroll-mt-8">
            <div className="rounded-md bg-[#7a4b26] p-4 shadow-[0_24px_50px_rgba(38,53,45,0.35)] sm:p-6">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Card catalogue drawers">
                {CARDS_ORDER.map((k) => (
                  <button
                    key={k}
                    role="tab"
                    aria-selected={drawerKey === k}
                    onClick={() => pick(k)}
                    className={
                      drawerKey === k
                        ? "rounded-t-md bg-[#d9a441] px-4 py-2 f-plex text-sm font-bold text-[#26352d]"
                        : "rounded-t-md bg-[#5f3a1c] px-4 py-2 f-plex text-sm font-semibold text-[#f3e5c3] hover:bg-[#8a5a33]"
                    }
                  >
                    {DRAWERS[k].label}
                  </button>
                ))}
              </div>

              <div className="relative bg-[#5f3a1c] p-4 pt-6 sm:p-6 sm:pt-8">
                <div className="relative mx-auto max-w-md" aria-live="polite">
                  <div className="absolute inset-x-3 top-3 h-full rotate-[2deg] rounded-sm bg-[#f1e7cd] shadow" />
                  <div className="absolute inset-x-1.5 top-1.5 h-full -rotate-[1.4deg] rounded-sm bg-[#f7efdb] shadow" />
                  <article className="relative rounded-sm bg-[#fdf6e3] px-6 pt-8 pb-6 shadow-lg">
                    <span className="absolute -top-3 left-6 h-6 w-24 -rotate-3 bg-[#f2d492]/70" aria-hidden="true" />
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="f-plex text-xl font-bold">{card.head}</h2>
                      <span className="shrink-0 -rotate-6 rounded-[3px] border-2 border-[#b03a2e] px-2 py-0.5 f-plex text-[11px] font-bold tracking-widest text-[#b03a2e]">
                        {card.stamp}
                      </span>
                    </div>
                    <p className="mt-3 leading-relaxed text-[#26352d]/85">{card.body}</p>
                    <p className="f-caveat mt-5 text-[24px] leading-tight text-[#31456b]">{card.margin}</p>
                    <p className="f-plex mt-4 text-xs text-[#26352d]/45">
                      card {cardIdx + 1} of {drawer.cards.length} in “{drawer.label}”
                    </p>
                  </article>
                </div>

                <div className="mt-10 flex items-center justify-center gap-3">
                  {drawer.cards.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCardIdx(i)}
                      aria-label={`Show card ${i + 1}`}
                      aria-pressed={i === cardIdx}
                      className={
                        i === cardIdx
                          ? "h-3.5 w-3.5 rounded-full bg-[#d9a441] ring-2 ring-[#fdf6e3]"
                          : "h-3 w-3 rounded-full bg-[#f3e5c3]/50 hover:bg-[#f3e5c3]"
                      }
                    />
                  ))}
                  <button
                    onClick={() => setCardIdx((cardIdx + 1) % drawer.cards.length)}
                    className="ml-3 rounded-full bg-[#26352d] px-4 py-1.5 text-sm font-semibold text-[#fdf6e3] hover:bg-[#31456b]"
                  >
                    Next card
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between px-1 pt-3 f-plex text-[11px] tracking-widest text-[#f3e5c3]/70">
                <span>RE:MEMBER CARD CATALOGUE</span>
                <span>EST. TODAY, IN YOUR POCKET</span>
              </div>
            </div>
          </div>
        </section>

        <section id="method" className="scroll-mt-8 border-t-2 border-dashed border-[#26352d]/30 py-16">
          <h2 className="f-plex max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Locke&apos;s method, minus the quill
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#26352d]/80">
            In 1697 John Locke published <em>Some Thoughts Concerning Reading and
            Book-Marking</em> — a guide to indexing a commonplace book so a copied
            passage could be found years later. Re:member keeps his loop and sheds
            the handwriting:
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              { n: "Copy", d: "Paste the passage, dictate the meeting aside, photograph the whiteboard. Capture is the whole job for now.", rot: "-rotate-1", margin: "capture first, judge later" },
              { n: "Head it", d: "Give it one plain heading — not a taxonomy, a handle. “Embarrassment at step three” beats “UX research, misc.”", rot: "rotate-1", margin: "one heading is enough" },
              { n: "Cross-reference", d: "Link cards that argue with each other. The disagreement between card 118 and today's decision is where the value lives.", rot: "-rotate-2", margin: "the argument is the archive" },
            ].map((s) => (
              <article key={s.n} className={`relative rounded-sm bg-[#fdf6e3] p-6 pt-8 shadow-[4px_5px_0_rgba(38,53,45,0.25)] transition-transform hover:rotate-0 ${s.rot}`}>
                <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-[#f2d492]/80" aria-hidden="true" />
                <h3 className="f-plex text-xl font-bold">{s.n}</h3>
                <p className="mt-3 leading-relaxed text-[#26352d]/80">{s.d}</p>
                <p className="f-caveat mt-4 text-[22px] text-[#b03a2e]">{s.margin}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 border-t-2 border-dashed border-[#26352d]/30 py-16 sm:grid-cols-[1.3fr_1fr]">
          <blockquote>
            <p className="f-plex text-2xl leading-snug font-medium sm:text-[28px]">
              “I have kept notebooks since 2009. I have opened maybe a tenth of them.
              This is the first system where finding things back is easier than
              writing them down was.”
            </p>
            <footer className="mt-4 font-semibold">
              Margaret W. <span className="font-normal text-[#26352d]/60">— translator, 14 commonplace books and counting</span>
            </footer>
          </blockquote>
          <div className="f-plex self-start rounded-sm bg-[#26352d] p-6 text-[#e9e2cf]">
            <p className="font-bold">Today&apos;s filing</p>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>▸ 3 passages copied from morning reading</li>
              <li>▸ 1 meeting card, cross-referenced to 118</li>
              <li>▸ 1 idea, deliberately left half-formed</li>
              <li>▸ 2 old cards resurfaced, both still true</li>
            </ul>
            <p className="f-caveat mt-5 text-[24px] text-[#d9a441]">that last one is the whole point</p>
          </div>
        </section>

        <section id="library" className="scroll-mt-8 pb-32">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-md bg-[#31456b] px-6 py-8 text-[#fdf6e3] shadow-[6px_6px_0_#26352d] sm:px-10">
            <div>
              <h2 className="f-plex text-2xl font-bold sm:text-3xl">Your library card</h2>
              <p className="mt-2 max-w-md text-[#fdf6e3]/80">
                Free while you find your headings. $8 a month when the catalogue
                outgrows a shoebox. Cards export as plain text, forever.
              </p>
            </div>
            <a href="#library" className="rounded-sm bg-[#fdf6e3] px-7 py-3.5 font-bold text-[#26352d] shadow-[3px_3px_0_#b03a2e] hover:translate-x-0.5 hover:shadow-[1px_1px_0_#b03a2e]">
              Apply for a card — it&apos;s free
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#26352d] px-5 py-10 pb-28 text-[#e9e2cf] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 text-sm">
          <span className="f-plex font-bold">Re:member</span>
          <span className="f-caveat text-[22px] text-[#d9a441]">filed under: worth keeping</span>
        </div>
      </footer>
    </div>
  );
}
