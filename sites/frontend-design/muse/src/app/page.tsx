import Link from "next/link";

const TAKES = [
  {
    n: 1,
    name: "Constellation",
    line: "Think in connections, not folders.",
    desc: "The hero is the product: a clickable web of notes. Tap a node, read the thought, follow its links.",
    bg: "bg-[#edf1f4]",
    ink: "text-[#14213d]",
    chip: "bg-[#0e7c66] text-white",
    font: "f-grotesk",
  },
  {
    n: 2,
    name: "Commonplace book",
    line: "Copy it out. Find it again.",
    desc: "A card catalogue you file through — Locke's 1697 index method, minus the quill, plus margin notes.",
    bg: "bg-[#7a4b26]",
    ink: "text-[#fdf6e3]",
    chip: "bg-[#d9a441] text-[#26352d]",
    font: "f-plex",
  },
  {
    n: 3,
    name: "Garden",
    line: "A mind that grows with you.",
    desc: "Drag the season slider and watch twelve weeks of notes compound into a year of connected thinking.",
    bg: "bg-[#f2f5ec]",
    ink: "text-[#1e3d2f]",
    chip: "bg-[#4c956c] text-white",
    font: "f-news italic",
  },
  {
    n: 4,
    name: "Plain text",
    line: "Your thoughts, as files you own.",
    desc: "The landing page is the editor. Type markdown on the left, watch links become connections on the right.",
    bg: "bg-white",
    ink: "text-[#1f2328]",
    chip: "bg-[#1f883d] text-white",
    font: "f-plex",
  },
  {
    n: 5,
    name: "Memory palace",
    line: "Walk through what you know.",
    desc: "A blueprint floor plan. Click a room — Reading, Workshop, Archive — and see the notes placed inside it.",
    bg: "bg-[#22466b]",
    ink: "text-white",
    chip: "bg-[#d9a441] text-[#18334e]",
    font: "f-archivo",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#e8e6e1] text-[#1c2430]">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 pb-36 sm:px-8 sm:py-20">
        <p className="f-grotesk text-[15px] font-semibold text-[#1c2430]/60">
          Re:member — a note-taking app, as a second brain
        </p>
        <h1 className="f-archivo mt-3 max-w-2xl text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-6xl">
          Five takes on remembering your own thinking.
        </h1>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#1c2430]/70">
          Same product, five different arguments for how a second brain should
          feel. Pick one below — or use the pill at the bottom of any page, or
          keys <kbd className="rounded bg-white px-1.5 py-0.5 font-sans text-[13px] font-bold shadow-sm">1</kbd>–
          <kbd className="rounded bg-white px-1.5 py-0.5 font-sans text-[13px] font-bold shadow-sm">5</kbd> to switch.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TAKES.map((t) => (
            <Link
              key={t.n}
              href={`/${t.n}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(28,36,48,0.10)] ring-1 ring-black/5 transition-transform hover:-translate-y-1"
            >
              <div className={`${t.bg} ${t.ink} ${t.font} flex h-44 flex-col justify-between p-6`}>
                <span className={`${t.chip} self-start rounded-full px-3 py-1 font-sans text-[13px] font-bold`}>
                  Design {t.n}
                </span>
                <span className="text-[26px] leading-tight font-bold">{t.line}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="f-grotesk text-xl font-bold">{t.name}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-[#1c2430]/65">{t.desc}</p>
                <span className="mt-4 font-semibold text-[#0e7c66] group-hover:underline">
                  Open design {t.n}
                </span>
              </div>
            </Link>
          ))}

          <div className="f-grotesk flex flex-col justify-center rounded-2xl border-2 border-dashed border-[#1c2430]/25 p-6 text-[#1c2430]/60">
            <p className="font-bold text-[#1c2430]">How to judge them</p>
            <p className="mt-2 leading-relaxed">
              Each page has one interactive thing in its hero — a graph, a card
              drawer, a season slider, a live editor, a floor plan. The gimmick
              that still makes sense after a week is probably your app.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
