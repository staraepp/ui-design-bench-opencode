import type { Metadata } from "next";
import { Arrow, ChatWindow, DocWindow, FooterColumns, Logo, SkipLink } from "@/components/shared";
import { CountUp } from "@/components/motion";

export const metadata: Metadata = {
  title: "Second Brain: a note-taking app for your own notes",
  description: "A note-taking app that works as a second brain: write a thought down, let related notes link themselves, and ask for it again in your own words.",
};

/* Iteration 1 — centred hero (dealt), soot-pale-lime, nav-centre, solid buttons, mark stack.
   Palette soot-pale-lime: a near-black desk for writing after hours, lime for the one live thing. */

const JOBS = [
  { t: "Capture a thought in one line", d: "Type, speak or paste a link. The note is saved as a Markdown file on your device — no account, no folder to pick first." },
  { t: "Link related notes for you", d: "When a new note touches an old one, Second Brain suggests the link. You confirm, and both notes gain a backlink." },
  { t: "Ask, and get the source note", d: "Put the question in your own words. The answer arrives with the notes it came from, so you can check the line yourself." },
];

export default function Page1() {
  return (
    <div id="top" className="bg-[#0f0f0f] text-white" style={{ fontFamily: "var(--font-schibsted), sans-serif" }}>
      <SkipLink />

      {/* nav-centre */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f0f0f]/92 backdrop-blur">
        <div className="wrap-x wrap flex h-[72px] items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:justify-normal">
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            <a href="#features" className="inline-flex min-h-11 items-center text-sm text-neutral-300 transition-colors hover:text-white">Features</a>
            <a href="#how" className="inline-flex min-h-11 items-center text-sm text-neutral-300 transition-colors hover:text-white">How it works</a>
          </nav>
          <div className="justify-self-start lg:justify-self-center"><Logo accent="#dafa9c" /></div>
          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <a href="#start" className="hidden text-sm text-neutral-300 transition-colors hover:text-white sm:inline-flex min-h-11 items-center">Sign in</a>
            <a href="#start" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 text-[13px] font-semibold text-neutral-900 transition-all hover:-translate-y-0.5 hover:bg-[#dafa9c] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#dafa9c] sm:px-5 sm:text-sm">
              Start your first note
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        {/* HERO, centred, alone on the first screen */}
        <section className="relative overflow-hidden" aria-labelledby="hero-h">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(218,250,156,0.13),transparent_70%)]" aria-hidden="true" />
          <div data-enter className="wrap-x wrap enter relative flex flex-col items-center pt-14 text-center sm:pt-20">
            <p className="inline-flex min-h-9 items-center gap-2 rounded-full px-4 font-mono text-xs text-[#dafa9c] ring-1 ring-[#dafa9c]/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[#dafa9c]" aria-hidden="true" />
              New, ask a question, get the note back
            </p>
            <h1 id="hero-h" className="mt-8 max-w-[17ch] text-[44px] font-medium leading-[1.04] tracking-[-0.03em] sm:text-[64px] lg:text-[76px]">
              A note-taking app that acts as your second brain
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-neutral-400 sm:text-xl">
              Write a thought down in one line. Related notes link themselves, and when you need it again, ask in your own words and get the page it came from.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="#start" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#dafa9c] px-7 text-[15px] font-semibold text-neutral-900 transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-white">
                Start your first note <Arrow className="h-3.5 w-3.5" />
              </a>
              <a href="#how" className="inline-flex min-h-12 items-center rounded-full px-7 text-[15px] font-medium ring-1 ring-white/25 transition-all hover:-translate-y-0.5 hover:ring-white/60 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-white">
                See how it works
              </a>
            </div>
            <p className="mt-5 font-mono text-xs text-neutral-500">No account needed · Files are Markdown on your device</p>

            <div className="relative mt-14 w-full max-w-[880px]">
              <div className="absolute -inset-x-8 top-8 -bottom-10 rounded-t-[32px] bg-white/[0.05] ring-1 ring-white/10" aria-hidden="true" />
              <div className="relative [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)]">
                <ChatWindow dark />
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES, one screen */}
        <section id="features" className="scroll-mt-20" aria-labelledby="features-h">
          <div className="wrap-x wrap py-24 sm:py-32">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#dafa9c]">Features</p>
              <h2 id="features-h" className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
                Three jobs. <span className="text-neutral-500">One notebook does them all.</span>
              </h2>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {JOBS.map((j, i) => (
                <article key={j.t} className="group rounded-2xl bg-[#1a1a1a] p-7 ring-1 ring-white/10 transition-transform duration-200 hover:-translate-y-0.5">
                  <p className="font-mono text-sm text-[#dafa9c]">0{i + 1}</p>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">{j.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{j.d}</p>
                </article>
              ))}
            </div>
            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
              <div><dt className="order-2 mt-1 block text-sm text-neutral-400">Ways to put a thought in</dt><dd className="text-4xl font-medium sm:text-5xl"><CountUp value={3} /></dd></div>
              <div><dt className="order-2 mt-1 block text-sm text-neutral-400">Folders to maintain</dt><dd className="text-4xl font-medium sm:text-5xl"><CountUp value={0} /></dd></div>
              <div><dt className="order-2 mt-1 block text-sm text-neutral-400">File format, on your device</dt><dd className="text-4xl font-medium sm:text-5xl"><CountUp value={1} /></dd></div>
            </dl>
          </div>
        </section>

        {/* HOW, dark band, surface pair */}
        <section id="how" className="scroll-mt-20 bg-[#0a0a0a]" aria-labelledby="how-h">
          <div className="wrap-x wrap grid items-start gap-14 py-24 sm:py-32 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#dafa9c]">How it works</p>
              <h2 id="how-h" className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
                Ask in your own words. <span className="text-neutral-500">Get the note, not a summary.</span>
              </h2>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-neutral-400">
                You rarely remember the exact title. Second Brain reads the words you wrote, finds the matching notes, and shows its sources under the answer, every time.
              </p>
              <ul className="mt-8 space-y-4 text-[15px]">
                {[
                  ["Works offline", "Search and linking run on your device. A spotty connection never blocks a note."],
                  ["Your files stay yours", "Every note is a Markdown file. Open the folder, read it anywhere, export any time."],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#dafa9c] text-neutral-900" aria-hidden="true">
                      <svg className="h-3 w-3" viewBox="0 0 12 12"><path d="m2.5 6.5 2.3 2.3L9.5 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                    </span>
                    <span><strong className="font-semibold">{t}.</strong> <span className="text-neutral-400">{d}</span></span>
                  </li>
                ))}
              </ul>
            </div>
            <DocWindow tone="dark" />
          </div>
        </section>

        {/* CLOSE */}
        <section id="start" className="scroll-mt-20" aria-labelledby="close-h">
          <div className="wrap-x wrap py-24 sm:py-32">
            <div className="max-w-3xl">
              <h2 id="close-h" className="text-4xl font-medium tracking-tight sm:text-6xl">Start your first note</h2>
              <p className="mt-4 text-lg text-neutral-400">Free to begin. Your first note is a Markdown file on your device in under a minute.</p>
            </div>
            <a href="#start" className="mt-10 flex min-h-16 w-full items-center justify-between rounded-2xl bg-[#dafa9c] px-7 text-lg font-semibold text-neutral-900 transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-white">
              <span>Start your first note</span><Arrow className="h-5 w-5" />
            </a>
            <div className="mt-20">
              <FooterColumns dark note="A note-taking app that works as a second brain: capture, link and ask, in your own words." />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
