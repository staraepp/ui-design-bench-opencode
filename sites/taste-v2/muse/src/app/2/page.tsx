import type { Metadata } from "next";
import { Arrow, FooterColumns, Graph, SkipLink } from "@/components/shared";
import { PeekList } from "@/components/motion";

export const metadata: Metadata = {
  title: "Second Brain: notes that find their way back to you",
  description: "A note-taking app for writers and readers. Capture a thought, watch related notes link, and find the page again in the words you would use now.",
};

/* Iteration 2 — editorial. Paper cream and rust, Fraunces serif with marginalia.
   Structure: chapters with a peek frame, then a type-led statement screen. */

const SERIF = "var(--font-fraunces), Georgia, serif";
const INK = "#1c1a16";
const RUST = "#b44a22";

function RowHead({ n, t, d }: { n: string; t: string; d: string }) {
  return (
    <>
      <p className="font-mono text-sm" style={{ color: RUST }}>{n}</p>
      <h3 className="mt-2 text-2xl sm:text-3xl" style={{ fontFamily: SERIF }}>{t}</h3>
      <p className="mt-2 max-w-[46ch] leading-relaxed opacity-75">{d}</p>
    </>
  );
}

function FrameNote({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="rounded-sm bg-[#fffdf8] p-7 shadow-[0_18px_50px_rgba(28,26,22,0.12)] ring-1 ring-black/10">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: RUST }}>{title}</p>
      <ul className="mt-4 space-y-3" style={{ fontFamily: SERIF }}>
        {lines.map((l) => <li key={l} className="text-lg italic leading-snug">{l}</li>)}
      </ul>
    </div>
  );
}

