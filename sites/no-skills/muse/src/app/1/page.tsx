import Link from "next/link";

const features=[
  ["Capture in a breath","One shortcut from anywhere. A half-thought in the shower, a quote from a book, a link you’ll forget by lunch — caught before it evaporates."],
  ["Connect without filing","No folders to maintain. Synapse quietly links ideas that belong together, so related notes find each other on their own."],
  ["Recall in plain words","Ask like you’d ask a colleague: “What did I decide about the pricing page?” Get the answer, and the note it came from."],
];
export default function Page1(){
  return (
  <div className="min-h-screen bg-[#faf6ef] font-serif text-[#211c15] selection:bg-[#b4552d] selection:text-white">
    <header className="mx-auto flex max-w-5xl items-center justify-between border-b border-[#e7ddcd] px-6 py-5 font-sans">
      <Link href="/" className="text-lg font-bold tracking-tight">Synapse<span className="text-[#b4552d]">.</span></Link>
      <nav className="hidden gap-8 text-sm text-zinc-600 sm:flex"><a href="#features">Why Synapse</a><a href="#how">How it works</a><a href="#voices">Voices</a></nav>
      <a href="#start" className="rounded-full bg-[#211c15] px-4 py-2 text-sm font-semibold text-white hover:bg-[#b4552d]">Begin free</a>
    </header>

    <section className="mx-auto max-w-3xl px-6 pb-16 pt-16 text-center sm:pt-24">
      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-[#b4552d]">A note-taking app, reconsidered</p>
      <h1 className="mt-6 text-[44px] font-normal leading-[1.05] tracking-tight sm:text-6xl">Your mind is for<br/><em className="text-[#b4552d]">thinking,</em> not remembering.</h1>
      <p className="mx-auto mt-6 max-w-xl font-sans text-[17px] leading-relaxed text-zinc-600">Synapse is a second brain you can talk to. Write naturally, let it connect your notes for you, and find anything again as if you’d never forgotten it.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-sans">
        <a href="#start" className="rounded-full bg-[#b4552d] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-900/20 hover:bg-[#9a4724]">Start your second brain — free</a>
        <a href="#how" className="rounded-full border border-[#211c15]/20 px-7 py-3.5 text-sm font-semibold hover:bg-white">See how it works ↓</a>
      </div>
      <p className="mt-4 font-sans text-xs text-zinc-500">No credit card · Works on Mac, Windows, iOS &amp; Android · Import from Notion, Obsidian or Apple Notes</p>
    </section>

    {/* Editor mock */}
    <section className="mx-auto max-w-4xl px-6 pb-20">
      <div className="overflow-hidden rounded-2xl border border-[#e0d5bd] bg-white shadow-[0_30px_80px_rgba(80,55,20,0.14)]">
        <div className="flex items-center gap-2 border-b border-zinc-100 bg-[#fdfaf3] px-5 py-3 font-sans text-xs text-zinc-500"><span className="h-2.5 w-2.5 rounded-full bg-[#e08a7a]"/><span className="h-2.5 w-2.5 rounded-full bg-[#e8c07a]"/><span className="h-2.5 w-2.5 rounded-full bg-[#8fc49a]"/><span className="ml-3">On bounded rationality — Synapse</span><span className="ml-auto rounded-full bg-[#f3ead8] px-2 py-0.5">Saved · 3 links found</span></div>
        <div className="grid sm:grid-cols-[1fr_240px]">
          <div className="p-7 text-left">
            <h3 className="text-xl font-semibold">On bounded rationality</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">We don’t optimise — we satisfice. Herbert Simon’s point was that a good-enough decision, revisited often, beats a perfect one made too late.</p>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">This reframes the [[launch checklist]]: ship the draft, learn from readers, <span className="rounded bg-amber-100 px-1">then refine.</span></p>
            <p className="mt-4 font-sans text-xs text-zinc-400">⌘K to ask · ⌘. to capture · Last edited 2 hours ago</p>
          </div>
          <aside className="border-t border-zinc-100 bg-[#fdfaf3] p-5 font-sans text-left sm:border-l sm:border-t-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Connected for you</p>
            {["[[Herbert Simon]] — 12 notes","[[Launch checklist]] — decided Mar 4","Quote: “Decision quality…”"].map(x=><div key={x} className="mt-3 rounded-lg border border-[#e7ddcd] bg-white px-3 py-2 text-xs leading-snug shadow-sm">{x}</div>)}
            <div className="mt-4 rounded-lg bg-[#211c15] px-3 py-2.5 text-xs text-white">✦ Recall: “What did I decide about launching drafts?” → <i>Ship, then learn.</i></div>
          </aside>
        </div>
      </div>
      <p className="mt-5 text-center font-sans text-sm italic text-zinc-500">“It’s the first notes app that feels less like filing and more like thinking aloud.”</p>
    </section>

    <section id="features" className="border-y border-[#e7ddcd] bg-white/60">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 sm:grid-cols-3">
        {features.map(([t,d],i)=>(
          <article key={t}><span className="font-sans text-xs font-bold text-[#b4552d]">0{i+1}</span><h2 className="mt-3 text-[22px] font-semibold leading-snug">{t}</h2><p className="mt-3 font-sans text-[15px] leading-relaxed text-zinc-600">{d}</p></article>
        ))}
      </div>
    </section>

    <section id="how" className="mx-auto max-w-3xl px-6 py-20 text-center">
      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-[#b4552d]">How it works</p>
      <h2 className="mt-4 text-4xl font-normal">Write as you think.<br/>We’ll keep the threads tied.</h2>
      <div className="mt-10 grid gap-4 text-left font-sans sm:grid-cols-3">
        {[["1 · Capture","Press ⌘. anywhere. Type, paste, dictate, clip. Two seconds, done. AS"],["2 · Connect","Synapse links people, projects and ideas automatically — no tagging debt."],["3 · Recall","Ask in a sentence. Get the answer with its source, ready to paste into your work."]].map(([t,d])=>(
          <div key={t} className="rounded-2xl border border-[#e7ddcd] bg-white p-5"><h3 className="font-bold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-600">{d.replace(" AS","")}</p></div>
        ))}
      </div>
    </section>

    <section id="voices" className="bg-[#211c15] text-[#faf6ef]">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 sm:grid-cols-2">
        <blockquote><p className="text-2xl leading-snug">“I stopped maintaining a filing system and started having a conversation with everything I’ve ever read.”</p><footer className="mt-4 font-sans text-sm text-zinc-400">Maya Chen — Product writer, 4,200 notes and counting</footer></blockquote>
        <blockquote><p className="text-2xl leading-snug">“Recall found a decision I’d made eight months earlier, verbatim, in four seconds. I just stared.”</p><footer className="mt-4 font-sans text-sm text-zinc-400">Jonas Weber — PhD researcher</footer></blockquote>
      </div>
    </section>

    <section id="start" className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h2 className="text-4xl font-normal">Give your brain a quieter job.</h2>
      <p className="mx-auto mt-4 max-w-md font-sans text-zinc-600">Free for your first 1,000 notes. Then £6/month — less than the cost of re-reading that article three times.</p>
      <form className="mx-auto mt-8 flex max-w-md gap-2 font-sans"><input required type="email" placeholder="you@example.com" className="min-w-0 flex-1 rounded-full border border-[#d8cbb0] bg-white px-5 py-3.5 text-sm outline-none focus:border-[#b4552d]"/><button className="shrink-0 rounded-full bg-[#211c15] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#b4552d]">Start free</button></form>
    </section>
    <footer className="border-t border-[#e7ddcd] py-8 text-center font-sans text-xs text-zinc-500">Synapse — Iteration 1 of 5 · Editorial &nbsp;·&nbsp; <Link href="/2" className="underline">Next: Neural →</Link></footer>
  </div>);
}
