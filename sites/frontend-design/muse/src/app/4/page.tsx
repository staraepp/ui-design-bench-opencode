"use client";

import { useMemo, useState } from "react";

const STARTER = `# Why I keep notes in plain text

Ten years of notes, and I can still open every one.
No account, no export button, no "your plan has changed".

- [[attention]] is the whole game
- capture first, **file later**
- a note you can't search is a note you've lost

## The rules I actually use

1. One file per thought, named like a sentence
2. Links with [[double brackets]], or not at all
3. Delete freely — the resurfacing will tell me what mattered

Last week's review resurfaced [[sleep and memory]] right
before a deadline. That's the entire pitch, honestly.
`;

function renderInline(text: string, keyPrefix: string | number) {
  const parts = text.split(/(\[\[[^\]]+\]\]|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("[[") && part.endsWith("]]")) {
      return (
        <span
          key={`${keyPrefix}-${i}`}
          className="rounded bg-[#ddf4ff] px-1 font-semibold text-[#0969da]"
        >
          {part}
        </span>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${keyPrefix}-${i}`} className="font-bold text-[#1f2328]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-${i}`}>{part}</span>;
  });
}

function Preview({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-[#3d444d]" aria-live="polite">
      {lines.map((line, i) => {
        if (line.startsWith("# ")) return <h3 key={i} className="pt-1 text-[22px] font-bold text-[#1f2328]">{renderInline(line.slice(2), i)}</h3>;
        if (line.startsWith("## ")) return <h4 key={i} className="pt-3 text-[17px] font-bold text-[#1f2328]">{renderInline(line.slice(3), i)}</h4>;
        if (line.startsWith("- ")) return <p key={i} className="pl-5 -indent-3">•&nbsp; {renderInline(line.slice(2), i)}</p>;
        if (/^\d+\.\s/.test(line)) return <p key={i} className="pl-5 -indent-4">{renderInline(line, i)}</p>;
        if (line.trim() === "") return <div key={i} className="h-1" />;
        return <p key={i}>{renderInline(line, i)}</p>;
      })}
    </div>
  );
}

export default function Page4() {
  const [text, setText] = useState(STARTER);
  const stats = useMemo(() => {
    const links = (text.match(/\[\[[^\]]+\]\]/g) ?? []).length;
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    return { links, words };
  }, [text]);

  return (
    <div className="f-plex min-h-screen bg-[#f6f8fa] text-[#1f2328]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="/4" className="f-grotesk text-xl font-bold tracking-tight">
          Re:member<span className="font-normal text-[#57606a]"> — plain text, yours</span>
        </a>
        <nav className="hidden items-center gap-7 text-[15px] md:flex" aria-label="Main">
          <a href="#why" className="font-medium hover:text-[#0969da]">Why plain text</a>
          <a href="#readme" className="font-medium hover:text-[#0969da]">README</a>
          <a href="#get" className="font-medium hover:text-[#0969da]">Get it</a>
        </nav>
        <a
          href="#get"
          className="rounded-md bg-[#1f883d] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#11702e]"
        >
          Download free
        </a>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <section className="pt-6 pb-16">
          <div className="rise max-w-3xl">
            <h1 className="f-grotesk text-[42px] leading-[1.05] font-bold tracking-tight sm:text-6xl">
              Your thoughts, as files you own.
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#3d444d]">
              No proprietary database, no account wall between you and your own
              sentences. Every note is a <code className="rounded bg-[#eaeef2] px-1.5 py-0.5 text-[15px]">.md</code> file
              on your disk. Re:member just makes it fast to write, link, and
              find again. Try it — this page is the demo.
            </p>
          </div>

          <div className="rise rise-1 mt-10 overflow-hidden rounded-xl border border-[#d1d9e0] bg-white shadow-[0_24px_60px_rgba(31,35,40,0.14)]">
            <div className="flex items-center gap-3 border-b border-[#d1d9e0] bg-[#f6f8fa] px-4 py-3">
              <span className="flex gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </span>
              <span className="rounded-md bg-white px-3 py-1 text-[13px] font-medium ring-1 ring-[#d1d9e0]">
                second-brain/why-i-keep-notes.md
              </span>
              <span className="ml-auto hidden text-[13px] text-[#59636e] sm:block">
                {stats.words} words · {stats.links} links · saved locally
              </span>
            </div>

            <div className="grid md:grid-cols-2">
              <div className="border-b border-[#d1d9e0] md:border-r md:border-b-0">
                <label htmlFor="note-editor" className="sr-only">
                  Edit the sample note in markdown
                </label>
                <textarea
                  id="note-editor"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  spellCheck={false}
                  className="h-[420px] w-full resize-none bg-white p-5 text-[14px] leading-[1.7] text-[#1f2328] outline-none placeholder:text-[#59636e]"
                  placeholder="Write a note. Try [[linking]] something…"
                />
              </div>
              <div className="max-h-[420px] overflow-y-auto bg-[#fffdf5] p-5 sm:p-6">
                <p className="mb-4 text-[12px] font-semibold tracking-wide text-[#59636e]">
                  READING VIEW — links become connections
                </p>
                <Preview text={text} />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d1d9e0] bg-[#f6f8fa] px-4 py-3 text-[13px] text-[#59636e]">
              <span>
                Try: add <code className="rounded bg-[#eaeef2] px-1">[[a new thought]]</code> — it joins the graph instantly.
              </span>
              <button
                type="button"
                onClick={() => setText(STARTER)}
                className="font-semibold text-[#0969da] hover:underline"
              >
                Reset the note
              </button>
            </div>
          </div>
          <p className="mt-4 f-grotesk text-sm text-[#59636e]">
            Real app: same editor, plus instant search, backlinks, and a morning
            review that resurfaces old files when they&apos;re due.
          </p>
        </section>

        <section id="why" className="scroll-mt-8 border-t border-[#d1d9e0] py-16">
          <h2 className="f-grotesk text-3xl font-bold tracking-tight sm:text-4xl">
            Companies shut down. Text files don&apos;t.
          </h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[#d1d9e0] bg-[#d1d9e0] md:grid-cols-3">
            {[
              {
                t: "grep-able forever",
                d: "Every note is plain text, so every tool you already trust can read it — text editors, search, git, a printout. Your archive outlives any app, including ours.",
                code: "rg \"attention\" ~/notes",
              },
              {
                t: "Version history for free",
                d: "Keep your notes in git and every edit is a commit. 'What did I think in March?' becomes one command instead of a support ticket.",
                code: "git log --follow note.md",
              },
              {
                t: "Fast, offline, boring",
                d: "No spinner, no sync conflicts eating a paragraph, no AI summarising your diary back at you. Open, type, close. Boring is a feature in a tool you use daily.",
                code: "open . && write",
              },
            ].map((f) => (
              <article key={f.t} className="bg-white p-7">
                <h3 className="f-grotesk text-xl font-bold">{f.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3d444d]">{f.d}</p>
                <code className="mt-5 block rounded-md bg-[#1f2328] px-3 py-2 text-[13px] text-[#7ee787]">{f.code}</code>
              </article>
            ))}
          </div>
        </section>

        <section id="readme" className="scroll-mt-8 border-t border-[#d1d9e0] py-16">
          <div className="rounded-xl border border-[#d1d9e0] bg-white p-6 sm:p-8">
            <h2 className="f-grotesk text-2xl font-bold">README <span className="font-normal text-[#59636e]">— how a second brain, kept plainly</span></h2>
            <ol className="mt-6 list-decimal space-y-4 pl-6 text-[16px] leading-relaxed text-[#3d444d]">
              <li><strong className="text-[#1f2328]">Capture in the inbox file.</strong> One line is enough. Sorting is a later pleasure, not a toll you pay at the door.</li>
              <li><strong className="text-[#1f2328]">Link with <code className="rounded bg-[#eaeef2] px-1">[[double brackets]]</code>.</strong> No folders to maintain, no tag taxonomy to design on a Sunday. Mention a topic, and the note is connected.</li>
              <li><strong className="text-[#1f2328]">Review five minutes each morning.</strong> Re:member resurfaces older notes on a spaced schedule, so the archive works for you instead of just accumulating near you.</li>
              <li><strong className="text-[#1f2328]">Leave whenever.</strong> Your notes are already a folder of <code className="rounded bg-[#eaeef2] px-1">.md</code> files. Export is a copy command. We&apos;d rather earn the staying.</li>
            </ol>
            <blockquote className="mt-8 border-l-[3px] border-[#1f883d] bg-[#f6f8fa] px-5 py-4 text-[16px] leading-relaxed text-[#3d444d]">
              “I&apos;ve migrated note apps four times. This time the migration plan is
              just… the files. That sentence is the whole review.”
              <footer className="mt-2 text-sm font-semibold text-[#59636e]">Sam O., engineering lead, git-committing his diary since 2022</footer>
            </blockquote>
          </div>
        </section>

        <section id="get" className="scroll-mt-8 pb-32">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl bg-[#1f2328] px-6 py-8 text-white sm:px-10">
            <div>
              <h2 className="f-grotesk text-2xl font-bold sm:text-3xl">Free for 500 notes. $8/month after.</h2>
              <p className="mt-2 max-w-md text-white/70">
                Sync and resurfacing on the paid plan. The files stay plain text
                either way — sync moves files, it doesn&apos;t convert them.
              </p>
            </div>
            <code className="rounded-lg bg-white/10 px-4 py-3 text-[14px] text-[#7ee787]">
              brew install remember
            </code>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d1d9e0] px-5 py-8 pb-28 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 text-sm text-[#59636e]">
          <span className="f-grotesk font-bold text-[#1f2328]">Re:member</span>
          <span>Plain text in, plain text out. No lock-in.</span>
        </div>
      </footer>
    </div>
  );
}
