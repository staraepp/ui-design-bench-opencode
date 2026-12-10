"use client";

import { useState } from "react";

type Room = {
  id: string;
  name: string;
  blurb: string;
  notes: { title: string; detail: string }[];
  rect: { x: number; y: number; w: number; h: number };
  labelAt: { x: number; y: number };
};

const ROOMS: Room[] = [
  {
    id: "reading",
    name: "Reading Room",
    blurb: "Everything you're reading now, and the passages you refused to let go of.",
    notes: [
      { title: "Weil on attention", detail: "Copied March. Quoted it twice since; still the best one-paragraph ethics." },
      { title: "Locke's index method", detail: "Headings, not folders. The 1697 version of [[backlinks]]." },
      { title: "Currently arguing with", detail: "A review that calls memory a filing cabinet. It isn't one." },
    ],
    rect: { x: 40, y: 40, w: 300, h: 200 },
    labelAt: { x: 190, y: 130 },
  },
  {
    id: "workshop",
    name: "Workshop",
    blurb: "Drafts in progress — the messy bench where half-formed things get built or binned.",
    notes: [
      { title: "Essay: gardens, not filing cabinets", detail: "Draft 3 of 6. The middle still sags; the ending finally works." },
      { title: "Pricing page, objection list", detail: "Tom's counterargument from card 118. Read before shipping." },
      { title: "Course made of margins", detail: "Half-formed. Needs one brave email to a teacher friend." },
    ],
    rect: { x: 380, y: 40, w: 280, h: 200 },
    labelAt: { x: 520, y: 130 },
  },
  {
    id: "hall",
    name: "Hall of People",
    blurb: "What you know about whom — saved generously, and only what they told you themselves.",
    notes: [
      { title: "Ana — onboarding data", detail: "She has the drop-off numbers behind the step-three comment." },
      { title: "Margaret — commonplaces", detail: "14 books since 2009. Ask her about the failed index of 2014." },
      { title: "People to introduce", detail: "Ana ↔ Tom, both working on the same embarrassment problem." },
    ],
    rect: { x: 40, y: 280, w: 280, h: 190 },
    labelAt: { x: 180, y: 360 },
  },
  {
    id: "archive",
    name: "Archive",
    blurb: "Finished thinking, kept anyway. The Archive is quiet until it isn't.",
    notes: [
      { title: "2023 commonplace book", detail: "412 notes. Contains the sentence that started the essay business." },
      { title: "Dead projects, kindly kept", detail: "Three abandoned drafts, each with a 'why it died' note attached." },
      { title: "What I believed in 2021", detail: "Mostly wrong, usefully so. Read every January." },
    ],
    rect: { x: 360, y: 280, w: 300, h: 190 },
    labelAt: { x: 510, y: 360 },
  },
];

