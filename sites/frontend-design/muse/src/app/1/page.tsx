"use client";

import { useState } from "react";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  color: string;
  title: string;
  excerpt: string;
  links: string[];
};

const NODES: Node[] = [
  {
    id: "sleep",
    label: "Sleep & memory",
    x: 170,
    y: 110,
    color: "#0e7c66",
    title: "Sleep & memory consolidation",
    excerpt:
      "Deep sleep replays the day's fragments and files them where morning-you can find them. Forgetting is often just unlinked.",
    links: ["Writing to learn", "Spaced review"],
  },
  {
    id: "writing",
    label: "Writing to learn",
    x: 430,
    y: 80,
    color: "#14213d",
    title: "Writing to learn",
    excerpt:
      "You do not write down what you know. You write to find out what you think. A note is a draft of a thought, not its copy.",
    links: ["Sleep & memory", "Commonplace books", "The draft habit"],
  },
  {
    id: "draft",
    label: "The draft habit",
    x: 650,
    y: 150,
    color: "#e9a820",
    title: "The draft habit",
    excerpt:
      "Morning pages, then a walk. The walk is where the links happen — every walk has resurfaced something a search box never would.",
    links: ["Walking & thinking", "Writing to learn"],
  },
  {
    id: "commonplace",
    label: "Commonplace books",
    x: 230,
    y: 300,
    color: "#d9534f",
    title: "Commonplace books, 1690s",
    excerpt:
      "Locke taught readers to index what they copied under headings, so a stranger's sentence could become your own argument years later.",
    links: ["Writing to learn", "Second-order notes"],
  },
  {
    id: "walking",
    label: "Walking & thinking",
    x: 480,
    y: 320,
    color: "#0e7c66",
    title: "Walking & thinking",
    excerpt:
      "Darwin built a sand walk at Down House for circling problems. Ideas arrived on lap three, usually carrying a counterexample.",
    links: ["The draft habit", "Spaced review"],
  },
  {
    id: "second",
    label: "Second-order notes",
    x: 320,
    y: 450,
    color: "#7c5cbf",
    title: "Second-order notes",
    excerpt:
      "A note about your notes: which lines keep getting quoted back to you, and which topics quietly stop being interesting.",
    links: ["Commonplace books", "Sleep & memory"],
  },
  {
    id: "review",
    label: "Spaced review",
    x: 620,
    y: 420,
    color: "#14213d",
    title: "Spaced review",
    excerpt:
      "Re:member resurfaces a note just before it would fade — not flashcards, just your own past thinking, reintroduced on time.",
    links: ["Walking & thinking", "Sleep & memory"],
  },
];

const EDGES: [string, string][] = [
  ["sleep", "writing"],
  ["writing", "draft"],
  ["writing", "commonplace"],
  ["draft", "walking"],
  ["commonplace", "second"],
  ["sleep", "second"],
  ["walking", "review"],
  ["sleep", "review"],
  ["writing", "walking"],
];

const byId = (id: string) => NODES.find((n) => n.id === id)!;

