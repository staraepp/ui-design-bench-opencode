import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "03 · Paper playground",
  description:
    "A playful, tactile concept for Lattice — notes that stick and ideas that spread.",
};

const displayFont = "font-[family-name:var(--font-bricolage)]";
const shadow = "shadow-[6px_6px_0_0_#191510]";
const shadowSmall = "shadow-[3px_3px_0_0_#191510]";

export default function IterationThree() {
  return (
    <div
      className={`${body.className} ${display.variable} relative min-h-screen overflow-hidden bg-[#FFF7E5] text-[#191510] selection:bg-[#FFD84D] selection:text-[#191510]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(25,21,16,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          opacity: 0.35,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#FFD84D]/50 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-[46rem] h-72 w-72 rounded-full bg-[#C9A7FF]/40 blur-2xl"
      />

      <header className="relative z-30 mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6">
        <a
          href="#"
          className={`${displayFont} inline-flex -rotate-1 items-center gap-2 rounded-xl border-2 border-[#191510] bg-[#FFD84D] px-3.5 py-2 text-[17px] font-extrabold uppercase tracking-[-0.03em] ${shadowSmall}`}
          aria-label="Lattice home"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M10 1.8c.5 3.8 2.2 5.5 6 6-3.8.5-5.5 2.2-6 6-.5-3.8-2.2-5.5-6-6 3.8-.5 5.5-2.2 6-6Z"
              fill="#191510"
            />
          </svg>
          Lattice
        </a>

        <nav className="hidden items-center gap-7 text-[13px] font-semibold md:flex">
          {["How it works", "The brain", "Pricing", "Changelog"].map((item) => (
            <a
              key={item}
              href="#"
              className="rounded-md px-1 py-0.5 transition hover:bg-[#FFD84D] hover:shadow-[2px_2px_0_0_#191510]"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#" className="hidden text-[13px] font-semibold underline-offset-4 hover:underline sm:block">
            Log in
          </a>
          <a
            href="#start"
            className={`rounded-xl border-2 border-[#191510] bg-[#2C4BFF] px-4 py-2.5 text-[13px] font-bold text-white ${shadowSmall} transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#191510]`}
          >
            Try it free
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-14">
          <div>
            <div
              className={`inline-flex -rotate-1 items-center gap-2 rounded-full border-2 border-[#191510] bg-[#A7E8B8] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] ${shadowSmall}`}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 1.5 9.6 6l4.4 1.6L9.6 9.2 8 13.5 6.4 9.2 2 7.6 6.4 6 8 1.5Z" fill="#191510" />
              </svg>
              Your brain’s favourite playground
            </div>

            <h1
              className={`${displayFont} mt-6 text-[clamp(3.1rem,6.3vw,5.4rem)] font-extrabold leading-[0.88] tracking-[-0.055em]`}
            >
              Notes that{" "}
              <span className="relative inline-block -rotate-1">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.05em] bottom-[0.12em] top-[0.22em] -z-10 rounded-[4px] bg-[#FFD84D]"
                />
                stick.
              </span>
              <br />
              Ideas that{" "}
              <span className="underline decoration-[#FF6B4A] decoration-wavy decoration-[5px] underline-offset-[7px]">
                spread.
              </span>
            </h1>

            <p className="mt-8 max-w-md text-[16.5px] leading-[1.7] text-[#4A4237]">
              Lattice is a second brain you’ll actually want to open. Dump the
              thought, connect the dots, and let the good stuff find its way
              back to you.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#start"
                className={`inline-flex items-center gap-2 rounded-xl border-2 border-[#191510] bg-[#FFD84D] px-6 py-3.5 text-[14px] font-extrabold ${shadow} transition hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#191510] active:translate-y-1 active:shadow-[2px_2px_0_0_#191510]`}
              >
                Start for free
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#how"
                className={`inline-flex items-center gap-2 rounded-xl border-2 border-[#191510] bg-white px-5 py-3.5 text-[14px] font-bold ${shadowSmall} transition hover:-translate-y-0.5`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#191510] bg-[#FF6B4A]">
                  <svg width="9" height="10" viewBox="0 0 9 10" fill="none" aria-hidden="true">
                    <path d="M1 1.3v7.4L8 5 1 1.3Z" fill="#191510" />
                  </svg>
                </span>
                Take the 60-sec tour
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <div className="flex -space-x-2.5">
                {[
                  ["MJ", "#FFD84D"],
                  ["AK", "#A7E8B8"],
                  ["RS", "#C9A7FF"],
                  ["TL", "#FFB39F"],
                ].map(([initials, color]) => (
                  <span
                    key={initials}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#191510] text-[9px] font-extrabold"
                    style={{ backgroundColor: color }}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 text-[#191510]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <svg key={star} width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="m7 1.4 1.7 3.5 3.8.5-2.8 2.7.7 3.8L7 10.1l-3.4 1.8.7-3.8L1.5 5.4l3.8-.5L7 1.4Z" fill="currentColor" />
                    </svg>
                  ))}
                </div>
                <p className="mt-1 text-[11.5px] font-semibold text-[#6B6153]">
                  40,000 brains and counting
                </p>
              </div>
            </div>
          </div>

          {/* Collage */}
          <div className="relative mx-auto h-[520px] w-full max-w-[480px] sm:h-[560px]">
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 480 560"
              fill="none"
            >
              <path
                d="M120 118c-42 28-52 88-18 120 30 28 78 14 92-18 17-38-16-72-50-59-30 11-36 52-12 72 22 18 64 10 92-14"
                stroke="#191510"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="2 8"
                opacity="0.4"
              />
              <path d="M198 292l-4 18-13-13" stroke="#191510" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
            </svg>

            {/* Tape */}
            <span
              aria-hidden="true"
              className="absolute left-[46%] top-1 z-20 h-7 w-20 -rotate-3 border border-[#191510]/10 bg-[#FFFDF5]/70 shadow-sm"
            />

            {/* Main note */}
            <article
              className={`absolute left-2 right-2 top-8 rotate-[1.5deg] rounded-2xl border-2 border-[#191510] bg-white p-5 ${shadow} sm:left-6 sm:right-10 sm:p-7`}
            >
              <div className="flex items-center justify-between">
                <span className={`${displayFont} text-[10px] font-extrabold uppercase tracking-[0.14em]`}>
                  Brain dump · Tue
                </span>
                <span className="rounded-full border-2 border-[#191510] bg-[#A7E8B8] px-2 py-0.5 text-[9px] font-bold">
                  3 new links
                </span>
              </div>

              <h2 className={`${displayFont} mt-4 text-[27px] font-extrabold leading-[1.02] tracking-[-0.035em]`}>
                What if my notes
                <br />
                talked to each other?
              </h2>

              <p className="mt-3 text-[12.5px] leading-[1.7] text-[#5C5245]">
                Not another folder system. A living map of the things I keep
                coming back to.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {["#second-brain", "#maybe?", "#build-this"].map((tag, index) => (
                  <span
                    key={tag}
                    className="rounded-md border-2 border-[#191510] px-2 py-0.5 text-[9.5px] font-bold"
                    style={{
                      backgroundColor: ["#FFD84D", "#C9A7FF", "#FFB39F"][index],
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-xl border-2 border-dashed border-[#191510]/25 bg-[#FFF7E5] p-3.5">
                <p className="flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#8A7D6B]">
                  <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M5.7 8.3 8.3 5.7M4.8 9.5l-.9.9a2 2 0 0 1-2.8-2.8l1.6-1.6a2 2 0 0 1 2.8 0M9.2 4.5l.9-.9a2 2 0 0 1 2.8 2.8l-1.6 1.6a2 2 0 0 1-2.8 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                  Linked from
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11.5px] font-semibold">Idea: a map of obsessions</span>
                  <span className="rounded border border-[#191510]/20 px-1.5 py-0.5 text-[8px] font-bold">Apr 9</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-[#191510]/15 pt-3">
                <span className="text-[9.5px] font-semibold text-[#8A7D6B]">214 words · edited just now</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#191510] bg-[#2C4BFF] text-[9px] font-extrabold text-white">
                  L
                </span>
              </div>
            </article>

            {/* Yellow sticky */}
            <div
              className={`absolute -left-1 top-[330px] z-20 w-[190px] -rotate-[5deg] rounded-md border-2 border-[#191510] bg-[#FFD84D] p-4 ${shadowSmall} sm:-left-5`}
              style={{ "--float-rotate": "-5deg" } as React.CSSProperties}
            >
              <p className={`${displayFont} text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#191510]/50`}>
                Big idea
              </p>
              <p className={`${displayFont} mt-1.5 text-[16px] font-extrabold leading-[1.15] tracking-[-0.02em]`}>
                Notes should link themselves.
              </p>
              <svg className="mt-2" width="44" height="16" viewBox="0 0 44 16" fill="none" aria-hidden="true">
                <path d="M1 9c8-6 14 5 22-1s11 4 20-2" stroke="#191510" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>

            {/* Coral note */}
            <div className="absolute -right-1 bottom-2 z-20 w-[185px] rotate-[4deg] rounded-md border-2 border-[#191510] bg-[#FFB39F] p-4 shadow-[4px_4px_0_0_#191510] sm:-right-3">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#191510]/50">
                Read later
              </p>
              <p className={`${displayFont} mt-1 text-[14px] font-extrabold leading-tight`}>
                “The attention economy is a misnomer.”
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-[9px] font-bold text-[#191510]/60">
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#191510] bg-white text-[7px]">
                  ✓
                </span>
                clipped to reading list
              </div>
            </div>

            {/* Mint chip */}
            <div className="absolute bottom-[128px] right-4 z-30 rotate-[-2deg] rounded-full border-2 border-[#191510] bg-[#A7E8B8] px-3 py-1.5 text-[10px] font-extrabold shadow-[2px_2px_0_0_#191510]">
              12 links made today!
            </div>

            {/* Doodles */}
            <svg className="absolute -right-2 top-2" width="58" height="58" viewBox="0 0 58 58" fill="none" aria-hidden="true">
              <path d="M29 5v48M5 29h48M12 12l34 34M46 12 12 46" stroke="#FF6B4A" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <svg className="absolute -left-3 bottom-[88px]" width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
              <path d="M19 2c1 8 5 12 13 13-8 1-12 5-13 13-1-8-5-12-13-13 8-1 12-5 13-13Z" fill="#2C4BFF" stroke="#191510" strokeWidth="1.6" />
            </svg>
          </div>
        </section>

        {/* Ticker */}
        <section className="overflow-hidden border-y-2 border-[#191510] bg-[#FFD84D] py-3">
          <div className="flex w-max animate-marquee-fast items-center gap-8 whitespace-nowrap">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
                {["Capture", "Connect", "Recall", "Repeat", "No folders", "No guilt", "Just thoughts"].map(
                  (word) => (
                    <span key={`${copy}-${word}`} className="flex items-center gap-8">
                      <span className={`${displayFont} text-[18px] font-extrabold uppercase tracking-[-0.02em]`}>
                        {word}
                      </span>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M8 0c.7 4.7 3.3 7.3 8 8-4.7.7-7.3 3.3-8 8-.7-4.7-3.3-7.3-8-8 4.7-.7 7.3-3.3 8-8Z" fill="#191510" />
                      </svg>
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block -rotate-1 rounded-full border-2 border-[#191510] bg-[#C9A7FF] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em]">
              Why it sticks
            </span>
            <h2 className={`${displayFont} mt-5 text-[clamp(2.3rem,4.4vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.045em]`}>
              Built for brains that
              <br />
              refuse to sit still.
            </h2>
            <svg className="mx-auto mt-3" width="170" height="12" viewBox="0 0 170 12" fill="none" aria-hidden="true">
              <path d="M2 8c26-6 42 4 68-1s48 3 70-2 22 2 28 1" stroke="#FF6B4A" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                bg: "bg-white",
                tile: "bg-[#FFD84D]",
                title: "Capture in a flash",
                text: "One shortcut, zero decisions. Jot it, clip it, voice-note it — it’s safe before the thought evaporates.",
                icon: (
                  <path d="M4 14 10.5 2l6.5 12M6.5 10h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                ),
                extra: (
                  <div className="mt-5 rounded-xl border-2 border-[#191510] bg-[#FFF7E5] px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 animate-pulse-soft rounded-full bg-[#FF6B4A]" />
                      <span className="text-[10.5px] font-semibold text-[#8A7D6B]">a thought is a path worn by walking…</span>
                    </div>
                  </div>
                ),
              },
              {
                bg: "bg-[#A7E8B8]",
                tile: "bg-white",
                title: "Links, automatically",
                text: "Mention a note and the connection appears both ways. Your brain does the networking; Lattice keeps the map.",
                icon: (
                  <path d="M7.5 10.5 10.5 7.5M6 11.5l-1 1a2.4 2.4 0 0 1-3.4-3.4L3.6 7a2.4 2.4 0 0 1 3.4 0M12 6.5l1-1a2.4 2.4 0 0 1 3.4 3.4L14.4 11a2.4 2.4 0 0 1-3.4 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                ),
                extra: (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {["attention", "rest", "studio"].map((tag, index) => (
                      <span
                        key={tag}
                        className="rounded-md border-2 border-[#191510] px-2 py-1 text-[9.5px] font-extrabold"
                        style={{ backgroundColor: ["#FFD84D", "#FFB39F", "#C9A7FF"][index] }}
                      >
                        {tag} ↗
                      </span>
                    ))}
                  </div>
                ),
              },
              {
                bg: "bg-[#C9A7FF]",
                tile: "bg-[#FFB39F]",
                title: "Ask and find",
                text: "Search by meaning, not just words. Ask a real question and get an answer with the receipts attached.",
                icon: (
                  <path d="M9 16a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM14 14l4 4M6.5 8h5M6.5 11h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                ),
                extra: (
                  <div className="mt-5 rounded-xl border-2 border-[#191510] bg-white px-3 py-2.5">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8A7D6B]">Ask</p>
                    <p className="mt-0.5 text-[11px] font-semibold">“what did I learn about rest?”</p>
                    <p className="mt-1.5 text-[9.5px] text-[#5C5245]">
                      ↳ 3 notes say: rest is where links form.
                    </p>
                  </div>
                ),
              },
            ].map((card) => (
              <article
                key={card.title}
                className={`rounded-2xl border-2 border-[#191510] ${card.bg} p-6 ${shadow} transition hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#191510]`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#191510] ${card.tile} text-[#191510]`}
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    {card.icon}
                  </svg>
                </span>
                <h3 className={`${displayFont} mt-5 text-[22px] font-extrabold tracking-[-0.03em]`}>
                  {card.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.65] text-[#4A4237]">{card.text}</p>
                {card.extra}
              </article>
            ))}
          </div>

          {/* Graph wide card */}
          <div className={`mt-6 grid gap-8 rounded-2xl border-2 border-[#191510] bg-white p-6 ${shadow} md:grid-cols-[1.1fr_0.9fr] md:items-center md:p-8`}>
            <div>
              <span className="inline-block rounded-full border-2 border-[#191510] bg-[#FFB39F] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em]">
                The graph
              </span>
              <h3 className={`${displayFont} mt-4 text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]`}>
                A map that looks like your brain.
                <br />
                Because it is your brain.
              </h3>
              <p className="mt-3 max-w-md text-[13px] leading-[1.7] text-[#4A4237]">
                Zoom out to see the themes you keep circling. Zoom in to find
                the odd little note that started it all. Filter by project,
                mood, or person.
              </p>
              <a
                href="#start"
                className={`mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-[#191510] bg-[#2C4BFF] px-5 py-3 text-[12.5px] font-extrabold text-white ${shadowSmall} transition hover:-translate-y-0.5`}
              >
                See your own graph
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="relative h-[230px] overflow-hidden rounded-xl border-2 border-[#191510] bg-[#FFF7E5]">
              <svg viewBox="0 0 360 230" className="h-full w-full" aria-hidden="true">
                {[
                  [180, 115, 80, 60],
                  [180, 115, 280, 55],
                  [180, 115, 300, 170],
                  [180, 115, 90, 175],
                  [180, 115, 210, 195],
                  [80, 60, 45, 105],
                  [280, 55, 325, 100],
                  [90, 175, 45, 200],
                ].map(([x1, y1, x2, y2], index) => (
                  <line
                    key={index}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#191510"
                    strokeWidth="1.6"
                    strokeDasharray={index % 2 === 0 ? undefined : "3 5"}
                    opacity="0.45"
                  />
                ))}
                {[
                  [180, 115, 17, "#FFD84D"],
                  [80, 60, 10, "#A7E8B8"],
                  [280, 55, 11, "#C9A7FF"],
                  [300, 170, 8, "#FFB39F"],
                  [90, 175, 9, "#2C4BFF"],
                  [210, 195, 6, "#FFD84D"],
                  [45, 105, 5, "#FFB39F"],
                  [325, 100, 5, "#A7E8B8"],
                  [45, 200, 4.5, "#C9A7FF"],
                ].map(([cx, cy, r, color], index) => (
                  <circle
                    key={index}
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill={String(color)}
                    stroke="#191510"
                    strokeWidth="2"
                  />
                ))}
                <text x="180" y="119" textAnchor="middle" style={{ fontFamily: "var(--font-bricolage)" }} fontSize="8" fontWeight="800" fill="#191510">
                  ME
                </text>
              </svg>
              <span className="absolute bottom-2 right-2 rotate-2 rounded border-2 border-[#191510] bg-white px-2 py-0.5 text-[8px] font-extrabold">
                148 notes · 612 links
              </span>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-y-2 border-[#191510] bg-[#F3E8FF]">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="inline-block rotate-1 rounded-full border-2 border-[#191510] bg-[#A7E8B8] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em]">
                  How it works
                </span>
                <h2 className={`${displayFont} mt-4 text-[clamp(2.2rem,4.2vw,3.4rem)] font-extrabold leading-[0.98] tracking-[-0.045em]`}>
                  Three steps.
                  <br />
                  Zero friction.
                </h2>
              </div>
              <p className="max-w-xs text-[13px] leading-[1.7] text-[#4A4237]">
                No onboarding marathon. No colour-coding system to maintain. It
                works the way a thought does: fast, messy, connected.
              </p>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {[
                {
                  n: "1",
                  bg: "bg-[#FFD84D]",
                  rotate: "-rotate-1",
                  title: "Dump it",
                  text: "A thought, a link, a half-sentence. Get it out of your head and into today’s note before it disappears.",
                },
                {
                  n: "2",
                  bg: "bg-[#FFB39F]",
                  rotate: "rotate-1",
                  title: "Link it",
                  text: "Mention something you’ve written before. Lattice wires the connection both ways while you keep typing.",
                },
                {
                  n: "3",
                  bg: "bg-[#A7E8B8]",
                  rotate: "-rotate-1",
                  title: "Find it later",
                  text: "Search, wander the graph, or ask a question. Your past self is always one link away.",
                },
              ].map((step) => (
                <div
                  key={step.n}
                  className={`relative rounded-xl border-2 border-[#191510] ${step.bg} p-6 ${step.rotate} ${shadow}`}
                >
                  <span className="absolute -top-4 left-5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#191510] bg-white text-[13px] font-extrabold shadow-[2px_2px_0_0_#191510]">
                    {step.n}
                  </span>
                  <h3 className={`${displayFont} mt-3 text-[24px] font-extrabold tracking-[-0.03em]`}>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.7] text-[#4A4237]">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="mx-auto max-w-4xl px-6 py-24">
          <div className="relative">
            <div className={`relative rounded-3xl border-2 border-[#191510] bg-white p-8 ${shadow} sm:p-12`}>
              <span className="absolute -left-3 -top-5 rotate-[-6deg] rounded-md border-2 border-[#191510] bg-[#FFD84D] px-2.5 py-1 text-[10px] font-extrabold shadow-[2px_2px_0_0_#191510]">
                5 stars, honestly
              </span>
              <blockquote className={`${displayFont} text-[clamp(1.5rem,3vw,2.3rem)] font-extrabold leading-[1.15] tracking-[-0.035em]`}>
                “It’s the only app where my half-formed thoughts feel like they
                belong somewhere. I open it to jot one line and stay for twenty
                minutes.”
              </blockquote>
              <div className="mt-7 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#191510] bg-[#C9A7FF] text-[11px] font-extrabold">
                  EO
                </span>
                <div>
                  <p className="text-[13px] font-extrabold">Elena Okafor</p>
                  <p className="text-[11px] font-semibold text-[#8A7D6B]">Illustrator & serial note-taker</p>
                </div>
                <span className="ml-auto hidden rotate-2 rounded-md border-2 border-[#191510] bg-[#A7E8B8] px-2 py-1 text-[10px] font-extrabold sm:block">
                  verified human ✓
                </span>
              </div>
            </div>
            <svg className="absolute -bottom-6 -right-2" width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
              <path d="M26 3c1.4 12 7 17.6 19 19-12 1.4-17.6 7-19 19-1.4-12-7-17.6-19-19 12-1.4 17.6-7 19-19Z" fill="#FFD84D" stroke="#191510" strokeWidth="2" />
            </svg>
          </div>
        </section>

        {/* CTA */}
        <section id="start" className="relative overflow-hidden border-y-2 border-[#191510] bg-[#2C4BFF]">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(45deg, rgba(255,255,255,0.25) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0.25) 75%, transparent 75%, transparent)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-20 text-white sm:px-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <span className="inline-block -rotate-1 rounded-full border-2 border-white bg-[#FFD84D] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#191510]">
                Free forever for 1,000 notes
              </span>
              <h2 className={`${displayFont} mt-5 max-w-xl text-[clamp(2.4rem,4.6vw,3.8rem)] font-extrabold leading-[0.95] tracking-[-0.05em]`}>
                Your brain is full of good stuff.
                <br />
                <span className="text-[#FFD84D]">Keep it.</span>
              </h2>
              <p className="mt-4 max-w-md text-[14px] leading-[1.7] text-white/75">
                Start with one note. In a week you’ll have a map. In a month
                you’ll wonder how you thought without it.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <a
                href="#"
                className={`inline-flex items-center gap-2 rounded-xl border-2 border-[#191510] bg-[#FFD84D] px-7 py-4 text-[14px] font-extrabold text-[#191510] ${shadow} transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-[2px_2px_0_0_#191510]`}
              >
                Make your first note
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <p className="text-[11px] font-semibold text-white/60">
                No card. No folders. No guilt.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 bg-[#FFF7E5] pt-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className={`${displayFont} inline-flex -rotate-1 items-center gap-2 text-[18px] font-extrabold uppercase tracking-[-0.03em]`}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 1.8c.5 3.8 2.2 5.5 6 6-3.8.5-5.5 2.2-6 6-.5-3.8-2.2-5.5-6-6 3.8-.5 5.5-2.2 6-6Z" fill="#191510" />
              </svg>
              Lattice
            </div>
            <p className="mt-4 max-w-xs text-[12px] leading-[1.7] text-[#6B6153]">
              A second brain for people with too many good ideas and not enough
              pockets. Made with ink, links, and a little bit of chaos.
            </p>
            <div className="mt-4 flex gap-2">
              {["bg-[#FFD84D]", "bg-[#A7E8B8]", "bg-[#C9A7FF]", "bg-[#FFB39F]"].map((color) => (
                <span key={color} className={`h-4 w-4 rounded-full border-2 border-[#191510] ${color}`} />
              ))}
            </div>
          </div>

          {[
            ["Product", ["How it works", "The graph", "Recall", "Pricing"]],
            ["Goodies", ["Templates", "Wallpapers", "Newsletter", "Status"]],
            ["Company", ["About", "Careers", "Privacy", "Say hi"]],
          ].map(([heading, links]) => (
            <div key={heading as string}>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8A7D6B]">
                {heading as string}
              </p>
              <ul className="mt-4 space-y-2.5 text-[12px] font-semibold text-[#4A4237]">
                {(links as string[]).map((link) => (
                  <li key={link}>
                    <a href="#" className="underline-offset-4 transition hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t-2 border-[#191510]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-[10.5px] font-semibold text-[#6B6153]">
            <p>© 2026 Lattice Labs. Stay curious, stay caffeinated.</p>
            <p className={`${displayFont} font-extrabold uppercase tracking-[0.06em]`}>
              Landing concept 03 / 05 — Paper playground
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
