import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "02 · Midnight network",
  description:
    "A dark, graph-native concept for Lattice — a second brain that thinks in links.",
};

const graphLinks: Array<[number, number, number, number]> = [
  [260, 178, 116, 82],
  [260, 178, 398, 74],
  [260, 178, 432, 226],
  [260, 178, 122, 268],
  [260, 178, 252, 312],
  [260, 178, 362, 168],
  [398, 74, 452, 120],
  [116, 82, 72, 132],
  [122, 268, 80, 314],
  [432, 226, 468, 280],
];

const graphNodes: Array<[number, number, string, number, boolean?]> = [
  [260, 178, "second brain", 11, true],
  [116, 82, "ideas", 6],
  [398, 74, "reading", 7],
  [432, 226, "people", 5],
  [122, 268, "projects", 6],
  [252, 312, "journal", 5],
  [362, 168, "attention", 4],
  [452, 120, "books", 3],
  [72, 132, "questions", 3],
  [80, 314, "studio", 3],
  [468, 280, "mentors", 2.5],
];

export default function IterationTwo() {
  return (
    <div
      className={`${display.className} ${display.variable} ${mono.variable} relative min-h-screen overflow-hidden bg-[#05070C] text-[#E7EAF3]`}
    >
      {/* Grid + glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_72%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-[#C8FF4D]/[0.09] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[28rem] h-[420px] w-[420px] rounded-full bg-[#6EE7FF]/[0.06] blur-[120px]"
      />

      <header className="relative z-30 border-b border-white/[0.08]">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2.5" aria-label="Lattice home">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                <path
                  d="M8 9.5 15 6l7 3.5v9L15 24l-7-5.5v-9Z"
                  stroke="#C8FF4D"
                  strokeWidth="1.1"
                  opacity="0.55"
                />
                <circle cx="15" cy="15" r="2.8" fill="#C8FF4D" />
                <circle cx="8" cy="9.5" r="1.5" fill="#C8FF4D" />
                <circle cx="22" cy="9.5" r="1.5" fill="#C8FF4D" />
                <circle cx="15" cy="24" r="1.5" fill="#C8FF4D" />
              </svg>
            </span>
            <span className="text-[17px] font-semibold tracking-[-0.02em]">
              lattice<span className="text-[#C8FF4D]">_</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {["Product", "Graph", "Recall", "Pricing"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 transition hover:text-[#C8FF4D]"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#"
              className="hidden px-3 py-2 text-[12.5px] text-white/55 transition hover:text-white sm:block"
            >
              Log in
            </a>
            <a
              href="#access"
              className="rounded-lg bg-[#C8FF4D] px-4 py-2.5 text-[12.5px] font-semibold text-[#05070C] transition hover:bg-[#DBFF8C]"
            >
              Get early access
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:pb-28 lg:pt-24">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C8FF4D]/25 bg-[#C8FF4D]/[0.06] px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF4D] opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C8FF4D]" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D8FFA3]">
                Recall 2.0 — answers with citations
              </span>
            </div>

            <h1 className="mt-7 text-[clamp(2.9rem,5.4vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.045em]">
              A second brain
              <br />
              that{" "}
              <span className="bg-[linear-gradient(100deg,#C8FF4D_0%,#6EE7FF_58%,#A79BFF_100%)] bg-clip-text text-transparent">
                thinks in links.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-[15.5px] leading-[1.8] text-white/55">
              Capture at the speed of thought. Connect ideas without filing
              anything. Then ask your archive a question and watch it trace a
              path back through everything you know.
            </p>

            <div className="mt-9 max-w-md">
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1.5 transition focus-within:border-[#C8FF4D]/40">
                <input
                  type="email"
                  placeholder="you@somewhere.studio"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-[13px] text-white placeholder:text-white/25 focus:outline-none"
                />
                <button
                  type="button"
                  className="shrink-0 rounded-lg bg-[#C8FF4D] px-4 py-2.5 text-[12.5px] font-semibold text-[#05070C] transition hover:bg-[#DBFF8C]"
                >
                  Request access
                </button>
              </div>
              <p className="mt-3 font-mono text-[10px] tracking-[0.08em] text-white/30">
                macOS · Windows · iOS · Android — local-first, end-to-end yours
              </p>
            </div>

            <div className="mt-10 flex max-w-md divide-x divide-white/10 border-t border-white/10 pt-6">
              {[
                ["40k+", "thinkers"],
                ["12.4M", "links formed"],
                ["0", "trackers"],
              ].map(([value, label]) => (
                <div key={label} className="flex-1 pl-0 pr-5 first:pl-0 last:pr-0 [&:not(:first-child)]:pl-5">
                  <p className="text-[22px] font-medium tracking-tight text-white">{value}</p>
                  <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/35">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Graph */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080C13]/90 shadow-[0_0_100px_-30px_rgba(200,255,77,0.3)]">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/40">
                  graph / all notes
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#C8FF4D]/80">
                  <span className="h-1 w-1 rounded-full bg-[#C8FF4D]" />
                  live
                </span>
              </div>

              <div className="relative h-[350px] overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(200,255,77,0.07),transparent_60%)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />
                <svg
                  viewBox="0 0 520 360"
                  className="relative h-full w-full"
                  role="img"
                  aria-label="A network of connected notes centred on a second brain"
                >
                  <defs>
                    <radialGradient id="coreGlow">
                      <stop offset="0%" stopColor="#C8FF4D" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#C8FF4D" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="260" cy="178" r="72" fill="url(#coreGlow)" />

                  {graphLinks.map(([x1, y1, x2, y2], index) => (
                    <line
                      key={index}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#C8FF4D"
                      strokeOpacity={index < 6 ? 0.3 : 0.14}
                      strokeWidth="0.9"
                      strokeDasharray={index % 3 === 0 ? "3 6" : undefined}
                      className={index % 3 === 0 ? "animate-dash" : undefined}
                    />
                  ))}

                  {graphNodes.map(([cx, cy, label, r, core], index) => (
                    <g key={String(label)}>
                      {core ? (
                        <>
                          <circle cx={cx} cy={cy} r={r + 10} fill="none" stroke="#C8FF4D" strokeOpacity="0.2" />
                          <circle cx={cx} cy={cy} r={r + 4} fill="none" stroke="#C8FF4D" strokeOpacity="0.35" />
                          <circle cx={cx} cy={cy} r={r} fill="#C8FF4D" />
                          <circle cx={cx - 2.5} cy={cy - 2.5} r={r * 0.35} fill="#EFFFCC" opacity="0.8" />
                        </>
                      ) : (
                        <>
                          <circle
                            cx={cx}
                            cy={cy}
                            r={r}
                            fill={index % 4 === 0 ? "#0B1310" : "#0B0F18"}
                            stroke={index % 4 === 0 ? "#6EE7FF" : "#C8FF4D"}
                            strokeOpacity="0.55"
                            strokeWidth="1"
                          />
                          <circle cx={cx} cy={cy} r={r * 0.25} fill={index % 4 === 0 ? "#6EE7FF" : "#C8FF4D"} opacity="0.9" />
                        </>
                      )}
                      <text
                        x={cx}
                        y={core ? cy + r + 22 : cy + r + 14}
                        textAnchor="middle"
                        fill={core ? "#EFFFCC" : "#8D96A8"}
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                        fontSize={core ? 10 : 8.5}
                        letterSpacing="0.08em"
                      >
                        {label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Command palette */}
            <div className="absolute -bottom-12 -left-4 hidden w-[318px] rounded-xl border border-white/12 bg-[#0A0E16]/95 p-4 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:block">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] text-white/50">
                  ⌘K
                </kbd>
                <span className="flex-1 text-[12px] text-white/70">
                  What did I learn about rest?
                </span>
                <span className="font-mono text-[9px] text-white/25">↵</span>
              </div>
              <div className="mt-3 flex gap-2.5">
                <span className="mt-0.5 h-8 w-0.5 shrink-0 rounded-full bg-[#C8FF4D]" />
                <div>
                  <p className="text-[11.5px] leading-[1.6] text-white/65">
                    Rest isn’t the absence of work — it’s where the connections
                    happen.
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {["Daily note · Mar 12", "Attention · §4"].map((source) => (
                      <span
                        key={source}
                        className="rounded border border-[#C8FF4D]/20 bg-[#C8FF4D]/[0.07] px-1.5 py-0.5 font-mono text-[8.5px] text-[#D8FFA3]/80"
                      >
                        {source}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-2 -top-5 hidden rotate-2 rounded-lg border border-[#6EE7FF]/25 bg-[#071018] px-3 py-2 shadow-xl sm:block">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#6EE7FF]/60">
                link formed
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-white/70">
                attention ↔ rest
              </p>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <section className="relative overflow-hidden border-y border-white/[0.08] bg-white/[0.02] py-4">
          <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
                {["Stripe", "Figma", "MIT Media Lab", "Linear", "Princeton", "Vercel", "Ramp", "The Browser"].map(
                  (name) => (
                    <span key={`${copy}-${name}`} className="flex items-center gap-10">
                      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">
                        {name}
                      </span>
                      <span className="text-[#C8FF4D]/35">✦</span>
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Bento */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8FF4D]/70">
                {"// the system"}
              </p>
              <h2 className="mt-4 max-w-xl text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.03] tracking-[-0.035em]">
                One network.
                <br />
                Every thought.
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-[1.8] text-white/50 lg:justify-self-end">
              No folders. No hierarchy to maintain. Just notes, the links
              between them, and tools that make the whole thing legible.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-6">
            {/* Graph card */}
            <article className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#080C13] p-6 transition hover:border-[#C8FF4D]/30 md:col-span-4 md:row-span-2 md:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">01 / graph</span>
                <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/35">
                  native
                </span>
              </div>
              <h3 className="mt-5 max-w-sm text-[26px] font-medium leading-snug tracking-[-0.02em]">
                See the shape of what you know.
              </h3>
              <p className="mt-3 max-w-md text-[13.5px] leading-[1.75] text-white/45">
                Every note is a node. Every mention is an edge. Zoom out to find
                the themes you keep circling; zoom in to find the sentence that
                started it all.
              </p>

              <div className="relative mt-8 h-[230px] rounded-xl border border-white/[0.06] bg-[radial-gradient(circle_at_40%_50%,rgba(200,255,77,0.08),transparent_70%)]">
                <svg viewBox="0 0 520 230" className="h-full w-full" aria-hidden="true">
                  {[
                    [260, 115, 120, 55],
                    [260, 115, 170, 175],
                    [260, 115, 395, 70],
                    [260, 115, 415, 160],
                    [260, 115, 320, 195],
                    [170, 175, 100, 130],
                    [395, 70, 455, 105],
                    [415, 160, 470, 195],
                  ].map(([x1, y1, x2, y2], index) => (
                    <line
                      key={index}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#C8FF4D"
                      strokeOpacity="0.2"
                      strokeWidth="0.8"
                    />
                  ))}
                  {[
                    [260, 115, 10, "#C8FF4D"],
                    [120, 55, 4, "#6EE7FF"],
                    [170, 175, 5, "#C8FF4D"],
                    [395, 70, 4.5, "#A79BFF"],
                    [415, 160, 3.5, "#C8FF4D"],
                    [320, 195, 3, "#6EE7FF"],
                    [100, 130, 2.5, "#C8FF4D"],
                    [455, 105, 2.5, "#A79BFF"],
                    [470, 195, 2.5, "#C8FF4D"],
                  ].map(([cx, cy, r, color], index) => (
                    <g key={index}>
                      <circle cx={cx} cy={cy} r={Number(r) + 5} fill={String(color)} opacity="0.06" />
                      <circle cx={cx} cy={cy} r={r} fill={String(color)} opacity={index === 0 ? 1 : 0.75} />
                    </g>
                  ))}
                </svg>
                <div className="absolute bottom-3 left-4 flex gap-4 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/30">
                  <span>148 notes</span>
                  <span>612 links</span>
                  <span className="text-[#C8FF4D]/60">4 clusters</span>
                </div>
              </div>
            </article>

            {/* Recall card */}
            <article className="rounded-2xl border border-white/[0.09] bg-[#080C13] p-6 transition hover:border-[#C8FF4D]/30 md:col-span-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">02 / recall</span>
              <h3 className="mt-4 text-[17px] font-medium">Ask your archive.</h3>
              <div className="mt-5 space-y-2">
                <div className="rounded-lg rounded-tl-sm border border-white/8 bg-white/[0.035] px-3 py-2 text-[11px] text-white/55">
                  Why do I keep abandoning side projects?
                </div>
                <div className="rounded-lg border border-[#C8FF4D]/15 bg-[#C8FF4D]/[0.05] px-3 py-2.5">
                  <p className="text-[11px] leading-[1.6] text-white/65">
                    You do best with a visible weekly ritual and one collaborator.
                  </p>
                  <p className="mt-1.5 font-mono text-[8px] text-[#C8FF4D]/60">
                    cited from 4 notes ↓
                  </p>
                </div>
              </div>
            </article>

            {/* Local card */}
            <article className="rounded-2xl border border-white/[0.09] bg-[#080C13] p-6 transition hover:border-[#C8FF4D]/30 md:col-span-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">03 / local</span>
              <h3 className="mt-4 text-[17px] font-medium">Yours, offline, forever.</h3>
              <div className="mt-5 rounded-lg border border-white/[0.07] bg-black/40 p-3 font-mono text-[9.5px] leading-[1.9]">
                <p className="text-white/30">$ lattice sync</p>
                <p className="text-[#C8FF4D]/75">✓ 148 notes encrypted</p>
                <p className="text-[#C8FF4D]/75">✓ 612 links verified</p>
                <p className="text-white/25">0 bytes sent to a server you don’t own</p>
              </div>
            </article>

            {/* Daily card */}
            <article className="rounded-2xl border border-white/[0.09] bg-[#080C13] p-6 transition hover:border-[#C8FF4D]/30 md:col-span-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">04 / daily</span>
                <span className="font-mono text-[8.5px] text-white/25">tue 14 apr</span>
              </div>
              <h3 className="mt-4 text-[17px] font-medium">A landing pad for the day.</h3>
              <div className="mt-5 space-y-2">
                {[
                  ["09:12", "Read · The Creative Act", "12 highlights"],
                  ["11:40", "Question: what deserves a link?", "3 connections"],
                  ["16:05", "Studio notes — week 16", "draft"],
                ].map(([time, title, meta], index) => (
                  <div
                    key={title}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 ${
                      index === 1
                        ? "border-[#C8FF4D]/20 bg-[#C8FF4D]/[0.04]"
                        : "border-white/[0.06] bg-white/[0.02]"
                    }`}
                  >
                    <span className="font-mono text-[8.5px] text-white/25">{time}</span>
                    <span className="flex-1 text-[11px] text-white/60">{title}</span>
                    <span className="font-mono text-[8px] text-white/25">{meta}</span>
                  </div>
                ))}
              </div>
            </article>

            {/* Search card */}
            <article className="rounded-2xl border border-white/[0.09] bg-[#080C13] p-6 transition hover:border-[#C8FF4D]/30 md:col-span-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">05 / search</span>
              <h3 className="mt-4 text-[17px] font-medium">Find it in a heartbeat.</h3>
              <div className="mt-5 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="text-white/30">
                  <circle cx="5" cy="5" r="3.2" stroke="currentColor" strokeWidth="1.1" />
                  <path d="m7.4 7.4 2.6 2.6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                </svg>
                <span className="text-[11px] text-white/55">slow productivity</span>
                <kbd className="ml-auto rounded border border-white/10 px-1 font-mono text-[8px] text-white/25">⌘K</kbd>
              </div>
              <div className="mt-3 space-y-1.5">
                {[
                  ["The case for a slower inbox", "note · 2 links"],
                  ["Cal Newport · Deep Work", "reading · 8 highlights"],
                  ["Weekly review — April", "daily note"],
                ].map(([title, meta]) => (
                  <div key={title} className="flex items-center justify-between rounded-md px-2 py-1.5 transition hover:bg-white/[0.04]">
                    <span className="text-[10.5px] text-white/50">{title}</span>
                    <span className="font-mono text-[8px] text-white/20">{meta}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* Loop */}
        <section className="border-y border-white/[0.08] bg-white/[0.015]">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-medium tracking-[-0.03em]">
                The loop, not the list.
              </h2>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/30">
                capture → connect → recall → repeat
              </p>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {[
                [
                  "01",
                  "Capture",
                  "One hotkey. No decision about where it goes. The thought is safe before it has a home.",
                ],
                [
                  "02",
                  "Connect",
                  "Mention a note and the link forms both ways. Context accumulates while you write.",
                ],
                [
                  "03",
                  "Recall",
                  "Search, browse the graph, or ask a question. Every answer points back to the source.",
                ],
              ].map(([n, title, text], index) => (
                <div key={n} className="relative">
                  {index < 2 && (
                    <div
                      aria-hidden="true"
                      className="absolute left-14 right-[-2.5rem] top-5 hidden h-px bg-gradient-to-r from-[#C8FF4D]/30 to-transparent md:block"
                    />
                  )}
                  <span className="font-mono text-[10px] text-[#C8FF4D]/60">{n}</span>
                  <h3 className="mt-3 text-[22px] font-medium tracking-[-0.02em]">{title}</h3>
                  <p className="mt-2 max-w-xs text-[13.5px] leading-[1.75] text-white/45">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              ["12.4M", "links formed"],
              ["40k+", "active thinkers"],
              ["180ms", "median search"],
              ["100%", "offline capable"],
            ].map(([value, label]) => (
              <div key={label} className="border-l border-white/10 pl-5">
                <p className="text-[clamp(1.8rem,3vw,2.6rem)] font-medium tracking-[-0.04em] text-white">
                  {value}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quote */}
        <section className="mx-auto max-w-4xl px-6 pb-24 text-center">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#C8FF4D]/50">
            {"// from the archive"}
          </p>
          <blockquote className="mt-6 text-[clamp(1.6rem,3.2vw,2.5rem)] font-medium leading-[1.25] tracking-[-0.03em] text-white/85">
            “I’ve used every notes app. This is the first one that feels less
            like a filing cabinet and more like{" "}
            <span className="text-[#C8FF4D]">a conversation with my past self.</span>”
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#C8FF4D]/10 font-mono text-[9px] text-[#C8FF4D]">
              SK
            </span>
            <div className="text-left">
              <p className="text-[12px] font-medium text-white/80">Sam Kessler</p>
              <p className="font-mono text-[9px] text-white/30">Staff engineer · Brooklyn</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="access" className="mx-auto max-w-7xl px-6 pb-28">
          <div className="relative overflow-hidden rounded-3xl border border-[#C8FF4D]/20 bg-[linear-gradient(180deg,rgba(200,255,77,0.08),rgba(5,7,12,0.2))] px-8 py-16 sm:px-12 lg:px-20">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(200,255,77,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,255,77,0.08) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#C8FF4D]/60">
                  {"// open beta"}
                </p>
                <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                  Your brain is already networked.
                  <br />
                  <span className="text-white/45">Your notes should be too.</span>
                </h2>
                <p className="mt-5 max-w-md text-[14px] leading-[1.75] text-white/45">
                  Free during the open beta. Import from Notion, Obsidian, or
                  plain Markdown in under a minute.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <a
                  href="#"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C8FF4D] px-7 py-3.5 text-[13.5px] font-semibold text-[#05070C] transition hover:bg-[#DBFF8C] sm:w-auto"
                >
                  Start your second brain
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-7 py-3.5 text-[13px] text-white/70 transition hover:border-white/30 hover:text-white sm:w-auto"
                >
                  Book a walkthrough
                </a>
                <p className="font-mono text-[9px] text-white/25">no card · no lock-in · export anytime</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.08]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <svg width="22" height="22" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                <path d="M8 9.5 15 6l7 3.5v9L15 24l-7-5.5v-9Z" stroke="#C8FF4D" strokeWidth="1.2" opacity="0.6" />
                <circle cx="15" cy="15" r="2.6" fill="#C8FF4D" />
              </svg>
              <span className="text-[15px] font-semibold">
                lattice<span className="text-[#C8FF4D]">_</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[11.5px] leading-[1.7] text-white/35">
              A local-first second brain for people who think in connections.
              Built by a small team that reads the changelog out loud.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF4D]" />
              <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/40">
                all systems operational
              </span>
            </div>
          </div>

          {[
            ["Product", ["Graph", "Recall", "Daily notes", "Changelog"]],
            ["Resources", ["Docs", "Import guide", "Manifesto", "Community"]],
            ["Company", ["About", "Careers", "Privacy", "Contact"]],
          ].map(([heading, links]) => (
            <div key={heading as string}>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                {heading as string}
              </p>
              <ul className="mt-4 space-y-2.5 text-[11.5px] text-white/45">
                {(links as string[]).map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-[#C8FF4D]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] px-6 py-6">
          <p className="font-mono text-[9px] tracking-[0.08em] text-white/25">
            © 2026 Lattice Labs — all thoughts reserved
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
            Landing concept 02 / 05 — Midnight network
          </p>
        </div>
      </footer>
    </div>
  );
}