export default function Page1() {
  const [activeId, setActiveId] = useState("writing");
  const active = byId(activeId);
  const isLit = (a: string, b: string) =>
    a === activeId || b === activeId;

  return (
    <div className="f-grotesk min-h-screen bg-[#edf1f4] text-[#14213d]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="/1" className="text-xl font-bold tracking-tight">
          Re<span className="text-[#0e7c66]">:</span>member
        </a>
        <nav className="hidden items-center gap-8 text-[15px] font-medium md:flex" aria-label="Main">
          <a href="#how" className="hover:text-[#0e7c66]">How it works</a>
          <a href="#resurface" className="hover:text-[#0e7c66]">Resurfacing</a>
          <a href="#price" className="hover:text-[#0e7c66]">Price</a>
        </nav>
        <a
          href="#price"
          className="rounded-full bg-[#14213d] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#0e7c66]"
        >
          Start free
        </a>
      </header>

      <main className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <section className="grid gap-10 pt-8 pb-16 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:pt-14">
          <div className="rise">
            <h1 className="text-[44px] leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl">
              Think in connections, not folders.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#14213d]/70">
              Your head already works by association — this happened, which reminds
              you of that. Re:member keeps that web intact: capture a thought in
              seconds, link it with <span className="font-semibold text-[#14213d]">[[brackets]]</span>,
              and let it find its way back to you later.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#price"
                className="rounded-full bg-[#0e7c66] px-7 py-3.5 font-semibold text-white hover:bg-[#14213d]"
              >
                Start your second brain
              </a>
              <a href="#how" className="font-semibold underline decoration-[#e9a820] decoration-[3px] underline-offset-4 hover:text-[#0e7c66]">
                See a thought connect
              </a>
            </div>
            <p className="mt-6 text-sm text-[#14213d]/55">
              Free for your first 500 notes. No credit card, your notes stay plain-text files.
            </p>
          </div>

          <div className="rise rise-1">
            <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_24px_70px_rgba(20,33,61,0.14)] ring-1 ring-[#14213d]/10">
              <div className="flex items-center justify-between border-b border-[#14213d]/10 px-5 py-3 text-sm">
                <span className="font-semibold">Your web of notes</span>
                <span className="text-[#14213d]/50">Tap a note to open it</span>
              </div>
              <svg
                viewBox="0 0 800 540"
                className="block w-full"
                role="group"
                aria-label="Interactive graph of connected notes"
              >
                {EDGES.map(([a, b]) => {
                  const na = byId(a);
                  const nb = byId(b);
                  const lit = isLit(a, b);
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={na.x}
                      y1={na.y}
                      x2={nb.x}
                      y2={nb.y}
                      stroke={lit ? "#0e7c66" : "#14213d"}
                      strokeOpacity={lit ? 0.75 : 0.16}
                      strokeWidth={lit ? 2.5 : 1.5}
                    />
                  );
                })}
                {NODES.map((n) => {
                  const activeNode = n.id === activeId;
                  return (
                    <g
                      key={n.id}
                      tabIndex={0}
                      role="button"
                      aria-label={`Open note: ${n.label}`}
                      aria-pressed={activeNode}
                      className="cursor-pointer outline-none"
                      onClick={() => setActiveId(n.id)}
                      onFocus={() => setActiveId(n.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(n.id);
                        }
                      }}
                    >
                      {activeNode && (
                        <circle cx={n.x} cy={n.y} r="34" fill="none" stroke="#e9a820" strokeWidth="3" />
                      )}
                      <circle cx={n.x} cy={n.y} r={activeNode ? 17 : 12} fill={n.color} stroke="#fff" strokeWidth="3" />
                      <text
                        x={n.x}
                        y={n.y + 42}
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight={activeNode ? 700 : 500}
                        fill="#14213d"
                      >
                        {n.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="border-t border-[#14213d]/10 bg-[#f7faf9] px-5 py-4" aria-live="polite">
                <p className="font-bold">{active.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#14213d]/70">{active.excerpt}</p>
                <p className="mt-3 text-sm text-[#14213d]/60">
                  Links to{" "}
                  {active.links.map((l, i) => (
                    <span key={l}>
                      {i > 0 && ", "}
                      <span className="cursor-pointer font-semibold text-[#0e7c66] underline underline-offset-2" onClick={() => {
                        const t = NODES.find((n) => n.label === l);
                        if (t) setActiveId(t.id);
                      }}>
                        {l}
                      </span>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="border-t border-[#14213d]/15 py-16">
          <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
            A thought arrives messy. It leaves connected.
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {[
              {
                t: "Catch it in one line",
                d: "A meeting aside, a half-formed objection, a sentence you want to steal. Type it, press Enter. Sorting can wait until it has something to sort against.",
              },
              {
                t: "Link as you go",
                d: "Type [[writing to learn]] anywhere and the note joins the web immediately. No folders to decide on, no tags to invent under pressure.",
              },
              {
                t: "Meet it again, on time",
                d: "Old notes resurface in your morning review, timed to when you'd otherwise forget them. Most people find the useful link themselves within a week.",
              },
            ].map((s) => (
              <article key={s.t} className="border-t-[3px] border-[#0e7c66] pt-5">
                <h3 className="text-xl font-bold">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-[#14213d]/70">{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="resurface" className="grid gap-8 pb-20 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              The note you needed isn&apos;t new. It&apos;s six months old.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#14213d]/70">
              Search finds what you already remember to look for. Resurfacing
              brings back the note you&apos;d forgotten you wrote — the one that
              changes what you write today.
            </p>
            <blockquote className="mt-8 border-l-4 border-[#e9a820] pl-5 text-lg leading-relaxed">
              “Three times this month a note from last winter has walked into a
              meeting ahead of me. I stopped keeping a separate ‘important’
              folder. Everything links; the important ones announce themselves.”
              <footer className="mt-3 text-sm font-semibold text-[#14213d]/60">
                Priya N., product researcher, 1,840 notes in
              </footer>
            </blockquote>
          </div>
          <div className="self-start rounded-3xl bg-[#14213d] p-6 text-white sm:p-8">
            <p className="font-bold">This morning&apos;s review</p>
            <ul className="mt-5 divide-y divide-white/15">
              {[
                ["From March", "Customer interviews: people say ‘easy’, they mean ‘familiar’"],
                ["From last year", "The draft habit — writing before you feel ready"],
                ["From Tuesday", "Objection to the pricing page: it explains, it doesn't reassure"],
              ].map(([when, what]) => (
                <li key={what} className="flex gap-4 py-4">
                  <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold whitespace-nowrap">{when}</span>
                  <span className="leading-snug">{what}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/60">Five minutes. That&apos;s the whole ritual.</p>
          </div>
        </section>

        <section id="price" className="border-t border-[#14213d]/15 py-16 pb-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Free to start, $8 a month to stay.</h2>
              <p className="mt-3 text-[#14213d]/70">Sync, resurfacing, and unlimited notes on the paid plan. Your files remain yours either way.</p>
            </div>
            <a href="#price" className="rounded-full bg-[#14213d] px-7 py-3.5 font-semibold text-white hover:bg-[#0e7c66]">
              Create a free account
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#14213d]/15 px-5 py-8 pb-28 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 text-sm text-[#14213d]/55">
          <span className="font-bold text-[#14213d]">Re:member</span>
          <span>Plain-text notes. No lock-in, ever.</span>
        </div>
      </footer>
    </div>
  );
}