export default function Page5() {
  const [activeId, setActiveId] = useState("reading");
  const active = ROOMS.find((r) => r.id === activeId)!;

  return (
    <div className="f-archivo min-h-screen bg-[#22466b] text-[#dcebf7]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="/5" className="text-xl font-black tracking-tight text-white">
          RE:MEMBER <span className="font-medium text-[#d9a441]">memory works</span>
        </a>
        <nav className="hidden items-center gap-8 text-[15px] font-medium md:flex" aria-label="Main">
          <a href="#plan" className="hover:text-[#d9a441]">The plan</a>
          <a href="#tour" className="hover:text-[#d9a441]">Take the tour</a>
          <a href="#keys" className="hover:text-[#d9a441]">Keys</a>
        </nav>
        <a
          href="#keys"
          className="rounded-sm bg-[#d9a441] px-5 py-2.5 font-bold text-[#18334e] hover:bg-white"
        >
          Open your palace
        </a>
      </header>

      <main className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <section className="grid gap-10 pt-10 pb-16 lg:grid-cols-[1fr_1.5fr] lg:items-center">
          <div className="rise">
            <h1 className="text-[46px] leading-[0.98] font-black tracking-tight text-white sm:text-6xl lg:text-[68px]">
              Walk through what you know.
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#dcebf7]/85">
              The oldest memory trick in the world: place ideas in rooms of a
              palace you know well, then walk through and collect them. Re:member
              gives that palace floor space — each domain of your thinking gets a
              room, each note a place in it, and the walk back is how recall works.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#keys"
                className="rounded-sm bg-white px-7 py-3.5 font-bold text-[#22466b] hover:bg-[#d9a441] hover:text-[#18334e]"
              >
                Build your first room
              </a>
              <a href="#tour" className="font-semibold text-[#d9a441] underline underline-offset-4 hover:text-white">
                Take the tour
              </a>
            </div>
            <p className="mt-6 text-sm text-[#dcebf7]/60">
              Simonides of Ceos got the technique from a collapsed banquet hall.
              You get it from a collapsed pile of screenshots. Upgrade available.
            </p>
          </div>

          <div id="plan" className="rise rise-1 scroll-mt-10">
            <div className="rounded-lg border-2 border-[#dcebf7]/70 bg-[#1d3d5e] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-5">
              <div className="flex items-center justify-between px-1 pb-3 text-[12px] font-semibold tracking-widest text-[#dcebf7]/70">
                <span>GROUND FLOOR — YOUR SECOND BRAIN</span>
                <span className="hidden sm:inline">SCALE: 1 NOTE = 1 OBJECT PLACED</span>
              </div>
              <svg viewBox="0 0 700 510" className="block w-full" role="group" aria-label="Floor plan of the memory palace. Choose a room.">
                {/* outer walls */}
                <rect x="24" y="24" width="652" height="462" fill="none" stroke="#dcebf7" strokeWidth="5" />
                {/* entrance hall */}
                <rect x="360" y="470" width="300" height="16" fill="none" stroke="#dcebf7" strokeWidth="2" strokeDasharray="6 5" opacity="0.7" />
                <text x="510" y="463" textAnchor="middle" fontSize="13" letterSpacing="3" fill="#dcebf7" opacity="0.75">ENTRANCE — DAILY CAPTURE</text>

                {ROOMS.map((r) => {
                  const isActive = r.id === activeId;
                  return (
                    <g
                      key={r.id}
                      tabIndex={0}
                      role="button"
                      aria-label={`Enter room: ${r.name}`}
                      aria-pressed={isActive}
                      className="cursor-pointer outline-none"
                      onClick={() => setActiveId(r.id)}
                      onFocus={() => setActiveId(r.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(r.id);
                        }
                      }}
                    >
                      <rect
                        x={r.rect.x}
                        y={r.rect.y}
                        width={r.rect.w}
                        height={r.rect.h}
                        fill={isActive ? "#d9a441" : "#22466b"}
                        fillOpacity={isActive ? 0.28 : 1}
                        stroke={isActive ? "#d9a441" : "#dcebf7"}
                        strokeWidth={isActive ? 4 : 2.5}
                      />
                      {/* door swing */}
                      <path
                        d={`M ${r.rect.x + r.rect.w - 46} ${r.rect.y + r.rect.h} A 46 46 0 0 1 ${r.rect.x + r.rect.w} ${r.rect.y + r.rect.h - 46}`}
                        fill="none"
                        stroke={isActive ? "#d9a441" : "#dcebf7"}
                        strokeWidth="1.6"
                        strokeDasharray="4 4"
                        opacity="0.8"
                      />
                      <text
                        x={r.labelAt.x}
                        y={r.labelAt.y}
                        textAnchor="middle"
                        fontSize="21"
                        fontWeight="800"
                        letterSpacing="1"
                        fill={isActive ? "#ffffff" : "#dcebf7"}
                        style={{ textTransform: "uppercase" }}
                      >
                        {r.name.toUpperCase()}
                      </text>
                      <text
                        x={r.labelAt.x}
                        y={r.labelAt.y + 26}
                        textAnchor="middle"
                        fontSize="13"
                        fill={isActive ? "#f4e3b2" : "#dcebf7"}
                        opacity="0.85"
                      >
                        {r.notes.length * 37} notes placed
                      </text>
                    </g>
                  );
                })}
                {/* north point */}
                <g aria-hidden="true">
                  <circle cx="664" cy="250" r="14" fill="none" stroke="#d9a441" strokeWidth="2" />
                  <text x="664" y="255" textAnchor="middle" fontSize="13" fontWeight="700" fill="#d9a441">N</text>
                  <text x="664" y="282" textAnchor="middle" fontSize="10" fill="#dcebf7" opacity="0.7">YOU ARE HERE</text>
                </g>
              </svg>
              <p className="px-1 pt-3 text-sm text-[#dcebf7]/60">
                Click a room — or tab to it. The palace is drawn to scale: bigger rooms, more notes.
              </p>
            </div>
          </div>
        </section>

        <section aria-live="polite" className="grid gap-8 border-t border-[#dcebf7]/30 py-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-4xl font-black tracking-tight text-white">{active.name}</h2>
            <p className="mt-3 max-w-sm leading-relaxed text-[#dcebf7]/80">{active.blurb}</p>
            <p className="mt-6 hidden text-sm text-[#dcebf7]/55 lg:block">
              Rooms are yours to rename, knock through, or wallpaper. The point is
              that “where did I put that?” becomes “third room on the left.”
            </p>
          </div>
          <ul className="divide-y divide-[#dcebf7]/20 rounded-lg border border-[#dcebf7]/40 bg-[#f4efe3] text-[#22466b] shadow-[8px_8px_0_rgba(24,51,78,0.9)]">
            {active.notes.map((n, i) => (
              <li key={n.title} className="flex gap-4 px-5 py-4 sm:px-6">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#22466b] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-bold">{n.title}</span>
                  <span className="mt-0.5 block leading-snug text-[#22466b]/70">{n.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="tour" className="scroll-mt-10 border-t border-[#dcebf7]/30 py-16">
          <h2 className="max-w-2xl text-4xl font-black tracking-tight text-white">
            The tour takes four minutes a day.
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {[
              {
                t: "Enter by the front door",
                d: "Capture lands in the entrance hall — today's scraps, unfiled on purpose. The palace works because the door pile is allowed to be a pile.",
              },
              {
                t: "Walk a room a day",
                d: "Each morning, walk one room. Re:member resurfaces its notes in the order you placed them, so recall follows the path your memory already knows.",
              },
              {
                t: "Renovate when it changes",
                d: "Interests move. Rooms get renamed, merged, split. The plan is a drawing, not a contract — redraw it whenever your thinking moves house.",
              },
            ].map((s, i) => (
              <article key={s.t} className="border-t-4 border-[#d9a441] pt-5">
                <h3 className="text-xl font-extrabold text-white">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-[#dcebf7]/80">{s.d}</p>
                <span className="sr-only">Step {i + 1}</span>
              </article>
            ))}
          </div>
          <blockquote className="mt-14 max-w-3xl border-l-4 border-[#d9a441] pl-6 text-xl leading-relaxed text-white">
            “I remember a quote from a book I read in March because I can picture
            it in the Reading Room, next to Weil, slightly annoyed at Locke.
            That&apos;s not a metaphor. That&apos;s where it lives.”
            <footer className="mt-3 text-[15px] font-semibold text-[#dcebf7]/70">
              Dana K., historian — palace renovated twice, nothing demolished
            </footer>
          </blockquote>
        </section>

        <section id="keys" className="scroll-mt-10 pb-32">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg border-2 border-[#d9a441] bg-[#18334e] px-6 py-8 sm:px-10">
            <div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">Free to move in. $8 a month for the keys.</h2>
              <p className="mt-2 max-w-lg text-[#dcebf7]/80">
                Unlimited rooms (notes, to be precise), the daily walk, and sync —
                on the second floor too. Your palace exports as plain text, so
                the building is yours even if we aren&apos;t.
              </p>
            </div>
            <a href="#keys" className="rounded-sm bg-[#d9a441] px-7 py-3.5 font-black text-[#18334e] hover:bg-white">
              Move in — free
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#18334e] px-5 py-8 pb-28 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 text-sm text-[#dcebf7]/60">
          <span className="font-black tracking-tight text-white">RE:MEMBER</span>
          <span>Surveyed, drawn, and kept by you.</span>
        </div>
      </footer>
    </div>
  );
}
