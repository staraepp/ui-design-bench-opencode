import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";

const display = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "04 · Swiss system",
  description:
    "A precise, Swiss-inspired concept for Lattice — everything you know, in one place.",
};

const monoFont = "font-[family-name:var(--font-plex)]";

export default function IterationFour() {
  return (
    <div
      className={`${display.className} ${display.variable} ${mono.variable} min-h-screen bg-[#F1F0EB] text-[#111111] selection:bg-[#FF3D00] selection:text-white`}
    >
      {/* Micro bar */}
      <div className="border-b border-[#111]/25">
        <div className={`${monoFont} mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-2 text-[9px] uppercase tracking-[0.14em] text-[#111]/55`}>
          <span>Lattice® — Second brain system</span>
          <span className="hidden md:block">
            A note-taking instrument for people who think in networks
          </span>
          <span className="hidden sm:block">Est. 2026 / v4.0</span>
        </div>
      </div>

      {/* Nav */}
      <header className="border-b border-[#111]/25">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4">
          <a href="#" className="flex items-center gap-3" aria-label="Lattice home">
            <span className="flex h-9 w-9 items-center justify-center bg-[#111]">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M5.5 6.5 11 4l5.5 2.5v9L11 18l-5.5-2.5v-9Z" stroke="#F1F0EB" strokeWidth="1" opacity="0.55" />
                <circle cx="11" cy="11" r="2.2" fill="#FF3D00" />
                <circle cx="5.5" cy="6.5" r="1.2" fill="#F1F0EB" />
                <circle cx="16.5" cy="6.5" r="1.2" fill="#F1F0EB" />
                <circle cx="11" cy="18" r="1.2" fill="#F1F0EB" />
              </svg>
            </span>
            <span className="text-[19px] font-extrabold tracking-[-0.045em]">LATTICE</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {[
              ["System", "01"],
              ["Graph", "02"],
              ["Recall", "03"],
              ["Pricing", "04"],
            ].map(([label, n]) => (
              <a
                key={label}
                href="#"
                className={`${monoFont} group flex items-start gap-1 text-[10px] uppercase tracking-[0.12em] text-[#111]/65 transition hover:text-[#111]`}
              >
                {label}
                <sup className="text-[7px] text-[#FF3D00]">{n}</sup>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href="#" className={`${monoFont} hidden text-[10px] uppercase tracking-[0.12em] text-[#111]/65 hover:text-[#111] sm:block`}>
              Sign in
            </a>
            <a
              href="#begin"
              className={`${monoFont} bg-[#111] px-4 py-2.5 text-[10px] uppercase tracking-[0.12em] text-[#F1F0EB] transition hover:bg-[#FF3D00]`}
            >
              Get started ↗
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1440px]">
          <div className={`${monoFont} flex items-center justify-between border-b border-[#111]/20 px-5 py-2.5 text-[9px] uppercase tracking-[0.14em] text-[#111]/50`}>
            <span>01 / Overview</span>
            <span className="hidden sm:block">Second brain, first class</span>
            <span className="flex items-center gap-1.5">
              Scroll <span aria-hidden="true">↓</span>
            </span>
          </div>

          <div className="grid grid-cols-12 border-b border-[#111]/25">
            <div className="col-span-12 border-[#111]/25 px-5 pb-8 pt-8 lg:col-span-9 lg:border-r lg:pb-12 lg:pt-10">
              <p className={`${monoFont} mb-6 text-[10px] uppercase tracking-[0.1em] text-[#FF3D00]`}>
                ● A second brain, built like a system
              </p>
              <h1 className="text-[clamp(3.4rem,8.2vw,8rem)] font-extrabold leading-[0.84] tracking-[-0.065em]">
                Everything
                <br />
                you know.
                <br />
                One <span className="text-[#FF3D00]">place.</span>
              </h1>

              <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
                <p className="max-w-md text-[14px] leading-[1.65] text-[#111]/70">
                  Capture the thought. Connect it to everything it touches.
                  Retrieve it years later, in context. Lattice is a note-taking
                  instrument with the rigour of a workshop and the speed of a
                  reflex.
                </p>
                <div className={`${monoFont} hidden shrink-0 border border-[#111]/30 px-4 py-3 text-[9px] uppercase leading-[1.9] tracking-[0.1em] text-[#111]/55 sm:block`}>
                  <p>40,000 operators</p>
                  <p>12.4M connections</p>
                  <p className="text-[#FF3D00]">0 bytes tracked</p>
                </div>
              </div>
            </div>

            <aside className="col-span-12 flex flex-col justify-between gap-8 px-5 py-8 lg:col-span-3">
              <div>
                <span className="mb-5 flex h-7 w-7 items-center justify-center bg-[#FF3D00]">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 1v14M1 8h14M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="#F1F0EB" strokeWidth="1.4" />
                  </svg>
                </span>
                <p className={`${monoFont} text-[9px] uppercase leading-relaxed tracking-[0.14em] text-[#111]/45`}>
                  Notes are not files.
                  <br />
                  They are relationships.
                </p>
                <p className="mt-4 text-[13px] leading-[1.7] text-[#111]/70">
                  One place for the reading, the making, the wondering, and the
                  strange little connections in between.
                </p>
              </div>

              <div>
                <a
                  href="#begin"
                  className="group flex items-center justify-between border-t border-[#111] pt-3 text-[12px] font-semibold"
                >
                  <span>Open your archive</span>
                  <span className="text-[#FF3D00] transition group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </a>
                <p className={`${monoFont} mt-3 text-[8.5px] uppercase tracking-[0.1em] text-[#111]/40`}>
                  Free / 1,000 notes / no card
                </p>
              </div>
            </aside>
          </div>

          {/* Capability strip */}
          <div className={`${monoFont} grid grid-cols-2 border-b border-[#111]/25 text-[9px] uppercase tracking-[0.12em] text-[#111]/55 md:grid-cols-4`}>
            {[
              ["Plain text", "No lock-in"],
              ["Local-first", "Offline native"],
              ["Bidirectional", "Links by default"],
              ["Cited recall", "Answers with sources"],
            ].map(([name, note], index) => (
              <div
                key={name}
                className={`flex items-center justify-between gap-2 px-5 py-3 ${
                  index < 3 ? "md:border-r md:border-[#111]/20" : ""
                } ${index % 2 === 0 ? "border-r border-[#111]/20 md:border-r" : ""} ${
                  index < 2 ? "border-b border-[#111]/20 md:border-b-0" : ""
                }`}
              >
                <span className="text-[#111]">{name}</span>
                <span className="text-right text-[#111]/35">{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Product preview */}
        <section className="mx-auto max-w-[1440px] px-5 py-10">
          <div className={`${monoFont} mb-3 flex items-center justify-between text-[9px] uppercase tracking-[0.14em] text-[#111]/45`}>
            <span>Fig. 01 — The workbench</span>
            <span className="hidden sm:block">Shown at 100% / actual interface</span>
          </div>

          <div className="overflow-hidden border border-[#111] bg-[#FDFDFB]">
            <div className="flex items-center justify-between border-b border-[#111] bg-[#F1F0EB] px-4 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full border border-[#111]/40" />
                <span className="h-2 w-2 rounded-full border border-[#111]/40" />
                <span className="h-2 w-2 rounded-full bg-[#FF3D00]" />
              </div>
              <span className={`${monoFont} text-[8.5px] tracking-[0.08em] text-[#111]/40`}>
                lattice.app / studio / notes / 041
              </span>
              <span className={`${monoFont} text-[8.5px] uppercase tracking-[0.1em] text-[#111]/40`}>
                Saved
              </span>
            </div>

            <div className="grid min-h-[430px] grid-cols-12">
              {/* Sidebar */}
              <aside className="col-span-3 hidden border-r border-[#111]/20 p-4 md:block">
                <div className={`${monoFont} flex items-center justify-between text-[8px] uppercase tracking-[0.12em] text-[#111]/35`}>
                  <span>Lattice / Studio</span>
                  <span>⌘</span>
                </div>
                <div className={`${monoFont} mt-3 border border-[#111]/20 px-2 py-1.5 text-[8.5px] text-[#111]/35`}>
                  Search notes…&nbsp;&nbsp;⌘K
                </div>

                <nav className="mt-5 space-y-1">
                  {[
                    ["Today", "14", true],
                    ["All notes", "148", false],
                    ["Graph", "·", false],
                    ["Recall", "·", false],
                    ["Archive", "62", false],
                  ].map(([label, count, active]) => (
                    <div
                      key={label as string}
                      className={`flex items-center justify-between px-2 py-1.5 text-[10.5px] ${
                        active ? "bg-[#111] text-[#F1F0EB]" : "text-[#111]/60"
                      }`}
                    >
                      <span>{label as string}</span>
                      <span className={`${monoFont} text-[8px] opacity-50`}>{count as string}</span>
                    </div>
                  ))}
                </nav>

                <p className={`${monoFont} mt-6 text-[8px] uppercase tracking-[0.14em] text-[#111]/30`}>
                  Recent
                </p>
                <div className="mt-2 space-y-2.5">
                  {[
                    ["The shape of a good idea", true],
                    ["Notes on attention", false],
                    ["Week 16 — studio", false],
                    ["Reading: The Creative Act", false],
                    ["A slower inbox", false],
                  ].map(([title, active]) => (
                    <div
                      key={title as string}
                      className={`border-l-2 pl-2 text-[10px] leading-snug ${
                        active ? "border-[#FF3D00] font-semibold text-[#111]" : "border-transparent text-[#111]/50"
                      }`}
                    >
                      {title as string}
                    </div>
                  ))}
                </div>
              </aside>

              {/* Editor */}
              <article className="col-span-12 border-r-0 border-[#111]/20 p-5 md:col-span-6 md:border-r md:p-7">
                <div className={`${monoFont} flex items-center gap-2 text-[8px] uppercase tracking-[0.12em] text-[#111]/35`}>
                  <span>Notes</span>
                  <span>/</span>
                  <span>Attention</span>
                  <span>/</span>
                  <span className="text-[#FF3D00]">041</span>
                </div>

                <h2 className="mt-4 text-[26px] font-extrabold leading-[1.05] tracking-[-0.045em]">
                  The shape of a good idea
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-3 border-b border-[#111]/15 pb-3">
                  <span className={`${monoFont} text-[8px] uppercase tracking-[0.1em] text-[#111]/35`}>
                    14 Apr 2026 · 4 min read
                  </span>
                  <span className={`${monoFont} border border-[#111]/20 px-1.5 py-0.5 text-[7.5px] uppercase tracking-[0.08em] text-[#111]/45`}>
                    Evergreen
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-[11.5px] leading-[1.75] text-[#111]/70">
                  <p>
                    An idea is not a thing you have. It is a relationship you
                    notice — between two notes that were sitting quietly next to
                    each other.
                  </p>
                  <p>
                    The work is to keep the notes close enough that the
                    relationship becomes visible. This is why{" "}
                    <span className="border-b border-[#FF3D00] font-medium text-[#111]">
                      [[attention]]
                    </span>{" "}
                    matters more than storage.
                  </p>
                  <blockquote className="border-l-2 border-[#FF3D00] pl-3 text-[12px] font-medium italic text-[#111]/80">
                    “The mind is a network, not a filing cabinet.”
                  </blockquote>
                  <p>
                    Link the fragment to the question. Link the question to the
                    person who asked it. Let the shape emerge.
                  </p>
                </div>

                <div className={`${monoFont} mt-5 flex flex-wrap gap-1.5 text-[7.5px] uppercase tracking-[0.08em]`}>
                  {["#attention", "#creative-practice", "#evergreen"].map((tag) => (
                    <span key={tag} className="border border-[#111]/20 px-1.5 py-0.5 text-[#111]/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>

              {/* Connections */}
              <aside className="col-span-12 p-5 md:col-span-3">
                <p className={`${monoFont} text-[8px] uppercase tracking-[0.14em] text-[#111]/30`}>
                  Linked from — 07
                </p>
                <div className="mt-3 space-y-3">
                  {[
                    ["A slower inbox", "note · 2 backlinks"],
                    ["On making room for ideas", "note · 5 backlinks"],
                    ["Attention as material", "essay · draft"],
                    ["Reading — The Creative Act", "highlight"],
                  ].map(([title, meta]) => (
                    <div key={title} className="border-b border-[#111]/12 pb-2.5">
                      <p className="text-[10px] font-medium leading-snug text-[#111]/75">{title}</p>
                      <p className={`${monoFont} mt-1 text-[7.5px] uppercase tracking-[0.08em] text-[#111]/30`}>
                        {meta}
                      </p>
                    </div>
                  ))}
                </div>

                <p className={`${monoFont} mt-5 text-[8px] uppercase tracking-[0.14em] text-[#111]/30`}>
                  Graph
                </p>
                <div className="mt-2 border border-[#111]/20 bg-[#F7F6F2] p-2">
                  <svg viewBox="0 0 180 110" className="h-auto w-full" aria-hidden="true">
                    {[
                      [90, 55, 40, 25],
                      [90, 55, 140, 22],
                      [90, 55, 148, 80],
                      [90, 55, 45, 88],
                      [40, 25, 16, 48],
                      [140, 22, 160, 50],
                    ].map(([x1, y1, x2, y2], index) => (
                      <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#111" strokeWidth="0.7" opacity="0.4" />
                    ))}
                    {[
                      [90, 55, 6, "#FF3D00"],
                      [40, 25, 4, "#111"],
                      [140, 22, 4, "#111"],
                      [148, 80, 3.5, "#111"],
                      [45, 88, 3, "#111"],
                      [16, 48, 2.5, "#111"],
                      [160, 50, 2.5, "#FF3D00"],
                    ].map(([cx, cy, r, fill], index) => (
                      <circle key={index} cx={cx} cy={cy} r={r} fill={String(fill)} />
                    ))}
                  </svg>
                </div>
                <p className={`${monoFont} mt-2 text-[7px] uppercase tracking-[0.08em] text-[#111]/30`}>
                  6 nodes · 2 new
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mx-auto max-w-[1440px] border-y border-[#111]/25">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              ["40,000", "Operators worldwide", "01"],
              ["12.4M", "Connections made", "02"],
              ["180ms", "Median recall", "03"],
              ["100%", "Portable plain text", "04"],
            ].map(([value, label, n], index) => (
              <div
                key={label}
                className={`px-5 py-7 ${index < 3 ? "md:border-r md:border-[#111]/25" : ""} ${
                  index % 2 === 0 ? "border-r border-[#111]/25 md:border-r" : ""
                } ${index < 2 ? "border-b border-[#111]/25 md:border-b-0" : ""}`}
              >
                <div className="flex items-baseline justify-between">
                  <p className="text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold tracking-[-0.05em]">{value}</p>
                  <span className={`${monoFont} text-[8px] text-[#FF3D00]`}>{n}</span>
                </div>
                <p className={`${monoFont} mt-1.5 text-[8.5px] uppercase tracking-[0.1em] text-[#111]/45`}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="mx-auto max-w-[1440px] px-5 py-20 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className={`${monoFont} text-[9px] uppercase tracking-[0.16em] text-[#FF3D00]`}>
                02 / Capabilities
              </p>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
                A system,
                <br />
                not a feature list.
              </h2>
            </div>
            <p className="max-w-md text-[13.5px] leading-[1.75] text-[#111]/65 lg:col-span-5 lg:col-start-8 lg:justify-self-end">
              Every capability exists for one reason: to shorten the distance
              between noticing something and using it. Nothing here is
              decoration.
            </p>
          </div>

          <div className="mt-12 border-t border-[#111]/25">
            {[
              {
                n: "01",
                title: "Bidirectional links",
                text: "Mention a note by name and the connection is written both ways. Context accumulates without maintenance.",
                meta: "WRITE → LINK → FORGET",
              },
              {
                n: "02",
                title: "The graph, at eye level",
                text: "Not a screensaver. A working map of themes, clusters, and the odd notes that never quite fit — filterable, searchable, useful.",
                meta: "148 NODES / 612 EDGES",
              },
              {
                n: "03",
                title: "Recall with receipts",
                text: "Ask a plain-language question. Get a direct answer built only from your notes, with every claim linked back to its source.",
                meta: "LOCAL INDEX / CITED",
              },
              {
                n: "04",
                title: "Local-first, forever",
                text: "Plain Markdown on your disk. End-to-end encrypted sync when you want it. Export and leave whenever you like. No lock-in, by construction.",
                meta: "YOUR DISK / YOUR RULES",
              },
            ].map((feature) => (
              <div
                key={feature.n}
                className="group grid grid-cols-1 gap-3 border-b border-[#111]/25 px-2 py-7 transition-colors hover:bg-[#111] hover:text-[#F1F0EB] md:grid-cols-12 md:items-center md:gap-5 md:px-3"
              >
                <span className={`${monoFont} text-[9px] text-[#FF3D00] md:col-span-1`}>{feature.n}</span>
                <h3 className="text-[21px] font-bold tracking-[-0.035em] md:col-span-4 lg:text-[24px]">
                  {feature.title}
                </h3>
                <p className="text-[12.5px] leading-[1.7] text-[#111]/60 transition-colors group-hover:text-[#F1F0EB]/60 md:col-span-5">
                  {feature.text}
                </p>
                <div className="flex items-center justify-between md:col-span-2 md:justify-end md:gap-4">
                  <span className={`${monoFont} text-[7.5px] uppercase tracking-[0.1em] text-[#111]/35 transition-colors group-hover:text-[#F1F0EB]/35`}>
                    {feature.meta}
                  </span>
                  <span className="text-[#FF3D00]" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Manifesto */}
        <section className="bg-[#111] text-[#F1F0EB]">
          <div className="mx-auto max-w-[1440px] px-5 py-20 lg:py-28">
            <div className={`${monoFont} flex items-center justify-between border-b border-[#F1F0EB]/20 pb-3 text-[9px] uppercase tracking-[0.14em] text-[#F1F0EB]/40`}>
              <span>03 / Position</span>
              <span>Read once, use daily</span>
            </div>

            <h2 className="mt-12 max-w-5xl text-[clamp(2.2rem,5.2vw,4.8rem)] font-extrabold leading-[1.02] tracking-[-0.055em]">
              Notes are not files.
              <br />
              They are <span className="text-[#FF3D00]">relationships.</span>
            </h2>

            <div className="mt-14 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="max-w-md text-[14px] leading-[1.8] text-[#F1F0EB]/55">
                  A folder asks where something belongs. A link asks what it
                  belongs with. The second question is harder, more useful, and
                  much closer to how memory actually works. Lattice is built
                  around that question.
                </p>
                <a
                  href="#begin"
                  className={`${monoFont} mt-8 inline-flex items-center gap-2 border-b border-[#FF3D00] pb-1 text-[9.5px] uppercase tracking-[0.12em] text-[#F1F0EB] transition hover:gap-3`}
                >
                  Read the field notes <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
                {[
                  ["01", "Start messy", "A pile of fragments is a valid starting point. Structure is a by-product of attention, never a prerequisite."],
                  ["02", "Link generously", "A wrong link costs nothing. A missing one costs the idea. Err toward connection."],
                  ["03", "Review on rhythm", "A weekly question to the archive turns storage into a conversation with your past self."],
                ].map(([n, title, text]) => (
                  <div key={n} className="border-t border-[#F1F0EB]/25 pt-4">
                    <span className={`${monoFont} text-[9px] text-[#FF3D00]`}>{n}</span>
                    <h3 className="mt-3 text-[16px] font-bold tracking-[-0.02em]">{title}</h3>
                    <p className="mt-2 text-[11.5px] leading-[1.7] text-[#F1F0EB]/45">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Method */}
        <section className="mx-auto max-w-[1440px] px-5 py-20 lg:py-24">
          <div className={`${monoFont} flex items-center justify-between border-b border-[#111]/25 pb-3 text-[9px] uppercase tracking-[0.14em] text-[#111]/45`}>
            <span>04 / Method</span>
            <span>One loop, repeated</span>
          </div>

          <div className="grid divide-y divide-[#111]/25 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              ["01", "Capture", "A single surface for thoughts, quotes, links, and half-questions. Open it before you open anything else."],
              ["02", "Connect", "Write in plain language. Mention the notes that belong together. The system does the bookkeeping."],
              ["03", "Consult", "Once a week, ask the archive something real. Follow the citations. Let the map redraw itself."],
            ].map(([n, title, text], index) => (
              <div
                key={n}
                className={`px-0 py-8 md:px-7 ${index === 0 ? "md:pl-0" : ""} ${index === 2 ? "md:pr-0" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <span className={`${monoFont} text-[9px] text-[#FF3D00]`}>{n}</span>
                  <span className={`${monoFont} text-[8px] uppercase tracking-[0.1em] text-[#111]/25`}>
                    {index === 0 ? "Daily" : index === 1 ? "Always" : "Weekly"}
                  </span>
                </div>
                <h3 className="mt-6 text-[28px] font-extrabold tracking-[-0.04em]">{title}</h3>
                <p className="mt-3 max-w-xs text-[12.5px] leading-[1.75] text-[#111]/60">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quote */}
        <section className="mx-auto max-w-[1440px] border-y border-[#111]/25">
          <div className="grid grid-cols-12">
            <div className={`${monoFont} col-span-12 border-[#111]/25 px-5 py-5 text-[9px] uppercase tracking-[0.14em] text-[#111]/40 md:col-span-3 md:border-r md:py-10`}>
              05 / Field notes
              <span className="mt-1 block text-[#FF3D00]">Verified operator</span>
            </div>
            <div className="col-span-12 px-5 py-8 md:col-span-9 md:py-10">
              <blockquote className="max-w-4xl text-[clamp(1.5rem,3.1vw,2.6rem)] font-semibold leading-[1.18] tracking-[-0.04em]">
                “I used to have a notes app and a separate document called
                ‘actually thinking.’ Lattice collapsed the distance between
                them. My research finally has a nervous system.”
              </blockquote>
              <div className={`${monoFont} mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[8.5px] uppercase tracking-[0.12em] text-[#111]/45`}>
                <span className="font-medium text-[#111]">Priya Nair</span>
                <span>PhD candidate, Edinburgh</span>
                <span>Using Lattice since 2024</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="begin" className="bg-[#FF3D00] text-[#111]">
          <div className="mx-auto max-w-[1440px] px-5 py-20 lg:py-28">
            <div className={`${monoFont} flex items-center justify-between border-b border-[#111]/30 pb-3 text-[9px] uppercase tracking-[0.14em] text-[#111]/60`}>
              <span>06 / Begin</span>
              <span>No card required</span>
            </div>
            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
              <h2 className="text-[clamp(2.8rem,7vw,6.5rem)] font-extrabold leading-[0.88] tracking-[-0.065em] lg:col-span-8">
                Start thinking
                <br />
                in links.
              </h2>
              <div className="lg:col-span-4 lg:justify-self-end">
                <a
                  href="#"
                  className={`${monoFont} inline-flex items-center gap-3 bg-[#111] px-6 py-4 text-[10px] uppercase tracking-[0.14em] text-[#F1F0EB] transition hover:bg-[#F1F0EB] hover:text-[#111]`}
                >
                  Create your archive <span aria-hidden="true">↗</span>
                </a>
                <p className={`${monoFont} mt-4 max-w-[240px] text-[8.5px] uppercase leading-[1.8] tracking-[0.1em] text-[#111]/60`}>
                  Free for 1,000 notes. Import from Markdown, Notion, or Obsidian.
                  Leave with your files whenever you want.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#F1F0EB]">
        <div className="mx-auto max-w-[1440px] px-5">
          <div className="grid gap-8 border-b border-[#111]/25 py-12 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center bg-[#111]">
                  <svg width="16" height="16" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <circle cx="11" cy="11" r="2.2" fill="#FF3D00" />
                    <circle cx="5.5" cy="6.5" r="1.2" fill="#F1F0EB" />
                    <circle cx="16.5" cy="6.5" r="1.2" fill="#F1F0EB" />
                    <circle cx="11" cy="18" r="1.2" fill="#F1F0EB" />
                  </svg>
                </span>
                <span className="text-[15px] font-extrabold tracking-[-0.04em]">LATTICE</span>
              </div>
              <p className="mt-4 max-w-xs text-[11.5px] leading-[1.7] text-[#111]/50">
                A second brain with the rigour of a workshop. Designed in the
                open, built on plain text, made to outlast the trend cycle.
              </p>
            </div>

            {[
              ["Product", ["System", "Graph", "Recall", "Pricing"]],
              ["Reference", ["Field notes", "Changelog", "Import", "Status"]],
              ["Company", ["About", "Careers", "Privacy", "Contact"]],
              ["Elsewhere", ["Newsletter", "Mastodon", "GitHub", "RSS"]],
            ].map(([heading, links]) => (
              <div key={heading as string} className="lg:col-span-2">
                <p className={`${monoFont} text-[8.5px] uppercase tracking-[0.14em] text-[#111]/35`}>
                  {heading as string}
                </p>
                <ul className="mt-4 space-y-2 text-[11px] text-[#111]/60">
                  {(links as string[]).map((link) => (
                    <li key={link}>
                      <a href="#" className="transition hover:text-[#FF3D00]">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={`${monoFont} flex flex-wrap items-center justify-between gap-3 py-5 text-[8.5px] uppercase tracking-[0.12em] text-[#111]/40`}>
            <span>© 2026 Lattice Labs</span>
            <span>Landing concept 04 / 05 — Swiss system</span>
            <span>Made with restraint ↗</span>
          </div>

          <div
            aria-hidden="true"
            className="select-none overflow-hidden pb-2 text-[clamp(4rem,17.5vw,15rem)] font-extrabold leading-[0.72] tracking-[-0.07em] text-[#111]/[0.07]"
          >
            LATTICE
          </div>
        </div>
      </footer>
    </div>
  );
}
