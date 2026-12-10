import type { Metadata } from "next";
import { Arrow, ChatWindow, DocWindow, FooterColumns, Logo, SkipLink } from "@/components/shared";

export const metadata: Metadata = {
  title: "Second Brain: a friendly note-taking app for every thought",
  description: "A warm, round note-taking app that works as a second brain: jot a line down, let related notes connect, and find it again in your own words.",
};

/* Iteration 5 — warm consumer. Sand and amber, round pill buttons, triptych of note cards,
   alternating surface pairs. Friendly plain copy, same product facts. */

const INK = "#3b2f23";
const AMBER = "#b45309";

const CAPTURE = [
  { t: "Type a line", d: "A sentence is a complete note. Titles and folders can wait — or never happen.", icon: "M3 5.5h18M3 12h12M3 18.5h15" },
  { t: "Say it out loud", d: "Dictate while you walk. Your words arrive as text, ready to link and search.", icon: "M12 3.5v7a2.5 2.5 0 0 0 5 0v-7a2.5 2.5 0 1 0-5 0Z|M5 11.5a7 7 0 0 0 14 0|M12 18.5V21" },
  { t: "Paste a link", d: "Drop in a page or a video. Second Brain keeps the link beside your own words about it.", icon: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 1 0-5.7-5.7L11.5 7|M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 1 0 5.7 5.7l1.8-1.7" },
];

function NoteCard({ bg, tag, title, lines }: { bg: string; tag: string; title: string; lines: string[] }) {
  return (
    <article className="rounded-[28px] p-7 ring-1 ring-black/10 shadow-[0_16px_40px_rgba(59,47,35,0.10)] transition-transform duration-200 hover:-translate-y-1" style={{ background: bg }}>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-widest" style={{ color: AMBER }}>{tag}</p>
      <h3 className="mt-3 text-[22px] font-bold leading-snug tracking-tight">{title}</h3>
      <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-neutral-700">
        {lines.map((l) => <li key={l}>{l}</li>)}
      </ul>
    </article>
  );
}

export default function Page5() {
  return (
    <div id="top" className="bg-[#f3ead9]" style={{ color: INK, fontFamily: "var(--font-geist-sans), sans-serif" }}>
      <SkipLink />
      <header className="sticky top-0 z-50 bg-[#f3ead9]/95 backdrop-blur">
        <div className="wrap-x wrap flex h-[76px] items-center justify-between gap-6">
          <Logo accent={AMBER} mono={INK} />
          <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
            <a href="#capture" className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-black/[0.05]">Capture</a>
            <a href="#ask" className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-black/[0.05]">Ask</a>
            <a href="#start" className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-black/[0.05]">Begin</a>
          </nav>
          <a href="#start" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[13px] sm:px-6 sm:text-sm font-bold text-white shadow-md shadow-amber-900/20 transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b45309]" style={{ background: AMBER }}>
            Start your first note <Arrow className="h-3 w-3" />
          </a>
        </div>
      </header>

      <main id="content">
        {/* HERO, centred, triptych of note cards below */}
        <section aria-labelledby="hero-h">
          <div data-enter className="wrap-x wrap enter flex flex-col items-center pt-14 text-center sm:pt-20">
            <p className="inline-flex min-h-10 items-center rounded-full bg-white/70 px-5 text-sm font-medium ring-1 ring-black/10">
              For students, writers, and teams of one
            </p>
            <h1 id="hero-h" className="mt-7 max-w-[18ch] text-[42px] font-bold leading-[1.06] tracking-tight sm:text-[62px] lg:text-[72px]">
              One friendly place for every thought
            </h1>
            <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-neutral-600 sm:text-xl">
              Second Brain is a note-taking app that works like a second memory: jot things down as they come, and find them again in the words you would use now.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="#start" className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-8 text-base font-bold text-white shadow-lg shadow-amber-900/20 transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b45309]" style={{ background: AMBER }}>
                Start your first note <Arrow className="h-4 w-4" />
              </a>
              <a href="#capture" className="inline-flex min-h-[52px] items-center rounded-full bg-white/80 px-8 text-base font-semibold ring-1 ring-black/15 transition-all hover:-translate-y-0.5 hover:ring-black/35 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b45309]">
                See how notes go in
              </a>
            </div>
            <p className="mt-5 font-mono text-xs text-neutral-500">Free to begin · No account needed · Your notes are plain files</p>

            <div className="mt-16 grid w-full gap-5 text-left sm:grid-cols-3">
              <NoteCard bg="#fff7e0" tag="Lecture · Biology" title="Cells, in one sitting" lines={["Mitochondria make the energy.", "Exam focus: membranes, p. 88."]} />
              <NoteCard bg="#ffffff" tag="Trip · Lisbon" title="Places Ana circled" lines={["The bookshop on Rua Garrett.", "Tram 28 after 9am gets quiet."]} />
              <NoteCard bg="#eef3e4" tag="Book notes" title="Lines worth keeping" lines={["“Attention is the work.”", "Ideas for the essay on Tuesday."]} />
            </div>
            <p className="mt-6 max-w-[52ch] text-[15px] text-neutral-600">
              Three different notebooks above, one inbox in Second Brain, linked as they go.
            </p>
          </div>
        </section>

        {/* CAPTURE */}
        <section id="capture" className="mt-24 scroll-mt-24 bg-white/60" aria-labelledby="capture-h">
          <div className="wrap-x wrap py-24 sm:py-28">
            <h2 id="capture-h" className="max-w-[22ch] text-4xl font-bold tracking-tight sm:text-5xl">
              Three ways a thought gets in
            </h2>
            <p className="mt-4 max-w-[54ch] text-lg text-neutral-600">However it arrives, typed at a desk, spoken on a walk, pasted from a browser, it lands in the same inbox and links just the same.</p>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {CAPTURE.map((c) => (
                <article key={c.t} className="rounded-[28px] bg-white p-7 ring-1 ring-black/10 transition-transform duration-200 hover:-translate-y-1">
                  <span className="grid h-14 w-14 place-items-center rounded-full" style={{ background: "#fbeed3", color: AMBER }} aria-hidden="true">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      {c.icon.split("|").map((d, i) => <path key={i} d={d} />)}
                    </svg>
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{c.t}</h3>
                  <p className="mt-2.5 leading-relaxed text-neutral-600">{c.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ASK, surface pair with the app window */}
        <section id="ask" className="scroll-mt-24" aria-labelledby="ask-h">
          <div className="wrap-x wrap grid items-center gap-14 py-24 sm:py-28 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: AMBER }}>Ask</p>
              <h2 id="ask-h" className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                Half-remembered is enough
              </h2>
              <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-neutral-600">
                “Which tomatoes did I plan for the sunny bed?” is a perfectly good search. Second Brain finds the notes, answers in a line, and shows every page it used, then you open the note itself.
              </p>
              <ul className="mt-8 space-y-3.5">
                {["Search by the words in the note, or by the question you would ask today", "Related notes are linked for you, confirm once, both pages gain a backlink", "Works offline; every note is a Markdown file you own"].map((t) => (
                  <li key={t} className="flex gap-3 text-[16px]">
                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white" style={{ background: AMBER }} aria-hidden="true">
                      <svg className="h-3 w-3" viewBox="0 0 12 12"><path d="m2.5 6.5 2.3 2.3L9.5 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ChatWindow dark={false} />
          </div>
        </section>

        {/* DOC, second surface pair */}
        <section className="bg-white/60" aria-labelledby="doc-h">
          <div className="wrap-x wrap grid items-center gap-14 py-24 sm:py-28 lg:grid-cols-2">
            <div className="order-2 lg:order-1"><DocWindow tone="warm" /></div>
            <div className="order-1 lg:order-2">
              <h2 id="doc-h" className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                A note you can work in, not just keep
              </h2>
              <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-neutral-600">
                Checklists sit inside the note they belong to. Backlinks sit at the foot of the page. The garden log, the seed order and the sunny-bed plan all point at each other, no folders to tidy first.
              </p>
              <a href="#start" className="mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full px-8 text-base font-bold text-white shadow-lg shadow-amber-900/20 transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#b45309]" style={{ background: AMBER }}>
                Start your first note <Arrow className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* CLOSE */}
        <footer id="start" className="scroll-mt-24" aria-labelledby="close-h">
          <div className="wrap-x wrap py-24 sm:py-28">
            <div className="rounded-[36px] px-7 py-14 text-center text-white sm:px-14" style={{ background: INK }}>
              <h2 id="close-h" className="mx-auto max-w-[18ch] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                Your first note takes one line
              </h2>
              <p className="mx-auto mt-4 max-w-[46ch] text-lg text-neutral-300">Free to begin. No account, no folder scheme, just the line, saved as a file on your device.</p>
              <a href="#start" className="mt-9 inline-flex min-h-[54px] items-center gap-2 rounded-full bg-white px-9 text-base font-bold text-[#3b2f23] transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-white">
                Start your first note <Arrow className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-16">
              <FooterColumns note="A friendly note-taking app that works as a second brain, for school, work, and half-formed ideas at any hour." />
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
