"use client";

import { useState } from "react";

export default function Page3() {
  const [weeks, setWeeks] = useState(18);
  const notes = Math.round(14 + weeks * 7.4);
  const links = Math.round(6 + weeks * weeks * 0.16);
  const resurface =
    weeks < 4
      ? "a seedling note from week one already answers a question you asked today"
      : weeks < 20
        ? "a March note resurfaces in a June meeting, carrying a counterexample you needed"
        : "your oldest note contradicts your newest, politely, and both are better for it";

  const growth = Math.min(1, weeks / 52);

  return (
    <div className="f-news min-h-screen bg-[#f2f5ec] text-[#1e3d2f]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <a href="/3" className="text-[22px] font-semibold tracking-tight">
          Re:member
        </a>
        <nav className="hidden items-center gap-8 text-[16px] md:flex" aria-label="Main">
          <a href="#seasons" className="hover:text-[#4c956c]">Seasons</a>
          <a href="#tend" className="hover:text-[#4c956c]">Tending</a>
          <a href="#plant" className="hover:text-[#4c956c]">Plant yours</a>
        </nav>
        <a
          href="#plant"
          className="rounded-full bg-[#1e3d2f] px-6 py-2.5 font-archivo text-[15px] font-semibold text-[#f2f5ec] hover:bg-[#4c956c]"
        >
          Plant a note
        </a>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <section className="relative pt-10 pb-16 lg:pt-16">
          <svg
            viewBox="0 0 900 420"
            className="pointer-events-none absolute inset-x-0 top-6 hidden w-full opacity-70 lg:block"
            aria-hidden="true"
          >
            <path
              className="vine-path"
              d="M-10 380 C 180 320, 260 390, 420 300 S 700 180, 910 90"
              fill="none"
              stroke="#4c956c"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="420" cy="300" r="7" fill="#dfa32e" />
            <circle cx="700" cy="180" r="6" fill="#c96f4a" />
            <circle cx="880" cy="98" r="8" fill="#4c956c" />
          </svg>

          <div className="relative grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-end">
            <div className="rise">
              <h1 className="text-[46px] leading-[1.04] font-medium tracking-tight text-balance italic sm:text-[68px]">
                A mind that grows with you.
              </h1>
              <p className="mt-6 max-w-lg text-[19px] leading-relaxed text-[#1e3d2f]/75">
                Most note apps are filing cabinets: tidy, dead, and silent about
                what your thinking has become. Re:member is a garden. You plant
                rough notes, tend them lightly, and watch — quite literally —
                what they turn into.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5 font-archivo">
                <a
                  href="#plant"
                  className="rounded-full bg-[#4c956c] px-7 py-3.5 font-semibold text-white hover:bg-[#1e3d2f]"
                >
                  Start growing yours
                </a>
                <a href="#tend" className="font-semibold underline decoration-[#dfa32e] decoration-[3px] underline-offset-4">
                  Drag the season slider
                </a>
              </div>
            </div>

            <div id="tend" className="scroll-mt-10 rounded-[24px] border border-[#1e3d2f]/15 bg-white/70 p-6 shadow-[0_20px_50px_rgba(30,61,47,0.12)] backdrop-blur sm:p-7">
              <p className="font-archivo text-[15px] font-semibold">
                Tend it for <span className="text-[#4c956c]">{weeks} weeks</span>
              </p>
              <input
                type="range"
                min={1}
                max={52}
                value={weeks}
                onChange={(e) => setWeeks(Number(e.target.value))}
                className="mt-4 w-full"
                aria-label="Weeks of tending your notes"
              />
              <div className="mt-1 flex justify-between text-[13px] text-[#1e3d2f]/55 font-archivo">
                <span>just planted</span><span>a year on</span>
              </div>

              <svg viewBox="0 0 300 190" className="mt-4 w-full" aria-hidden="true">
                <line x1="20" y1="168" x2="280" y2="168" stroke="#1e3d2f" strokeOpacity="0.3" strokeWidth="2" />
                <path
                  d="M150 168 C 148 120, 152 90, 150 40"
                  fill="none"
                  stroke="#4c956c"
                  strokeWidth={2 + growth * 3}
                  strokeLinecap="round"
                  opacity={0.35 + growth * 0.65}
                />
                <ellipse cx={150 - 18 - growth * 26} cy={128 - growth * 34} rx={16 + growth * 16} ry={9 + growth * 8} fill="#4c956c" opacity={0.35 + growth * 0.6} transform={`rotate(-28 ${150 - 18 - growth * 26} ${128 - growth * 34})`} />
                <ellipse cx={150 + 20 + growth * 28} cy={104 - growth * 30} rx={15 + growth * 17} ry={8 + growth * 9} fill="#7fb069" opacity={0.3 + growth * 0.65} transform={`rotate(24 ${150 + 20 + growth * 28} ${104 - growth * 30})`} />
                {growth > 0.45 && (
                  <>
                    <circle cx="150" cy={34 - growth * 8} r={7 + growth * 5} fill="#dfa32e" />
                    <circle cx="138" cy={52 - growth * 14} r="5" fill="#c96f4a" />
                    <circle cx="163" cy={54 - growth * 16} r="5" fill="#c96f4a" />
                  </>
                )}
              </svg>

              <dl className="mt-2 grid grid-cols-3 gap-3 text-center font-archivo" aria-live="polite">
                <div>
                  <dt className="text-[12px] text-[#1e3d2f]/55">notes</dt>
                  <dd className="text-xl font-bold">{notes}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#1e3d2f]/55">connections</dt>
                  <dd className="text-xl font-bold">{links}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#1e3d2f]/55">resurfaced for you</dt>
                  <dd className="text-xl font-bold">{Math.max(1, Math.round(weeks / 2))}</dd>
                </div>
              </dl>
              <p className="mt-4 text-[16px] leading-relaxed text-[#1e3d2f]/75 italic" aria-live="polite">
                By now, {resurface}.
              </p>
            </div>
          </div>
        </section>

        <section id="seasons" className="scroll-mt-10 border-t border-[#1e3d2f]/15 py-16">
          <h2 className="max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">
            You don&apos;t organise a garden. <span className="italic">You tend one.</span>
          </h2>
          <div className="relative mt-12 space-y-0 border-l-2 border-[#4c956c]/40 pl-8 sm:pl-12">
            {[
              {
                season: "Spring — capture",
                body: "Plant everything, judge nothing. A sentence, a photo of a whiteboard, a thought at 2 a.m. that feels urgent and probably isn't. Rough is a feature: rough notes get rewritten by later-you, which is where the learning happens.",
              },
              {
                season: "Summer — connect",
                body: "As notes multiply, links appear almost on their own — [[this]] reminds you of that. Re:member suggests connections you missed, the way a gardener notices two plants doing better next to each other.",
              },
              {
                season: "Autumn — harvest",
                body: "Older notes resurface for review. Some get pruned, some get quoted in the essay you're finally writing, some turn out to have been wrong in an interesting way. Harvest is counterintuitive: it starts with returning, not extracting.",
              },
              {
                season: "Winter — rest, and read back",
                body: "Once a season, read your own year's notes straight through. People are quietly astonished by what they thought. That record is the real second brain — not storage, but a self you can revisit.",
              },
            ].map((s) => (
              <article key={s.season} className="relative pb-12 last:pb-2">
                <span className="absolute top-2 -left-[37px] h-3.5 w-3.5 rounded-full bg-[#dfa32e] ring-4 ring-[#f2f5ec] sm:-left-[53px]" aria-hidden="true" />
                <h3 className="text-2xl font-medium italic">{s.season}</h3>
                <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-[#1e3d2f]/75">{s.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#1e3d2f]/15 py-16">
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="text-[28px] leading-snug font-light italic sm:text-4xl">
              “I stopped asking my notes app to be clever. I ask it to be patient.
              It has watched three versions of me have the same argument, and it
              remembers who won each round.”
            </p>
            <footer className="mt-5 font-archivo text-[15px] font-semibold text-[#1e3d2f]/60">
              Jonas L., writer — notes since 2023, still surprised weekly
            </footer>
          </blockquote>
        </section>

        <section id="plant" className="scroll-mt-10 pb-32">
          <h2 className="text-3xl font-medium tracking-tight italic sm:text-4xl">Choose your plot</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { name: "Seed packet", price: "Free", desc: "Your first 500 notes, links, and weekly resurfacing. Enough room for a season of thinking.", cta: "Plant the free packet" },
              { name: "The garden", price: "$8 / month", desc: "Unlimited notes, sync everywhere, seasonal read-back, and connection suggestions. For notes kept daily.", cta: "Grow the garden", featured: true },
              { name: "The arboretum", price: "$14 / month", desc: "The garden, plus shared gardens for a team or a long book project, with exportable plain-text archives.", cta: "Plant trees together" },
            ].map((p) => (
              <article
                key={p.name}
                className={
                  p.featured
                    ? "rounded-[20px] border-2 border-dashed border-[#4c956c] bg-[#1e3d2f] p-7 text-[#f2f5ec]"
                    : "rounded-[20px] border-2 border-dashed border-[#1e3d2f]/35 bg-white/60 p-7"
                }
              >
                <h3 className="text-xl font-semibold italic">{p.name}</h3>
                <p className="mt-1 font-archivo text-2xl font-bold">{p.price}</p>
                <p className={`mt-3 leading-relaxed ${p.featured ? "text-[#f2f5ec]/80" : "text-[#1e3d2f]/70"}`}>{p.desc}</p>
                <a
                  href="#plant"
                  className={
                    p.featured
                      ? "mt-6 inline-block rounded-full bg-[#dfa32e] px-6 py-3 font-archivo font-semibold text-[#1e3d2f] hover:bg-[#f2f5ec]"
                      : "mt-6 inline-block rounded-full border-2 border-[#1e3d2f] px-6 py-3 font-archivo font-semibold hover:bg-[#1e3d2f] hover:text-[#f2f5ec]"
                  }
                >
                  {p.cta}
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1e3d2f]/15 px-5 py-8 pb-28 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 font-archivo text-sm text-[#1e3d2f]/55">
          <span className="font-semibold text-[#1e3d2f]">Re:member</span>
          <span className="italic f-news text-[17px]">perennials, not annuals</span>
        </div>
      </footer>
    </div>
  );
}