export default function Page2() {
  return (
    <div id="top" className="bg-[#f6f1e7] text-[#1c1a16]" style={{ color: INK }}>
      <SkipLink />
      <header className="sticky top-0 z-50 border-b border-black/15 bg-[#f6f1e7]/95 backdrop-blur">
        <div className="wrap-x wrap flex h-[72px] items-center justify-between gap-6">
          <a href="#top" className="flex min-h-11 items-center text-[22px] tracking-tight" style={{ fontFamily: SERIF }}>
            Second&nbsp;Brain<span style={{ color: RUST }}>.</span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            <a href="#chapters" className="inline-flex min-h-11 items-center text-[15px] underline decoration-transparent decoration-1 underline-offset-4 transition-all hover:decoration-[#b44a22]">Chapters</a>
            <a href="#graph" className="inline-flex min-h-11 items-center text-[15px] underline decoration-transparent decoration-1 underline-offset-4 transition-all hover:decoration-[#b44a22]">The web of notes</a>
            <a href="#start" className="inline-flex min-h-11 items-center text-[15px] underline decoration-transparent decoration-1 underline-offset-4 transition-all hover:decoration-[#b44a22]">Begin</a>
          </nav>
          <a href="#start" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[13px] sm:px-5 sm:text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b44a22]" style={{ background: INK }}>
            Start your first note <Arrow className="h-3 w-3" />
          </a>
        </div>
      </header>

      <main id="content">
        {/* HERO — editorial split: display serif left, notebook page right */}
        <section aria-labelledby="hero-h">
          <div className="wrap-x wrap grid items-center gap-14 py-16 sm:py-24 lg:min-h-[calc(100vh-72px)] lg:grid-cols-12">
            <div data-enter className="enter lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: RUST }}>A note-taking app · Est. for writers</p>
              <h1 id="hero-h" className="mt-6 text-[46px] leading-[1.05] tracking-[-0.01em] sm:text-[68px] lg:text-[80px]" style={{ fontFamily: SERIF }}>
                Notes that find their <em className="italic" style={{ color: RUST }}>way back</em> to you
              </h1>
              <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-neutral-700">
                Second Brain keeps every note as a plain Markdown file, links the ones that belong together, and answers a question in your own words, sources attached.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#start" className="inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b44a22]" style={{ background: RUST }}>
                  Start your first note <Arrow className="h-3.5 w-3.5" />
                </a>
                <a href="#chapters" className="inline-flex min-h-12 items-center rounded-full px-7 text-[15px] font-medium ring-1 ring-black/40 transition-all hover:-translate-y-0.5 hover:ring-black active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b44a22]">
                  Read the chapters
                </a>
              </div>
              <p className="mt-6 font-mono text-xs text-neutral-500">No account needed · Works offline · Markdown files</p>
            </div>

            <div className="relative lg:col-span-5">
              <div className="absolute -left-4 top-6 bottom-6 w-px bg-[#b44a22]/60" />
              <div className="rotate-0 rounded-sm bg-[#fffdf8] p-7 shadow-[0_24px_60px_rgba(28,26,22,0.14)] ring-1 ring-black/10 sm:p-9">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: RUST }}>From the inbox</p>
                <ul className="mt-5 space-y-4" style={{ fontFamily: SERIF }}>
                  <li className="text-[19px] italic leading-snug">Sungold for the sunny bed, sweet, early, keeps going into September.</li>
                  <li className="text-[19px] italic leading-snug">Ana wants the cherry-picker fixed before the harvest.</li>
                  <li className="text-[19px] italic leading-snug">Re-read: the chapters on grafting, p. 112.</li>
                </ul>
                <div className="mt-7 border-t border-dashed border-black/20 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">Suggested links</p>
                  <p className="mt-2 text-sm text-neutral-600" style={{ fontFamily: SERIF }}>Garden log · Seed order, spring · Sunny bed plan</p>
                </div>
              </div>
              <p className="mt-5 pl-5 font-mono text-xs text-neutral-500">inbox → linked, by Second Brain</p>
            </div>
          </div>
        </section>

        {/* CHAPTERS, peek frame moment */}
        <section id="chapters" className="scroll-mt-20 border-t border-black/15" aria-labelledby="chapters-h">
          <div className="wrap-x wrap py-24 sm:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="chapters-h" className="max-w-[20ch] text-4xl leading-tight sm:text-5xl" style={{ fontFamily: SERIF }}>
                Three chapters, <span className="italic text-neutral-500">one continuous notebook.</span>
              </h2>
              <p className="max-w-[34ch] text-[15px] leading-relaxed text-neutral-600">Move down the chapters. The page on the right follows along.</p>
            </div>
            <div className="mt-14">
              <PeekList
                rows={[
                  <RowHead key={1} n="Chapter I" t="Capture the thought as it arrives" d="One line is enough. Type it, say it, or paste the link, the note lands in your inbox as a Markdown file, titled by its first words." />,
                  <RowHead key={2} n="Chapter II" t="Let related notes introduce themselves" d="Second Brain reads each new note against the old ones and proposes links. Confirm them, and both pages gain a backlink to each other." />,
                  <RowHead key={3} n="Chapter III" t="Ask, and be shown the page" d="When the title escapes you, ask in plain words. The answer carries its sources, so the note itself is always one tap away." />,
                ]}
                frames={[
                  <FrameNote key={1} title="Inbox, Tuesday" lines={["“Call the seed merchant about Sungold.”", "Say it, type it, paste it, it is filed as written."]} />,
                  <FrameNote key={2} title="A link is proposed" lines={["Tomato varieties to try", "↳ Garden log, the sunny bed, March entry"]} />,
                  <FrameNote key={3} title="Asked in your own words" lines={["“Which tomatoes for the sunny bed?”", "Sungold and Cherokee Purple, Garden log, tomato bed 2."]} />,
                ]}
              />
            </div>
          </div>
        </section>

        {/* STATEMENT, type-led moment */}
        <section className="border-t border-black/15 bg-[#efe6d4]" aria-labelledby="statement-h">
          <div className="wrap-x wrap flex min-h-[78vh] flex-col justify-center py-24">
            <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: RUST }}>The short version</p>
            <h2 id="statement-h" className="mt-6 max-w-[16ch] text-[42px] leading-[1.12] sm:text-[64px] lg:text-[76px]" style={{ fontFamily: SERIF }}>
              Write it once. <span className="italic" style={{ color: RUST }}>Find it again</span> in the words you would use today.
            </h2>
            <p className="mt-8 max-w-[54ch] text-lg leading-relaxed text-neutral-700">
              That is the whole bargain. No folder scheme to design, no titles to perfect, the linking and the asking carry the rest.
            </p>
          </div>
        </section>

        {/* GRAPH */}
        <section id="graph" className="scroll-mt-20 border-t border-black/15" aria-labelledby="graph-h">
          <div className="wrap-x wrap grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: RUST }}>The web of notes</p>
              <h2 id="graph-h" className="mt-4 text-4xl leading-tight sm:text-5xl" style={{ fontFamily: SERIF }}>
                Every note, <span className="italic text-neutral-500">a neighbour to something.</span>
              </h2>
              <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-neutral-700">
                Open any note and its neighbours are listed at the foot of the page. The garden log finds the seed order; the seed order finds the plan for the sunny bed.
              </p>
              <a href="#start" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b44a22]" style={{ background: INK }}>
                Start your first note <Arrow className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="rounded-sm bg-[#fffdf8] p-6 ring-1 ring-black/10" style={{ color: "#8a5a35" }}>
              <Graph stroke="#b44a22" />
            </div>
          </div>
        </section>

        {/* CLOSE, footer statement */}
        <footer id="start" className="scroll-mt-20 border-t-2 border-black/70" aria-labelledby="close-h">
          <div className="wrap-x wrap pb-4 pt-24">
            <h2 id="close-h" className="max-w-[18ch] text-4xl leading-tight sm:text-6xl" style={{ fontFamily: SERIF }}>
              Begin with <span className="italic" style={{ color: RUST }}>one honest note.</span>
            </h2>
            <p className="mt-4 text-lg text-neutral-600">Free to begin. The first note is a file on your device, not a form to fill in.</p>
            <a href="#start" className="mt-10 inline-flex min-h-14 items-center gap-2 rounded-full px-9 text-base font-semibold text-white transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b44a22]" style={{ background: RUST }}>
              Start your first note <Arrow className="h-4 w-4" />
            </a>
            <p className="mt-16 select-none text-center text-[16vw] leading-none tracking-tight text-black/10 lg:text-[150px]" style={{ fontFamily: SERIF }} aria-hidden="true">
              second brain
            </p>
            <FooterColumns note="A note-taking app for writers and readers, capture, link, and ask in your own words." />
          </div>
        </footer>
      </main>
    </div>
  );
}
