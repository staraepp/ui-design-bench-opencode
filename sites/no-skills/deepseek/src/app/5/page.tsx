import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";

const display = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "05 · Soft aurora",
  description:
    "A soft, glassy concept for Lattice — a calmer second brain that remembers with you.",
};

const displayFont = "font-[family-name:var(--font-sora)]";
const gradientText =
  "bg-[linear-gradient(105deg,#7C5CFF_0%,#B45CFF_45%,#FF7AC6_100%)] bg-clip-text text-transparent";
const glass =
  "border border-white/70 bg-white/55 shadow-[0_20px_60px_-30px_rgba(90,60,180,0.35)] backdrop-blur-xl";

export default function IterationFive() {
  return (
    <div
      className={`${body.className} ${display.variable} relative min-h-screen overflow-hidden bg-[#F5F2FB] text-[#1A1433]`}
    >
      {/* Aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_30%_40%,rgba(201,184,255,0.75),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[540px] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(255,201,232,0.6),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-12%] top-[1180px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(199,245,228,0.65),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-[2100px] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,211,194,0.55),transparent_65%)] blur-3xl"
      />

      <header className="relative z-30 mx-auto max-w-6xl px-5 pt-5">
        <div className={`${glass} flex items-center justify-between gap-4 rounded-full px-4 py-2.5 sm:px-5`}>
          <a href="#" className="flex items-center gap-2.5" aria-label="Lattice home">
            <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[linear-gradient(135deg,#7C5CFF,#B45CFF_55%,#FF7AC6)] shadow-[0_4px_14px_-4px_rgba(124,92,255,0.7)]">
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 6.2 10 3.6l5 2.6v7.6L10 16.4l-5-2.6V6.2Z" stroke="white" strokeWidth="1.1" opacity="0.7" />
                <circle cx="10" cy="10" r="1.9" fill="white" />
                <circle cx="5" cy="6.2" r="1.1" fill="white" />
                <circle cx="15" cy="6.2" r="1.1" fill="white" />
                <circle cx="10" cy="16.4" r="1.1" fill="white" />
              </svg>
            </span>
            <span className={`${displayFont} text-[17px] font-semibold tracking-[-0.03em]`}>
              Lattice
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[13px] text-[#5B5478] md:flex">
            {["Product", "Recall", "The graph", "Pricing"].map((item) => (
              <a key={item} href="#" className="transition hover:text-[#1A1433]">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#" className="hidden text-[13px] text-[#5B5478] transition hover:text-[#1A1433] sm:block">
              Sign in
            </a>
            <a
              href="#start"
              className={`${displayFont} rounded-full bg-[linear-gradient(105deg,#7C5CFF,#B45CFF_55%,#FF7AC6)] px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(124,92,255,0.8)] transition hover:brightness-105`}
            >
              Start free
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="mx-auto max-w-4xl px-5 pb-6 pt-16 text-center sm:pt-24">
          <a
            href="#recall"
            className={`${glass} inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#544C72] transition hover:bg-white/75`}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7C5CFF,#FF7AC6)]">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M6 1c.4 2.6 1.8 4 4.4 4.4C7.8 5.8 6.4 7.2 6 9.8 5.6 7.2 4.2 5.8 1.6 5.4 4.2 5 5.6 3.6 6 1Z" fill="white" />
              </svg>
            </span>
            Introducing Recall — AI that cites your own notes
            <span className="text-[#9A92B5]" aria-hidden="true">
              →
            </span>
          </a>

          <h1
            className={`${displayFont} mt-7 text-[clamp(3rem,6.6vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.05em]`}
          >
            Grow a mind
            <br />
            that <span className={gradientText}>remembers.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-[16.5px] leading-[1.75] text-[#615A7E]">
            Lattice is a second brain for the endlessly curious. Capture the
            fragments, connect the dots, and let your past self hand the right
            idea back to you at exactly the right moment.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#start"
              className={`${displayFont} inline-flex items-center gap-2 rounded-full bg-[linear-gradient(105deg,#7C5CFF,#B45CFF_55%,#FF7AC6)] px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-[0_16px_40px_-12px_rgba(124,92,255,0.85)] transition hover:-translate-y-0.5`}
            >
              Start your garden
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#preview"
              className={`${glass} inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-medium text-[#3D3560] transition hover:bg-white/80`}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#7C5CFF]/25 bg-white/70">
                <svg width="8" height="9" viewBox="0 0 9 10" fill="none" aria-hidden="true">
                  <path d="M1.2 1.4v7.2L7.8 5 1.2 1.4Z" fill="#7C5CFF" />
                </svg>
              </span>
              Explore a demo garden
            </a>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <div className="flex -space-x-2">
              {[
                ["AR", "linear-gradient(135deg,#FFD3C2,#FF9A76)"],
                ["MK", "linear-gradient(135deg,#C9B8FF,#8B6BFF)"],
                ["JL", "linear-gradient(135deg,#C7F5E4,#69D3AE)"],
                ["SN", "linear-gradient(135deg,#FFC9E8,#FF8CC5)"],
              ].map(([initials, bg]) => (
                <span
                  key={initials}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F5F2FB] text-[8px] font-bold text-white shadow-sm"
                  style={{ background: bg }}
                >
                  {initials}
                </span>
              ))}
            </div>
            <div className="text-center sm:text-left">
              <div className="flex justify-center gap-0.5 text-[#FFA94D] sm:justify-start" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <svg key={star} width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="m7 1.4 1.7 3.5 3.8.5-2.8 2.7.7 3.8L7 10.1l-3.4 1.8.7-3.8L1.5 5.4l3.8-.5L7 1.4Z" fill="currentColor" />
                  </svg>
                ))}
              </div>
              <p className="mt-0.5 text-[11.5px] text-[#807A99]">
                Loved by 40,000+ curious minds · Free for your first 1,000 notes
              </p>
            </div>
          </div>
        </section>

        {/* App preview */}
        <section id="preview" className="relative mx-auto mt-14 max-w-5xl px-5 sm:mt-20">
          <div
            aria-hidden="true"
            className="absolute inset-x-16 top-8 h-64 rounded-full bg-[radial-gradient(ellipse,rgba(180,92,255,0.35),transparent_70%)] blur-2xl"
          />

          <div className={`relative rounded-[28px] p-2 ${glass} shadow-[0_45px_120px_-35px_rgba(90,60,180,0.5)]`}>
            <div className="overflow-hidden rounded-[21px] border border-white/80 bg-[#FDFCFF]/95">
              {/* Browser bar */}
              <div className="flex items-center gap-3 border-b border-[#E9E5F4] px-4 py-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFC9C2]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFE3A8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#BDEBD6]" />
                </div>
                <div className="mx-auto flex w-full max-w-sm items-center gap-2 rounded-full border border-[#E9E5F4] bg-white/80 px-3 py-1.5">
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="text-[#A099B8]">
                    <circle cx="5" cy="5" r="3.2" stroke="currentColor" strokeWidth="1.2" />
                    <path d="m7.4 7.4 2.6 2.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                  <span className="text-[9.5px] text-[#A099B8]">Search your mind…</span>
                  <kbd className="ml-auto rounded border border-[#E9E5F4] px-1 font-mono text-[7.5px] text-[#A099B8]">⌘K</kbd>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden h-6 w-6 items-center justify-center rounded-full bg-[linear-gradient(135deg,#C9B8FF,#FFC9E8)] text-[7px] font-bold text-white sm:flex">
                    AR
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-[170px_1fr_185px]">
                {/* Sidebar */}
                <aside className="hidden border-r border-[#EFEBF7] p-4 md:block">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-[#A099B8]">
                    My garden
                  </p>
                  <div className="mt-3 space-y-1">
                    {[
                      ["Today", "◆", true],
                      ["All notes", "148", false],
                      ["Connections", "612", false],
                      ["Recall", "AI", false],
                      ["Reading", "24", false],
                    ].map(([label, meta, active]) => (
                      <div
                        key={label as string}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[10px] ${
                          active
                            ? "bg-[#F0EBFF] font-semibold text-[#5B3DD6]"
                            : "text-[#6A6383]"
                        }`}
                      >
                        <span>{label as string}</span>
                        <span className={`text-[7.5px] ${active ? "text-[#8B6BFF]" : "text-[#B8B2C9]"}`}>
                          {meta as string}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-[8px] font-semibold uppercase tracking-[0.14em] text-[#A099B8]">
                    Recent
                  </p>
                  <div className="mt-2 space-y-2">
                    {["How ideas connect", "Notes on attention", "A slower inbox", "Week 16 — studio"].map(
                      (title, index) => (
                        <div
                          key={title}
                          className={`rounded-md border-l-2 px-2 py-0.5 text-[9.5px] leading-snug ${
                            index === 0
                              ? "border-[#B45CFF] font-medium text-[#3D3560]"
                              : "border-transparent text-[#8B849F]"
                          }`}
                        >
                          {title}
                        </div>
                      ),
                    )}
                  </div>

                  <div className="mt-6 rounded-xl border border-[#E9E5F4] bg-[#F8F5FF] p-2.5">
                    <p className="text-[8px] font-semibold text-[#7C5CFF]">This week</p>
                    <p className="mt-1 text-[15px] font-semibold tracking-tight text-[#3D3560]">12 links</p>
                    <p className="text-[8px] text-[#A099B8]">made while thinking</p>
                  </div>
                </aside>

                {/* Note */}
                <article className="border-b border-[#EFEBF7] p-5 md:border-b-0 md:border-r md:p-6">
                  <div className="flex items-center gap-2 text-[8px] font-medium uppercase tracking-[0.12em] text-[#A099B8]">
                    <span>Notes</span>
                    <span>/</span>
                    <span>Attention</span>
                    <span className="rounded-full bg-[#F0EBFF] px-1.5 py-0.5 text-[7px] text-[#7C5CFF]">
                      evergreen
                    </span>
                  </div>

                  <h2 className={`${displayFont} mt-3 text-[23px] font-semibold leading-[1.1] tracking-[-0.04em]`}>
                    How ideas actually connect
                  </h2>
                  <p className="mt-1 text-[8.5px] text-[#A099B8]">Edited 3m ago · 4 min read</p>

                  <div className="mt-4 space-y-2.5 text-[10px] leading-[1.8] text-[#615A7E]">
                    <p>
                      An idea is rarely a single note. It is a relationship
                      between two notes that were sitting quietly next to each
                      other, waiting for someone to notice.
                    </p>
                    <p>
                      The work is to keep the fragments close enough that the
                      relationship becomes visible. This is why{" "}
                      <span className="rounded bg-[#F0EBFF] px-1 font-medium text-[#6B46E8]">
                        attention
                      </span>{" "}
                      matters more than storage.
                    </p>
                    <blockquote className="my-3 rounded-r-lg border-l-2 border-[#B45CFF] bg-[#FBF9FF] py-2 pl-3 pr-2 text-[10.5px] font-medium italic text-[#4A4268]">
                      “The mind is a network, not a filing cabinet.”
                    </blockquote>
                    <p>
                      Link the fragment to the question. Link the question to
                      the person who asked it. Let the shape emerge.
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["attention", "creative practice", "slow work"].map((tag, index) => (
                      <span
                        key={tag}
                        className="rounded-full px-2 py-0.5 text-[7.5px] font-medium"
                        style={{
                          backgroundColor: ["#F0EBFF", "#FFF0F6", "#EAFBF4"][index],
                          color: ["#6B46E8", "#D64C93", "#1E9C72"][index],
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </article>

                {/* Connections */}
                <aside className="hidden p-4 md:block">
                  <div className="flex items-center justify-between">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-[#A099B8]">
                      Connections
                    </p>
                    <span className="text-[8px] text-[#7C5CFF]">7</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      ["On making room for ideas", "#B45CFF"],
                      ["A slower inbox", "#FF8CC5"],
                      ["Attention as material", "#69D3AE"],
                      ["Reading — The Creative Act", "#FFB27A"],
                    ].map(([title, color]) => (
                      <div
                        key={title}
                        className="rounded-lg border border-[#EFEBF7] bg-white/70 px-2.5 py-2"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
                          <span className="text-[8px] font-medium leading-snug text-[#4A4268]">{title}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-xl border border-[#E9E5F4] bg-[linear-gradient(135deg,#F4EFFF,#FFF2F9)] p-3">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7C5CFF,#FF7AC6)]">
                        <svg width="8" height="8" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M6 1c.4 2.6 1.8 4 4.4 4.4C7.8 5.8 6.4 7.2 6 9.8 5.6 7.2 4.2 5.8 1.6 5.4 4.2 5 5.6 3.6 6 1Z" fill="white" />
                        </svg>
                      </span>
                      <span className="text-[8px] font-semibold text-[#6B46E8]">Recall</span>
                    </div>
                    <p className="mt-1.5 text-[8.5px] leading-[1.6] text-[#615A7E]">
                      “Rest is where the links form.”
                    </p>
                    <p className="mt-1 text-[7px] text-[#A099B8]">Cited from 3 notes</p>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <div
            className={`absolute left-8 top-full z-20 mt-5 hidden w-[200px] rounded-2xl p-4 md:block ${glass} animate-floaty`}
            style={{ "--float-rotate": "-2deg" } as React.CSSProperties}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EAFBF4]">
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M5.7 8.3 8.3 5.7M4.8 9.5l-.9.9a2 2 0 0 1-2.8-2.8l1.6-1.6a2 2 0 0 1 2.8 0M9.2 4.5l.9-.9a2 2 0 0 1 2.8 2.8l-1.6 1.6a2 2 0 0 1-2.8 0" stroke="#1E9C72" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </span>
              <p className="text-[9px] font-semibold text-[#1E9C72]">New connection</p>
            </div>
            <p className="mt-2 text-[10.5px] font-medium leading-snug text-[#3D3560]">
              “Attention” now links to 3 morning notes.
            </p>
            <p className="mt-1.5 text-[8px] text-[#A099B8]">Just now</p>
          </div>

          <div
            className={`absolute right-10 top-full z-20 mt-5 hidden w-[215px] rounded-2xl p-4 md:block ${glass} animate-floaty`}
            style={{ "--float-rotate": "2deg", animationDelay: "1.2s" } as React.CSSProperties}
          >
            <div className="flex items-center justify-between">
              <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-[#A099B8]">
                Recall
              </p>
              <span className="rounded-full bg-[#F0EBFF] px-1.5 py-0.5 text-[7px] text-[#6B46E8]">cited</span>
            </div>
            <p className="mt-2 text-[10.5px] leading-[1.55] text-[#4A4268]">
              You do your best thinking after a walk, usually about{" "}
              <span className="font-semibold text-[#6B46E8]">attention</span>.
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {["Daily note · Mar 12", "Studio · §4"].map((source) => (
                <span key={source} className="rounded bg-[#F7F4FF] px-1.5 py-0.5 text-[7px] text-[#8B6BFF]">
                  {source}
                </span>
              ))}
            </div>
          </div>

        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-5 pb-10 pt-52 sm:pt-56">
          <div className="mx-auto max-w-2xl text-center">
            <span className={`${glass} inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#7C5CFF]`}>
              A gentler system
            </span>
            <h2 className={`${displayFont} mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.045em]`}>
              Everything you need.
              <br />
              <span className={gradientText}>Nothing you don’t.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[14px] leading-[1.75] text-[#6A6383]">
              Fewer features, more feeling. Lattice is designed to disappear
              into the background of a good thinking session.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-6">
            {/* Capture */}
            <article className={`${glass} rounded-3xl p-6 md:col-span-4 md:p-8`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#EDE7FF,#F7F1FF)]">
                    <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 16.5V5.8C4 4.8 4.8 4 5.8 4h5.4c1 0 1.8.8 1.8 1.8v10.7M7 8h5M7 11h3.5M3 16.5h14" stroke="#7C5CFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h3 className={`${displayFont} mt-5 text-[20px] font-semibold tracking-[-0.03em]`}>
                    Capture in a heartbeat
                  </h3>
                  <p className="mt-2 max-w-sm text-[12.5px] leading-[1.7] text-[#6A6383]">
                    A thought, a quote, a photo of a page. One shortcut opens
                    the composer from anywhere — no filing decisions required.
                  </p>
                </div>
                <span className="rounded-full bg-[#F0EBFF] px-2.5 py-1 text-[8px] font-semibold text-[#7C5CFF]">
                  ⌘ ⇧ N
                </span>
              </div>

              <div className="mt-6 rounded-2xl border border-white/80 bg-white/70 p-3.5 shadow-sm">
                <p className="text-[10px] text-[#A099B8]">What’s on your mind?</p>
                <p className="mt-1.5 text-[11.5px] font-medium text-[#3D3560]">
                  The best ideas arrive in the gaps between things…
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#EFEBF7] pt-2.5">
                  <div className="flex gap-1.5">
                    {["#idea", "#attention"].map((tag) => (
                      <span key={tag} className="rounded-full bg-[#F7F4FF] px-2 py-0.5 text-[7.5px] text-[#8B6BFF]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="rounded-full bg-[#7C5CFF] px-2 py-0.5 text-[7.5px] font-semibold text-white">
                    Save
                  </span>
                </div>
              </div>
            </article>

            {/* Links */}
            <article className={`${glass} rounded-3xl p-6 md:col-span-2`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#EAFBF4,#F4FFFB)]">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M7.5 12.5 12.5 7.5M6 13.8l-1 1a2.8 2.8 0 0 1-4-4l2-2a2.8 2.8 0 0 1 4 0M14 6.2l1-1a2.8 2.8 0 0 1 4 4l-2 2a2.8 2.8 0 0 1-4 0" stroke="#1E9C72" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </span>
              <h3 className={`${displayFont} mt-5 text-[18px] font-semibold tracking-[-0.03em]`}>
                Links that form themselves
              </h3>
              <p className="mt-2 text-[12px] leading-[1.7] text-[#6A6383]">
                Mention a note and the connection appears both ways.
              </p>

              <div className="relative mt-6 h-[130px]">
                <svg viewBox="0 0 190 130" className="h-full w-full" aria-hidden="true">
                  {[
                    [95, 65, 40, 30],
                    [95, 65, 150, 25],
                    [95, 65, 155, 90],
                    [95, 65, 60, 110],
                    [40, 30, 18, 60],
                  ].map(([x1, y1, x2, y2], index) => (
                    <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#B45CFF" strokeWidth="1" opacity="0.35" />
                  ))}
                  {[
                    [95, 65, 8, "#7C5CFF"],
                    [40, 30, 5, "#FF8CC5"],
                    [150, 25, 5, "#69D3AE"],
                    [155, 90, 4, "#FFB27A"],
                    [60, 110, 4, "#8B6BFF"],
                    [18, 60, 3, "#C9B8FF"],
                  ].map(([cx, cy, r, fill], index) => (
                    <circle key={index} cx={cx} cy={cy} r={r} fill={String(fill)} opacity="0.9" />
                  ))}
                </svg>
              </div>
            </article>

            {/* Daily */}
            <article className={`${glass} rounded-3xl p-6 md:col-span-2`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#FFF0F6,#FFF8FB)]">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="3" y="5" width="14" height="12" rx="2" stroke="#D64C93" strokeWidth="1.3" />
                  <path d="M3 8.5h14M7 3v3M13 3v3" stroke="#D64C93" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </span>
              <h3 className={`${displayFont} mt-5 text-[18px] font-semibold tracking-[-0.03em]`}>
                A home for each day
              </h3>
              <p className="mt-2 text-[12px] leading-[1.7] text-[#6A6383]">
                Every thought lands in today’s note, already in context.
              </p>

              <div className="mt-5 rounded-2xl border border-white/80 bg-white/70 p-3">
                <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-[#D64C93]">
                  Tuesday, 14 April
                </p>
                <div className="mt-2 space-y-1.5">
                  {["Morning pages ✓", "Read · The Creative Act", "Collect quotes on attention"].map(
                    (item, index) => (
                      <div key={item} className="flex items-center gap-2">
                        <span
                          className={`flex h-3 w-3 items-center justify-center rounded-full border text-[6px] ${
                            index < 2
                              ? "border-[#D64C93] bg-[#D64C93] text-white"
                              : "border-[#E4DEED] text-transparent"
                          }`}
                        >
                          ✓
                        </span>
                        <span
                          className={`text-[9px] ${
                            index < 2 ? "text-[#A099B8] line-through" : "text-[#615A7E]"
                          }`}
                        >
                          {item}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </article>

            {/* Recall */}
            <article className={`${glass} rounded-3xl p-6 md:col-span-4 md:p-8`} id="recall">
              <div className="grid gap-6 sm:grid-cols-[1fr_0.9fr] sm:items-center">
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#F4EFFF,#FFF2F9)]">
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M10 2.2c.6 4.2 2.9 6.5 7.1 7.1-4.2.6-6.5 2.9-7.1 7.1-.6-4.2-2.9-6.5-7.1-7.1 4.2-.6 6.5-2.9 7.1-7.1Z" stroke="#B45CFF" strokeWidth="1.3" strokeLinejoin="round" />
                      <circle cx="16" cy="16" r="1.6" fill="#FF8CC5" />
                    </svg>
                  </span>
                  <h3 className={`${displayFont} mt-5 text-[20px] font-semibold tracking-[-0.03em]`}>
                    Ask, and see the receipts
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.7] text-[#6A6383]">
                    Recall answers only from your archive, then shows you the
                    exact notes it used. No invented memories, no black box.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["cites sources", "works offline", "private by default"].map((badge) => (
                      <span key={badge} className="rounded-full bg-white/70 px-2.5 py-1 text-[8px] font-medium text-[#7C5CFF]">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-sm">
                  <div className="flex items-center gap-2 rounded-full border border-[#EFEBF7] bg-white px-2.5 py-1.5">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7C5CFF,#FF7AC6)]">
                      <svg width="8" height="8" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M6 1c.4 2.6 1.8 4 4.4 4.4C7.8 5.8 6.4 7.2 6 9.8 5.6 7.2 4.2 5.8 1.6 5.4 4.2 5 5.6 3.6 6 1Z" fill="white" />
                      </svg>
                    </span>
                    <span className="text-[8.5px] text-[#615A7E]">What helps me finish things?</span>
                  </div>
                  <div className="mt-2.5 rounded-xl bg-[#FBF9FF] p-3">
                    <p className="text-[9.5px] leading-[1.65] text-[#4A4268]">
                      A visible weekly ritual and one collaborator. You’ve
                      written this in four different notes.
                    </p>
                    <div className="mt-2 space-y-1 border-t border-[#EFEBF7] pt-2">
                      {["Weekly review · 04", "Studio notes · 11"].map((source) => (
                        <div key={source} className="flex items-center gap-1.5 text-[7.5px] text-[#8B6BFF]">
                          <span className="h-1 w-1 rounded-full bg-[#B45CFF]" />
                          {source}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Calm split */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <span className={`${glass} inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#1E9C72]`}>
                Calm by design
              </span>
              <h2 className={`${displayFont} mt-5 text-[clamp(2.1rem,4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.045em]`}>
                A quieter place
                <br />
                to <span className={gradientText}>think.</span>
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-[1.8] text-[#6A6383]">
                No red badges. No streak guilt. No infinite feed. Lattice is
                built to feel like a desk by a window, not a slot machine.
              </p>

              <ul className="mt-8 space-y-5">
                {[
                  ["Local-first by default", "Your notes live on your device in plain Markdown. Sync is optional, encrypted, and yours."],
                  ["One thing at a time", "The interface shows you the note, its neighbours, and nothing else competing for attention."],
                  ["Recall with receipts", "Every AI answer points to the exact note and line. You stay the author of your own archive."],
                ].map(([title, text]) => (
                  <li key={title} className="flex gap-3.5">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7C5CFF,#FF7AC6)]">
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="m2.2 6.3 2.4 2.4 5.2-5.2" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="text-[13.5px] font-semibold text-[#2E2748]">{title}</h3>
                      <p className="mt-1 max-w-sm text-[12px] leading-[1.7] text-[#7A7392]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(180,92,255,0.25),transparent_65%)] blur-2xl"
              />
              <div className={`relative rounded-[26px] p-2 ${glass}`}>
                <div className="rounded-[19px] border border-white/80 bg-white/70 p-5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-[#A099B8]">
                        Today · 14 April
                      </p>
                      <h3 className={`${displayFont} mt-1.5 text-[22px] font-semibold tracking-[-0.03em]`}>
                        What deserves my attention?
                      </h3>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7C5CFF,#FF7AC6)] text-[8px] font-bold text-white">
                      AR
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {[
                      ["09:12", "Read · The Creative Act", "12 highlights", "#FF8CC5"],
                      ["11:40", "Question: what deserves a link?", "3 connections", "#7C5CFF"],
                      ["16:05", "Studio notes — week 16", "draft", "#69D3AE"],
                    ].map(([time, title, meta, color], index) => (
                      <div
                        key={title}
                        className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                          index === 1
                            ? "border-[#D9CCFF] bg-[#F7F3FF]"
                            : "border-white/80 bg-white/70"
                        }`}
                      >
                        <span className="text-[8px] text-[#A099B8]">{time}</span>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
                        <span className="flex-1 text-[10px] font-medium text-[#4A4268]">{title}</span>
                        <span className="text-[7.5px] text-[#A099B8]">{meta}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-xl bg-[linear-gradient(135deg,#F4EFFF,#FFF2F9)] px-3.5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7C5CFF,#FF7AC6)]">
                        <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M6 1c.4 2.6 1.8 4 4.4 4.4C7.8 5.8 6.4 7.2 6 9.8 5.6 7.2 4.2 5.8 1.6 5.4 4.2 5 5.6 3.6 6 1Z" fill="white" />
                        </svg>
                      </span>
                      <p className="text-[9px] font-medium text-[#6B46E8]">Recall found 4 related notes</p>
                    </div>
                    <span className="text-[9px] text-[#8B6BFF]">View →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={`${displayFont} text-[clamp(2rem,3.8vw,3rem)] font-semibold tracking-[-0.045em]`}>
              Minds in good company.
            </h2>
            <p className="mt-3 text-[13.5px] text-[#7A7392]">
              Notes from writers, researchers, founders, and lifelong collectors
              of interesting things.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                quote:
                  "It’s the first tool that makes my notes feel like a place instead of a chore. I keep finding things I forgot I knew.",
                name: "Ana Ríos",
                role: "Essayist · Lisbon",
                initials: "AR",
                bg: "linear-gradient(135deg,#C9B8FF,#8B6BFF)",
              },
              {
                quote:
                  "Recall is the bit I didn’t expect to love. It doesn’t invent an answer — it walks me back to the note where I figured it out.",
                name: "Miles Chen",
                role: "Researcher · Toronto",
                initials: "MC",
                bg: "linear-gradient(135deg,#FFD3C2,#FF9A76)",
              },
              {
                quote:
                  "I’ve tried every second-brain system. This is the only one that survived a busy month. That’s the whole review.",
                name: "Sofia Nwosu",
                role: "Founder · Lagos",
                initials: "SN",
                bg: "linear-gradient(135deg,#C7F5E4,#69D3AE)",
              },
            ].map((testimonial) => (
              <figure key={testimonial.name} className={`${glass} rounded-3xl p-6`}>
                <div className="flex gap-0.5 text-[#FFA94D]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <svg key={star} width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="m7 1.4 1.7 3.5 3.8.5-2.8 2.7.7 3.8L7 10.1l-3.4 1.8.7-3.8L1.5 5.4l3.8-.5L7 1.4Z" fill="currentColor" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 text-[12.5px] leading-[1.75] text-[#4A4268]">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[8px] font-bold text-white"
                    style={{ background: testimonial.bg }}
                  >
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="text-[10.5px] font-semibold text-[#2E2748]">{testimonial.name}</p>
                    <p className="text-[8.5px] text-[#A099B8]">{testimonial.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="start" className="mx-auto max-w-5xl px-5 pb-24">
          <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#7C5CFF_0%,#B45CFF_48%,#FF7AC6_100%)] px-7 py-14 text-center text-white shadow-[0_30px_90px_-25px_rgba(124,92,255,0.7)] sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="absolute -left-16 -top-24 h-64 w-64 rounded-full border border-white/20"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-32 -right-10 h-72 w-72 rounded-full border border-white/15"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
                Begin with one note
              </p>
              <h2 className={`${displayFont} mx-auto mt-4 max-w-2xl text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.045em]`}>
                Your second brain is waiting.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[13.5px] leading-[1.7] text-white/75">
                Free forever for your first 1,000 notes. Import your archive in
                a minute. Keep it for a lifetime.
              </p>

              <div className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row sm:items-center sm:rounded-full sm:bg-white/15 sm:p-1.5">
                <input
                  type="email"
                  placeholder="you@somewhere.studio"
                  aria-label="Email address"
                  className="min-w-0 flex-1 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-[12.5px] text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 sm:border-0 sm:bg-transparent sm:py-2.5"
                />
                <button
                  type="button"
                  className={`${displayFont} shrink-0 rounded-full bg-white px-5 py-3 text-[12px] font-semibold text-[#6B46E8] transition hover:bg-[#F7F4FF] sm:py-2.5`}
                >
                  Start free
                </button>
              </div>
              <p className="mt-4 text-[10px] text-white/60">
                No card · no lock-in · export everything, anytime
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/70 bg-white/35 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-[9px] bg-[linear-gradient(135deg,#7C5CFF,#B45CFF_55%,#FF7AC6)]">
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M5 6.2 10 3.6l5 2.6v7.6L10 16.4l-5-2.6V6.2Z" stroke="white" strokeWidth="1.1" opacity="0.7" />
                    <circle cx="10" cy="10" r="1.9" fill="white" />
                  </svg>
                </span>
                <span className={`${displayFont} text-[15px] font-semibold tracking-[-0.03em]`}>Lattice</span>
              </div>
              <p className="mt-4 max-w-xs text-[11.5px] leading-[1.7] text-[#7A7392]">
                A calmer second brain for people who notice things. Made with
                care, plain text, and a healthy respect for your attention.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-[10px] text-[#8B849F]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1E9C72]" />
                All systems calm
              </div>
            </div>

            {[
              ["Product", ["Overview", "Recall", "The graph", "Pricing"]],
              ["Resources", ["Garden guide", "Templates", "Changelog", "Status"]],
              ["Company", ["About", "Privacy", "Careers", "Say hello"]],
            ].map(([heading, links]) => (
              <div key={heading as string}>
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#A099B8]">
                  {heading as string}
                </p>
                <ul className="mt-3.5 space-y-2 text-[11.5px] text-[#615A7E]">
                  {(links as string[]).map((link) => (
                    <li key={link}>
                      <a href="#" className="transition hover:text-[#7C5CFF]">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/70 pt-5 text-[9.5px] text-[#A099B8]">
            <p>© 2026 Lattice Labs. Keep the good stuff.</p>
            <p className={`${displayFont} font-medium tracking-[0.02em]`}>
              Landing concept 05 / 05 — Soft aurora
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
