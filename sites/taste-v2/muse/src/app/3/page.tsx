import type { Metadata } from "next";
import { Arrow, DocWindow, FooterColumns, Logo, SkipLink } from "@/components/shared";

export const metadata: Metadata = {
  title: "Second Brain: the note-taking app for connected notes",
  description: "A split-screen note-taking app: write on one side, see backlinks and sources on the other. Capture in one line, link automatically, ask in plain words.",
};

/* Iteration 3 — split product. Cool white / slate / teal, split hero with a live doc window,
   2×2 feature cards carrying UI fragments, and an input→lanes diagram. */

const TEAL = "#0d7480";

const FileIcon = () => (
  <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h5l3 3v8H4z" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M9 2.5v3h3" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
);

export default function Page3() {
  return (
    <div id="top" className="bg-[#f7f9fa] text-[#1f3038]">
      <SkipLink />
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f9fa]/95 backdrop-blur">
        <div className="wrap-x wrap flex h-[72px] items-center justify-between gap-6">
          <Logo accent={TEAL} mono="#1f3038" />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            <a href="#features" className="group relative inline-flex min-h-11 items-center text-sm font-medium">
              Product
              <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-[#0d7480] transition-transform group-hover:scale-x-100" aria-hidden="true" />
            </a>
            <a href="#workflow" className="group relative inline-flex min-h-11 items-center text-sm font-medium">
              Workflow
              <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-[#0d7480] transition-transform group-hover:scale-x-100" aria-hidden="true" />
            </a>
            <a href="#start" className="group relative inline-flex min-h-11 items-center text-sm font-medium">
              Pricing note
              <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-[#0d7480] transition-transform group-hover:scale-x-100" aria-hidden="true" />
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <a href="#start" className="hidden min-h-11 items-center text-sm font-medium sm:inline-flex">Sign in</a>
            <a href="#start" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg px-4 text-[13px] sm:px-5 sm:text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#0d7480]" style={{ background: TEAL }}>
              Start your first note <Arrow className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        {/* HERO — split pair, text first */}
        <section aria-labelledby="hero-h">
          <div className="wrap-x wrap grid items-center gap-14 py-16 sm:py-24 lg:min-h-[calc(100vh-72px)] lg:grid-cols-2">
            <div data-enter className="enter">
              <p className="inline-flex min-h-9 items-center rounded-full bg-[#ecf0f2] px-4 font-mono text-xs font-medium" style={{ color: TEAL }}>
                Note-taking app · local-first
              </p>
              <h1 id="hero-h" className="mt-6 text-[42px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[58px] lg:text-[64px]">
                A second brain for notes that stay connected
              </h1>
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-neutral-600">
                Capture a thought in one line, and Second Brain links it to the notes it touches. Ask later in your own words, the answer shows the pages it used.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#start" className="inline-flex min-h-12 items-center gap-2 rounded-lg px-7 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#0d7480]" style={{ background: TEAL }}>
                  Start your first note <Arrow className="h-3.5 w-3.5" />
                </a>
                <a href="#workflow" className="inline-flex min-h-12 items-center rounded-lg px-7 text-[15px] font-semibold ring-1 ring-black/20 transition-all hover:-translate-y-0.5 hover:ring-black/50 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#0d7480]">
                  See the workflow
                </a>
              </div>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-black/10 pt-6">
                <div><dt className="text-xs font-medium text-neutral-500">Works</dt><dd className="mt-1 font-semibold">Offline</dd></div>
                <div><dt className="text-xs font-medium text-neutral-500">Files</dt><dd className="mt-1 font-semibold">Markdown</dd></div>
                <div><dt className="text-xs font-medium text-neutral-500">Account</dt><dd className="mt-1 font-semibold">Not needed</dd></div>
              </dl>
            </div>
            <DocWindow tone="teal" />
          </div>
        </section>

        {/* FEATURES, 2×2 cards with UI fragments */}
        <section id="features" className="scroll-mt-20 border-t border-black/10 bg-white" aria-labelledby="features-h">
          <div className="wrap-x wrap py-24 sm:py-32">
            <h2 id="features-h" className="max-w-[22ch] text-4xl font-semibold tracking-tight sm:text-5xl">
              Four parts of the notebook. <span className="text-neutral-400">Each one visible.</span>
            </h2>
            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              <article className="group rounded-2xl ring-1 ring-black/10 p-7 transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="text-xl font-semibold">Find a note by its half-remembered words</h3>
                <p className="mt-2.5 max-w-[52ch] text-[15px] leading-relaxed text-neutral-600">Search reads titles, bodies and links together. “Sunny bed” finds the tomato note, the garden log and the plan.</p>
                <div className="mt-6 rounded-xl bg-[#f2f6f7] p-4 ring-1 ring-black/5">
                  <p className="flex items-center gap-2.5 rounded-lg bg-white px-3.5 py-2.5 text-sm ring-1 ring-black/10">
                    <svg className="h-4 w-4 text-neutral-400" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="m10.5 10.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                    sunny bed tomatoes
                  </p>
                  <ul className="mt-3 divide-y divide-black/5 text-sm">
                    {[["Tomato varieties to try", "Sungold, Cherokee Purple"], ["Garden log", "Bed 2, March entry"]].map(([t, s]) => (
                      <li key={t} className="flex items-center gap-2.5 py-2.5"><span style={{ color: TEAL }}><FileIcon /></span><span className="font-medium">{t}</span><span className="text-neutral-500">— {s}</span></li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="group rounded-2xl ring-1 ring-black/10 p-7 transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="text-xl font-semibold">Keep a task beside the note it belongs to</h3>
                <p className="mt-2.5 max-w-[52ch] text-[15px] leading-relaxed text-neutral-600">Checklists live inside the note, not in a separate app. Order the seed, then tick it off where you wrote it down.</p>
                <div className="mt-6 rounded-xl bg-[#f2f6f7] p-4 ring-1 ring-black/5">
                  <ul className="space-y-2.5 text-sm">
                    <li className="flex items-center gap-2.5"><span className="grid h-5 w-5 place-items-center rounded-md text-white" style={{ background: TEAL }} aria-hidden="true"><svg className="h-3 w-3" viewBox="0 0 12 12"><path d="m2.5 6.5 2.3 2.3L9.5 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></span><span className="text-neutral-500 line-through">Order Sungold seed</span></li>
                    <li className="flex items-center gap-2.5"><span className="h-5 w-5 rounded-md ring-1 ring-black/25" aria-hidden="true" />Start Cherokee Purple indoors</li>
                    <li className="flex items-center gap-2.5"><span className="h-5 w-5 rounded-md ring-1 ring-black/25" aria-hidden="true" />Check the tall stakes by the fence</li>
                  </ul>
                </div>
              </article>

              <article className="group rounded-2xl ring-1 ring-black/10 p-7 transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="text-xl font-semibold">Hold every note as a plain file</h3>
                <p className="mt-2.5 max-w-[52ch] text-[15px] leading-relaxed text-neutral-600">Each note is a Markdown file in a folder you choose. Read it in any editor, back it up with any tool, leave any time with the files intact.</p>
                <div className="mt-6 rounded-xl bg-[#f2f6f7] p-4 ring-1 ring-black/5">
                  <ul className="space-y-2.5 font-mono text-[13px] text-neutral-600">
                    <li className="flex items-center gap-2.5"><span style={{ color: TEAL }}><FileIcon /></span>tomato-varieties-to-try.md</li>
                    <li className="flex items-center gap-2.5"><span style={{ color: TEAL }}><FileIcon /></span>garden-log.md</li>
                    <li className="flex items-center gap-2.5"><span style={{ color: TEAL }}><FileIcon /></span>seed-order-spring.md</li>
                  </ul>
                </div>
              </article>

              <article className="group rounded-2xl ring-1 ring-black/10 p-7 transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="text-xl font-semibold">Carry the notebook between devices</h3>
                <p className="mt-2.5 max-w-[52ch] text-[15px] leading-relaxed text-neutral-600">Point Second Brain at the folder you already sync. The notes travel; the links and checklists travel with them.</p>
                <div className="mt-6 rounded-xl bg-[#f2f6f7] p-4 ring-1 ring-black/5">
                  <svg viewBox="0 0 520 150" className="w-full" role="img" aria-label="Diagram: one inbox note flows into the notebook, then out to laptop, phone and tablet">
                    <line x1="40" y1="75" x2="180" y2="75" stroke={TEAL} strokeWidth="1.4" opacity="0.4" />
                    <line className="pulse-line" x1="40" y1="75" x2="180" y2="75" stroke={TEAL} strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="330" y1="75" x2="478" y2="28" stroke={TEAL} strokeWidth="1.4" opacity="0.4" />
                    <line x1="330" y1="75" x2="478" y2="75" stroke={TEAL} strokeWidth="1.4" opacity="0.4" />
                    <line x1="330" y1="75" x2="478" y2="122" stroke={TEAL} strokeWidth="1.4" opacity="0.4" />
                    <line className="pulse-line" x1="330" y1="75" x2="470" y2="32" stroke={TEAL} strokeWidth="2.2" strokeLinecap="round" style={{ animationDelay: "0.4s" }} />
                    <line className="pulse-line" x1="330" y1="75" x2="470" y2="118" stroke={TEAL} strokeWidth="2.2" strokeLinecap="round" style={{ animationDelay: "0.8s" }} />
                    <rect x="18" y="52" width="112" height="46" rx="10" fill="#fff" stroke={TEAL} strokeWidth="1.4" />
                    <text x="74" y="81" textAnchor="middle" fontSize="15" fill="#1f3038">Phone note</text>
                    <rect x="196" y="50" width="126" height="50" rx="10" fill={TEAL} />
                    <text x="259" y="82" textAnchor="middle" fontSize="15" fontWeight="600" fill="#fff">Notebook</text>
                    {([["Laptop", 28], ["Phone", 75], ["Tablet", 122]] as const).map(([t, y]) => (
                      <g key={t}>
                        <rect x="478" y={y - 16} width="34" height="32" rx="7" fill="#fff" stroke={TEAL} strokeWidth="1.4" />
                        <text x="465" y={y + 5} textAnchor="end" fontSize="14" fill="#1f3038">{t}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section id="workflow" className="scroll-mt-20 border-t border-black/10" aria-labelledby="workflow-h">
          <div className="wrap-x wrap py-24 sm:py-32">
            <h2 id="workflow-h" className="text-4xl font-semibold tracking-tight sm:text-5xl">From a stray thought to a found note</h2>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-black/10 ring-1 ring-black/10 md:grid-cols-3">
              {[
                ["1, Capture", "Write the line before it leaves. Title it later, or never."],
                ["2, Link", "Confirm the links Second Brain proposes between related notes."],
                ["3, Ask", "Ask in your own words and open the source note the answer used."],
              ].map(([t, d]) => (
                <li key={t} className="bg-[#f7f9fa] p-8">
                  <h3 className="font-mono text-sm font-semibold" style={{ color: TEAL }}>{t}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CLOSE */}
        <section id="start" className="scroll-mt-20 bg-[#1f3038] text-white" aria-labelledby="close-h">
          <div className="wrap-x wrap py-24 sm:py-32">
            <h2 id="close-h" className="max-w-[20ch] text-4xl font-semibold tracking-tight sm:text-6xl">Start your first note</h2>
            <p className="mt-4 max-w-[52ch] text-lg text-neutral-300">Free to begin. No account, no folder scheme, the first note is a Markdown file on your device.</p>
            <a href="#start" className="mt-10 inline-flex min-h-14 items-center gap-2 rounded-lg bg-white px-8 text-base font-semibold text-[#1f3038] transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-white">
              Start your first note <Arrow className="h-4 w-4" />
            </a>
            <div className="mt-20 [&_a]:!text-neutral-300">
              <FooterColumns dark note="A note-taking app for connected notes: capture in one line, link automatically, ask in plain words." />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
