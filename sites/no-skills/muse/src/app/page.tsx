import Link from "next/link";

const designs = [
  { n:1, name:"Editorial", tag:"Paper, serif & calm", desc:"A quiet page that reads like a well-set book. Warm cream, generous margins, one idea per screen.", bg:"bg-[#faf6ef] text-[#1d1a14]", accent:"bg-[#b4552d]" },
  { n:2, name:"Neural", tag:"Dark graph mind", desc:"A midnight network of glowing nodes. For power thinkers who live in their graph.", bg:"bg-[#07080f] text-white", accent:"bg-violet-500" },
  { n:3, name:"Brutalist", tag:"Swiss, loud & raw", desc:"Huge type, hard borders, no decoration. The manifesto version — impossible to ignore.", bg:"bg-white text-black", accent:"bg-yellow-400" },
  { n:4, name:"Aurora", tag:"Warm & human", desc:"Soft gradients and rounded, friendly shapes. Capture thoughts the way you’d tell a friend.", bg:"bg-gradient-to-br from-rose-100 via-amber-50 to-violet-100 text-zinc-800", accent:"bg-rose-500" },
  { n:5, name:"Product", tag:"Premium SaaS", desc:"Dashboard-first, metrics-led, boardroom-ready. Shows the product before it sells the feeling.", bg:"bg-[#f6f7f9] text-zinc-900", accent:"bg-indigo-600" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="font-bold tracking-tight text-lg">◉ Synapse</div>
        <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-400">5 landing page iterations · /1 — /5</span>
      </header>
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-8 text-center sm:pt-14">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">Choose a direction</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">One second brain.<br/>Five personalities.</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-400">Same product, same promise — a note-taking app that remembers so you can think. Pick the voice that feels right, then use the pill at the bottom to flick between them.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2 text-xs text-zinc-500">
          <span className="rounded-full bg-white/5 px-3 py-1.5">Keyboard: 1–5</span>
          <span className="rounded-full bg-white/5 px-3 py-1.5">← → to cycle</span>
          <span className="rounded-full bg-white/5 px-3 py-1.5">Port 3392</span>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {designs.map((d)=>(
          <Link key={d.n} href={`/${d.n}`} className={`group relative overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1 hover:shadow-2xl ${d.n===5?"lg:col-span-2":""} ${d.bg}`}>
            <div className="flex items-start justify-between">
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-black text-white ${d.accent}`}>{d.n}</span>
              <span className="text-xs font-bold uppercase tracking-widest opacity-50 group-hover:opacity-100">Open /{d.n} →</span>
            </div>
            <h2 className="mt-14 text-3xl font-extrabold tracking-tight">{d.name}</h2>
            <p className="mt-1 text-sm font-semibold opacity-60">{d.tag}</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed opacity-75">{d.desc}</p>
            <div className="mt-8 flex gap-1.5"><span className="h-1.5 flex-1 rounded-full bg-current opacity-20"/><span className="h-1.5 w-10 rounded-full bg-current opacity-50"/><span className="h-1.5 w-5 rounded-full bg-current opacity-80"/></div>
          </Link>
        ))}
        <div className="flex flex-col justify-between rounded-3xl border border-dashed border-white/20 p-7 text-zinc-400">
          <p className="text-sm leading-relaxed">Tip: open <b className="text-white">/2</b> for the graph, <b className="text-white">/3</b> if you want it loud, <b className="text-white">/5</b> if you need to convince a team.</p>
          <p className="mt-8 text-xs">All five reuse the same story — capture, connect, recall — told five ways.</p>
        </div>
      </section>
    </main>
  );
}
