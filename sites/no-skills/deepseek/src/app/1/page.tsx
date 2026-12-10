import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "01 · Quiet editorial",
  description:
    "A warm, editorial concept for Lattice — the second brain that feels like a quiet desk.",
};

const serif = "font-[family-name:var(--font-fraunces)]";

export default function IterationOne() {
  return (
    <div
      className={`${body.className} ${display.variable} relative min-h-screen overflow-hidden bg-[#F5F0E6] text-[#221E18]`}
    >
      {/* Ambient paper warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#E8DCC8] opacity-70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38rem] left-[-15%] h-[480px] w-[480px] rounded-full bg-[#EAD9C6] opacity-50 blur-3xl"
      />

      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
        <a href="#" className="group flex items-center gap-3" aria-label="Lattice home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#221E18]/25 bg-[#FBF7EE]">
            <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="5" cy="6" r="2" fill="#B4491F" />
              <circle cx="15" cy="5" r="1.4" fill="#221E18" />
              <circle cx="11" cy="14" r="1.7" fill="#221E18" />
              <path
                d="M6.7 6.6 9.6 12.4M14.3 6.1 11.9 12.4M6.2 5.7l7-0.9"
                stroke="#221E18"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className={`${serif} text-[22px] font-semibold tracking-[-0.02em]`}>
            Lattice
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-[13px] text-[#5C554A] md:flex">
          <a href="#method" className="transition hover:text-[#221E18]">
            The method
          </a>
          <a href="#practice" className="transition hover:text-[#221E18]">
            In practice
          </a>
          <a href="#journal" className="transition hover:text-[#221E18]">
            Journal
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden text-[13px] text-[#5C554A] transition hover:text-[#221E18] sm:block"
          >
            Sign in
          </a>
          <a
            href="#begin"
            className="rounded-full bg-[#221E18] px-4 py-2.5 text-[13px] font-medium text-[#F7F2E8] transition hover:bg-[#3A342B]"
          >
            Begin your archive
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 pb-20 pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:pb-28 lg:pt-20">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#B4491F]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B4491F]">
                A second brain, gently kept
              </span>
            </div>

            <h1
              className={`${serif} text-[clamp(3.4rem,6.4vw,5.4rem)] font-medium leading-[0.96] tracking-[-0.035em]`}
            >
              Your mind,
              <br />
              <em className="font-light italic text-[#B4491F]">connected.</em>
            </h1>

            <p className="mt-8 max-w-md text-[17px] leading-[1.75] text-[#5C554A]">
              Lattice is a quiet place to capture what you notice, link what
              belongs together, and find it again the moment it matters. No
              folders to maintain. No thought left behind.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#begin"
                className="group inline-flex items-center gap-3 rounded-full bg-[#221E18] px-6 py-3.5 text-[14px] font-medium text-[#F7F2E8] transition hover:bg-[#3A342B]"
              >
                Start writing — it’s free
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  <path
                    d="M2.5 7.5h10M8.5 3.5l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#practice"
                className="group inline-flex items-center gap-2 border-b border-[#221E18]/30 pb-0.5 text-[14px] text-[#221E18] transition hover:border-[#B4491F] hover:text-[#B4491F]"
              >
                Wander through a demo
                <span aria-hidden="true" className="text-[#B4491F]">
                  ↗
                </span>
              </a>
            </div>

            <p className="mt-7 text-[12px] tracking-wide text-[#8A8173]">
              Free for your first 1,000 notes · Your data stays yours
            </p>
          </div>

          {/* Note composition */}
          <div className="relative mx-auto h-[590px] w-full max-w-[500px] sm:h-[610px]">
            <div
              aria-hidden="true"
              className="absolute right-4 top-2 h-40 w-40 rounded-full border border-[#221E18]/15"
            />
            <div
              aria-hidden="true"
              className="absolute right-10 top-8 h-28 w-28 rounded-full bg-[#B4491F]/10 blur-xl"
            />

            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 500 510"
              fill="none"
            >
              <path
                d="M110 390c-30-60-8-120 58-136 64-16 44-84 112-108 54-19 92 8 128 36"
                stroke="#B4491F"
                strokeWidth="1.1"
                strokeDasharray="4 7"
                strokeLinecap="round"
                opacity="0.6"
              />
              <circle cx="286" cy="147" r="3.4" fill="#B4491F" />
              <circle cx="398" cy="183" r="2.4" fill="#B4491F" opacity="0.6" />
            </svg>

            {/* Main note */}
            <article className="absolute left-0 right-4 top-0 rounded-[5px] border border-[#D8CEBC] bg-[#FCF9F2] p-6 shadow-[0_30px_60px_-30px_rgba(45,35,20,0.45)] sm:right-10 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#A0968A]">
                  Daily note · April 14
                </span>
                <span className="flex gap-1" aria-hidden="true">
                  <i className="h-1.5 w-1.5 rounded-full bg-[#B4491F]/70" />
                  <i className="h-1.5 w-1.5 rounded-full bg-[#221E18]/15" />
                  <i className="h-1.5 w-1.5 rounded-full bg-[#221E18]/15" />
                </span>
              </div>

              <h2 className={`${serif} mt-4 text-[30px] leading-[1.1] tracking-[-0.02em]`}>
                On making room
                <br />
                for ideas
              </h2>

              <p className="mt-4 text-[13px] leading-[1.75] text-[#5C554A]">
                The best ideas rarely arrive on schedule. They show up while
                washing dishes, halfway through a walk, in the gap between two
                meetings. The work is not to force them, but to leave a door
                open.
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {["attention", "creative-practice", "slow-work"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#221E18]/12 bg-[#F1E9DA] px-2.5 py-1 text-[10px] text-[#6B6254]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 border-t border-[#221E18]/10 pt-4">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#A0968A]">
                  <span>Backlinks</span>
                  <span>7 notes</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center gap-2 text-[12px] text-[#4A4439]">
                    <span className="text-[#B4491F]">↳</span>
                    The case for a slower inbox
                    <span className="ml-auto text-[10px] text-[#A0968A]">Apr 9</span>
                  </div>
                  <div className="flex items-center gap-2 text-[12px] text-[#4A4439]">
                    <span className="text-[#B4491F]">↳</span>
                    Notes on attention
                    <span className="ml-auto text-[10px] text-[#A0968A]">Mar 30</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#221E18]/10 pt-3 text-[10px] text-[#A0968A]">
                <span>Edited 3m ago · 214 words</span>
                <span className={`${serif} italic`}>linked with care</span>
              </div>
            </article>

            {/* Today checklist */}
            <div className="absolute bottom-0 left-0 w-[205px] rotate-[-3deg] rounded-[3px] border border-[#D8CEBC] bg-[#FCF9F2] p-5 shadow-[0_18px_35px_-20px_rgba(45,35,20,0.4)] sm:left-4">
              <div className="mb-3 flex items-center justify-between text-[9.5px] uppercase tracking-[0.18em] text-[#A0968A]">
                <span>Today</span>
                <span>3 / 4</span>
              </div>
              <ul className="space-y-2.5 text-[12px] text-[#4A4439]">
                <li className="flex items-center gap-2">
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#221E18] text-[8px] text-[#F5F0E6]">
                    ✓
                  </span>
                  <span className="line-through decoration-[#A0968A]">Morning pages</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#221E18] text-[8px] text-[#F5F0E6]">
                    ✓
                  </span>
                  <span className="line-through decoration-[#A0968A]">Read · The Creative Act</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded-full border border-[#221E18]/30" />
                  <span>Collect quotes on attention</span>
                </li>
              </ul>
            </div>

            <div
              aria-hidden="true"
              className="absolute bottom-2 right-0 hidden rounded-full border border-[#221E18]/15 bg-[#FBF7EE] px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-[#6B6254] sm:block"
            >
              12 links formed today
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-[#221E18]/12 bg-[#F0E9DC]/60">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-6 md:flex-row md:justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8173]">
              Kept by 40,000+ thinkers
            </p>
            <div className={`${serif} flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[15px] italic text-[#6B6254]`}>
              <span>The Marginalian</span>
              <span className="hidden h-3 w-px bg-[#221E18]/20 sm:block" />
              <span>MIT Media Lab</span>
              <span className="hidden h-3 w-px bg-[#221E18]/20 sm:block" />
              <span>Stripe</span>
              <span className="hidden h-3 w-px bg-[#221E18]/20 sm:block" />
              <span>Figma</span>
              <span className="hidden h-3 w-px bg-[#221E18]/20 sm:block" />
              <span>Princeton</span>
            </div>
          </div>
        </section>

        {/* Method */}
        <section id="method" className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B4491F]">
                  The method
                </span>
                <span className="h-px flex-1 bg-[#221E18]/15" />
              </div>
              <h2
                className={`${serif} max-w-md text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.03] tracking-[-0.03em]`}
              >
                Less collecting.
                <br />
                More <em className="italic text-[#B4491F]">thinking.</em>
              </h2>
            </div>
            <p className="max-w-lg text-[15px] leading-[1.8] text-[#5C554A] lg:justify-self-end">
              Most tools ask you to become a librarian. Lattice asks you to
              stay a thinker. Write in plain language, link as you go, and let
              the structure emerge from the way your mind already works.
            </p>
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#221E18]/15 pt-10 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Capture before it fades",
                text: "A single keystroke opens a note from anywhere. Type a thought, save a quote, or clip a page — it lands in today’s note, already connected to the day.",
                hint: "⌘ + N · from anywhere",
                icon: (
                  <path
                    d="M4 17.5V6.8C4 5.8 4.8 5 5.8 5h8.4c1 0 1.8.8 1.8 1.8v10.7M7 9h6M7 12h4M3 17.5h14"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ),
              },
              {
                n: "02",
                title: "Link, don’t file",
                text: "Mention another note by name and the connection is made both ways. No folders, no taxonomy to maintain — just a growing constellation of related thought.",
                hint: "[[Attention]] creates two links",
                icon: (
                  <path
                    d="M8.2 11.8 11.8 8.2M7 13.5l-1.2 1.2a2.7 2.7 0 0 1-3.8-3.8L4.2 8.7a2.7 2.7 0 0 1 3.8 0M13 6.5l1.2-1.2a2.7 2.7 0 0 1 3.8 3.8l-2.2 2.2a2.7 2.7 0 0 1-3.8 0"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                ),
              },
              {
                n: "03",
                title: "Recall with context",
                text: "Search returns the note, the line, and the path that led you there. Ask a question in plain language and get an answer with receipts, not a black box.",
                hint: "Ask: “what did I learn about rest?”",
                icon: (
                  <path
                    d="M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM15.2 15.2 18 18M7.5 8.2h5M7.5 11.2h3"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ),
              },
            ].map((feature) => (
              <article key={feature.n} className="group">
                <div className="flex items-start justify-between">
                  <span className="text-[11px] tracking-[0.18em] text-[#B4491F]">
                    {feature.n}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#221E18]/15 bg-[#FBF7EE] text-[#4A4439] transition group-hover:border-[#B4491F]/40 group-hover:text-[#B4491F]">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      {feature.icon}
                    </svg>
                  </span>
                </div>
                <h3 className={`${serif} mt-6 text-[23px] leading-snug tracking-[-0.01em]`}>
                  {feature.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#5C554A]">
                  {feature.text}
                </p>
                <p className="mt-5 inline-block rounded-sm border border-[#221E18]/12 bg-[#FBF7EE] px-3 py-1.5 font-mono text-[10.5px] text-[#8A8173]">
                  {feature.hint}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* In practice */}
        <section id="practice" className="border-y border-[#221E18]/12 bg-[#EDE5D6]">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:py-28">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B4491F]">
                  In practice
                </span>
                <span className="h-px flex-1 bg-[#221E18]/15" />
              </div>
              <h2
                className={`${serif} max-w-lg text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.05] tracking-[-0.03em]`}
              >
                Every note finds
                <br />
                its <em className="italic text-[#B4491F]">neighbours.</em>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-[#5C554A]">
                Open a note and the rest of your brain gathers around it:
                earlier thoughts, half-formed questions, the book you were
                reading when the idea first appeared.
              </p>

              <ul className="mt-9 space-y-5">
                {[
                  [
                    "Backlinks that read like a conversation",
                    "See not just what links here, but why — each mention carries the sentence that made the connection.",
                  ],
                  [
                    "A graph you’ll actually use",
                    "Filter by project, person, or mood. Find the cluster of notes you didn’t know you were writing.",
                  ],
                  [
                    "Recall that shows its work",
                    "Ask a question and every answer cites the exact note and line it came from.",
                  ],
                ].map(([title, text]) => (
                  <li key={title} className="flex gap-4">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4491F]" />
                    <div>
                      <h3 className="text-[14px] font-semibold text-[#2C2620]">{title}</h3>
                      <p className="mt-1 text-[13.5px] leading-[1.7] text-[#6B6254]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href="#begin"
                className="mt-10 inline-flex items-center gap-2 border-b border-[#B4491F]/50 pb-1 text-[13px] font-medium text-[#B4491F] transition hover:gap-3"
              >
                Take a closer look
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* Daily view */}
            <div className="rounded-[6px] border border-[#D6CBB8] bg-[#FBF7EE] p-2 shadow-[0_35px_70px_-40px_rgba(45,35,20,0.5)]">
              <div className="rounded-[3px] border border-[#221E18]/8">
                <div className="flex items-center justify-between border-b border-[#221E18]/8 px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#B4491F]/70" />
                    <span className="text-[11px] font-medium tracking-wide text-[#4A4439]">
                      Tuesday, 14 April
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#A0968A]">
                    Daily note
                  </span>
                </div>

                <div className="grid gap-0 sm:grid-cols-[1.35fr_0.65fr]">
                  <div className="border-b border-[#221E18]/8 p-5 sm:border-b-0 sm:border-r">
                    <div className="flex items-center gap-2 text-[9.5px] uppercase tracking-[0.18em] text-[#A0968A]">
                      <span>Open threads</span>
                      <span className="h-px flex-1 bg-[#221E18]/10" />
                    </div>
                    <div className="mt-4 space-y-3">
                      {[
                        ["What makes a note worth keeping?", "3 links", "10:42"],
                        ["Reading · The Creative Act", "12 highlights", "09:18"],
                        ["Questions for the studio", "draft", "08:55"],
                      ].map(([title, meta, time], index) => (
                        <div
                          key={title}
                          className={`rounded-sm border px-3.5 py-3 ${
                            index === 0
                              ? "border-[#B4491F]/25 bg-[#B4491F]/[0.045]"
                              : "border-[#221E18]/8 bg-[#F7F1E5]/60"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[12.5px] text-[#3B352C]">{title}</span>
                            <span className="shrink-0 text-[9.5px] text-[#A0968A]">{time}</span>
                          </div>
                          <span className="mt-1 block text-[10px] text-[#8A8173]">{meta}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-sm border border-dashed border-[#221E18]/15 px-3.5 py-3 text-[11px] italic text-[#A0968A]">
                      Start writing… “A thought is a path worn by walking.”
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="text-[9.5px] uppercase tracking-[0.18em] text-[#A0968A]">
                      Connections
                    </div>
                    <div className="mt-4 space-y-3">
                      {[
                        ["Attention", "#B4491F"],
                        ["Slow work", "#7A8B5A"],
                        ["The studio", "#5B6E8A"],
                        ["Morning pages", "#9A7B4F"],
                      ].map(([name, color]) => (
                        <div key={name} className="flex items-center gap-2.5">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: color }}
                          />
                          <span className="text-[11.5px] text-[#5C554A]">{name}</span>
                          <span className="ml-auto text-[9px] text-[#B3AA9C]">↗</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 h-px bg-[#221E18]/10" />
                    <div className="mt-4 flex items-center gap-2 text-[9.5px] uppercase tracking-[0.14em] text-[#A0968A]">
                      <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[#7A8B5A]" />
                      Synced just now
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quote */}
        <section className="bg-[#221E18] px-6 py-24 text-[#F5F0E6] lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <span className={`${serif} block text-[64px] leading-none text-[#B4491F]`}>
              “
            </span>
            <blockquote
              className={`${serif} -mt-4 text-[clamp(1.7rem,3.4vw,2.9rem)] font-light leading-[1.25] tracking-[-0.02em]`}
            >
              I stopped trying to remember everything and started trying to
              notice everything. Lattice made the second part possible — and
              the first part took care of itself.
            </blockquote>
            <div className="mt-10 flex items-center justify-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F0E6]/20 bg-[#3A342B] text-[12px] font-medium">
                MR
              </span>
              <div className="text-left">
                <p className="text-[13px] font-medium">Maya Reyes</p>
                <p className="text-[11px] text-[#F5F0E6]/50">Writer & researcher, Mexico City</p>
              </div>
            </div>
          </div>
        </section>

        {/* How */}
        <section className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <div className="mb-16 max-w-xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B4491F]">
                The rhythm
              </span>
              <span className="h-px flex-1 bg-[#221E18]/15" />
            </div>
            <h2
              className={`${serif} text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.03] tracking-[-0.03em]`}
            >
              A practice, not a project.
            </h2>
          </div>

          <div className="relative grid gap-12 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-6 hidden h-px border-t border-dashed border-[#221E18]/20 md:block"
            />
            {[
              [
                "01",
                "Write the morning note",
                "Three minutes, before the inbox. What’s alive today? The daily note becomes the spine of everything else.",
              ],
              [
                "02",
                "Follow one thread",
                "Pick a backlink and read where it leads. Ten minutes of following curiosity beats an hour of organising.",
              ],
              [
                "03",
                "Ask what you know",
                "Once a week, ask a real question. Read the answer, then the notes it cites. Your archive starts to talk back.",
              ],
            ].map(([n, title, text]) => (
              <div key={n} className="relative bg-[#F5F0E6] md:pr-6">
                <span
                  className={`${serif} relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#221E18]/15 bg-[#FBF7EE] text-[13px] italic text-[#B4491F]`}
                >
                  {n}
                </span>
                <h3 className={`${serif} mt-5 text-[23px] leading-snug`}>{title}</h3>
                <p className="mt-2 text-[14px] leading-[1.75] text-[#5C554A]">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section id="journal" className="border-t border-[#221E18]/12 bg-[#F0E9DC]">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className={`${serif} text-[clamp(2rem,3.4vw,2.8rem)] tracking-[-0.03em]`}>
                Notes from the desk
              </h2>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8A8173]">
                Letters from 40,000 quiet minds
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  quote:
                    "It’s the first notes app that doesn’t feel like a second job. I write, I link, and somehow the important things keep resurfacing.",
                  name: "Jonas Albrecht",
                  role: "Product designer, Berlin",
                  initials: "JA",
                },
                {
                  quote:
                    "I used to keep a research folder and a separate ‘real thinking’ document. Lattice collapsed the distance between them. My thesis finally has a nervous system.",
                  name: "Priya Nair",
                  role: "PhD candidate, Edinburgh",
                  initials: "PN",
                },
              ].map((testimonial) => (
                <figure
                  key={testimonial.name}
                  className="flex flex-col justify-between rounded-[4px] border border-[#D8CEBC] bg-[#FBF7EE] p-8"
                >
                  <blockquote className={`${serif} text-[20px] leading-[1.5] text-[#3B352C]`}>
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#221E18] text-[10px] font-medium text-[#F5F0E6]">
                      {testimonial.initials}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold">{testimonial.name}</p>
                      <p className="text-[11px] text-[#8A8173]">{testimonial.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="begin" className="mx-auto max-w-6xl px-6 py-24">
          <div className="relative overflow-hidden rounded-[6px] bg-[#B4491F] px-8 py-14 text-[#FBF6EC] sm:px-12 lg:px-16">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#FBF6EC]/20"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 right-20 h-52 w-52 rounded-full border border-[#FBF6EC]/15"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FBF6EC]/60">
                  Begin anywhere
                </p>
                <h2
                  className={`${serif} mt-4 max-w-xl text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.03] tracking-[-0.03em]`}
                >
                  Give your thoughts somewhere to go.
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <a
                  href="#"
                  className="inline-flex items-center gap-3 rounded-full bg-[#FBF7EE] px-6 py-3.5 text-[14px] font-medium text-[#221E18] transition hover:bg-white"
                >
                  Write your first note
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                    <path
                      d="M2.5 7.5h10M8.5 3.5l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <p className="mt-4 text-[11px] text-[#FBF6EC]/60">
                  Free forever for your first 1,000 notes.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#221E18]/12">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#221E18]/25 bg-[#FBF7EE]">
                <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="5" cy="6" r="2" fill="#B4491F" />
                  <circle cx="15" cy="5" r="1.4" fill="#221E18" />
                  <circle cx="11" cy="14" r="1.7" fill="#221E18" />
                  <path
                    d="M6.7 6.6 9.6 12.4M14.3 6.1 11.9 12.4M6.2 5.7l7-0.9"
                    stroke="#221E18"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className={`${serif} text-[19px] font-semibold`}>Lattice</span>
            </div>
            <p className="mt-4 max-w-xs text-[12.5px] leading-[1.7] text-[#8A8173]">
              A quiet second brain for people who think in connections.
              Designed in the open, built to last.
            </p>
          </div>

          {[
            ["Product", ["The method", "Recall", "Graph view", "Pricing"]],
            ["Company", ["Manifesto", "Journal", "Careers", "Contact"]],
            ["Elsewhere", ["Newsletter", "Mastodon", "GitHub", "Status"]],
          ].map(([heading, links]) => (
            <div key={heading as string}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A0968A]">
                {heading as string}
              </p>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-[#5C554A]">
                {(links as string[]).map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-[#B4491F]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-[#221E18]/10 px-6 py-6 text-[10.5px] text-[#A0968A]">
          <p>© 2026 Lattice Labs. A calmer place to think.</p>
          <p className={`${serif} italic`}>Landing concept 01 / 05 — Quiet editorial</p>
        </div>
      </footer>
    </div>
  );
}
