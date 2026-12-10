import Link from "next/link";

const nodes = [
  {x:60,y:70,c:"#a78bfa",r:5},{x:180,y:40,c:"#22d3ee",r:4},{x:300,y:80,c:"#f472b6",r:6},{x:420,y:50,c:"#a78bfa",r:4},{x:500,y:120,c:"#34d399",r:5},
  {x:120,y:170,c:"#f472b6",r:4},{x:250,y:160,c:"#22d3ee",r:7},{x:380,y:180,c:"#a78bfa",r:5},{x:80,y:260,c:"#34d399",r:4},{x:220,y:270,c:"#facc15",r:5},
  {x:360,y:280,c:"#22d3ee",r:4},{x:480,y:240,c:"#f472b6",r:6},{x:180,y:330,c:"#a78bfa",r:4},{x:320,y:340,c:"#34d399",r:5},{x:440,y:330,c:"#facc15",r:4},
];
const edges=[[0,2],[2,6],[1,6],[6,7],[5,6],[6,9],[7,10],[9,13],[10,11],[3,7],[4,11],[5,8],[8,12],[12,13],[13,14],[2,3]];
const bento=[
  ["Graph view","Every note is a node. Every link, a synapse. Watch a project light up before you touch it.","col-span-2"],
  ["AI Recall","Ask anything. Synapse answers from your notes — with citations, never guesses.",""],
  ["⌘. Instant capture","From any app, any tab, any call. Two keystrokes and it’s in the graph.",""],
  ["Daily review","A five-minute loop that resurfaces what you saved but never revisited.",""],
  ["Local-first & private","Your graph lives on your device. End-to-end encrypted sync, if you want it.",""],
];
export default function Page2(){
  return (
  <div className="min-h-screen bg-[#07080f] font-mono text-zinc-200 selection:bg-violet-500 selection:text-white">
    <div className="pointer-events-none fixed inset-0 opacity-[0.35]" style={{background:"radial-gradient(600px 400px at 20% 0%, rgba(139,92,246,.25), transparent), radial-gradient(500px 350px at 90% 30%, rgba(34,211,238,.14), transparent)"}}/>
    <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-sm">
      <Link href="/" className="flex items-center gap-2 font-sans text-lg font-bold text-white"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-black">◉</span>synapse<span className="text-violet-400">_</span></Link>
      <nav className="hidden gap-7 text-zinc-400 sm:flex"><a href="#graph" className="hover:text-white">graph</a><a href="#features">features</a><a href="#pricing">pricing</a></nav>
      <a href="#pricing" className="rounded-full bg-white px-4 py-2 font-sans text-sm font-bold text-black hover:bg-violet-300">init --free →</a>
    </header>

    <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-14 text-center sm:pt-20">
      <p className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-[11px] text-violet-300"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"/> v3.0 — recall engine online</p>
      <h1 className="mx-auto mt-7 max-w-4xl font-sans text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-7xl">Your thoughts,<br/><span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">wired together.</span></h1>
      <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-zinc-400">&gt; a second brain that connects, remembers and answers. Capture at the speed of thought. Query like you’re talking to yourself — because you are.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3 font-sans text-sm font-semibold">
        <a href="#pricing" className="rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-7 py-3.5 text-white shadow-lg shadow-violet-500/30 hover:opacity-90">Deploy my brain — free</a>
        <a href="#graph" className="rounded-full border border-white/15 px-7 py-3.5 hover:bg-white/5">▶ watch the graph grow</a>
      </div>
      <p className="mt-4 text-xs text-zinc-500">$ pip install synapse · macOS / Windows / Linux / iOS / Android · 0 trackers</p>
    </section>

    <section id="graph" className="relative mx-auto max-w-5xl px-6 pb-20">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl backdrop-blur">
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 px-5 py-3 text-xs"><span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400 block"/><i className="h-2.5 w-2.5 rounded-full bg-amber-400 block"/><i className="h-2.5 w-2.5 rounded-full bg-emerald-400 block"/></span><span className="text-zinc-400">synapse://graph — “climate policy” · 1,284 nodes · 3,902 edges</span><span className="ml-auto rounded bg-violet-500/20 px-2 py-0.5 text-violet-300">● live</span></div>
        <div className="relative">
          <svg viewBox="0 0 560 380" className="h-auto w-full" role="img" aria-label="Neural graph of connected notes">
            {edges.map(([a,b],i)=><line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="rgba(167,139,250,0.35)" strokeWidth="1"/>)}
            {nodes.map((n,i)=><g key={i}><circle cx={n.x} cy={n.y} r={n.r+6} fill={n.c} opacity="0.12"/><circle cx={n.x} cy={n.y} r={n.r} fill={n.c}/></g>)}
          </svg>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[11px] text-cyan-300 backdrop-blur">core note · carbon tax</div>
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-black/70 p-3 text-left backdrop-blur sm:inset-x-auto sm:right-4 sm:max-w-sm">
            <span className="text-violet-300">✦</span><p className="min-w-0 flex-1 text-xs leading-relaxed"><span className="text-zinc-400">recall:</span> “Why did I shelve the carbon tax essay?”<br/><span className="text-white">→ Missing counter-argument from Nordhaus ’19 — found in <u>reading/mar:</u></span></p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs text-zinc-500"><span>1,284 nodes in this graph</span><span>3,902 connections</span><span>avg. recall time <b className="text-cyan-300">0.4s</b></span><span>links found automatically <b className="text-emerald-300">+312 this week</b></span></div>
    </section>

    <section id="features" className="relative mx-auto max-w-6xl px-6 pb-20">
      <h2 className="font-sans text-3xl font-bold text-white sm:text-4xl">// everything talks to everything</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bento.map(([t,d,c])=>(
          <article key={t} className={`rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-violet-400/40 hover:bg-violet-500/10 ${c}`}>
            <h3 className="font-sans text-lg font-bold text-white">{t}</h3><p className="mt-2 text-[13px] leading-relaxed text-zinc-400">{d}</p>
          </article>
        ))}
        <article className="rounded-3xl bg-gradient-to-br from-violet-600 to-cyan-500 p-6 text-white">
          <h3 className="font-sans text-lg font-bold">Import your past</h3><p className="mt-2 text-[13px] leading-relaxed text-white/80">Notion · Obsidian · Roam · Apple Notes · PDFs. Synapse rebuilds the links you never made.</p><span className="mt-4 inline-block rounded-full bg-black/25 px-3 py-1.5 text-xs">migrate in ~4 min →</span>
        </article>
      </div>
    </section>

    <section className="relative border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:grid-cols-3">
        {[["“The first notes app that feels like a nervous system.”","— Dev, indie hacker"],["“Recall is genuinely unfair. It answers from my own notes better than I can.”","— Research lead"],["“I deleted four apps the week I installed Synapse.”","— Writer, 9k nodes"]].map(([q,a])=>(
          <blockquote key={q}><p className="text-[15px] leading-relaxed text-zinc-200">{q}</p><footer className="mt-3 text-xs text-zinc-500">{a}</footer></blockquote>
        ))}
      </div>
    </section>

    <section id="pricing" className="relative mx-auto max-w-3xl px-6 py-20 text-center">
      <p className="text-xs tracking-widest text-violet-300">PRICING.EXE</p>
      <h2 className="mt-3 font-sans text-4xl font-extrabold text-white">Free until your brain<br/>outgrows 1,000 notes.</h2>
      <p className="mt-4 text-sm text-zinc-400">Then $8/mo. Unlimited graph, recall, sync &amp; every device. Cancel by closing the tab — no dark patterns in this codebase.</p>
      <form className="mx-auto mt-8 flex max-w-md gap-2"><input required type="email" placeholder="root@yourmind.dev" className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm outline-none focus:border-violet-400"/><button className="shrink-0 rounded-full bg-white px-6 py-3.5 font-sans text-sm font-bold text-black hover:bg-violet-300">run →</button></form>
      <code className="mt-6 block text-xs text-zinc-600">exit 0 · no credit card · local-first · E2E encrypted</code>
    </section>
    <footer className="relative border-t border-white/10 py-8 text-center text-xs text-zinc-500">synapse_ — Iteration 2 of 5 · Neural &nbsp;·&nbsp; <Link href="/3" className="text-violet-300 underline">Next: Brutalist →</Link></footer>
  </div>);
}
