import type { Metadata } from "next";
import { Arrow, ChatWindow, FooterColumns, Graph, Logo, SkipLink } from "@/components/shared";

export const metadata: Metadata = {
  title: "Second Brain: think in webs of notes, not folders",
  description: "A note-taking app built as a web: notes link to their neighbours, and a question in your own words returns the notes themselves — with sources.",
};

/* Iteration 4 — web. Blue-black / cornflower, statement hero over a pulsing graph,
   hub diagram, close-word footer. Mono labels, sharp edges. */

const BLUE = "#5ab9fc";
const BG = "#0a0d14";

export default function Page4() {
  return (
    <div id="top" className="text-[#e9edf3]" style={{ background: BG, fontFamily: "var(--font-geist-sans), sans-serif" }}>
      <SkipLink />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0d14]/94 backdrop-blur">
        <div className="wrap-x wrap flex h-[72px] items-center justify-between gap-6">
          <Logo accent={BLUE} mono="#e9edf3" />
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            <a href="#web" className="inline-flex min-h-11 items-center font-mono text-[13px] uppercase tracking-widest text-neutral-400 transition-colors hover:text-white">The web</a>
            <a href="#lanes" className="inline-flex min-h-11 items-center font-mono text-[13px] uppercase tracking-widest text-neutral-400 transition-colors hover:text-white">Lanes</a>
            <a href="#ask" className="inline-flex min-h-11 items-center font-mono text-[13px] uppercase tracking-widest text-neutral-400 transition-colors hover:text-white">Ask</a>
          </nav>
          <a href="#start" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md px-4 text-[13px] sm:px-5 sm:text-sm font-bold text-[#0a0d14] transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#5ab9fc]" style={{ background: BLUE }}>
            Start your first note <Arrow className="h-3 w-3" />
          </a>
        </div>
      </header>

      <main id="content">
        {/* HERO, statement over the graph */}
        <section className="relative overflow-hidden" aria-labelledby="hero-h">
          <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
            <Graph stroke={BLUE} hubLabel="" bare />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,transparent_30%,#0a0d14_88%)]" aria-hidden="true" />
          <div data-enter className="wrap-x wrap enter relative flex min-h-[calc(100vh-72px)] flex-col items-center justify-center py-24 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: BLUE }}>Note-taking app · second brain</p>
            <h1 id="hero-h" className="mt-7 max-w-[14ch] text-[48px] font-bold leading-[1.02] tracking-[-0.03em] sm:text-[76px] lg:text-[92px]">
              Think in webs, not folders
            </h1>
            <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-neutral-300 sm:text-xl">
              Every note links to its neighbours. Capture a line, let the connections form, and ask for the note later in the words you remember.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="#start" className="inline-flex min-h-12 items-center gap-2 rounded-md px-7 text-[15px] font-bold text-[#0a0d14] transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-white" style={{ background: BLUE }}>
                Start your first note <Arrow className="h-3.5 w-3.5" />
              </a>
              <a href="#web" className="inline-flex min-h-12 items-center rounded-md px-7 text-[15px] font-medium ring-1 ring-white/30 transition-all hover:-translate-y-0.5 hover:ring-white/70 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-white">
                See the web
              </a>
            </div>
            <p className="mt-6 font-mono text-xs text-neutral-500">Markdown files · Works offline · No account needed</p>
          </div>
        </section>

        {/* THE WEB, hub diagram */}
        <section id="web" className="scroll-mt-20 border-t border-white/10" aria-labelledby="web-h">
          <div className="wrap-x wrap grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-2">
            <div className="order-2 lg:order-1 rounded-md bg-[#131824] p-6 ring-1 ring-white/10 sm:p-8" style={{ color: BLUE }}>
              <Graph stroke={BLUE} />
            </div>
            <div className="order-1 lg:order-2">
              <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: BLUE }}>The web</p>
              <h2 id="web-h" className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                A note is a place, <span className="text-neutral-500">its links are the streets.</span>
              </h2>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-neutral-400">
                Open “Tomato varieties to try” and the foot of the page lists the garden log, the seed order and the sunny-bed plan, each with a line showing why it is linked.
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  ["Links you approve", "Second Brain proposes; you confirm. Nothing is connected in secret."],
                  ["Backlinks on every page", "Change one note and its neighbours both show the new connection."],
                ].map(([t, d]) => (
                  <li key={t} className="border-l-2 pl-5" style={{ borderColor: BLUE }}>
                    <h3 className="font-semibold">{t}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-neutral-400">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* LANES, one input, processor, three parallel lanes */}
        <section id="lanes" className="scroll-mt-20 border-t border-white/10 bg-[#0d1019]" aria-labelledby="lanes-h">
          <div className="wrap-x wrap py-24 sm:py-32">
            <h2 id="lanes-h" className="max-w-[24ch] text-4xl font-bold tracking-tight sm:text-5xl">
              One line in, <span className="text-neutral-500">three lanes carry it.</span>
            </h2>
            <div className="mt-14 rounded-md bg-[#131824] p-6 ring-1 ring-white/10 sm:p-10" style={{ color: BLUE }}>
              <svg viewBox="0 0 1040 330" className="w-full" role="img" aria-label="Diagram: a captured line enters Second Brain, which saves, links and indexes it in parallel">
                <line x1="150" y1="165" x2="330" y2="165" stroke={BLUE} strokeWidth="1.4" opacity="0.4" />
                <line className="pulse-line" x1="150" y1="165" x2="330" y2="165" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
                {[55, 165, 275].map((y, i) => (
                  <g key={y}>
                    <line x1="520" y1="165" x2="760" y2={y} stroke={BLUE} strokeWidth="1.4" opacity="0.4" />
                    <line className="pulse-line" x1="520" y1="165" x2="760" y2={y} stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" style={{ animationDelay: `${i * 0.35}s` }} />
                  </g>
                ))}
                <rect x="24" y="128" width="126" height="74" rx="8" fill="#0a0d14" stroke={BLUE} strokeWidth="1.6" />
                <text x="87" y="160" textAnchor="middle" fontSize="16" fill="#e9edf3">One line</text>
                <text x="87" y="183" textAnchor="middle" fontSize="13" fontFamily="monospace" fill={BLUE}>typed · spoken · pasted</text>
                <rect x="332" y="104" width="188" height="122" rx="8" fill={BLUE} />
                <text x="426" y="158" textAnchor="middle" fontSize="19" fontWeight="700" fill="#0a0d14">Second Brain</text>
                <text x="426" y="185" textAnchor="middle" fontSize="14" fontFamily="monospace" fill="#0a0d14">on your device</text>
                {[["Save", "Markdown file, in place", 55], ["Link", "neighbours proposed", 165], ["Index", "words you would use", 275]].map(([t, s, y]) => (
                  <g key={t as string}>
                    <rect x="762" y={(y as number) - 34} width="250" height="68" rx="8" fill="#0a0d14" stroke={BLUE} strokeWidth="1.6" />
                    <text x="887" y={(y as number) - 2} textAnchor="middle" fontSize="17" fontWeight="600" fill="#e9edf3">{t}</text>
                    <text x="887" y={(y as number) + 22} textAnchor="middle" fontSize="13" fontFamily="monospace" fill={BLUE}>{s}</text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {[
                ["Save", "The line becomes a Markdown file in the folder you chose. Nothing waits on a server."],
                ["Link", "Related notes are proposed as neighbours, with the shared words shown."],
                ["Index", "The note is searchable by the words in it and by the question you would ask today."],
              ].map(([t, d], i) => (
                <div key={t}>
                  <h3 className="font-mono text-sm font-bold uppercase tracking-widest" style={{ color: BLUE }}>Lane {i + 1}, {t}</h3>
                  <p className="mt-2.5 leading-relaxed text-neutral-400">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ASK */}
        <section id="ask" className="scroll-mt-20 border-t border-white/10" aria-labelledby="ask-h">
          <div className="wrap-x wrap grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: BLUE }}>Ask</p>
              <h2 id="ask-h" className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Ask like a person. <span className="text-neutral-500">Answer like a footnote.</span>
              </h2>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-neutral-400">
                “Which tomatoes did I plan for the sunny bed?” returns the answer with the three notes it came from. Open any of them and read the original line.
              </p>
              <p className="mt-6 font-mono text-sm text-neutral-500">Sources shown · Original wording kept · Offline</p>
            </div>
            <ChatWindow dark />
          </div>
        </section>

        {/* CLOSE, close-word footer */}
        <footer id="start" className="scroll-mt-20 border-t border-white/10" aria-labelledby="close-h">
          <div className="wrap-x wrap pt-24">
            <div className="flex flex-wrap items-center justify-between gap-8">
              <div>
                <h2 id="close-h" className="text-4xl font-bold tracking-tight sm:text-5xl">Start your first note</h2>
                <p className="mt-3 text-lg text-neutral-400">Free to begin. One line is a complete start.</p>
              </div>
              <a href="#start" className="inline-flex min-h-14 items-center gap-2 rounded-md px-8 text-base font-bold text-[#0a0d14] transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-white" style={{ background: BLUE }}>
                Start your first note <Arrow className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-14 select-none text-center text-[13.5vw] font-bold leading-none tracking-[-0.02em] text-white/[0.07] lg:text-[168px]" aria-hidden="true">
              SECOND BRAIN
            </p>
            <FooterColumns dark note="A note-taking app built as a web: capture a line, link its neighbours, ask in your own words." />
          </div>
        </footer>
      </main>
    </div>
  );
}
