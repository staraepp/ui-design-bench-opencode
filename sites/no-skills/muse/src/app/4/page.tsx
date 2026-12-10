import Link from "next/link";

export default function Page4(){
  return (
  <div className="min-h-screen overflow-x-clip bg-[#fff7ed] font-sans text-zinc-800 selection:bg-rose-300">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-gradient-to-b from-rose-200/70 via-amber-100/60 to-transparent"/>
    <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-violet-300/50 blur-3xl"/><div className="pointer-events-none absolute -left-24 top-64 h-72 w-72 rounded-full bg-rose-300/50 blur-3xl"/>
    <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <Link href="/" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight"><span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-violet-500 text-white shadow-lg shadow-rose-300">◉</span>synapse</Link>
      <nav className="hidden gap-7 rounded-full bg-white/70 px-5 py-2.5 text-sm font-medium shadow-sm backdrop-blur sm:flex"><a href="#capture">Capture</a><a href="#connect">Connect</a><a href="#recall">Recall</a><a href="#stories">Stories</a></nav>
      <a href="#start" className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-rose-600">Start free ♡</a>
    </header>

    <section className="relative mx-auto max-w-4xl px-6 pb-14 pt-12 text-center sm:pt-20">
      <span className="inline-block rotate-[-1deg] rounded-full bg-white px-4 py-1.5 text-xs font-bold shadow-sm">✿ your friendly second brain</span>
      <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">All your good ideas,<br/><span className="bg-gradient-to-r from-rose-500 via-amber-500 to-violet-500 bg-clip-text text-transparent">kept safe &amp; sound</span></h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">Jot it down messy. Synapse tidies gently behind the scenes and hands it back the moment you need it — like a friend with a perfect memory.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
        <a href="#start" className="rounded-full bg-gradient-to-r from-rose-500 to-violet-500 px-7 py-3.5 text-white shadow-xl shadow-rose-300/60 hover:scale-[1.03] transition">Grow my second brain — free</a>
        <a href="#stories" className="rounded-full bg-white px-7 py-3.5 shadow-md hover:shadow-lg">☕ hear from happy minds</a>
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-zinc-500"><span className="flex -space-x-2">{["bg-rose-400","bg-amber-400","bg-violet-400","bg-emerald-400"].map(c=><span key={c} className={`h-7 w-7 rounded-full border-2 border-white ${c}`}/>)}</span> Loved by 120,000+ note-takers, journalers &amp; overthinkers</div>
    </section>

    {/* Chat-like capture */}
    <section className="relative mx-auto grid max-w-5xl items-start gap-5 px-6 pb-20 sm:grid-cols-2">
      <div className="space-y-3">
        <div className="ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-gradient-to-br from-rose-500 to-orange-400 px-5 py-3.5 text-[15px] leading-relaxed text-white shadow-lg shadow-rose-200">idea: a birthday party that’s also a book swap?? remind me to ask Priya about her place</div>
        <div className="max-w-[90%] rounded-3xl rounded-bl-md bg-white px-5 py-3.5 text-[15px] leading-relaxed shadow-md">
          <p className="font-semibold text-violet-600 text-xs uppercase tracking-wide">Synapse saved it ♡</p>
          <p className="mt-1">Linked to <b>Priya</b>, <b>party ideas</b> and that book-swap thread from March. Want a reminder in spring?</p>
          <div className="mt-3 flex gap-2"><button className="rounded-full bg-rose-100 px-3 py-1.5 text-xs font-bold text-rose-700">Yes please</button><button className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-bold">Later</button></div>
        </div>
        <div className="ml-auto max-w-[70%] rounded-3xl rounded-br-md bg-gradient-to-br from-violet-500 to-indigo-400 px-5 py-3.5 text-[15px] text-white shadow-lg shadow-violet-200">what did Sam say about the venue?</div>
        <div className="max-w-[90%] rounded-3xl rounded-bl-md bg-white px-5 py-3.5 text-[15px] leading-relaxed shadow-md">Sam said: <i>“The hall is free in June if we bring our own chairs.”</i> <span className="text-zinc-400">— from your voice note, Tue 9:41pm</span></div>
      </div>
      <div className="space-y-4">
        {[["Capture like texting","No folders, no forms. Dump thoughts the way you’d message yourself — Synapse figures out the rest.","from-rose-400 to-orange-400"],["Connect the dots, softly","People, places and projects link themselves. You’ll spot patterns you didn’t know you’d saved.","from-violet-400 to-indigo-400"],["Recall like a friend would","Ask in your own words. Get your own words back, with where they came from. Warm, not robotic.","from-amber-400 to-rose-400"]].map(([t,d,g])=>(
          <article key={t} className="rounded-[28px] bg-white p-6 shadow-[0_16px_40px_rgba(190,120,80,0.12)]">
            <span className={`inline-block h-3 w-10 rounded-full bg-gradient-to-r ${g}`}/>
            <h2 className="mt-3 text-xl font-bold">{t}</h2><p className="mt-1.5 text-[15px] leading-relaxed text-zinc-600">{d}</p>
          </article>
        ))}
      </div>
    </section>

    <section id="stories" className="relative mx-auto max-w-6xl px-6 pb-20">
      <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Small moments, remembered forever</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[["“I recounted a dream from two years ago to the friend who was in it. She cried. Synapse remembered the date.”","— Ana, journaler"],["“It’s the only app that makes my messy brain feel… cosy. Like my notes live in a safe house.”","— Theo, student"],["“Book club picks, gift ideas, that recipe — all just one gentle question away.”","— Priya, teacher"]].map(([q,a],i)=>(
          <blockquote key={q} className={`rounded-[28px] p-6 shadow-md ${["bg-rose-100 rotate-[-1deg]","bg-amber-100 rotate-[0.5deg]","bg-violet-100 rotate-[-0.5deg]"][i]}`}><p className="text-[16px] font-medium leading-relaxed">{q}</p><footer className="mt-3 text-sm text-zinc-500">{a}</footer></blockquote>
        ))}
      </div>
    </section>

    <section id="start" className="relative mx-auto max-w-3xl px-6 pb-24">
      <div className="rounded-[36px] bg-gradient-to-br from-rose-500 via-orange-400 to-violet-500 p-1 shadow-2xl shadow-rose-300/50">
        <div className="rounded-[33px] bg-white px-7 py-12 text-center sm:px-12">
          <p className="text-3xl text-rose-500">✿</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Plant your first 1,000<br/>thoughts for free</h2>
          <p className="mx-auto mt-3 max-w-md text-zinc-600">Bring your notebooks, voice memos and screenshots. We’ll help them grow into a garden you can actually find things in.</p>
          <form className="mx-auto mt-7 flex max-w-md gap-2"><input required type="email" placeholder="your@email.com" className="min-w-0 flex-1 rounded-full border-2 border-zinc-200 bg-zinc-50 px-5 py-3.5 text-sm outline-none focus:border-rose-400"/><button className="shrink-0 rounded-full bg-zinc-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-rose-600">Start growing →</button></form>
          <p className="mt-4 text-xs text-zinc-400">Free forever for personal use · $7/mo when you’re ready · Cancel with kindness, anytime</p>
        </div>
      </div>
    </section>
    <footer className="relative border-t border-rose-100 bg-white/60 py-8 text-center text-xs text-zinc-500">Synapse — Iteration 4 of 5 · Aurora &nbsp;·&nbsp; <Link href="/5" className="font-semibold text-rose-600 underline">Next: Product →</Link></footer>
  </div>);
}
